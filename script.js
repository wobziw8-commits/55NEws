// --- НАСТРОЙКИ SUPABASE ---
const SUPABASE_URL = 'https://jbkshkhvyzosfxkverwt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_PmrkzDfPBZCQPCF_ADf3Bw_EUsuOnhy';
const supabaseClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;

// --- ЗВУКОВОЙ ДВИЖОК ---
class SoundEngine {
    constructor() {
        this.ctx = null;
        this.droneOsc = null;
        this.droneGain = null;
        this.heartbeatInterval = null;
        this.staticSource = null;
        this.operatorAudio = null;

        this.sirenAudio = new Audio('siren.mp3');
        this.sirenAudio.loop = true;
        this.sirenAudio.volume = 0.6;

        this.laughAudio = new Audio('laugh.mp3');
        this.laughAudio.volume = 0.85;
    }

    init() {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (this.ctx.state === 'suspended') this.ctx.resume();
    }

    startRadioStatic() {
        this.init();
        this.stopRadioStatic();
        const bufferSize = this.ctx.sampleRate * 2;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;

        this.staticSource = this.ctx.createBufferSource();
        this.staticSource.buffer = noiseBuffer;
        this.staticSource.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1800;

        const gain = this.ctx.createGain();
        gain.gain.value = 0.018;

        this.staticSource.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        this.staticSource.start();
    }

    stopRadioStatic() {
        if (this.staticSource) {
            try { this.staticSource.stop(); } catch (e) {}
            this.staticSource = null;
        }
    }

    speakOperator(stepNumber) {
        this.init();
        this.stopSpeech();
        const indicator = document.getElementById('voice-indicator');
        this.operatorAudio = new Audio(`voice/${stepNumber}.mp3`);
        this.operatorAudio.volume = 0.95;

        const source = this.ctx.createMediaElementSource(this.operatorAudio);
        const phoneFilter = this.ctx.createBiquadFilter();
        phoneFilter.type = 'bandpass';
        phoneFilter.frequency.value = 1350;
        phoneFilter.Q.value = 0.9;

        source.connect(phoneFilter);
        phoneFilter.connect(this.ctx.destination);

        this.operatorAudio.onplay = () => {
            if (indicator) indicator.classList.add('speaking');
            this.startRadioStatic();
        };
        this.operatorAudio.onended = () => {
            if (indicator) indicator.classList.remove('speaking');
            this.stopRadioStatic();
        };
        this.operatorAudio.play().catch(() => this.stopRadioStatic());
    }

    stopSpeech() {
        this.stopRadioStatic();
        const indicator = document.getElementById('voice-indicator');
        if (indicator) indicator.classList.remove('speaking');
        if (this.operatorAudio) {
            this.operatorAudio.pause();
            this.operatorAudio.currentTime = 0;
        }
    }

    startAtmosphere() {
        this.init();
        this.stopAll();
        this.droneOsc = this.ctx.createOscillator();
        this.droneGain = this.ctx.createGain();
        this.droneOsc.type = 'sawtooth';
        this.droneOsc.frequency.setValueAtTime(45, this.ctx.currentTime);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(120, this.ctx.currentTime);

        this.droneGain.gain.setValueAtTime(0.03, this.ctx.currentTime);
        this.droneOsc.connect(filter);
        filter.connect(this.droneGain);
        this.droneGain.connect(this.ctx.destination);
        this.droneOsc.start();
        this.updateTension(0);
    }

    updateTension(suspicion) {
        if (!this.ctx || !this.droneGain) return;
        const volume = 0.03 + (suspicion / 100) * 0.18;
        this.droneGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.3);
        clearInterval(this.heartbeatInterval);
        if (suspicion > 15) {
            const beatSpeed = Math.max(350, 1100 - suspicion * 7);
            this.heartbeatInterval = setInterval(() => this.playHeartbeat(suspicion / 100), beatSpeed);
        }
    }

    playHeartbeat(intensity) {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(60, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.15);
        gain.gain.setValueAtTime(0.1 + intensity * 0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
    }

    playTick() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(850, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.06);
    }

    playPoliceSiren() {
        this.stopAll();
        this.sirenAudio.currentTime = 0;
        this.sirenAudio.play().catch(() => {});
    }

    playEvilLaugh() {
        this.stopAll();
        this.laughAudio.currentTime = 0;
        this.laughAudio.play().catch(() => {});
    }

    stopAll() {
        this.stopSpeech();
        clearInterval(this.heartbeatInterval);
        if (this.sirenAudio) { this.sirenAudio.pause(); this.sirenAudio.currentTime = 0; }
        if (this.laughAudio) { this.laughAudio.pause(); this.laughAudio.currentTime = 0; }
        if (this.droneOsc) { try { this.droneOsc.stop(); } catch (e) {} this.droneOsc = null; }
    }
}

const sound = new SoundEngine();

// --- СЦЕНАРИЙ ИГРЫ (20 ШАГОВ) ---
const steps = new Array(
    {
        operator: "«Служба спасения. Что у вас случилось?»",
        action: "Похититель наклоняется ближе к телефону, слушая гудки и ответ.",
        options: new Array(
            { text: "Здравствуйте! Я хочу заказать большую пиццу пепперони.", sus: 0, und: 5 },
            { text: "Помогите, меня похитили! Быстрее!", sus: 100, und: 10 },
            { text: "Алло, это доставка еды? Мне очень нужно поесть.", sus: 5, und: 5 }
        )
    },
    {
        operator: "«Мэм или Сэр, вы позвонили в службу спасения. Вы понимаете, куда набрали?»",
        action: "Похититель хмурится, услышав вопросительный тон в трубке.",
        options: new Array(
            { text: "Да, я всё прекрасно понимаю. Мне нужна доставка прямо сейчас.", sus: 5, und: 10 },
            { text: "Ой, простите, я ошибся номером!", sus: 40, und: -10 },
            { text: "Нет, я звоню в пиццерию, не перебивайте меня.", sus: 15, und: 0 }
        )
    },
    {
        operator: "«Я вас понял. Вы не можете говорить открыто? Вам угрожают?»",
        action: "Похититель крутит нож в руке и смотрит вам прямо в глаза.",
        options: new Array(
            { text: "Да, именно так. Сделайте всё максимально остро, как я люблю.", sus: 5, und: 10 },
            { text: "Да, он стоит прямо передо мной с ножом!", sus: 100, und: 20 },
            { text: "Просто примите заказ, я умираю с голоду.", sus: 0, und: 5 }
        )
    },
    {
        operator: "«Хорошо, я понял ситуацию. Вы ранены? Вам нужна скорая помощь?»",
        action: "В комнате повисла мертвая тишина. Слышно только ваше дыхание.",
        options: new Array(
            { text: "Нет, со здоровьем всё в порядке, просто добавьте побольше сыра.", sus: 0, und: 10 },
            { text: "У меня связаны руки, но крови нет.", sus: 100, und: 15 },
            { text: "Никаких врачей, только курьера и как можно быстрее.", sus: 10, und: 5 }
        )
    },
    {
        operator: "«Сколько человек находится рядом с вами? Назовите количество как число пицц.»",
        action: "Похититель делает шаг к столу. Ему не нравится, что разговор затягивается.",
        options: new Array(
            { text: "Мне нужна одна большая пицца. Только одна.", sus: 0, und: 10 },
            { text: "Он здесь один, но он очень большой.", sus: 85, und: 15 },
            { text: "Давайте три пиццы, чтобы наверняка.", sus: 20, und: -5 }
        )
    },
    {
        operator: "«Принято, один человек. У него есть огнестрельное или холодное оружие?»",
        action: "Похититель резким движением перехватывает нож и прикладывает к спинке вашего стула.",
        options: new Array(
            { text: "Только не режьте её слишком мелко, я не люблю острые ножи.", sus: 5, und: 10 },
            { text: "Обязательно положите в коробку пластиковый нож.", sus: 15, und: 5 },
            { text: "У него тесак, стрелять он не будет.", sus: 100, und: 10 }
        )
    },
    {
        operator: "«Понял, холодное оружие. Нам нужно установить ваше местоположение. Вы знаете адрес?»",
        action: "Похититель смотрит на экран телефона, проверяя, не включили ли вы геолокацию.",
        options: new Array(
            { text: "Да, конечно. Записывайте адрес доставки.", sus: 0, und: 5 },
            { text: "Я не знаю, куда он меня привез, тут темно!", sus: 100, und: 5 },
            { text: "Посмотрите по моему номеру телефона, я постоянный клиент.", sus: 25, und: 0 }
        )
    },
    {
        operator: "«Я слушаю. Назовите улицу и номер дома.»",
        action: "Вы вспоминаете табличку на углу дома, которую мельком видели из окна машины.",
        options: new Array(
            { text: "Улица Лесная, дом 42. Подъезд со двора.", sus: 5, und: 15, addr: true },
            { text: "Улица Лесная, дом 42. Приезжайте с мигалками!", sus: 100, und: 20, addr: true },
            { text: "Привезите к центральному парку, я выйду.", sus: 35, und: -15, addr: false }
        )
    },
    {
        operator: "«Принято. Какой этаж и номер квартиры? Скажите как время доставки.»",
        action: "Похититель шипит: «Быстрее заказывай, хватит болтать!»",
        options: new Array(
            { text: "Буду ждать ровно через 3 часа, 15 минут. То есть в 3:15.", sus: 10, und: 10 },
            { text: "Третий этаж, пятнадцатая квартира, поспешите!", sus: 75, und: 15 },
            { text: "Доставьте за 30 минут, иначе я не заплачу.", sus: 15, und: -5 }
        )
    },
    {
        operator: "«Третий этаж, пятнадцатая квартира. Зафиксировал. Наряды уже готовятся к выезду.»",
        action: "Похититель подозрительно прищурился: «Почему так долго отвечают?»",
        options: new Array(
            { text: "Отлично, спасибо, что так быстро оформили!", sus: 0, und: 5 },
            { text: "Слава богу, я буду ждать вас у двери!", sus: 65, und: 10 },
            { text: "Алло? Вы меня слышите? Связь пропадает.", sus: 15, und: 0 }
        )
    },
    {
        operator: "«Опишите внешность подозреваемого. Высокий? В маске? Скажите как ингредиенты.»",
        action: "Похититель начинает нервно расхаживать по комнате.",
        options: new Array(
            { text: "Главное — без грибов и оливок, пусть будет всё черное и закрытое.", sus: 10, und: 10 },
            { text: "Он высокий и в черной маске!", sus: 100, und: 15 },
            { text: "Обычная классическая пицца, ничего лишнего.", sus: 5, und: 0 }
        )
    },
    {
        operator: "«Понял, в черной маске. Какой у него голос или акцент? Скажите как соус.»",
        action: "Похититель остановился прямо за вашей спиной.",
        options: new Array(
            { text: "Соус не нужен, я люблю сухую и грубую корочку.", sus: 5, und: 10 },
            { text: "Добавьте двойной чесночный соус.", sus: 15, und: 0 },
            { text: "Он хрипит и говорит с акцентом.", sus: 100, und: 10 }
        )
    },
    {
        operator: "«Принято. Напитки будете заказывать? Если вам страшно — откажитесь.»",
        action: "Лезвие ножа холодно касается вашей шеи. Похититель проверяет вашу реакцию.",
        options: new Array(
            { text: "Нет, пить я совсем не хочу, спасибо.", sus: 0, und: 5 },
            { text: "Да, прихватите две бутылки колы.", sus: 20, und: -5 },
            { text: "Пожалуйста, уберите это от меня!", sus: 100, und: 5 }
        )
    },
    {
        operator: "«Оплата наличными или картой? Если дверь заперта изнутри — скажите 'картой'.»",
        action: "Похититель смотрит на массивный замок входной двери.",
        options: new Array(
            { text: "Оплата будет картой при получении.", sus: 0, und: 10 },
            { text: "Наличными, у меня тут целая пачка.", sus: 25, und: -5 },
            { text: "Дверь заперта на засов, выбивайте её!", sus: 100, und: 15 }
        )
    },
    {
        operator: "«Дверь заперта, передал группе штурма. В доме есть собаки или сигнализация?»",
        action: "Похититель кладет руку на телефон, собираясь сбросить вызов.",
        options: new Array(
            { text: "Нет, у нас тихо, звонок в дверь не работает, лучше стучите.", sus: 5, und: 10 },
            { text: "Собак нет, можете заходить тихо.", sus: 80, und: 10 },
            { text: "У меня аллергия на шерсть, надеюсь курьер без животных.", sus: 15, und: 5 }
        )
    },
    {
        operator: "«Понял, звонок не использовать. Машины уже в двух кварталах от вас.»",
        action: "Похититель рычит: «Хватит, вешай трубку! Заказ сделан!»",
        options: new Array(
            { text: "Да-да, уже заканчиваю! Просто уточняю детали.", sus: 10, und: 5 },
            { text: "Не кладите трубку, они уже едут!", sus: 100, und: 10 },
            { text: "Продиктуйте номер моего заказа для проверки.", sus: 5, und: 5 }
        )
    },
    {
        operator: "«Оставайтесь на линии, если можете. Как ваше имя, чтобы мы знали, кого спасать?»",
        action: "Похититель тянет палец к красной кнопке сброса на экране.",
        options: new Array(
            { text: "Заказ на имя Алекс. Запишите, пожалуйста.", sus: 0, und: 10 },
            { text: "Меня зовут Алекс, спасите меня!", sus: 100, und: 10 },
            { text: "Имена не важны, просто привезите еду.", sus: 20, und: -5 }
        )
    },
    {
        operator: "«Алекс, держитесь. Полиция подъезжает к дому без сирен. Вы слышите нас?»",
        action: "За окном мелькнул слабый отблеск синего маячка. Похититель замер.",
        options: new Array(
            { text: "Да, я всё отлично слышу. Жду курьера с нетерпением.", sus: 5, und: 10 },
            { text: "Что это там за окном мигает?!", sus: 70, und: 5 },
            { text: "Алло? Вы еще там?", sus: 15, und: 0 }
        )
    },
    {
        operator: "«Спецназ поднимается на третий этаж. Отвлеките его на пару секунд!»",
        action: "Похититель резко оборачивается к окну, потом снова переводит взгляд на вас.",
        options: new Array(
            { text: "Ой, чуть не забыл! Сдачу с пяти тысяч привезите, пожалуйста!", sus: 5, und: 10 },
            { text: "Эй, посмотри, кажется там кто-то идет!", sus: 65, und: 5 },
            { text: "Молча кивнуть и ждать.", sus: 25, und: 0 }
        )
    },
    {
        operator: "«Они у двери квартиры пятнадцать. Штурм через три... два... один...»",
        action: "За входной дверью раздаются тяжелые шаги. Похититель в панике смотрит на телефон!",
        options: new Array(
            { text: "Спасибо за заказ! Всего доброго!", sus: 0, und: 15 },
            { text: "Ложись на пол, это полиция!", sus: 90, und: 15 },
            { text: "Бросить телефон на пол и опрокинуть стул.", sus: 15, und: 10, escape: true }
        )
    }
);

// --- СЕТЕВОЙ ДВИЖОК SUPABASE (ДЛЯ ДВОИХ) ---
let isMultiplayer = false;
let playerRole = 'hostage'; // 'hostage' или 'kidnapper'
let roomCode = null;
let roomChannel = null;
let pingInterval = null;
let nextStepTimeLimit = 20;
let lastHostagePhrase = "Заложник молчит...";

function saveSession() {
    if (isMultiplayer && roomCode) {
        sessionStorage.setItem('thecall_session', JSON.stringify({
            roomCode, playerRole, currentStep, suspicion, understanding, addressGiven
        }));
    }
}

function clearSession() {
    sessionStorage.removeItem('thecall_session');
    clearInterval(pingInterval);
    if (roomChannel && supabaseClient) {
        supabaseClient.removeChannel(roomChannel);
        roomChannel = null;
    }
}

function connectToRoom(code, role, isReconnect = false) {
    if (!supabaseClient) {
        alert("Вставь ключи SUPABASE_URL и SUPABASE_KEY в начало script.js!");
        return;
    }
    isMultiplayer = true;
    roomCode = code;
    playerRole = role;
    saveSession();

    roomChannel = supabaseClient.channel(`room-${code}`, {
        config: { broadcast: { self: false } }
    });

    roomChannel
        .on('broadcast', { event: 'ping' }, () => {
            // Если второй игрок зашел, отвечаем ему и запускаем игру у обоих
            if (document.getElementById('lobby-screen').classList.contains('active')) {
                roomChannel.send({ type: 'broadcast', event: 'start_match', payload: {} });
                beginMatch();
            }
        })
        .on('broadcast', { event: 'start_match' }, () => {
            if (document.getElementById('lobby-screen').classList.contains('active') || document.getElementById('intro-screen').classList.contains('active')) {
                beginMatch();
            }
        })
        .on('broadcast', { event: 'sync_state' }, ({ payload }) => {
            currentStep = payload.currentStep;
            suspicion = payload.suspicion;
            understanding = payload.understanding;
            addressGiven = payload.addressGiven;
            lastHostagePhrase = payload.lastPhrase || lastHostagePhrase;
            saveSession();
            updateUI();
            renderStep();
        })
        .on('broadcast', { event: 'kidnapper_action' }, ({ payload }) => {
            if (payload.type === 'scare') {
                nextStepTimeLimit = 8; // Похититель урезал таймер заложнику
                document.getElementById('kidnapper-action').textContent = "ПОХИТИТЕЛЬ ПРИСТАВИЛ НОЖ! Время на ответ урезано до 8 сек!";
            } else if (payload.type === 'grab_phone') {
                if (suspicion >= 60) {
                    triggerEnding('death');
                } else {
                    // Блеф похитителя провалился
                    understanding += 30;
                    lastHostagePhrase = "Похититель попытался вырвать трубку, но поверил, что вы просто заказываете пиццу!";
                    broadcastState();
                    updateUI();
                    renderStep();
                }
            }
        })
        .subscribe((status) => {
            if (status === 'SUBSCRIBED') {
                if (isReconnect) {
                    beginMatch();
                } else if (role === 'hostage') {
                    showScreen('lobby-screen');
                    document.getElementById('display-room-code').textContent = code;
                    // Фоновый опрос каждые 3 секунды без перезагрузки вкладки
                    pingInterval = setInterval(() => {
                        roomChannel.send({ type: 'broadcast', event: 'ping', payload: {} });
                    }, 3000);
                } else {
                    roomChannel.send({ type: 'broadcast', event: 'ping', payload: {} });
                    beginMatch();
                }
            }
        });
}

function broadcastState() {
    if (!isMultiplayer || !roomChannel) return;
    saveSession();
    roomChannel.send({
        type: 'broadcast',
        event: 'sync_state',
        payload: {
            currentStep, suspicion, understanding, addressGiven,
            lastPhrase: lastHostagePhrase
        }
    });
}

// --- СОСТОЯНИЕ И УПРАВЛЕНИЕ ИГРОЙ ---
let currentStep = 0;
let suspicion = 0;
let understanding = 0;
let addressGiven = false;
let escapeAttempted = false;
let stepTimer = null;
let timeLeft = 20;

const suspicionBar = document.getElementById('suspicion-bar');
const suspicionVal = document.getElementById('suspicion-val');
const understandingBar = document.getElementById('understanding-bar');
const understandingVal = document.getElementById('understanding-val');
const dangerOverlay = document.getElementById('danger-overlay');
const policeLights = document.getElementById('police-lights');
const silhouette = document.getElementById('kidnapper-silhouette');
const stepCounter = document.getElementById('step-counter');
const timerVal = document.getElementById('timer-val');
const timerBox = document.querySelector('.timer-box');
const kidnapperAction = document.getElementById('kidnapper-action');
const operatorText = document.getElementById('operator-text');
const choicesContainer = document.getElementById('choices-container');
const roleBanner = document.getElementById('role-banner');

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// Кнопки главного меню и лобби
document.getElementById('solo-btn').addEventListener('click', () => {
    isMultiplayer = false;
    playerRole = 'hostage';
    resetVars();
    beginMatch();
});

document.getElementById('create-room-btn').addEventListener('click', () => {
    resetVars();
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    connectToRoom(code, 'hostage', false);
});

document.getElementById('join-room-btn').addEventListener('click', () => {
    const code = document.getElementById('room-code-input').value.trim();
    if (code.length !== 4) { alert("Введите 4-значный код комнаты!"); return; }
    resetVars();
    connectToRoom(code, 'kidnapper', false);
});

document.getElementById('cancel-lobby-btn').addEventListener('click', () => {
    clearSession();
    showScreen('intro-screen');
});

document.getElementById('restart-btn').addEventListener('click', () => {
    clearSession();
    policeLights.classList.remove('active');
    showScreen('intro-screen');
});

function resetVars() {
    currentStep = 0; suspicion = 0; understanding = 0;
    addressGiven = false; escapeAttempted = false;
    nextStepTimeLimit = 20; lastHostagePhrase = "Разговор только начался...";
}

function beginMatch() {
    clearInterval(pingInterval);
    policeLights.classList.remove('active');
    showScreen('game-screen');

    if (playerRole === 'kidnapper') {
        roleBanner.textContent = "ВАША РОЛЬ: ПОХИТИТЕЛЬ (СЛЕДИТЕ ЗА ЗАЛОЖНИКОМ)";
        roleBanner.classList.add('kidnapper');
    } else {
        roleBanner.textContent = isMultiplayer ? "ВАША РОЛЬ: ЗАЛОЖНИК (ОБМАНИТЕ ДРУГА)" : "РЕЖИМ: ОДИНОЧНАЯ ИГРА";
        roleBanner.classList.remove('kidnapper');
    }

    sound.startAtmosphere();
    updateUI();
    renderStep();
}

function updateUI() {
    suspicion = Math.max(0, Math.min(100, suspicion));
    understanding = Math.max(0, Math.min(100, understanding));

    suspicionBar.style.width = suspicion + '%';
    suspicionVal.textContent = suspicion + '%';
    understandingBar.style.width = understanding + '%';
    understandingVal.textContent = understanding + '%';

    dangerOverlay.style.opacity = (suspicion / 100) * 0.9;
    sound.updateTension(suspicion);

    const scale = 0.85 + (suspicion / 100) * 0.35;
    silhouette.style.transform = `scale(${scale})`;
    silhouette.style.opacity = 0.12 + (suspicion / 100) * 0.65;

    if (suspicion >= 70) document.getElementById('game-screen').classList.add('shake-screen');
    else document.getElementById('game-screen').classList.remove('shake-screen');
}

function shuffleArray(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = arr.at(i);
        arr.splice(i, 1, arr.at(j));
        arr.splice(j, 1, temp);
    }
    return arr;
}

function startStepTimer() {
    clearInterval(stepTimer);
    timeLeft = nextStepTimeLimit;
    nextStepTimeLimit = 20;
    timerVal.textContent = timeLeft;
    timerBox.classList.remove('urgent');

    stepTimer = setInterval(() => {
        timeLeft--;
        timerVal.textContent = timeLeft;
        if (timeLeft <= 5 && timeLeft > 0) {
            timerBox.classList.add('urgent');
            sound.playTick();
        }
        if (timeLeft <= 0) {
            clearInterval(stepTimer);
            if (playerRole === 'hostage') handleChoice({ text: "(Молчание в трубку)", sus: 25, und: -5 });
        }
    }, 1000);
}

function renderStep() {
    clearInterval(stepTimer);
    if (suspicion >= 100) { triggerEnding('death'); return; }
    if (understanding >= 100) { triggerEnding(addressGiven ? 'saved' : 'wrong_address'); return; }
    if (currentStep >= steps.length) {
        if (escapeAttempted && suspicion < 100) triggerEnding('escape');
        else if (understanding >= 75 && addressGiven) triggerEnding('saved');
        else if (understanding >= 75 && !addressGiven) triggerEnding('wrong_address');
        else triggerEnding('death');
        return;
    }

    const stepData = steps.at(currentStep);
    stepCounter.textContent = currentStep + 1;
    choicesContainer.innerHTML = '';

    if (playerRole === 'hostage') {
        kidnapperAction.textContent = stepData.action;
        operatorText.textContent = stepData.operator;
        sound.speakOperator(currentStep + 1);

        shuffleArray(stepData.options).forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.textContent = option.text;
            btn.addEventListener('click', () => handleChoice(option));
            choicesContainer.appendChild(btn);
        });
    } else {
        // Интерфейс Похитителя (не слышит диспетчера, но видит слова заложника)
        kidnapperAction.textContent = "Вы слушаете, что заложник говорит в трубку:";
        operatorText.textContent = `Последняя фраза заложника: «${lastHostagePhrase}»`;

        const btnScare = document.createElement('button');
        btnScare.className = 'choice-btn';
        btnScare.textContent = "🔪 Припугнуть ножом (Урезать время ответа до 8 сек)";
        btnScare.onclick = () => {
            roomChannel.send({ type: 'broadcast', event: 'kidnapper_action', payload: { type: 'scare' } });
            btnScare.disabled = true;
            btnScare.textContent = "🔪 Вы пригрозили ножом! Ждем ответа заложника...";
        };

        const btnGrab = document.createElement('button');
        btnGrab.className = 'choice-btn';
        btnGrab.style.borderColor = '#d90429';
        btnGrab.textContent = "📵 Вырвать телефон! (Победа, если подозрение >= 60%, иначе штраф)";
        btnGrab.onclick = () => {
            roomChannel.send({ type: 'broadcast', event: 'kidnapper_action', payload: { type: 'grab_phone' } });
            if (suspicion >= 60) triggerEnding('death');
            else {
                understanding += 30;
                lastHostagePhrase = "Вы зря дернулись — он действительно говорил про пиццу!";
                broadcastState();
                updateUI();
                renderStep();
            }
        };

        choicesContainer.appendChild(btnScare);
        choicesContainer.appendChild(btnGrab);
    }

    startStepTimer();
}

function handleChoice(option) {
    clearInterval(stepTimer);
    if (option.addr) addressGiven = true;
    if (option.escape) escapeAttempted = true;
    lastHostagePhrase = option.text;

    suspicion += option.sus;
    understanding += option.und;
    currentStep++;

    if (isMultiplayer) broadcastState();
    updateUI();
    renderStep();
}

function triggerEnding(type) {
    clearInterval(stepTimer);
    clearSession();
    sound.stopAll();
    document.getElementById('game-screen').classList.remove('active', 'shake-screen');
    showScreen('end-screen');

    const endBadge = document.getElementById('end-badge');
    const endTitle = document.getElementById('end-title');
    const endDesc = document.getElementById('end-desc');

    if (type === 'saved') {
        sound.playPoliceSiren();
        policeLights.classList.add('active');
        endBadge.textContent = "КОНЦОВКА 1 ИЗ 4 — ИДЕАЛЬНОЕ СПАСЕНИЕ";
        endTitle.textContent = "СПАСЕН";
        endTitle.style.color = "#0077b6";
        endDesc.textContent = "Спецназ выбил дверь квартиры 15 на улице Лесной, 42. Похититель задержан на месте.";
    } else if (type === 'wrong_address') {
        sound.playPoliceSiren();
        endBadge.textContent = "КОНЦОВКА 2 ИЗ 4 — ПРОМЕЖУТОЧНЫЙ ФИНАЛ";
        endTitle.textContent = "ПОТЕРЯННОЕ ВРЕМЯ";
        endTitle.style.color = "#f4a261";
        endDesc.textContent = "Служба спасения поняла сигнал тревоги, но из-за неверного адреса наряды уехали в другой район.";
    } else if (type === 'escape') {
        sound.playPoliceSiren();
        policeLights.classList.add('active');
        endBadge.textContent = "КОНЦОВКА 3 ИЗ 4 — ПРОМЕЖУТОЧНЫЙ ФИНАЛ";
        endTitle.textContent = "РИСКОВАННЫЙ ПОБЕГ";
        endTitle.style.color = "#2a9d8f";
        endDesc.textContent = "В момент суматохи у двери вы опрокинули стул и вырвались навстречу бойцам спецназа.";
    } else {
        sound.playEvilLaugh();
        dangerOverlay.style.opacity = 0.95;
        endBadge.textContent = "КОНЦОВКА 4 ИЗ 4 — ПРОВАЛ";
        endTitle.textContent = "ПОГИБ";
        endTitle.style.color = "#d90429";
        endDesc.textContent = "Похититель раскусил ваш план и оборвал звонок. Игра окончена.";
    }
}

// Автоматическое возвращение в комнату при случайной перезагрузке (F5)
window.addEventListener('DOMContentLoaded', () => {
const saved = sessionStorage.getItem('thecall_session');
if (saved) {
const data = JSON.parse(saved);
currentStep = data.currentStep || 0;
suspicion = data.suspicion || 0;
understanding = data.understanding || 0;
addressGiven = data.addressGiven || false;
connectToRoom(data.roomCode, data.playerRole, true);
}
});