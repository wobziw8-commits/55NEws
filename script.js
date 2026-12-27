(() => {
  "use strict";

  const STORAGE_PREFIX = "who-was-who-room-";
  const ROOM_CODE_KEY = "who-was-who-current-room";
  const PLAYER_ID_KEY = "who-was-who-current-player";
  const app = document.querySelector("#app");
  const toast = document.querySelector("#toast");
  const connectionLabel = document.querySelector("#connection-label");
  const roomCache = new Map();
  const config = window.SUPABASE_CONFIG;
  const hasSupabaseConfig = Boolean(
    config
    && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.url || "")
    && typeof config.anonKey === "string"
    && config.anonKey.startsWith("sb_publishable_")
  );
  let screen = "home";
  let toastTimer;
  let supabaseClient = null;
  let backendUserId = null;
  let backendStatus = hasSupabaseConfig ? "connecting" : "local";
  let backendErrorText = "";
  let roomSubscription = null;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const roomKey = (code) => STORAGE_PREFIX + code;
  const cacheRoom = (room) => {
    roomCache.set(room.code, room);
    try {
      localStorage.setItem(roomKey(room.code), JSON.stringify(room));
    } catch (error) {
      console.error("Не удалось сохранить локальный кеш комнаты:", error);
    }
  };
  const readRoom = (code) => {
    if (roomCache.has(code)) return roomCache.get(code);
    try {
      const saved = localStorage.getItem(roomKey(code));
      if (!saved) return null;
      const room = JSON.parse(saved);
      roomCache.set(code, room);
      return room;
    } catch (error) {
      console.error("Не удалось прочитать комнату:", error);
      return null;
    }
  };
  const fetchRoom = async (code) => {
    if (backendStatus !== "online") return readRoom(code);
    const { data, error } = await supabaseClient
      .from("game_rooms")
      .select("state")
      .eq("code", code)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    cacheRoom(data.state);
    return data.state;
  };
  const saveRemoteRoom = async (room, create) => {
    const values = {
      code: room.code,
      state: room,
      updated_at: new Date().toISOString()
    };
    const result = create
      ? await supabaseClient.from("game_rooms").insert({
        ...values,
        member_ids: [backendUserId]
      })
      : await supabaseClient.from("game_rooms").update({
        state: room,
        updated_at: values.updated_at
      }).eq("code", room.code);
    if (result.error) throw result.error;
    cacheRoom(room);
  };
  const friendlyBackendError = (error) => {
    console.error("Ошибка Supabase:", error);
    if (error && /anonymous sign-ins are disabled/i.test(error.message || "")) {
      return "Включи Anonymous Sign-Ins: Supabase → Authentication → Sign In / Providers → Anonymous.";
    }
    if (error && (error.code === "42P01" || error.code === "PGRST205")) {
      return "В Supabase не найдена таблица game_rooms. Выполни supabase-setup.sql в SQL Editor.";
    }
    if (error && error.code === "42501") {
      return "Supabase запретил доступ. Проверь Anonymous Sign-Ins и политики из supabase-setup.sql.";
    }
    return `Ошибка Supabase: ${error && error.message ? error.message : "не удалось выполнить запрос"}`;
  };
  const updateConnectionLabel = () => {
    if (!connectionLabel) return;
    connectionLabel.textContent = backendStatus === "online"
      ? "Онлайн через Supabase"
      : backendStatus === "connecting"
        ? "Подключаемся к Supabase…"
        : backendStatus === "error"
          ? "Нет подключения к Supabase"
          : "Локальный режим";
  };
  const updateRoom = async (change) => {
    const code = sessionStorage.getItem(ROOM_CODE_KEY);
    try {
      const room = code && await fetchRoom(code);
      if (!room) {
        showToast("Комната не найдена. Создайте новую.");
        screen = "home";
        render();
        return null;
      }
      change(room);
      room.updatedAt = Date.now();
      if (backendStatus === "online") await saveRemoteRoom(room, false);
      else cacheRoom(room);
      render();
      return room;
    } catch (error) {
      showToast(friendlyBackendError(error));
      return null;
    }
  };
  const currentPlayerId = () => sessionStorage.getItem(PLAYER_ID_KEY);
  const playerById = (room, id) => room.players.find((player) => player.id === id);
  const currentPlayer = (room) => playerById(room, currentPlayerId());
  const isHost = (room) => room.hostId === currentPlayerId();
  const makeRoomCode = () => {
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code;
    do {
      code = Array.from({ length: 6 }, () => characters[Math.floor(Math.random() * characters.length)]).join("");
    } while (readRoom(code));
    return code;
  };

  const subscribeToRoom = (code) => {
    if (backendStatus !== "online") return;
    if (roomSubscription) {
      supabaseClient.removeChannel(roomSubscription);
      roomSubscription = null;
    }
    roomSubscription = supabaseClient
      .channel(`game-room-${code}-${backendUserId}`)
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "game_rooms",
        filter: `code=eq.${code}`
      }, (payload) => {
        if (payload.new && payload.new.state) {
          cacheRoom(payload.new.state);
          render();
        }
      })
      .subscribe((status, error) => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          console.error("Не удалось подписаться на обновления комнаты:", error || status);
          showToast("Не удалось включить онлайн-обновления комнаты.");
        }
      });
  };

  const initializeBackend = async () => {
    if (!hasSupabaseConfig) {
      updateConnectionLabel();
      render();
      return;
    }
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      backendStatus = "error";
      updateConnectionLabel();
      showToast("Не загрузилась библиотека Supabase.");
      render();
      return;
    }
    try {
      supabaseClient = window.supabase.createClient(config.url, config.anonKey);
      const { data: sessionData, error: sessionError } = await supabaseClient.auth.getSession();
      if (sessionError) throw sessionError;
      let user = sessionData.session && sessionData.session.user;
      if (!user) {
        const { data, error } = await supabaseClient.auth.signInAnonymously();
        if (error) throw error;
        user = data.user;
      }
      if (!user || !user.id) throw new Error("Supabase не вернул идентификатор игрока.");
      const { error: tableError } = await supabaseClient.from("game_rooms").select("code").limit(1);
      if (tableError) throw tableError;
      backendUserId = user.id;
      backendStatus = "online";
      updateConnectionLabel();

      const code = sessionStorage.getItem(ROOM_CODE_KEY);
      if (code) {
        const room = await fetchRoom(code);
        if (room && playerById(room, backendUserId)) {
          sessionStorage.setItem(PLAYER_ID_KEY, backendUserId);
          screen = "room";
          subscribeToRoom(code);
        } else {
          sessionStorage.removeItem(ROOM_CODE_KEY);
          sessionStorage.removeItem(PLAYER_ID_KEY);
          showToast("Текущая комната недоступна для этого игрока.");
        }
      }
    } catch (error) {
      backendStatus = "error";
      backendErrorText = friendlyBackendError(error);
      updateConnectionLabel();
      showToast(backendErrorText);
    }
    render();
  };

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
  }

  function playerRow(player, room) {
    const badge = player.id === room.hostId
      ? '<span class="player-badge host">ведущий</span>'
      : player.id === currentPlayerId()
        ? '<span class="player-badge">это вы</span>'
        : "";
    return `<div class="player-row">
      <span class="player-person"><span class="avatar">${escapeHtml(player.name.slice(0, 1).toUpperCase())}</span>${escapeHtml(player.name)}</span>
      ${badge}
    </div>`;
  }

  function renderHome() {
    const savedCode = sessionStorage.getItem(ROOM_CODE_KEY);
    const room = savedCode && readRoom(savedCode);
    const backendMessage = backendStatus === "online"
      ? "Онлайн-комнаты доступны с любых устройств через Supabase."
      : backendStatus === "error"
        ? backendErrorText || "Supabase пока не подключился. Проверь настройки проекта и SQL-таблицу."
        : "Локальный прототип: комнаты работают только в этом браузере.";
    app.innerHTML = `
      <section class="hero">
        <div>
          <p class="eyebrow">Игра для 3–10 друзей</p>
          <h1>Кто я?<br><em>Узнай вместе.</em></h1>
          <p class="hero-copy">Ты получишь загадочное слово — но не увидишь его. Задавай вопросы друзьям, собирай подсказки и первым догадайся, кто ты.</p>
          <div class="button-row">
            <button class="button button-primary" data-action="create">Создать комнату <span aria-hidden="true">↗</span></button>
            <button class="button button-secondary" data-action="join">Войти по коду</button>
          </div>
          ${room ? `<p class="field-hint" style="margin-top:17px">У вас есть комната <strong>${escapeHtml(room.code)}</strong> · <button class="text-button" data-action="resume">Продолжить игру</button></p>` : ""}
          <p class="field-hint" style="margin-top:17px">${backendMessage}</p>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="art-orbit"></div>
          <div class="mystery-card">
            <div class="card-top"><span class="card-label">ТВОЁ СЛОВО</span><span class="card-star">✳</span></div>
            <div class="card-question">?</div>
            <div class="card-lines"><span></span><span></span></div>
          </div>
          <div class="orbit-chip chip-one"><span class="chip-icon">🦊</span> Кто я?</div>
          <div class="orbit-chip chip-two"><span class="chip-icon">💬</span> Задай вопрос</div>
          <div class="orbit-chip chip-three"><span class="chip-icon">✨</span> Угадай!</div>
        </div>
      </section>`;
  }

  function renderCreate() {
    app.innerHTML = `<section class="panel">
      <div class="panel-heading">
        <p class="eyebrow">Новая игра</p>
        <h1>Собираем компанию</h1>
        <p>Придумай имя, создай комнату и пригласи друзей. Начать можно, когда вас будет хотя бы трое.</p>
      </div>
      <form data-form="create">
        <div class="field"><label for="create-name">Твоё имя</label><input id="create-name" name="name" maxlength="24" autocomplete="nickname" placeholder="Например, Саша" required></div>
        <div class="notice">${backendStatus === "online"
          ? "<strong>Онлайн-комната.</strong> Друзья смогут войти по коду со своих телефонов."
          : backendStatus === "error"
            ? `<strong>Supabase не готов.</strong> ${escapeHtml(backendErrorText)}`
            : "<strong>Локальный режим.</strong> Для игры с другого устройства сначала подключи Supabase и выполни supabase-setup.sql."}</div>
        <div class="panel-actions"><button class="button button-primary" type="submit">Создать комнату <span aria-hidden="true">↗</span></button><button class="text-button" type="button" data-action="home">Назад</button></div>
      </form>
    </section>`;
    document.querySelector("#create-name").focus();
  }

  function renderJoin() {
    app.innerHTML = `<section class="panel">
      <div class="panel-heading">
        <p class="eyebrow">Уже есть комната?</p>
        <h1>Заходи в игру</h1>
        <p>Введи код комнаты и имя, которое увидят друзья.</p>
      </div>
      <form data-form="join">
        <div class="field"><label for="join-code">Код комнаты</label><input id="join-code" name="code" maxlength="6" autocomplete="off" placeholder="Например, A3K9QF" required></div>
        <div class="field"><label for="join-name">Твоё имя</label><input id="join-name" name="name" maxlength="24" autocomplete="nickname" placeholder="Например, Саша" required></div>
        <div class="notice">${backendStatus === "online"
          ? "Введи код комнаты, который прислал ведущий."
          : backendStatus === "error"
            ? `<strong>Supabase не готов.</strong> ${escapeHtml(backendErrorText)}`
            : "Сейчас комнаты доступны только в этом браузере. Для входа с другого устройства подключи Supabase и выполни supabase-setup.sql."}</div>
        <div class="panel-actions"><button class="button button-primary" type="submit">Войти в комнату <span aria-hidden="true">↗</span></button><button class="text-button" type="button" data-action="home">Назад</button></div>
      </form>
    </section>`;
    document.querySelector("#join-code").focus();
  }

  function renderLobby(room) {
    const owner = isHost(room);
    const enoughPlayers = room.players.length >= 3;
    app.innerHTML = `<section class="panel panel-wide">
      <div class="room-head">
        <div class="panel-heading" style="margin:0">
          <p class="eyebrow">Комната · лобби</p>
          <h1>Все на месте?</h1>
          <p>${owner ? "Поделись кодом с друзьями — пусть заходят в игру." : "Ты в комнате! Подожди, пока ведущий начнёт игру."}</p>
        </div>
        <div class="room-code">${escapeHtml(room.code)}<button type="button" data-action="copy-code" aria-label="Скопировать код">копировать</button></div>
      </div>
      <div class="notice">${backendStatus === "online"
        ? "Онлайн-комната · отправь этот код друзьям, чтобы они вошли со своих устройств."
        : "Локальный режим · открыть эту комнату можно в других вкладках этого же браузера."}</div>
      <div class="players-title"><span>Игроки</span><span>${room.players.length} / 10 · минимум 3</span></div>
      <div class="player-list">${room.players.map((player) => playerRow(player, room)).join("")}</div>
      <div class="panel-actions">
        ${owner
          ? `<button class="button button-primary" data-action="start-words" ${enoughPlayers ? "" : "disabled"}>Раздать слова <span aria-hidden="true">↗</span></button>`
          : `<span class="field-hint">Ведущий начнёт, когда будете готовы.</span>`}
        <button class="text-button" data-action="leave">Выйти</button>
      </div>
      ${!enoughPlayers ? '<p class="field-hint" style="margin:12px 0 0">Нужно ещё ' + (3 - room.players.length) + ' ' + (3 - room.players.length === 1 ? 'игрок' : 'игрока') + '. Открой другую вкладку и войди по коду.</p>' : ""}
    </section>`;
  }

  function renderWords(room) {
    const me = currentPlayer(room);
    if (!me) return renderMissingPlayer();
    const submitted = Boolean(room.words[me.id]);
    const done = room.players.filter((player) => room.words[player.id]).length;
    const owner = isHost(room);
    app.innerHTML = `<section class="panel panel-wide">
      <div class="step-line"><span class="active"></span><span class="active"></span><span></span></div>
      <div class="panel-heading">
        <p class="eyebrow">Шаг 1 · загадай слово</p>
        <h1>${submitted ? "Слово принято!" : "Какое будет слово?"}</h1>
        <p>${submitted ? "Оно попадёт другому игроку. Не говори его вслух и не подглядывай в устройство друга." : "Введи предмет, животное или известного человека. Твоё слово случайно достанется кому-то из друзей."}</p>
      </div>
      ${submitted
        ? `<div class="word-card"><span class="word-card-icon">🔒</span><p><strong>Слово скрыто</strong>Твоё слово сохранено — ты не увидишь его в игре.</p></div>`
        : `<form data-form="word">
          <div class="field"><label for="secret-word">Твоё секретное слово</label><input id="secret-word" name="word" maxlength="40" autocomplete="off" placeholder="Например, жираф" required></div>
          <button class="button button-primary" type="submit">Сохранить слово <span aria-hidden="true">↗</span></button>
        </form>`}
      <div class="players-title"><span>Слова готовы</span><span>${done} / ${room.players.length}</span></div>
      <div class="player-list">${room.players.map((player) => `<div class="player-row"><span class="player-person"><span class="avatar">${escapeHtml(player.name.slice(0, 1).toUpperCase())}</span>${escapeHtml(player.name)}</span><span class="player-badge">${room.words[player.id] ? "готово ✓" : "думает…"}</span></div>`).join("")}</div>
      ${owner && done === room.players.length
        ? '<div class="panel-actions"><button class="button button-primary" data-action="deal-words">Перемешать и начать <span aria-hidden="true">↗</span></button></div>'
        : owner && done < room.players.length
          ? '<p class="field-hint" style="margin-top:16px">Начнём, когда каждый игрок введёт своё слово.</p>'
          : ""}
    </section>`;
  }

  function renderGame(room) {
    const me = currentPlayer(room);
    if (!me) return renderMissingPlayer();
    if (room.status === "finished") return renderWinner(room);
    const round = room.round;
    const asker = playerById(room, round.askerId);
    const respondent = playerById(room, round.respondentId);
    if (!asker || !respondent) return renderMissingPlayer();
    const isAsker = me.id === asker.id;
    const isRespondent = me.id === respondent.id;
    const asked = Boolean(round.question);
    const answered = Boolean(round.answer);
    const role = isAsker
        ? `Ты угадываешь своё слово. Напиши вопрос для ${escapeHtml(respondent.name)}, затем прочитай ответ и попробуй угадать.`
      : isRespondent
          ? `${escapeHtml(asker.name)} угадывает своё слово. Ты видишь его слово — прочитай вопрос и напиши ответ.`
          : `Ты видишь слово ${escapeHtml(asker.name)}. Вопрос и ответ раунда будут видны всем игрокам.`;
    const targetWord = room.assignments[asker.id];
    const targetWordCard = isRespondent
        ? `<div class="word-card target-word"><span class="word-card-icon">🔎</span><p><strong>Слово ${escapeHtml(asker.name)}</strong>${escapeHtml(targetWord)}</p></div>`
        : "";
    const conversation = asked
        ? `<div class="conversation" aria-live="polite">
            <div class="chat-message chat-question"><span>Вопрос · ${escapeHtml(asker.name)}</span><p>${escapeHtml(round.question)}</p></div>
            ${answered
              ? `<div class="chat-message chat-answer"><span>Ответ · ${escapeHtml(respondent.name)}</span><p>${escapeHtml(round.answer)}</p></div>`
              : `<p class="chat-waiting">Ждём ответ от ${escapeHtml(respondent.name)}…</p>`}
          </div>`
        : `<p class="field-hint">После отправки вопрос и ответ появятся здесь у обоих игроков.</p>`;
    const questionForm = isAsker && !asked
        ? `<form data-form="question"><div class="field"><label for="round-question">Твой вопрос</label><textarea id="round-question" name="question" maxlength="240" rows="3" placeholder="Например: я живое существо?" required></textarea></div><button class="button button-primary" type="submit">Отправить вопрос</button></form>`
        : "";
    const answerForm = isRespondent && asked && !answered
        ? `<form data-form="answer"><div class="field"><label for="round-answer">Твой ответ</label><textarea id="round-answer" name="answer" maxlength="240" rows="3" placeholder="Напиши ответ или подсказку" required></textarea></div><button class="button button-primary" type="submit">Отправить ответ</button></form>`
        : "";
    const guessForm = isAsker && answered
      ? `<form class="guess-form" data-form="guess"><div class="field"><label class="field-hint" for="guess-word">Какое слово ты угадываешь?</label><input id="guess-word" name="guess" maxlength="40" autocomplete="off" placeholder="Твоя догадка" required></div><button class="button button-primary" type="submit">Проверить</button></form>
         <p class="guess-result">${round.lastGuess ? `«${escapeHtml(round.lastGuess)}» — пока не оно. Попробуй ещё!` : ""}</p>`
        : "";
    const visibleWords = room.players.filter((player) => player.id !== me.id).map((player) => `
      <div class="player-row">
        <span class="player-person"><span class="avatar">${escapeHtml(player.name.slice(0, 1).toUpperCase())}</span>${escapeHtml(player.name)}</span>
        <span class="word-value">${escapeHtml(room.assignments[player.id])}</span>
      </div>`).join("");
    const logs = room.history.slice(-4).reverse().map((entry) => `<div class="log-item">Раунд ${entry.number}: ${escapeHtml(entry.askerName)} спросил · ${escapeHtml(entry.result)}</div>`).join("");
    app.innerHTML = `<section class="panel panel-wide">
      <div class="step-line"><span class="active"></span><span class="active"></span><span class="active"></span></div>
      <div class="game-status"><span class="status-dot"></span> Раунд ${room.round.number} · слово каждого скрыто от него самого</div>
      <div class="game-pair">
        <div class="pair-person"><span class="avatar" style="margin:auto">${escapeHtml(asker.name.slice(0, 1).toUpperCase())}</span><strong>${escapeHtml(asker.name)}</strong><small>угадывает</small></div>
        <span class="pair-arrow" aria-hidden="true">←</span>
        <div class="pair-person"><span class="avatar" style="margin:auto">${escapeHtml(respondent.name.slice(0, 1).toUpperCase())}</span><strong>${escapeHtml(respondent.name)}</strong><small>отвечает</small></div>
      </div>
      <p class="role-copy">${role}</p>
      ${targetWordCard}
      ${conversation}
      ${questionForm}
      ${answerForm}
      ${guessForm}
      <details class="other-words" open><summary>Слова друзей (твоё скрыто)</summary>${visibleWords}</details>
      ${logs ? `<div class="round-log"><h3>Предыдущие раунды</h3>${logs}</div>` : ""}
      ${isHost(room) ? '<div class="panel-actions"><button class="text-button" data-action="next-round">Пропустить ход и выбрать новую пару ↗</button></div>' : ""}
    </section>`;
  }

  function renderWinner(room) {
    const winner = playerById(room, room.winnerId);
    app.innerHTML = `<section class="panel">
      <div class="panel-heading"><p class="eyebrow">Игра окончена</p></div>
      <div class="winner"><div class="winner-icon">🎉</div><h2>${winner ? escapeHtml(winner.name) : "Победа!"} угадал!</h2><p>Это было слово «${escapeHtml(room.winningWord)}». Отличная игра!</p></div>
      <div class="players-title"><span>Игроки</span><span>${room.players.length} участников</span></div>
      <div class="player-list">${room.players.map((player) => playerRow(player, room)).join("")}</div>
      ${isHost(room) ? '<div class="panel-actions"><button class="button button-primary" data-action="play-again">Сыграть ещё раз</button></div>' : '<p class="field-hint" style="margin-top:17px">Попроси ведущего начать новую игру.</p>'}
    </section>`;
  }

  function renderMissingPlayer() {
    app.innerHTML = `<section class="panel"><div class="panel-heading"><p class="eyebrow">Ой!</p><h1>Ты не в этой комнате</h1><p>Похоже, ссылка на игру устарела. Вернись на главную и создай новую комнату.</p></div><button class="button button-primary" data-action="leave">На главную</button></section>`;
  }

  function render() {
    if (screen === "create") return renderCreate();
    if (screen === "join") return renderJoin();
    if (screen === "home") return renderHome();
    const code = sessionStorage.getItem(ROOM_CODE_KEY);
    const room = code && readRoom(code);
    if (!room) {
      screen = "home";
      return renderHome();
    }
    if (room.status === "lobby") return renderLobby(room);
    if (room.status === "words") return renderWords(room);
    return renderGame(room);
  }

  async function createRoom(name) {
    if (backendStatus === "connecting") return showToast("Подожди, подключаемся к Supabase.");
    if (backendStatus === "error") return showToast("Supabase не подключён. Проверь настройки и перезагрузи страницу.");
    const code = makeRoomCode();
    const id = backendStatus === "online"
      ? backendUserId
      : crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    const room = {
      code,
      hostId: id,
      players: [{ id, name }],
      status: "lobby",
      words: {},
      assignments: {},
      round: null,
      history: [],
      createdAt: Date.now()
    };
    try {
      if (backendStatus === "online") await saveRemoteRoom(room, true);
      else cacheRoom(room);
    } catch (error) {
      showToast(friendlyBackendError(error));
      return;
    }
    sessionStorage.setItem(ROOM_CODE_KEY, code);
    sessionStorage.setItem(PLAYER_ID_KEY, id);
    screen = "room";
    subscribeToRoom(code);
    render();
  }

  async function joinRoom(code, name) {
    if (backendStatus === "connecting") return showToast("Подожди, подключаемся к Supabase.");
    if (backendStatus === "error") return showToast("Supabase не подключён. Проверь настройки и перезагрузи страницу.");
    let room;
    let id;
    if (backendStatus === "online") {
      try {
        const { data, error } = await supabaseClient.rpc("join_game_room", {
          p_room_code: code,
          p_player_name: name
        });
        if (error) throw error;
        if (data && data.error) {
          const errors = {
            not_found: "Комната с таким кодом не найдена.",
            already_started: "Игра уже началась — присоединиться нельзя.",
            room_full: "В комнате уже максимум — 10 игроков.",
            name_taken: "Такое имя уже занято в этой комнате.",
            invalid_name: "Имя должно быть длиной от 1 до 24 символов.",
            not_authenticated: "Не удалось подтвердить игрока. Перезагрузи страницу."
          };
          return showToast(errors[data.error] || "Не удалось войти в комнату.");
        }
        room = data && data.room;
        if (!room) return showToast("Supabase не вернул данные комнаты.");
        id = backendUserId;
      } catch (error) {
        return showToast(friendlyBackendError(error));
      }
    } else {
      room = readRoom(code);
      if (!room) return showToast("Комната с таким кодом не найдена в этом браузере.");
      if (room.status !== "lobby") return showToast("Игра уже началась — присоединиться нельзя.");
      if (room.players.length >= 10) return showToast("В комнате уже максимум — 10 игроков.");
      if (room.players.some((player) => player.name.toLocaleLowerCase("ru") === name.toLocaleLowerCase("ru"))) {
        return showToast("Такое имя уже занято в этой комнате.");
      }
      id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
      room.players.push({ id, name });
      cacheRoom(room);
    }
    cacheRoom(room);
    sessionStorage.setItem(ROOM_CODE_KEY, code);
    sessionStorage.setItem(PLAYER_ID_KEY, id);
    screen = "room";
    subscribeToRoom(code);
    render();
  }

  function shuffle(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  }

  function chooseRound(room, number) {
    const players = shuffle(room.players);
    return {
      number,
      askerId: players[0].id,
      respondentId: players[1].id,
      question: null,
      answer: null,
      lastGuess: ""
    };
  }

  function dealWords(room) {
    if (room.players.some((player) => !room.words[player.id])) {
      showToast("Каждый игрок должен сначала ввести слово.");
      return;
    }
    const owners = shuffle(room.players);
    const recipients = [...owners.slice(1), owners[0]];
    const assignments = {};
    recipients.forEach((recipient, index) => {
      assignments[recipient.id] = room.words[owners[index].id];
    });
    room.assignments = assignments;
    room.status = "playing";
    room.round = chooseRound(room, 1);
    room.history = [];
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "home") {
      screen = "home";
      sessionStorage.removeItem(ROOM_CODE_KEY);
      sessionStorage.removeItem(PLAYER_ID_KEY);
      render();
    } else if (action === "create") {
      screen = "create";
      render();
    } else if (action === "join") {
      screen = "join";
      render();
    } else if (action === "resume") {
      screen = "room";
      render();
    } else if (action === "leave") {
      sessionStorage.removeItem(ROOM_CODE_KEY);
      sessionStorage.removeItem(PLAYER_ID_KEY);
      screen = "home";
      render();
    } else if (action === "copy-code") {
      const code = sessionStorage.getItem(ROOM_CODE_KEY);
      if (navigator.clipboard && code) navigator.clipboard.writeText(code).then(() => showToast("Код скопирован!")).catch(() => showToast(`Код комнаты: ${code}`));
      else if (code) showToast(`Код комнаты: ${code}`);
    } else if (action === "start-words") {
      updateRoom((room) => {
        if (room.hostId !== currentPlayerId()) return showToast("Только ведущий может начать игру.");
        if (room.players.length < 3) return showToast("Для игры нужно хотя бы 3 игрока.");
        room.status = "words";
        room.words = {};
      });
    } else if (action === "deal-words") {
      updateRoom((room) => {
        if (room.hostId !== currentPlayerId()) return showToast("Только ведущий может раздать слова.");
        if (room.status !== "words") return showToast("Сбор слов ещё не завершён.");
        dealWords(room);
      });
    } else if (action === "next-round") {
      updateRoom((room) => {
        if (room.hostId !== currentPlayerId()) return showToast("Только ведущий может пропустить ход.");
        const asker = playerById(room, room.round.askerId);
        room.history.push({
          number: room.round.number,
          askerName: asker.name,
          result: "ход пропущен"
        });
        room.round = chooseRound(room, room.round.number + 1);
      });
    } else if (action === "play-again") {
      updateRoom((room) => {
        if (room.hostId !== currentPlayerId()) return;
        room.status = "words";
        room.words = {};
        room.assignments = {};
        room.round = null;
        room.history = [];
        room.winnerId = null;
        room.winningWord = null;
      });
    }
  });

  document.addEventListener("submit", (event) => {
    const form = event.target.closest("form[data-form]");
    if (!form) return;
    event.preventDefault();
    const data = new FormData(form);
    if (form.dataset.form === "create") {
      const name = String(data.get("name") || "").trim();
      if (!name) return showToast("Введи имя.");
      createRoom(name);
    } else if (form.dataset.form === "join") {
      const code = String(data.get("code") || "").trim().toUpperCase();
      const name = String(data.get("name") || "").trim();
      if (!/^[A-Z0-9]{6}$/.test(code)) return showToast("Код должен состоять из 6 символов.");
      if (!name) return showToast("Введи имя.");
      joinRoom(code, name);
    } else if (form.dataset.form === "word") {
      const word = String(data.get("word") || "").trim();
      if (!word) return showToast("Введи слово.");
      updateRoom((room) => {
        if (room.status !== "words") return showToast("Сбор слов уже завершён.");
        room.words[currentPlayerId()] = word;
      });
    } else if (form.dataset.form === "question") {
      const question = String(data.get("question") || "").trim();
      if (!question) return showToast("Напиши вопрос.");
      updateRoom((room) => {
        if (room.round.askerId !== currentPlayerId()) return showToast("Вопрос может отправить только угадывающий.");
        if (room.round.question) return showToast("Вопрос уже отправлен.");
        room.round.question = question;
      });
    } else if (form.dataset.form === "answer") {
      const answer = String(data.get("answer") || "").trim();
      if (!answer) return showToast("Напиши ответ.");
      updateRoom((room) => {
        if (room.round.respondentId !== currentPlayerId()) return showToast("Ответить может только выбранный игрок.");
        if (!room.round.question) return showToast("Сначала дождись вопроса.");
        if (room.round.answer) return showToast("Ответ уже отправлен.");
        room.round.answer = answer;
      });
    } else if (form.dataset.form === "guess") {
      const guess = String(data.get("guess") || "").trim();
      if (!guess) return showToast("Введи свою догадку.");
      updateRoom((room) => {
        if (room.round.askerId !== currentPlayerId()) return showToast("Угадывать может только выбранный игрок.");
        if (!room.round.answer) return showToast("Сначала дождись ответа.");
        const correct = guess.localeCompare(room.assignments[currentPlayerId()], undefined, { sensitivity: "accent" }) === 0;
        if (correct) {
          room.status = "finished";
          room.winnerId = currentPlayerId();
          room.winningWord = room.assignments[currentPlayerId()];
          return;
        }
        room.round.lastGuess = guess;
        const asker = playerById(room, room.round.askerId);
        room.history.push({
          number: room.round.number,
          askerName: asker.name,
          result: `вопрос «${room.round.question}» · ответ «${room.round.answer}» · догадка «${guess}»`
        });
        room.round = chooseRound(room, room.round.number + 1);
      });
    }
  });

  window.addEventListener("storage", (event) => {
    if (!event.key || !event.key.startsWith(STORAGE_PREFIX)) return;
    const code = event.key.slice(STORAGE_PREFIX.length);
    if (event.newValue) {
      try {
        roomCache.set(code, JSON.parse(event.newValue));
      } catch (error) {
        console.error("Не удалось обновить кеш комнаты:", error);
      }
    } else {
      roomCache.delete(code);
    }
    render();
  });

  updateConnectionLabel();
  render();
  initializeBackend();
})();