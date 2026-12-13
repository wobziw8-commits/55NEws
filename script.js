// ================= ДАННЫЕ И ИНГРЕДИЕНТЫ =================
const STEPS = [
  {
    id: 'dough',
    title: '1. Выберите тесто',
    hint: 'Основа задает характер всей пиццы',
    multi: false,
    options: [
      { id: 'classic', name: 'Классическое', desc: 'Пышный золотистый бортик', icon: '🥖', color: '#f3d5a5', crust: '#d99b52', tags: ['classic', 'universal'] },
      { id: 'thin', name: 'Тонкое римское', desc: 'Хрустящее и легкое', icon: '🫓', color: '#f7e1b5', crust: '#c9883e', tags: ['light', 'universal'] },
      { id: 'cheese_crust', name: 'Сырный борт', desc: 'С расплавленной моцареллой внутри', icon: '🧀', color: '#f4d08c', crust: '#e09f3e', tags: ['rich', 'cheese'] },
      { id: 'rye', name: 'Ржаное цельнозерновое', desc: 'Темное с насыщенным вкусом', icon: '🌾', color: '#b08968', crust: '#7f5539', tags: ['rustic', 'meat'] },
      { id: 'black', name: 'Черное (чернила каракатицы)', desc: 'Эффектное и необычное', icon: '🖤', color: '#3a3a3c', crust: '#1c1c1e', tags: ['seafood', 'exotic'] }
    ]
  },
  {
    id: 'shape',
    title: '2. Форма пиццы',
    hint: 'Выберите геометрию подачи',
    multi: false,
    options: [
      { id: 'round', name: 'Классический круг', desc: 'Идеальная симметрия', icon: '⭕', tags: ['classic'] },
      { id: 'square', name: 'Сицилийский квадрат', desc: 'Больше места для начинки', icon: '🟥', tags: ['hearty'] },
      { id: 'heart', name: 'Романтичное сердце', desc: 'Для особого ужина', icon: '❤️', tags: ['sweet', 'classic'] },
      { id: 'oval', name: 'Римская лодочка (овал)', desc: 'Вытянутая форма', icon: '🏉', tags: ['light'] }
    ]
  },
  {
    id: 'sauce',
    title: '3. Выберите соус',
    hint: 'Соус объединяет все ингредиенты',
    multi: false,
    options: [
      { id: 'tomato', name: 'Томатный с базиликом', desc: 'Итальянская классика', icon: '🍅', color: '#c1121f', tags: ['tomato', 'universal'] },
      { id: 'creamy', name: 'Сливочный Альфредо', desc: 'Нежный с пармезаном', icon: '🥛', color: '#f8edeb', tags: ['creamy', 'chicken', 'mushroom'] },
      { id: 'bbq', name: 'Дымный Барбекю', desc: 'Сладковато-пряный', icon: '🔥', color: '#581818', tags: ['bbq', 'meat', 'smoky'] },
      { id: 'pesto', name: 'Зеленый Песто', desc: 'Базилик, кедровые орехи и масло', icon: '🌿', color: '#386641', tags: ['herbal', 'chicken', 'cheese'] },
      { id: 'garlic', name: 'Чесночный Ранч', desc: 'Пикантный сливочно-травяной', icon: '🧄', color: '#eae2b7', tags: ['creamy', 'meat'] },
      { id: 'spicy', name: 'Острый Диабло', desc: 'С перцем чили и паприкой', icon: '🌶️', color: '#9b2226', tags: ['spicy', 'meat'] }
    ]
  },
  {
    id: 'meat',
    title: '4. Мясо и морепродукты',
    hint: 'Можно выбрать несколько вариантов',
    multi: true,
    options: [
      { id: 'pepperoni', name: 'Пепперони', desc: 'Острые сырокопченые колбаски', icon: '🍕', color: '#9e2a2b', tags: ['meat', 'spicy', 'universal'] },
      { id: 'chicken', name: 'Копченая курица', desc: 'Нежное филе с дымком', icon: '🍗', color: '#e6ccb2', tags: ['chicken', 'creamy', 'bbq', 'sweet'] },
      { id: 'bacon', name: 'Хрустящий бекон', desc: 'Поджаристые ломтики', icon: '🥓', color: '#bc4749', tags: ['meat', 'bbq', 'creamy'] },
      { id: 'ham', name: 'Ветчина Прошутто', desc: 'Тонкие мясные слайсы', icon: '🍖', color: '#f28482', tags: ['meat', 'sweet', 'universal'] },
      { id: 'beef', name: 'Пряная говядина', desc: 'Сочные мясные кусочки', icon: '🥩', color: '#6f1d1b', tags: ['meat', 'bbq', 'spicy'] },
      { id: 'shrimp', name: 'Тигровые креветки', desc: 'Морской деликатес', icon: '🍤', color: '#ff9ebb', tags: ['seafood', 'creamy', 'herbal'] }
    ]
  },
  {
    id: 'cheese',
    title: '5. Выберите сыр',
    hint: 'Сыр создает тягучую текстуру (можно несколько)',
    multi: true,
    options: [
      { id: 'mozzarella', name: 'Моцарелла', desc: 'Классический тягучий сыр', icon: '⚪', color: '#fff3b0', tags: ['universal'] },
      { id: 'cheddar', name: 'Чеддер', desc: 'Яркий сливочно-ореховый вкус', icon: '🟧', color: '#ff9f1c', tags: ['meat', 'bbq'] },
      { id: 'parmesan', name: 'Пармезан', desc: 'Выдержанный пикантный', icon: '🧀', color: '#f4e285', tags: ['universal', 'herbal'] },
      { id: 'dorblu', name: 'Дорблю (с плесенью)', desc: 'Для гурманов и смелых сочетаний', icon: '🔵', color: '#d8e2dc', tags: ['gourmet', 'sweet', 'creamy'] },
      { id: 'suluguni', name: 'Сулугуни', desc: 'Сочный рассольный сыр', icon: '🍥', color: '#fcf6bd', tags: ['meat', 'herbal'] }
    ]
  },
  {
    id: 'veggies',
    title: '6. Овощи, грибы и фрукты',
    hint: 'Добавьте свежести или сладости (можно несколько)',
    multi: true,
    options: [
      { id: 'mushrooms', name: 'Шампиньоны', desc: 'Свежие ломтики грибов', icon: '🍄', color: '#d5bdaf', tags: ['mushroom', 'creamy', 'meat'] },
      { id: 'tomatoes', name: 'Томаты Черри', desc: 'Сочные сладкие половинки', icon: '🍅', color: '#e63946', tags: ['universal', 'herbal'] },
      { id: 'olives', name: 'Маслины', desc: 'Средиземноморская нотка', icon: '🫒', color: '#2b2d42', tags: ['tomato', 'meat', 'seafood'] },
      { id: 'jalapeno', name: 'Перец Халапеньо', desc: 'Жгучая острота', icon: '🌶️', color: '#55a630', tags: ['spicy', 'meat', 'bbq'] },
      { id: 'pineapple', name: 'Ананасы', desc: 'Сладкие тропические кусочки', icon: '🍍', color: '#ffd166', tags: ['sweet', 'chicken'] },
      { id: 'onion', name: 'Красный лук', desc: 'Хрустящие кольца', icon: '🧅', color: '#9d4edd', tags: ['bbq', 'meat'] },
      { id: 'basil', name: 'Свежий базилик', desc: 'Ароматные листья', icon: '🍃', color: '#2b9348', tags: ['universal', 'tomato'] }
    ]
  },
  {
    id: 'baking',
    title: '7. Способ запекания',
    hint: 'Финальный штрих перед подачей',
    multi: false,
    options: [
      { id: 'wood', name: 'Дровяная печь (450°C)', desc: 'Румяные подпалины и аромат дымка', icon: '🔥', bakeLevel: 1.15, tags: ['perfect'] },
      { id: 'stone', name: 'На пекарском камне', desc: 'Равномерная хрустящая корочка', icon: '🪨', bakeLevel: 1.0, tags: ['perfect'] },
      { id: 'grill', name: 'Режим Гриль', desc: 'Интенсивная румяная корочка сверху', icon: '⚡', bakeLevel: 1.25, tags: ['crispy'] },
      { id: 'light_bake', name: 'Деликатное томление', desc: 'Мягкое тесто и нежный сыр', icon: '♨️', bakeLevel: 0.85, tags: ['soft'] }
    ]
  }
];

const state = {
  stepIndex: 0,
  dough: 'classic',
  shape: 'round',
  sauce: null,
  meat: [],
  cheese: [],
  veggies: [],
  baking: null
};

const placedItems = [];

// ================= УСПОКАИВАЮЩАЯ МУЗЫКА (Web Audio API) =================
class RelaxMusic {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.interval = null;
    this.chords = [
      [174.61, 220.00, 261.63, 329.63],
      [164.81, 196.00, 246.94, 293.66],
      [146.83, 174.61, 220.00, 261.63],
      [130.81, 196.00, 246.94, 329.63]
    ];
    this.chordIdx = 0;
  }

  start() {
    if (this.isPlaying) return;
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.isPlaying = true;
    this.playChord();
    this.interval = setInterval(() => this.playChord(), 4500);
  }

  stop() {
    this.isPlaying = false;
    clearInterval(this.interval);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  playChord() {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    const freqs = this.chords[this.chordIdx];
    this.chordIdx = (this.chordIdx + 1) % this.chords.length;

    freqs.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.15);

      gain.gain.setValueAtTime(0.001, now + i * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.035, now + i * 0.15 + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now + i * 0.15);
      osc.stop(now + 4.4);
    });
  }

  playPop() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.08);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }
}

const music = new RelaxMusic();
// ================= ОТРИСОВКА И АНИМАЦИЯ ПИЦЦЫ (CANVAS) =================
const canvas = document.getElementById('pizza-canvas');
const ctx = canvas.getContext('2d');
const cx = canvas.width / 2;
const cy = canvas.height / 2;

let sauceAnimProgress = 0;
let bakeAnimProgress = 0;

function createShapePath(ctx, shape, scale = 1) {
  ctx.beginPath();
  const r = 185 * scale;
  if (shape === 'round') {
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
  } else if (shape === 'square') {
    const size = r * 1.65;
    const rad = 28 * scale;
    ctx.roundRect(cx - size / 2, cy - size / 2, size, size, rad);
  } else if (shape === 'oval') {
    ctx.ellipse(cx, cy, r * 1.12, r * 0.78, 0, 0, Math.PI * 2);
  } else if (shape === 'heart') {
    const s = scale * 1.05;
    ctx.moveTo(cx, cy + 165 * s);
    ctx.bezierCurveTo(cx - 210 * s, cy + 40 * s, cx - 190 * s, cy - 150 * s, cx, cy - 65 * s);
    ctx.bezierCurveTo(cx + 190 * s, cy - 150 * s, cx + 210 * s, cy + 40 * s, cx, cy + 165 * s);
  }
  ctx.closePath();
}

function getRandomPointInPizza(shape) {
  for (let i = 0; i < 50; i++) {
    const rx = (Math.random() - 0.5) * 280;
    const ry = (Math.random() - 0.5) * 280;
    if (shape === 'round' && rx * rx + ry * ry < 140 * 140) return { x: cx + rx, y: cy + ry };
    if (shape === 'square' && Math.abs(rx) < 120 && Math.abs(ry) < 120) return { x: cx + rx, y: cy + ry };
    if (shape === 'oval' && (rx * rx) / (155 * 155) + (ry * ry) / (105 * 105) < 1) return { x: cx + rx, y: cy + ry };
    if (shape === 'heart' && rx * rx + (ry + 10) * (ry + 10) < 125 * 125) return { x: cx + rx, y: cy + ry };
  }
  return { x: cx, y: cy };
}

function spawnIngredientVisuals(category, option) {
  for (let i = placedItems.length - 1; i >= 0; i--) {
    if (placedItems[i].optionId === option.id) placedItems.splice(i, 1);
  }

  const count = category === 'cheese' ? 35 : (category === 'veggies' ? 14 : 11);
  for (let i = 0; i < count; i++) {
    const pt = getRandomPointInPizza(state.shape);
    placedItems.push({
      category,
      optionId: option.id,
      color: option.color,
      x: pt.x,
      y: pt.y,
      angle: Math.random() * Math.PI * 2,
      scale: 0.01,
      targetScale: 0.85 + Math.random() * 0.35,
      delay: i * 18,
      createdAt: performance.now()
    });
  }
}

function removeIngredientVisuals(optionId) {
  for (let i = placedItems.length - 1; i >= 0; i--) {
    if (placedItems[i].optionId === optionId) placedItems.splice(i, 1);
  }
}

function renderLoop(now) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Деревянная доска для подачи
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 215, 0, Math.PI * 2);
  ctx.fillStyle = '#4a321f';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#362314';
  ctx.stroke();
  ctx.restore();

  // 1. Тесто и бортик
  const doughObj = STEPS[0].options.find(o => o.id === state.dough);
  ctx.save();
  createShapePath(ctx, state.shape, 1);
  ctx.fillStyle = doughObj.crust;
  ctx.fill();

  createShapePath(ctx, state.shape, 0.87);
  ctx.fillStyle = doughObj.color;
  ctx.fill();

  if (state.dough === 'cheese_crust') {
    createShapePath(ctx, state.shape, 0.93);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#ffca3a';
    ctx.setLineDash([12, 8]);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Соус с плавной анимацией растекания
  if (state.sauce) {
    if (sauceAnimProgress < 1) sauceAnimProgress += 0.04;
    const sauceObj = STEPS[2].options.find(o => o.id === state.sauce);
    ctx.save();
    createShapePath(ctx, state.shape, 0.83 * Math.min(1, sauceAnimProgress));
    ctx.fillStyle = sauceObj.color;
    ctx.fill();
    ctx.restore();
  }

  // Маска внутри бортика
  ctx.save();
  createShapePath(ctx, state.shape, 0.84);
  ctx.clip();

  // 3. Отрисовка сыра, мяса и овощей
  const layerOrder = ['cheese', 'meat', 'veggies'];
  layerOrder.forEach(layer => {
    placedItems.filter(item => item.category === layer).forEach(item => {
      const elapsed = now - item.createdAt - item.delay;
      if (elapsed <= 0) return;

      const t = Math.min(1, elapsed / 320);
      const easeOutBack = 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
      const s = item.targetScale * Math.max(0, easeOutBack);

      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.angle);
      ctx.scale(s, s);

      if (item.category === 'cheese') {
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.roundRect(-14, -4, 28, 8, 4);
        ctx.fill();
      } else if (item.category === 'meat') {
        if (item.optionId === 'pepperoni') {
          ctx.fillStyle = '#9e2a2b';
          ctx.beginPath();
          ctx.arc(0, 0, 17, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#f4a261';
          ctx.beginPath();
          ctx.arc(-5, -4, 2.2, 0, Math.PI * 2);
          ctx.arc(6, 3, 2, 0, Math.PI * 2);
          ctx.arc(-2, 7, 1.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (item.optionId === 'shrimp') {
          ctx.strokeStyle = '#ff8fa3';
          ctx.lineWidth = 8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(0, 0, 11, 0, Math.PI * 1.2);
          ctx.stroke();
        } else if (item.optionId === 'bacon') {
          ctx.fillStyle = '#bc4749';
          ctx.fillRect(-16, -5, 32, 10);
          ctx.fillStyle = '#f2e8cf';
          ctx.fillRect(-16, -1, 32, 3);
        } else {
          ctx.fillStyle = item.color;
          ctx.beginPath();
          ctx.roundRect(-13, -9, 26, 18, 6);
          ctx.fill();
        }
      } else if (item.category === 'veggies') {
        if (item.optionId === 'olives') {
          ctx.strokeStyle = '#1d1e2c';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(0, 0, 8, 0, Math.PI * 2);
          ctx.stroke();
        } else if (item.optionId === 'jalapeno') {
          ctx.strokeStyle = '#55a630';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 0, 9, 0, Math.PI * 2);
          ctx.stroke();
        } else if (item.optionId === 'pineapple') {
          ctx.fillStyle = '#ffd166';
          ctx.beginPath();
          ctx.moveTo(-10, 8);
          ctx.lineTo(10, 8);
          ctx.lineTo(0, -10);
          ctx.closePath();
          ctx.fill();
        } else if (item.optionId === 'mushrooms') {
          ctx.fillStyle = '#d5bdaf';
          ctx.beginPath();
          ctx.arc(0, -2, 11, Math.PI, 0);
          ctx.fillRect(-4, -2, 8, 10);
          ctx.fill();
        } else if (item.optionId === 'onion') {
          ctx.strokeStyle = '#9d4edd';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, 12, 0, Math.PI * 1.6);
          ctx.stroke();
        } else if (item.optionId === 'basil') {
          ctx.fillStyle = '#2b9348';
          ctx.beginPath();
          ctx.ellipse(0, 0, 11, 6, 0.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#e63946';
          ctx.beginPath();
          ctx.arc(0, 0, 10, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    });
  });

  ctx.restore();

  // 4. Эффект запекания
  if (state.baking) {
    if (bakeAnimProgress < 1) bakeAnimProgress += 0.025;
    const bakeObj = STEPS[6].options.find(o => o.id === state.baking);
    ctx.save();
    createShapePath(ctx, state.shape, 1);
    ctx.clip();

    const alpha = (bakeObj.bakeLevel - 0.65) * 0.45 * bakeAnimProgress;
    ctx.fillStyle = `rgba(140, 65, 10, ${Math.max(0.08, alpha)})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (bakeObj.bakeLevel >= 1.15) {
      ctx.strokeStyle = `rgba(35, 18, 8, ${0.45 * bakeAnimProgress})`;
      ctx.lineWidth = 10;
      ctx.setLineDash([15, 25, 8, 30]);
      createShapePath(ctx, state.shape, 0.94);
      ctx.stroke();
    }
    ctx.restore();
  }

  requestAnimationFrame(renderLoop);
}
// ================= ИНТЕРФЕЙС И ЛОГИКА ШАГОВ =================
const progressBar = document.getElementById('progress-bar');
const stepCounter = document.getElementById('step-counter');
const stepTitle = document.getElementById('step-title');
const stepHint = document.getElementById('step-hint');
const optionsGrid = document.getElementById('options-grid');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

function renderStep() {
  const step = STEPS[state.stepIndex];

  progressBar.innerHTML = STEPS.map((_, idx) =>
    `<div class="progress-step ${idx <= state.stepIndex ? 'done' : ''}"></div>`
  ).join('');

  stepCounter.textContent = `Шаг ${state.stepIndex + 1} из ${STEPS.length}`;
  stepTitle.textContent = step.title;
  stepHint.textContent = step.hint;

  optionsGrid.innerHTML = '';
  step.options.forEach(opt => {
    const isSelected = step.multi
      ? state[step.id].includes(opt.id)
      : state[step.id] === opt.id;

    const card = document.createElement('div');
    card.className = `option-card ${isSelected ? 'selected' : ''}`;
    card.innerHTML = `
      <div class="option-icon">${opt.icon}</div>
      <div class="option-info">
        <div class="option-name">${opt.name}</div>
        <div class="option-desc">${opt.desc}</div>
      </div>
    `;

    card.addEventListener('click', () => handleSelect(step, opt));
    optionsGrid.appendChild(card);
  });

  btnPrev.disabled = state.stepIndex === 0;
  btnNext.textContent = state.stepIndex === STEPS.length - 1 ? 'Узнать результат ✨' : 'Далее →';
}

function handleSelect(step, opt) {
  music.playPop();

  if (step.multi) {
    const arr = state[step.id];
    const idx = arr.indexOf(opt.id);
    if (idx > -1) {
      arr.splice(idx, 1);
      removeIngredientVisuals(opt.id);
    } else {
      arr.push(opt.id);
      spawnIngredientVisuals(step.id, opt);
    }
  } else {
    state[step.id] = opt.id;
    if (step.id === 'sauce') sauceAnimProgress = 0;
    if (step.id === 'shape') {
      placedItems.forEach(item => {
        const pt = getRandomPointInPizza(state.shape);
        item.x = pt.x;
        item.y = pt.y;
      });
    }
    if (step.id === 'baking') {
      bakeAnimProgress = 0;
      const glow = document.getElementById('oven-glow');
      glow.classList.add('active');
      setTimeout(() => glow.classList.remove('active'), 2200);
    }
  }

  renderStep();
}

btnPrev.addEventListener('click', () => {
  if (state.stepIndex > 0) {
    state.stepIndex--;
    renderStep();
  }
});

btnNext.addEventListener('click', () => {
  if (state.stepIndex === 2 && !state.sauce) {
    state.sauce = 'tomato';
    sauceAnimProgress = 0;
  }
  if (state.stepIndex === 6 && !state.baking) {
    state.baking = 'wood';
    bakeAnimProgress = 0;
  }

  if (state.stepIndex < STEPS.length - 1) {
    state.stepIndex++;
    renderStep();
  } else {
    showResult();
  }
});

// ================= АЛГОРИТМ ПОДСЧЕТА ПРОЦЕНТА СОЧЕТАЕМОСТИ =================
function calculateCompatibility() {
  let score = 55;
  const notes = [];

  if (state.cheese.length > 0) score += 12;
  else { score -= 18; notes.push('пицца без сыра получилась суховатой'); }

  if (state.meat.length === 0 && state.veggies.length === 0) {
    score -= 20;
    notes.push('почти нет топпингов — слишком пусто');
  }

  const totalToppings = state.meat.length + state.cheese.length + state.veggies.length;
  if (totalToppings > 8) {
    score -= 12;
    notes.push('слишком много всего сразу, вкусы перебивают друг друга');
  } else if (totalToppings >= 3 && totalToppings <= 6) {
    score += 10;
  }

  const has = (cat, id) => Array.isArray(state[cat]) ? state[cat].includes(id) : state[cat] === id;

  if (has('sauce', 'tomato') && has('cheese', 'mozzarella') && has('veggies', 'basil')) {
    score += 14;
    notes.push('идеальная итальянская база Маргариты');
  }
  if (has('veggies', 'pineapple') && (has('meat', 'chicken') || has('meat', 'ham'))) {
    score += 12;
    notes.push('сладкий ананас отлично сбалансировал нежное мясо');
  }
  if (has('veggies', 'pineapple') && has('meat', 'shrimp')) {
    score -= 22;
    notes.push('креветки с ананасом и расплавленным сыром — крайне спорный эксперимент');
  }
  if (has('meat', 'shrimp') && (has('sauce', 'creamy') || has('sauce', 'pesto'))) {
    score += 14;
    notes.push('морепродукты великолепно раскрылись в этом соусе');
  }
  if (has('meat', 'shrimp') && has('sauce', 'bbq')) {
    score -= 18;
    notes.push('тяжелый соус барбекю заглушил нежный вкус креветок');
  }
  if (has('sauce', 'bbq') && (has('meat', 'bacon') || has('meat', 'beef') || has('meat', 'chicken'))) {
    score += 12;
    notes.push('насыщенное мясное комбо в стиле барбекю');
  }
  if (has('sauce', 'creamy') && has('veggies', 'mushrooms')) {
    score += 10;
    notes.push('грибы со сливочным соусом — беспроигрышная нежность');
  }
  if (has('cheese', 'dorblu') && has('veggies', 'pineapple')) {
    score += 10;
    notes.push('смелый контраст голубого сыра и сладкого фрукта');
  }
  if (has('dough', 'black') && has('meat', 'shrimp')) {
    score += 8;
    notes.push('черное тесто с морепродуктами выглядит и звучит как ресторанный хит');
  }
  if (has('baking', 'wood')) score += 5;

  score = Math.max(12, Math.min(99, score));
  if (score >= 95 && totalToppings >= 3 && totalToppings <= 6) score = 98;

  return { score, notes };
}

function showResult() {
  const { score, notes } = calculateCompatibility();
  const overlay = document.getElementById('result-overlay');
  const scoreValue = document.getElementById('score-value');
  const scoreCircle = document.getElementById('score-circle');
  const verdictTitle = document.getElementById('verdict-title');
  const verdictText = document.getElementById('verdict-text');
  const recipeSummary = document.getElementById('recipe-summary');

  overlay.classList.add('visible');

  let current = 0;
  const timer = setInterval(() => {
    current += 2;
    if (current >= score) {
      current = score;
      clearInterval(timer);
    }
    scoreValue.textContent = `${current}%`;
    scoreCircle.style.background = `conic-gradient(var(--accent) ${current * 3.6}deg, #38302b 0deg)`;
  }, 20);

  if (score >= 85) {
    verdictTitle.textContent = 'Шедевр мишленовского уровня! 👨‍🍳';
  } else if (score >= 65) {
    verdictTitle.textContent = 'Отличная авторская пицца! 👌';
  } else if (score >= 45) {
    verdictTitle.textContent = 'На любителя, но съедобно 🤔';
  } else {
    verdictTitle.textContent = 'Кулинарный экстрим! 🔥';
  }

  verdictText.textContent = notes.length > 0
    ? 'Комментарий шефа: ' + notes.join('; ') + '.'
    : 'Сбалансированный рецепт с понятным и приятным вкусом.';

  const getNames = (stepIdx, ids) => {
    const opts = STEPS[stepIdx].options;
    if (!Array.isArray(ids)) return opts.find(o => o.id === ids)?.name || '—';
    return ids.length ? ids.map(id => opts.find(o => o.id === id)?.name).join(', ') : 'Без добавок';
  };

  recipeSummary.innerHTML = `
    <strong>Ваш рецепт:</strong><br>
    • Тесто и форма: ${getNames(0, state.dough)}, ${getNames(1, state.shape).toLowerCase()}<br>
    • Соус: ${getNames(2, state.sauce)}<br>
    • Мясо: ${getNames(3, state.meat)}<br>
    • Сыр: ${getNames(4, state.cheese)}<br>
    • Добавки: ${getNames(5, state.veggies)}<br>
    • Запекание: ${getNames(6, state.baking)}
  `;
}

// ================= ЗАПУСК ИГРЫ =================
document.getElementById('btn-start').addEventListener('click', () => {
  music.start();
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('game-container').classList.add('visible');

  setTimeout(() => {
    document.getElementById('canvas-wrapper').classList.add('appear');
  }, 250);

  renderStep();
  requestAnimationFrame(renderLoop);
});

document.getElementById('btn-music').addEventListener('click', (e) => {
  const active = music.toggle();
  e.target.textContent = active ? '🎵 Музыка: Вкл' : '🔇 Музыка: Выкл';
});
