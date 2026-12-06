const ID = '6b1526fa9ae09061bb9b04c3';
const BASE_URL = ['https://api', 'jsonbin', 'io/v3/b/' + ID].join('.');
const API_KEY = '$2a$10$XHIe14lK83jV1Qc/ndKIMO6Ki8w0QuHY2ZgomoULqBcyO/65mBJP6';

const $ = id => document.getElementById(id);
let currentUser = JSON.parse(localStorage.getItem('school_user'));
let viewedIds = JSON.parse(localStorage.getItem('school_viewed_ids')) || [];
let currentFilter = 'all';
let selectedImage = null;
let posts = [];
let users = [];
let activeProfileUser = null;

// 1. Загрузка и сохранение базы (посты + пользователи)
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
        
        if (currentUser && !users.find(u => u.id === currentUser.id)) {
            users.push(currentUser);
            await saveDB(posts, users);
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
        renderCurrentView();
    } catch {
        alert('Ошибка сохранения! Возможно, фото слишком тяжелое.');
    }
}

// Проверка уникальности фамилии
function isLastNameTaken(lastName, excludeUserId = null) {
    const clean = lastName.trim().toLowerCase();
    return users.some(u => u.id !== excludeUserId && (u.lastName || '').trim().toLowerCase() === clean);
}

// 2. Регистрация и старт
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
        userClass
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
    $('myProfileBtn').textContent = `👤 ${currentUser.fullName} • ${currentUser.userClass}`;
}

$('refreshBtn').onclick = loadDB;
$('homeLogo').onclick = () => closeProfile();
$('myProfileBtn').onclick = () => openProfile(currentUser.id, `${currentUser.fullName} (${currentUser.userClass})`);
$('backToFeedBtn').onclick = () => closeProfile();

// 3. Сжатие и выбор фото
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

// 4. Публикация новости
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
// 5. Профили и редактирование
function openProfile(userId, fallbackName) {
    const foundUser = users.find(u => u.id === userId);
    if (foundUser) {
        activeProfileUser = foundUser;
    } else {
        activeProfileUser = {
            id: userId || fallbackName,
            fullName: fallbackName.split(' (')[0],
            userClass: (fallbackName.match(/\(([^)]+)\)/) || ['', 'Ученик'])[1]
        };
    }

    $('feedView').classList.add('hidden');
    $('profileView').classList.remove('hidden');
    $('editProfileForm').classList.add('hidden');
    $('editError').classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderProfile();
}

function closeProfile() {
    activeProfileUser = null;
    $('profileView').classList.add('hidden');
    $('feedView').classList.remove('hidden');
    renderFeed();
}

function renderCurrentView() {
    if (activeProfileUser) {
        const freshUser = users.find(u => u.id === activeProfileUser.id);
        if (freshUser) activeProfileUser = freshUser;
        renderProfile();
    } else {
        renderFeed();
    }
}

function renderProfile() {
    const isMyProfile = activeProfileUser.id === currentUser.id;
    const userPosts = posts.filter(p => 
        p.authorId === activeProfileUser.id || 
        (!p.authorId && p.author.startsWith(activeProfileUser.fullName))
    );

    const totalLikes = userPosts.reduce((sum, p) => sum + (p.likedUsers ? p.likedUsers.length : 0), 0);

    $('profileAvatar').textContent = (activeProfileUser.fullName[0] || 'У').toUpperCase();
    $('profileName').textContent = activeProfileUser.fullName;
    $('profileClass').textContent = `Класс: ${activeProfileUser.userClass}`;
    $('profilePostsCount').textContent = userPosts.length;
    $('profileLikesCount').textContent = totalLikes;
    $('profilePostsTitle').textContent = isMyProfile ? 'Мои публикации' : `Публикации: ${activeProfileUser.fullName}`;

    $('editProfileToggleBtn').classList.toggle('hidden', !isMyProfile);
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

    const oldAuthorLabel = `${currentUser.fullName} (${currentUser.userClass})`;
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
        const isAuthor = p.authorId === currentUser.id || p.author === oldAuthorLabel;
        const updatedComments = (p.comments || []).map(c => 
            (c.authorId === currentUser.id || c.author === oldAuthorLabel)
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

// 6. Фильтры, удаление и отрисовка постов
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
        const isMyPost = post.authorId === currentUser.id || post.author === `${currentUser.fullName} (${currentUser.userClass})`;

        if (!isViewed) card.classList.add('unviewed');

        const authorEl = clone.querySelector('.post-author');
        authorEl.textContent = post.author;
        authorEl.onclick = () => openProfile(post.authorId, post.author);

        clone.querySelector('.post-date').textContent = post.date;
        clone.querySelector('.card-text').textContent = post.text;

        if (post.image) {
            const img = clone.querySelector('.card-image');
            img.src = post.image;
            img.classList.remove('hidden');
        }

        const delBtn = clone.querySelector('.delete-post-btn');
        if (isMyPost) {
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
        comments.forEach(c => {
            const cClone = commentTpl.content.cloneNode(true);
            const cAuthor = cClone.querySelector('.comment-author');
            cAuthor.textContent = c.author + ':';
            cAuthor.onclick = () => openProfile(c.authorId, c.author);
            cClone.querySelector('.comment-text').textContent = c.text;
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
