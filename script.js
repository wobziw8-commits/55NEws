const ID = '6b1526fa9ae09061bb9b04c3';
const BASE_URL = ['https://api', 'jsonbin', 'io/v3/b/' + ID].join('.');
const API_KEY = '$2a$10$XHIe14lK83jV1Qc/ndKIMO6Ki8w0QuHY2ZgomoULqBcyO/65mBJP6';
const ADMIN_SECRET = 'BEKAAMAN4024';

const $ = id => document.getElementById(id);
let currentUser = JSON.parse(localStorage.getItem('school_user'));
let viewedIds = JSON.parse(localStorage.getItem('school_viewed_ids')) || [];
let isAdmin = localStorage.getItem('school_admin_unlocked') === 'true';
let currentFilter = 'all';
let selectedImage = null;
let posts = [];
let users = [];
let activeView = 'feed';
let activeProfileUser = null;

function getVerifiedHTML(userId, fallbackAuthorName = '') {
    const u = users.find(user => user.id === userId) || 
              users.find(user => fallbackAuthorName && fallbackAuthorName.toLowerCase().includes(user.fullName.toLowerCase()));
    return (u && u.verified) ? `<span class="verified-badge" title="Подтверждённый аккаунт">✓</span>` : '';
}

async function loadDB() {
    $('refreshBtn').classList.add('spinning');
    try {
        const res = await fetch(`${BASE_URL}/latest`, {
            headers: { 'X-Master-Key': API_KEY, 'X-Bin-Meta': 'false' }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        posts = Array.isArray(data.posts) ? data.posts : [];
        users = Array.isArray(data.users) ? data.users : [];
        
        if (currentUser) {
            const dbUser = users.find(u => u.id === currentUser.id);
            if (!dbUser) {
                users.push(currentUser);
                await saveDB(posts, users);
            } else {
                currentUser = dbUser;
                localStorage.setItem('school_user', JSON.stringify(currentUser));
                updateHeaderBadge();
            }
        }
        renderCurrentView();
    } catch (err) {
        console.error(err);
        $('newsFeed').innerHTML = `<div class="empty-state">Ошибка подключения к базе (${err.message}) ⚠️</div>`;
    } finally {
        $('refreshBtn').classList.remove('spinning');
    }
}

async function saveDB(newPosts, newUsers = users) {
    try {
        const res = await fetch(BASE_URL, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'X-Master-Key': API_KEY },
            body: JSON.stringify({ posts: newPosts, users: newUsers })
        });
        if (!res.ok) throw new Error();
        posts = newPosts;
        users = newUsers;
        updateHeaderBadge();
        renderCurrentView();
    } catch {
        alert('Ошибка сохранения! Возможно, фото слишком тяжелое.');
    }
}
$('homeLogo').ondblclick = () => {
    if (isAdmin) {
        alert('Режим администратора уже активен 🛡️');
        return;
    }
    $('adminPasswordInput').value = '';
    $('adminError').classList.add('hidden');
    $('adminModal').classList.remove('hidden');
    $('adminPasswordInput').focus();
};

$('closeAdminModalBtn').onclick = () => $('adminModal').classList.add('hidden');

$('adminForm').onsubmit = e => {
    e.preventDefault();
    const entered = $('adminPasswordInput').value.trim();
    if (entered === ADMIN_SECRET) {
        isAdmin = true;
        localStorage.setItem('school_admin_unlocked', 'true');
        $('adminModal').classList.add('hidden');
        updateHeaderBadge();
        renderCurrentView();
        alert('Доступ администратора активирован! Теперь вы можете выдавать галочки в профилях и удалять любые посты/комментарии 🛡️');
    } else {
        $('adminError').textContent = 'Неверный секретный пароль!';
        $('adminError').classList.remove('hidden');
    }
};

function isLastNameTaken(lastName, excludeUserId = null) {
    const clean = lastName.trim().toLowerCase();
    return users.some(u => u.id !== excludeUserId && (u.lastName || '').trim().toLowerCase() === clean);
}

if (!currentUser) {
    $('authModal').classList.remove('hidden');
} else {
    startApp();
}

$('authForm').onsubmit = async e => {
    e.preventDefault();
    const firstName = $('firstName').value.trim();
    const lastName = $('lastName').value.trim();
    const userClass = $('userClass').value.trim();
    const errEl = $('authError');

    $('authSubmitBtn').disabled = true;
    errEl.classList.add('hidden');

    try {
        const res = await fetch(`${BASE_URL}/latest`, {
            headers: { 'X-Master-Key': API_KEY, 'X-Bin-Meta': 'false' }
        });
        const data = await res.json();
        posts = Array.isArray(data.posts) ? data.posts : [];
        users = Array.isArray(data.users) ? data.users : [];
    } catch {}

    if (isLastNameTaken(lastName)) {
        errEl.textContent = `Фамилия «${lastName}» уже занята другим учеником!`;
        errEl.classList.remove('hidden');
        $('authSubmitBtn').disabled = false;
        return;
    }

    currentUser = {
        id: 'u_' + Date.now(),
        firstName,
        lastName,
        fullName: `${firstName} ${lastName}`,
        userClass,
        verified: false
    };

    localStorage.setItem('school_user', JSON.stringify(currentUser));
    await saveDB(posts, [...users, currentUser]);

    $('authModal').classList.add('hidden');
    $('authSubmitBtn').disabled = false;
    startApp();
};

function startApp() {
    $('app').classList.remove('hidden');
    updateHeaderBadge();
    loadDB();
}

function updateHeaderBadge() {
    if (!currentUser) return;
    const shield = isAdmin ? '🛡️ ' : '👤 ';
    const badge = getVerifiedHTML(currentUser.id);
    $('myProfileBtn').innerHTML = `${shield}${currentUser.fullName} • ${currentUser.userClass}${badge}`;
}
$('refreshBtn').onclick = loadDB;
$('homeLogo').onclick = () => switchView('feed');
$('usersListBtn').onclick = () => switchView('users');
$('backFromUsersBtn').onclick = () => switchView('feed');
$('backToFeedBtn').onclick = () => switchView('feed');
$('myProfileBtn').onclick = () => openProfile(currentUser.id, `${currentUser.fullName} (${currentUser.userClass})`);

function switchView(viewName) {
    activeView = viewName;
    $('feedView').classList.toggle('hidden', viewName !== 'feed');
    $('usersView').classList.toggle('hidden', viewName !== 'users');
    $('profileView').classList.toggle('hidden', viewName !== 'profile');
    renderCurrentView();
}

function renderCurrentView() {
    if (activeView === 'users') {
        renderUsersDirectory();
    } else if (activeView === 'profile' && activeProfileUser) {
        const fresh = users.find(u => u.id === activeProfileUser.id);
        if (fresh) activeProfileUser = fresh;
        renderProfile();
    } else {
        renderFeed();
    }
}

$('postImage').onchange = function() {
    const file = this.files[0];
    if (!file) return;
    $('fileName').textContent = file.name;

    const reader = new FileReader();
    reader.onload = e => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const scale = Math.min(1, 600 / img.width);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            selectedImage = canvas.toDataURL('image/jpeg', 0.7);
            $('imagePreview').src = selectedImage;
            $('imagePreviewContainer').classList.remove('hidden');
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
};

$('removeImageBtn').onclick = () => {
    $('postImage').value = '';
    $('fileName').textContent = '';
    selectedImage = null;
    $('imagePreviewContainer').classList.add('hidden');
};

$('postForm').onsubmit = async e => {
    e.preventDefault();
    const text = $('postText').value.trim();
    if (!text) return;

    $('publishBtn').disabled = true;
    $('publishBtn').textContent = 'Отправка...';

    await loadDB();

    const now = new Date();
    const newPost = {
        id: Date.now(),
        authorId: currentUser.id,
        author: `${currentUser.fullName} (${currentUser.userClass})`,
        date: now.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }) + ' в ' + now.toTimeString().slice(0, 5),
        text,
        image: selectedImage,
        likedUsers: [],
        comments: []
    };

    markViewed(newPost.id);
    await saveDB([newPost, ...posts]);

    $('postText').value = '';
    $('removeImageBtn').click();
    $('publishBtn').disabled = false;
    $('publishBtn').textContent = 'Опубликовать';
};

$('userSearchInput').oninput = () => renderUsersDirectory();

function renderUsersDirectory() {
    const query = $('userSearchInput').value.trim().toLowerCase();
    $('totalUsersCount').textContent = users.length;
    const container = $('usersDirectoryList');
    container.innerHTML = '';

    const filteredUsers = users.filter(u => 
        (u.fullName || '').toLowerCase().includes(query) ||
        (u.userClass || '').toLowerCase().includes(query)
    );

    if (!filteredUsers.length) {
        container.innerHTML = `<div class="empty-state">Ученики не найдены 🔍</div>`;
        return;
    }

    filteredUsers.forEach(u => {
        const item = document.createElement('div');
        item.className = 'user-list-item';
        const verifiedBadge = u.verified ? `<span class="verified-badge" title="Подтверждённый аккаунт">✓</span>` : '';
        
        item.innerHTML = `
            <div class="user-list-left">
                <div class="mini-avatar">${(u.fullName[0] || 'У').toUpperCase()}</div>
                <div class="user-list-name">${u.fullName}${verifiedBadge}</div>
            </div>
            <span class="user-list-class">${u.userClass}</span>
        `;
        item.onclick = () => openProfile(u.id, `${u.fullName} (${u.userClass})`);
        container.appendChild(item);
    });
}
function openProfile(userId, fallbackName) {
    const foundUser = users.find(u => u.id === userId) || 
                      users.find(u => fallbackName && fallbackName.toLowerCase().includes(u.fullName.toLowerCase()));
    
    if (foundUser) {
        activeProfileUser = foundUser;
    } else {
        activeProfileUser = {
            id: userId || fallbackName,
            fullName: fallbackName.split(' (')[0],
            userClass: (fallbackName.match(/\(([^)]+)\)/) || ['', 'Ученик'])[1],
            verified: false
        };
    }

    $('editProfileForm').classList.add('hidden');
    $('editError').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    switchView('profile');
}

function renderProfile() {
    const isMyProfile = activeProfileUser.id === currentUser.id;
    const isRealUserInDB = users.some(u => u.id === activeProfileUser.id);
    const userPosts = posts.filter(p => 
        p.authorId === activeProfileUser.id || 
        (p.author && p.author.toLowerCase().includes(activeProfileUser.fullName.toLowerCase()))
    );

    const totalLikes = userPosts.reduce((sum, p) => sum + (p.likedUsers ? p.likedUsers.length : 0), 0);
    const verifiedBadge = activeProfileUser.verified ? `<span class="verified-badge" title="Подтверждённый аккаунт">✓</span>` : '';

    $('profileAvatar').textContent = (activeProfileUser.fullName[0] || 'У').toUpperCase();
    $('profileName').innerHTML = `${activeProfileUser.fullName}${verifiedBadge}`;
    $('profileClass').textContent = `Класс: ${activeProfileUser.userClass}`;
    $('profilePostsCount').textContent = userPosts.length;
    $('profileLikesCount').textContent = totalLikes;
    $('profilePostsTitle').textContent = isMyProfile ? 'Мои публикации' : `Публикации: ${activeProfileUser.fullName}`;

    $('editProfileToggleBtn').classList.toggle('hidden', !isMyProfile);

    const verifyBtn = $('verifyUserBtn');
    if (isAdmin && isRealUserInDB) {
        verifyBtn.classList.remove('hidden');
        if (activeProfileUser.verified) {
            verifyBtn.textContent = '✖️ Снять галочку';
            verifyBtn.classList.add('is-verified');
        } else {
            verifyBtn.textContent = '☑️ Выдать галочку';
            verifyBtn.classList.remove('is-verified');
        }
        verifyBtn.onclick = async () => {
            verifyBtn.disabled = true;
            await loadDB();
            const updatedUsers = users.map(u => 
                u.id === activeProfileUser.id ? { ...u, verified: !u.verified } : u
            );
            await saveDB(posts, updatedUsers);
            verifyBtn.disabled = false;
        };
    } else {
        verifyBtn.classList.add('hidden');
    }

    renderPostList(userPosts, $('profileFeed'), 'У этого пользователя пока нет публикаций 📭');
}

$('editProfileToggleBtn').onclick = () => {
    const parts = currentUser.fullName.split(' ');
    $('editFirstName').value = currentUser.firstName || parts[0] || '';
    $('editLastName').value = currentUser.lastName || parts.slice(1).join(' ') || '';
    $('editUserClass').value = currentUser.userClass || '';
    $('editError').classList.add('hidden');
    $('editProfileForm').classList.toggle('hidden');
};

$('cancelEditBtn').onclick = () => $('editProfileForm').classList.add('hidden');

$('editProfileForm').onsubmit = async e => {
    e.preventDefault();
    const newFirst = $('editFirstName').value.trim();
    const newLast = $('editLastName').value.trim();
    const newClass = $('editUserClass').value.trim();
    const errEl = $('editError');

    $('saveProfileBtn').disabled = true;
    await loadDB();

    if (isLastNameTaken(newLast, currentUser.id)) {
        errEl.textContent = `Фамилия «${newLast}» уже занята другим учеником!`;
        errEl.classList.remove('hidden');
        $('saveProfileBtn').disabled = false;
        return;
    }

    const oldFullName = currentUser.fullName;
    const newFullName = `${newFirst} ${newLast}`;
    const newAuthorLabel = `${newFullName} (${newClass})`;

    currentUser.firstName = newFirst;
    currentUser.lastName = newLast;
    currentUser.fullName = newFullName;
    currentUser.userClass = newClass;

    localStorage.setItem('school_user', JSON.stringify(currentUser));
    updateHeaderBadge();

    const updatedUsers = users.map(u => u.id === currentUser.id ? currentUser : u);
    const updatedPosts = posts.map(p => {
        const isAuthor = p.authorId === currentUser.id || (p.author && p.author.toLowerCase().includes(oldFullName.toLowerCase()));
        const updatedComments = (p.comments || []).map(c => 
            (c.authorId === currentUser.id || (c.author && c.author.toLowerCase().includes(oldFullName.toLowerCase())))
                ? { ...c, authorId: currentUser.id, author: newAuthorLabel }
                : c
        );
        return isAuthor 
            ? { ...p, authorId: currentUser.id, author: newAuthorLabel, comments: updatedComments }
            : { ...p, comments: updatedComments };
    });

    await saveDB(updatedPosts, updatedUsers);
    $('saveProfileBtn').disabled = false;
    $('editProfileForm').classList.add('hidden');
};
function markViewed(id) {
    if (!viewedIds.includes(id)) {
        viewedIds.push(id);
        localStorage.setItem('school_viewed_ids', JSON.stringify(viewedIds));
    }
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderFeed();
    };
});

function renderFeed() {
    $('unviewedCount').textContent = posts.filter(p => !viewedIds.includes(p.id)).length;
    const filtered = posts.filter(p => {
        const isViewed = viewedIds.includes(p.id);
        if (currentFilter === 'unviewed') return !isViewed;
        if (currentFilter === 'viewed') return isViewed;
        return true;
    });
    renderPostList(filtered, $('newsFeed'), 'В этой категории пока нет новостей 📭');
}

function renderPostList(listToRender, container, emptyMessage) {
    container.innerHTML = '';
    if (!listToRender.length) {
        container.innerHTML = `<div class="empty-state">${emptyMessage}</div>`;
        return;
    }

    const postTpl = $('postTemplate');
    const commentTpl = $('commentTemplate');

    listToRender.forEach(post => {
        const clone = postTpl.content.cloneNode(true);
        const card = clone.querySelector('.news-card');
        const isViewed = viewedIds.includes(post.id);
        const likes = post.likedUsers || [];
        const isLiked = likes.includes(currentUser.id);
        const isMyPost = post.authorId === currentUser.id || 
            (post.author && post.author.toLowerCase().includes(currentUser.fullName.toLowerCase()));

        if (!isViewed) card.classList.add('unviewed');

        const authorEl = clone.querySelector('.post-author');
        authorEl.innerHTML = `${post.author}${getVerifiedHTML(post.authorId, post.author)}`;
        authorEl.onclick = () => openProfile(post.authorId, post.author);

        clone.querySelector('.post-date').textContent = post.date;
        clone.querySelector('.card-text').textContent = post.text;

        if (post.image) {
            const img = clone.querySelector('.card-image');
            img.src = post.image;
            img.classList.remove('hidden');
        }

        const delBtn = clone.querySelector('.delete-post-btn');
        if (isMyPost || isAdmin) {
            delBtn.classList.remove('hidden');
            delBtn.onclick = async () => {
                if (!confirm('Точно удалить эту новость?')) return;
                delBtn.disabled = true;
                await loadDB();
                await saveDB(posts.filter(p => p.id !== post.id));
            };
        }

        const viewBtn = clone.querySelector('.view-status-btn');
        viewBtn.textContent = isViewed ? '✓ Просмотрено' : 'Отметить прочитанным';
        if (isViewed) viewBtn.classList.add('viewed');
        viewBtn.onclick = () => {
            viewedIds = isViewed ? viewedIds.filter(id => id !== post.id) : [...viewedIds, post.id];
            localStorage.setItem('school_viewed_ids', JSON.stringify(viewedIds));
            renderCurrentView();
        };

        const likeBtn = clone.querySelector('.like-btn');
        if (isLiked) likeBtn.classList.add('liked');
        clone.querySelector('.like-icon').textContent = isLiked ? '❤️' : '🤍';
        clone.querySelector('.like-count').textContent = likes.length;
        likeBtn.onclick = async () => {
            await loadDB();
            const target = posts.find(p => p.id === post.id);
            if (!target) return;
            target.likedUsers = target.likedUsers || [];
            target.likedUsers = target.likedUsers.includes(currentUser.id)
                ? target.likedUsers.filter(id => id !== currentUser.id)
                : [...target.likedUsers, currentUser.id];
            markViewed(post.id);
            await saveDB(posts);
        };

        const comments = post.comments || [];
        clone.querySelector('.comment-count').textContent = comments.length;
        const list = clone.querySelector('.comment-list');
        comments.forEach((c, cIndex) => {
            const cClone = commentTpl.content.cloneNode(true);
            const cAuthor = cClone.querySelector('.comment-author');
            cAuthor.innerHTML = `${c.author}${getVerifiedHTML(c.authorId, c.author)}:`;
            cAuthor.onclick = () => openProfile(c.authorId, c.author);
            cClone.querySelector('.comment-text').textContent = c.text;

            const delCommentBtn = cClone.querySelector('.delete-comment-btn');
            if (isAdmin) {
                delCommentBtn.classList.remove('hidden');
                delCommentBtn.onclick = async () => {
                    if (!confirm('Удалить этот комментарий?')) return;
                    await loadDB();
                    const target = posts.find(p => p.id === post.id);
                    if (target && target.comments) {
                        target.comments.splice(cIndex, 1);
                        await saveDB(posts);
                    }
                };
            }

            list.appendChild(cClone);
        });

        const input = clone.querySelector('.comment-input');
        clone.querySelector('.comment-focus-btn').onclick = () => input.focus();
        clone.querySelector('.comment-form').onsubmit = async e => {
            e.preventDefault();
            const text = input.value.trim();
            if (!text) return;
            input.disabled = true;
            await loadDB();
            const target = posts.find(p => p.id === post.id);
            if (target) {
                target.comments = [...(target.comments || []), {
                    authorId: currentUser.id,
                    author: `${currentUser.fullName} (${currentUser.userClass})`,
                    text
                }];
                markViewed(post.id);
                await saveDB(posts);
            }
        };

        container.appendChild(clone);
    });
}
