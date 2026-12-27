-- Enable Authentication → Sign In / Providers → Anonymous before using the app.

create table if not exists public.game_rooms (
  code text primary key check (code ~ '^[A-Z0-9]{6}$'),
  state jsonb not null,
  member_ids uuid[] not null,
  updated_at timestamptz not null default now()
);

alter table public.game_rooms enable row level security;
grant usage on schema public to authenticated;
grant select, insert, update on public.game_rooms to authenticated;

drop policy if exists "Room members can read their rooms" on public.game_rooms;
create policy "Room members can read their rooms"
  on public.game_rooms for select to authenticated
  using (auth.uid() = any(member_ids));

drop policy if exists "Room host can create a room" on public.game_rooms;
create policy "Room host can create a room"
  on public.game_rooms for insert to authenticated
  with check (
    auth.uid() = any(member_ids)
    and state ->> 'hostId' = auth.uid()::text
  );

drop policy if exists "Room members can update their rooms" on public.game_rooms;
create policy "Room members can update their rooms"
  on public.game_rooms for update to authenticated
  using (auth.uid() = any(member_ids))
  with check (auth.uid() = any(member_ids));

create or replace function public.join_game_room(p_room_code text, p_player_name text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_room public.game_rooms;
  v_name text := trim(p_player_name);
begin
  if auth.uid() is null then
    return jsonb_build_object('error', 'not_authenticated');
  end if;

  if v_name is null or length(v_name) < 1 or length(v_name) > 24 then
    return jsonb_build_object('error', 'invalid_name');
  end if;

  select * into v_room
  from public.game_rooms
  where code = upper(trim(p_room_code))
  for update;

  if not found then
    return jsonb_build_object('error', 'not_found');
  end if;

  if auth.uid() = any(v_room.member_ids) then
    return jsonb_build_object('room', v_room.state);
  end if;

  if v_room.state ->> 'status' <> 'lobby' then
    return jsonb_build_object('error', 'already_started');
  end if;

  if cardinality(v_room.member_ids) >= 10 then
    return jsonb_build_object('error', 'room_full');
  end if;

  if exists (
    select 1
    from jsonb_array_elements(v_room.state -> 'players') as player_entry(player)
    where lower(player_entry.player ->> 'name') = lower(v_name)
  ) then
    return jsonb_build_object('error', 'name_taken');
  end if;

  update public.game_rooms
  set member_ids = array_append(member_ids, auth.uid()),
      state = jsonb_set(
        state,
        '{players}',
        (state -> 'players') || jsonb_build_array(
          jsonb_build_object('id', auth.uid()::text, 'name', v_name)
        )
      ),
      updated_at = now()
  where code = v_room.code
  returning * into v_room;

  return jsonb_build_object('room', v_room.state);
end;
$$;

revoke all on function public.join_game_room(text, text) from public;
grant execute on function public.join_game_room(text, text) to authenticated;

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'game_rooms'
  ) then
    alter publication supabase_realtime add table public.game_rooms;
  end if;
end
$$;
