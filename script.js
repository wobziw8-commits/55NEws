const STEPS = [
  {
    id: 'dough',
    title: '1. Выберите тесто',
    hint: 'Основа задает текстуру и характер пиццы',
    multi: false,
    options: [
      { id: 'classic', name: 'Классическое неаполитанское', desc: 'Пышный воздушный бортик с пузырьками', icon: '🥖', color: '#f3d5a5', crust: '#d99b52' },
      { id: 'thin', name: 'Тонкое римское', desc: 'Хрустящее и легкое, минимум теста', icon: '🫓', color: '#f7e1b5', crust: '#c9883e' },
      { id: 'cheese_crust', name: 'Сырный борт', desc: 'С тягучей моцареллой внутри края', icon: '🧀', color: '#f4d08c', crust: '#e09f3e' },
      { id: 'sausage_crust', name: 'Хот-дог борт', desc: 'С подкопченными колбасками в бортике', icon: '🌭', color: '#f2cc8f', crust: '#d48c46' },
      { id: 'garlic_crust', name: 'Чесночно-травяной борт', desc: 'Смазан ароматным маслом с розмарином', icon: '🧄', color: '#f3d8a8', crust: '#c68b43' },
      { id: 'rye', name: 'Ржаное цельнозерновое', desc: 'Темное, плотное, с зерновым вкусом', icon: '🌾', color: '#b08968', crust: '#7f5539' },
      { id: 'black', name: 'Черное (чернила каракатицы)', desc: 'Эффектное тесто для морских начинок', icon: '🖤', color: '#3a3a3c', crust: '#1c1c1e' },
      { id: 'spinach', name: 'Шпинатное зеленое', desc: 'Легкое тесто со свежим шпинатом', icon: '🥬', color: '#a3b18a', crust: '#588157' },
      { id: 'gluten_free', name: 'Безглютеновое кукурузное', desc: 'Рассыпчатое золотистое тесто', icon: '🌽', color: '#f6bd60', crust: '#dda15e' }
    ]
  },
  {
    id: 'shape',
    title: '2. Форма пиццы',
    hint: 'Выберите геометрию подачи',
    multi: false,
    options: [
      { id: 'round', name: 'Классический круг', desc: 'Идеальная симметрия и равномерный пропек', icon: '⭕' },
      { id: 'square', name: 'Сицилийский квадрат', desc: 'Больше места для сочной начинки', icon: '🟥' },
      { id: 'heart', name: 'Романтичное сердце', desc: 'Для особого свидания или подарка', icon: '❤️' },
      { id: 'oval', name: 'Римская лодочка (пинса)', desc: 'Вытянутая форма с хрустящими краями', icon: '🏉' },
      { id: 'star', name: 'Звезда с лучиками', desc: 'Фигурные края для большой компании', icon: '⭐' },
      { id: 'triangle', name: 'Гигантский слайс', desc: 'Форма одного большого треугольного куска', icon: '🍕' }
    ]
  },
  {
    id: 'sauce',
    title: '3. Выберите соус',
    hint: 'Соус объединяет все ингредиенты воедино',
    multi: false,
    options: [
      { id: 'tomato', name: 'Томатный с базиликом', desc: 'Классические протертые томаты Сан-Марцано', icon: '🍅', color: '#c1121f' },
      { id: 'creamy', name: 'Сливочный Альфредо', desc: 'Нежный соус на основе сливок и пармезана', icon: '🥛', color: '#f8edeb' },
      { id: 'bbq', name: 'Дымный Барбекю', desc: 'Сладковато-пряный соус с дымком', icon: '🔥', color: '#581818' },
      { id: 'pesto', name: 'Зеленый Песто', desc: 'Базилик, кедровые орехи и оливковое масло', icon: '🌿', color: '#386641' },
      { id: 'garlic', name: 'Чесночный Ранч', desc: 'Пикантный сливочно-чесночный соус', icon: '🧄', color: '#eae2b7' },
      { id: 'spicy', name: 'Острый Диабло', desc: 'Жгучий томатный соус с перцем чили', icon: '🌶️', color: '#9b2226' },
      { id: 'cheese_sauce', name: 'Сырный Чеддер', desc: 'Густой соус из плавленого чеддера', icon: '🧀', color: '#f77f00' },
      { id: 'truffle', name: 'Трюфельный крем', desc: 'Изысканный сливочно-грибной аромат', icon: '🍄', color: '#cbbba0' },
      { id: 'honey_mustard', name: 'Медово-горчичный', desc: 'Пикантная сладость с зернами горчицы', icon: '🍯', color: '#e9c46a' },
      { id: 'teriyaki', name: 'Азиатский Терияки', desc: 'Густой соево-имбирный соус', icon: '🥢', color: '#3d1e16' }
    ]
  },
  {
    id: 'meat',
    title: '4. Мясо и морепродукты',
    hint: 'Можно выбрать несколько вариантов',
    multi: true,
    options: [
      { id: 'pepperoni', name: 'Пепперони', desc: 'Острые сырокопченые колбаски', icon: '🍕', color: '#9e2a2b' },
      { id: 'chicken', name: 'Копченая курица', desc: 'Нежное филе с легким дымком', icon: '🍗', color: '#e6ccb2' },
      { id: 'bacon', name: 'Хрустящий бекон', desc: 'Поджаристые ломтики грудинки', icon: '🥓', color: '#bc4749' },
      { id: 'ham', name: 'Ветчина Прошутто', desc: 'Тонкие слайсы итальянской ветчины', icon: '🍖', color: '#f28482' },
      { id: 'beef', name: 'Пряная говядина', desc: 'Сочные кусочки томленой говядины', icon: '🥩', color: '#6f1d1b' },
      { id: 'duck', name: 'Утиная грудка', desc: 'Деликатесное мясо для гурманских пицц', icon: '🦆', color: '#8c2f39' },
      { id: 'salami', name: 'Салями Милано', desc: 'Пряная итальянская колбаса', icon: '🥩', color: '#a4161a' },
      { id: 'shrimp', name: 'Тигровые креветки', desc: 'Сочные морские креветки', icon: '🍤', color: '#ff9ebb' },
      { id: 'salmon', name: 'Лосось шеф-посола', desc: 'Нежные кусочки красной рыбы', icon: '🍣', color: '#ff758f' },
      { id: 'mussels', name: 'Морские мидии', desc: 'Деликатесное мясо мидий', icon: '🦪', color: '#f4a261' },
      { id: 'anchovies', name: 'Филе анчоусов', desc: 'Яркий солоноватый морской вкус', icon: '🐟', color: '#6c757d' }
    ]
  },
  {
    id: 'cheese',
    title: '5. Выберите сыр',
    hint: 'Сыр создает тягучую текстуру (можно несколько)',
    multi: true,
    options: [
      { id: 'mozzarella', name: 'Моцарелла', desc: 'Классический тягучий сыр для пиццы', icon: '⚪', color: '#fff3b0' },
      { id: 'cheddar', name: 'Чеддер', desc: 'Яркий сливочно-ореховый вкус', icon: '🟧', color: '#ff9f1c' },
      { id: 'parmesan', name: 'Пармезан', desc: 'Выдержанный пикантный сыр', icon: '🧀', color: '#f4e285' },
      { id: 'dorblu', name: 'Дорблю (с плесенью)', desc: 'Острый благородный сыр для гурманов', icon: '🔵', color: '#d8e2dc' },
      { id: 'suluguni', name: 'Сулугуни', desc: 'Сочный слоистый рассольный сыр', icon: '🍥', color: '#fcf6bd' },
      { id: 'feta', name: 'Сыр Фета', desc: 'Нежные солоноватые кубики', icon: '⬜', color: '#ffffff' },
      { id: 'camembert', name: 'Камамбер', desc: 'Нежный сыр с белой корочкой', icon: '🌕', color: '#fefae0' },
      { id: 'gauda', name: 'Копченая Гауда', desc: 'Сыр с легким ароматом костра', icon: '🟤', color: '#e09f3e' }
    ]
  },
  {
    id: 'veggies',
    title: '6. Овощи, грибы и фрукты',
    hint: 'Добавьте свежести или сладости (можно несколько)',
    multi: true,
    options: [
      { id: 'mushrooms', name: 'Шампиньоны', desc: 'Свежие ломтики лесных грибов', icon: '🍄', color: '#d5bdaf' },
      { id: 'tomatoes', name: 'Томаты Черри', desc: 'Сочные сладкие половинки', icon: '🍅', color: '#e63946' },
      { id: 'sun_tomatoes', name: 'Вяленые томаты', desc: 'Насыщенные в пряном масле', icon: '🥫', color: '#9b2226' },
      { id: 'olives', name: 'Маслины', desc: 'Средиземноморская нотка', icon: '🫒', color: '#2b2d42' },
      { id: 'capers', name: 'Каперсы', desc: 'Пикантные маринованные бутоны', icon: '🟢', color: '#606c38' },
      { id: 'artichokes', name: 'Артишоки', desc: 'Нежные итальянские соцветия', icon: '🥬', color: '#a7c957' },
      { id: 'jalapeno', name: 'Перец Халапеньо', desc: 'Жгучая мексиканская острота', icon: '🌶️', color: '#55a630' },
      { id: 'bell_pepper', name: 'Сладкий болгарский перец', desc: 'Хрустящие сочные полоски', icon: '🫑', color: '#f77f00' },
      { id: 'pineapple', name: 'Ананасы', desc: 'Сладкие тропические кусочки', icon: '🍍', color: '#ffd166' },
      { id: 'pear', name: 'Карамельная груша', desc: 'Идеальна к голубому сыру и утке', icon: '🍐', color: '#e9d8a6' },
      { id: 'fig', name: 'Свежий инжир', desc: 'Изысканная медовая сладость', icon: '🟣', color: '#7209b7' },
      { id: 'onion', name: 'Красный лук', desc: 'Хрустящие сладковатые кольца', icon: '🧅', color: '#9d4edd' },
      { id: 'corn', name: 'Сладкая кукуруза', desc: 'Сочные золотистые зерна', icon: '🌽', color: '#ffb703' },
      { id: 'pickles', name: 'Маринованные огурчики', desc: 'Хрустящая кислинка', icon: '🥒', color: '#6a994e' },
      { id: 'basil', name: 'Свежий базилик', desc: 'Ароматные итальянские листья', icon: '🍃', color: '#2b9348' }
    ]
  },
  {
    id: 'baking',
    title: '7. Способ запекания',
    hint: 'Обязательный этап термической обработки',
    multi: false,
    options: [
      { id: 'wood', name: 'Дровяная печь (450°C)', desc: 'Румяные подпалины и аромат дымка', icon: '🔥', bakeLevel: 1.15 },
      { id: 'stone', name: 'На пекарском камне', desc: 'Равномерная хрустящая корочка', icon: '🪨', bakeLevel: 1.0 },
      { id: 'grill', name: 'Режим Гриль', desc: 'Интенсивная поджарка верхней корочки', icon: '⚡', bakeLevel: 1.25 },
      { id: 'light_bake', name: 'Деликатное томление', desc: 'Мягкое тесто и нежный сыр', icon: '♨️', bakeLevel: 0.85 },
      { id: 'charred', name: 'Сильная прожарка (Велл-дан)', desc: 'Максимальный хруст и темный борт', icon: '🌋', bakeLevel: 1.38 }
    ]
  },
  {
    id: 'finish',
    title: '8. Финишный штрих и специи',
    hint: 'Добавляется сразу после печи для яркого аромата',
    multi: true,
    options: [
      { id: 'oregano', name: 'Сушеный орегано', desc: 'Классический аромат пиццерии', icon: '🌿', color: '#386641' },
      { id: 'chili_flakes', name: 'Хлопья чили', desc: 'Острый финальный акцент', icon: '🌶️', color: '#d00000' },
      { id: 'truffle_oil', name: 'Трюфельное масло', desc: 'Изысканный ресторанный блеск', icon: '✨', color: '#ffb703' },
      { id: 'balsamic', name: 'Бальзамический крем', desc: 'Кисло-сладкая темная глазурь', icon: '🍯', color: '#3d1e16' },
      { id: 'arugula', name: 'Свежая руккола', desc: 'Пряная зелень поверх горячей пиццы', icon: '🥗', color: '#52b788' },
      { id: 'garlic_oil', name: 'Чесночное масло', desc: 'Ароматный блеск на бортиках', icon: '🧄', color: '#f4e285' },
      { id: 'honey_drizzle', name: 'Острый мед (Hot Honey)', desc: 'Тренд пиццерий: мед с перцем чили', icon: '🐝', color: '#f77f00' }
    ]
  },
  {
    id: 'cut',
    title: '9. Нарезка перед подачей',
    hint: 'Как разрезать готовый шедевр?',
    multi: false,
    options: [
      { id: '8_slices', name: 'Классика (8 кусков)', desc: 'Удобные треугольные слайсы', icon: '🍕' },
      { id: '6_slices', name: 'Крупные (6 кусков)', desc: 'Для тех, кто любит посытнее', icon: '📐' },
      { id: 'party_grid', name: 'Вечеринка (квадратики)', desc: 'Удобно брать на большую компанию', icon: '🪟' },
      { id: 'whole', name: 'Не разрезать', desc: 'Подать целой, как в Неаполе', icon: '🍽️' }
    ]
  }
];

const GUEST_ORDERS = [
  {
    id: 'g1', name: 'Анна, дизайнер', avatar: '👩‍🎨',
    request: 'Нужна пицца, не острая, без лука и ананасов, желательно без копченостей.',
    evaluate: (st, ctx) => {
      const ok = [], bad = [];
      if (!ctx.hasSpicy) ok.push('совсем не острая'); else bad.push('добавили острое');
      if (!st.veggies.includes('onion')) ok.push('без лука'); else bad.push('положили лук');
      if (!st.veggies.includes('pineapple')) ok.push('без ананасов'); else bad.push('положили ананасы');
      if (!ctx.hasSmoked) ok.push('без копченостей'); else bad.push('есть копчености');
      return { ok, bad };
    }
  },
  {
    id: 'g2', name: 'Марко, фанат острого', avatar: '🌶️',
    request: 'Сделайте максимально острую мясную пиццу! Обязательно пепперони или говядина, но без морепродуктов.',
    evaluate: (st, ctx) => {
      const ok = [], bad = [];
      if (ctx.hasSpicy) ok.push('отличная острота'); else bad.push('совсем не остро');
      if (st.meat.includes('pepperoni') || st.meat.includes('beef')) ok.push('есть пепперони/говядина'); else bad.push('нет пепперони или говядины');
      if (!ctx.hasSeafood) ok.push('без морепродуктов'); else bad.push('положили морепродукты');
      return { ok, bad };
    }
  },
  {
    id: 'g3', name: 'Елена, вегетарианка', avatar: '🥗',
    request: 'Строго без мяса и морепродуктов! Хочу грибы, томаты и побольше сыра.',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.meat.length === 0) ok.push('ни грамма мяса и рыбы'); else bad.push('добавили мясо или рыбу!');
      if (st.veggies.includes('mushrooms')) ok.push('есть шампиньоны'); else bad.push('забыли грибы');
      if (st.veggies.includes('tomatoes') || st.veggies.includes('sun_tomatoes')) ok.push('есть томаты'); else bad.push('нет томатов');
      if (st.cheese.length >= 2) ok.push('много сыра'); else bad.push('мало сыра');
      return { ok, bad };
    }
  },
  {
    id: 'g4', name: 'София, гурман', avatar: '🍷',
    request: 'Удивите изысканным вкусом: сыр Дорблю или Камамбер, груша или инжир, и никакой колбасы.',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.cheese.includes('dorblu') || st.cheese.includes('camembert')) ok.push('благородный сыр на месте'); else bad.push('нет Дорблю или Камамбера');
      if (st.veggies.includes('pear') || st.veggies.includes('fig')) ok.push('сладкая груша/инжир'); else bad.push('не добавили грушу или инжир');
      if (!st.meat.includes('pepperoni') && !st.meat.includes('salami')) ok.push('без простой колбасы'); else bad.push('положили колбасу');
      return { ok, bad };
    }
  },
  {
    id: 'g5', name: 'Алексей, моряк', avatar: '⚓',
    request: 'Хочу дары моря (креветки или лосось) на черном тесте, со сливочным соусом и без томатов.',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.meat.includes('shrimp') || st.meat.includes('salmon')) ok.push('есть креветки/лосось'); else bad.push('нет креветок или лосося');
      if (st.dough === 'black') ok.push('эффектное черное тесто'); else bad.push('тесто не черное');
      if (st.sauce === 'creamy') ok.push('нежный сливочный соус'); else bad.push('соус не сливочный');
      if (!st.veggies.includes('tomatoes') && st.sauce !== 'tomato') ok.push('без томатов'); else bad.push('добавили томаты');
      return { ok, bad };
    }
  },
  {
    id: 'g6', name: 'Дмитрий, организатор вечеринки', avatar: '🎉',
    request: 'Нужна огромная квадратная пицца с беконом, сырным бортом и нарезкой на квадратики!',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.shape === 'square') ok.push('квадратная форма'); else bad.push('форма не квадратная');
      if (st.dough === 'cheese_crust') ok.push('сырный бортик'); else bad.push('забыли сырный борт');
      if (st.meat.includes('bacon')) ok.push('хрустящий бекон'); else bad.push('нет бекона');
      if (st.cut === 'party_grid') ok.push('удобная нарезка квадратиками'); else bad.push('неправильная нарезка');
      return { ok, bad };
    }
  },
  {
    id: 'g7', name: 'Джузеппе, итальянец', avatar: '🇮🇹',
    request: 'Классика Неаполя: тонкое или классическое тесто, томатный соус, моцарелла, базилик, дровяная печь и не разрезать!',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (['classic', 'thin'].includes(st.dough)) ok.push('правильное тесто'); else bad.push('нетрадиционное тесто');
      if (st.sauce === 'tomato' && st.cheese.includes('mozzarella') && st.veggies.includes('basil')) ok.push('классическая база'); else bad.push('нарушен состав классики');
      if (st.baking === 'wood') ok.push('дровяная печь'); else bad.push('печь не дровяная');
      if (st.cut === 'whole') ok.push('подана целой'); else bad.push('зачем-то разрезали');
      return { ok, bad };
    }
  },
  {
    id: 'g8', name: 'Катя, влюбленная', avatar: '💕',
    request: 'Приготовьте пиццу в форме сердца с курицей, ананасами и сладким или сливочным соусом. Без острого!',
    evaluate: (st, ctx) => {
      const ok = [], bad = [];
      if (st.shape === 'heart') ok.push('форма сердца'); else bad.push('форма не сердце');
      if (st.meat.includes('chicken') && st.veggies.includes('pineapple')) ok.push('курица и ананасы'); else bad.push('нет курицы или ананасов');
      if (!ctx.hasSpicy) ok.push('не острая'); else bad.push('получилось остро');
      return { ok, bad };
    }
  },
  {
    id: 'g9', name: 'Игорь, спортсмен', avatar: '💪',
    request: 'Безглютеновое тесто, побольше белка (курица или говядина), без майонезно-чесночных соусов и бекона.',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.dough === 'gluten_free') ok.push('безглютеновое тесто'); else bad.push('тесто с глютеном');
      if (st.meat.includes('chicken') || st.meat.includes('beef')) ok.push('есть курица/говядина'); else bad.push('мало диетического мяса');
      if (st.sauce !== 'garlic' && !st.meat.includes('bacon')) ok.push('без жирного бекона и чесночного соуса'); else bad.push('добавили бекон или чесночный соус');
      return { ok, bad };
    }
  },
  {
    id: 'g10', name: 'Ольга, грибной критик', avatar: '🍄',
    request: 'Хочу максимальный грибной вкус: шампиньоны, трюфельный соус и трюфельное масло в конце. Без рыбы!',
    evaluate: (st, ctx) => {
      const ok = [], bad = [];
      if (st.veggies.includes('mushrooms')) ok.push('есть шампиньоны'); else bad.push('нет шампиньонов');
      if (st.sauce === 'truffle') ok.push('трюфельный соус'); else bad.push('соус не трюфельный');
      if (st.finish.includes('truffle_oil')) ok.push('трюфельное масло'); else bad.push('забыли трюфельное масло');
      if (!ctx.hasSeafood) ok.push('без рыбы'); else bad.push('добавили рыбу');
      return { ok, bad };
    }
  },
  {
    id: 'g11', name: 'Макс, любитель барбекю', avatar: '🤠',
    request: 'Дымный соус Барбекю, бекон, говядина, красный лук и маринованные огурчики. Без грибов!',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.sauce === 'bbq') ok.push('соус Барбекю'); else bad.push('соус не Барбекю');
      if (st.meat.includes('bacon') && st.meat.includes('beef')) ok.push('бекон и говядина'); else bad.push('не хватает бекона или говядины');
      if (st.veggies.includes('onion') && st.veggies.includes('pickles')) ok.push('лук и огурчики'); else bad.push('забыли лук или огурчики');
      if (!st.veggies.includes('mushrooms')) ok.push('без грибов'); else bad.push('положили грибы');
      return { ok, bad };
    }
  },
  {
    id: 'g12', name: 'Виктория, фуд-блогер', avatar: '📸',
    request: 'Нужна красивая пицца-звезда на шпинатном тесте со свежей рукколой и томатами черри. Без лука!',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.shape === 'star') ok.push('эффектная форма звезды'); else bad.push('форма не звезда');
      if (st.dough === 'spinach') ok.push('зеленое шпинатное тесто'); else bad.push('тесто не шпинатное');
      if (st.finish.includes('arugula') && st.veggies.includes('tomatoes')) ok.push('черри и руккола'); else bad.push('нет черри или рукколы');
      if (!st.veggies.includes('onion')) ok.push('без лука'); else bad.push('положили лук');
      return { ok, bad };
    }
  },
  {
    id: 'g13', name: 'Артем, студент', avatar: '🎒',
    request: 'Хочу хот-дог борт, сырный соус, пепперони и кукурузу. Без оливок и плесени!',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.dough === 'sausage_crust') ok.push('хот-дог борт'); else bad.push('нет хот-дог борта');
      if (st.sauce === 'cheese_sauce') ok.push('сырный соус'); else bad.push('соус не сырный');
      if (st.meat.includes('pepperoni') && st.veggies.includes('corn')) ok.push('пепперони и кукуруза'); else bad.push('нет пепперони или кукурузы');
      if (!st.veggies.includes('olives') && !st.cheese.includes('dorblu')) ok.push('без оливок и плесени'); else bad.push('положили оливки или дорблю');
      return { ok, bad };
    }
  },
  {
    id: 'g14', name: 'Наталья, ценитель сыра', avatar: '🧀',
    request: 'Сделайте сырный рай: минимум 3 вида сыра, сырный борт и капелька острого меда сверху. Без мяса!',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.cheese.length >= 3) ok.push('3+ вида сыра'); else bad.push('мало видов сыра');
      if (st.dough === 'cheese_crust') ok.push('сырный борт'); else bad.push('нет сырного борта');
      if (st.finish.includes('honey_drizzle')) ok.push('острый мед сверху'); else bad.push('забыли острый мед');
      if (st.meat.length === 0) ok.push('без мяса'); else bad.push('добавили мясо');
      return { ok, bad };
    }
  },
  {
    id: 'g15', name: 'Павел, лесник', avatar: '🌲',
    request: 'Ржаное тесто, утиная грудка или говядина, грибы и запечь на пекарском камне. Без морепродуктов!',
    evaluate: (st, ctx) => {
      const ok = [], bad = [];
      if (st.dough === 'rye') ok.push('ржаное тесто'); else bad.push('тесто не ржаное');
      if (st.meat.includes('duck') || st.meat.includes('beef')) ok.push('утка или говядина'); else bad.push('нет утки или говядины');
      if (st.veggies.includes('mushrooms')) ok.push('грибы на месте'); else bad.push('забыли грибы');
      if (st.baking === 'stone' && !ctx.hasSeafood) ok.push('пекарский камень, без рыбы'); else bad.push('ошибка в запекании или добавлена рыба');
      return { ok, bad };
    }
  },
  {
    id: 'g16', name: 'Марина, любитель песто', avatar: '🌿',
    request: 'Хочу зеленый соус Песто, сыр Фета или Моцарелла, вяленые томаты и артишоки. Без острого перца!',
    evaluate: (st, ctx) => {
      const ok = [], bad = [];
      if (st.sauce === 'pesto') ok.push('соус Песто'); else bad.push('соус не Песто');
      if (st.veggies.includes('sun_tomatoes') && st.veggies.includes('artichokes')) ok.push('вяленые томаты и артишоки'); else bad.push('нет вяленых томатов или артишоков');
      if (!ctx.hasSpicy) ok.push('без острого'); else bad.push('добавили острое');
      return { ok, bad };
    }
  },
  {
    id: 'g17', name: 'Кенджи, гость из Токио', avatar: '🥢',
    request: 'Соус Терияки, курица или креветки, болгарский перец и тонкое тесто. Без сыра с плесенью!',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.sauce === 'teriyaki') ok.push('соус Терияки'); else bad.push('соус не Терияки');
      if (st.meat.includes('chicken') || st.meat.includes('shrimp')) ok.push('курица или креветки'); else bad.push('нет курицы или креветок');
      if (st.veggies.includes('bell_pepper') && st.dough === 'thin') ok.push('перец и тонкое тесто'); else bad.push('нужно тонкое тесто и сладкий перец');
      if (!st.cheese.includes('dorblu')) ok.push('без дорблю'); else bad.push('положили дорблю');
      return { ok, bad };
    }
  },
  {
    id: 'g18', name: 'Денис, любитель чеснока', avatar: '🧄',
    request: 'Чесночный борт, чесночный соус Ранч, салями, маслины и чесночное масло в конце!',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.dough === 'garlic_crust') ok.push('чесночный борт'); else bad.push('борт не чесночный');
      if (st.sauce === 'garlic') ok.push('чесночный соус'); else bad.push('соус не чесночный');
      if (st.meat.includes('salami') && st.veggies.includes('olives')) ok.push('салями и маслины'); else bad.push('нет салями или маслин');
      if (st.finish.includes('garlic_oil')) ok.push('чесночное масло'); else bad.push('забыли чесночное масло');
      return { ok, bad };
    }
  },
  {
    id: 'g19', name: 'Светлана, легкий ужин', avatar: '🍋',
    request: 'Римская лодочка (овал), лосось, каперсы, деликатное томление в печи и бальзамический крем.',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.shape === 'oval') ok.push('римская лодочка'); else bad.push('форма не овал');
      if (st.meat.includes('salmon') && st.veggies.includes('capers')) ok.push('лосось и каперсы'); else bad.push('нет лосося или каперсов');
      if (st.baking === 'light_bake' && st.finish.includes('balsamic')) ok.push('деликатное томление и бальзамик'); else bad.push('ошибка в запекании или нет бальзамика');
      return { ok, bad };
    }
  },
  {
    id: 'g20', name: 'Виктор, любитель хруста', avatar: '🔥',
    request: 'Гигантский слайс (треугольник), сильная прожарка Велл-дан, ветчина, халапеньо и орегано!',
    evaluate: (st) => {
      const ok = [], bad = [];
      if (st.shape === 'triangle') ok.push('форма гигантского слайса'); else bad.push('форма не треугольник');
      if (st.baking === 'charred') ok.push('сильная прожарка'); else bad.push('прожарка не Велл-дан');
      if (st.meat.includes('ham') && st.veggies.includes('jalapeno')) ok.push('ветчина и халапеньо'); else bad.push('нет ветчины или халапеньо');
      if (st.finish.includes('oregano')) ok.push('орегано в конце'); else bad.push('забыли орегано');
      return { ok, bad };
    }
  }
];

const state = {
  stepIndex: 0,
  mode: 'free',
  currentOrder: null,
  dough: 'classic',
  shape: 'round',
  sauce: null,
  meat: [],
  cheese: [],
  veggies: [],
  baking: null,
  finish: [],
  cut: '8_slices'
};

const placedItems = [];
const steamParticles = Array.from({ length: 14 }, (_, i) => ({
  offsetX: (i - 7) * 18 + (Math.random() - 0.5) * 14,
  phase: Math.random() * Math.PI * 2,
  speed: 0.0008 + Math.random() * 0.0006,
  radius: 10 + Math.random() * 10
}));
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

  ensureCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  start() {
    if (this.isPlaying) return;
    this.ensureCtx();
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

  playPop(freqStart = 420, freqEnd = 680) {
    if (!this.isPlaying) return;
    const ctx = this.ensureCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + 0.08);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playActionSound(type) {
    if (!this.isPlaying) return;
    const ctx = this.ensureCtx();
    const now = ctx.currentTime;

    if (type === 'sauce') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(340, now + 0.22);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === 'bake') {
      const bufferSize = ctx.sampleRate * 0.35;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.14));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 2600;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } else if (type === 'cut') {
      [520, 660, 790].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.06);
        gain.gain.setValueAtTime(0.045, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.07);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.08);
      });
    } else {
      this.playPop(440, 640);
    }
  }
}

const music = new RelaxMusic();
const canvas = document.getElementById('pizza-canvas');
const ctx = canvas.getContext('2d');
const cx = canvas.width / 2;
const cy = canvas.height / 2;

let sauceAnimProgress = 0;
let bakeAnimProgress = 0;

function createShapePath(targetCtx, shape, scale = 1) {
  targetCtx.beginPath();
  const r = 185 * scale;
  if (shape === 'round') {
    targetCtx.arc(cx, cy, r, 0, Math.PI * 2);
  } else if (shape === 'square') {
    const size = r * 1.65;
    const rad = 28 * scale;
    targetCtx.roundRect(cx - size / 2, cy - size / 2, size, size, rad);
  } else if (shape === 'oval') {
    targetCtx.ellipse(cx, cy, r * 1.12, r * 0.78, 0, 0, Math.PI * 2);
  } else if (shape === 'heart') {
    const s = scale * 1.05;
    targetCtx.moveTo(cx, cy + 165 * s);
    targetCtx.bezierCurveTo(cx - 210 * s, cy + 40 * s, cx - 190 * s, cy - 150 * s, cx, cy - 65 * s);
    targetCtx.bezierCurveTo(cx + 190 * s, cy - 150 * s, cx + 210 * s, cy + 40 * s, cx, cy + 165 * s);
  } else if (shape === 'star') {
    const spikes = 6;
    const outerR = r * 1.04;
    const innerR = r * 0.82;
    for (let i = 0; i < spikes * 2; i++) {
      const currR = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const x = cx + Math.cos(angle) * currR;
      const y = cy + Math.sin(angle) * currR;
      if (i === 0) targetCtx.moveTo(x, y);
      else targetCtx.lineTo(x, y);
    }
  } else if (shape === 'triangle') {
    const s = scale;
    targetCtx.moveTo(cx, cy - 175 * s);
    targetCtx.lineTo(cx + 165 * s, cy + 145 * s);
    targetCtx.quadraticCurveTo(cx, cy + 185 * s, cx - 165 * s, cy + 145 * s);
  }
  targetCtx.closePath();
}

function getRandomPointInPizza(shape) {
  for (let i = 0; i < 70; i++) {
    const rx = (Math.random() - 0.5) * 280;
    const ry = (Math.random() - 0.5) * 280;
    if (shape === 'round' && rx * rx + ry * ry < 138 * 138) return { x: cx + rx, y: cy + ry };
    if (shape === 'square' && Math.abs(rx) < 118 && Math.abs(ry) < 118) return { x: cx + rx, y: cy + ry };
    if (shape === 'oval' && (rx * rx) / (152 * 152) + (ry * ry) / (102 * 102) < 1) return { x: cx + rx, y: cy + ry };
    if (shape === 'heart' && rx * rx + (ry + 10) * (ry + 10) < 120 * 120) return { x: cx + rx, y: cy + ry };
    if (shape === 'star' && rx * rx + ry * ry < 122 * 122) return { x: cx + rx, y: cy + ry };
    if (shape === 'triangle' && ry > -100 && ry < 120 && Math.abs(rx) < (ry + 135) * 0.52) {
      return { x: cx + rx, y: cy + ry };
    }
  }
  return { x: cx, y: cy + 25 };
}

function spawnIngredientVisuals(category, option) {
  for (let i = placedItems.length - 1; i >= 0; i--) {
    if (placedItems[i].optionId === option.id) placedItems.splice(i, 1);
  }

  let count = 12;
  if (category === 'cheese') count = 36;
  else if (category === 'veggies') count = 14;
  else if (category === 'finish') count = 24;

  for (let i = 0; i < count; i++) {
    const pt = getRandomPointInPizza(state.shape);
    placedItems.push({
      category,
      optionId: option.id,
      color: option.color,
      x: pt.x,
      y: pt.y,
      angle: Math.random() * Math.PI * 2,
      targetScale: 0.85 + Math.random() * 0.35,
      delay: i * 16,
      createdAt: performance.now()
    });
  }
}

function removeIngredientVisuals(optionId) {
  for (let i = placedItems.length - 1; i >= 0; i--) {
    if (placedItems[i].optionId === optionId) placedItems.splice(i, 1);
  }
}

function drawPizzaBaseAndSauce(targetCtx) {
  targetCtx.clearRect(0, 0, canvas.width, canvas.height);

  targetCtx.save();
  targetCtx.beginPath();
  targetCtx.arc(cx, cy, 215, 0, Math.PI * 2);
  targetCtx.fillStyle = '#4a321f';
  targetCtx.fill();
  targetCtx.lineWidth = 6;
  targetCtx.strokeStyle = '#362314';
  targetCtx.stroke();
  targetCtx.restore();

  const doughObj = STEPS[0].options.find(o => o.id === state.dough);
  targetCtx.save();
  createShapePath(targetCtx, state.shape, 1);
  targetCtx.fillStyle = doughObj.crust;
  targetCtx.fill();

  createShapePath(targetCtx, state.shape, 0.87);
  targetCtx.fillStyle = doughObj.color;
  targetCtx.fill();

  if (state.dough === 'cheese_crust') {
    createShapePath(targetCtx, state.shape, 0.93);
    targetCtx.lineWidth = 6;
    targetCtx.strokeStyle = '#ffca3a';
    targetCtx.setLineDash([14, 8]);
    targetCtx.stroke();
  } else if (state.dough === 'sausage_crust') {
    createShapePath(targetCtx, state.shape, 0.93);
    targetCtx.lineWidth = 8;
    targetCtx.strokeStyle = '#bc4749';
    targetCtx.setLineDash([18, 10]);
    targetCtx.stroke();
  } else if (state.dough === 'garlic_crust') {
    createShapePath(targetCtx, state.shape, 0.93);
    targetCtx.lineWidth = 5;
    targetCtx.strokeStyle = '#606c38';
    targetCtx.setLineDash([8, 12]);
    targetCtx.stroke();
  }
  targetCtx.restore();

  if (state.sauce) {
    if (sauceAnimProgress < 1) sauceAnimProgress += 0.04;
    const sauceObj = STEPS[2].options.find(o => o.id === state.sauce);
    targetCtx.save();
    createShapePath(targetCtx, state.shape, 0.83 * Math.min(1, sauceAnimProgress));
    targetCtx.fillStyle = sauceObj.color;
    targetCtx.fill();
    targetCtx.restore();
  }
}
function drawPizzaToContext(targetCtx, now) {
  drawPizzaBaseAndSauce(targetCtx);

  targetCtx.save();
  createShapePath(targetCtx, state.shape, 0.84);
  targetCtx.clip();

  ['cheese', 'meat', 'veggies'].forEach(layer => {
    placedItems.filter(item => item.category === layer).forEach(item => {
      const elapsed = now - item.createdAt - item.delay;
      if (elapsed <= 0) return;

      const t = Math.min(1, elapsed / 320);
      const easeOutBack = 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
      const s = item.targetScale * Math.max(0, easeOutBack);

      targetCtx.save();
      targetCtx.translate(item.x, item.y);
      targetCtx.rotate(item.angle);
      targetCtx.scale(s, s);

      if (item.category === 'cheese') {
        targetCtx.fillStyle = item.color;
        targetCtx.beginPath();
        if (item.optionId === 'feta') targetCtx.roundRect(-7, -7, 14, 14, 2);
        else if (item.optionId === 'camembert') targetCtx.arc(0, 0, 11, 0, Math.PI * 2);
        else targetCtx.roundRect(-14, -4, 28, 8, 4);
        targetCtx.fill();
      } else if (item.category === 'meat') {
        if (item.optionId === 'pepperoni' || item.optionId === 'salami') {
          targetCtx.fillStyle = item.color;
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 17, 0, Math.PI * 2);
          targetCtx.fill();
          targetCtx.fillStyle = '#f4a261';
          targetCtx.beginPath();
          targetCtx.arc(-5, -4, 2.2, 0, Math.PI * 2);
          targetCtx.arc(6, 3, 2, 0, Math.PI * 2);
          targetCtx.arc(-2, 7, 1.8, 0, Math.PI * 2);
          targetCtx.fill();
        } else if (item.optionId === 'shrimp') {
          targetCtx.strokeStyle = '#ff8fa3';
          targetCtx.lineWidth = 8;
          targetCtx.lineCap = 'round';
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 11, 0, Math.PI * 1.2);
          targetCtx.stroke();
        } else if (item.optionId === 'bacon') {
          targetCtx.fillStyle = '#bc4749';
          targetCtx.fillRect(-16, -5, 32, 10);
          targetCtx.fillStyle = '#f2e8cf';
          targetCtx.fillRect(-16, -1, 32, 3);
        } else if (item.optionId === 'anchovies') {
          targetCtx.fillStyle = '#6c757d';
          targetCtx.beginPath();
          targetCtx.ellipse(0, 0, 15, 3.5, 0.2, 0, Math.PI * 2);
          targetCtx.fill();
        } else if (item.optionId === 'mussels') {
          targetCtx.fillStyle = '#f4a261';
          targetCtx.beginPath();
          targetCtx.ellipse(0, 0, 10, 7, 0, 0, Math.PI * 2);
          targetCtx.fill();
        } else {
          targetCtx.fillStyle = item.color;
          targetCtx.beginPath();
          targetCtx.roundRect(-13, -9, 26, 18, 6);
          targetCtx.fill();
        }
      } else if (item.category === 'veggies') {
        if (item.optionId === 'olives') {
          targetCtx.strokeStyle = '#1d1e2c';
          targetCtx.lineWidth = 5;
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 8, 0, Math.PI * 2);
          targetCtx.stroke();
        } else if (item.optionId === 'jalapeno') {
          targetCtx.strokeStyle = '#55a630';
          targetCtx.lineWidth = 4;
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 9, 0, Math.PI * 2);
          targetCtx.stroke();
        } else if (item.optionId === 'capers') {
          targetCtx.fillStyle = '#606c38';
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 5.5, 0, Math.PI * 2);
          targetCtx.fill();
        } else if (item.optionId === 'pineapple' || item.optionId === 'pear') {
          targetCtx.fillStyle = item.color;
          targetCtx.beginPath();
          targetCtx.moveTo(-10, 8);
          targetCtx.lineTo(10, 8);
          targetCtx.lineTo(0, -10);
          targetCtx.closePath();
          targetCtx.fill();
        } else if (item.optionId === 'fig') {
          targetCtx.fillStyle = '#7209b7';
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 10, 0, Math.PI * 2);
          targetCtx.fill();
          targetCtx.fillStyle = '#f72585';
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 5, 0, Math.PI * 2);
          targetCtx.fill();
        } else if (item.optionId === 'mushrooms') {
          targetCtx.fillStyle = '#d5bdaf';
          targetCtx.beginPath();
          targetCtx.arc(0, -2, 11, Math.PI, 0);
          targetCtx.fillRect(-4, -2, 8, 10);
          targetCtx.fill();
        } else if (item.optionId === 'onion') {
          targetCtx.strokeStyle = '#9d4edd';
          targetCtx.lineWidth = 3;
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 12, 0, Math.PI * 1.6);
          targetCtx.stroke();
        } else if (item.optionId === 'bell_pepper') {
          targetCtx.strokeStyle = '#f77f00';
          targetCtx.lineWidth = 5;
          targetCtx.lineCap = 'round';
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 12, 0, Math.PI * 0.9);
          targetCtx.stroke();
        } else if (item.optionId === 'corn') {
          targetCtx.fillStyle = '#ffb703';
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 5, 0, Math.PI * 2);
          targetCtx.fill();
        } else if (item.optionId === 'pickles') {
          targetCtx.fillStyle = '#6a994e';
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 10, 0, Math.PI * 2);
          targetCtx.fill();
        } else if (item.optionId === 'basil' || item.optionId === 'artichokes') {
          targetCtx.fillStyle = item.color;
          targetCtx.beginPath();
          targetCtx.ellipse(0, 0, 11, 6, 0.3, 0, Math.PI * 2);
          targetCtx.fill();
        } else {
          targetCtx.fillStyle = item.color;
          targetCtx.beginPath();
          targetCtx.arc(0, 0, 10, 0, Math.PI * 2);
          targetCtx.fill();
        }
      }
      targetCtx.restore();
    });
  });

  targetCtx.restore();
  if (state.baking) {
    if (bakeAnimProgress < 1) bakeAnimProgress += 0.025;
    const bakeObj = STEPS[6].options.find(o => o.id === state.baking);
    targetCtx.save();
    createShapePath(targetCtx, state.shape, 1);
    targetCtx.clip();

    const alpha = (bakeObj.bakeLevel - 0.65) * 0.45 * bakeAnimProgress;
    targetCtx.fillStyle = `rgba(140, 65, 10, ${Math.max(0.08, alpha)})`;
    targetCtx.fillRect(0, 0, canvas.width, canvas.height);

    if (bakeObj.bakeLevel >= 1.15) {
      targetCtx.strokeStyle = `rgba(35, 18, 8, ${0.45 * bakeAnimProgress})`;
      targetCtx.lineWidth = 10;
      targetCtx.setLineDash([12, 34, 6, 48]);
      createShapePath(targetCtx, state.shape, 0.94);
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  targetCtx.save();
  createShapePath(targetCtx, state.shape, 0.84);
  targetCtx.clip();
  placedItems.filter(item => item.category === 'finish').forEach(item => {
    const elapsed = now - item.createdAt - item.delay;
    if (elapsed <= 0) return;
    const t = Math.min(1, elapsed / 280);
    const s = item.targetScale * t;

    targetCtx.save();
    targetCtx.translate(item.x, item.y);
    targetCtx.rotate(item.angle);
    targetCtx.scale(s, s);

    if (item.optionId === 'arugula') {
      targetCtx.fillStyle = '#52b788';
      targetCtx.beginPath();
      targetCtx.ellipse(0, 0, 13, 5, 0.4, 0, Math.PI * 2);
      targetCtx.fill();
    } else if (['balsamic', 'truffle_oil', 'garlic_oil', 'honey_drizzle'].includes(item.optionId)) {
      targetCtx.strokeStyle = item.color;
      targetCtx.lineWidth = 3;
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 14, 0, Math.PI * 0.85);
      targetCtx.stroke();
    } else {
      targetCtx.fillStyle = item.color;
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 2.8, 0, Math.PI * 2);
      targetCtx.fill();
    }
    targetCtx.restore();
  });
  targetCtx.restore();

  if (state.stepIndex === 8 && state.cut !== 'whole') {
    targetCtx.save();
    createShapePath(targetCtx, state.shape, 0.98);
    targetCtx.clip();
    targetCtx.strokeStyle = 'rgba(40, 20, 10, 0.55)';
    targetCtx.lineWidth = 2.5;

    if (state.cut === '8_slices' || state.cut === '6_slices') {
      const lines = state.cut === '8_slices' ? 4 : 3;
      for (let i = 0; i < lines; i++) {
        const ang = (i * Math.PI) / lines;
        targetCtx.beginPath();
        targetCtx.moveTo(cx - Math.cos(ang) * 220, cy - Math.sin(ang) * 220);
        targetCtx.lineTo(cx + Math.cos(ang) * 220, cy + Math.sin(ang) * 220);
        targetCtx.stroke();
      }
    } else if (state.cut === 'party_grid') {
      for (let offset = -120; offset <= 120; offset += 60) {
        targetCtx.beginPath();
        targetCtx.moveTo(cx + offset, cy - 220);
        targetCtx.lineTo(cx + offset, cy + 220);
        targetCtx.moveTo(cx - 220, cy + offset);
        targetCtx.lineTo(cx + 220, cy + offset);
        targetCtx.stroke();
      }
    }
    targetCtx.restore();
  }

  if (state.baking) {
    targetCtx.save();
    steamParticles.forEach(p => {
      const progress = ((now * p.speed + p.phase) % 1);
      const y = cy - 30 - progress * 150;
      const x = cx + p.offsetX + Math.sin(progress * Math.PI * 2 + p.phase) * 14;
      const alpha = Math.sin(progress * Math.PI) * 0.24 * bakeAnimProgress;
      const r = p.radius * (0.7 + progress * 0.9);
      targetCtx.fillStyle = `rgba(255, 250, 245, ${Math.max(0, alpha)})`;
      targetCtx.beginPath();
      targetCtx.arc(x, y, r, 0, Math.PI * 2);
      targetCtx.fill();
    });
    targetCtx.restore();
  }
}

function renderLoop(now) {
  drawPizzaToContext(ctx, now);
  requestAnimationFrame(renderLoop);
}

const progressBar = document.getElementById('progress-bar');
const stepCounter = document.getElementById('step-counter');
const stepTitle = document.getElementById('step-title');
const stepHint = document.getElementById('step-hint');
const optionsGrid = document.getElementById('options-grid');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
function showGuestOrderModal(order, onConfirm) {
  let modal = document.getElementById('guest-order-modal');
  if (!modal) {
    const style = document.createElement('style');
    style.textContent = `
      #guest-order-modal {
        position: fixed;
        inset: 0;
        background: rgba(12, 10, 9, 0.88);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        z-index: 300;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.45s ease;
      }
      #guest-order-modal.open {
        opacity: 1;
        pointer-events: all;
      }
      .guest-order-card {
        background: linear-gradient(160deg, #2b2420 0%, #1f1916 100%);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 26px;
        padding: 32px 26px;
        max-width: 440px;
        width: 100%;
        text-align: center;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.85);
        transform: translateY(35px) scale(0.92);
        opacity: 0;
        transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease;
      }
      #guest-order-modal.open .guest-order-card {
        transform: translateY(0) scale(1);
        opacity: 1;
      }
      .guest-avatar-badge {
        width: 78px;
        height: 78px;
        margin: 0 auto 14px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.07);
        border: 2px solid rgba(255, 255, 255, 0.15);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2.5rem;
      }
      .guest-order-label {
        font-size: 0.78rem;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        color: #f48c06;
        font-weight: 700;
        margin-bottom: 6px;
      }
      .guest-order-name {
        font-size: 1.45rem;
        font-weight: 700;
        color: #fdf8f5;
        margin-bottom: 14px;
      }
      .guest-order-bubble {
        background: rgba(0, 0, 0, 0.28);
        border-left: 4px solid #2b9348;
        border-radius: 14px;
        padding: 16px 18px;
        font-size: 1.05rem;
        line-height: 1.55;
        color: #f3ece7;
        margin-bottom: 12px;
        text-align: left;
      }
      .guest-memory-tip {
        font-size: 0.8rem;
        color: #b0a69e;
        margin-bottom: 22px;
      }
      .btn-order-ok {
        width: 100%;
        padding: 15px 30px;
        font-size: 1.2rem;
        font-weight: 700;
        color: #ffffff;
        background: linear-gradient(135deg, #2b9348, #1b7a37);
        border: none;
        border-radius: 14px;
        cursor: pointer;
        box-shadow: 0 10px 25px rgba(43, 147, 72, 0.4);
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .btn-order-ok:hover {
        transform: translateY(-2px);
        box-shadow: 0 14px 30px rgba(43, 147, 72, 0.6);
      }
    `;
    document.head.appendChild(style);

    modal = document.createElement('div');
    modal.id = 'guest-order-modal';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="guest-order-card">
      <div class="guest-avatar-badge">${order.avatar}</div>
      <div class="guest-order-label">Новый заказ от клиента</div>
      <div class="guest-order-name">${order.name}</div>
      <div class="guest-order-bubble">«${order.request}»</div>
      <div class="guest-memory-tip">Запомните пожелания — во время готовки подсказки не будет!</div>
      <button type="button" class="btn-order-ok" id="btn-confirm-order">ОК</button>
    </div>
  `;

  requestAnimationFrame(() => {
    modal.classList.add('open');
  });

  document.getElementById('btn-confirm-order').onclick = () => {
    modal.classList.remove('open');
    setTimeout(() => {
      onConfirm();
    }, 280);
  };
}
function renderStep(resetScroll = false) {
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
  btnNext.textContent = state.stepIndex === STEPS.length - 1 ? 'Отдать пиццу ✨' : 'Далее →';

  if (resetScroll) {
    document.querySelector('.controls-panel').scrollTop = 0;
  }
}

function handleSelect(step, opt) {
  if (step.multi) {
    const arr = state[step.id];
    const idx = arr.indexOf(opt.id);
    if (idx > -1) {
      arr.splice(idx, 1);
      removeIngredientVisuals(opt.id);
      music.playPop(520, 320);
    } else {
      arr.push(opt.id);
      spawnIngredientVisuals(step.id, opt);
      music.playPop(420, 680);
    }
  } else {
    state[step.id] = opt.id;
    if (step.id === 'sauce') {
      sauceAnimProgress = 0;
      music.playActionSound('sauce');
    } else if (step.id === 'shape') {
      placedItems.forEach(item => {
        const pt = getRandomPointInPizza(state.shape);
        item.x = pt.x;
        item.y = pt.y;
      });
      music.playPop(420, 680);
    } else if (step.id === 'baking') {
      bakeAnimProgress = 0;
      const glow = document.getElementById('oven-glow');
      glow.classList.add('active');
      setTimeout(() => glow.classList.remove('active'), 2200);
      music.playActionSound('bake');
    } else if (step.id === 'cut') {
      music.playActionSound('cut');
    } else {
      music.playPop(420, 680);
    }
  }

  renderStep(false);
}

btnPrev.addEventListener('click', () => {
  if (state.stepIndex > 0) {
    state.stepIndex--;
    renderStep(true);
  }
});

btnNext.addEventListener('click', () => {
  if (state.stepIndex < STEPS.length - 1) {
    state.stepIndex++;
    renderStep(true);
  } else {
    showResult();
  }
});
function generatePizzaName() {
  const has = (cat, id) => Array.isArray(state[cat]) ? state[cat].includes(id) : state[cat] === id;
  const seafoodList = ['shrimp', 'salmon', 'mussels', 'anchovies'];
  const hasSeafood = state.meat.some(m => seafoodList.includes(m));
  const hasSweet = state.veggies.some(v => ['pineapple', 'pear', 'fig'].includes(v));
  const hasSpicy = state.veggies.includes('jalapeno') || has('sauce', 'spicy') || has('finish', 'chili_flakes');

  let prefix = 'Фирменная';
  if (has('sauce', 'tomato') && has('cheese', 'mozzarella') && has('veggies', 'basil') && state.meat.length === 0) {
    return 'Маргарита по-неаполитански';
  }
  if (hasSeafood && has('dough', 'black')) prefix = 'Черная Жемчужина';
  else if (hasSeafood) prefix = 'Морской Бриз';
  else if (hasSpicy && has('meat', 'pepperoni')) prefix = 'Огненный Диабло';
  else if (has('veggies', 'pear') || has('veggies', 'fig')) prefix = 'Золотой Гурман';
  else if (has('sauce', 'bbq')) prefix = 'Дымный Ранчо';
  else if (has('sauce', 'truffle')) prefix = 'Трюфельный Шедевр';
  else if (hasSweet) prefix = 'Тропический Микс';
  else if (state.meat.length === 0) prefix = 'Зеленый Сад';

  const shapeSuffix = {
    heart: ' с Любовью',
    star: ' «Звезда»',
    triangle: ' «Мега-Слайс»',
    oval: ' «Лодочка»',
    square: ' «Сицилия»',
    round: ''
  }[state.shape] || '';

  return `${prefix}${shapeSuffix}`;
}

function calculateCompatibility() {
  const has = (cat, id) => Array.isArray(state[cat]) ? state[cat].includes(id) : state[cat] === id;
  const seafoodList = ['shrimp', 'salmon', 'mussels', 'anchovies'];
  const sweetList = ['pineapple', 'pear', 'fig'];
  const spicyList = ['jalapeno'];
  const smokedList = ['bacon', 'chicken'];

  const hasSeafood = state.meat.some(m => seafoodList.includes(m));
  const hasSweet = state.veggies.some(v => sweetList.includes(v));
  const hasSpicy = state.veggies.some(v => spicyList.includes(v)) || has('sauce', 'spicy') || has('finish', 'chili_flakes');
  const hasSmoked = state.meat.some(m => smokedList.includes(m)) || has('cheese', 'gauda') || has('sauce', 'bbq');

  if (state.mode === 'order' && state.currentOrder) {
    const res = state.currentOrder.evaluate(state, { hasSeafood, hasSweet, hasSpicy, hasSmoked });
    const totalChecks = res.ok.length + res.bad.length;
    let score = totalChecks > 0 ? Math.round((res.ok.length / totalChecks) * 85) : 50;

    if (!state.sauce) { score -= 15; res.bad.push('забыли соус'); }
    if (!state.baking) { score -= 20; res.bad.push('пицца осталась сырой'); }
    if (state.cheese.length > 0) score += 8;
    if (res.bad.length === 0 && state.sauce && state.baking) score = 98;

    score = Math.max(5, Math.min(99, score));
    return {
      score,
      pros: res.ok,
      cons: res.bad,
      pizzaName: generatePizzaName(),
      reviewer: state.currentOrder
    };
  }

  let score = 45;
  const pros = [];
  const cons = [];

  if (!state.sauce) { score -= 22; cons.push('забыли соус — пицца сухая'); }
  if (!state.baking) { score -= 30; cons.push('пицца не прошла печь'); }
  if (state.cheese.length === 0) { score -= 20; cons.push('нет сыра'); }
  else if (state.cheese.length >= 4) { score -= 10; cons.push('слишком много видов сыра'); }
  else { score += 8; }

  const totalItems = state.meat.length + state.cheese.length + state.veggies.length + state.finish.length;
  if (state.meat.length === 0 && state.veggies.length === 0) { score -= 18; cons.push('слишком пусто без начинки'); }
  else if (totalItems > 9) { score -= (totalItems - 8) * 5; cons.push('перегруз ингредиентами'); }
  else if (totalItems >= 4 && totalItems <= 7) { score += 10; pros.push('отличный баланс количества'); }

  if (hasSeafood && hasSweet) { score -= 25; cons.push('морепродукты со сладкими фруктами не сочетаются'); }
  if (hasSeafood && (has('sauce', 'bbq') || has('sauce', 'honey_mustard') || has('sauce', 'cheese_sauce'))) { score -= 20; cons.push('тяжелый соус убил вкус морепродуктов'); }
  if (has('sauce', 'tomato') && has('cheese', 'mozzarella') && has('veggies', 'basil') && totalItems <= 5) { score += 18; pros.push('эталонная классика Неаполя'); }
  if ((has('veggies', 'pear') || has('veggies', 'fig')) && (has('cheese', 'dorblu') || has('cheese', 'camembert'))) { score += 18; pros.push('благородный сыр и карамельные фрукты'); }
  if (hasSeafood && (has('sauce', 'creamy') || has('sauce', 'pesto')) && !hasSweet) { score += 16; pros.push('морепродукты раскрылись в нежном соусе'); }
  if (has('veggies', 'pineapple') && (has('meat', 'chicken') || has('meat', 'ham')) && !hasSeafood) { score += 12; pros.push('ананас сбалансировал мясо'); }
  if (hasSpicy && has('finish', 'honey_drizzle')) { score += 15; pros.push('яркий контраст острого и меда'); }
  if (has('sauce', 'bbq') && (has('meat', 'bacon') || has('meat', 'beef')) && !hasSeafood) { score += 13; pros.push('насыщенный вкус барбекю'); }

  score = Math.max(5, Math.min(99, score));
  if (score >= 95 && cons.length > 0) score = 88;
  return { score, pros, cons, pizzaName: generatePizzaName(), reviewer: null };
}
const STORAGE_KEY = 'pizza_alchemist_top_recipes_v1';

function loadSavedRecipes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveRecipeToBook(entry) {
  const list = loadSavedRecipes();
  list.unshift(entry);
  list.sort((a, b) => b.score - a.score);
  const top5 = list.slice(0, 5);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(top5));
  } catch {}
  return top5;
}

function downloadPizzaPhoto(pizzaName, score) {
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = canvas.width;
  exportCanvas.height = canvas.height + 64;
  const ectx = exportCanvas.getContext('2d');

  ectx.fillStyle = '#1b1613';
  ectx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
  ectx.drawImage(canvas, 0, 0);

  ectx.fillStyle = '#fdf8f5';
  ectx.font = 'bold 20px sans-serif';
  ectx.textAlign = 'center';
  ectx.fillText(`${pizzaName} — ${score}%`, exportCanvas.width / 2, canvas.height + 38);

  const link = document.createElement('a');
  link.download = `${pizzaName.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, '_')}_${score}.png`;
  link.href = exportCanvas.toDataURL('image/png');
  link.click();
}

function showResult() {
  const { score, pros, cons, pizzaName, reviewer } = calculateCompatibility();
  const overlay = document.getElementById('result-overlay');
  const scoreValue = document.getElementById('score-value');
  const scoreCircle = document.getElementById('score-circle');
  const verdictTitle = document.getElementById('verdict-title');
  const verdictText = document.getElementById('verdict-text');
  const recipeSummary = document.getElementById('recipe-summary');
  const resultCard = document.querySelector('.result-card');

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

  if (reviewer) {
    if (score >= 85) verdictTitle.textContent = `${reviewer.avatar} ${reviewer.name}: «Восторг!»`;
    else if (score >= 60) verdictTitle.textContent = `${reviewer.avatar} ${reviewer.name}: «Почти то, что нужно»`;
    else verdictTitle.textContent = `${reviewer.avatar} ${reviewer.name}: «Вы меня не слушали!»`;
  } else {
    if (score >= 85) verdictTitle.textContent = `«${pizzaName}» — Шедевр шефа! 🏆`;
    else if (score >= 60) verdictTitle.textContent = `«${pizzaName}» — Хорошая пицца! 👨‍🍳`;
    else verdictTitle.textContent = `«${pizzaName}» — Спорный вкус 😬`;
  }

  let feedbackHTML = '';
  if (reviewer) {
    feedbackHTML += `<div style="margin-bottom:8px;color:#d6ccc2;font-style:italic;">Заказ был: «${reviewer.request}»</div>`;
  }
  if (pros.length > 0) {
    feedbackHTML += `<span style="color:#80ed99"><strong>Учтено:</strong> ${pros.join('; ')}.</span><br>`;
  }
  if (cons.length > 0) {
    feedbackHTML += `<span style="color:#ff758f"><strong>Замечания:</strong> ${cons.join('; ')}.</span>`;
  }
  verdictText.innerHTML = feedbackHTML;

  const getNames = (stepIdx, ids) => {
    const opts = STEPS[stepIdx].options;
    if (!Array.isArray(ids)) return opts.find(o => o.id === ids)?.name || 'Не выбрано';
    return ids.length ? ids.map(id => opts.find(o => o.id === id)?.name).join(', ') : 'Без добавок';
  };

  recipeSummary.innerHTML = `
    <strong>${pizzaName}</strong><br>
    • Тесто и форма: ${getNames(0, state.dough)}, ${getNames(1, state.shape).toLowerCase()}<br>
    • Соус: ${getNames(2, state.sauce)}<br>
    • Мясо/рыба: ${getNames(3, state.meat)}<br>
    • Сыр: ${getNames(4, state.cheese)}<br>
    • Овощи/фрукты: ${getNames(5, state.veggies)}<br>
    • Запекание: ${getNames(6, state.baking)}<br>
    • Финиш и нарезка: ${getNames(7, state.finish)}; ${getNames(8, state.cut).toLowerCase()}
  `;

  const topRecipes = saveRecipeToBook({
    name: reviewer ? `${pizzaName} (для ${reviewer.name.split(',')[0]})` : pizzaName,
    score,
    date: new Date().toLocaleDateString('ru-RU')
  });

  let extraBox = document.getElementById('extra-result-tools');
  if (!extraBox) {
    extraBox = document.createElement('div');
    extraBox.id = 'extra-result-tools';
    extraBox.style.cssText = 'margin-bottom:16px;text-align:left;';
    const restartBtn = resultCard.querySelector('button');
    resultCard.insertBefore(extraBox, restartBtn);
  }

  extraBox.innerHTML = `
    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:12px;">
      <button type="button" id="btn-download-pizza" class="btn btn-prev" style="font-size:0.84rem;padding:9px 14px;">📸 Скачать фото пиццы</button>
    </div>
    <div style="background:rgba(255,255,255,0.04);border-radius:12px;padding:10px 12px;font-size:0.78rem;color:#d6ccc2;">
      <div style="font-weight:700;margin-bottom:6px;color:#fdf8f5;">📖 Книга рекордов (Топ-5):</div>
      ${topRecipes.map((r, i) => `<div>${i + 1}. <strong>${r.name}</strong> — ${r.score}% <span style="color:#b0a69e;">(${r.date})</span></div>`).join('')}
    </div>
  `;

  document.getElementById('btn-download-pizza').onclick = () => downloadPizzaPhoto(pizzaName, score);
}

function startGameScene() {
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('game-container').classList.add('visible');

  setTimeout(() => {
    document.getElementById('canvas-wrapper').classList.add('appear');
  }, 200);

  renderStep(true);
  requestAnimationFrame(renderLoop);
}

document.querySelectorAll('#start-screen button').forEach(btn => {
  const label = btn.textContent.toLowerCase();
  if (label.includes('заказ')) {
    btn.addEventListener('click', () => {
      state.mode = 'order';
      state.currentOrder = GUEST_ORDERS[Math.floor(Math.random() * GUEST_ORDERS.length)];
      showGuestOrderModal(state.currentOrder, () => {
        music.start();
        startGameScene();
      });
    });
  } else if (label.includes('книга') || label.includes('рецепт')) {
    btn.addEventListener('click', () => {
      const saved = loadSavedRecipes();
      if (!saved.length) {
        alert('Книга рецептов пока пуста! Приготовьте хотя бы одну пиццу, чтобы сохранить её в топ.');
      } else {
        const text = saved.map((r, i) => `${i + 1}. ${r.name} — ${r.score}% (${r.date})`).join('\n');
        alert('📖 Книга лучших рецептов:\n\n' + text);
      }
    });
  } else {
    btn.addEventListener('click', () => {
      state.mode = 'free';
      state.currentOrder = null;
      music.start();
      startGameScene();
    });
  }
});

const musicBtn = document.getElementById('btn-music');
if (musicBtn) {
  musicBtn.addEventListener('click', (e) => {
    const active = music.toggle();
    e.target.textContent = active ? '🎵 Музыка: Вкл' : '🔇 Музыка: Выкл';
  });
}
