'use strict';

// Общая громкость звуков: все звуки идут через один регулятор (ползунок в настройках)
let VOLUME = 1;
try { const v0 = parseFloat(localStorage.getItem('sc_volume')); if (v0 >= 0 && v0 <= 1) VOLUME = v0; } catch (e) { }
let MASTER_GAIN = null;
(function () {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    class SpellsAudioContext extends AC {
        constructor(...a) {
            super(...a);
            const real = this.destination, mg = this.createGain();
            mg.gain.value = VOLUME; mg.connect(real);
            Object.defineProperty(this, 'destination', { value: mg });
            MASTER_GAIN = mg;
        }
    }
    window.AudioContext = SpellsAudioContext; window.webkitAudioContext = SpellsAudioContext;
})();
const setVolume = v => { VOLUME = Math.max(0, Math.min(1, v)); if (MASTER_GAIN) MASTER_GAIN.gain.value = VOLUME; try { localStorage.setItem('sc_volume', String(VOLUME)); } catch (e) { } };

/* =====================================================================
   НАСТРОЙКИ — можно смело менять числа
   ===================================================================== */
// ---------- Об авторе и поддержка проекта ----------
// Вставьте сюда ссылку на вашу страницу доната (Ko-fi, Boosty, DonationAlerts, Buy Me a Coffee и т. п.).
// Пока строка пустая, кнопка «Поддержать» скрыта.
const DONATE_URL = 'https://boosty.to/frouzyg';

const CONFIG = {
    // Перезарядка способностей (в ходах владельца)
    cooldown: {
        resurrect: 12, shield: 5, rescue: 9,         // Паладин
        fireball: 8, freeze: 9, copy: 15,            // Маг
        illusion: 7, hypnosis: 8, confusion: 7,      // Экстрасенс
        raise: 9, frankenstein: 1, apocalypse: 12,    // Некромант
        trap: 4, arrow: 4, lure: 7,                  // Охотник
        aim: 3,                                      // пассивка Охотника «Меткий глаз»
        conveyor: 5, portals: 8, relocate: 3,        // Архитектор
        shomen: 9, fukashi: 7, fenyan: 6,            // Самурай
        teleport: 10,                                // пассивка Самурая «Кагэватари»
        phase: 4, soulmates: 7, scream: 8,           // Призрак
        zawarudo: 13, misclick: 15, superposition: 6,  // Повелитель времени
        groundhog: 10,                               // Ход сурка
        timeslow: 5,                                 // пассивка Повелителя времени
        guardian: 9, purify: 9, lie: 9, virus: 8,  // новые способности
        vine: 5, ritual: 4, bumpuku: 3, generator: 7,
        blunder: 8, banana: 8, jaws: 8, tomato: 4,       // Шут
        fog: 5, hatch: 6, hocus: 9, assistant: 7,        // Фокусник
        openbook: 2, prediction: 5, charlatan: 2, unlucky: 4, badomen: 2,   // Гадалка
        assemble: 3, charger: 7, turret: 5, reprogram: 4,  // Инженер (сборка робота: 3 + надбавки за выбранные улучшения)
        charm: 6, pact: 9         // Принцесса
    },
    startCooldown: 3,        // с какой перезарядкой стартуют все способности в начале партии
    charmPct: 33, stockholmPct: 10, charmFull: 99,      // Принцесса: очарование от способности, от шаха, и с какого процента можно перевести фигуру на свою сторону
    scaredPawnTurns: 3,      // сколько ходов своей стороны пешка остаётся напуганной (если не сходит раньше)
    timePassiveCostsTurn: false,   // true: пассивка Повелителя времени тратит ход
    predTurns: 3,            // Гадалка: за сколько своих ходов должна сходить фигура с предсказанием, иначе (если оно настоящее) умрёт
    unluckyTurns: 8,         // Гадалка: сколько ходов ВРАГА живёт «Невезучий ход»
    trapTurns: 2,            // Охотник: сколько своих ходов фигура стоит в капкане
    omenTurns: 8,            // Гадалка: сколько ходов ВРАГА живёт «Плохая примета»
    omenRefreshTurns: 3,     // Гадалка: если враг наступил на ловушку в её первые столько ходов, перезарядка этой способности обновляется
    guardianTurns: 3,        // Ангел-хранитель: сколько ходов держится самоотверженность
    wardTurns: 3,            // Очищение: сколько ходов держится защита от магии
    capTurns: 4,             // Шут: сколько ходов ВРАГА держится шутовской колпак (колпак держится на 1 меньше)
    jawsTurns: 5,            // Шут: сколько своих ходов живут заводные челюсти
    fogTurns: 5,             // Фокусник: сколько ходов владельца держится дым
    harvestCooldown: 5,      // Некромант: после Жатвы (рубка своей пешки с доп. ходом) она недоступна столько своих ходов
    sawingCooldown: 4,       // Фокусник: на сколько своих ходов пассивка «Распиливание» отключается у ВСЕХ фигур после прохода через край доски
    hareTurns: 3,            // Фокусник: на сколько своих ходов фигура становится зайцем
    tomatoTurns: 5,          // Шут: сколько ходов ВРАГА способность остаётся отключённой
    betrayAfter: 10,         // Шут: после какого по счёту хода ВРАГА можно ходить предательской фигурой
    bumpukuTurns: 2,         // Бумпуку: на каком своём ходу взрывается бомба
    hogOnce: true,           // Ход сурка: true — ловушка стоит вечно, но срабатывает один раз и исчезает; false — срабатывает на каждую новую фигуру
    vineTurns: 7,            // Лоза: сколько ходов владельца она стоит
    freezeTurns: 3,   // сколько ходов замороженного игрока фигура стоит на месте
    hypnoTurns: 2,    // сколько ходов экстрасенса фигура ему подчиняется
    burnTurns: 5,     // сколько ходов Мага (считаются только его ходы) горит клетка после огненного шара
    shieldTurns: 3,   // сколько ходов Паладина (считаются только его ходы) держится щит
    arrowRange: 5,    // стрела: насколько далеко от короля можно целиться (5: с начальной позиции последние 2 линии соперника не простреливаются)
    freeHeroes: ['paladin', 'mage', 'necromancer'],   // герои, доступные в рейтинговых партиях без шара
    fireRange: 5,     // огненный шар Мага: то же ограничение дальности от короля
    // пассивка Охотника «Меткий глаз»: квадрат 3×3 вокруг короля + 4 клетки на расстоянии 2 по горизонтали и вертикали (крест)
    sound: true,
    openingSeconds: 90    // особое время на первый ход каждого игрока: пока оно идёт, основные часы стоят; не уложился: проигрыш
};

// Настройки анимаций (кнопки 📢 и 🎬 рядом с подтверждением хода). banner: полоска с названием способности, board: полёты и эффекты на доске
const ANIM = { banner: true, board: true };
try { const sa = JSON.parse(localStorage.getItem('sc_anim') || '{}'); if (sa.banner === false) ANIM.banner = false; if (sa.board === false) ANIM.board = false; } catch (e) { }
const ANIMQ = [];        // очередь анимаций, которую запускает renderBoard после перерисовки доски
const ANIM_HIDE = [];    // клетки, где настоящая фигура временно скрыта, пока по экрану летит её копия
let REPLAY_REC = null;    // пока партия для повтора проматывается в памяти, сюда пишутся звуки, анимации и баннеры каждого хода
const queueAnim = a => { if (REPLAY_REC) { REPLAY_REC.push({ k: 'anim', a }); return; } if (ANIM.board) ANIMQ.push(a); };
const sfxLater = (k, sec) => { if (REPLAY_REC) { REPLAY_REC.push({ k: 'sfx', key: k, delay: sec > 0 ? sec : 0 }); return; } if (sec > 0) setTimeout(() => sfx(k), sec * 1000); else sfx(k); };

/* =====================================================================
   ДАННЫЕ
   ===================================================================== */
const GLYPH = { k: '♚\uFE0E', q: '♛\uFE0E', r: '♜\uFE0E', b: '♝\uFE0E', n: '♞\uFE0E', p: '♟\uFE0E' };
const pImg = (c, t) => `<i class="pi ${c} t-${t}">${GLYPH[t]}</i>`;   // мини-фигура (картинка, а без папки pieces обычный символ)
const SYM = { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' };
GLYPH.j = '🦷'; SYM.j = '🦷';
GLYPH.x = '🤖'; SYM.x = '🤖';      // робот Инженера
GLYPH.u = '🗼'; SYM.u = '🗼';      // робот Инженера
GLYPH.h = '🐇'; SYM.h = '🐇';      // заяц Фокусника (Ассистент)      // заводные челюсти Шута

const ABILITIES = {
    // --- Паладин
    resurrect: {
        icon: '✨', name: 'Воскрешение',
        desc: 'Возвращает вашу фигуру из сброса на свободную клетку первой горизонтали (пешку на любую из первых четырёх).'
    },
    shield: {
        icon: '🛡️', name: 'Око за око',
        desc: 'На ' + CONFIG.shieldTurns + ' хода фигура получает шипы: срубивший её погибает.'
    },
    rescue: {
        icon: '🪂', name: 'Спасение',
        desc: 'Переносит вашу фигуру с вражеской половины на свободную клетку первой горизонтали (пешку на 2–4).'
    },
    // --- Маг
    fireball: {
        icon: '🔥', name: 'Огненный шар',
        desc: 'Метка в радиусе 5 от короля. В начале вашего хода взрыв, затем 3 хода клетка горит: фигуры на ней сгорают. Уничтожает плитки.'
    },
    freeze: {
        icon: '❄️', name: 'Заморозка',
        desc: 'Любая фигура (кроме короля) на ' + CONFIG.freezeTurns + ' хода не ходит, её нельзя срубить, и магия на неё не действует. Исключение: огненный шар.'
    },
    copy: {
        icon: '🪞', name: 'Зеркало',
        desc: 'Повторяет последнюю способность врага.'
    },
    // --- Экстрасенс
    illusion: {
        icon: '🎭', name: 'Иллюзия',
        desc: 'Создаёт двойника фигуры. Они ходят только вместе, двойник никого не рубит. Рассеивается: при шахе оригиналом или двойником, если король встал под шах двойника, при угрозе вражеской пешки оригиналу или двойнику, а также если вражеская фигура пройдёт сквозь двойника или встанет на его клетку (визуально он мешает как настоящая фигура).'
    },
    hypnosis: {
        icon: '🌀', name: 'Гипноз',
        desc: 'Вражеская фигура в радиусе 3×3 от вашей фигуры ходит за вас ' + CONFIG.hypnoTurns + ' ваших хода или пока не срубит фигуру. Короля нельзя.'
    },
    confusion: {
        icon: '💫', name: 'Замешательство',
        desc: 'Вражеская фигура (не король) делает два хода подряд по вашему выбору, без рубки.'
    },
    // --- Некромант
    raise: {
        icon: '🧟', name: 'Кладбище',
        desc: 'Поднимает из мёртвых фигуру из вашего или вражеского сброса в виде зомби и только на первой горизонтали (пешки можно на первых четырёх). Зомби фигуры обязаны рубить, если есть такая возможность.'
    },
    frankenstein: {
        icon: '🧪', name: 'Франкенштейн',
        desc: 'Фигура рубит свою фигуру и получает её ходы.'
    },
    apocalypse: {
        free: true,
        icon: '☠️', name: 'Апокалипсис',
        desc: 'Дополнительный ход любым зомби (даже вражеским: он рубит своих), без обязательной рубки. Потом обычный ход.'
    },
    // --- Призрак
    phase: {
        icon: '👻', name: 'Прозрачность',
        desc: 'Фигура становится прозрачной для ваших фигур: они проходят сквозь неё, но не встают.'
    },
    soulmates: {
        icon: '🔗', name: 'Соулмейты',
        desc: 'Связывает две фигуры: когда одна погибает, все связанные фигуры в радиусе 3×3 от неё гибнут тоже.'
    },
    scream: {
        icon: '😱', name: 'Скример',
        desc: 'Вражеская фигура (не король) ходит только на 1 клетку: конь как слон, пешка вперёд без рубки. Страх спадает после её хода, у пешки через ' + CONFIG.scaredPawnTurns + ' хода. После Скримера нужно обязательно применить другую способность (ходить фигурой нельзя); если способностей нет, ход пропускается.'
    },
    // --- Самурай
    shomen: {
        icon: '⚔️', name: 'Сёмен-ути',
        desc: 'Недоступен до первой смерти. Отмечает вертикаль: в начале вашего хода все фигуры на ней погибают.'
    },
    fukashi: {
        icon: '🥷', name: 'Фукаши',
        desc: 'Невидима для врага, но блокирует ходы (пройти сквозь неё значит срубить). Раскрывается, если рубит, даёт шах или ей грозит пешка. Если ход врага упирается в неё, она раскрывается, а ход не тратится.'
    },
    fenyan: {
        free: true,
        icon: '🗡️', name: 'Фен-Янь',
        desc: 'Все клетки одного цвета острые на ваш ход и ход врага: вставшая на них фигура погибает. Занятые клетки острыми не становятся.'
    },
    // --- Архитектор
    conveyor: {
        icon: '🏭', name: 'Конвейер',
        desc: 'Плитка толкает фигуру на себе (и колонну перед ней) на клетку вперёд в конце каждого хода.'
    },
    portals: {
        icon: '🌀', name: 'Порталы',
        desc: 'Две связанные плитки: ход через портал продолжается из второго, вставшая фигура переносится на второй. Одновременно две пары. Портал можно поставить и на клетку с другой плиткой (кроме стены и огня).'
    },
    relocate: {
        icon: '🧭', name: 'Перемещение',
        desc: 'Переносит любую плитку или портал на свободную клетку.'
    },
    // --- Охотник
    trap: {
        icon: '🪤', name: 'Капкан',
        desc: 'Невидимый капкан: вставшая на него фигура (не король) пропускает следующий ход.'
    },
    arrow: {
        icon: '🏹', name: 'Лук',
        desc: 'Метка в радиусе 5 от короля: в начале вашего хода стрела убивает фигуру на ней.'
    },
    // --- Новые способности
    guardian: {
        free: true,
        icon: '👼', name: 'Ангел-хранитель',
        desc: 'На ' + CONFIG.guardianTurns + ' хода фигура прикрывает союзников в 3×3: если любую из них убивают (рубкой или магией), она меняется с ней местами и гибнет вместо неё.'
    },
    purify: {
        icon: '✴️', name: 'Очищение',
        desc: 'Снимает с любой фигуры все эффекты (баффы и дебаффы) и на ' + CONFIG.wardTurns + ' хода даёт защиту от магии.'
    },
    lie: {
        icon: '🤥', name: 'Ход — это ложь',
        desc: 'Выберите клетку, куда встанет невидимая фигура, и клетку её иллюзии (оба хода обычные). После хода врага правда раскрывается.'
    },
    virus: {
        free: true,
        icon: '☣️', name: 'Вирус',
        desc: 'Заражённая плитка: вставшая на неё фигура (не король) становится зомби.'
    },
    vine: {
        icon: '🌿', name: 'Лоза',
        desc: 'Лоза блокирует путь дальше себя. Исчезает, когда на неё встаёт фигура, или через ' + CONFIG.vineTurns + ' ваших ходов.'
    },
    ritual: {
        free: true,
        icon: '🕯️', name: 'Ритуал',
        desc: 'Призрачная плитка: стоящая на ней фигура (своя или вражеская) прозрачна для ваших фигур. Сквозь вражескую фигуру на ней можно пройти и можно её срубить.'
    },
    bumpuku: {
        free: true,
        icon: '💣', name: 'Бумпуку',
        desc: 'Бомба на союзной фигуре (не короле) взрывается на вашем ' + CONFIG.bumpukuTurns + '-м ходе после применения и убивает всех в 3×3. Срубленная фигура не взрывается. Ход не тратится.'
    },
    generator: {
        icon: '⚡', name: 'Короткое замыкание',
        desc: 'Плитки плюс и минус. Первым ставится плюс (синяя клетка), вторым минус (красная). Все плюсы связаны со всеми минусами: если фигуры стоят и на плюсе, и на минусе, их убивает разряд.'
    },
    groundhog: {
        free: true,
        icon: '⏳', name: 'Ход сурка',
        desc: 'Одноразовая ловушка (королю не страшна): вставшая на неё фигура возвращается, откуда пришла. На пустой клетке скрыта и ход не тратит; на фигуре видна и тратит ход.'
    },
    // --- Повелитель времени
    zawarudo: {
        free: true,
        icon: '🕰️', name: 'ZA WARUDO',
        desc: 'Два хода подряд, но первым ходом нельзя ни шаховать, ни рубить.'
    },
    misclick: {
        free: true,
        icon: '⏪', name: 'Мисклик!',
        desc: 'Отменяет ход противника и ваш предыдущий ход.'
    },
    superposition: {
        icon: '⚛️', name: 'Суперпозиция',
        desc: 'Одноразово: фигура (не король) не мешает, через неё можно пройти и встать на её клетку, а она возвращается на клетку прошлого хода (если там встала ходившая фигура, ту рубят).'
    },
    lure: {
        icon: '🎣', name: 'Приманка',
        desc: 'Приманка на вашей фигуре или просто на клетке без фигуры (видна всем): вражеская фигура (не король) обязана срубить её или встать на её клетку.'
    }
};

// ---- Шут ----
Object.assign(ABILITIES, {
    blunder: {
        icon: '🤡', name: 'Бриллиантовый зевок',
        desc: 'Тайный колпак на вашей фигуре: ' + (CONFIG.capTurns - 1) + ' хода врага она не рубит и не даёт шах. Срубивший её погибает. Перед четвёртым ходом врага колпак слетает.'
    },
    banana: {
        free: true,
        icon: '🍌', name: 'Банановая кожура',
        desc: 'Скрытая кожура на свободной клетке с направлением: вставшая на неё фигура (не король) съезжает на соседнюю клетку в эту сторону, кожура исчезает. Ход не тратится.'
    },
    jaws: {
        icon: '🦷', name: 'Заводные челюсти',
        desc: 'Фигура на первых трёх горизонталях вашей стороны: ходит и рубит на 1 клетку по вертикали и горизонтали, живёт ' + CONFIG.jawsTurns + ' ваших ходов. Её можно срубить.'
    },
    tomato: {
        free: true,
        icon: '🍅', name: 'Красная обструкция',
        desc: 'Отключает способность врага на ' + CONFIG.tomatoTurns + ' ходов (перезарядка идёт). Ход не тратится.'
    }
});

const PASSIVES = {
    brotherhood: {
        icon: '🤝', name: 'Братство',
        desc: 'Две пешки рядом на одной горизонтали нельзя срубить. Три и более подряд: эффекта нет.'
    },
    aura: {
        icon: '🧿', name: 'Магический барьер',
        desc: 'Ваши фигуры в радиусе 3×3 от короля неуязвимы для магии, их можно только срубить.'
    },
    doubleVision: {
        icon: '👀', name: 'Двоится в глазах',
        desc: 'Король, ушедший из-под шаха, оставляет иллюзию на другой клетке, куда мог уйти. Дальше она ходит с королём как обычная, но в партии с матом рассеивается при любой угрозе ей или королю.'
    },
    harvest: {
        icon: '🌾', name: 'Жатва',
        desc: 'Можно рубить свои пешки: это даёт дополнительный ход (при шахе доп. хода нет, зато перезарядка способностей −1).'
    },
    paranormal: {
        icon: '🌫️', name: 'Паранормальщина',
        desc: 'Король прозрачен для ваших фигур и может «вселиться» в цепочку ваших фигур (каждая в 3×3 от предыдущей), появившись рядом с любой из них.'
    },
    multi: {
        icon: '🧰', name: 'Мастер на все руки',
        desc: 'За ход можно применить несколько способностей, но после первой фигурой ходить нельзя. Потом «Завершить ход».'
    },
    teleport: {
        icon: '🌀', name: 'Кагэватари',
        desc: 'Король телепортируется на любое безопасное свободное поле, даже из-под шаха. Второй клик по королю или кнопка. Тратит ход.'
    },
    timeslow: {
        free: true,
        icon: '⌛', name: 'Замедление времени',
        desc: 'Второй клик по королю или кнопка, затем способность врага: её перезарядка +2 сейчас и +1 на всю партию, у остальных перезаряжающихся +1 сейчас. ' + (CONFIG.timePassiveCostsTurn ? 'Тратит ход.' : 'Ход не тратится.') + ''
    },
    aim: {
        free: true,
        icon: '🎯', name: 'Меткий глаз',
        desc: 'Второй клик по королю или кнопка: метка стрелы в радиусе 3 шагов вокруг короля (шаг: на клетку вверх, вниз или вбок). Ход не тратится.'
    }
};

PASSIVES.pretense = {
    icon: '🃏', name: 'Притворство',
    desc: 'В начале партии тайно выберите вражеского слона или коня. После ' + CONFIG.betrayAfter + '-го хода врага можно потратить ход и дважды нажать на неё: она навсегда перейдёт к вам.'
};

const UNL = { orbs: 0, heroes: [], items: [], busy: false };   // магические шары и открытые герои (из Supabase, таблица user_unlocks)

/* ---------- Кастомизация: рамки и фоны карточки героя, аватарки, цвет ника ----------
   orb: true означает, что предмет стоит 1 магический шар. Списки бесплатных и платных id продублированы в SQL для Supabase (файл customization.sql). */
const COS = {
    frames: [
        { id: 'gold', ru: 'Золотая', en: 'Gold' }, { id: 'silver', ru: 'Серебряная', en: 'Silver' },
        { id: 'neon', ru: 'Неон', en: 'Neon' }, { id: 'emerald', ru: 'Изумрудная', en: 'Emerald' },
        { id: 'flame', ru: 'Пламя', en: 'Flame', orb: true }, { id: 'frost', ru: 'Мороз', en: 'Frost', orb: true },
        { id: 'rainbow', ru: 'Радуга', en: 'Rainbow', orb: true }, { id: 'royal', ru: 'Королевская', en: 'Royal', orb: true },
        { id: 'copper', ru: 'Медная', en: 'Copper' }, { id: 'sky', ru: 'Небесная', en: 'Sky' },
        { id: 'rose', ru: 'Розовая', en: 'Rose' }, { id: 'lime', ru: 'Лаймовая', en: 'Lime' },
        { id: 'bronze', ru: 'Бронзовая', en: 'Bronze' }, { id: 'violet', ru: 'Фиолетовая', en: 'Violet' },
        { id: 'toxic', ru: 'Токсичная', en: 'Toxic', orb: true }, { id: 'shadow', ru: 'Тень', en: 'Shadow', orb: true },
        { id: 'sakura', ru: 'Сакура', en: 'Sakura', orb: true }, { id: 'storm', ru: 'Гроза', en: 'Storm', orb: true },
        { id: 'sunrise', ru: 'Рассвет', en: 'Sunrise', orb: true }, { id: 'plasma', ru: 'Плазма', en: 'Plasma', orb: true },
        { id: 'vines', ru: 'Лозы', en: 'Vines' }, { id: 'roots', ru: 'Корни', en: 'Roots' },
        { id: 'filigree', ru: 'Золотая вязь', en: 'Gold filigree', orb: true }, { id: 'thorns', ru: 'Шипы', en: 'Thorns', orb: true },
        { id: 'crystals', ru: 'Кристаллы', en: 'Crystals', orb: true }
    ],
    backs: [
        { id: 'dusk', ru: 'Закат', en: 'Sunset' }, { id: 'forest', ru: 'Лес', en: 'Forest' },
        { id: 'ocean', ru: 'Океан', en: 'Ocean' }, { id: 'graphite', ru: 'Графит', en: 'Graphite' },
        { id: 'stars', ru: 'Звёздное небо', en: 'Starry sky', orb: true }, { id: 'lava', ru: 'Лава', en: 'Lava', orb: true },
        { id: 'aurora', ru: 'Северное сияние', en: 'Aurora', orb: true },
        { id: 'sand', ru: 'Пустыня', en: 'Desert' }, { id: 'midnight', ru: 'Полночь', en: 'Midnight' },
        { id: 'wine', ru: 'Бордо', en: 'Burgundy' }, { id: 'mint', ru: 'Мята', en: 'Mint' },
        { id: 'steel', ru: 'Сталь', en: 'Steel' }, { id: 'plum', ru: 'Слива', en: 'Plum' },
        { id: 'nebula', ru: 'Туманность', en: 'Nebula', orb: true }, { id: 'glacier', ru: 'Ледник', en: 'Glacier', orb: true },
        { id: 'matrix', ru: 'Матрица', en: 'Matrix', orb: true }, { id: 'candy', ru: 'Леденец', en: 'Candy', orb: true },
        { id: 'ember', ru: 'Угли', en: 'Embers', orb: true },
        { id: 'portal', ru: 'Портал', en: 'Portal', orb: true }, { id: 'portalfire', ru: 'Огненный портал', en: 'Fire portal', orb: true },
        { id: 'portaltwin', ru: 'Два портала', en: 'Twin portals', orb: true }
    ],
    ncfx: [
        { id: 'rainbow', ru: 'Радужный', en: 'Rainbow', orb: true }, { id: 'fire', ru: 'Огненный', en: 'Fire', orb: true },
        { id: 'gold', ru: 'Золотой', en: 'Golden', orb: true },
        { id: 'ocean', ru: 'Морской', en: 'Ocean', orb: true }, { id: 'neon', ru: 'Неоновый', en: 'Neon', orb: true },
        { id: 'sunset', ru: 'Закатный', en: 'Sunset', orb: true }, { id: 'acid', ru: 'Кислотный', en: 'Acid', orb: true },
        { id: 'ice', ru: 'Ледяной', en: 'Icy', orb: true }, { id: 'candy', ru: 'Леденцовый', en: 'Candy', orb: true },
        { id: 'silver', ru: 'Серебряный', en: 'Silver', orb: true }, { id: 'cosmic', ru: 'Космический', en: 'Cosmic', orb: true },
        { id: 'emerald', ru: 'Изумрудный', en: 'Emerald', orb: true }
    ],
    colors: ['#ff6ec7', '#f0c75e', '#ff7a59', '#ff4d6d', '#b04dff', '#6aa9ff', '#4dd0e1', '#3ddc97', '#a3e635', '#ffffff', '#cfd6e0', '#f4a261'],
    avas: [
        { id: 'dino', e: '🦖', ru: 'Динозавр', en: 'Dino' }, { id: 'shark', e: '🦈', ru: 'Акула', en: 'Shark' },
        { id: 'turtle', e: '🐢', ru: 'Черепаха', en: 'Turtle' }, { id: 'scorpion', e: '🦂', ru: 'Скорпион', en: 'Scorpion' },
        { id: 'bee', e: '🐝', ru: 'Пчела', en: 'Bee' }, { id: 'mushroom', e: '🍄', ru: 'Гриб', en: 'Mushroom' },
        { id: 'cactus', e: '🌵', ru: 'Кактус', en: 'Cactus' }, { id: 'volcano', e: '🌋', ru: 'Вулкан', en: 'Volcano' },
        { id: 'ice', e: '🧊', ru: 'Лёд', en: 'Ice' }, { id: 'freeze', e: '🥶', ru: 'Мороз', en: 'Freeze' },
        { id: 'cowboy', e: '🤠', ru: 'Ковбой', en: 'Cowboy' }, { id: 'party', e: '🥳', ru: 'Праздник', en: 'Party' },
        { id: 'brain', e: '🧠', ru: 'Мозг', en: 'Brain' }, { id: 'alien', e: '👾', ru: 'Пришелец', en: 'Invader' },
        { id: 'pumpkin', e: '🎃', ru: 'Тыква', en: 'Pumpkin' }, { id: 'cat', e: '🐱', ru: 'Кот', en: 'Cat' },
        { id: 'dog', e: '🐶', ru: 'Пёс', en: 'Dog' }, { id: 'rabbit', e: '🐰', ru: 'Кролик', en: 'Rabbit' },
        { id: 'raccoon', e: '🦝', ru: 'Енот', en: 'Raccoon' }, { id: 'hedgehog', e: '🦔', ru: 'Ёж', en: 'Hedgehog' },
        { id: 'galaxy', e: '🌌', ru: 'Галактика', en: 'Galaxy', orb: true }, { id: 'comet', e: '☄️', ru: 'Комета', en: 'Comet', orb: true },
        { id: 'saturn', e: '🪐', ru: 'Сатурн', en: 'Saturn', orb: true }, { id: 'butterfly', e: '🦋', ru: 'Дух-мотылёк', en: 'Spirit moth', orb: true },
        { id: 'vortex', e: '🌀', ru: 'Вихрь', en: 'Vortex', orb: true }, { id: 'spark', e: '💫', ru: 'Искра', en: 'Spark', orb: true },
        { id: 'eye', e: '👁️', ru: 'Всевидящий', en: 'All-seeing', orb: true }, { id: 'crystal', e: '💠', ru: 'Кристалл', en: 'Crystal', orb: true }
    ]
};
const AVA_BY = {}; COS.avas.forEach(a => { AVA_BY[a.id] = a; });
const cosNm = o => (LANG === 'en' ? o.en : o.ru);
const cosKey = (kind, id) => kind + ':' + id;
const cosOwned = (kind, it) => !it.orb || UNL.items.includes(cosKey(kind, it.id));
// Всё, что пришло от соперника, чистим: берём только известные id и цвет вида #rrggbb
function cosClean(c) {
    c = c && typeof c === 'object' ? c : {};
    const ok = (arr, id) => (typeof id === 'string' && arr.some(x => x.id === id)) ? id : '';
    let nc = '';
    if (typeof c.nc === 'string') nc = /^#[0-9a-f]{6}$/i.test(c.nc) ? c.nc.toLowerCase() : ok(COS.ncfx, c.nc);
    return { frame: ok(COS.frames, c.frame), bg: ok(COS.backs, c.bg), nc };
}
// Слишком тёмный цвет ника осветляем, чтобы он читался на тёмной карточке
function ncSafe(hex) {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (lum >= 0.5) return hex;
    const t = Math.min(1, (0.5 - lum) / (1 - lum));
    const m = v => Math.round(v + (255 - v) * t).toString(16).padStart(2, '0');
    return '#' + m(r) + m(g) + m(b);
}
const nickCls = nc => (nc && !nc.startsWith('#') ? ' nc-' + nc : '');
const nickStyle = nc => (nc && nc.startsWith('#') ? ` style="color:${ncSafe(nc)}"` : '');
function applyNickEl(el, cos) {
    const nc = cosClean(cos).nc;
    el.className = el.className.replace(/\bnc-\S+/g, '').trim();
    el.style.color = '';
    if (!nc) return;
    if (nc.startsWith('#')) el.style.color = ncSafe(nc); else el.classList.add('nc-' + nc);
}

const HEROES = {
    paladin: { icon: '⚜️', name: 'Паладин', tag: 'Защита и святость', passive: 'brotherhood', abilities: ['resurrect', 'shield', 'rescue', 'guardian'] },
    mage: { icon: '🔮', name: 'Маг', tag: 'Классика', passive: 'aura', abilities: ['fireball', 'freeze', 'copy', 'purify'] },
    hypnotist: { icon: '🌀', name: 'Экстрасенс', tag: 'Обман и контроль', passive: 'doubleVision', abilities: ['illusion', 'hypnosis', 'confusion', 'lie'] },
    necromancer: { icon: '💀', name: 'Некромант', tag: 'Смерть и сшивка', passive: 'harvest', abilities: ['raise', 'frankenstein', 'apocalypse', 'virus'] },
    hunter: { icon: '🏹', name: 'Охотник', tag: 'Ловушки и добыча', passive: 'aim', abilities: ['trap', 'arrow', 'lure', 'vine'] },
    phantom: { icon: '👻', name: 'Призрак', tag: 'Проклятия и скорость', passive: 'paranormal', abilities: ['phase', 'soulmates', 'scream', 'ritual'] },
    samurai: { icon: '🗡️', name: 'Самурай', tag: 'Всё ради победы', passive: 'teleport', abilities: ['shomen', 'fukashi', 'fenyan', 'bumpuku'] },
    architect: { icon: '🏗️', name: 'Архитектор', tag: 'Перестройка по своим правилам', passive: 'multi', abilities: ['conveyor', 'portals', 'relocate', 'generator'] },
    timelord: { icon: '⏳', name: 'Повелитель времени', tag: 'Похититель темпа', passive: 'timeslow', abilities: ['zawarudo', 'misclick', 'superposition', 'groundhog'] }
};
// Служебный «герой» для обычных шахмат (режим «Без героев» в редакторе доски). Не перечисляется, поэтому в выборе героев его нет
Object.defineProperty(PASSIVES, 'none', { value: { icon: '', name: '', desc: '' }, enumerable: false });
Object.defineProperty(HEROES, 'none', { value: { icon: '♟', name: 'Без героя', tag: 'Обычные шахматы', passive: 'none', abilities: [], plain: true }, enumerable: false });

HEROES.jester = { icon: '🤡', name: 'Шут', tag: 'Трюки и сюрпризы', passive: 'pretense', abilities: ['blunder', 'banana', 'jaws', 'tomato'] };

// Фокусник
PASSIVES.sawing = {
    icon: '🪚', name: 'Распиливание доски',
    desc: 'Для ваших фигур левый и правый край доски соединены: слон, ладья и ферзь проходят сквозь край, пешки рубят через него, конь перепрыгивает на другую сторону. Верх и низ не соединены. На короля особая сила не действует. Когда любая ваша фигура прошла через край, пассивка отключается у всех ваших фигур на ' + CONFIG.sawingCooldown + ' ' + plural(CONFIG.sawingCooldown) + '.'
};
Object.assign(ABILITIES, {
    fog: {
        free: true,
        icon: '🌫️', name: 'Сценический туман',
        desc: 'Дым накрывает квадрат 3×3 вокруг выбранной клетки (в любом месте доски) на ' + CONFIG.fogTurns + ' ваших ' + plural(CONFIG.fogTurns) + '. Фигуры (не короли) в дыму невидимы для противника, а где именно в тумане фигура встала, в журнале не видно. Ход не тратится.'
    },
    hatch: {
        icon: '🪵', name: 'Потайной люк',
        desc: 'Создаёт плитку-люк на свободной клетке: в первый раз сразу два люка, дальше по одному. Фигура (не король), вставшая на неё, проваливается и вылезает из другой свободной плитки на выбор того, кто ходит. Если других плиток нет или все заняты, ничего не происходит. Король игрока после падения не должен остаться под шахом: если вылезти можно безопасно, только туда и можно, а если нельзя, ход на люк недоступен.'
    },
    hocus: {
        icon: '🪄', name: 'Фокус-Покус',
        desc: 'Меняет местами две любые фигуры (кроме королей) в квадрате 5×5 вокруг первой. Ваш король не должен остаться под шахом. Союзную пешку нельзя поставить на последнюю горизонталь, где она превращается, поэтому с фигурами на ней она не меняется. Фигуры под защитой от магии (Очищение, Магический барьер) не меняются.'
    },
    assistant: {
        icon: '🐇', name: 'Ассистент',
        desc: 'Превращает любую фигуру (кроме короля) в зайца на ' + CONFIG.hareTurns + ' ' + plural(CONFIG.hareTurns) + ' её владельца: своя фигура на ваши ходы, вражеская на ходы врага. Заяц не рубит и ходит как ферзь, потом фигура возвращается.'
    }
});
HEROES.magician = { icon: '🎩', name: 'Фокусник', tag: 'Фокусы и пропажи', passive: 'sawing', abilities: ['fog', 'hatch', 'hocus', 'assistant'] };

// Инженер: собирает фигуру-робота по своим правилам и заряжает его на плитке
PASSIVES.eureka = {
    icon: '💡', name: 'Эврика',
    desc: 'Можно аннулировать перезарядку любой своей способности: нажмите на способность, которая перезаряжается, и подтвердите выбор галочкой. Сама Эврика после использования перезаряжается 30 ходов.'
};
Object.assign(ABILITIES, {
    assemble: {
        icon: '🤖', name: 'Сборка робота',
        desc: 'Открывается планшет: вы собираете фигуру-робота (сапог: ходит и рубит по выбранным направлениям, не перепрыгивая фигуры, можно усилить дальность; крыло: прыгает по выбранным клеткам 5×5). Робот появится на свободной клетке ваших первых двух горизонталей. Перезарядка 3 и ещё плюс за каждое улучшение.'
    },
    charger: {
        icon: '🔋', name: 'Зарядка',
        desc: 'Создаёт на свободной клетке плитку-зарядку. Фигура, которая встала на плитку, получает разряд: обычная фигура (кроме короля) оглушается и пропускает свой следующий ход, как в капкане. Робот получает 1 заряд: в следующий раз он сходит бесплатно, не тратя основной ход (шаховать этим ходом нельзя), и после этого вы делаете обычный ход. Можно походить и другой фигурой: заряд останется. Турель постоянно распространяет заряд рядом с собой.'
    },
    turret: {
        icon: '🗼', name: 'Сборка турели',
        desc: 'Открывается планшет: вы собираете неподвижную турель. Мгновенная стрельба: выбираете клетки радиуса 3×3, враг, который вошёл в них после появления турели, уничтожается сразу (тех, кто уже стоял в радиусе при появлении, турель не трогает). Дальняя артиллерия: выбираете клетки радиуса 5×5, если в одной из них появится новый враг, через ход туда прилетит выстрел. Турель появляется на свободной клетке ваших первых трёх горизонталей. Перезарядка 5 и ещё плюс за каждую клетку радиуса.'
    },
    reprogram: {
        icon: '🛠', name: 'Перепрограммирование',
        desc: 'Тратит ход. Робот перестраивается заново на планшете (как при сборке, прежний выбор остаётся, его можно убрать и добавить новое), у турели радиус выбирается заново. Перезарядка 4, плюс за каждую НОВУЮ клетку или направление: у робота как при сборке, у турели по 2 (у дальней артиллерии по 1). Каждая УБРАННАЯ убавляет перезарядку на столько же, но ниже базовых 4 она не опускается.'
    }
});
HEROES.engineer = { icon: '🤖', name: 'Инженер', tag: 'Робототехника', passive: 'eureka', abilities: ['assemble', 'charger', 'turret', 'reprogram'] };

// Гадалка: видит выбор врага, ставит настоящие и фальшивые предсказания
PASSIVES.openbook = {
    icon: '📖', name: 'Как открытая книга',
    desc: 'Вы видите, когда враг нажимает на свои фигуры: подсвечиваются её ходы, и видно, какой способностью он целится (куда именно, не видно, пока он не применит). Раз в ' + CONFIG.cooldown.openbook + ' хода можно тайно от врага выбрать вражескую фигуру, которой, по-вашему, враг походит следующим ходом. Если угадали, у всех ваших способностей перезарядка −1. Выбор не тратит ход.'
};
Object.assign(ABILITIES, {
    prediction: {
        free: true,
        icon: '🔮', name: 'Предсказание',
        desc: 'Вражеская фигура (не король) получает предсказание: если ею не походят в течение ваших ' + CONFIG.predTurns + ' следующих ходов, она погибнет на ходе врага. Враг видит предсказание, но не знает, настоящее ли оно. Перезарядка скрыта. Ход не тратится.'
    },
    charlatan: {
        free: true,
        icon: '🎴', name: 'Шарлатанство',
        desc: 'Фальшивое предсказание: выглядит так же, как настоящее, но в конце срока ничего не происходит. Перезарядка скрыта. Ход не тратится.'
    },
    unlucky: {
        free: true,
        icon: '🍀', name: 'Невезучий ход',
        desc: 'Невидимая для врага ловушка на ' + CONFIG.unluckyTurns + ' хода врага: фигура, которая встанет на неё, получит настоящее предсказание. Перезарядка скрыта. Ход не тратится.'
    },
    badomen: {
        free: true,
        icon: '🐈‍⬛', name: 'Плохая примета',
        desc: 'То же, что Невезучий ход, но предсказание фальшивое, а ловушка стоит ' + CONFIG.omenTurns + ' хода врага. Перезарядка скрыта. Ход не тратится.'
    }
});
HEROES.fortune = { icon: '👁️', name: 'Гадалка', tag: 'Предсказания и гадания', passive: 'openbook', abilities: ['prediction', 'charlatan', 'unlucky', 'badomen'] };
// Принцесса: закрытый герой (пока в разработке). В выборе героев и в коллекции видна, но выбрать её нельзя нигде
PASSIVES.stockholm = { icon: '💞', name: 'Стокгольмский синдром', desc: 'Вражеская фигура, давшая шах вашему королю, получает +' + CONFIG.stockholmPct + '% очарования. Когда у фигуры врага ' + CONFIG.charmFull + '–100% очарования, можно потратить ход и перевести её на свою сторону: нажмите на неё дважды (под шахом нельзя).' };
ABILITIES.charm = { icon: '💘', name: 'Очарование', free: true, desc: 'Очаровывает вражескую фигуру (не короля) на ' + CONFIG.charmPct + '%. Ход не тратится.' };
ABILITIES.pact = { icon: '🕊️', name: 'Мирный пакт', free: true, desc: 'Перемирие на 1–3 хода на ваш выбор: пока оно идёт, никто не может рубить фигуры и ставить шах. Длится ваш ход и ход врага, после хода врага кончается. Ход не тратится, под шахом нельзя.' };
HEROES.princess = { icon: '👸', name: 'Принцесса', tag: 'Очарование и перемирие', passive: 'stockholm', abilities: ['charm', 'pact'], closed: true };      // closed: пока закрыта, чтобы открыть, уберите closed: true
// В зеркале Мага настоящая и фальшивая версии выглядят одинаково: название со знаком вопроса и описание настоящей
// чёрный кот есть не на всех устройствах: если не нарисуется одним значком, берём зеркало
(function () {
    try {
        const cx = document.createElement('canvas').getContext('2d');
        cx.font = '32px sans-serif';
        const cat = cx.measureText('🐈‍⬛').width, one = cx.measureText('🐈').width;
        if (!(cat > 0 && cat < one * 1.6)) ABILITIES.badomen.icon = '🪞';
    } catch (e) { ABILITIES.badomen.icon = '🪞'; }
})();
const FORTUNE_KEYS = ['prediction', 'charlatan', 'unlucky', 'badomen'];
const mirrorShown = k => ({ charlatan: 'prediction', badomen: 'unlucky' }[k] || k);
const mirrorName = k => (FORTUNE_KEYS.includes(k) ? ABILITIES[mirrorShown(k)].name + '?' : ABILITIES[k].name);

// Способности, у которых выбор идёт в два шага: сначала фигура, потом клетка
const ACTIVE_PASSIVES = ['aim', 'teleport', 'timeslow', 'openbook'];
const NO_TARGET = ['zawarudo', 'misclick', 'pact'];   // способности без выбора цели: срабатывают сразу по кнопке   // пассивки, у которых есть кнопка и перезарядка
const STAGED = ['hocus', 'lie', 'generator', 'illusion', 'frankenstein', 'rescue', 'confusion', 'apocalypse', 'conveyor', 'portals', 'relocate', 'soulmates', 'banana'];

const other = c => (c === 'w' ? 'b' : 'w');
let N = 8;      // размер доски (8 по умолчанию; своя доска из редактора может быть больше)
const FILES = 'abcdefghijklmnopqrstuvwxyz';
const inb = (r, c) => r >= 0 && r < N && c >= 0 && c < N;
const sqName = (r, c) => FILES[c] + (N - r);
const colorName = c => (c === 'w' ? 'Белые' : 'Чёрные');
const cloneBoard = b => b.map(row => row.map(p => (p ? { ...p } : null)));
const mk = (t, c) => ({ t, c, moved: false, shield: false, frozen: 0 });
const uidOf = p => (p.uid || (p.uid = G.nextUid++));
const cdOf = (col, k) => CONFIG.cooldown[k] + ((G.cdBonus && G.cdBonus[col] && G.cdBonus[col][k]) || 0) + (k === 'assemble' && G.engCost ? (G.engCost[col] | 0) : 0) + (k === 'turret' && G.engCost ? (G.engCost[col + 't'] | 0) : 0) + (k === 'reprogram' && G.engCost ? (G.engCost[col + 'r'] | 0) : 0);      // Сборка робота: перезарядка 3 + цена выбранных улучшений
let HIST = [];
// Общий генератор случайных чисел (одинаковый у обоих игроков онлайн): влияет только на порядок строк в журнале
let _seed = 1;
let CUSTOM = null;      // своя доска из редактора для следующей партии (null: обычная или Фишер)
const rnd = () => { _seed = (_seed + 0x6D2B79F5) | 0; let t = Math.imul(_seed ^ (_seed >>> 15), 1 | _seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };   // снимки состояния в начале каждого хода (для способности «Мисклик!»)
const $ = s => document.querySelector(s);

// Все способы ходить у фигуры: основной + «пришитые» (Франкенштейн)
const moveTypes = p => [p.t, ...(p.x || [])];
const pieceSym = p => SYM[p.t] + (p.x && p.x.length ? '+' + p.x.map(t => SYM[t]).join('+') : '');
const descKey = d => d.t + (d.x || []).join('');
const sameMove = (a, b) => a.fr === b.fr && a.fc === b.fc && a.tr === b.tr && a.tc === b.tc;

/* =====================================================================
   ОНЛАЙН: обе стороны получают одни и те же действия и считают игру одинаково.
   Скрытое (капканы, невидимые фигуры, ловушки сурка) просто не рисуется у соперника.
   ===================================================================== */
const NET = { againMe: false, againOpp: false, on: false, me: null, host: false, conn: null, peer: null, lost: false, ready: false, oppReady: false, oppHero: null, muted: false };
let pickOverride = null, lastPick = null;    // выбор «рокировка или вселение» передаётся сопернику
const netSend = m => { if (NET.on && NET.conn && NET.conn.open) NET.conn.send(m); };
const isActor = () => !NET.on || (!!G && G.turn === NET.me);
// Чьими глазами игрок смотрит на доску: онлайн это он сам, в игре с ботом это человек (бот не видит секреты глазами человека и наоборот), на одном экране null
const viewerSide = () => (NET.on ? NET.me : (BOT.on ? other(BOT.side) : null));
const seesSecret = owner => { const v = viewerSide(); return v ? owner === v : true; };   // можно ли этому игроку сейчас ходить

let showGhosts = true;   // подсвечивать иллюзии (для честной игры за одним экраном можно выключить)
let showTraps = true;
let showInvis = true;    // показывать невидимые фигуры Самурая    // показывать капканы Охотника (так же)

function plural(n) {
    const a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return 'ход';
    if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return 'хода';
    return 'ходов';
}
const abilityDesc = k => ABILITIES[k].desc;
// Описание с перезарядкой для партии (в карточках героев перезарядка и так показана значком).
// У способностей со скрытой перезарядкой (Гадалка, «Ход — это ложь») чужую перезарядку не показываем
const passiveDescCd = (pk, col) => {
    const ps = PASSIVES[pk], n = CONFIG.cooldown[pk];
    if (n === undefined) return ps.desc;
    const cd = col ? cdOf(col, pk) : n;
    return ps.desc + ' ' + L('Перезарядка: ' + cd + ' ' + plural(cd) + '.', 'Cooldown: ' + cd + ' ' + (cd === 1 ? 'turn' : 'turns') + '.');
};
const abilityDescCd = (k, col) => {
    const base = abilityDesc(k);
    const n = CONFIG.cooldown[k];
    if (n === undefined || !G) return base;
    const secretKey = k === 'lie' || FORTUNE_KEYS.includes(k);
    const v = viewerSide();
    if (secretKey && col && v && col !== v) return base;
    const cd = col ? cdOf(col, k) : n;
    return base + ' ' + L('Перезарядка: ' + cd + ' ' + plural(cd) + '.', 'Cooldown: ' + cd + ' ' + (cd === 1 ? 'turn' : 'turns') + '.');
};
const cdBadgeHTML = n => (n > 0 ? `<span class="cd-badge">⏳${n}</span>` : '');

/* =====================================================================
   ЗВУК (простые тона, без файлов)
   ===================================================================== */
let actx = null;
function tone(f, d, type = 'sine', v = 0.06, delay = 0) {
    if (!CONFIG.sound) return;
    try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        const o = actx.createOscillator(), g = actx.createGain();
        const t = actx.currentTime + delay;
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(v, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g); g.connect(actx.destination);
        o.start(t); o.stop(t + d);
    } catch (e) { /* звук не критичен */ }
}
// Тон со скольжением частоты (для писклявого смеха)
function slideTone(f0, f1, d, type = 'sawtooth', v = 0.04, delay = 0) {
    if (!CONFIG.sound) return;
    try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        const o = actx.createOscillator(), g = actx.createGain(), lp = actx.createBiquadFilter(), t = actx.currentTime + delay;
        o.type = type;
        o.frequency.setValueAtTime(f0, t);
        o.frequency.exponentialRampToValueAtTime(f1, t + d);
        lp.type = 'lowpass'; lp.frequency.value = 3200;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(v, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(lp); lp.connect(g); g.connect(actx.destination);
        o.start(t); o.stop(t + d + 0.02);
    } catch (e) { /* звук не критичен */ }
}
// Всплеск шума (удар, плюх): полосовой фильтр, при желании с плавным сдвигом частоты
function noiseBurst(dur, f0, q, v, delay = 0, f1 = null) {
    if (!CONFIG.sound) return;
    try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        const t = actx.currentTime + delay;
        const nb = actx.createBuffer(1, Math.ceil(actx.sampleRate * (dur + 0.05)), actx.sampleRate), nd = nb.getChannelData(0);
        for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
        const ns = actx.createBufferSource(); ns.buffer = nb;
        const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = q;
        bp.frequency.setValueAtTime(f0, t);
        if (f1) bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
        const g = actx.createGain();
        g.gain.setValueAtTime(v, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        ns.connect(bp); bp.connect(g); g.connect(actx.destination);
        ns.start(t); ns.stop(t + dur + 0.02);
    } catch (e) { /* звук не критичен */ }
}
// Мягкий голос хора: две слегка расстроенные «треугольные» волны, лёгкое дрожание; env: [доля времени, уровень], громкость «дышит»
function choirVoice(bus, f, at, dur, v, env) {
    const t = actx.currentTime + at;
    [-4, 4].forEach(det => {
        const o = actx.createOscillator(), g = actx.createGain(), lp = actx.createBiquadFilter(), lfo = actx.createOscillator(), lg = actx.createGain();
        o.type = 'triangle'; o.frequency.value = f; o.detune.value = det;
        lfo.frequency.value = 5.2; lg.gain.value = f * 0.004;
        lfo.connect(lg); lg.connect(o.frequency);
        lp.type = 'lowpass'; lp.frequency.value = 2000;      // «о» мягче и темнее, чем «а»
        g.gain.setValueAtTime(0.0001, t);
        env.forEach(([fr, lv]) => g.gain.linearRampToValueAtTime(v * lv, t + dur * fr));
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(lp); lp.connect(g); g.connect(bus);
        o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
    });
}
const SFX = {
    // воскрешение: один ангельский хор «ХоооООооОООо»: аккорд, громкость мягко накатывает волнами, с эхом
    choir: () => {
        if (!CONFIG.sound) return;
        try {
            actx = actx || new (window.AudioContext || window.webkitAudioContext)();
            const bus = actx.createGain(); bus.gain.value = 1;
            const dly = actx.createDelay(1), fb = actx.createGain(), wet = actx.createGain();
            dly.delayTime.value = 0.18; fb.gain.value = 0.35; wet.gain.value = 0.4;
            bus.connect(actx.destination); bus.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(wet); wet.connect(actx.destination);
            const env = [[0.14, 0.4], [0.3, 0.22], [0.5, 0.95], [0.64, 0.5], [0.8, 1], [0.9, 0.7]];
            noiseBurst(0.2, 1500, 0.7, 0.012, 0);      // лёгкий выдох «х» в начале
            [262, 523, 659, 784, 1047].forEach(f => choirVoice(bus, f, 0.04, 1.5, f < 300 ? 0.016 : 0.012, env));
        } catch (e) { /* звук не критичен */ }
    },
    // Фукаши: короткая флейта «ту-ду-дуууу»
    flute: () => {
        if (!CONFIG.sound) return;
        try {
            actx = actx || new (window.AudioContext || window.webkitAudioContext)();
            const note = (f, at, dur, v, vib) => {
                const t = actx.currentTime + at;
                const o = actx.createOscillator(), o2 = actx.createOscillator(), g = actx.createGain(), g2 = actx.createGain();
                o.type = 'sine'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 2; g2.gain.value = 0.1;
                if (vib) {
                    o.frequency.setValueAtTime(f, t + 0.2);
                    o.frequency.linearRampToValueAtTime(f * 0.99, t + dur);
                    const lfo = actx.createOscillator(), lg = actx.createGain();
                    lfo.frequency.value = 5.5; lg.gain.setValueAtTime(0.1, t); lg.gain.linearRampToValueAtTime(f * 0.008, t + dur * 0.6);
                    lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); lfo.stop(t + dur + 0.05);
                }
                g.gain.setValueAtTime(0.0001, t);
                g.gain.linearRampToValueAtTime(v, t + 0.04);
                g.gain.setValueAtTime(v, t + dur * 0.55);
                g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
                o.connect(g); o2.connect(g2); g2.connect(g); g.connect(actx.destination);
                o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
                noiseBurst(0.07, f * 2, 1.2, v * 0.35, at);      // дыхание в начале ноты
            };
            note(659, 0, 0.15, 0.07);      // ноты идут вверх, переходы быстрые
            note(784, 0.12, 0.15, 0.07);
            note(988, 0.24, 1.0, 0.075, true);
        } catch (e) { /* звук не критичен */ }
    },
    // Скример: протяжное, резкое «ааааа» с дрожью голоса
    scream: () => {
        if (!CONFIG.sound) return;
        try {
            actx = actx || new (window.AudioContext || window.webkitAudioContext)();
            const t = actx.currentTime + 0.02, dur = 1.05;
            const out = actx.createGain(); out.gain.value = 0.3;
            out.connect(actx.destination);
            const o = actx.createOscillator(); o.type = 'sawtooth';
            o.frequency.setValueAtTime(480, t);
            o.frequency.exponentialRampToValueAtTime(760, t + 0.18);
            o.frequency.linearRampToValueAtTime(690, t + 0.75);
            o.frequency.exponentialRampToValueAtTime(430, t + dur);
            const lfo = actx.createOscillator(), lg = actx.createGain();      // дрожание голоса
            lfo.frequency.value = 7; lg.gain.value = 22;
            lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); lfo.stop(t + dur + 0.1);
            const am = actx.createOscillator(), ag = actx.createGain(), amg = actx.createGain();      // лёгкая хрипота
            am.frequency.value = 38; ag.gain.value = 0.18; amg.gain.value = 0.82;
            am.connect(ag); const voice = actx.createGain(); voice.gain.value = 0; ag.connect(voice.gain); am.start(t); am.stop(t + dur + 0.1);
            voice.gain.value = 0.82;
            const g = actx.createGain();
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(0.5, t + 0.06);
            g.gain.setValueAtTime(0.5, t + dur * 0.7);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            [[800, 4], [1250, 5], [2700, 6]].forEach(([fq, q], i) => {      // форманты звука «а»
                const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fq; bp.Q.value = q;
                const bg = actx.createGain(); bg.gain.value = i === 2 ? 0.5 : 1;
                o.connect(voice); voice.connect(bp); bp.connect(bg); bg.connect(g);
            });
            g.connect(out);
            o.start(t); o.stop(t + dur + 0.05);
        } catch (e) { /* звук не критичен */ }
    },
    // робот или турель собираются: три удара молотка (последний чуть сильнее)
    hammer: () => {
        [0, 0.24, 0.48].forEach((d, i) => {
            const k = i === 2 ? 1.25 : 1;
            noiseBurst(0.04, 2200, 1.2, 0.07 * k, d);
            tone(190, 0.09, 'sine', 0.07 * k, d);
            tone(95, 0.12, 'sine', 0.05 * k, d + 0.01);
            tone(1500, 0.07, 'triangle', 0.02 * k, d + 0.005);
        });
    },
    // помидор вляпывается в способность: глухой шлепок и влажное «смяк»
    splat: () => {
        tone(210, 0.1, 'sine', 0.08);
        tone(70, 0.14, 'sine', 0.06, 0.02);
        noiseBurst(0.2, 700, 2.5, 0.09, 0.01, 220);
        slideTone(380, 720, 0.07, 'sine', 0.035, 0.07);
        slideTone(300, 520, 0.08, 'sine', 0.03, 0.13);
    },
    // зловещий смех «ХА… ХА… ХАааа»: низкий хрипловатый голос, медленно, с небольшим эхом
    cackle: () => {
        if (!CONFIG.sound) return;
        try {
            actx = actx || new (window.AudioContext || window.webkitAudioContext)();
            const t0 = actx.currentTime + 0.02;
            const out = actx.createGain(); out.gain.value = 0.3;      // общая громкость смеха: на уровне остальных звуков игры
            const dly = actx.createDelay(1), fb = actx.createGain(), wet = actx.createGain();
            dly.delayTime.value = 0.23; fb.gain.value = 0.32; wet.gain.value = 0.38;      // эхо: повтор через 0,23 с, затухает
            out.connect(actx.destination);
            out.connect(dly); dly.connect(fb); fb.connect(dly); dly.connect(wet); wet.connect(actx.destination);
            // один слог «хаа»: мягкий выдох + голос, который плавно нарастает, тянется и медленно затухает (без резких обрывов)
            const ha = (at, f0, f1, dur, vol, wobble) => {
                const t = t0 + at;
                const nb = actx.createBuffer(1, Math.ceil(actx.sampleRate * 0.3), actx.sampleRate), nd = nb.getChannelData(0);
                for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
                const ns = actx.createBufferSource(); ns.buffer = nb;
                const nf = actx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1400; nf.Q.value = 0.6;
                const ng = actx.createGain();
                ng.gain.setValueAtTime(0.0001, t);
                ng.gain.linearRampToValueAtTime(vol * 0.5, t + 0.05);
                ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
                ns.connect(nf); nf.connect(ng); ng.connect(out); ns.start(t);
                const o = actx.createOscillator(); o.type = 'sawtooth';
                o.frequency.setValueAtTime(f0, t + 0.04);
                o.frequency.exponentialRampToValueAtTime(f1, t + 0.04 + dur);
                if (wobble) {      // дрожание голоса в длинном «аааа»
                    const lfo = actx.createOscillator(), lg = actx.createGain();
                    lfo.frequency.value = 6.5; lg.gain.value = wobble;
                    lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); lfo.stop(t + dur + 0.7);
                }
                const g = actx.createGain();
                g.gain.setValueAtTime(0.0001, t + 0.03);
                g.gain.linearRampToValueAtTime(vol, t + 0.03 + 0.16);      // плавное нарастание
                g.gain.linearRampToValueAtTime(vol * 0.8, t + 0.04 + dur * 0.7);
                g.gain.setTargetAtTime(0.0001, t + 0.04 + dur * 0.7, 0.11);      // долгое мягкое затухание
                [[760, 5], [1250, 6]].forEach(([fq, q]) => {
                    const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fq; bp.Q.value = q;
                    o.connect(bp); bp.connect(g);
                });
                g.connect(out);
                o.start(t); o.stop(t + dur + 0.8);
            };
            ha(0.00, 350, 215, 0.75, 0.36, 8);
            ha(0.90, 365, 225, 0.75, 0.38, 8.5);
            ha(1.80, 370, 160, 1.2, 0.4, 9);
        } catch (e) { /* звук не критичен */ }
    },
    move: () => tone(300, 0.08, 'triangle'),
    capture: () => { tone(180, 0.12, 'square', 0.05); tone(110, 0.16, 'square', 0.05, 0.05); },
    boom: () => { tone(90, 0.5, 'sawtooth', 0.09); tone(55, 0.6, 'square', 0.08, 0.05); },
    freeze: () => [900, 1200, 1500, 1900].forEach((f, i) => tone(f, 0.18, 'sine', 0.04, i * 0.06)),
    revive: () => [400, 500, 650, 800, 1000].forEach((f, i) => tone(f, 0.25, 'sine', 0.05, i * 0.08)),
    shield: () => { tone(600, 0.12, 'triangle', 0.06); tone(900, 0.2, 'triangle', 0.05, 0.08); },
    thorn: () => { tone(220, 0.1, 'sawtooth', 0.06); tone(140, 0.25, 'sawtooth', 0.06, 0.08); },
    cast: () => { tone(200, 0.3, 'sawtooth', 0.05); tone(420, 0.3, 'triangle', 0.05, 0.1); },
    illusion: () => [700, 880, 1100].forEach((f, i) => tone(f, 0.2, 'triangle', 0.04, i * 0.05)),
    poof: () => { tone(500, 0.2, 'sine', 0.04); tone(250, 0.25, 'sine', 0.04, 0.08); },
    hypno: () => [300, 450, 300, 450].forEach((f, i) => tone(f, 0.18, 'sine', 0.05, i * 0.12)),
    raise: () => { tone(70, 0.5, 'sawtooth', 0.07); tone(110, 0.4, 'square', 0.04, 0.2); },
    zap: () => { tone(1200, 0.06, 'square', 0.05); tone(400, 0.15, 'sawtooth', 0.06, 0.05); tone(900, 0.08, 'square', 0.05, 0.12); },
    arrow: () => { tone(1500, 0.05, 'square', 0.04); tone(600, 0.18, 'triangle', 0.06, 0.04); },
    trap: () => { tone(160, 0.08, 'square', 0.07); tone(90, 0.2, 'square', 0.07, 0.06); },
    rewind: () => [900, 700, 500, 350].forEach((f, i) => tone(f, 0.14, 'triangle', 0.05, i * 0.07)),
    drumroll: () => { for (let i = 0; i < 16; i++) tone(i % 2 ? 150 : 120, 0.05, 'triangle', 0.05, i * 0.045); tone(90, 0.22, 'triangle', 0.07, 16 * 0.045); },
    harvest: () => { tone(250, 0.1, 'triangle', 0.05); tone(330, 0.12, 'triangle', 0.05, 0.07); tone(420, 0.16, 'triangle', 0.05, 0.14); }
};
const sfx = k => { if (REPLAY_REC) { REPLAY_REC.push({ k: 'sfx', key: k, delay: 0 }); return; } return SFX[k] && SFX[k](); };

/* =====================================================================
   ШАХМАТНАЯ ЛОГИКА
   ===================================================================== */
const KN = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
const KG = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const ORTH = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// Расстановка Фишера (шахматы 960): слоны на клетках разного цвета, король между ладьями, у обеих сторон одинаково. Случайность берётся из общего числа партии.
function fischerBack() {
    const row = Array(8).fill(null);
    const take = list => list.splice(Math.floor(rnd() * list.length), 1)[0];
    row[take([0, 2, 4, 6])] = 'b';
    row[take([1, 3, 5, 7])] = 'b';
    let free = [0, 1, 2, 3, 4, 5, 6, 7].filter(i => !row[i]);
    row[take(free)] = 'q';
    row[take(free)] = 'n';
    row[take(free)] = 'n';
    free = [0, 1, 2, 3, 4, 5, 6, 7].filter(i => !row[i]);      // осталось 3 клетки: ладья, король, ладья
    ['r', 'k', 'r'].forEach((t, i) => { row[free[i]] = t; });
    return row;
}
function initialBoard(fischer) {
    const b = Array.from({ length: 8 }, () => Array(8).fill(null));
    const back = fischer ? fischerBack() : ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
    for (let c = 0; c < 8; c++) {
        b[0][c] = mk(back[c], 'b');
        b[1][c] = mk('p', 'b');
        b[6][c] = mk('p', 'w');
        b[7][c] = mk(back[c], 'w');
    }
    return b;
}

// Клетки, до которых «достаёт» фигура типа tp (конь или слайдер).
// Луч идёт до первой настоящей фигуры включительно; иллюзии прозрачны.
// Прозрачная для своих фигура: сквозь неё проходят фигуры того же цвета (король Призрака прозрачен всегда)
const wallAt = (r, c) => !!(G && G.walls && G.walls.some(w => w.r === r && w.c === c));      // стена из редактора доски: не пройти и не встать
const isPhase = t => !!t && !t.ghost && (t.phase || (t.t === 'k' && G.hero[t.c] === 'phantom'));

// Фигура в суперпозиции «открыта»: ей есть куда вернуться, значит она не мешает и не гибнет
const vineAt = (r, c) => G.vines.some(v => v.r === r && v.c === c);
const ritualAt = (r, c) => G.rituals.find(x => x.r === r && x.c === c);
// Можно ли пройти сквозь фигуру t на клетке (r, c) фигурой цвета col: прозрачность или призрачная плитка Ритуала
const passThru = (t, col, r, c) => !!t && !t.ghost && ((t.c === col && isPhase(t)) || (!!ritualAt(r, c) && (ritualAt(r, c).owner === col || (ritualAt(r, c).owner === 'n' && t.c === col))));      // нейтральный ритуал помогает фигуре, которая на нём стоит
const supOpen = (b, t) => !!t && !!t.sup && !t.ghost && !!t.prev && !b[t.prev[0]][t.prev[1]];
const scaredDirs = tp => ((tp === 'r' || tp === 'j') ? ORTH : (tp === 'n' || tp === 'b') ? DIAG : [...DIAG, ...ORTH]);

// Распиливание доски (Фокусник): левый и правый край доски соединены для его фигур
const wrapsOf = p => { const o = p && p.c; return !!p && !p.orig && !kSafe(p) && !!G && !!G.hero && G.hero[o] === 'magician' && !(G.cd && G.cd[o] && G.cd[o].sawing > 0); };      // гипнотизированная фигура Фокусника (p.orig) через край не ходит: распил ей доступен только при замешательстве      // фигура Фокусника, даже взятая под контроль врагом (гипноз, замешательство), проходит через край, и перезарядка уходит Фокуснику
// Ход прошёл сквозь левый/правый край доски? (клетки пути соседние, поэтому скачок по столбцам больше 2 может быть только через край)
function crossedEdge(mv) {
    const pts = [[mv.fr, mv.fc], ...(mv.path || []), [mv.tr, mv.tc]];
    for (let i = 0; i + 1 < pts.length; i++) {
        const ex = portalExit(pts[i][0], pts[i][1]);
        if (ex && ex[0] === pts[i + 1][0] && ex[1] === pts[i + 1][1]) continue;      // перескок между парными порталами это не край доски
        if (Math.abs(pts[i + 1][1] - pts[i][1]) > 2 && Math.abs(pts[i + 1][0] - pts[i][0]) <= 2) return true;
    }
    return false;
}
const wcol = (p, c) => (c >= 0 && c < N ? c : (wrapsOf(p) ? ((c % N) + N) % N : -1));

// Выход из портала: если на клетке портал, возвращает клетку его пары
function portalExit(r, c) {
    const pt = G.portals.find(x => x.r === r && x.c === c);
    if (!pt) return null;
    const o = G.portals.find(x => x.id === pt.id && !(x.r === r && x.c === c));
    return o ? [o.r, o.c] : null;
}

// Идёт по лучу, проходя через порталы. cb(r, c, фигура, пройденные клетки) возвращает true, чтобы остановиться.
function rayWalk(b, r, c, dr, dc, cb) {
    const wrap = wrapsOf(b[r][c]);
    let rr = r + dr, cc = c + dc, hops = 0, guard = 0;
    if (wrap) cc = ((cc % N) + N) % N;
    const path = [];
    while (inb(rr, cc)) {
        if (wrap && (++guard > 30 || (rr === r && cc === c))) return;      // луч сквозь край не должен ходить по кругу
        if (wallAt(rr, cc)) return;                     // стена останавливает луч
        const t = b[rr][cc];
        if (cb(rr, cc, t, path)) return;
        path.push([rr, cc]);
        if (vineAt(rr, cc)) return;                     // лоза блокирует путь дальше себя
        if (!t && hops < 4) {
            const ex = portalExit(rr, cc);
            if (ex) {                                   // пустой портал: луч выходит из парного
                hops++;
                const te = b[ex[0]][ex[1]];
                if (cb(ex[0], ex[1], te, path)) return;
                path.push([ex[0], ex[1]]);
                rr = ex[0] + dr; cc = ex[1] + dc;
                if (wrap) cc = ((cc % N) + N) % N;
                continue;
            }
        }
        rr += dr; cc += dc;
        if (wrap) cc = ((cc % N) + N) % N;
    }
}


// Скример на роботе: сапог (ходит по земле) теряет усиление дальности и ходит/рубит максимум на 1 клетку.
// Крыло: 5×5 делится на 8 направлений, в каждом остаётся одна клетка рядом: если в секторе была хоть одна клетка атаки, это атака, иначе ходьба.
function scaredRob(rb) {
    if (!rb) return rb;
    if (rb.kind !== 'wing') return { ...rb, wr: 1, ar: 1 };
    const sec = new Map(), key = (dr, dc) => Math.sign(dr) + ',' + Math.sign(dc);
    (rb.ja || []).forEach(([dr, dc]) => sec.set(key(dr, dc), 'a'));
    (rb.jw || []).forEach(([dr, dc]) => { const k = key(dr, dc); if (!sec.has(k)) sec.set(k, 'w'); });
    const out = { kind: 'wing', ja: [], jw: [] };
    sec.forEach((v, k) => { const d = k.split(',').map(Number); (v === 'a' ? out.ja : out.jw).push(d); });
    return out;
}
const robNow = p => (p && p.scared && p.rob) ? scaredRob(p.rob) : (p && p.rob);
// Какие клетки бьёт робот с правилами rb
function robAttackCells(b, r, c, p, rb, out) {
    if (!rb) return;
    (rb.atk || []).forEach(([dr, dc]) => rayWalk(b, r, c, dr, dc, (rr, cc, t, path) => {
        if (path.length >= rb.ar) return true;
        out.push([rr, cc]);
        return !!(t && !t.ghost && !passThru(t, p.c, rr, cc) && !supOpen(b, t));
    }));
    (rb.ja || []).forEach(([dr, dc]) => { const tc = wcol(p, c + dc); if (r + dr >= 0 && r + dr < N && tc >= 0) out.push([r + dr, tc]); });
}
// Робот Инженера: p.rob = { kind: 'boot' | 'wing', walk, atk, wr, ar (сапог), ja, jw (крыло) }, направления хранятся готовыми смещениями [dr, dc]
// Куда робот может дотянуться (для Франкенштейна): все его клетки ходьбы, рубки и прыжков
function robReach(b, r, c) {
    const p = b[r][c], rb = robNow(p), out = [];
    if (!rb) return out;
    (rb.walk || []).forEach(([dr, dc]) => rayWalk(b, r, c, dr, dc, (rr, cc, t, path) => { if (path.length >= rb.wr) return true; out.push([rr, cc]); return !!(t && !t.ghost); }));
    (rb.atk || []).forEach(([dr, dc]) => rayWalk(b, r, c, dr, dc, (rr, cc, t, path) => { if (path.length >= rb.ar) return true; out.push([rr, cc]); return !!(t && !t.ghost); }));
    [...(rb.ja || []), ...(rb.jw || [])].forEach(([dr, dc]) => { const tc = wcol(p, c + dc); if (r + dr >= 0 && r + dr < N && tc >= 0) out.push([r + dr, tc]); });
    return out;
}

// Клетки, до которых «достаёт» фигура типа tp (конь или слайдер).
// Луч идёт до первой настоящей фигуры включительно; иллюзии прозрачны; порталы переносят луч.
function lineSquares(b, r, c, tp) {
    const out = [];
    if (tp === 'x') return robReach(b, r, c);
    if (tp === 'u') return out;
    if (tp === 'n') {
        const wp = b[r][c];
        KN.forEach(([dr, dc]) => { const tc = wcol(wp, c + dc); if (r + dr >= 0 && r + dr < N && tc >= 0) out.push([r + dr, tc]); });
        return out;
    }
    const dirs = tp === 'b' ? DIAG : tp === 'r' ? ORTH : [...DIAG, ...ORTH];
    const ac = b[r][c].c;
    dirs.forEach(([dr, dc]) => rayWalk(b, r, c, dr, dc, (rr, cc, t) => {
        out.push([rr, cc]);
        return !!(t && !t.ghost && !passThru(t, ac, rr, cc) && !supOpen(b, t));
    }));
    return out;
}

// Клетки, которые бьёт фигура (с учётом пришитых способов ходить)
function attackSquares(b, r, c) {
    const p = b[r][c], out = [];
    if (p.t === 'u') return out;      // турель стреляет по своим правилам, а не как фигура
    if (p.scared) {                               // напуганная фигура бьёт только на 1 клетку по своим направлениям
        if (p.t === 'p') return out;
        moveTypes(p).forEach(tp => {
            if (tp === 'x') { robAttackCells(b, r, c, p, robNow(p), out); return; }      // робот: по своим правилам, но с дальностью 1
            scaredDirs(tp).forEach(([dr, dc]) => { const tc = wcol(p, c + dc); if (r + dr >= 0 && r + dr < N && tc >= 0) out.push([r + dr, tc]); });
        });
        return out;
    }
    moveTypes(p).forEach(tp => {
        if (tp === 'p') {
            const d = p.c === 'w' ? -1 : 1;
            [-1, 1].forEach(dc => { const tc = wcol(p, c + dc); if (r + d >= 0 && r + d < N && tc >= 0) out.push([r + d, tc]); });
        } else if (tp === 'k') {
            KG.forEach(([dr, dc]) => { const tc = wcol(p, c + dc); if (r + dr >= 0 && r + dr < N && tc >= 0) out.push([r + dr, tc]); });
        } else if (tp === 'j') {
            ORTH.forEach(([dr, dc]) => { const tc = wcol(p, c + dc); if (r + dr >= 0 && r + dr < N && tc >= 0) out.push([r + dr, tc]); });
        } else if (tp === 'h') {
            /* заяц никого не бьёт */
        } else if (tp === 'x') {      // робот бьёт только по направлениям рубки (сапог) и по клеткам рубки (крыло)
            robAttackCells(b, r, c, p, p.rob, out);
        } else {
            out.push(...lineSquares(b, r, c, tp));
        }
    });
    return out;
}

// Замороженные, пойманные капканом фигуры и иллюзии никого не атакуют
function isAttacked(b, r, c, by, noKing) {
    for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
            const p = b[i][j];
            if (!p || p.c !== by || p.frozen > 0 || p.snared > 0 || p.ghost || p.cap > 0 || (noKing && p.t === 'k')) continue;      // фигура в шутовском колпаке шахов не создаёт
            if (attackSquares(b, i, j).some(([x, y]) => x === r && y === c)) return true;
        }
    }
    return false;
}

function findKing(b, col) {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = b[r][c];
        if (p && p.t === 'k' && p.c === col && !p.ghost) return [r, c];
    }
    return null;
}

// Редактор доски: у стороны режим победы над ней. 'mate': обычный мат (шах учитывается), 'all': нужно срубить все её фигуры (шаха нет, короли рубятся)
const allMode = c => !!(G && G.win && G.win[c] === 'all');
// Король, которого защищают особые правила (не рубится магией, не прячется и т. д.). В режиме «срубить все» королей нет в этом смысле: они обычные фигуры
const kSafe = p => !!p && p.t === 'k' && !allMode(p.c);
function findKings(b, col) {
    const out = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = b[r][c];
        if (p && p.t === 'k' && p.c === col && !p.ghost) out.push([r, c]);
    }
    return out;
}
function kingAttacked(b, col) {
    if (allMode(col)) return false;
    const ks = findKings(b, col);
    if (!ks.length) return true;
    return ks.some(k => isAttacked(b, k[0], k[1], other(col)));      // королей несколько: шах, если под боем любой из них
}

/* ---------- Пассивки: Братство Паладина и барьер Мага ---------- */

// Пара пешек Паладина (ровно две подряд на одной горизонтали) не рубится
function brotherImmune(b, r, c) {
    const p = b[r][c];
    if (!p || p.t !== 'p' || p.ghost || p.orig || G.hero[p.c] !== 'paladin') return false;
    const own = x => { const q = b[r][x]; return !!q && q.t === 'p' && q.c === p.c && !q.ghost && !q.orig; };
    let lo = c, hi = c;
    while (lo > 0 && own(lo - 1)) lo--;
    while (hi < N - 1 && own(hi + 1)) hi++;
    return hi - lo + 1 === 2;
}

// Фигура Мага в радиусе 3×3 от его короля
function auraProtected(b, r, c, pp) {
    const p = pp || b[r][c];
    if (p && !kSafe(p) && p.warded > 0) return true;                     // Очищение: такая же защита, как у барьера
    if (!p || kSafe(p) || p.orig || G.hero[p.c] !== 'mage') return false;
    const k = findKing(b, p.c);
    return !!k && Math.abs(k[0] - r) <= 1 && Math.abs(k[1] - c) <= 1;
}

// Неуязвима ли фигура на клетке к любым способностям и ловушкам: короли всегда, фигуры у короля Мага.
// Их можно убить только срубив другой фигурой.
function magicProof(b, r, c, owner, ignoreFrozen) {
    const p = b[r][c];
    if (!p) return false;
    if (kSafe(p)) return true;
    if (!ignoreFrozen && p.frozen > 0) return true;   // заморозка защищает от магии (кроме огненного шара)
    return auraProtected(b, r, c);
}

/* ---------- Горящие клетки ---------- */
const burnAt = (r, c) => G.burn.find(t => t.r === r && t.c === c);

function burnTile(r, c, owner) {
    G.burn = G.burn.filter(t => !(t.r === r && t.c === c));
    G.burn.push({ r, c, owner, life: CONFIG.burnTurns });
}

// Король в безопасности сейчас, после взрыва вражеских шаров/стрел
// и (если settle) после того, как у игрока закончится гипноз над фигурами
function kingSafe(b, col, fires, settle) {
    let bb = b;
    if (settle && b.some(row => row.some(p => p && p.hypno === 1 && p.c === col))) {
        bb = cloneBoard(b);
        bb.forEach(row => row.forEach(p => { if (p && p.hypno === 1 && p.c === col) p.c = p.orig; }));
    }
    if (kingAttacked(bb, col)) return false;
    const enemyFires = fires.filter(f => f.owner !== col && !(f.wait > 0));
    if (enemyFires.length) {
        const b2 = cloneBoard(bb);
        let changed = false;
        enemyFires.forEach(f => {
            if (f.kind === 'shomen') {
                for (let r = 0; r < N; r++) if (b2[r][f.c] && !magicProof(b2, r, f.c)) { b2[r][f.c] = null; changed = true; }
                return;
            }
            const p = b2[f.r][f.c];
            if (p && !magicProof(b2, f.r, f.c, f.owner, f.kind === 'fire')) { b2[f.r][f.c] = null; changed = true; }
        });
        if (changed && kingAttacked(b2, col)) return false;
    }
    // бомбы Самурая врага, которые взорвутся в начале его следующего хода
    const bombs = [];
    bb.forEach((row, r) => row.forEach((p, c) => { if (p && p.bomb === 1 && p.bombBy !== col) bombs.push([r, c]); }));
    if (bombs.length) {
        const b3 = cloneBoard(bb);
        let changed = false;
        bombs.forEach(([r, c]) => {
            for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
                const rr = r + dr, cc = c + dc;
                if (inb(rr, cc) && b3[rr][cc] && !magicProof(b3, rr, cc)) { b3[rr][cc] = null; changed = true; }
            }
        });
        if (changed && kingAttacked(b3, col)) return false;
    }
    return true;
}

function pseudoMoves(b, r, c) {
    const p = b[r][c], mv = [], seen = new Set();
    if (!p || p.frozen > 0 || p.snared > 0 || p.t === 'u') return mv;      // турель не ходит
    const ghost = !!p.ghost;                                   // иллюзия ходит, но никого не рубит
    const harvest = !ghost && !p.orig && G.hero[p.c] === 'necromancer' && !(G.cd && G.cd[p.c] && G.cd[p.c].harvest > 0);   // Жатва: рубит свои пешки (если не на перезарядке)
    const add = (tr, tc, extra = {}) => {
        if (wallAt(tr, tc)) return;
        const k = tr + ',' + tc + (extra.castle ? 'c' : '') + (extra.ep ? 'e' : '') + (extra.double ? 'd' : '');
        if (seen.has(k)) {
            // Фокусник: на клетку можно дойти и напрямую, и сквозь край доски. Оставляем прямой путь, чтобы распиливание не включалось зря.
            if (extra.path && wrapsOf(p)) {
                const i = mv.findIndex(m => m.tr === tr && m.tc === tc && !!m.castle === !!extra.castle && !!m.ep === !!extra.ep && !!m.double === !!extra.double);
                const nm = { fr: r, fc: c, tr, tc, ...extra };
                if (i >= 0 && crossedEdge(mv[i]) && !crossedEdge(nm)) mv[i] = nm;
            }
            return;
        }
        seen.add(k);
        mv.push({ fr: r, fc: c, tr, tc, ...extra });
    };
    // Рубить можно врага, но не короля, не иллюзию, не замороженного, не пару пешек Паладина;
    // король не рубит фигуру под щитом; Некромант рубит свои пешки
    const passable = t => !t || (t.ghost && (t.c === p.c || !ghost)) || (!ghost && supOpen(b, t));   // иллюзия (своя и чужая) и фигура в суперпозиции на деле не мешают: ходить можно, иллюзия тогда рассеется
    const canTake = (t, tr, tc) => {
        if (ghost || p.t === 'h' || !t || t.ghost || (t.t === 'k' && !allMode(t.c)) || t.frozen) return false;      // заяц не рубит
        if (p.t === 'k' && t.shield) return false;
        if (t.c === p.c) return harvest && t.t === 'p' && !t.orig;
        return !brotherImmune(b, tr, tc);
    };

    const robMoves = rb => {
        if (!rb) return;
        // сапог: ходьба (без рубки, фигуры не перепрыгивает) и рубка (только по своим направлениям, фигуры не перепрыгивает)
        (rb.walk || []).forEach(([dr, dc]) => rayWalk(b, r, c, dr, dc, (tr, tc, t, path) => {
            if (path.length >= rb.wr) return true;
            if (!t) { add(tr, tc, { path: path.slice() }); return false; }
            if (t.ghost) { if (t.c === p.c || !ghost) add(tr, tc, { path: path.slice() }); return false; }
            if (passThru(t, p.c, tr, tc)) return false;
            if (!ghost && supOpen(b, t)) { add(tr, tc, { path: path.slice() }); return false; }
            return true;
        }));
        (rb.atk || []).forEach(([dr, dc]) => rayWalk(b, r, c, dr, dc, (tr, tc, t, path) => {
            if (path.length >= rb.ar) return true;
            if (!t || t.ghost) return false;
            if (passThru(t, p.c, tr, tc)) { if (t.c !== p.c && canTake(t, tr, tc)) add(tr, tc, { path: path.slice() }); return false; }
            if (!ghost && supOpen(b, t)) return false;
            if (canTake(t, tr, tc)) add(tr, tc, { path: path.slice() });
            return true;
        }));
        // крыло: прыжки по клеткам 5×5 (ja: ходят и рубят, jw: только ходят)
        (rb.ja || []).forEach(([dr, dc]) => {
            const tr = r + dr, tc = wcol(p, c + dc);
            if (tr < 0 || tr >= N || tc < 0) return;
            const t = b[tr][tc];
            if (passable(t) || canTake(t, tr, tc)) add(tr, tc, { path: [] });
        });
        (rb.jw || []).forEach(([dr, dc]) => {
            const tr = r + dr, tc = wcol(p, c + dc);
            if (tr < 0 || tr >= N || tc < 0) return;
            if (passable(b[tr][tc])) add(tr, tc, { path: [] });
        });
    };

    if (p.scared) {                               // испуг: дальность хода 1 клетка
        if (p.t === 'p') {                        // пешка: только на 1 вперёд, без рубки, двойного хода и взятия на проходе
            const f = p.c === 'w' ? -1 : 1, lastRank = p.c === 'w' ? 0 : N - 1, tr = r + f;
            if (inb(tr, c) && passable(b[tr][c]) && !(ghost && tr === lastRank)) add(tr, c, { promo: tr === lastRank });
            return mv;
        }
        moveTypes(p).forEach(tp => {
            if (tp === 'x') { robMoves(robNow(p)); return; }      // робот: свои правила, но дальность 1 (сапог) или ближайшая клетка по каждому направлению (крыло)
            scaredDirs(tp).forEach(([dr, dc]) => {
                const tr = r + dr, tc = wcol(p, c + dc);
                if (tr < 0 || tr >= N || tc < 0) return;
                const t = b[tr][tc];
                if (passable(t) || canTake(t, tr, tc)) add(tr, tc, tc !== c + dc ? { path: [] } : {});
            });
        });
        return mv;
    }

    if (p.t === 'p') {
        const d = p.c === 'w' ? -1 : 1, start = p.c === 'w' ? N - 2 : 1, last = p.c === 'w' ? 0 : N - 1;
        const f1 = inb(r + d, c) ? b[r + d][c] : null;
        const open1 = inb(r + d, c) && passable(f1);
        if (open1 && !(ghost && r + d === last)) add(r + d, c, { promo: r + d === last });
        // двойной ход: первая клетка свободна ИЛИ на ней прозрачная для нас фигура (призрачная, на Ритуале)
        if ((open1 || (f1 && (f1.ghost || passThru(f1, p.c, r + d, c)))) && r === start && inb(r + 2 * d, c) && passable(b[r + 2 * d][c]) && !vineAt(r + d, c) && !wallAt(r + d, c) && !G.portals.some(x => x.r === r + d && x.c === c)) add(r + 2 * d, c, { double: true });
        [-1, 1].forEach(dc => {
            const tr = r + d, tc = wcol(p, c + dc), wr = tc !== c + dc ? { path: [] } : {};
            if (tr < 0 || tr >= N || tc < 0) return;
            const t = b[tr][tc];
            if (t && supOpen(b, t)) return;      // фигуру в суперпозиции пешка рубить не может
            if (canTake(t, tr, tc)) add(tr, tc, { promo: tr === last, ...wr });
            else if (!t && !ghost && G.ep && G.ep.r === tr && G.ep.c === tc) {
                const v = b[G.ep.pr][G.ep.pc];
                if (v && v.t === 'p' && v.c !== p.c && !v.frozen && !v.ghost && !brotherImmune(b, G.ep.pr, G.ep.pc)) {
                    add(tr, tc, { ep: true, pr: G.ep.pr, pc: G.ep.pc, ...wr });
                }
            }
        });
        return mv;
    }

    moveTypes(p).forEach(tp => {
        if (tp === 'n') {
            KN.forEach(([dr, dc]) => {
                const tr = r + dr, tc = wcol(p, c + dc);
                if (tr < 0 || tr >= N || tc < 0) return;
                const t = b[tr][tc];
                if (passable(t) || canTake(t, tr, tc)) add(tr, tc, tc !== c + dc ? { path: [] } : {});
            });
        } else if (tp === 'j') {                       // заводные челюсти: на 1 клетку по вертикали и горизонтали, ходят и рубят
            ORTH.forEach(([dr, dc]) => {
                const tr = r + dr, tc = wcol(p, c + dc);
                if (tr < 0 || tr >= N || tc < 0) return;
                const t = b[tr][tc];
                if (passable(t) || canTake(t, tr, tc)) add(tr, tc, tc !== c + dc ? { path: [] } : {});
            });
        } else if (tp === 'x') {                       // робот Инженера
            robMoves(robNow(p));
        } else if (tp === 'k') {
            KG.forEach(([dr, dc]) => {
                const tr = r + dr, tc = wcol(p, c + dc);
                if (tr < 0 || tr >= N || tc < 0) return;
                const t = b[tr][tc];
                if (passable(t) || canTake(t, tr, tc)) add(tr, tc, tc !== c + dc ? { path: [] } : {});
            });
            // Паранормальщина Призрака: король вселяется в цепочку своих фигур
            if (p.t === 'k' && !ghost && G.hero[p.c] === 'phantom') {
                possessCells(b, r, c).forEach(([tr, tc]) => add(tr, tc, { path: [], possess: true }));
            }
            // Рокировка по правилам Chess960 (в обычных шахматах те же правила: король на g/c, ладья на f/d)
            if (!p.moved && !ghost && N === 8 && !isAttacked(b, r, c, other(p.c))) {
                for (let rc = 0; rc < 8; rc++) {
                    const rk = b[r][rc];
                    if (rc === c || !rk || rk.t !== 'r' || rk.c !== p.c || rk.moved || rk.frozen || rk.snared || rk.ghost) continue;
                    const info = castleInfo(b, r, c, rc);
                    if (info) add(r, info.kt, { castle: true, rc, rt: info.rt, click: [r, rc] });
                }
            }
        } else {
            const dirs = tp === 'b' ? DIAG : tp === 'r' ? ORTH : [...DIAG, ...ORTH];
            dirs.forEach(([dr, dc]) => rayWalk(b, r, c, dr, dc, (tr, tc, t, path) => {
                if (!t) { add(tr, tc, { path: path.slice() }); return false; }
                if (t.ghost) {
                    if (t.c === p.c || !ghost) add(tr, tc, { path: path.slice() });   // иллюзию можно пройти насквозь или встать на её клетку (она рассеется); иллюзия чужую иллюзию не трогает
                    return false;                                                      // на деле иллюзия не мешает ходу
                }
                if (passThru(t, p.c, tr, tc)) {                           // сквозь прозрачную фигуру можно пройти
                    if (t.c !== p.c && canTake(t, tr, tc)) add(tr, tc, { path: path.slice() });   // вражескую фигуру на своём Ритуале можно ещё и срубить
                    return false;
                }
                if (!ghost && supOpen(b, t)) { add(tr, tc, { path: path.slice() }); return false; }   // суперпозиция: не мешает, можно встать
                if (canTake(t, tr, tc)) add(tr, tc, { path: path.slice() });
                return true;
            }));
        }
    });
    return mv;
}

// Клетки, куда король Призрака может «вселиться»: свободные клетки 3×3 вокруг любой фигуры цепочки,
// где каждая фигура стоит в 3×3 от предыдущей (цепочка начинается рядом с королём)
function possessCells(b, r, c) {
    const col = b[r][c].c, seen = new Set(), queue = [[r, c]], chain = [];
    while (queue.length) {
        const [cr, cc] = queue.shift();
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const nr = cr + dr, nc = cc + dc;
            if ((!dr && !dc) || !inb(nr, nc) || seen.has(nr * N + nc)) continue;
            const t = b[nr][nc];
            if (!t || t.c !== col || t.ghost || kSafe(t)) continue;
            seen.add(nr * N + nc);
            chain.push([nr, nc]);
            queue.push([nr, nc]);
        }
    }
    const out = new Map();
    chain.forEach(([pr, pc]) => {
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const nr = pr + dr, nc = pc + dc;
            if (inb(nr, nc) && !b[nr][nc]) out.set(nr * N + nc, [nr, nc]);
        }
    });
    return [...out.values()];
}

// Клетки, которые фигура пересекает при ходе (конь прыгает, конечная клетка считается всегда)
function pathCells(mv) {
    const dr = mv.tr - mv.fr, dc = mv.tc - mv.fc, cells = [];
    const knight = (Math.abs(dr) === 1 && Math.abs(dc) === 2) || (Math.abs(dr) === 2 && Math.abs(dc) === 1);
    if (!knight) {
        const n = Math.max(Math.abs(dr), Math.abs(dc)), sr = Math.sign(dr), sc = Math.sign(dc);
        for (let i = 1; i < n; i++) cells.push([mv.fr + sr * i, mv.fc + sc * i]);
    }
    cells.push([mv.tr, mv.tc]);
    return cells;
}

// Все клетки хода: пройденные и конечная (учитывает порталы)
const moveCells = mv => (mv.path ? [...mv.path, [mv.tr, mv.tc]] : pathCells(mv));

// Применяет ход к доске (меняет её). Возвращает список погибших фигур.
// Ценность фигур для выбора ангела-хранителя (у Франкенштейна считается исходная фигура, пришитые ходы не в счёт)
const PIECE_VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, j: 1, h: 1, x: 4, u: 3 };

// Ангел-хранитель: если рядом с жертвой несколько ангелов, собой жертвует наименее ценный (при равенстве «случайный», одинаковый у обоих игроков онлайн).
// Какую из погибающих фигур спасать, решает orderVictims: самую ценную (при равенстве слон раньше коня).
function pickGuardian(board, vr, vc, victim, exclude, unsafe) {
    let cands = [];
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const ar = vr + dr, ac = vc + dc;
        if (!inb(ar, ac)) continue;
        const a = board[ar][ac];
        if (!a || a === exclude || a === victim || !(a.altruist > 0) || a.c !== victim.c || kSafe(a) || a.ghost || a.frozen > 0) continue;
        if (unsafe && unsafe(ar, ac)) continue;
        cands.push({ a, v: victim, from: [ar, ac], to: [vr, vc] });
    }
    if (!cands.length) return null;
    const low = Math.min(...cands.map(x => PIECE_VAL[x.a.t] || 0));
    cands = cands.filter(x => (PIECE_VAL[x.a.t] || 0) === low);
    if (cands.length === 1) return cands[0];
    const h = ((G && G.log ? G.log.length : 0) * 31 + ((G && G.deaths) || 0) * 17 + vr * N + vc) >>> 0;
    return cands[h % cands.length];
}

/* ---------- Рокировка (Chess960) ---------- */
// Король встаёт на g (в сторону ладьи справа) или c (ладьи слева), ладья на f или d. Так же и в обычных шахматах.
// Проверяет всё, кроме флагов «ходил» и шаха на самом короле: свободный путь короля и ладьи и неатакованный путь короля.
function castleInfo(b, r, kc, rc) {
    const king = b[r][kc], rook = b[r][rc];
    if (!king || !rook) return null;
    const enemy = other(king.c);
    const kt = rc > kc ? 6 : 2, rt = rc > kc ? 5 : 3;
    // Свободные поля: между началом и концом короля и между началом и концом ладьи (включительно).
    // Король и ладья, которые рокируются, друг другу не мешают; свои фигуры-призраки не мешают, кроме как на конечных полях
    const clear = (from, to) => {
        for (let x = Math.min(from, to); x <= Math.max(from, to); x++) {
            if (x === kc || x === rc) continue;
            const q = b[r][x];
            if (q && !((x !== kt && x !== rt) && q.c === king.c && isPhase(q))) return false;
            if (burnAt(r, x) || vineAt(r, x) || wallAt(r, x)) return false;
        }
        return true;
    };
    if (!clear(kc, kt) || !clear(rc, rt)) return null;
    // Поля пути короля (включая начальное и конечное) не должны атаковаться; король и ладья на время проверки убираются с доски
    const nb = cloneBoard(b);
    nb[r][kc] = null; nb[r][rc] = null;
    for (let x = Math.min(kc, kt); x <= Math.max(kc, kt); x++) if (isAttacked(nb, r, x, enemy)) return null;
    return { kt, rt };
}

// castle960(board, fromKing, fromRook): возвращает новую доску после рокировки или null, если рокироваться нельзя
function castle960(board, fromKing, fromRook) {
    const [kr, kc] = fromKing, [rr, rc] = fromRook;
    const king = board[kr] && board[kr][kc], rook = board[rr] && board[rr][rc];
    if (!king || !rook || kr !== rr || king.t !== 'k' || rook.t !== 'r' || king.c !== rook.c) return null;
    if (king.moved || rook.moved) return null;                      // король и ладья ещё не ходили
    if (isAttacked(board, kr, kc, other(king.c))) return null;     // король не под шахом
    const info = castleInfo(board, kr, kc, rc);
    if (!info) return null;
    const nb = cloneBoard(board);
    const k2 = nb[kr][kc], r2 = nb[kr][rc];
    nb[kr][kc] = null; nb[kr][rc] = null;                           // старые поля очищаются (если новые их не занимают)
    nb[kr][info.kt] = k2; nb[kr][info.rt] = r2;
    k2.moved = true; r2.moved = true;                               // права на рокировку у этой пары сброшены
    return nb;
}

function applyMove(board, mv, promo) {
    const p = board[mv.fr][mv.fc];
    if (p.preds) delete p.preds;      // Гадалка: фигура сходила, все предсказания на ней снимаются
    const res = { dead: [], thorn: false, burned: false, vanished: [], supBack: [] };
    // иллюзия (своя или чужая) на пути или на конечной клетке рассеивается; иллюзия чужие иллюзии не трогает
    moveCells(mv).forEach(([r, c]) => {
        const g = board[r][c];
        if (g && g.ghost && g !== p && (g.c === p.c || !p.ghost)) { res.vanished.push({ r, c, g }); board[r][c] = null; }
    });
    if (mv.castle) {      // рокировка: король и ладья переставляются вместе (поля могут пересекаться, как в Chess960)
        const rk = board[mv.fr][mv.rc];
        board[mv.fr][mv.fc] = null; board[mv.fr][mv.rc] = null;
        board[mv.tr][mv.tc] = p; board[mv.fr][mv.rt] = rk;
        p.moved = true; rk.moved = true;
        delete rk.preds;      // ладья тоже сходила (рокировка): предсказания на ней снимаются
        p.prev = [mv.fr, mv.fc]; rk.prev = [mv.fr, mv.rc];
        delete p.scared; delete p.scaredT;
        return res;
    }
    // фигуры в суперпозиции на пути или на конечной клетке: не мешают и не гибнут, возвращаются назад
    const supHits = [];
    if (!p.ghost) moveCells(mv).forEach(([r, c]) => {
        const q = board[r][c];
        if (q && q !== p && supOpen(board, q) && !supHits.some(h => h.q === q)) supHits.push({ q, r, c });
    });
    let victim = null;
    if (mv.ep) { victim = board[mv.pr][mv.pc]; board[mv.pr][mv.pc] = null; }
    else if (board[mv.tr][mv.tc] && !supHits.some(h => h.r === mv.tr && h.c === mv.tc)) victim = board[mv.tr][mv.tc];
    // Колпак Шута: срубивший носителя колпака погибает вместо него (король неуязвим для магии), колпак слетает.
    // Если из-за гибели срубившего его собственному королю откроется шах, он остаётся жив, колпак всё равно слетает, ход потрачен
    // Фигура под Очищением или в ауре Мага (на клетке, куда она рубит) игнорирует колпак и просто рубит
    const capImmune = !!(victim && victim.cap > 0 && (p.warded > 0 || (!p.orig && G.hero[p.c] === 'mage' && (() => { const k = findKing(board, p.c); return !!k && Math.abs(k[0] - mv.tr) <= 1 && Math.abs(k[1] - mv.tc) <= 1; })())));
    if (victim && victim.cap > 0 && victim.c !== p.c && !kSafe(p) && !p.ghost && !victim.ghost && !capImmune) {
        if (mv.ep) board[mv.pr][mv.pc] = victim;
        delete victim.cap; delete victim.capBy;
        res.capBack = victim;
        board[mv.fr][mv.fc] = null;
        if (kingAttacked(board, p.c)) { board[mv.fr][mv.fc] = p; res.capSaved = true; }
        else {
            // Ангел-хранитель рядом со срубившим: меняется с ним местами и гибнет вместо него
            const gd = pickGuardian(board, mv.fr, mv.fc, p, p);
            if (gd) {
                board[gd.from[0]][gd.from[1]] = p;
                if (kingAttacked(board, p.c)) { board[gd.from[0]][gd.from[1]] = gd.a; board[mv.fr][mv.fc] = p; res.capSaved = true; }
                else { res.dead.push(gd.a); res.guard = gd; }
            } else res.dead.push(p);
        }
        return res;
    }
    // Ангел-хранитель: самоотверженная фигура рядом меняется с жертвой местами и гибнет вместо неё
    if (victim && !kSafe(victim) && !victim.ghost) {
        const vr = mv.ep ? mv.pr : mv.tr, vc = mv.ep ? mv.pc : mv.tc;
        const guard = pickGuardian(board, vr, vc, victim, p);
        if (guard) {
            board[guard.from[0]][guard.from[1]] = victim;
            victim = guard.a;
            res.guard = guard;
        }
    }
    board[mv.fr][mv.fc] = null;
    board[mv.tr][mv.tc] = p;
    p.moved = true;
    delete p.onChg;                       // сошла с плитки (даже если встала на другую плитку-зарядку): на новой клетке разряд сработает снова
    delete p.scared; delete p.scaredT;    // страх спадает после хода
    if (p.sup) delete p.sup;              // суперпозиция спадает после хода самой фигуры
    p.prev = [mv.fr, mv.fc];
    if (victim) res.dead.push(victim);
    // Гибель на горящей или острой клетке: рядом самоотверженный ангел-хранитель меняется с ней местами и гибнет вместо неё
    const tileDeath = isSharp => {
        const gd = pickGuardian(board, mv.tr, mv.tc, p, p,
            (ar, ac) => G.burn.some(x => x.r === ar && x.c === ac) || !!sharpAt(ar, ac));
        res.burned = true;
        if (isSharp) res.sharp = true;
        if (gd) {
            board[gd.from[0]][gd.from[1]] = p;
            board[mv.tr][mv.tc] = null;
            res.dead.push(gd.a);
            res.guard = gd;
            res.saved = true;
        } else {
            board[mv.tr][mv.tc] = null;
            res.dead.push(p);
        }
    };
    if (victim && victim.shield && !auraProtected(board, mv.tr, mv.tc)) {   // шипы убивают того, кто срубил (кроме фигур под барьером Мага)
        board[mv.tr][mv.tc] = null;
        res.dead.push(p);
        res.thorn = true;
    } else {
        if (mv.promo) p.t = promo || 'q';
        // горящая клетка на пути или в конце хода: фигура сгорает (король неуязвим, конь перепрыгивает)
        if (!kSafe(p) && G.burn.length) {
            const hit = moveCells(mv).map(([r, c]) => burnAt(r, c)).find(Boolean);
            if (hit && !magicProof(board, mv.tr, mv.tc, hit.owner, true)) tileDeath(false);
        }
        // острая клетка Самурая: вставшая на неё фигура погибает (пройти сквозь можно)
        if (!res.burned && !kSafe(p) && G.sharp.length) {
            const z = sharpAt(mv.tr, mv.tc);
            if (z && !magicProof(board, mv.tr, mv.tc)) tileDeath(true);
        }
        // Гипноз спадает, если загипнотизированная фигура срубила фигуру
        if (p.hypno && victim && board[mv.tr][mv.tc] === p) {
            p.c = p.orig;
            delete p.orig; delete p.hypno; delete p.fresh;
            res.released = true;
        }
    }
    // Суперпозиция: фигуры возвращаются на прежнее место. Если туда встала ходившая фигура, её рубят
    supHits.forEach(({ q, r, c }) => {
        const [pr, pc] = q.prev;
        const occ = board[pr][pc];
        if (occ && occ !== p) return;                        // место занято: суперпозиция ничего не делает
        if (board[r][c] === q) board[r][c] = null;
        board[pr][pc] = q;
        delete q.sup;
        if (occ === p) { res.dead.push(p); res.supKill = true; res.burned = true; }
        res.supBack.push({ q, from: [r, c], to: [pr, pc] });
    });
    return res;
}

/* ---------- Конвейеры и порталы Архитектора: срабатывают в конце каждого хода ---------- */
function applyEffects(b, log, forSide) {      // forSide: проверка шаха глазами этой стороны (чужие скрытые ловушки Хода сурка она не знает)
    if (!G.conv.length && !G.portals.length && !G.hogs.length) return;
    const touched = new Set();
    // Ход сурка: фигура на временной ловушке возвращается туда, откуда пришла (король не страдает).
    // Срабатывает ДО конвейера, иначе конвейер увёл бы фигуру с ловушки.
    const hogStep = () => {
        G.hogs.slice().forEach(h => {
            if (forSide && !(h.visible || h.owner === forSide)) return;
            const q = b[h.r][h.c];
            if (!q) { if (log) h.exempt = null; return; }
            if (q.ghost || kSafe(q) || (h.exempt && q.uid === h.exempt)) return;
            const pv = q.prev;
            if (!pv || b[pv[0]][pv[1]]) return;
            b[pv[0]][pv[1]] = q;
            b[h.r][h.c] = null;
            if (log) {
                if (CONFIG.hogOnce) G.hogs = G.hogs.filter(x => x !== h);
                G.fx.push({ r: h.r, c: h.c, type: 'poof' }, { r: pv[0], c: pv[1], type: 'ghost' });
                addLog('n', q.invis ? '⏳ Ход сурка: невидимая фигура вернулась назад' : `⏳ Ход сурка: ${pieceSym(q)} возвращается с ${sqName(h.r, h.c)} на ${sqName(pv[0], pv[1])}`);
            }
        });
    };
    hogStep();
    // 1. Конвейеры толкают фигуру на себе (и всю колонну перед ней)
    G.conv.map(cv => ({ cv, p: b[cv.r][cv.c] })).filter(x => x.p).forEach(({ cv, p }) => {
        if (b[cv.r][cv.c] !== p || touched.has(p)) return;
        const [dr, dc] = cv.dir;
        const chain = [];
        let r = cv.r, c = cv.c;
        while (inb(r, c) && b[r][c]) { chain.push([r, c]); r += dr; c += dc; }
        if (!inb(r, c) || wallAt(r, c)) return;     // некуда толкать (край или стена): остаются на месте
        for (let i = chain.length - 1; i >= 0; i--) {
            const [cr, cc] = chain[i], q = b[cr][cc];
            b[cr + dr][cc + dc] = q;
            b[cr][cc] = null;
            q.moved = true;
            touched.add(q);
        }
        if (log) G.fx.push({ r: cv.r + dr, c: cv.c + dc, type: 'land' });
    });
    // 2. Порталы: фигуры на концах пары перемещаются на противоположный конец
    const done = new Set();
    G.portals.forEach(pt => {
        if (done.has(pt.id)) return;
        done.add(pt.id);
        const ends = G.portals.filter(x => x.id === pt.id);
        if (ends.length < 2) return;
        const [a, c2] = ends, pa = b[a.r][a.c], pb = b[c2.r][c2.c];
        if (!pa && !pb) return;
        if ((pa && touched.has(pa)) || (pb && touched.has(pb))) return;
        b[a.r][a.c] = pb;
        b[c2.r][c2.c] = pa;
        [pa, pb].forEach(q => { if (q) { q.moved = true; touched.add(q); } });
        if (pa && pa.t === 'p' && c2.r === (pa.c === 'w' ? 0 : N - 1)) pa.noPromo = true;      // перенос порталом на последнюю горизонталь: пешка не превращается
        if (pb && pb.t === 'p' && a.r === (pb.c === 'w' ? 0 : N - 1)) pb.noPromo = true;
        if (log) G.fx.push({ r: a.r, c: a.c, type: 'ghost' }, { r: c2.r, c: c2.c, type: 'ghost' });
    });
    // 3. Ход сурка ещё раз: фигура, которую конвейер или портал поставили на ловушку, тоже возвращается
    hogStep();
}

// Король в безопасности после хода/способности, с учётом срабатывания конвейеров и порталов (nb: копия доски)
// Плитки короткого замыкания: если после хода на плюсе и на минусе стоят фигуры, разряд убьёт их (в том числе защищавшую короля)
function gensDischargeOnBoard(nb) {
    if (typeof G === 'undefined' || !G || !G.gens || !G.gens.length) return;
    const occ = sign => G.gens.filter(g => g.sign === sign && nb[g.r][g.c] && !nb[g.r][g.c].ghost);
    const plus = occ('+'), minus = occ('-');
    if (!plus.length || !minus.length) return;
    [...plus, ...minus].forEach(g => { if (nb[g.r][g.c] && !magicProof(nb, g.r, g.c)) nb[g.r][g.c] = null; });
}

function safeAfter(nb, col) {
    applyEffects(nb, false, col);
    gensDischargeOnBoard(nb);
    if (!allMode(col) && !findKing(nb, col)) return false;      // разряд убил своего короля
    return kingSafe(nb, col, G.fire, true);
}

// Шут знает свои банановые кожуры: фигура, вставшая на неё, съедет на соседнюю клетку (для проверки шаха).
// Кожуры могут идти цепочкой: если фигура съехала на клетку с другой кожурой, она съезжает и с неё, и так до конца.
// Возвращает список кожур, на которых фигура побывала.
function bananaSlideOnBoard(nb, r, c, col, any) {
    const used = [];
    if (typeof G === 'undefined' || !G || !G.bananas || !G.bananas.length) return used;
    for (let step = 0; step < 32; step++) {
        const bn = G.bananas.find(x => !used.includes(x) && x.r === r && x.c === c && (any || x.revealed || x.owner === col || x.owner === 'n'));
        const q = nb[r][c];
        if (!bn || !q || q.c !== col || kSafe(q) || q.ghost || auraProtected(nb, r, c)) return used;      // защита от магии (Очищение и барьер) от кожуры не скользит
        used.push(bn);
        const tr = r + bn.dir[0], tc = c + bn.dir[1];
        if (!(inb(tr, tc) && !nb[tr][tc] && !wallAt(tr, tc))) return used;
        nb[tr][tc] = q; nb[r][c] = null;
        r = tr; c = tc;
    }
    return used;
}

// Ход сурка: фигура, вставшая на ловушку, вернётся на прежнюю клетку (для проверки шаха). any: учитывать и скрытые ловушки
function hogReturnOnBoard(nb, mv, col, any) {
    if (typeof G === 'undefined' || !G || !G.hogs || !G.hogs.length) return false;
    const h = G.hogs.find(x => x.r === mv.tr && x.c === mv.tc && (any || x.visible || x.owner === col));
    const q = nb[mv.tr][mv.tc];
    if (!h || !q || q.c !== col || q.ghost || kSafe(q) || (h.exempt && q.uid === h.exempt) || nb[mv.fr][mv.fc]) return false;
    nb[mv.fr][mv.fc] = q; nb[mv.tr][mv.tc] = null;
    return true;
}

function isLegalMove(b, mv) {
    const col = b[mv.fr][mv.fc].c;
    const nb = cloneBoard(b);
    const res = applyMove(nb, mv, 'q');
    if (res.dead.some(d => d.t === 'k' && !allMode(d.c))) return false;
    bananaSlideOnBoard(nb, mv.tr, mv.tc, col);      // если после съезжания король окажется под шахом, такой ход недоступен
    const hx = hatchSafeExits(nb, mv.tr, mv.tc, col);
    if (hx) return hx.safe.length > 0;      // встав на люк, фигура окажется на другом люке: ход допустим, только если там король в безопасности
    return safeAfter(nb, col);
}

// Потайной люк: куда может выпасть фигура, вставшая на люк (tr, tc), и какие из этих выходов оставляют короля игрока col в безопасности.
// null: люк не срабатывает (нет люка, король, иллюзия, защита или нет свободных люков).
function hatchSafeExits(nb, tr, tc, col) {
    const q = nb[tr] && nb[tr][tc];
    if (!G.hatches || !G.hatches.length || !q || kSafe(q) || auraProtected(nb, tr, tc)) return null;
    if (!G.hatches.some(h => h.r === tr && h.c === tc)) return null;
    const exits = G.hatches.filter(h => !(h.r === tr && h.c === tc) && hatchCellOpen(h.r, h.c, q, nb));
    if (!exits.length) return null;
    const safe = exits.filter(h => {
        const o = nb[h.r][h.c];
        if (o && o.invis && !o.ghost && o.c !== q.c) return true;      // выход на невидимку: ход отменится, король не пострадает
        const b2 = cloneBoard(nb);
        b2[h.r][h.c] = b2[tr][tc]; b2[tr][tc] = null;
        return safeAfter(b2, col);
    });
    return { exits, safe };
}

const legalMovesAt = (b, r, c) => pseudoMoves(b, r, c).filter(m => isLegalMove(b, m));

// Иллюзии в счёт возможных ходов не идут: они не могут снять шах
function anyLegalMove(b, col) {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = b[r][c];
        if (p && p.c === col && !p.ghost && asJester(p, col, () => legalMovesAt(b, r, c)).length) return true;
    }
    return false;
}

// Ходы зомби, которые обязаны рубить
function zombieForced(col) {
    const out = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (!p || p.c !== col || !p.zombie || p.ghost) continue;
        legalMovesAt(G.board, r, c).forEach(m => {
            const t = G.board[m.tr][m.tc];
            if (m.ep || (t && t.c !== p.c && !t.ghost && !t.invis && !supOpen(G.board, t))) out.push(m);   // обязаны рубить только вражеские фигуры
        });
    }
    return out;
}

// Ходы, которые обязан сделать игрок из-за приманки врага (кроме королевских)
function lureForced(col) {
    const out = [];
    if (!G.lureCells.length && !G.board.some(row => row.some(p => p && p.lure))) return out;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (!p || p.c !== col || kSafe(p) || p.ghost) continue;
        legalMovesAt(G.board, r, c).forEach(m => {
            const t = m.ep ? G.board[m.pr][m.pc] : G.board[m.tr][m.tc];
            const onPiece = t && t.lure && t.lure !== col;
            const onCell = G.lureCells.some(l => l.r === m.tr && l.c === m.tc && l.owner !== col);
            if (onPiece || onCell) out.push(m);
        });
    }
    return out;
}

function computeForced(col) {
    const z = G.noZForce ? [] : zombieForced(col);
    const l = lureForced(col);
    let out;
    if (z.length && l.length) {
        const both = z.filter(m => l.some(x => sameMove(x, m)));
        out = both.length ? both : z;
    } else out = z.length ? z : l;
    G.forcedKind = z.length ? 'zombie' : l.length ? 'lure' : null;
    return out;
}

/* =====================================================================
   ИЛЛЮЗИИ
   ===================================================================== */
function findGhost(pair) {
    if (pair == null) return null;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (p && p.ghost && p.pair === pair) return { r, c, p };
    }
    return null;
}
function findOriginal(pair) {
    if (pair == null) return null;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (p && !p.ghost && p.pair === pair) return { r, c, p };
    }
    return null;
}

// Вражеская пешка упирается в клетку (или может прыгнуть на неё двойным ходом)
function pawnFrontThreat(b, r, c, enemy) {
    const d = enemy === 'w' ? -1 : 1, start = enemy === 'w' ? N - 2 : 1;
    const p1 = inb(r - d, c) ? b[r - d][c] : null;
    if (p1 && p1.t === 'p' && p1.c === enemy && !p1.frozen && !p1.ghost) return true;
    if (inb(r - 2 * d, c)) {
        const p2 = b[r - 2 * d][c];
        if (p2 && p2.t === 'p' && p2.c === enemy && !p2.frozen && !p2.ghost && r - 2 * d === start && (!b[r - d][c] || passThru(b[r - d][c], enemy, r - d, c))) return true;
    }
    return false;
}

/* ---------- Невидимые фигуры Самурая (Фукаши) ---------- */
// Почему фигура на клетке должна стать видимой (или null)
// Клетки, куда сапог может пойти только рубкой (направление есть в атаке, но нет в ходьбе): как диагональ у пешки
function robCaptureOnlyCells(b, r, c, p) {
    const rb = robNow(p), out = [];
    if (!rb || rb.kind === 'wing') return out;
    const hasWalk = d => (rb.walk || []).some(w => w[0] === d[0] && w[1] === d[1]);
    (rb.atk || []).forEach(d => {
        if (hasWalk(d)) return;
        rayWalk(b, r, c, d[0], d[1], (rr, cc, t, path) => {
            if (path.length >= rb.ar) return true;
            out.push([rr, cc]);
            return !!(t && !t.ghost && !passThru(t, p.c, rr, cc) && !supOpen(b, t));
        });
    });
    return out;
}
function invisReason(b, r, c) {
    const p = b[r][c], enemy = other(p.c);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const q = b[i][j];
        if (q && q.c === enemy && q.t === 'p' && !q.ghost && !(q.frozen > 0) && !(q.snared > 0) &&
            attackSquares(b, i, j).some(([x, y]) => x === r && y === c)) return 'ей угрожает пешка';
        if (q && q.c === enemy && q.t === 'x' && q.rob && !q.ghost && !(q.frozen > 0) && !(q.snared > 0) &&
            robCaptureOnlyCells(b, i, j, q).some(([x, y]) => x === r && y === c)) return 'ей угрожает рубка робота';      // робот может встать на её клетку только рубкой
    }
    if (G.ep && p.t === 'p' && G.ep.pr === r && G.ep.pc === c) {      // пешку можно взять на проходе: невидимость рассеивается
        for (const dc of [-1, 1]) {
            const q = inb(r, c + dc) ? b[r][c + dc] : null;
            if (q && q.t === 'p' && q.c === enemy && !q.ghost && !(q.frozen > 0) && !(q.snared > 0)) return 'её можно взять на проходе';
        }
    }
    const k = findKing(b, enemy);
    if (k && !(p.frozen > 0) && !(p.snared > 0) && attackSquares(b, r, c).some(([x, y]) => x === k[0] && y === k[1])) return 'шах';
    return null;
}

function revealPiece(r, c, why, probe) {
    const p = G.board[r][c];
    if (p.lie) { revealLie(r, c); return; }
    delete p.invis;
    if (p.fog) p.fogSeen = true;       // фигура в дыму раскрыта и остаётся видимой, пока не сходит
    else if (probe) p.fukashiHeld = true;      // раскрыта попыткой поставить плитку: после её хода Фукаши снова скроет её
    if (p.uid) G.log.forEach(e => { if (e.hid === p.uid) { e.text = e.real + ' 🥷'; delete e.hid; delete e.real; } });
    G.fx.push({ r, c, type: 'ghost' });
    sfx('poof');
    addLog('n', `🥷 ${pieceSym(p)} на ${sqName(r, c)} стала видимой (${why})`);
}

function checkInvis() {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (!p || !p.invis) continue;
        const why = invisReason(G.board, r, c);
        if (why) revealPiece(r, c, why);
    }
}

// Невидимая вражеская фигура, из-за которой ход d был бы незаконным (связка). Иначе null
function pinnerOf(p, d) {
    try {
        const nb = cloneBoard(G.board);
        applyMove(nb, d, 'q');
        const k = findKing(nb, p.c);
        if (!k) return null;
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
            const q = nb[i][j];
            if (q && q.c === other(p.c) && q.invis && !q.ghost && !(q.frozen > 0) && !(q.snared > 0) &&
                attackSquares(nb, i, j).some(([x, y]) => x === k[0] && y === k[1])) return [i, j];
        }
    } catch (e) { /* ход нельзя промоделировать: связки нет */ }
    return null;
}

// Пешка попыталась «срубить» вражескую иллюзию: она рассеивается, ход не тратится
function bumpGhost(mv) {
    if (!G.sel) return;
    const sr = G.sel.r, sc = G.sel.c, g = G.board[mv.tr][mv.tc];
    if (!g || !g.ghost) return;
    vanishGhost(mv.tr, mv.tc, 'в неё упёрлась пешка');
    G.sel = { r: sr, c: sc };
    G.moves = selectableMoves(sr, sc);
    render();
}

// Игрок упёрся в невидимку (пешка идёт прямо на неё или связанная фигура пытается сойти): она раскрывается, ход не тратится
function bumpInvis(mv) {
    if (!G.sel) return;
    const sr = G.sel.r, sc = G.sel.c, p = G.board[sr][sc];
    let tgt = null, why = '';
    if (mv.pin) { tgt = mv.pin; why = p && p.t === 'k' ? 'король попытался встать под её удар' : 'фигура, которую она связывала, попыталась сойти'; }
    else if (mv.blk && p && p.t === 'p') { tgt = mv.blk; why = 'в неё упёрлась пешка'; }
    if (!tgt) return;
    const q = G.board[tgt[0]][tgt[1]];
    if (!q || !q.invis || q.c === p.c) return;
    revealPiece(tgt[0], tgt[1], why);
    G.sel = { r: sr, c: sc };
    G.moves = selectableMoves(sr, sc);
    render();
}

// Вид ходов для игрока: невидимые фигуры «прозрачны». Ходы сквозь них показываются,
// но по факту ведут в рубку невидимой фигуры (врагом) или не работают (своей фигурой)
function applyInvisView(p, r, c, mv) {
    if (!G.board.some(row => row.some(q => q && q.invis))) return mv;
    const ab = G.board.map(row => row.map(q => (q && !(q.invis && q !== p) ? { ...q } : null)));
    const disp = legalMovesAt(ab, r, c);
    const shown = new Set(), out = [];
    disp.forEach(d => {
        const real = mv.find(m => m.tr === d.tr && m.tc === d.tc);
        if (real) { shown.add(real); return; }
        const blk = moveCells(d).find(([rr, cc]) => { const q = G.board[rr][cc]; return q && q.invis && q !== p; });
        if (!blk) {
            const pin = pinnerOf(p, d);      // фигуру связывает невидимка, а королю она грозит клетке (король её не «видит» и пытается туда встать)
            if (pin) out.push({ ...d, decoy: true, redirect: null, pin });
            return;
        }
        const red = mv.find(m => m.tr === blk[0] && m.tc === blk[1]) || null;
        out.push({ ...d, decoy: true, redirect: red, blk });
    });
    mv.forEach(m => { if (!shown.has(m)) m.hidden = true; });
    return mv.concat(out);
}

// Король врага может безопасно срубить фигуру на клетке (её не прикрывают)
function kingThreat(b, r, c, col) {
    const enemy = other(col), k = findKing(b, enemy);
    if (!k || Math.abs(k[0] - r) > 1 || Math.abs(k[1] - c) > 1) return false;
    const kp = b[k[0]][k[1]];
    if (kp.frozen > 0 || kp.snared > 0) return false;
    const t = b[r][c];
    if (t && t.shield) return false;
    return !isAttacked(b, r, c, col);
}

// Иллюзия «грозит» королю (шах или клетки рядом) только внешне: реальные фигуры эти клетки не прикрывают
// Иллюзия, которая «шахует» короля, рассеивается. Клетки вокруг короля она лишь визуально закрывает (см. ghostBlockers): король может туда встать, и тогда иллюзия рассеется
function ghostExposed(b, gr, gc, col) {
    if (allMode(other(col))) return false;
    const k = findKing(b, other(col));
    if (!k || !b[gr][gc]) return false;
    return attackSquares(b, gr, gc).some(([x, y]) => x === k[0] && y === k[1]) && !isAttacked(b, k[0], k[1], col);
}

// Иллюзии цвета col, которые визуально прикрывают клетку (r, c)
function ghostBlockers(b, col, r, c) {
    const out = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const g = b[i][j];
        if (g && g.ghost && !g.fake && g.c === col && attackSquares(b, i, j).some(([x, y]) => x === r && y === c)) out.push([i, j]);
    }
    return out;
}

// Почему иллюзия рассеивается прямо сейчас (или null), почти как у невидимости:
// шах оригиналом или двойником, угроза вражеской пешки оригиналу или двойнику.
// (Король, вставший под шах двойника, и фигуры, прошедшие сквозь двойника, рассеивают его в момент хода.)
function ghostReason(b, gr, gc, or, oc, col) {
    const enemy = other(col);
    const pawnHits = (r, c) => {
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
            const q = b[i][j];
            if (q && q.c === enemy && q.t === 'p' && !q.ghost && !(q.frozen > 0) && !(q.snared > 0) &&
                attackSquares(b, i, j).some(([x, y]) => x === r && y === c)) return true;
        }
        return false;
    };
    if (pawnHits(gr, gc)) return 'пешка угрожает двойнику';
    if (pawnHits(or, oc)) return 'пешка угрожает оригиналу';
    const og0 = b[or][oc];
    // Иллюзия короля (Двойное зрение) в партии с матом: если королю нет шаха, значит, это копия, поэтому она рассеивается при любой угрозе ей или королю
    if (og0 && og0.t === 'k' && !allMode(col)) {
        if (isAttacked(b, gr, gc, enemy, true) || isAttacked(b, or, oc, enemy, true) || pawnFrontThreat(b, gr, gc, enemy) || kingThreat(b, gr, gc, col) || kingThreat(b, or, oc, col)) return 'ей что-то угрожало';
    }
    if (!allMode(enemy)) {
        const k = findKing(b, enemy), og = b[or][oc];
        if (k && og && !(og.frozen > 0) && !(og.snared > 0) && attackSquares(b, or, oc).some(([x, y]) => x === k[0] && y === k[1])) return 'оригинал даёт шах';
        if (ghostExposed(b, gr, gc, col)) return 'двойник даёт шах';
    }
    return null;
}
const ghostThreatened = (b, gr, gc, or, oc, col) => !!ghostReason(b, gr, gc, or, oc, col);

// Можно ли поставить иллюзию фигуры p на клетку (br, bc), если оригинал стоит на (or, oc)
function ghostViable(b, br, bc, p, or, oc) {
    if (b[br][bc] || burnAt(br, bc)) return false;
    const tmp = cloneBoard(b);
    tmp[br][bc] = { ...p, ghost: true, pair: -1, moved: true };
    return !ghostThreatened(tmp, br, bc, or, oc, p.c);
}

function vanishGhost(r, c, reason, silent) {
    const g = G.board[r][c];
    if (!g || !g.ghost) return;
    const o = findOriginal(g.pair);
    if (o) delete o.p.pair;
    G.board[r][c] = null;
    G.fx.push({ r, c, type: 'poof' });
    sfx('poof');
    if (!silent) addLog('n', `🎭 Иллюзия на ${sqName(r, c)} рассеялась (${reason})`);
}

// Двойник исчезает, если оригинал пропал или сработало одно из условий рассеивания (см. ghostReason)
function checkIllusions() {
    // две иллюзии разных цветов: если одна угрожает другой, рассеиваются обе
    const gs = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const g = G.board[r][c];
        if (g && g.ghost && !g.fake) gs.push({ r, c, g });
    }
    const clash = new Set();
    gs.forEach(a => {
        const hit = attackSquares(G.board, a.r, a.c);
        gs.forEach(b2 => {
            if (b2.g.c !== a.g.c && hit.some(([x, y]) => x === b2.r && y === b2.c)) { clash.add(a.r + ',' + a.c); clash.add(b2.r + ',' + b2.c); }
        });
    });
    clash.forEach(k => { const [r, c] = k.split(',').map(Number); vanishGhost(r, c, 'две иллюзии столкнулись'); });
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const g = G.board[r][c];
        if (!g || !g.ghost || g.fake) continue;
        const o = findOriginal(g.pair);
        if (!o || o.p.c !== g.c) vanishGhost(r, c, 'оригинал исчез');
        else { const why = ghostReason(G.board, r, c, o.r, o.c, g.c); if (why) vanishGhost(r, c, why); }
    }
}

// Варианты для способности «Иллюзия»: куда пойдёт оригинал (A) и куда встанет двойник (B).
// Без дополнительных запретов: если двойник встанет под угрозу, он просто рассеется (это риск игрока).
function illusionOptions(r, c, first) {
    const b = G.board, p = b[r][c], res = [];
    if (!p || p.ghost || p.pair || p.frozen || p.snared || kSafe(p) || p.orig || p.invis) return res;
    const touchesGhost = m => moveCells(m).some(([rr, cc]) => b[rr][cc] && b[rr][cc].ghost);
    const plain = m => !m.promo && !m.ep && !m.castle && !touchesGhost(m);
    const empties = pseudoMoves(b, r, c).filter(m => plain(m) && !b[m.tr][m.tc]);
    const moves = legalMovesAt(b, r, c).filter(plain);
    for (const A of moves) {
        const Bs = empties.filter(B => !(B.tr === A.tr && B.tc === A.tc));
        if (Bs.length) {
            res.push({ A, Bs });
            if (first) return res;
        }
    }
    return res;
}

// ZA WARUDO: это рубка? (невидимую фигуру и свою иллюзию не считаем, чтобы не выдавать их)
function zwCapture(b, m) {
    if (m.ep) return true;
    const t = b[m.tr][m.tc], p = b[m.fr][m.fc];
    return !!(t && !t.invis && !(t.ghost && p && t.c === p.c));
}

// Даёт ли ход шах (в том числе вскрытый) вражескому королю
function givesCheck(b, mv) {
    const p = b[mv.fr][mv.fc], nb = cloneBoard(b);
    applyMove(nb, mv, 'q');
    return kingAttacked(nb, other(p.c));
}

// Ходы выбранной фигуры в обычном ходе (иллюзии не должны ходить под удар)
function selectableMoves(r, c) {
    const p = G.board[r][c];
    if (G.archUsed) return [];             // Архитектор после способности не ходит фигурой
    let mv = legalMovesAt(G.board, r, c);
    if (p.ghost) {
        const o = findOriginal(p.pair);
        mv = mv.filter(m => {
            if (!o) return false;
            const nb = cloneBoard(G.board);
            applyMove(nb, m, 'q');
            if (!nb[m.tr][m.tc]) return false;       // погибла бы на опасной клетке
            return !ghostThreatened(nb, m.tr, m.tc, o.r, o.c, p.c);
        });
    }
    if (G.forced.length) mv = mv.filter(m => G.forced.some(f => sameMove(f, m)));
    // ZA WARUDO: первым ходом нельзя ни шаховать, ни рубить
    if (G.bonus && G.bonus.kind === 'zw' && G.bonus.step === 1) mv = mv.filter(m => !givesCheck(G.board, m) && !zwCapture(G.board, m));
    // доп. ход от Жатвы: цепочки из жатвы нет
    if (G.bonus) mv = mv.filter(m => { const t = G.board[m.tr][m.tc]; return !(t && t.c === G.turn); });
    // ходы сквозь иллюзию (свою или чужую) и на её клетку доступны, но не подсвечиваются: визуально иллюзия мешает как настоящая фигура
    // Исключение: вражеская иллюзия на конечной клетке выглядит как фигура, которую можно рубить, и подсвечивается красным
    // (иначе её вычислить по подсказкам); пешка прямо на неё не рубит, поэтому такой ход не подсвечивается
    mv.forEach(m => {
        const cells = moveCells(m), last = cells.length - 1;
        m.hidden = cells.some(([rr, cc], i) => {
            const g = G.board[rr][cc];
            if (!g || !g.ghost || g === p || !(g.c === p.c || !p.ghost)) return false;
            if (i === last && g.c !== p.c && !(p.t === 'p' && m.tc === m.fc)) return false;
            return true;
        });
    });
    // Пешка «рубит» вражескую иллюзию по диагонали: на деле хода нет, иллюзия рассеивается, ход не тратится (как упор в невидимку)
    if (p.t === 'p' && !p.ghost) {
        const d = p.c === 'w' ? -1 : 1;
        [-1, 1].forEach(dc => {
            const tr = r + d, tc = c + dc;
            if (!inb(tr, tc)) return;
            const g = G.board[tr][tc];
            if (!g || !g.ghost || g.c === p.c) return;
            const nb = cloneBoard(G.board);
            nb[tr][tc] = { ...g, ghost: false, pair: undefined };
            let ok = false;
            try { ok = isLegalMove(nb, { fr: r, fc: c, tr, tc }); } catch (e) { ok = false; }
            if (ok && !mv.some(m => m.tr === tr && m.tc === tc)) mv.push({ fr: r, fc: c, tr, tc, ghostBump: true });
        });
    }
    // король: клетки под визуальной угрозой вражеской иллюзии не подсвечиваются (выглядят закрытыми), но встать туда можно: иллюзия тогда рассеется
    if (p.t === 'k' && !p.ghost) mv.forEach(m => { if (!m.castle && ghostBlockers(G.board, other(p.c), m.tr, m.tc).length) m.hidden = true; });
    return applyInvisView(p, r, c, mv);
}

/* =====================================================================
   ЗАМЕШАТЕЛЬСТВО (Экстрасенс)
   ===================================================================== */
// Варианты: первый ход m1 вражеской фигуры и список вторых ходов (без рубки)
function confusionOptions(r, c, first) {
    const b = G.board, p = b[r][c], res = [];
    if (!p || p.ghost || kSafe(p) || p.frozen > 0 || p.snared > 0) return res;
    const col = other(p.c);                       // тот, кто применяет способность
    const quiet = (bd, rr, cc) => pseudoMoves(bd, rr, cc).filter(m => !m.promo && !m.castle && !m.ep && !bd[m.tr][m.tc]);
    for (const m1 of quiet(b, r, c)) {
        const nb = cloneBoard(b);
        if (applyMove(nb, m1, 'q').burned) continue;
        if (!safeAfter(cloneBoard(nb), col)) continue;      // фигура на самом деле встанет на эту клетку: ваш король не должен оказаться под боем (проверка на копии, плитки сдвигают фигуры)
        const seconds = quiet(nb, m1.tr, m1.tc).filter(m2 => {
            const nb2 = cloneBoard(nb);
            if (applyMove(nb2, m2, 'q').burned) return false;
            return safeAfter(nb2, col);
        });
        if (seconds.length) {
            res.push({ m1, seconds });
            if (first) return res;
        }
    }
    return res;
}

/* =====================================================================
   ФРАНКЕНШТЕЙН
   ===================================================================== */
function eatApply(board, r, c, tr, tc) {
    const a = board[r][c], v = board[tr][tc];
    const x = [...new Set([...(a.x || []), v.t, ...(v.x || [])])].filter(t => t !== a.t);
    board[r][c] = null;
    a.x = x;
    a.moved = true;
    a.shield = a.shield || v.shield;
    a.zombie = a.zombie || v.zombie;
    a.prev = [r, c];
    board[tr][tc] = a;
}

function frankTargets(r, c) {
    const b = G.board, p = b[r][c], out = [];
    if (!p || p.ghost || p.frozen || p.snared || kSafe(p) || p.t === 'p' || p.t === 'u' || p.orig) return out;
    const seen = new Set();
    moveTypes(p).forEach(tp => lineSquares(b, r, c, tp).forEach(([tr, tc]) => {
        const t = b[tr][tc], k = tr * N + tc;
        if (seen.has(k) || !t || t.ghost || t.c !== p.c || t.frozen || kSafe(t) || t.t === 'p' || t.t === 'x' || t.t === 'u' || t.orig) return;
        seen.add(k);
        const nb = cloneBoard(b);
        eatApply(nb, r, c, tr, tc);
        if (safeAfter(nb, p.c)) out.push([tr, tc]);
    }));
    return out;
}

/* =====================================================================
   СПАСЕНИЕ (Паладин)
   ===================================================================== */
const ownHalf = col => Array.from({ length: Math.floor(N / 2) }, (_, k) => (col === 'w' ? N - 1 - k : k));
const ownThree = col => Array.from({ length: 3 }, (_, k) => (col === 'w' ? N - 1 - k : k));      // первые три линии стороны

function rescueDests(r, c) {
    const b = G.board, p = b[r][c], col = p.c, out = [], home = col === 'w' ? N - 1 : 0;
    (p.t === 'p' ? ownHalf(col).filter(x => x !== home) : [home]).forEach(rr => {
        for (let cc = 0; cc < N; cc++) {
            if (b[rr][cc] && !hiddenUnknown(b[rr][cc], rr, cc, col)) continue;
            if (!kSafe(p) && burnAt(rr, cc)) continue;
            const nb = cloneBoard(b);
            nb[rr][cc] = nb[r][c];
            nb[r][c] = null;
            if (safeAfter(nb, col)) out.push([rr, cc]);
        }
    });
    return out;
}

/* =====================================================================
   СПОСОБНОСТИ: допустимые цели
   ===================================================================== */
function nearOwn(b, r, c, col) {
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const rr = r + dr, cc = c + dc;
        if (!inb(rr, cc)) continue;
        const p = b[rr][cc];
        if (p && p.c === col && !p.ghost) return true;
    }
    return false;
}

// Дальность стрелы и огненного шара всегда полная (как в начале партии)
const rangeFor = (col, base) => base;

// Клетки, куда можно навести стрелу из короля в радиусе range
function arrowCells(col, range, ignoreFrozen) {
    const b = G.board, k = findKing(b, col), cells = [];
    if (!k) return cells;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        if (Math.max(Math.abs(r - k[0]), Math.abs(c - k[1])) > range) continue;
        if (magicProof(b, r, c, col, ignoreFrozen)) continue;
        cells.push([r, c]);
    }
    return cells;
}

/* ---------- Архитектор: вспомогательные функции ---------- */
// VIEWER: чьими глазами смотрим (внутри abilityCells и onModeCell). Вражеская невидимка для него выглядит как свободная клетка
let VIEWER = null;
// Для заводных челюстей годится любая пустая клетка, в том числе с плиткой или порталом
const isEmptyCell = (r, c) => !G.board[r][c] || (VIEWER && hiddenUnknown(G.board[r][c], r, c, VIEWER));
const isFreeCell = (r, c) => !wallAt(r, c) && (!G.board[r][c] || (VIEWER && hiddenUnknown(G.board[r][c], r, c, VIEWER))) && !burnAt(r, c) && !G.portals.some(x => x.r === r && x.c === c) && !G.conv.some(x => x.r === r && x.c === c) &&
    !G.gens.some(x => x.r === r && x.c === c) && !G.virus.some(x => x.r === r && x.c === c) && !G.vines.some(x => x.r === r && x.c === c) &&
    !G.rituals.some(x => x.r === r && x.c === c) && !(G.hatches || []).some(x => x.r === r && x.c === c) && !(G.chargers || []).some(x => x.r === r && x.c === c);

// Клетка под портал: пустая, без стены, огня и другого портала; другие плитки (конвейер, люк, зарядка и т. д.) не мешают
const isPortalCell = (r, c) => !wallAt(r, c) && (!G.board[r][c] || (VIEWER && hiddenUnknown(G.board[r][c], r, c, VIEWER))) && !burnAt(r, c) && !G.portals.some(x => x.r === r && x.c === c);

// Порталы: одновременно две пары, при создании третьей самая старая исчезает
function portalsWith(col, a, b2, id) {
    const ids = [...new Set(G.portals.filter(x => x.owner === col).map(x => x.id))].sort((x, y) => x - y);
    const drop = ids.length >= 2 ? ids.slice(0, ids.length - 1) : [];
    return G.portals.filter(x => !drop.includes(x.id)).concat([{ r: a[0], c: a[1], id, owner: col }, { r: b2[0], c: b2[1], id, owner: col }]);
}

// Проверка: король в безопасности после временного изменения (doFn применяет, undoFn откатывает)
function structSafe(col, doFn, undoFn) {
    doFn();
    try { return safeAfter(cloneBoard(G.board), col); } finally { undoFn(); }
}

function conveyorDirs(r, c, col) {
    return ORTH.filter(([dr, dc]) => inb(r + dr, c + dc) &&
        structSafe(col, () => G.conv.push({ r, c, dir: [dr, dc], owner: col }), () => G.conv.pop()));
}

function portalSafe(a, b2, col) {
    const old = G.portals;
    return structSafe(col,
        () => { G.portals = portalsWith(col, a, b2, -1); },
        () => { G.portals = old; });
}

function portalPartners(a, col, first) {
    const out = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        if ((r === a[0] && c === a[1]) || !isPortalCell(r, c)) continue;
        if (portalSafe(a, [r, c], col)) { out.push([r, c]); if (first) return out; }
    }
    return out;
}

// Перемещать можно только плитки и порталы (ловушки, огонь и метки не двигаются). Новые плитки добавлять сюда
const TILE_KEYS = ['conv', 'gens', 'virus', 'vines', 'rituals', 'portals', 'burn', 'hatches', 'chargers'];
function cellProps(r, c) {
    return { tiles: TILE_KEYS.flatMap(k => G[k].filter(x => x.r === r && x.c === c)) };
}
const hasProps = pr => pr.tiles.length > 0;

// Переносит все особые свойства клетки на другую, возвращает функцию отката
function moveProps(from, to) {
    const pr = cellProps(from[0], from[1]);
    const items = pr.tiles;
    items.forEach(o => { o.r = to[0]; o.c = to[1]; });
    return () => items.forEach(o => { o.r = from[0]; o.c = from[1]; });
}

function relocateDests(r, c, col, first) {
    const out = [];
    for (let rr = 0; rr < N; rr++) for (let cc = 0; cc < N; cc++) {
        if ((rr === r && cc === c) || !isFreeCell(rr, cc) || burnAt(rr, cc) || G.fire.some(f => f.r === rr && f.c === cc) || G.lureCells.some(x => x.r === rr && x.c === cc)) continue;   // только СВОБОДНЫЕ клетки
        let undo = null;
        if (structSafe(col, () => { undo = moveProps([r, c], [rr, cc]); }, () => undo())) {
            out.push([rr, cc]);
            if (first) return out;
        }
    }
    return out;
}

// Пассивка Охотника: цель в пределах 3 шагов от короля (шаг = на клетку по вертикали или горизонтали)
function aimCells(col) {
    const b = G.board, k = findKing(b, col), cells = [];
    if (!k) return cells;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const dr = Math.abs(r - k[0]), dc = Math.abs(c - k[1]);
        if (dr + dc > 3) continue;      // 3 шага по клеткам (вперёд/назад/вбок), то есть ромб вокруг короля
        if (magicProof(b, r, c)) continue;
        cells.push([r, c]);
    }
    return cells;
}

// ===== Невидимые фигуры и способности-размещения =====
// Невидимая вражеская фигура для игрока col выглядит как пустая клетка, но мешает: попытка поставить туда фигуру её раскрывает (ход не тратится)
const hiddenFor = (p, col) => !!p && !!p.invis && p.c !== col && !p.ghost;
// Клетку, где фигура стала невидимой стоя на месте, враг знает (последний раз видел её именно там): прицелиться туда плиткой или ловушкой нельзя.
// Если фигура двигалась в невидимости или шагнула в туман, её место неизвестно, и туда целиться можно (с раскрытием при подтверждении).
const knownSpot = (p, r, c) => !!p && !!p.seenAt && p.seenAt[0] === r && p.seenAt[1] === c;
const hiddenUnknown = (p, r, c, col) => hiddenFor(p, col) && !knownSpot(p, r, c);
function refreshSeen() {      // запоминаем, где враг видел каждую фигуру в последний раз
    if (!G || !G.board) return;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (!p) continue;
        if (!hiddenFor(p, other(p.c))) p.seenAt = [r, c];
        else if (p.seenAt && (p.seenAt[0] !== r || p.seenAt[1] !== c)) p.seenAt = null;      // ушла со знакомой клетки: место теряется, возвращение его не вернёт
    }
}

// Доска глазами игрока col: вражеские невидимки исчезли, вражеские иллюзии выглядят настоящими угрозами
function visionBoard(nb, col) {
    const vb = cloneBoard(nb);
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = vb[r][c];
        if (!p || p.c === col) continue;
        if (p.invis) vb[r][c] = null;
        else if (p.ghost) vb[r][c] = { ...p, ghost: false };
    }
    return vb;
}
// real: безопасно на самом деле. vis: безопасно на вид (игрок видит только видимое и принимает иллюзии за настоящие фигуры)
const placeVerdict = (nb, col) => ({ real: safeAfter(cloneBoard(nb), col), vis: safeAfter(visionBoard(nb, col), col) });

// Вызывается перед способностью, которая ставит фигуру на (r,c). build(nb) выполняет постановку на копии доски.
// Невидимка раскрывается, если на её клетку пытаются поставить фигуру. Угроза от невидимки раскрывает её только когда ставят КОРОЛЯ (isKing, Кагэватари).
// true — действие перехвачено, ход не тратится
// Попытка поставить плитку, ловушку или фигуру на клетку с невидимой вражеской фигурой (туман, Фукаши):
// фигура не раскрывается, в журнал пишется, что там кто-то оказался, и на этом ходу туда больше пробовать нельзя.
// «Ход — это ложь» работает по-старому: попытка раскрывает фигуру.
function probeCell(r, c, col) {
    const p = G.board[r][c];
    if (!p || !hiddenFor(p, col) || p.lie || (G.probed && G.probed.includes(r + ',' + c))) return false;
    G.board[r][c] = null;
    try { return isFreeCell(r, c); } finally { G.board[r][c] = p; }
}
function probeInvis(r, c, why) {
    const p = G.board[r][c];
    if (!p) return;
    if (p.lie) { revealPiece(r, c, why, true); return; }
    if (!G.probed) G.probed = [];
    G.probed.push(r + ',' + c);
    p.seenAt = [r, c];
    const me = G.turn;
    G.log.push({ c: me, text: `🔎 На ${sqName(r, c)} оказалась фигура: ${why}. Попытка не удалась, невидимость сохраняется`, n: logNo(), only: me });
    sfx('trap');
}

// Гадалка: предсказания на фигурах и ловушки
function predStep() {      // в начале хода: у кого срок предсказания вышел, того настоящее предсказание убивает
    const due = [];
    G.board.forEach((row, r) => row.forEach((p, c) => { if (p && p.preds && p.preds.some(x => x.left <= 0)) due.push({ r, c, p }); }));
    orderVictims(due).forEach(({ r, c }) => {
        const p = G.board[r][c];
        if (!p || !p.preds) return;
        const done = p.preds.filter(x => x.left <= 0);
        p.preds = p.preds.filter(x => x.left > 0);      // предсказания стакаются: у каждого свой счётчик
        if (!p.preds.length) delete p.preds;
        for (const pr of done) {
            if (!pr.real) { addLog('n', `🔮 Предсказание на ${sqName(r, c)} рассеялось: оно было фальшивым`); continue; }
            if (p.ghost) { vanishGhost(r, c, 'предсказание'); return; }
            if (magicProof(G.board, r, c)) { addLog('n', `🔮 Предсказание на ${sqName(r, c)}: цель неуязвима для магии`); continue; }
            const dp = guardSwap(r, c) || p;
            G.board[r][c] = null;
            toGrave(dp);
            G.fx.push({ r, c, type: 'boom' });
            sfx('boom');
            addLog('n', `🔮 Предсказание сбылось: ${pieceSym(dp)} на ${sqName(r, c)} погибает`);
            return;      // фигура уже погибла, остальные предсказания на ней не нужны
        }
    });
}
function sweepOmens() {      // ловушки Гадалки: вставшая на клетку фигура получает предсказание (настоящее или фальшивое)
    if (!G.omens || !G.omens.length) return;
    G.omens = G.omens.filter(o => {
        const p = G.board[o.r][o.c];
        if (!p || kSafe(p) || p.ghost) return true;
        if (auraProtected(G.board, o.r, o.c)) { addLog('n', '✴ Фигура под защитой от магии уничтожает ловушку'); return false; }
        p.preds = (p.preds || []).concat([{ by: o.owner, left: CONFIG.predTurns + (G.turn === o.owner ? 1 : 0), real: o.real }]);
        if (p.c !== o.owner && o.total - o.left < CONFIG.omenRefreshTurns && G.cd[o.owner] && G.cd[o.owner][o.key] > 0) {      // враг наступил в первые ходы ловушки: её способность перезаряжена
            G.cd[o.owner][o.key] = 0;
            G.log.push({ c: o.owner, text: '🍀 Ловушка сработала в первые ходы: способность готова снова', n: logNo(), only: o.owner });
        }
        if (!p.invis) G.fx.push({ r: o.r, c: o.c, type: 'cast' });
        sfx('trap');
        addLog('n', p.invis ? '🔮 Невидимая фигура наступает на ловушку и получает предсказание' : `🔮 ${pieceSym(p)} наступает на ловушку на ${sqName(o.r, o.c)} и получает предсказание`);
        return false;
    });
}
function doOpenbook(r, c) {      // пассивка Гадалки: тайная догадка, какой фигурой походит враг
    const col = G.turn, p = G.board[r][c];
    G.guess = { by: col, uid: uidOf(p) };
    G.cd[col].openbook = cdOf(col, 'openbook');
    sfx('cast');
    G.log.push({ c: col, text: '📖 Как открытая книга: догадка сделана втайне (ход не потрачен)', n: logNo(), only: col });
    G.mode = null; G.sel = null; G.moves = [];
    render();
}
function guardPlacement(col, r, c, build, isKing) {
    const b = G.board, occ = b[r][c];
    if (hiddenFor(occ, col)) { probeInvis(r, c, 'туда попытались встать'); return true; }
    const nb = cloneBoard(b);
    build(nb);
    if (safeAfter(cloneBoard(nb), col)) return false;
    if (!isKing) return true;          // у обычных фигур угроза ничего не раскрывает
    const k = findKing(nb, col);
    if (k) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const q = nb[i][j];
        if (!hiddenFor(q, col) || q.frozen > 0 || q.snared > 0) continue;
        if (attackSquares(nb, i, j).some(([x, y]) => x === k[0] && y === k[1])) revealPiece(i, j, 'ей встали под угрозу');
    }
    return true;          // небезопасное действие не выполняем в любом случае
}
// Иллюзия для способностей считается той же фигурой: цель-оригинал получает эффект, а его двойник рассеивается; цель-двойник тратит способность и просто рассеивается
function dropGhostOn(nb, r, c) {
    const p = nb[r][c];
    if (!p || !p.pair || p.ghost) return;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const g = nb[i][j]; if (g && g.ghost && g.pair === p.pair) nb[i][j] = null; }
    delete p.pair;
}
function withBoardTemp(nb, fn) { const sv = G.board; G.board = nb; try { return fn(); } finally { G.board = sv; } }
const GHOST_TARGET_KEYS = ['prediction', 'charlatan', 'shield', 'rescue', 'guardian', 'purify', 'bumpuku', 'phase', 'fukashi', 'superposition', 'scream', 'freeze', 'hypnosis', 'confusion', 'assistant', 'hocus', 'soulmates', 'lie'];
function ghostIntercept(r, c) {
    const m = G.mode, t = m.type, p = G.board[r][c];
    if (!p || !GHOST_TARGET_KEYS.includes(t)) return false;
    if (m.stage && m.stage !== 'piece' && !(t === 'hocus' || t === 'soulmates')) return false;      // клетка назначения, а не цель
    if (p.ghost) {
        vanishGhost(r, c, 'это была иллюзия', true);
        const A = ABILITIES[t];
        finishAbility(t, `${A.icon} ${A.name} по ${sqName(r, c)}: цель оказалась иллюзией и рассеялась`);
        return true;
    }
    if (p.pair) { const gi = findGhost(p.pair); if (gi) vanishGhost(gi.r, gi.c, 'способность подействовала на оригинал'); }
    return false;
}
function cancelAbilityMode() { G.mode = null; G.sel = null; G.moves = []; render(); }

// t — запись из сброса {t, x} для воскрешения и зомби; first — достаточно найти одну цель
// Стена не может быть целью ни одной способности
function abilityCells(key, col, t, first) {
    const out = abilityCellsRaw(key, col, t, first);
    return Array.isArray(out) ? out.filter(([r, c]) => !wallAt(r, c)) : out;
}
function abilityCellsRaw(key, col, t, first) {
    const b = G.board, cells = [];
    const enemy = other(col);
    const safeNow = safeAfter(cloneBoard(b), col);

    if (key === 'resurrect' || key === 'raise') {
        (t.t === 'p' ? ownHalf(col) : [col === 'w' ? N - 1 : 0]).forEach(r => {   // первая горизонталь (пешка: любая из первых четырёх)
            for (let c = 0; c < N; c++) {
                if (b[r][c] && !hiddenUnknown(b[r][c], r, c, col)) continue;
                const nb = cloneBoard(b);
                nb[r][c] = { ...mk(t.t, col), x: [...(t.x || [])], rob: t.rob, moved: true, zombie: key === 'raise' };
                if (safeAfter(nb, col)) cells.push([r, c]);
            }
        });
    } else if (key === 'shield') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === col && !kSafe(p) && !p.shield) cells.push([r, c]);
        }
    } else if (key === 'rescue') {
        const far = ownHalf(enemy);
        far.forEach(r => {
            for (let c = 0; c < N; c++) {
                const p = b[r][c];
                if (p && p.c === col && (p.ghost || rescueDests(r, c).length)) cells.push([r, c]);
            }
        });
    } else if (key === 'fireball') {
        if (!safeNow) return [];
        return arrowCells(col, rangeFor(col, CONFIG.fireRange), true);
    } else if (key === 'arrow') {
        if (!safeNow) return [];
        return arrowCells(col, rangeFor(col, CONFIG.arrowRange));
    } else if (key === 'aim') {
        return aimCells(col);
    } else if (key === 'freeze') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (!p || kSafe(p) || p.frozen > 0) continue;
            const own = p.c === col;
            if (!own && p.invis) continue;
            if (magicProof(b, r, c, col)) continue;
            if (p.ghost) { if (safeNow) cells.push([r, c]); continue; }
            const nb = cloneBoard(b);
            dropGhostOn(nb, r, c);
            nb[r][c].frozen = CONFIG.freezeTurns + (own ? 1 : 0);
            if (safeAfter(nb, col)) cells.push([r, c]);
        }
    } else if (key === 'hypnosis') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (!p || p.c !== enemy || kSafe(p) || p.frozen || p.orig || p.invis) continue;
            if (magicProof(b, r, c, col)) continue;
            if (!nearOwn(b, r, c, col)) continue;
            if (p.ghost) { if (safeNow) cells.push([r, c]); continue; }
            const nb = cloneBoard(b);
            dropGhostOn(nb, r, c);
            const q = nb[r][c];
            q.orig = q.c; q.c = col; q.hypno = CONFIG.hypnoTurns; q.fresh = true;
            if (safeAfter(nb, col)) cells.push([r, c]);
        }
    } else if (key === 'confusion') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (!p || p.c !== enemy || kSafe(p) || p.frozen || p.invis) continue;
            if (magicProof(b, r, c, col)) continue;
            if (p.ghost) { if (safeNow) cells.push([r, c]); continue; }
            if (p.pair ? withBoardTemp((() => { const nb = cloneBoard(b); dropGhostOn(nb, r, c); return nb; })(), () => confusionOptions(r, c, true).length) : confusionOptions(r, c, true).length) cells.push([r, c]);
        }
    } else if (key === 'illusion') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === col && illusionOptions(r, c, true).length) {
                cells.push([r, c]);
                if (first) return cells;
            }
        }
    } else if (key === 'frankenstein') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === col && frankTargets(r, c).length) cells.push([r, c]);
        }
    } else if (key === 'apocalypse') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.zombie && !p.ghost && !(p.c !== col && p.invis) && zombieMoves(r, c, col).length) cells.push([r, c]);
        }
    } else if (key === 'phase') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === col && !kSafe(p) && !p.phase && !p.orig) cells.push([r, c]);
        }
    } else if (key === 'soulmates') {
        if (!safeNow) return [];
        const el = [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && !kSafe(p) && !p.soul && !magicProof(b, r, c) && !(p.invis && p.c !== col)) el.push([r, c]);
        }
        if (el.length >= 2) return el;
    } else if (key === 'scream') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (!p || p.c !== enemy || kSafe(p) || p.scared || p.invis || magicProof(b, r, c)) continue;
            if (p.ghost) { if (safeNow) cells.push([r, c]); continue; }
            const nb = cloneBoard(b);
            dropGhostOn(nb, r, c);
            nb[r][c].scared = true;
            if (safeAfter(nb, col)) cells.push([r, c]);
        }
    } else if (key === 'shomen') {
        if (!safeNow || !G.deaths) return [];          // недоступен до первой смерти
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) cells.push([r, c]);
    } else if (key === 'fukashi') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === col && !kSafe(p) && !p.invis && !p.orig && (p.ghost || !invisReason(p.pair ? (() => { const nb = cloneBoard(b); dropGhostOn(nb, r, c); return nb; })() : b, r, c))) cells.push([r, c]);
        }
    } else if (key === 'fenyan') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) cells.push([r, c]);
    } else if (key === 'teleport') {
        const k = findKing(b, col);
        if (!k) return [];
        const show = [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if (b[r][c] && !hiddenUnknown(b[r][c], r, c, col)) continue;
            const nb = cloneBoard(b);
            nb[r][c] = nb[k[0]][k[1]];
            nb[k[0]][k[1]] = null;
            const v = placeVerdict(nb, col);
            if (v.vis || v.real) { cells.push([r, c]); if (v.vis) show.push([r, c]); }
        }
        cells.show = show;
    } else if (key === 'conveyor') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if (isFreeCell(r, c) && conveyorDirs(r, c, col).length) cells.push([r, c]);
        }
    } else if (key === 'portals') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if (isPortalCell(r, c) && portalPartners([r, c], col, true).length) cells.push([r, c]);
        }
    } else if (key === 'relocate') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if (hasProps(cellProps(r, c)) && relocateDests(r, c, col, true).length) cells.push([r, c]);
        }
    } else if (key === 'guardian' || key === 'purify' || key === 'bumpuku') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (!p || kSafe(p)) continue;
            if (key === 'purify' ? (p.invis && p.c !== col) : p.c !== col) continue;
            if (key === 'guardian' && p.altruist > 0) continue;
            if (key === 'bumpuku' && p.bomb) continue;
            cells.push([r, c]);
        }
    } else if (key === 'virus' || key === 'vine' || key === 'ritual') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (isFreeCell(r, c) || probeCell(r, c, col)) cells.push([r, c]);
    } else if (key === 'generator') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (isFreeCell(r, c)) cells.push([r, c]);
        if (cells.length < 2) return [];
    } else if (key === 'lie') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === col && !p.ghost && !p.pair && lieOptions(r, c, true).length) cells.push([r, c]);      // на фигуре с иллюзией (оригинал и двойник) ложный ход запрещён
        }
    } else if (key === 'groundhog') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if (G.hogs.some(h => h.r === r && h.c === c && h.visible)) continue;      // скрытую ловушку сурка новая заменит
            const p = b[r][c];
            if (!p || hiddenUnknown(p, r, c, col)) cells.push([r, c]);    // пустая клетка (или невидимка врага, чьё место неизвестно): скрыто и бесплатно
            else if (safeNow && !p.ghost) cells.push([r, c]);   // на фигуру: видно и тратит ход
        }
    } else if (key === 'superposition') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && !kSafe(p) && !p.sup && !(p.invis && p.c !== col)) cells.push([r, c]);
        }
    } else if (key === 'zawarudo') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === col && !p.ghost && legalMovesAt(b, r, c).some(m => !givesCheck(b, m) && !zwCapture(b, m))) return [[r, c]];
        }
    } else if (key === 'misclick') {
        const n = HIST.length;
        if (n >= 3 && HIST[n - 1].turn === col && HIST[n - 2].turn === enemy && HIST[n - 3].turn === col) return [[0, 0]];
    } else if (key === 'pact') {
        if (G.pact && G.pact.plies > 0) return [];
        return safeNow ? [[0, 0]] : [];      // под шахом перемирие не нужно: шах и так нельзя было бы поставить
    } else if (key === 'charm') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (!p || p.c !== enemy || kSafe(p) || p.invis || p.orig) continue;
            if (!p.ghost && ((p.charm | 0) >= 100 || magicProof(b, r, c, col))) continue;      // уже на 100% или защищена от магии
            cells.push([r, c]);
        }
    } else if (key === 'timeslow') {
        return findKing(b, col) ? [[0, 0]] : [];
    } else if (key === 'prediction' || key === 'charlatan') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (!p || kSafe(p) || hiddenFor(p, col)) continue;      // предсказание можно наложить и на свою фигуру
            if (p.ghost) { if (p.c === enemy) cells.push([r, c]); continue; }
            if (magicProof(b, r, c, col)) continue;
            cells.push([r, c]);
        }
    } else if (key === 'openbook') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === enemy && !p.ghost && !hiddenFor(p, col)) cells.push([r, c]);
        }
    } else if (key === 'unlucky' || key === 'badomen') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if (!b[r][c] || hiddenUnknown(b[r][c], r, c, col) || probeCell(r, c, col)) cells.push([r, c]);
        }
    } else if (key === 'trap') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if (!b[r][c] || hiddenUnknown(b[r][c], r, c, col) || probeCell(r, c, col)) cells.push([r, c]);      // чужая скрытая ловушка не мешает: новая ляжет поверх
        }
    } else if (key === 'lure') {
        if (!safeNow) return [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && !hiddenFor(p, col)) { if (p.c === col && !p.ghost && !kSafe(p) && !p.lure) cells.push([r, c]); }
            else if (!G.lureCells.some(x => x.r === r && x.c === c)) cells.push([r, c]);
        }
    }
    return cells;
}

// Есть ли у способности хоть одна цель (перезарядка не учитывается)
function abilityPossible(col, k) {
    if (k === 'resurrect' || k === 'raise') {
        const seen = new Set();
        const cols = k === 'raise' ? ['w', 'b'] : [col];
        return cols.some(gc => G.grave[gc].some(d => {
            const key = descKey(d);
            if (seen.has(key)) return false;
            seen.add(key);
            return abilityCells(k, col, d).length > 0;
        }));
    }
    if (k === 'illusion' || k === 'hocus' || k === 'assistant') return abilityCells(k, col, null, true).length > 0;
    return abilityCells(k, col).length > 0;
}

// Обязательная рубка (зомби или приманка) блокирует способности, кроме Апокалипсиса
const blockedByForce = (col, k) => col === G.turn && G.forced && G.forced.length > 0 && k !== 'apocalypse';

function abilityAvailable(col, k) {
    if (G.cd[col][k] > 0) return false;
    if (G.disabled && G.disabled[col] && G.disabled[col][k] > 0) return false;      // отключено Красной обструкцией
    if (k === 'copy') {
        const eff = G.lastAb[other(col)];
        if (!eff || eff === 'misclick' || blockedByForce(col, eff)) return false;
        return abilityPossible(col, eff);
    }
    if (blockedByForce(col, k)) return false;
    return abilityPossible(col, k);
}

// Способности Шута, не тратящие ход и не спасающие короля (кожура, помидор): для мата и пата не считаются «действием»
const NOT_AN_ESCAPE = ['banana', 'tomato', 'fog', 'prediction', 'charlatan', 'unlucky', 'badomen', 'charm', 'pact'];
function hasAnyAction(col) {
    if (col === G.turn && G.forced && G.forced.length) return true;
    if (anyLegalMove(G.board, col)) return true;
    return HEROES[G.hero[col]].abilities.some(k => !NOT_AN_ESCAPE.includes(k) && abilityAvailable(col, k));
}

function hasBonusMove(col) {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (p && p.c === col && !p.ghost && selectableMoves(r, c).length) return true;
    }
    return false;
}

/* =====================================================================
   ХОД ИГРЫ
   ===================================================================== */
let G = null;
let selectedHeroes = { w: 'paladin', b: 'mage' };

// Ангел-хранитель: самоотверженная фигура в 3×3 от жертвы меняется с ней местами и гибнет вместо неё.
// unsafe(r, c) — клетки, где жертва тоже погибла бы (туда её не переставляем). Возвращает фигуру, которая теперь стоит на месте жертвы (и должна погибнуть), или null.
// Порядок обработки одновременно гибнущих фигур: сначала самые ценные, чтобы ангел спас именно их.
// Равные по ценности: слон раньше коня, дальше «случайно» (по состоянию партии, одинаково у обоих игроков)
function orderVictims(list) {
    const seed = (G && G.log ? G.log.length : 0) * 131;
    const key = v => [-(PIECE_VAL[v.p.t] || 0), v.p.t === 'b' ? 0 : 1, (seed + v.r * 17 + v.c * 7) % 97];
    return list.slice().sort((a, b) => { const x = key(a), y = key(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; });
}

function guardSwap(r, c, unsafe) {
    const v = G.board[r][c];
    if (!v || kSafe(v) || v.ghost) return null;
    const gd = pickGuardian(G.board, r, c, v, null, unsafe);
    if (!gd) return null;
    const [ar, ac] = gd.from, a = gd.a;
    G.board[ar][ac] = v;
    G.board[r][c] = a;
    G.fx.push({ r: ar, c: ac, type: 'revive' });
    addLog('n', `👼 Ангел-хранитель: ${pieceSym(a)} с ${sqName(ar, ac)} меняется местами с ${pieceSym(v)} и гибнет вместо неё`);
    return a;
}

function toGrave(p) {
    if (p.t === 'j' || p.t === 'u') return;      // заводные челюсти и турели не уходят в сброс
    if (p.t === 'k') return;      // срубленный король (режим «срубить все») в сброс не попадает
    if (p.cap > 0) addLog('n', `🤡 Колпак слетел с ${pieceSym(p)}: фигура погибла`);
    G.deaths = (G.deaths || 0) + 1;
    G.grave[p.orig || p.c].push(p.hare ? { t: p.hare.t, x: [...(p.hare.x || [])], rob: p.rob } : { t: p.t, x: [...(p.x || [])], rob: p.rob });      // заяц в сброс идёт как исходная фигура
}

// Начальное состояние партии (отдельной функцией, чтобы редактор досок мог проверять позиции)
function newState(board, hero, win) {
    return {
        board, turn: 'w', hero,
        grave: { w: [], b: [] }, cd: { w: {}, b: {} },
        fire: [], burn: [], traps: [], lureCells: [], conv: [], portals: [], nextPortal: 1, archUsed: false, sharp: [], pairStep: null, soulList: [],
        lastAb: { w: null, b: null },
        ep: null, sel: null, moves: [], mode: null, forced: [], forcedKind: null,
        bonus: null, noZForce: false,
        last: null, over: null, log: [], fx: [], check: null, pendingPromo: null, nextPair: 1, nextUid: 1, deaths: 0,
        cdBonus: { w: {}, b: {} }, omens: [], probed: [], guess: null, vines: [], virus: [], rituals: [], gens: [], hogs: [], decoys: [],
        bananas: [], walls: [], disabled: { w: {}, b: {} }, pretense: { w: null, b: null }, done: { w: 0, b: 0 }, fogs: [], hatches: [], hatchUsed: { w: false, b: false }, chargers: [], chargeUsed: [], eurekaUsed: { w: false, b: false }, engCost: { w: 0, b: 0, wt: 0, bt: 0, wr: 0, br: 0 },
        win
    };
}

// Кнопка «Назад» телефона не должна выкидывать из партии: держим лишнюю запись в истории и возвращаем её
let BACK_GUARD = false;
function backGuardOn() {
    if (BACK_GUARD || !window.history || !history.pushState) return;
    BACK_GUARD = true;
    try { history.pushState({ sc: 1 }, '', location.href); } catch (e) { return; }
    window.addEventListener('popstate', () => {
        const app = document.getElementById('app');
        if (app && !app.classList.contains('hidden')) { try { history.pushState({ sc: 1 }, '', location.href); } catch (e) { /* ничего */ } }
    });
}
function startGame() {
    backGuardOn();
    NET.againMe = false; NET.againOpp = false;      // новая партия: прежние «готов сыграть ещё» сброшены
    const oldOrb = document.getElementById('goOrb'); if (oldOrb) oldOrb.remove();
    const cfg = CUSTOM;      // своя доска из редактора
    N = cfg && cfg.size ? cfg.size : 8;
    document.documentElement.style.setProperty('--n', N);
    const fischer = !cfg && _seed < 0;      // отрицательное общее число = шахматы Фишера (так режим сам доезжает до соперника и в повтор партии)
    if (NET.on && !NET.mode) { NET.fischer = fischer; NET.custom = !!cfg; }      // «Сыграть ещё» повторяет режим той партии, которая реально началась (даже после переподключения)
    G = newState(cfg ? boardFromCfg(cfg) : initialBoard(fischer), cfg && cfg.plain ? { w: 'none', b: 'none' } : { ...selectedHeroes }, cfg ? { ...cfg.win } : { w: 'mate', b: 'mate' });
    if (cfg) { installTiles(G, cfg); if (cfg.tiles && cfg.tiles.some(t => t.k === 'fog')) syncFog(); }      // плитки из редактора
    HIST = [];
    ['w', 'b'].forEach(c => {
        const h = HEROES[G.hero[c]];
        h.abilities.forEach(k => { G.cd[c][k] = CONFIG.startCooldown; });
        if (CONFIG.cooldown[h.passive] !== undefined) G.cd[c][h.passive] = CONFIG.startCooldown;
        if (G.hero[c] === 'jester') G.pretense[c] = 'pending';      // Притворство: выбор предателя перед первым ходом Шута
    });
    addLog('n', cfg && cfg.plain ? 'Партия началась: обычные шахматы, без героев' : `Партия началась: Белые — ${HEROES[G.hero.w].name}, Чёрные — ${HEROES[G.hero.b].name}`);
    if (fischer) addLog('n', '🎲 Шахматы Фишера: случайная расстановка фигур, рокировка по правилам Chess960');
    if (cfg) {
        const need = ['w', 'b'].filter(x => cfg.win[x] === 'all').map(x => `над ${x === 'w' ? 'Белыми' : 'Чёрными'} нужно срубить все их фигуры`);
        addLog('n', '🧩 Своя доска' + (cfg.name ? ` «${cfg.name}»` : '') + (need.length ? ': победа ' + need.join(', ') : ''));
    }
    $('#setup').classList.add('hidden');
    $('#gameover').classList.add('hidden');
    $('#promo').classList.add('hidden');
    $('#app').classList.remove('hidden');
    startTurn();
}

function addLog(c, text) { G.log.push({ c, text, n: logNo() }); }
// номер хода для записи журнала: 0 для первой записи (старт партии), дальше номер текущего хода
const logNo = () => (G.log.length ? (G.turnNo || 0) + 1 : 0);

// Ход невидимой фигуры: в журнале просто «сделала ход», подробности раскроются, когда фигура станет видимой
function logHidden(c, p, real, shown) {
    G.log.push({ c, text: shown || '🥷 Невидимая фигура сделала ход', hid: uidOf(p), real, n: logNo() });
}

// Плитки (сейчас только конвейеры) уничтожаются огненным шаром. Ловушки (капкан) плитками не считаются.
// Новые виды плиток добавлять сюда.
function destroyTiles(r, c) {
    [['conv', 'конвейер'], ['gens', 'плитку короткого замыкания'], ['virus', 'заражённую плитку'], ['vines', 'лозу'], ['rituals', 'призрачную плитку'], ['hatches', 'потайной люк'], ['chargers', 'зарядку']].forEach(([k, name]) => {
        if (!G[k]) return;
        const n = G[k].length;
        G[k] = G[k].filter(x => !(x.r === r && x.c === c));
        if (G[k].length < n) {
            G.fx.push({ r, c, type: 'boom' });
            addLog('n', `🔥 Огонь уничтожает ${name} на ${sqName(r, c)}`);
        }
    });
}

// Снимок состояния для «Мисклик!»
function snapshot() {
    return structuredClone({ ...G, sel: null, moves: [], mode: null, forced: [], pairStep: null, pendingPromo: null, fx: [] });
}

// Пересчитать состояние текущего игрока (выбор, обязательные ходы, шах)
function computeState(c) {
    G.sel = null; G.moves = []; G.mode = null;
    G.forced = G.bonus ? [] : computeForced(c);
    if (G.bonus) G.forcedKind = null;
    const attacked = kingAttacked(G.board, c);
    const latent = !attacked && !kingSafe(G.board, c, G.fire);
    G.check = attacked ? 'check' : latent ? 'latent' : null;
    return { attacked, latent };
}

// Удар Сёмен-ути: все фигуры на вертикали погибают (кроме королей и фигур под барьером Мага)
function shomenStrike(f, owner) {
    const dead = [], vic = [];
    for (let rr = 0; rr < N; rr++) {
        const q = G.board[rr][f.c];
        G.fx.push({ r: rr, c: f.c, type: 'arrowhit' });
        if (!q || magicProof(G.board, rr, f.c)) continue;
        if (q.ghost) { vanishGhost(rr, f.c, 'удар Сёмен-ути'); continue; }
        vic.push({ r: rr, c: f.c, p: q });
    }
    orderVictims(vic).forEach(({ r: rr }) => {
        const q = G.board[rr][f.c];
        if (!q) return;
        const dq = guardSwap(rr, f.c, (ar, ac) => ac === f.c) || q;
        G.board[rr][f.c] = null;
        toGrave(dq);
        dead.push(`${pieceSym(dq)}${sqName(rr, f.c)}`);
    });
    sfx('boom');
    addLog(owner, `⚔️ Сёмен-ути по вертикали ${'abcdefgh'[f.c]}: ${dead.length ? 'погибли ' + dead.join(', ') : 'никого не задело'}`);
}

// Бумпуку: бомбы игрока, чей ход начинается, приближаются к взрыву
function bombStep(c) {
    const found = [];
    G.board.forEach((row, r) => row.forEach((p, cc) => { if (p && p.bomb && p.bombBy === c) found.push([r, cc, p]); }));
    found.forEach(([r, cc, p]) => {
        if (G.board[r][cc] !== p) return;
        p.bomb--;
        if (p.bomb > 0) return;
        const dead = [], vic = [];
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
            const rr = r + dr, c2 = cc + dc;
            if (!inb(rr, c2)) continue;
            G.fx.push({ r: rr, c: c2, type: 'boom' });
            const q = G.board[rr][c2];
            if (!q || magicProof(G.board, rr, c2)) continue;
            if (q.ghost) { vanishGhost(rr, c2, 'взрыв', true); continue; }
            vic.push({ r: rr, c: c2, p: q });
        }
        orderVictims(vic).forEach(({ r: rr, c: c2 }) => {
            const q = G.board[rr][c2];
            if (!q) return;
            const dq = guardSwap(rr, c2, (ar, ac) => Math.abs(ar - r) <= 1 && Math.abs(ac - cc) <= 1) || q;
            G.board[rr][c2] = null;
            toGrave(dq);
            dead.push(`${pieceSym(dq)}${sqName(rr, c2)}`);
        });
        if (G.board[r][cc] === p) { delete p.bomb; delete p.bombBy; }
        sfx('boom');
        addLog(c, `💣 Бумпуку: взрыв на ${sqName(r, cc)}: ${dead.length ? 'погибли ' + dead.join(', ') : 'никого не задело'}`);
    });
}

// Пешка, ставшая обратно из зайца на последней горизонтали, ждёт выбора фигуры: владелец выбирает в начале своего хода
function pendingPromoOf(col) {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (p && p.c === col && p.t === 'p' && p.promoPending && !p.ghost) return [r, c];
    }
    return null;
}
function promoteAuto(pos, t) {
    const q = G.board[pos[0]][pos[1]];
    if (q) {
        delete q.promoPending;
        q.t = t;
        G.fx.push({ r: pos[0], c: pos[1], type: 'land' });
        addLog('n', `♟ Пешка на ${sqName(pos[0], pos[1])} превращается: ${pieceSym(q)}`);
    }
    startTurn();
}

function startTurn() {
    if (typeof syncFog === 'function') syncFog();
    refreshSeen();
    const pend = pendingPromoOf(G.turn);
    if (pend && !G.pendingPromo) { render(); showPromo({ auto: pend }, {}); return; }
    const c = G.turn;
    G.noZForce = false;
    G.bonus = null;
    G.archUsed = false; G.screamed = false;
    G.pairStep = null;
    G.probed = [];      // попытки поставить что-то на клетку с невидимкой считаются в пределах одного хода
    if (G.guess && G.guess.by === c) G.guess = null;      // догадка Гадалки живёт только один ход врага

    // 1. Взрываются огненные шары и прилетают стрелы игрока, чей ход начинается
    const mine = G.fire.filter(f => f.owner === c && !(f.wait > 0));
    G.fire.forEach(f => { if (f.owner === c && f.wait > 0) f.wait--; });      // выстрел турели летит «через ход»: сначала ждёт один ход владельца
    G.fire = G.fire.filter(f => !mine.includes(f));
    const hitVal = f => { const q = f.kind === 'shomen' ? null : G.board[f.r][f.c]; return q && !q.ghost ? (PIECE_VAL[q.t] || 0) : 0; };
    mine.sort((a, b) => hitVal(b) - hitVal(a));      // сначала то, что бьёт самые ценные фигуры: ангел спасёт их
    mine.forEach(f => {
        if (f.kind === 'shomen') { shomenStrike(f, c); return; }
        const arrow = f.kind === 'arrow' || f.kind === 'shell';
        const name = f.kind === 'shell' ? '🎯 Выстрел турели' : arrow ? '🏹 Стрела' : '💥 Взрыв';
        const sq = sqName(f.r, f.c);
        const p = G.board[f.r][f.c];
        let fd;      // сколько секунд летит снаряд (0 = мгновенно)
        if (f.kind === 'shell') {      // выстрел турели: пуля летит от самой турели; если турель уже уничтожена, выстрела нет
            let src = null;
            G.board.forEach((row, r0) => row.forEach((q0, c0) => { if (q0 && q0.t === 'u' && q0.uid === f.tu && q0.c === f.owner) src = [r0, c0]; }));
            if (!src) { addLog(c, `${name} на ${sq}: турель уничтожена, выстрела не будет`); return; }
            fd = queueBullet(src, [f.r, f.c], p, 0.55);      // пуля вылетает из турели, сама турель не вспыхивает
        } else fd = queueFlight(f.owner, f, arrow ? 'arrow' : 'fire', p);
        G.fx.push({ r: f.r, c: f.c, type: arrow ? 'arrowhit' : 'boom', delay: fd });
        sfxLater(arrow ? 'arrow' : 'boom', fd);
        if (!p) addLog(c, `${name} на ${sq}: там никого нет`);
        else if (magicProof(G.board, f.r, f.c, c, !arrow)) addLog(c, `${name} на ${sq}: цель неуязвима для магии`);
        else if (p.ghost) {
            vanishGhost(f.r, f.c, arrow ? 'стрела' : 'огонь');
            addLog(c, `${name} на ${sq}`);
        } else {
            const dp = guardSwap(f.r, f.c) || p;
            G.board[f.r][f.c] = null;
            toGrave(dp);
            addLog(c, `${name} на ${sq} уничтожает ${pieceSym(dp)} (${colorName(dp.orig || dp.c).toLowerCase()})`);
        }
        if (!arrow) { destroyTiles(f.r, f.c); burnTile(f.r, f.c, c); }       // клетка продолжает гореть
    });
    bombStep(c);
    predStep();
    soulSync();
    checkIllusions();

    // 2. Перезарядка способностей
    Object.keys(G.cd[c]).forEach(k => { if (k !== 'sawing' && G.cd[c][k] > 0) G.cd[c][k]--; });
    if (G.eurekaCd && G.eurekaCd[c] > 0) G.eurekaCd[c]--;      // перезарядка Эврики
    if (G.cd[other(c)] && G.cd[other(c)].sawing > 0) G.cd[other(c)].sawing--;      // Распиливание: перезарядка идёт по ходам соперника, чтобы угрозы от края видел и шах, и тот, кому он грозит

    G.chargeUsed = [];      // Зарядка: в каждый ход у каждого робота на плитке один бесплатный ход

    // 3. Состояние партии
    const { attacked, latent } = computeState(c);
    if (attacked && G.hero[c] === 'princess') stockholmHit(c);      // враг дал шах принцессе: очарование +10%

    const total = G.board.flat().filter(p => p && !p.ghost).length;
    const canRevive = ['w', 'b'].some(x =>
        (G.hero[x] === 'paladin' && G.grave[x].length) ||
        (G.hero[x] === 'necromancer' && (G.grave.w.length + G.grave.b.length)));

    const wiped = ['w', 'b'].filter(x => allMode(x) && !G.board.flat().some(p => p && p.c === x && !p.ghost));
    if (wiped.length) {      // режим «срубить все»: у стороны не осталось фигур
        G.over = wiped.length === 2
            ? { winner: null, title: 'Ничья', text: 'На доске не осталось фигур.' }
            : { winner: other(wiped[0]), title: 'Победа!', text: `${colorName(other(wiped[0]))} срубили все фигуры соперника.` };
    } else if (G.pact && G.pact.plies > 0 && !attacked && !latent && !hasAnyAction(c)) {      // перемирие: ходов без рубки нет, не пат, ход просто пропускается
        addLog('n', '🕊 Перемирие: у игрока нет ходов без рубки и шаха, ход пропущен');
        endTurn();
        return;
    } else if (!hasAnyAction(c)) {
        G.over = (attacked || latent)
            ? { winner: other(c), title: 'Мат!', text: `${colorName(other(c))} побеждают.` }
            : { winner: null, title: 'Пат', text: 'У игрока нет возможных действий. Ничья.' };
    } else if (total === 2 && !canRevive && G.board.flat().filter(p => p && !p.ghost && p.t === 'k').length === 2) {
        G.over = { winner: null, title: 'Ничья', text: 'На доске остались только короли.' };
    }

    if (!G.over) startPretenseIfNeeded(c);
    HIST.push({ turn: c, state: snapshot() });
    if (HIST.length > 8) HIST.shift();

    render();
    if (G.over) showGameOver();
}

// Продолжение хода того же игрока (доп. ход Жатвы, обычный ход после Апокалипсиса)
function continueTurn() {
    const c = G.turn;
    checkIllusions();
    computeState(c);
    if (G.archUsed) {                         // Архитектор: только способности, пока они есть
        if (!HEROES[G.hero[c]].abilities.some(k => abilityAvailable(c, k))) { endTurn(); return; }
        render();
        return;
    }
    const can = G.bonus ? hasBonusMove(c) : hasAnyAction(c);
    if (!can) {
        if (G.pact && G.pact.plies > 0 && !G.check && !G.bonus) {      // перемирие: ходов без рубки нет, ход пропускается
            addLog('n', '🕊 Перемирие: у игрока нет ходов без рубки и шаха, ход пропущен');
            endTurn();
            return;
        }
        if (G.check) {
            G.over = { winner: other(c), title: 'Мат!', text: `${colorName(other(c))} побеждают.` };
            render(); showGameOver();
        } else endTurn();
        return;
    }
    render();
}

// Горящие клетки сжигают фигуры, оказавшиеся на них (поставленные способностями, например)
function sweepBurn() {
    const ord = orderVictims(G.burn.filter(t => { const q = G.board[t.r][t.c]; return q && !q.ghost; }).map(t => ({ r: t.r, c: t.c, p: G.board[t.r][t.c], t })));
    const rest = G.burn.filter(t => !ord.some(v => v.t === t));
    [...ord.map(v => v.t), ...rest].forEach(t => {
        const p = G.board[t.r][t.c];
        if (!p || magicProof(G.board, t.r, t.c, t.owner, true)) return;
        if (p.ghost) { vanishGhost(t.r, t.c, 'огонь'); return; }
        const dp = guardSwap(t.r, t.c, (ar, ac) => G.burn.some(x => x.r === ar && x.c === ac)) || p;
        G.board[t.r][t.c] = null;
        toGrave(dp);
        G.fx.push({ r: t.r, c: t.c, type: 'boom' });
        sfx('boom');
        addLog('n', `🔥 ${pieceSym(dp)} сгорает на ${sqName(t.r, t.c)}`);
    });
}

// Фигура, вставшая на капкан, пропускает следующий ход своей стороны
function sweepTraps(mid) {
    G.traps = G.traps.filter(t => {
        const p = G.board[t.r][t.c];
        if (!p || kSafe(p) || p.ghost) return true;
        if (auraProtected(G.board, t.r, t.c)) {      // защита от магии (Очищение или барьер): фигура давит капкан без последствий
            addLog('n', p.invis ? '✴ Невидимая фигура под защитой от магии уничтожает капкан' : `✴ ${pieceSym(p)} под защитой от магии уничтожает капкан на ${sqName(t.r, t.c)}`);
            return false;
        }
        p.snared = CONFIG.trapTurns + (mid && p.c === G.turn ? 1 : 0);      // капкан держит несколько ходов (посреди своего хода +1: в конце хода одна единица спадёт)
        if (!p.invis) G.fx.push({ r: t.r, c: t.c, type: 'trap' });
        sfx('trap');
        addLog('n', p.invis ? '🪤 Невидимая фигура попадает в капкан' : `🪤 ${pieceSym(p)} попадает в капкан на ${sqName(t.r, t.c)}`);
        return false;
    });
}

// Зарядка Инженера: фигура, вставшая на плитку, получает разряд.
// Обычная фигура (не король) оглушается и пропускает свой следующий ход (как в капкане), робот получает 1 заряд
// Ловушки посреди хода (дополнительные ходы ZA WARUDO, Жатвы, Апокалипсиса, бесплатный ход робота): фигура, вставшая на ловушку, срабатывает сразу
function sweepMid() { sweepTraps(true); sweepOmens(); sweepBananas(); }
function sweepChargers(mid) {      // mid: ход ещё не закончился (доп. ход ZA WARUDO, Жатвы, Апокалипсиса, бесплатный ход заряженного робота)
    const on = new Set((G.chargers || []).map(x => x.r + ',' + x.c));
    G.board.forEach((row, r) => row.forEach((p, c) => {
        if (!p) return;
        if (!on.has(r + ',' + c)) { if (p.onChg) delete p.onChg; return; }
        if (p.onChg || p.ghost || p.t === 'u') return;      // разряд только в момент, когда фигура встала на плитку (турель не ходит, ей разряд ни к чему)
        p.onChg = true;
        const here = sqName(r, c);
        if (p.t === 'x') {
            const tile = (G.chargers || []).find(x => x.r === r && x.c === c);
            if (tile && tile.spent) return;      // плитка уже разряжена для роботов (других фигур она всё ещё оглушает)
            if (tile) tile.spent = true;
            p.chg = 1;
            G.fx.push({ r, c, type: 'zap' });
            sfx('zap');
            addLog('n', p.invis ? '🔋 Невидимый робот получает заряд' : `🔋 Робот на ${here} получает заряд: его следующий ход будет бесплатным`);
            addLog('n', '🔋 Плитка разряжена: роботов она больше не заряжает');
            return;
        }
        if (kSafe(p)) return;
        if (auraProtected(G.board, r, c)) { addLog('n', p.invis ? '✴ Невидимая фигура под защитой от магии не боится разряда' : `✴ ${pieceSym(p)} на ${here} под защитой от магии не боится разряда`); return; }
        p.snared = mid ? 2 : 1; p.shock = true;      // посреди хода ставим 2: в конце хода одна единица спадёт, и фигура всё равно пропустит следующий ход
        if (!p.invis) G.fx.push({ r, c, type: 'zap' });
        sfx('zap');
        addLog('n', p.invis ? '⚡ Невидимая фигура получает разряд и оглушена' : `⚡ ${pieceSym(p)} на ${here} получает разряд и пропустит следующий ход`);
    }));
    chargerTurrets();
}
// Турель на плитке-зарядке работает как конденсатор: в конце каждого хода отдаёт разряд фигурам сверху, снизу, слева и справа.
// Роботы получают заряд (бесплатный ход), остальные фигуры (кроме королей) оглушены, пока турель стоит на месте
function chargerTurrets() {
    const hit = new Set();
    G.board.forEach((row, r) => row.forEach((t, c) => {
        if (!t || t.t !== 'u' || t.ghost || !(G.chargers || []).some(x => x.r === r && x.c === c)) return;
        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
            const rr = r + dr, cc = c + dc;
            if (rr < 0 || rr >= N || cc < 0 || cc >= N) return;
            const p = G.board[rr][cc];
            if (!p || p.ghost || p.t === 'u') return;
            if (p.t === 'x') {
                p.chg = 1;
            } else {
                if (kSafe(p) || auraProtected(G.board, rr, cc)) return;
                p.snared = 1; p.shock = true;
            }
            hit.add(p);
            if (!p.capt) {      // в журнал и на экран только в первый раз, чтобы не засорять
                p.capt = true;
                G.fx.push({ r: rr, c: cc, type: 'zap' });
                sfx('zap');
                addLog('n', p.invis ? '⚡ Турель-конденсатор заряжает невидимую фигуру' : (p.t === 'x' ? `🔋 Турель-конденсатор на ${sqName(r, c)} заряжает робота на ${sqName(rr, cc)}` : `⚡ Турель-конденсатор на ${sqName(r, c)} оглушает ${pieceSym(p)} на ${sqName(rr, cc)}`));
            }
        });
    }));
    G.board.forEach(row => row.forEach(p => { if (p && p.capt && !hit.has(p)) delete p.capt; }));      // отошла от турели или турель уничтожена
}

// Вирус: фигура (не король), вставшая на заражённую плитку, становится зомби
function sweepVirus() {
    G.virus = G.virus.filter(v => {
        const p = G.board[v.r][v.c];
        if (!p || kSafe(p) || p.ghost || magicProof(G.board, v.r, v.c)) return true;
        p.zombie = true;      // без анимации «вылезания из-под земли»: фигура просто становится зомби
        sfx('raise');
        addLog('n', p.invis ? '☣️ Невидимая фигура заражена и становится зомби' : `☣️ ${pieceSym(p)} на ${sqName(v.r, v.c)} заражена и становится зомби`);
        return false;
    });
}

// Лоза исчезает, когда на неё наступает фигура
function sweepVines() {
    G.vines = G.vines.filter(v => { const p = G.board[v.r][v.c]; return !(p && !p.ghost); });
}

// Генератор: если на плюсе и на минусе стоят фигуры, их убивает разряд
function sweepGens() {
    if (!G.gens.length) return;
    const occ = sign => G.gens.filter(g => g.sign === sign && G.board[g.r][g.c] && !G.board[g.r][g.c].ghost);
    const plus = occ('+'), minus = occ('-');
    if (!plus.length || !minus.length) return;
    orderVictims([...plus, ...minus].map(g => ({ r: g.r, c: g.c, p: G.board[g.r][g.c], g }))).map(v => v.g).forEach(g => {
        const p = G.board[g.r][g.c];
        if (!p || magicProof(G.board, g.r, g.c)) return;
        const dp = guardSwap(g.r, g.c, (ar, ac) => G.gens.some(x => x.r === ar && x.c === ac)) || p;
        G.board[g.r][g.c] = null;
        toGrave(dp);
        G.fx.push({ r: g.r, c: g.c, type: 'boom' });
        sfx('zap');
        addLog('n', `⚡ Короткое замыкание: ${pieceSym(dp)} на ${sqName(g.r, g.c)} поражена разрядом`);
    });
}

// Своя фигура встала на приманку: приманка остаётся на ней. Чужая: приманка съедена.
function sweepLures() {
    G.lureCells = G.lureCells.filter(l => {
        const p = G.board[l.r][l.c];
        if (!p || p.ghost) return true;
        if ((p.c === l.owner || l.owner === 'n') && !p.orig && !kSafe(p)) p.lure = p.c;      // нейтральная приманка работает на любую фигуру, вставшую на неё
        return false;
    });
}

// Острая клетка (или null): клетки, на которых при применении стояли фигуры, острыми не становятся
const sharpAt = (r, c) => G.sharp.find(z => (r + c) % 2 === z.parity && !z.skip.includes(r + ',' + c)) || null;

// Острые клетки Самурая убивают фигуры, оказавшиеся на них, потом исчезают
function sweepSharp(pre) {      // pre: проверка до конвейера, счётчик ходов не трогаем
    G.sharp.forEach(z => {
        const vic = [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if ((r + c) % 2 !== z.parity || z.skip.includes(r + ',' + c)) continue;
            const p = G.board[r][c];
            if (!p || kSafe(p) || magicProof(G.board, r, c)) continue;
            if (p.ghost) { vanishGhost(r, c, 'острая клетка'); continue; }
            vic.push({ r, c, p });
        }
        orderVictims(vic).forEach(({ r, c }) => {
            const p = G.board[r][c];
            if (!p) return;
            const dp = guardSwap(r, c, (ar, ac) => (ar + ac) % 2 === z.parity && !z.skip.includes(ar + ',' + ac)) || p;
            G.board[r][c] = null;
            toGrave(dp);
            G.fx.push({ r, c, type: 'boom' });
            sfx('capture');
            addLog('n', `🗡 ${pieceSym(dp)} гибнет на острой клетке ${sqName(r, c)}`);
        });
        if (!pre) z.left--;
    });
    if (pre) return;
    const before = G.sharp.length;
    G.sharp = G.sharp.filter(z => z.left > 0);
    if (G.sharp.length < before) addLog('n', '🗡 Острые клетки исчезли');
}

// Предатель Шута созрел: зловещий смех, доска плавно темнеет, на ней проступает тень клоунской ухмылки
function jesterCackle() {
    sfx('cackle');
    if (REPLAY_REC || typeof document === 'undefined' || ANIM.board === false) return;
    const bd = document.getElementById('board');
    if (!bd) return;
    const rc = bd.getBoundingClientRect();
    const ov = document.createElement('div');
    ov.className = 'grin-ov';
    ov.style.cssText = `left:${rc.left}px;top:${rc.top}px;width:${rc.width}px;height:${rc.height}px`;
    ov.innerHTML = `<svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path class="gr-eye" d="M42 28 Q62 14 80 36 Q62 34 42 28 Z"/>
        <path class="gr-eye" d="M158 28 Q138 14 120 36 Q138 34 158 28 Z"/>
        <path class="gr-mouth" d="M8 50 Q100 120 192 50 Q186 118 100 132 Q14 118 8 50 Z"/>
        <path class="gr-teeth" d="M23 60 L31 82 L40 70 Z M40 70 L48 91 L57 77 Z M57 77 L66 97 L74 82 Z M74 82 L83 101 L91 85 Z M91 85 L100 102 L109 85 Z M109 85 L117 101 L126 82 Z M126 82 L134 97 L143 77 Z M143 77 L152 91 L160 70 Z M160 70 L169 82 L177 60 Z"/>
    </svg>`;
    document.body.appendChild(ov);
    setTimeout(() => ov.remove(), 1500);
}

function endTurn() {
    const c = G.turn;
    if (G.pact && G.pact.plies > 0) { G.pact.plies--; if (G.pact.plies <= 0) { G.pact = null; addLog('n', '🕊 Перемирие закончилось'); } }      // перемирие считается ходами обеих сторон
    if (!G.done) G.done = { w: 0, b: 0 };
    G.done[c]++;
    if (G.done[c] === CONFIG.betrayAfter && G.board.some(row => row.some(q => q && q.betray === other(c)))) { addLog('n', '🃏 Одна из фигур готова предавать'); jesterCackle(); }
    soulSync();
    G.bonus = null;
    G.noZForce = false;
    G.archUsed = false; G.screamed = false;
    G.pairStep = null;
    G.board.forEach((row, r) => row.forEach((p, cc) => {
        if (!p) return;
        // Заводные челюсти живут ограниченное число ходов владельца
        if (p.t === 'j' && p.c === c) {
            p.life--;
            if (p.life <= 0) { G.board[r][cc] = null; G.fx.push({ r, c: cc, type: 'poof' }); addLog('n', `🦷 Заводные челюсти на ${sqName(r, cc)} ломаются и рассыпаются`); return; }
        }
        // Шутовской колпак слетает на ходе врага
        // Колпак висит на первых ходах врага; когда ход в очередной раз переходит к врагу, последний срок вышел, и колпак слетает ещё до его хода
        if (p.cap > 0 && p.capBy) {
            if (p.capBy !== c) p.cap--;
            if (p.capBy === c ? p.cap <= 1 : p.cap <= 0) { delete p.cap; delete p.capBy; addLog('n', `🤡 Колпак слетел с ${pieceSym(p)} на ${sqName(r, cc)}: время вышло`); }
        }
        // Заяц Фокусника возвращается в прежний вид после своих ходов владельца
        if (p.hare && (p.orig || p.c) === c) {      // считаются ходы владельца фигуры: своя фигура на ваши ходы, вражеская на ходы врага
            p.hare.left--;
            if (p.hare.left <= 0) revertHare(r, cc, p);
        }
        // Заморозка и капкан спадают в конце хода владельца фигуры
        if (p.c === c && p.frozen > 0) p.frozen--;
        if (p.c === c && p.snared > 0) { p.snared--; if (!p.snared) delete p.shock; }
        if (p.c === c && p.altruist > 0) { p.altruist--; if (!p.altruist) delete p.altruist; }
        if (p.preds && p.preds.some(x => x.by === c)) p.preds = p.preds.map(x => (x.by === c ? { ...x, left: x.left - 1 } : x));      // срок каждого предсказания идёт по ходам его автора
        if (p.c === c && p.warded > 0) { p.warded--; if (!p.warded) delete p.warded; }
        if (p.c === c && p.scaredT > 0) {
            p.scaredT--;
            if (!p.scaredT) { delete p.scared; delete p.scaredT; if (!p.invis) addLog('n', `😱 Пешка на ${sqName(r, cc)} больше не боится`); }
        }
        if (p.c === c && p.shield > 0) {
            p.shield--;
            if (!p.shield) addLog('n', `🛡 Щит ${pieceSym(p)} на ${sqName(r, cc)} рассеялся`);
        }
        // Гипноз спадает в конце хода гипнотизёра
        if (p.hypno && p.c === c) {
            if (p.fresh) delete p.fresh;
            else {
                p.hypno--;
                if (p.hypno <= 0) {
                    addLog('n', `🌀 ${pieceSym(p)} на ${sqName(r, cc)} вырывается из-под гипноза`);
                    p.c = p.orig;
                    delete p.orig; delete p.hypno;
                }
            }
        }
    }));
    if (G.conv.length || G.portals.length) {      // ловушки срабатывают и на фигуре, которую конвейер/портал сейчас сдвинет
        sweepBananas(); sweepBurn(); sweepTraps(); sweepOmens(); sweepChargers(); sweepVirus(); sweepVines(); sweepLures(); sweepSharp(true);
    }
    applyEffects(G.board, true);
    promoteStray();
    sweepBananas();
    sweepBurn();
    sweepTraps(); sweepOmens();
    sweepChargers();
    sweepVirus();
    sweepVines();
    sweepLures();
    sweepSharp();
    sweepGens();
    promoteStray();
    turretScan();      // турели Инженера: мгновенные убивают врагов в радиусе, артиллерия наводится на новых
    if (G.omens && G.omens.length) { G.omens.forEach(o => { if (o.owner !== c) o.left--; }); G.omens = G.omens.filter(o => o.left > 0); }      // ловушки Гадалки живут столько ходов врага
    G.vines.forEach(v => { if (v.owner === c) v.left--; });
    G.vines = G.vines.filter(v => v.left > 0);
    Object.keys(G.disabled[c] || {}).forEach(k => {      // Красная обструкция: отключение спадает в конце ходов самого игрока
        G.disabled[c][k]--;
        if (G.disabled[c][k] <= 0) { delete G.disabled[c][k]; addLog('n', `🍅 Способность «${(ABILITIES[k] || PASSIVES[k]).name}» снова работает`); }
    });
    soulSync();
    G.burn.forEach(t => { if (t.owner === c) t.life--; });      // горит столько ходов, сколько ходов у мага
    G.burn = G.burn.filter(t => t.life > 0);
    if (G.fogs && G.fogs.length) {      // дым держится ограниченное число ходов владельца
        G.fogs.forEach(f => { if (f.owner === c) f.left--; });
        const nf = G.fogs.length;
        G.fogs = G.fogs.filter(f => f.left > 0);
        if (G.fogs.length < nf && !G.fogs.some(f => f.owner === c)) addLog('n', '🌫️ Дым рассеялся');
    }
    revealLies(c);
    syncFog();
    checkInvis();
    checkIllusions();
    G.turn = other(c);
    G.turnNo = (G.turnNo || 0) + 1;
    startTurn();
}

// Пешку, которую конвейер, портал, кожура или люк унесли на последнюю горизонталь, превращаем в ферзя сразу
function promoteStray() {
    G.board.forEach((row, r) => row.forEach((p, c) => {
        if (!p || p.t !== 'p' || p.ghost) return;
        if (r !== (p.c === 'w' ? 0 : N - 1)) { if (p.noPromo) delete p.noPromo; return; }      // ушла с последней горизонтали: метка «не превращать» снимается
        if (p.noPromo || p.promoPending) return;      // пришла порталом или люком: не превращается (или уже ждёт выбора)
        p.promoPending = true;      // конвейер, кожура: владелец выберет фигуру в начале своего хода
        if (!p.invis) { G.fx.push({ r, c, type: 'land' }); addLog('n', `♟ Пешка на ${sqName(r, c)} дошла до края: выбор фигуры в начале хода`); }
    }));
}
// После раскрытия ловушки у игрока могло не остаться ходов: тогда мат (или пат) засчитывается сразу
function afterTrapReveal() {
    const c = G.turn;
    const { attacked, latent } = computeState(c);
    const can = G.bonus ? hasBonusMove(c) : hasAnyAction(c);
    if (!can) {
        G.over = (attacked || latent)
            ? { winner: other(c), title: 'Мат!', text: `${colorName(other(c))} побеждают.` }
            : { winner: null, title: 'Пат', text: 'У игрока нет возможных действий. Ничья.' };
        render(); showGameOver();
        return;
    }
    render();
}

// Скрытая банановая кожура врага: если съезжание с неё вернуло бы шах своему королю, хода не происходит:
// кожура раскрывается, а ход на эту клетку становится недоступен. Ход не тратится, можно выбрать другой.
function bananaCheckTrap(mv) {
    if (!G.bananas || !G.bananas.length) return false;
    const p = G.board[mv.fr][mv.fc];
    if (!p) return false;
    const col = p.c;
    const nb = cloneBoard(G.board);
    applyMove(nb, mv, 'q');
    const used = bananaSlideOnBoard(nb, mv.tr, mv.tc, col, true);      // вся цепочка кожур, и скрытых тоже
    const hidden = used.filter(x => x.owner !== col && x.owner !== 'n' && !x.revealed);
    if (!hidden.length) return false;      // скрытых кожур в цепочке нет: обычный ход
    if (safeAfter(nb, col)) return false;          // после съезжания король в безопасности: обычный ход
    hidden.forEach(x => { x.revealed = true; });
    sfx('trap');
    addLog('n', L(`🍌 На пути с ${sqName(mv.tr, mv.tc)} была спрятана банановая кожура: ход невозможен (король остался бы под шахом), кожура раскрыта`, `🍌 A banana peel was hidden on the way from ${sqName(mv.tr, mv.tc)}: that move is impossible (the king would be left in check), the peel is revealed`));
    return true;
}

// Скрытая ловушка Хода сурка врага: если возврат фигуры назад оставил бы своего короля под шахом, хода не происходит:
// ловушка раскрывается, а ход на эту клетку становится недоступен. Ход не тратится, можно выбрать другой.
function hogCheckTrap(mv) {
    if (!G.hogs || !G.hogs.length) return false;
    const p = G.board[mv.fr][mv.fc];
    if (!p) return false;
    const col = p.c;
    const h = G.hogs.find(x => x.r === mv.tr && x.c === mv.tc && x.owner !== col && !x.visible);
    if (!h) return false;
    const nb = cloneBoard(G.board);
    applyMove(nb, mv, 'q');
    if (!hogReturnOnBoard(nb, mv, col, true)) return false;      // ловушка на этой фигуре не сработает: обычный ход
    if (safeAfter(nb, col)) return false;                         // после возврата король в безопасности: обычный ход
    h.visible = true;
    sfx('rewind');
    addLog('n', L(`⏳ На ${sqName(mv.tr, mv.tc)} была спрятана ловушка Хода сурка: ход невозможен (король остался бы под шахом), ловушка раскрыта`, `⏳ A Groundhog Move trap was hidden on ${sqName(mv.tr, mv.tc)}: that move is impossible (the king would stay in check), the trap is revealed`));
    return true;
}

function tryMove(mv, ctx) {
    if (mv.decoy) { if (!mv.redirect) return; mv = mv.redirect; }   // «сквозь» невидимую фигуру: на деле рубка её (или ход невозможен)
    if (bananaCheckTrap(mv) || hogCheckTrap(mv)) { G.sel = null; G.moves = []; afterTrapReveal(); return; }
    ctx = ctx || (G.bonus ? { bonus: true, zw: G.bonus.kind === 'zw' ? G.bonus.step : 0 } : {});
    if (!G.bonus && !ctx.pairSecond && !ctx.apo && !ctx.charge) {      // Зарядка: ход заряженного робота бесплатный (обычный ход остаётся), но им нельзя ставить шах
        const q0 = G.board[mv.fr][mv.fc];
        if (chargeFree(q0, mv.fr, mv.fc) && !engGivesCheck(mv) && !G.board[mv.tr][mv.tc]) ctx = { ...ctx, charge: true, cuid: uidOf(q0), cpiece: q0 };      // рубить и шаховать бесплатным ходом нельзя: такой ход обычный, заряд остаётся
    }
    G.sel = null; G.moves = [];
    if (mv.promo) {
        const victim = G.board[mv.tr][mv.tc];
        if (!(victim && victim.shield && !supOpen(G.board, victim))) { showPromo(mv, ctx); return; }
    }
    executeMove(mv, 'q', ctx);
}

// Король после шаха создаёт иллюзию (пассивка Экстрасенса)
function makeKingGhost(kr, kc, br, bc, realText, ghostText) {
    const k = G.board[kr][kc];
    const id = G.nextPair++;
    k.pair = id;
    G.board[br][bc] = { ...k, ghost: true, pair: id, moved: true };
    G.fx.push({ r: br, c: bc, type: 'ghost' }, { r: kr, c: kc, type: 'ghost' });   // оба короля появляются одновременно
    sfx('illusion');
    G.last = null;                                  // подсветка не должна выдавать настоящего короля
    const parts = [realText, ghostText];            // оба хода в одной строке, порядок случайный
    if (rnd() < 0.5) parts.reverse();
    addLog(G.turn, parts.join(' и '));
    addLog('n', '👀 Двоится в глазах: король оставил свою иллюзию');
}

function executeMove(mv, promo, ctx) {
    ctx = ctx || {};
    const b = G.board, p = b[mv.fr][mv.fc], col = p.c;
    const sym = pieceSym(p), note = p.t === 'p' ? '' : sym;
    const from = sqName(mv.fr, mv.fc), to = sqName(mv.tr, mv.tc);
    if (G.guess && col !== G.guess.by) {      // пассивка Гадалки: угадала ли она, какой фигурой походит враг
        const gs = G.guess; G.guess = null;
        if (p.uid && p.uid === gs.uid) {
            (HEROES[G.hero[gs.by]].abilities || []).forEach(k => { if (G.cd[gs.by][k] > 0) G.cd[gs.by][k]--; });
            G.log.push({ c: gs.by, text: '📖 Догадка верна: перезарядка всех способностей −1', n: logNo(), only: gs.by });
        } else G.log.push({ c: gs.by, text: '📖 Догадка не оправдалась', n: logNo(), only: gs.by });
    }
    delete p.fogSeen;
    HATCH_UNDO = null;
    if (G.hatches && G.hatches.length && G.hatches.some(h => h.r === mv.tr && h.c === mv.tc) &&
        G.hatches.some(h => !(h.r === mv.tr && h.c === mv.tc) && b[h.r][h.c] && b[h.r][h.c].invis && !b[h.r][h.c].ghost && b[h.r][h.c].c !== col)) {
        const { log: _lg, ...restG } = G;
        HATCH_UNDO = { state: structuredClone(restG), logLen: G.log.length };      // если выход окажется занят невидимкой, ход отменится
    }
    if (kSafe(p) && !p.ghost && !mv.castle) ghostBlockers(G.board, other(p.c), mv.tr, mv.tc).forEach(([gr, gc]) => vanishGhost(gr, gc, 'король встал под её угрозу'));
    const sawed = wrapsOf(p) && !mv.castle && !mv.possess && crossedEdge(mv);      // фигура Фокусника прошла через край доски
    const wasGhost = !!p.ghost, pair = p.pair;
    const extra = !!(ctx.bonus || ctx.apo || ctx.pairSecond);
    let skipMate = false;                       // иллюзия короля при рождении не делает хода

    // Пассивка Экстрасенса: куда ещё мог уйти король из-под шаха
    let kgAlt = null;
    if (p.t === 'k' && !wasGhost && !p.pair && G.check && !extra && !mv.castle && G.hero[col] === 'hypnotist') {
        kgAlt = legalMovesAt(b, mv.fr, mv.fc)
            .filter(m => !m.castle && !m.ep && !b[m.tr][m.tc] && !(m.tr === mv.tr && m.tc === mv.tc));
    }

    const res = applyMove(b, mv, promo);
    if (sawed) { const so = p.orig || p.c; if (G.cd[so]) G.cd[so].sawing = CONFIG.sawingCooldown + 1; }      // +1: уменьшится в начале следующего хода, а блок должен держаться все 3 следующих хода
    if (ctx.restoreC) p.c = ctx.restoreC;                 // Апокалипсис: чужой зомби возвращается к своему цвету
    const own = res.dead.find(d => d !== p && d.c === col && !d.ghost);   // срубленная своя фигура
    const cap = res.dead.some(d => d !== p && d.c !== col);
    if (ctx.pairSecond) G.pairStep = null;
    res.dead.forEach(d => { if (!d.ghost) toGrave(d); });
    res.vanished.forEach(({ r, c, g }) => {
        const o = findOriginal(g.pair);
        if (o) delete o.p.pair;
        G.fx.push({ r, c, type: 'poof' });
        sfx('poof');
        addLog('n', `🎭 Иллюзия на ${sqName(r, c)} рассеялась (${g.c === col ? 'своя фигура' : 'сквозь неё прошла фигура'})`);
    });

    // Иллюзии: двойник больше не повторяет ходы, но превращение оригинала его рассеивает
    if (wasGhost && res.burned && pair) { const o = findOriginal(pair); if (o) delete o.p.pair; }
    if (!wasGhost && pair && mv.promo && !res.thorn && !res.burned) {
        const gi = findGhost(pair);
        if (gi) vanishGhost(gi.r, gi.c, 'оригинал изменился');
    }

    // Оригинал срубил фигуру или дал шах: его иллюзия рассеивается
    if (!wasGhost && pair && !res.thorn && !res.burned && (cap || own || kingAttacked(b, other(col)))) {
        const gi = findGhost(pair);
        if (gi) vanishGhost(gi.r, gi.c, cap || own ? 'оригинал срубил фигуру' : 'оригинал дал шах');
    }

    // Король ушёл из-под шаха: куда можно поставить его иллюзию
    let kgBs = [];
    if (kgAlt && !res.thorn && !res.burned && !cap && !own) {      // король срубил фигуру: по рубке видно настоящего, иллюзия не нужна
        const seen = new Set();
        kgBs = kgAlt.filter(m => {
            const k = m.tr * N + m.tc;
            if (seen.has(k)) return false;
            seen.add(k);
            return ghostViable(b, m.tr, m.tc, p, mv.tr, mv.tc);
        });
    }
    if (p.soul) { const e = G.soulList.find(x => x.p === p); if (e) e.pos = [mv.tr, mv.tc]; }

    let text;
    if (mv.castle) text = mv.tc === 6 ? 'O-O' : 'O-O-O';
    else {
        text = `${note}${from}${cap || own ? '×' : '–'}${to}`;
        if (mv.promo && !res.thorn && !res.burned) text += '=' + SYM[promo];
        if (mv.ep) text += ' (на проходе)';
        if (sawed) text += ' 🪚 (через край доски)';      // фигура Фокусника прошла через край
    }
    if (res.capBack) {
        text += res.capSaved ? ` 🤡 колпак слетел с ${pieceSym(res.capBack)} на ${to}: ${sym} осталась жива` : res.guard ? ` 🤡 колпак слетел с ${pieceSym(res.capBack)} на ${to}: ${sym} должна была погибнуть` : ` 🤡 колпак слетел с ${pieceSym(res.capBack)} на ${to}: ${sym} погибла`;
        G.fx.push({ r: mv.tr, c: mv.tc, type: 'boom' });
        sfx('thorn');
    } else if (res.thorn) {
        text += ` 🌵 шипы уничтожили ${sym}`;
        G.fx.push({ r: mv.tr, c: mv.tc, type: 'thorn' });
        sfx('thorn');
    } else if (res.burned) {
        text += res.supKill ? ` ⚛ ${sym} срублена вернувшейся фигурой` : res.saved ? (res.sharp ? ' 🗡 острая клетка' : ' 🔥 горящая клетка') : res.sharp ? ` 🗡 ${sym} погиб на острой клетке` : ` 🔥 ${sym} сгорел в огне`;
        G.fx.push({ r: mv.tr, c: mv.tc, type: 'boom' });
        sfx('boom');
    } else {
        G.fx.push({ r: mv.tr, c: mv.tc, type: kgBs.length ? 'ghost' : 'land' });
        sfx(kgBs.length ? 'illusion' : (cap || own ? 'capture' : 'move'));
    }

    const harvest = !!(own && own.t === 'p' && !res.thorn && !res.burned && !extra && G.hero[col] === 'necromancer' && !(G.cd[col].harvest > 0));
    if (harvest) text += ' 🌾';

    G.ep = (mv.double && !wasGhost) ? { r: (mv.fr + mv.tr) / 2, c: mv.fc, pr: mv.tr, pc: mv.tc } : null;
    const wasInvis = !!p.invis;      // была ли фигура уже невидимой до этого хода
    if (p.fukashiHeld) { delete p.fukashiHeld; if (!cap && !own && !res.thorn && !res.burned) p.invis = true; }      // Фукаши: раскрытая попыткой постановки фигура после хода снова невидима (если не рубила; шах и угроза пешки раскроют её по обычным правилам)
    const hideMove = (!!p.invis || (!kSafe(p) && !p.ghost && fogAt(mv.tr, mv.tc))) && !res.thorn && !res.burned;      // ход невидимой фигуры и ход в дым не выдаём
    const intoFog = !kSafe(p) && fogAt(mv.tr, mv.tc) && !wasInvis && !res.thorn && !res.burned;      // фигура шагнула в туман из видимости
    const fogText = `🌫️ ${sym} с ${from} уходит в туман`;
    G.last = (kgBs.length || hideMove || intoFog) ? null : { fr: mv.fr, fc: mv.fc, tr: mv.tr, tc: mv.tc };
    if (!kgBs.length) {
        if (intoFog) { if (p.ghost) addLog(col, fogText); else logHidden(col, p, text, fogText); }
        else if (hideMove) logHidden(col, p, text);
        else addLog(col, text);
    }
    if (res.released) addLog('n', `🌀 ${sym} срубила фигуру и вырывается из-под гипноза`);
    if (res.guard) {
        const gd = res.guard;
        G.fx.push({ r: gd.from[0], c: gd.from[1], type: 'revive' });
        addLog('n', `👼 Ангел-хранитель: ${pieceSym(gd.a)} с ${sqName(gd.from[0], gd.from[1])} меняется местами с ${pieceSym(gd.v)} и гибнет вместо неё`);
    }
    (res.supBack || []).forEach(({ q, from: f0, to: t0 }) => {
        G.fx.push({ r: f0[0], c: f0[1], type: 'poof' }, { r: t0[0], c: t0[1], type: 'ghost' });
        sfx('illusion');
        addLog('n', `⚛ Суперпозиция: ${pieceSym(q)} с ${sqName(f0[0], f0[1])} возвращается на ${sqName(t0[0], t0[1])}`);
    });
    if (p.invis && !p.fog && cap && !res.thorn && !res.burned) revealPiece(mv.tr, mv.tc, 'она срубила фигуру');

    // Король ушёл из-под шаха: оставляет иллюзию
    if (kgBs.length === 1) {
        skipMate = true;
        makeKingGhost(mv.tr, mv.tc, kgBs[0].tr, kgBs[0].tc, text, `${note}${from}–${sqName(kgBs[0].tr, kgBs[0].tc)}`);
    } else if (kgBs.length > 1) {
        G.fx = G.fx.filter(x => !(x.r === mv.tr && x.c === mv.tc));   // до выбора клетки не выдаём, куда ушёл король
        G.sel = null; G.moves = [];
        G.mode = { type: 'kghost', locked: true, from: [mv.tr, mv.tc], to: [mv.tr, mv.tc], orig: [mv.fr, mv.fc], kp: { ...p }, cells: kgBs.map(m => [m.tr, m.tc]), text, note, fromSq: from };
        render();
        return;                                     // ход закончится после выбора клетки
    }

    const tail0 = () => {
        // Зарядка: бесплатный ход робота сделан, дальше обычный ход
        if (ctx.charge) {
            if (!G.chargeUsed) G.chargeUsed = [];
            G.chargeUsed.push(ctx.cuid);
            if (ctx.cpiece) ctx.cpiece.chg = 0;      // заряд потрачен
            addLog('n', '🔋 Заряд потрачен: бесплатный ход робота сделан, обычный ход ещё впереди');
            sweepChargers(true);      // фигура, вставшая на плитку-зарядку этим ходом, получает разряд сразу
            sweepMid();
            continueTurn();
            return;
        }
        // Апокалипсис: зомби сходил вне очереди, обычный ход ещё впереди
        if (ctx.apo) {
            G.cd[col][ctx.cdKey] = cdOf(col, ctx.cdKey);
            G.lastAb[col] = 'apocalypse';
            G.noZForce = true;
            addLog('n', '☠️ Апокалипсис: обязательная рубка зомби отменена до конца хода');
            sweepChargers(true); sweepMid();
            continueTurn();
            return;
        }

        // ZA WARUDO: первый ход сделан (без шаха), впереди второй
        if (ctx.zw === 1) {
            G.bonus = { kind: 'zw', step: 2 };
            addLog('n', '🕰️ ZA WARUDO: второй ход');
            sweepChargers(true); sweepMid();
            continueTurn();
            return;
        }

        // Жатва: срубили свою пешку
        if (harvest) {
            G.cd[col].harvest = CONFIG.harvestCooldown;      // после срабатывания Жатва уходит на перезарядку, как Распиливание
            sfx('harvest');
            if (kingAttacked(b, other(col))) {
                Object.keys(G.cd[col]).forEach(k => { if (G.cd[col][k] > 0) G.cd[col][k]--; });
                addLog('n', '🌾 Жатва с шахом: перезарядка способностей −1, доп. хода нет');
                endTurn();
            } else {
                G.bonus = { kind: 'harvest' };
                addLog('n', '🌾 Жатва: дополнительный ход');
                sweepChargers(true); sweepMid();
                continueTurn();
            }
            return;
        }

        endTurn();
    };
    const tail = () => { if (hatchTrigger(p, mv, tail0)) return; tail0(); };      // потайной люк: фигура может провалиться

    // Иллюзия: оригинал и двойник ходят вместе, вторая фигура пары обязана сходить следом
    if (ctx.pairSecond) { ctx.tail(); return; }
    const mate = !skipMate && p.pair && !res.thorn && !res.burned ? (wasGhost ? findOriginal(p.pair) : findGhost(p.pair)) : null;
    if (mate) {
        G.forced = [];
        G.sel = null; G.moves = [];
        if (selectableMoves(mate.r, mate.c).length) {
            G.pairStep = { r: mate.r, c: mate.c, tail };
            render();
            return;
        }
    }
    tail();
}

/* ---------- Ход — это ложь (Экстрасенс) ---------- */
// Настоящий ход (невидимая фигура) и фейковый (иллюзия): оба обычные ходы этой фигуры, без дополнительных ограничений.
// Раскрытие невидимости и рассеивание иллюзии идут по обычным правилам: ошибка игрока считается зевком.
function lieOptions(r, c, first) {
    const b = G.board, p = b[r][c], res = [];
    if (!p || p.ghost || p.pair || p.frozen > 0 || p.snared > 0 || kSafe(p) || p.orig || p.invis || p.lie) return res;
    const moves = legalMovesAt(b, r, c).filter(m => !m.promo && !m.castle && !m.ep);
    const empties = moves.filter(m => !b[m.tr][m.tc]);
    for (const R of moves) {
        const nb = cloneBoard(b);
        const sim = applyMove(nb, R, 'q');
        if (sim.burned || sim.thorn) continue;
        const Fs = empties.filter(F => !(F.tr === R.tr && F.tc === R.tc));
        if (Fs.length) { res.push({ R, Fs }); if (first) return res; }
    }
    return res;
}

// «Ход — это ложь»: настоящая невидимая фигура и видимый фейк встают одновременно. Потайные люки работают так же, как при создании иллюзии,
// но ход (анимация) происходит только после выбора выходов
function doLie(from, R, F) {
    const b = G.board, p = b[from[0]][from[1]];
    const preview = { ...p, ghost: true };
    hatchPlan([{ p, to: [R.tr, R.tc], label: 'Настоящая фигура', from }, { p: preview, to: [F.tr, F.tc], label: 'Фейк', from }],
        chosen => doLieApply(from, R, F, chosen), (r, c) => hatchPlanBump(r, c));
}
function doLieApply(from, R, F, chosen) {
    const b = G.board, p = b[from[0]][from[1]], col = p.c;
    const note = p.t === 'p' ? '' : pieceSym(p), fromS = sqName(from[0], from[1]);
    const id = G.nextPair++;
    const ghost = { ...p, x: [...(p.x || [])], ghost: true, pair: id, moved: true, lieOf: uidOf(p) };
    delete ghost.soul; delete ghost.scared; delete ghost.uid;
    const res = applyMove(b, R, 'q');
    res.dead.forEach(d => { if (!d.ghost) toGrave(d); });
    const cap = res.dead.some(d => d !== p && d.c !== col);
    p.pair = id;
    p.invis = true; p.lie = true; p.lieFake = [F.tr, F.tc];
    b[F.tr][F.tc] = ghost;                          // фейк: обычная иллюзия со всеми условиями рассеивания
    G.ep = null;
    const lieKey = G.mode && G.mode.via ? G.mode.via : 'lie';      // через зеркало перезарядка уходит на кнопку зеркала
    G.cd[col][lieKey] = cdOf(col, lieKey);
    G.fx.push({ r: F.tr, c: F.tc, type: 'land' });
    sfx('move');
    G.last = { fr: from[0], fc: from[1], tr: F.tr, tc: F.tc };
    addLog(col, `${note}${fromS}–${sqName(F.tr, F.tc)}`);       // в журнале виден только фейковый ход
    G.mode = null;
    hatchApplyPlan([{ p }, { p: ghost }], chosen);      // потайные люки: настоящая фигура и фейк появляются из выбранных одновременно
    const gpos = pieceObjAt(ghost);
    if (gpos) p.lieFake = [gpos[0], gpos[1]];
    if (cap) { const at = pieceObjAt(p); if (at) revealLie(at[0], at[1]); }                 // рубка выдаёт невидимую фигуру сразу
    endTurn();
}

function removeDecoys(p) {
    G.board.forEach((row, r) => row.forEach((g, c) => {
        if (g && g.ghost && g.lieOf === p.uid) { G.board[r][c] = null; G.fx.push({ r, c, type: 'poof' }); }
    }));
}

function revealLie(r, c) {
    const p = G.board[r][c], fk = p.lieFake || [r, c];
    removeDecoys(p);
    delete p.invis; delete p.lie; delete p.lieFake; delete p.pair;
    G.lastAb[p.c] = 'lie';      // правда раскрыта: теперь это заклинание видно, и зеркало Мага может его повторить
    G.fx.push({ r, c, type: 'ghost' });
    sfx('poof');
    addLog('n', `🤥 Ход — это ложь: ${pieceSym(p)} на самом деле на ${sqName(r, c)} (показывали ${sqName(fk[0], fk[1])})`);
}

// После хода врага правда раскрывается
function revealLies(c) {
    G.board.forEach((row, r) => row.forEach((p, cc) => { if (p && p.lie && p.c !== c) revealLie(r, cc); }));
    G.board.forEach((row, r) => row.forEach((g, cc) => {      // иллюзии, оставшиеся без владельца
        if (g && g.ghost && g.lieOf && g.c !== c) { G.board[r][cc] = null; G.fx.push({ r, c: cc, type: 'poof' }); }
    }));
}

// Ходы зомби под управлением Апокалипсиса: чужой зомби ходит как фигура игрока (рубит свои же фигуры)
function zombieMoves(r, c, col) {
    const p = G.board[r][c];
    // Апокалипсис это дополнительный ход, после него ещё будет обычный: под шахом зомби может сходить и не спасая короля (короля рубить нельзя)
    const moves = () => {
        if (!kingAttacked(G.board, col)) return legalMovesAt(G.board, r, c);
        return pseudoMoves(G.board, r, c).filter(mv => { const t = G.board[mv.tr][mv.tc]; return !(t && t.t === 'k') && !mv.castle; });
    };
    if (p.c === col) return moves();
    const o = p.c;
    p.c = col;
    try { return moves(); } finally { p.c = o; }
}

function finishAbility(key, text) {
    abilityBanner(key);
    const col = G.turn;
    const cdKey = G.mode && G.mode.via ? G.mode.via : key;
    G.cd[col][cdKey] = cdOf(col, cdKey);
    G.lastAb[col] = key;
    addLog(col, text);
    if (G.screamed && key !== 'scream') { G.screamed = false; G.archUsed = false; G.ep = null; endTurn(); return; }      // после Скримера любая способность, даже бесплатная (Ритуал), заканчивает ход
    if (key === 'fenyan' || key === 'ritual' || key === 'bumpuku' || key === 'fog' || key === 'guardian' || key === 'virus' || key === 'charm' || key === 'pact' || FORTUNE_KEYS.includes(key)) { continueTurn(); return; }   // свободное действие: после него обычный ход
    G.ep = null;
    if (key === 'scream' && G.hero[col] !== 'architect') {      // после Скримера обязательно нужна другая способность; ходить фигурой нельзя, нет способностей: ход пропускается
        G.archUsed = true; G.screamed = true;
        continueTurn();
        return;
    }
    if (G.hero[col] === 'architect') {      // пассивка «Мастер на все руки»: способности не заканчивают ход
        G.archUsed = true;
        continueTurn();
        return;
    }
    endTurn();
}

function useAbility(key, r, c, ref) {
    const col = G.turn, A = ABILITIES[key];
    const target = G.board[r][c];
    let text = '';
    G.last = null;

    if (key === 'resurrect' || key === 'raise') {
        const d = G.grave[ref.col].splice(ref.idx, 1)[0];
        G.board[r][c] = { ...mk(d.t, col), x: [...(d.x || [])], rob: d.rob, moved: true, zombie: key === 'raise' };
        text = `${A.icon} ${A.name}: ${pieceSym(d)} ${key === 'raise' ? 'встаёт зомби' : 'возвращается'} на ${sqName(r, c)}`;
        G.fx.push({ r, c, type: key === 'raise' ? 'raise' : 'revive' });
        if (key !== 'raise') G.fx.push({ r, c, type: 'heaven' });      // воскрешение Паладина: фигура спускается с небес
        sfx(key === 'raise' ? 'raise' : 'choir');      // воскрешение Паладина: ангельский хор
    } else if (key === 'guardian') {
        target.altruist = CONFIG.guardianTurns + 1;
        text = `${A.icon} ${A.name}: ${pieceSym(target)} ${sqName(r, c)} самоотверженна (${CONFIG.guardianTurns} ${plural(CONFIG.guardianTurns)})`;
        G.fx.push({ r, c, type: 'shield' });
        sfx('shield');
    } else if (key === 'purify') {
        if (target.lie) revealLie(r, c);
        if (target.hare && Number.isFinite(target.hare.left)) revertHare(r, c, target);      // временный заяц (от Ассистента) это дебафф и снимается; постоянный заяц из редактора остаётся
        if (target.chg) addLog('n', `🔋 Очищение снимает заряд с робота на ${sqName(r, c)}`);
        if (target.hypno && target.orig) target.c = target.orig;            // гипноз тоже снимается
        if (target.cap > 0) addLog('n', `🤡 Колпак слетел с ${pieceSym(target)} на ${sqName(r, c)} (Очищение)`);
        ['cap', 'capBy', 'betray', 'scared', 'scaredT', 'zombie', 'shield', 'altruist', 'preds', 'sup', 'lure', 'hypno', 'orig', 'fresh', 'bomb', 'bombBy', 'invis', 'phase', 'x', 'chg', 'onChg', 'warded'].forEach(f => { delete target[f]; });
        target.frozen = 0; target.snared = 0; target.shield = false;
        if (target.soul) { delete target.soul; G.soulList = G.soulList.filter(e => e.p !== target); }
        target.warded = CONFIG.wardTurns + 1;
        text = `${A.icon} ${A.name}: ${pieceSym(target)} ${sqName(r, c)} очищена и защищена от магии (${CONFIG.wardTurns} ${plural(CONFIG.wardTurns)})`;
        G.fx.push({ r, c, type: 'shield' });
        sfx('shield');
    } else if (key === 'virus') {
        G.virus.push({ r, c, owner: col });
        text = `${A.icon} ${A.name}: заражённая плитка на ${sqName(r, c)}`;
        G.fx.push({ r, c, type: 'cast' });
        sfx('raise');
    } else if (key === 'vine') {
        G.vines.push({ r, c, owner: col, left: CONFIG.vineTurns + 1 });   // +1: в конце этого же хода счётчик уменьшится
        text = `${A.icon} ${A.name}: лоза на ${sqName(r, c)}`;
        G.fx.push({ r, c, type: 'cast' });
        sfx('trap');
    } else if (key === 'ritual') {
        G.rituals.push({ r, c, owner: col });
        text = `${A.icon} ${A.name}: призрачная плитка на ${sqName(r, c)}`;
        G.fx.push({ r, c, type: 'ghost' });
        sfx('illusion');
    } else if (key === 'bumpuku') {
        target.bomb = CONFIG.bumpukuTurns;
        target.bombBy = col;
        text = target.invis ? `${A.icon} ${A.name}: бомба повешена на невидимую фигуру`
            : `${A.icon} ${A.name}: бомба на ${pieceSym(target)} ${sqName(r, c)} (взрыв на ${CONFIG.bumpukuTurns}-м вашем ходу)`;
        if (!target.invis) G.fx.push({ r, c, type: 'cast' });
        sfx('cast');
    } else if (key === 'superposition') {
        target.sup = true;
        text = `${A.icon} ${A.name}: ${pieceSym(target)} ${sqName(r, c)} в суперпозиции`;
        G.fx.push({ r, c, type: 'ghost' });
        sfx('illusion');
    } else if (key === 'shield') {
        target.shield = CONFIG.shieldTurns + 1;   // +1: в конце этого же хода счётчик уменьшится
        text = `${A.icon} ${A.name} на ${pieceSym(target)} ${sqName(r, c)} (${CONFIG.shieldTurns} ${plural(CONFIG.shieldTurns)})`;
        G.fx.push({ r, c, type: 'shield' });
        sfx('shield');
    } else if (key === 'fireball') {
        G.fire.push({ r, c, owner: col, kind: 'fire' });
        text = `${A.icon} ${A.name} нацелен на ${sqName(r, c)} (взрыв в начале вашего следующего хода)`;
        G.fx.push({ r, c, type: 'cast' });
        sfx('cast');
    } else if (key === 'arrow') {
        G.fire.push({ r, c, owner: col, kind: 'arrow' });
        text = `${A.icon} ${A.name} нацелена на ${sqName(r, c)} (прилетит в начале вашего следующего хода)`;
        G.fx.push({ r, c, type: 'cast' });
        sfx('arrow');
    } else if (key === 'blunder') {
        target.cap = CONFIG.capTurns; target.capBy = col;
        text = `${A.icon} ${A.name}: на одну из фигур надет шутовской колпак (на какую, знает только Шут)`;
        sfx('trap');
    } else if (key === 'jaws') {
        G.board[r][c] = { ...mk('j', col), moved: true, life: CONFIG.jawsTurns + 1 };
        text = `${A.icon} ${A.name}: на ${sqName(r, c)} появляются челюсти (живут ${CONFIG.jawsTurns} ${plural(CONFIG.jawsTurns)})`;
        G.fx.push({ r, c, type: 'revive' });
        sfx('revive');
    } else if (key === 'prediction' || key === 'charlatan') {
        target.preds = (target.preds || []).concat([{ by: col, left: CONFIG.predTurns + 1, real: key === 'prediction' }]);      // +1: в конце этого же хода счётчик уменьшится; предсказания стакаются
        text = `🔮 Предсказание: ${pieceSym(target)} ${sqName(r, c)} получает предсказание`;
        G.fx.push({ r, c, type: 'cast' });
        sfx('cast');
    } else if (key === 'unlucky' || key === 'badomen') {
        G.omens = G.omens.filter(x => !(x.r === r && x.c === c));
        const life = key === 'unlucky' ? CONFIG.unluckyTurns : CONFIG.omenTurns;
        G.omens.push({ r, c, owner: col, left: life, total: life, key, real: key === 'unlucky' });
        text = '👁 Ловушка Гадалки установлена (место скрыто)';
        sfx('trap');
    } else if (key === 'trap') {
        G.traps = G.traps.filter(x => !(x.r === r && x.c === c));      // одинаковые ловушки: действует та, что поставлена последней
        G.traps.push({ r, c, owner: col });
        text = `${A.icon} ${A.name}: капкан установлен (место скрыто)`;
        sfx('trap');
    } else if (key === 'lure') {
        if (target) {
            target.lure = col;
            text = `${A.icon} ${A.name} цепляется на ${pieceSym(target)} ${sqName(r, c)}`;
        } else {
            G.lureCells.push({ r, c, owner: col });
            text = `${A.icon} ${A.name} лежит на ${sqName(r, c)}`;
        }
        G.fx.push({ r, c, type: 'cast' });
        sfx('cast');
    } else if (key === 'shomen') {
        G.fire.push({ r: -1, c, owner: col, kind: 'shomen' });
        for (let rr = 0; rr < N; rr++) G.fx.push({ r: rr, c, type: 'cast' });
        text = `${A.icon} ${A.name} нацелен на вертикаль ${FILES[c]} (удар в начале вашего следующего хода)`;
        sfx('cast');
    } else if (key === 'phase') {
        target.phase = true;
        text = `${A.icon} ${A.name}: ${pieceSym(target)} ${sqName(r, c)} стала прозрачной для своих`;
        G.fx.push({ r, c, type: 'ghost' });
        sfx('illusion');
    } else if (key === 'scream') {
        if (target.ghost) {
            vanishGhost(r, c, 'это была иллюзия', true);
            text = `${A.icon} ${A.name} по ${sqName(r, c)}: цель оказалась иллюзией и рассеялась`;
        } else {
            target.scared = true;
            if (target.t === 'p') target.scaredT = CONFIG.scaredPawnTurns;
            text = `${A.icon} ${A.name}: ${pieceSym(target)} ${sqName(r, c)} напугана (дальность хода 1${target.t === 'p' ? ', ' + CONFIG.scaredPawnTurns + ' хода' : ''})`;
            G.fx.push({ r, c, type: 'hypno' });
            sfx('scream');      // «ааааа»
        }
    } else if (key === 'fukashi') {
        target.invis = true;
        text = `${A.icon} ${A.name}: ${pieceSym(target)} на ${sqName(r, c)} стала невидимой`;
        if (ANIM.board) G.fx.push({ r, c, type: 'smoke', only: col }); else G.fx.push({ r, c, type: 'ghost' });
        sfx('flute');      // «ту-ду-дуууу»
    } else if (key === 'freeze' || key === 'hypnosis' || key === 'charm') {
        if (target.ghost) {
            vanishGhost(r, c, 'это была иллюзия', true);
            text = `${A.icon} ${A.name} по ${sqName(r, c)}: цель оказалась иллюзией и рассеялась`;
        } else if (key === 'freeze') {
            target.frozen = CONFIG.freezeTurns + (target.c === col ? 1 : 0);
            text = `${A.icon} ${A.name}: ${pieceSym(target)} ${sqName(r, c)} заморожен на ${CONFIG.freezeTurns} ${plural(CONFIG.freezeTurns)}`;
            G.fx.push({ r, c, type: 'freeze' });
            sfx('freeze');
        } else if (key === 'charm') {
            target.charm = Math.min(100, (target.charm | 0) + CONFIG.charmPct);
            text = `${A.icon} ${A.name}: ${pieceSym(target)} ${sqName(r, c)} очарована на ${target.charm}%`;
            G.fx.push({ r, c, type: 'hypno' });
            sfx('hypno');
        } else {
            target.orig = target.c; target.c = col;
            target.hypno = CONFIG.hypnoTurns; target.fresh = true;
            text = `${A.icon} ${A.name}: ${pieceSym(target)} ${sqName(r, c)} подчиняется на ${CONFIG.hypnoTurns} ${plural(CONFIG.hypnoTurns)}`;
            G.fx.push({ r, c, type: 'hypno' });
        }
    }
    finishAbility(key, text);
}

// Создание иллюзии: оригинал и копия встают одновременно. Если кто-то из них встал на потайной люк, выходы выбираются до хода (оригинал первым)
function doIllusion(from, A, B) {
    const b = G.board, p = b[from[0]][from[1]];
    const preview = { ...p, ghost: true };
    hatchPlan([{ p, to: [A.tr, A.tc], label: 'Оригинал', from }, { p: preview, to: [B.tr, B.tc], label: 'Иллюзия', from }],
        chosen => doIllusionApply(from, A, B, chosen), (r, c) => hatchPlanBump(r, c));
}
function doIllusionApply(from, A, B, chosen) {
    const b = G.board, p = b[from[0]][from[1]];
    const id = G.nextPair++;
    const note = p.t === 'p' ? '' : pieceSym(p);
    const fromS = sqName(from[0], from[1]);
    const ghost = { ...p, x: [...(p.x || [])], ghost: true, pair: id, moved: true };
    delete ghost.soul; delete ghost.scared;
    p.pair = id;
    const res = applyMove(b, A, 'q');
    res.dead.forEach(d => { if (!d.ghost) toGrave(d); });
    b[B.tr][B.tc] = ghost;
    G.ep = A.double ? { r: (A.fr + A.tr) / 2, c: A.fc, pr: A.tr, pc: A.tc } : null;
    // В журнале оба хода (фигуры и копии) в одной строке, порядок случайный
    const dest = [`${note}${fromS}–${sqName(A.tr, A.tc)}`, `${note}${fromS}–${sqName(B.tr, B.tc)}`];
    if (rnd() < 0.5) dest.reverse();
    G.fx.push({ r: A.tr, c: A.tc, type: 'ghost' }, { r: B.tr, c: B.tc, type: 'ghost' });
    sfx('illusion');
    G.last = null;
    hatchApplyPlan([{ p }, { p: ghost }], chosen);      // потайные люки: оригинал и копия появляются из выбранных одновременно
    // Оригинал срубил фигуру или дал шах прямо при создании: иллюзия тут же рассеивается
    let fade = '';
    const pos = pieceObjAt(p);
    if (!res.thorn && !res.burned && pos) {
        const capNow = res.dead.some(d => d !== p && d.c !== p.c);
        if (capNow) fade = 'оригинал срубил фигуру';
        else if (kingAttacked(b, other(p.c))) fade = 'оригинал дал шах';
    }
    const gpos = pieceObjAt(ghost);
    if (fade && gpos) vanishGhost(gpos[0], gpos[1], fade, true);
    finishAbility('illusion', `🎭 Иллюзия: ${dest[0]} и ${dest[1]}` + (fade ? ` (иллюзия сразу рассеялась: ${fade})` : ''));
}

function doFrank(from, to) {
    const b = G.board;
    const a = b[from[0]][from[1]], v = b[to[0]][to[1]];
    const aS = pieceSym(a), vS = pieceSym(v);
    eatApply(b, from[0], from[1], to[0], to[1]);
    if (v.soul) {                              // связь душ переходит к поглотившей фигуре
        G.soulList = G.soulList.filter(e => e.p !== v);
        if (!a.soul) { a.soul = true; G.soulList.push({ p: a, pos: [to[0], to[1]] }); }
    }
    G.fx.push({ r: to[0], c: to[1], type: 'zap' });
    sfx('zap');
    G.last = { fr: from[0], fc: from[1], tr: to[0], tc: to[1] };
    finishAbility('frankenstein',
        `🧪 Франкенштейн: ${aS} поглощает ${vS} на ${sqName(to[0], to[1])} и становится ${pieceSym(b[to[0]][to[1]])}`);
}

function doRescue(from, to) {
    const b = G.board, p = b[from[0]][from[1]];
    const sym = pieceSym(p);
    b[from[0]][from[1]] = null;
    p.moved = true;
    b[to[0]][to[1]] = p;
    const rd = ANIM.board ? 0.7 : 0;      // сначала фигура возносится, потом появляется на новом месте
    G.fx.push({ r: to[0], c: to[1], type: 'revive', delay: rd });
    queueAnim({ k: 'rescue', from: [from[0], from[1]], to: [to[0], to[1]] });
    sfxLater('revive', rd);
    G.last = { fr: from[0], fc: from[1], tr: to[0], tc: to[1] };
    finishAbility('rescue', `🪂 Спасение: ${sym} ${sqName(from[0], from[1])} → ${sqName(to[0], to[1])}`);
}

// Замешательство: вражеская фигура делает два настоящих хода подряд, второй выбирается уже после первого.
// Первый ход настоящий: фигура стоит на новой клетке, и на ней сразу срабатывают ловушки и плитки. Капкан (или гибель) заканчивает способность,
// «Ход сурка» возвращает фигуру назад (второй ход делается уже оттуда), банан сдвигает её, а на потайном люке вы сами выбираете, откуда она вылезет.
const pieceObjAt = p => { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (G.board[r][c] === p) return [r, c]; return null; };

function confusionSeconds(pos, col) {
    const b = G.board;
    return pseudoMoves(b, pos[0], pos[1])
        .filter(m => !m.promo && !m.castle && !m.ep && !b[m.tr][m.tc])
        .filter(m2 => { const nb2 = cloneBoard(b); if (applyMove(nb2, m2, 'q').burned) return false; return safeAfter(nb2, col); });
}

// Один настоящий ход фигуры без передачи очереди
function confusionMove(p, mv, step) {
    const sawed = wrapsOf(p) && !mv.castle && crossedEdge(mv);
    const res = applyMove(G.board, mv, 'q');
    if (sawed) { const so = p.orig || p.c; if (G.cd[so]) G.cd[so].sawing = CONFIG.sawingCooldown + 1; }
    res.sawed = sawed;
    res.dead.forEach(d => { if (!d.ghost) toGrave(d); });
    res.vanished.forEach(({ r, c, g }) => {
        const o = findOriginal(g.pair);
        if (o) delete o.p.pair;
        G.fx.push({ r, c, type: 'poof' });
        sfx('poof');
        addLog('n', `🎭 Иллюзия на ${sqName(r, c)} рассеялась (${g.c === G.turn ? 'своя фигура' : 'сквозь неё прошла фигура'})`);
    });
    if (!res.burned) { G.fx.push({ r: mv.tr, c: mv.tc, type: step === 1 ? 'land' : 'hypno' }); sfx(step === 1 ? 'move' : 'hypno'); }
    G.last = { fr: mv.fr, fc: mv.fc, tr: mv.tr, tc: mv.tc };
    G.ep = null;
    return res;
}

// Ловушки и плитки на клетке, где фигура остановилась после первого хода: 'dead', 'snared' или null
function confusionLanding(p) {
    const b = G.board;
    const pos = pieceObjAt(p);
    if (!pos) return 'dead';
    if (!p.ghost && !kSafe(p)) {
        const h = G.hogs.find(x => x.r === pos[0] && x.c === pos[1]), pv = p.prev;
        if (h && !(h.exempt && p.uid === h.exempt) && pv && !b[pv[0]][pv[1]]) {      // Ход сурка
            b[pv[0]][pv[1]] = p;
            b[pos[0]][pos[1]] = null;
            if (CONFIG.hogOnce) G.hogs = G.hogs.filter(x => x !== h);
            G.fx.push({ r: pos[0], c: pos[1], type: 'poof' }, { r: pv[0], c: pv[1], type: 'ghost' });
            addLog('n', p.invis ? '⏳ Ход сурка: невидимая фигура вернулась назад' : `⏳ Ход сурка: ${pieceSym(p)} возвращается с ${sqName(pos[0], pos[1])} на ${sqName(pv[0], pv[1])}`);
        }
    }
    sweepBananas(); sweepBurn(); sweepTraps(); sweepOmens(); sweepChargers(); sweepVirus(); sweepVines(); sweepLures(); sweepSharp(true); sweepGens();      // тот же порядок, что в конце обычного хода
    if (!pieceObjAt(p)) return 'dead';
    return p.snared > 0 ? 'snared' : null;
}

function endConfusion(via, text) {
    G.mode = { type: 'confusion', via };
    finishAbility('confusion', text);
}

function confusionStep1(from, m1) {
    const b = G.board, p = b[from[0]][from[1]], col = G.turn;
    const via = G.mode && G.mode.via;
    const note = p.t === 'p' ? '' : pieceSym(p), fs = sqName(from[0], from[1]);
    G.sel = null; G.moves = [];
    const r1 = confusionMove(p, m1, 1);
    addLog(col, `💫 Замешательство, первый ход: ${note}${fs} → ${sqName(m1.tr, m1.tc)}${r1.sawed ? ' 🪚 (через край доски)' : ''}`);
    const out = confusionLanding(p);
    const goOn = () => {
        const pos = pieceObjAt(p);
        if (!pos) { endConfusion(via, '💫 Замешательство: фигура погибла, второго хода нет'); return; }
        if (p.snared > 0) { endConfusion(via, `💫 Замешательство: ${note}${sqName(pos[0], pos[1])} в капкане, второго хода нет`); return; }
        const seconds = confusionSeconds(pos, col);
        if (!seconds.length) { endConfusion(via, `💫 Замешательство: у ${note}${sqName(pos[0], pos[1])} нет второго хода`); return; }
        G.mode = { type: 'confusion', via, stage: 'C', locked: true, from: pos, note, seconds, cells: seconds.map(x => [x.tr, x.tc]) };
        G.sel = { r: pos[0], c: pos[1] };
        render();
    };
    if (out) { goOn(); return; }
    const pos = pieceObjAt(p);
    if (hatchTrigger(p, { tr: pos[0], tc: pos[1] }, goOn)) return;      // вы выбираете, из какого люка вылезет фигура
    goOn();
}

function confusionStep2(m, m2) {
    const b = G.board, from = m.from, p = b[from[0]][from[1]], via = m.via, note = m.note;
    G.sel = null; G.moves = [];
    const res = confusionMove(p, m2, 2);
    const fin = () => endConfusion(via, `💫 Замешательство, второй ход: ${note}${sqName(from[0], from[1])} → ${sqName(m2.tr, m2.tc)}${res.sawed ? ' 🪚 (через край доски)' : ''}`);
    if (res.burned || !pieceObjAt(p)) { fin(); return; }
    if (hatchTrigger(p, m2, fin)) return;
    fin();
}

function doConveyor(at, dir) {
    const A = ABILITIES.conveyor, col = G.turn;
    G.conv.push({ r: at[0], c: at[1], dir, owner: col });
    G.fx.push({ r: at[0], c: at[1], type: 'cast' });
    sfx('cast');
    const name = { '-1,0': 'вверх', '1,0': 'вниз', '0,-1': 'влево', '0,1': 'вправо' }[dir.join(',')];
    finishAbility('conveyor', `${A.icon} ${A.name} на ${sqName(at[0], at[1])}: толкает ${name}`);
}

function doPortals(a, b2) {
    const A = ABILITIES.portals, col = G.turn, id = G.nextPortal++;
    G.portals = portalsWith(col, a, b2, id);
    G.fx.push({ r: a[0], c: a[1], type: 'ghost' }, { r: b2[0], c: b2[1], type: 'ghost' });
    sfx('illusion');
    finishAbility('portals', `${A.icon} ${A.name}: ${sqName(a[0], a[1])} ⇄ ${sqName(b2[0], b2[1])}`);
}

function doRelocate(from, to) {
    const A = ABILITIES.relocate;
    moveProps(from, to);
    G.fx.push({ r: to[0], c: to[1], type: 'cast' });
    sfx('cast');
    finishAbility('relocate', `${A.icon} ${A.name}: плитка ${sqName(from[0], from[1])} → ${sqName(to[0], to[1])}`);
}

// Соулмейты: две фигуры получают связь душ
function doSoul(a, b2) {
    const A = ABILITIES.soulmates, pa = G.board[a[0]][a[1]], pb = G.board[b2[0]][b2[1]];
    [[pa, a], [pb, b2]].forEach(([p, pos]) => { p.soul = true; G.soulList.push({ p, pos }); });
    G.fx.push({ r: a[0], c: a[1], type: 'cast' }, { r: b2[0], c: b2[1], type: 'cast' });
    sfx('hypno');
    finishAbility('soulmates', `${A.icon} ${A.name}: связь душ между ${pieceSym(pa)} ${sqName(a[0], a[1])} и ${pieceSym(pb)} ${sqName(b2[0], b2[1])}`);
}

// Гибель фигуры со связью душ убивает все такие фигуры в радиусе 3×3, цепочкой
function soulSync() {
    if (!G.soulList.length) return;
    for (let guard = 0; guard < 30; guard++) {
        const onBoard = new Map();
        G.board.forEach((row, r) => row.forEach((p, c) => { if (p && p.soul && !p.ghost) onBoard.set(p, [r, c]); }));
        G.soulList.forEach(e => { if (onBoard.has(e.p)) e.pos = onBoard.get(e.p); });
        const dead = G.soulList.filter(e => !onBoard.has(e.p));
        if (!dead.length) return;
        G.soulList = G.soulList.filter(e => onBoard.has(e.p));
        let killed = false;
        dead.forEach(e => {
            G.soulList.forEach(o => {
                const pos = onBoard.get(o.p);
                if (!pos || Math.abs(pos[0] - e.pos[0]) > 1 || Math.abs(pos[1] - e.pos[1]) > 1) return;
                if (magicProof(G.board, pos[0], pos[1])) return;
                G.board[pos[0]][pos[1]] = null;
                toGrave(o.p);
                onBoard.delete(o.p);
                killed = true;
                G.soulList.push({ p: o.p, pos });         // следующий проход обработает и его гибель (цепочка)
                G.fx.push({ r: pos[0], c: pos[1], type: 'boom' });
                addLog('n', `🔗 Связь душ: ${pieceSym(o.p)} на ${sqName(pos[0], pos[1])} гибнет вслед за ${sqName(e.pos[0], e.pos[1])}`);
            });
        });
        if (!killed) return;
        sfx('capture');
    }
}

// Фен-Янь: клетки цвета parity (0 светлые, 1 тёмные) становятся острыми
function doFenyan(parity) {
    const A = ABILITIES.fenyan, skip = [];
    G.board.forEach((row, r) => row.forEach((p, c) => { if (p) skip.push(r + ',' + c); }));      // клетки с фигурами острыми не становятся
    G.sharp.push({ parity, owner: G.turn, left: 2, skip });
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if ((r + c) % 2 === parity && !skip.includes(r + ',' + c)) G.fx.push({ r, c, type: 'cast' });
    sfx('cast');
    G.last = null;
    finishAbility('fenyan', `${A.icon} ${A.name}: ${parity === 0 ? 'светлые' : 'тёмные'} клетки острые (ваш ход и ход врага). Теперь сделайте ход`);
}

// Пассивка Самурая: король телепортируется на безопасное свободное поле, тратя ход
function doTeleport(r, c) {
    const col = G.turn, k = findKing(G.board, col);
    const kp = G.board[k[0]][k[1]];
    const from = sqName(k[0], k[1]);
    G.board[k[0]][k[1]] = null;
    kp.moved = true;
    G.board[r][c] = kp;
    G.fx.push({ r: k[0], c: k[1], type: 'poof' }, { r, c, type: 'ghost' });
    abilityBanner('teleport');
    sfx('illusion');
    G.last = { fr: k[0], fc: k[1], tr: r, tc: c };
    G.cd[col].teleport = cdOf(col, 'teleport');
    G.ep = null;
    G.mode = null;
    addLog(col, `🌀 Кагэватари: король ${from} → ${sqName(r, c)}`);
    endTurn();
}

// Пассивка Охотника: метка стрелы возле короля, ход не тратится
function placeAim(r, c) {
    const col = G.turn;
    G.fire.push({ r, c, owner: col, kind: 'arrow' });
    G.cd[col].aim = cdOf(col, 'aim');
    G.fx.push({ r, c, type: 'cast' });
    abilityBanner('aim');
    sfx('arrow');
    addLog(col, `🎯 Меткий глаз: стрела нацелена на ${sqName(r, c)} (ход не потрачен)`);
    G.mode = null; G.sel = null; G.moves = [];
    render();
}

// Способности без цели: ZA WARUDO и Мисклик!
function instantAbility(k, via) {
    const col = G.turn, cdKey = via || k;
    G.mode = null; G.sel = null; G.moves = [];
    if (k === 'zawarudo') {
        G.cd[col][cdKey] = cdOf(col, cdKey);
        G.lastAb[col] = k;
        G.bonus = { kind: 'zw', step: 1 };
        abilityBanner('zawarudo');
        sfx('zawarudo');      // голос из видео
        addLog(col, `${ABILITIES.zawarudo.icon} ZA WARUDO! Время остановлено: два хода подряд, первым нельзя ни шаховать, ни рубить`);
        continueTurn();
    } else if (k === 'misclick') {
        const n = HIST.length, snap = HIST[n - 3];
        REW.undo = true;      // для перемотки: убрать только два отменённых хода
        // перезарядка Мисклика (и зеркала) не зависит от перемотки времени, иначе два Повелителя могли бы отматывать друг друга бесконечно
        const keepCd = { w: { misclick: G.cd.w.misclick, copy: G.cd.w.copy }, b: { misclick: G.cd.b.misclick, copy: G.cd.b.copy } };
        G = structuredClone(snap.state);
        HIST = HIST.slice(0, n - 2);
        ['w', 'b'].forEach(sd => { if (keepCd[sd].misclick !== undefined) G.cd[sd].misclick = keepCd[sd].misclick; if (keepCd[sd].copy !== undefined) G.cd[sd].copy = keepCd[sd].copy; });
        G.cd[col][cdKey] = cdOf(col, cdKey);
        G.lastAb[col] = 'misclick';
        abilityBanner('misclick');
        sfx('rewind');
        addLog(col, `${ABILITIES.misclick.icon} Мисклик! Время отмотано: отменены ход противника и ваш предыдущий ход`);
        computeState(col);
        render();
    } else if (k === 'pact') {      // свиток: на сколько ходов перемирие выбирает игрок
        G.mode = { type: 'pact', cells: [], via };
        render();
    }
}

// Пассивка Повелителя времени: замедляет способности врага
// Ход сурка: на пустой клетке скрыто и бесплатно, на фигуре видно и тратит ход
function doGroundhog(r, c) {
    const col = G.turn, via = G.mode && G.mode.via, cdKey = via || 'groundhog';
    const target = G.board[r][c];
    if (hiddenFor(target, col)) revealPiece(r, c, 'на неё применили Ход сурка');      // это уже «фигура под ловушкой»: ход тратится
    G.hogs = G.hogs.filter(h => !(h.r === r && h.c === c));      // одинаковые ловушки: действует последняя
    G.hogs.push({ r, c, owner: col, exempt: target ? uidOf(target) : null, visible: !!target });
    if (target) {
        G.fx.push({ r, c, type: 'cast' });
        sfx('rewind');
        finishAbility('groundhog', `${ABILITIES.groundhog.icon} ${ABILITIES.groundhog.name}: временная ловушка на ${sqName(r, c)}`);
        return;
    }
    G.cd[col][cdKey] = cdOf(col, cdKey);
    G.lastAb[col] = 'groundhog';
    abilityBanner('groundhog');
    addLog(col, `${ABILITIES.groundhog.icon} ${ABILITIES.groundhog.name}: временная ловушка установлена (место скрыто)`);
    G.mode = null; G.sel = null; G.moves = [];
    sfx('rewind');
    render();
}

function doTimeSlow(k) {
    const col = G.turn, en = other(col), parts = [];
    HEROES[G.hero[en]].abilities.forEach(a => {
        if (a === k) {
            G.cd[en][a] += 2;
            G.cdBonus[en][a] = (G.cdBonus[en][a] || 0) + 1;
            parts.push(`${ABILITIES[a].name} +2 (и +1 навсегда)`);
        }
        else if (G.cd[en][a] > 0) { G.cd[en][a] += 1; parts.push(`${ABILITIES[a].name} +1`); }
    });
    G.cd[col].timeslow = cdOf(col, 'timeslow');
    abilityBanner('timeslow');
    sfx('rewind');
    addLog(col, `${PASSIVES.timeslow.icon} Замедление времени: перезарядка врага ${parts.join(', ')}`);
    G.mode = null; G.sel = null; G.moves = [];
    if (CONFIG.timePassiveCostsTurn) { G.ep = null; endTurn(); } else render();
}

// Можно ли сейчас применить пассивку с кнопкой (Меткий глаз / Кагэватари)
function canPassive(col, k) {
    if (G.cd[col][k] > 0 || G.bonus || G.pairStep || G.archUsed) return false;
    if (G.disabled && G.disabled[col] && G.disabled[col][k] > 0) return false;
    if (k === 'teleport' && blockedByForce(col, k)) return false;
    if (k === 'teleport' && !G.board.some(row => row.some(p => p && p.c === col && !kSafe(p) && !p.ghost))) return false;      // у самурая нет других фигур
    return abilityCells(k, col).length > 0;
}

/* =====================================================================
   ВВОД
   ===================================================================== */
function startMode(k, via) {
    G.sel = null; G.moves = [];
    const base = via ? { type: k, via } : { type: k };
    if (k === 'turret') { G.mode = { ...base, stage: 'tkind', cells: [], hist: [], sel: null, tk: null, tc: [] }; return; }
    if (k === 'reprogram') { G.mode = { ...base, stage: 'piece', cells: abilityCells('reprogram', G.turn), hist: [], sel: null, target: null, rp: null, rb: false }; return; }
    if (k === 'assemble') { G.mode = { ...base, stage: 'kind', cells: [], hist: [], kind: null, sel: null, walk: [], atk: [], wr: 1, ja: [], jw: [] }; return; }      // планшет Инженера
    if (k === 'resurrect' || k === 'raise') G.mode = { ...base, piece: null, cells: [] };
    else if (k === 'timeslow' || k === 'tomato') G.mode = { ...base, cells: [] };
    else if (k === 'hatch') G.mode = { ...base, stage: 'piece', need: (G.hatchUsed && G.hatchUsed[G.turn]) ? 1 : 2, cells: abilityCells(k, G.turn) };      // первый раз сразу два люка
    else if (STAGED.includes(k)) G.mode = { ...base, stage: 'piece', cells: abilityCells(k, G.turn) };
    else G.mode = { ...base, cells: abilityCells(k, G.turn) };
}

// Способности, зависящие от свободной клетки: попытка применить их на клетку с невидимой вражеской фигурой раскрывает её, ход не тратится
const FREE_CELL_KEYS = ['assemble', 'charger', 'turret', 'hatch', 'ritual', 'vine', 'virus', 'trap', 'lure', 'unlucky', 'badomen', 'generator', 'conveyor', 'portals', 'relocate'];

function onModeCell(r, c) {
    const m = G.mode, t = m.type;
    if (FREE_CELL_KEYS.includes(t) && t !== 'conveyor' && hiddenFor(G.board[r][c], G.turn)) {      // у конвейера невидимка раскрывается только при подтверждении направления
        probeInvis(r, c, 'туда попытались поставить плитку или ловушку');
        cancelAbilityMode();
        return;
    }
    if (ghostIntercept(r, c)) return;
    if (t === 'assemble') { if (m.stage === 'spawn') doAssemble(r, c); return; }
    if (t === 'charger') { doCharger(r, c); return; }
    if (t === 'turret') { if (m.stage === 'spawn') doTurret(r, c); return; }
    if (t === 'reprogram') { if (m.stage === 'piece') engPickRepro(r, c); return; }
    if (t === 'fog') { doFog(r, c); return; }
    if (t === 'hatch') {
        if (m.need === 2 && m.stage === 'piece') {          // первый люк из двух
            m.first = [r, c]; m.stage = 'second';
            m.cells = abilityCells('hatch', G.turn).filter(([rr, cc]) => !(rr === r && cc === c));
            G.sel = { r, c };
            render();
        } else doHatch(r, c, m.first);
        return;
    }
    if (t === 'assistant') { doAssistant(r, c); return; }
    if (t === 'hocus') {
        if (m.stage === 'piece') {
            m.a = [r, c];
            m.stage = 'second';
            m.cells = hocusCells(G.turn, m.a);
            G.sel = { r, c };
            render();
        } else doHocus(m.a, [r, c]);
        return;
    }
    if (t === 'hatchexit') {                 // Потайной люк: выбор, откуда вылезет фигура
        if (m.plan) { hatchPlanPick(r, c); return; }
        const tailFn = HATCH_TAIL; HATCH_TAIL = null;
        G.mode = null; G.sel = null; G.moves = [];
        if (hatchGo(m.from, [r, c])) return;      // на выходе была невидимка: ход отменён
        if (tailFn) tailFn(); else endTurn();
        return;
    }
    if (t === 'pretense') {                  // Притворство: тайный выбор предателя
        const tg = G.board[r][c];
        tg.betray = G.turn;
        G.pretense[G.turn] = 'done';
        addLog('n', '🃏 Шут: Притворство применено втайне');
        G.mode = null; G.sel = null; G.moves = [];
        render();
        return;
    }
    if (t === 'banana') {                    // Банановая кожура: сначала клетка, потом направление
        const me = G.turn;
        if (m.stage === 'piece') {
            m.first = [r, c]; m.stage = 'dir';
            m.cells = [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dr, dc]) => [r + dr, c + dc]).filter(([rr, cc]) => inb(rr, cc));
            render();
            return;
        }
        if (hiddenFor(G.board[m.first[0]][m.first[1]], me)) {      // подтвердили установку на клетку с невидимкой: она раскрывается, кожура не ставится
            probeInvis(m.first[0], m.first[1], 'туда попытались положить банановую кожуру');
            cancelAbilityMode();
            return;
        }
        placeBanana(m.first, [r, c]);
        return;
    }
    if (t === 'jaws') {
        const me = G.turn;
        if (guardPlacement(me, r, c, nb => { nb[r][c] = { ...mk('j', me), moved: true }; })) { cancelAbilityMode(); return; }
        useAbility('jaws', r, c);
        return;
    }
    if (t === 'resurrect' || t === 'raise') {
        const d = G.grave[m.piece.col][m.piece.idx], me = G.turn;
        if (guardPlacement(me, r, c, nb => { nb[r][c] = { ...mk(d.t, me), x: [...(d.x || [])], rob: d.rob, moved: true, zombie: t === 'raise' }; })) { cancelAbilityMode(); return; }
        useAbility(t, r, c, m.piece);
        return;
    }

    if (t === 'illusion') {
        if (m.stage === 'piece') {
            m.from = [r, c];
            m.opts = illusionOptions(r, c);
            m.stage = 'A';
            m.cells = m.opts.map(o => [o.A.tr, o.A.tc]);
            G.sel = { r, c };
        } else if (m.stage === 'A') {
            m.choice = m.opts.find(o => o.A.tr === r && o.A.tc === c);
            m.stage = 'B';
            m.cells = m.choice.Bs.map(x => [x.tr, x.tc]);
        } else {
            const B = m.choice.Bs.find(x => x.tr === r && x.tc === c);
            doIllusion(m.from, m.choice.A, B);
            return;
        }
        render();
        return;
    }

    if (t === 'frankenstein') {
        if (m.stage === 'piece') {
            m.from = [r, c];
            m.stage = 'target';
            m.cells = frankTargets(r, c);
            G.sel = { r, c };
            render();
        } else {
            doFrank(m.from, [r, c]);
        }
        return;
    }

    if (t === 'rescue') {
        if (m.stage === 'piece') {
            m.from = [r, c];
            m.stage = 'dest';
            m.cells = rescueDests(r, c);
            G.sel = { r, c };
            render();
        } else {
            const me = G.turn, f = m.from;
            if (guardPlacement(me, r, c, nb => { nb[r][c] = nb[f[0]][f[1]]; nb[f[0]][f[1]] = null; })) { cancelAbilityMode(); return; }
            doRescue(m.from, [r, c]);
        }
        return;
    }

    if (t === 'confusion') {
        if (m.stage === 'piece') {
            const p = G.board[r][c];
            if (p.ghost) {
                vanishGhost(r, c, 'это была иллюзия', true);
                finishAbility('confusion', `${ABILITIES.confusion.icon} ${ABILITIES.confusion.name} по ${sqName(r, c)}: цель оказалась иллюзией и рассеялась`);
                return;
            }
            m.from = [r, c];
            m.opts = confusionOptions(r, c);
            m.stage = 'A';
            m.cells = m.opts.map(o => [o.m1.tr, o.m1.tc]);
            G.sel = { r, c };
        } else if (m.stage === 'A') {
            const o = m.opts.find(x => x.m1.tr === r && x.m1.tc === c);
            if (o) confusionStep1(m.from, o.m1);
            return;
        } else if (m.stage === 'C') {
            const m2 = m.seconds.find(x => x.tr === r && x.tc === c);
            if (m2) confusionStep2(m, m2);
            return;
        }
        render();
        return;
    }

    if (t === 'apocalypse') {
        if (m.stage === 'piece') {
            m.from = [r, c];
            m.moves = zombieMoves(r, c, G.turn);
            m.stage = 'dest';
            m.cells = m.moves.map(x => [x.tr, x.tc]);
            G.sel = { r, c };
            render();
        } else {
            const mv = m.moves.find(x => x.tr === r && x.tc === c);
            const ctx = { apo: true, cdKey: m.via || 'apocalypse' };
            const zp = G.board[m.from[0]][m.from[1]];
            if (zp.c !== G.turn) { ctx.restoreC = zp.c; zp.c = G.turn; }   // чужой зомби ходит за вас
            tryMove(mv, ctx);
        }
        return;
    }

    if (t === 'conveyor') {
        if (m.stage === 'piece') {
            m.at = [r, c];
            m.stage = 'dir';
            m.dirs = conveyorDirs(r, c, G.turn);
            m.cells = m.dirs.map(([dr, dc]) => [r + dr, c + dc]);
            G.sel = { r, c };
            render();
        } else {
            if (hiddenFor(G.board[m.at[0]][m.at[1]], G.turn)) {      // подтвердили установку на клетку с невидимкой: она раскрывается, конвейер не ставится
                revealPiece(m.at[0], m.at[1], 'на её клетку попытались поставить конвейер', true);
                cancelAbilityMode();
                return;
            }
            doConveyor(m.at, m.dirs.find(([dr, dc]) => m.at[0] + dr === r && m.at[1] + dc === c));
        }
        return;
    }

    if (t === 'portals') {
        if (m.stage === 'piece') {
            m.a = [r, c];
            m.stage = 'second';
            m.cells = portalPartners(m.a, G.turn);
            G.sel = { r, c };
            render();
        } else {
            doPortals(m.a, [r, c]);
        }
        return;
    }

    if (t === 'lie') {
        if (m.stage === 'piece') {
            m.from = [r, c];
            m.opts = lieOptions(r, c);
            m.stage = 'real';
            m.cells = m.opts.map(o => [o.R.tr, o.R.tc]);
            G.sel = { r, c };
        } else if (m.stage === 'real') {
            m.choice = m.opts.find(o => o.R.tr === r && o.R.tc === c);
            m.stage = 'fake';
            m.cells = m.choice.Fs.map(x => [x.tr, x.tc]);
        } else {
            doLie(m.from, m.choice.R, m.choice.Fs.find(x => x.tr === r && x.tc === c));
            return;
        }
        render();
        return;
    }

    if (t === 'generator') {
        if (m.stage === 'piece') {
            m.a = [r, c];
            m.stage = 'second';
            m.cells = abilityCells('generator', G.turn).filter(([rr, cc]) => !(rr === r && cc === c));
            G.sel = { r, c };
            render();
        } else {
            const A = ABILITIES.generator;
            G.gens.push({ r: m.a[0], c: m.a[1], sign: '+', owner: G.turn }, { r, c, sign: '-', owner: G.turn });
            G.fx.push({ r: m.a[0], c: m.a[1], type: 'cast' }, { r, c, type: 'cast' });
            sfx('zap');
            finishAbility('generator', `${A.icon} ${A.name}: плюс ${sqName(m.a[0], m.a[1])}, минус ${sqName(r, c)}`);
        }
        return;
    }

    if (t === 'groundhog') { doGroundhog(r, c); return; }

    if (t === 'relocate') {
        if (m.stage === 'piece') {
            m.from = [r, c];
            m.stage = 'dest';
            m.cells = relocateDests(r, c, G.turn);
            G.sel = { r, c };
            render();
        } else {
            doRelocate(m.from, [r, c]);
        }
        return;
    }

    if (t === 'soulmates') {
        if (m.stage === 'piece') {
            m.first = [r, c];
            m.stage = 'second';
            m.cells = abilityCells('soulmates', G.turn).filter(([rr, cc]) => !(rr === r && cc === c));
            G.sel = { r, c };
            render();
        } else {
            doSoul(m.first, [r, c]);
        }
        return;
    }

    if (t === 'kghost') {
        makeKingGhost(m.from[0], m.from[1], r, c, m.text, `${m.note}${m.fromSq}–${sqName(r, c)}`);
        G.mode = null;
        endTurn();
        return;
    }

    if (t === 'openbook') { doOpenbook(r, c); return; }
    if (t === 'aim') { placeAim(r, c); return; }
    if (t === 'teleport') {
        const me = G.turn, k = findKing(G.board, me);
        if (guardPlacement(me, r, c, nb => { nb[r][c] = nb[k[0]][k[1]]; nb[k[0]][k[1]] = null; }, true)) { cancelAbilityMode(); return; }
        doTeleport(r, c);
        return;
    }
    if (t === 'fenyan') { doFenyan((r + c) % 2); return; }

    useAbility(t, r, c);
}

function onCell(r, c) {
    const col = G.turn;
    if (G.pairStep) {                       // иллюзия: нужно сходить второй фигурой пары
        const ps = G.pairStep;
        if (G.sel) {
            const mv = G.moves.find(m => m.tr === r && m.tc === c);
            if (mv) { tryMove(mv, { pairSecond: true, tail: ps.tail }); return; }
        }
        if (r === ps.r && c === ps.c) { G.sel = { r, c }; G.moves = selectableMoves(r, c); render(); }
        return;
    }
    if (G.mode) {
        const m = G.mode;
        if (m.cells && m.cells.some(x => x[0] === r && x[1] === c)) { onModeCell(r, c); return; }
        if (m.locked) return;        // обязательный выбор, отменить нельзя
        G.mode = null;               // клик мимо отменяет способность и работает как обычный клик
        G.sel = null; G.moves = [];
    }
    if (G.sel) {
        const cands = G.moves.filter(m => (m.tr === r && m.tc === c && !(m.castle && Math.abs(m.tc - m.fc) < 2)) || (m.castle && m.click && m.click[0] === r && m.click[1] === c));      // рокировка: нажатие на клетку короля (если он идёт на 2+ клетки) или на свою ладью
        let mv = cands.find(m => !m.castle && !m.possess && !crossedEdge(m)) || cands[0];      // Фокусник: если дойти можно и напрямую, и сквозь край доски, ходим напрямую
        if (cands.length > 1 && cands.some(m => m.castle) && cands.some(m => m.possess)) {   // Призрак: рокировка и вселение на одну клетку
            const pick = pickOverride || (uiConfirm('Рокировка (ОК) или обычный ход короля без ладьи (Отмена)?') ? 'castle' : 'possess');
            lastPick = pick;
            mv = cands.find(m => pick === 'castle' ? m.castle : m.possess);
        }
        if (mv) { if (mv.ghostBump) bumpGhost(mv); else if (mv.decoy && !mv.redirect) bumpInvis(mv); else tryMove(mv); return; }
        // Пассивка: второй клик по выбранному королю включает прицел
        if (G.sel.r === r && G.sel.c === c) {
            const k = G.board[r][c];
            const ps = HEROES[G.hero[col]].passive;
            if (k && k.t === 'k' && !k.ghost && ACTIVE_PASSIVES.includes(ps) && canPassive(col, ps)) {
                startMode(ps);
                render();
                return;
            }
        }
    }
    const p = G.board[r][c];
    if (p && p.c !== col && G.hero[col] === 'princess' && (p.charm | 0) >= CONFIG.charmFull && !p.ghost && !p.invis) {      // Стокгольмский синдром: двойной клик переводит её на нашу сторону
        if (G.sel && G.sel.r === r && G.sel.c === c) { doStockholm(r, c); return; }
        if (canStockholm(col, r, c)) { G.sel = { r, c }; G.moves = []; } else { G.sel = null; G.moves = []; }
        render();
        return;
    }
    if (p && p.betray === col && p.c !== col && !p.ghost && !p.invis && betrayReady(col)) {      // Предательство: двойной клик переводит фигуру на сторону Шута (тратит ход)
        if (G.sel && G.sel.r === r && G.sel.c === c) { doBetray(r, c); return; }
        if (canBetray(col, r, c)) { G.sel = { r, c }; G.moves = []; } else { G.sel = null; G.moves = []; }
        render();
        return;
    }
    if (p && p.c === col) {
        G.sel = { r, c }; G.moves = selectableMoves(r, c);
    } else { G.sel = null; G.moves = []; }
    render();
}

function onAbility(k) {
    if (G.over || G.bonus || G.pairStep || (G.mode && G.mode.locked)) return;
    const cur = G.mode ? (G.mode.via ? 'copy' : G.mode.type) : null;
    if (cur === k) { G.mode = null; G.sel = null; G.moves = []; render(); return; }
    if (k === 'copy') {
        const eff = G.lastAb[other(G.turn)];
        if (!eff) return;
        if (NO_TARGET.includes(eff)) { instantAbility(eff, 'copy'); return; }
        startMode(eff, 'copy');
    } else if (NO_TARGET.includes(k)) { instantAbility(k); return; }
    else startMode(k);
    render();
}

function onGrave(i, gcol) {
    const m = G.mode;
    if (!m || (m.type !== 'resurrect' && m.type !== 'raise')) return;
    if (m.type === 'resurrect' && gcol !== G.turn) return;
    m.piece = { col: gcol, idx: i };
    m.cells = abilityCells(m.type, G.turn, G.grave[gcol][i]);
    render();
}

// Любое действие игрока: выполняется у себя и (онлайн) отправляется сопернику
function netDo(msg) {
    if (REPLAY.on) return;
    if (NET.on && (NET.lost || !isActor())) return;
    if (BOT.on && !NET.on && G && G.turn === BOT.side) return;      // пока думает бот, нажимать нельзя
    lastPick = null;
    // свои часы по моему устройству отправляются вместе с действием (до применения хода, пока добавка за ход не прибавлена):
    // у соперника на экране мои часы исправляются на точное значение, и расхождение из-за задержки сети не копится
    let ck = null, ckp = null;
    if (NET.on && typeof CLOCK !== 'undefined' && CLOCK && CLOCK.on && CLOCK.left) { const op = inOpening(NET.me); ck = Math.round((op ? CLOCK.open : CLOCK.left)[NET.me] * 1000) / 1000; ckp = op ? 'o' : 'l'; }
    applyInput(msg);
    if (NET.on) netSend({ t: 'in', m: { ...msg, pick: lastPick }, ck, ckp });
}

function applyInput(m) {
    if (!G || G.over) return;
    switch (m.t) {
        case 'cell': pickOverride = m.pick || null; onCell(m.r, m.c); pickOverride = null; break;
        case 'ab': onAbility(m.k); break;
        case 'slow': doTimeSlow(m.k); break;
        case 'tomato': doTomato(m.k); break;
        case 'grave': onGrave(m.i, m.col); break;
        case 'promo': applyPromo(m.p); break;
        case 'end': if (G.archUsed && !G.check && !G.pendingPromo) endTurn(); break;
        case 'esc': cancelAll(); break;
        case 'eng': engInput(m); break;
        case 'eureka': doEureka(m.k); break;
        case 'pact': doPact(m.n); break;
    }
}

function applyPromo(t) {
    if (!G.pendingPromo) return;
    const pp = G.pendingPromo;
    G.pendingPromo = null;
    $('#promo').classList.add('hidden');
    if (pp.mv.auto) { promoteAuto(pp.mv.auto, t); return; }
    executeMove(pp.mv, t, pp.ctx);
}

function resignSide(side) {
    if (!G || G.over) return;
    G.over = { winner: other(side), title: 'Сдача', text: `${colorName(other(side))} побеждают.` };
    render(); showGameOver();
}

function drawGame() {
    if (!G || G.over) return;
    G.over = { winner: null, title: 'Ничья', text: 'Ничья по согласию.' };
    render(); showGameOver();
}

function cancelAll() {
    if (!G || G.over || G.pendingPromo) return;
    if (G.mode && G.mode.locked) return;
    if (G.pairStep) { G.sel = null; G.moves = []; render(); return; }
    G.mode = null; G.sel = null; G.moves = [];
    render();
}

/* Превращение пешки */
function showPromo(mv, ctx) {
    G.pendingPromo = { mv, ctx: ctx || {} };
    $('#promoBtns').innerHTML = ['q', 'r', 'b', 'n']
        .map(t => `<button class="promo-btn ${G.turn}" data-promo="${t}">${pImg(G.turn, t)}</button>`).join('');
    if (isActor()) $('#promo').classList.remove('hidden');
}

/* Конец партии */
function showGameOver() {
    if (REPLAY.on) return;
    if (NET.on && RELAY && G && G.over && !G.repSent) { G.repSent = true; netSend({ t: 'result', res: G.over.winner || 'd', reason: G.over.title, moves: G.done ? G.done.w + G.done.b : 0 }); }   // итог для рейтинга
    setTimeout(() => {
        if (!G || !G.over) return;
        $('#goTitle').textContent = G.over.title;
        $('#goText').textContent = G.over.text;
        $('#gameover').classList.remove('hidden');
    }, 900);
    if (NET.on) clearResume();      // партия окончена: возвращаться некуда
}

/* =====================================================================
   ОТРИСОВКА
   ===================================================================== */
const THORNS = '<div class="thorns">' +
    Array.from({ length: 8 }, (_, i) => `<i style="--a:${i * 45}deg"></i>`).join('') + '</div>';

function render() {
    updateEndBtn();
    renderPanels();
    renderBoard();
    renderStatus();
    renderLog();
    syncPactDialog();
}

function updateEndBtn() {
    $('#btnExit').classList.toggle('hidden', !(G && G.over) || REPLAY.on);      // после конца партии можно выйти в меню прямо с доски
    $('#btnNew').classList.toggle('hidden', !!NET.on && !(G && G.over && !NET.oppLeft));      // в онлайн-партии новую игру начать нельзя, но после конца партии кнопка работает как «Сыграть ещё»
    updateRematchUI();
    const b = $('#btnEnd');
    if (!b) return;
    const arch = G.hero.w === 'architect' || G.hero.b === 'architect';
    b.classList.toggle('hidden', !arch);
    b.disabled = !(!G.over && G.hero[G.turn] === 'architect' && G.archUsed && !G.check && !G.pendingPromo && !G.pairStep && !(G.mode && G.mode.locked));
}

// Число таймера; если это последний ход эффекта (после него он пропадёт или сработает), число пульсирует красным
const tn = (v, last) => `<i class="tn${last ? ' warn' : ''}">${v}</i>`;
function renderBoard() {
    const el = $('#board');
    el.dataset.turn = G.over ? '' : G.turn;
    const km = G.mode && G.mode.type === 'kghost' ? G.mode : null;   // король-иллюзия: пока не выбрана клетка, король стоит на старом месте
    const targets = new Map();
    const actor = isActor();                       // подсказки выбора видит только тот, кто ходит
    const peek = !!(PEEK_ON && NET.on && !actor && !G.over && G.hero[NET.me] === 'fortune');      // пассивка Гадалки «Как открытая книга»: видит выбор врага
    const show = actor || peek;
    const flip = (NET.on && NET.me === 'b') || (!NET.on && BOT.on && BOT.side === 'w');         // чёрные видят доску со своей стороны
    $('#app').classList.toggle('flipped', flip);
    if (G.sel && show) G.moves.filter(m => m.castle && m.click && !m.hidden).forEach(m => { targets.set(m.click.join(','), 't-move'); });      // рокировку можно сделать нажатием на ладью
    if (G.sel && show) G.moves.filter(m => !(m.castle && Math.abs(m.tc - m.fc) < 2) && !m.hidden).forEach(m => targets.set(m.tr + ',' + m.tc, ((G.board[m.tr][m.tc] && !G.board[m.tr][m.tc].invis && !supOpen(G.board, G.board[m.tr][m.tc])) || m.ep) ? 't-cap' : 't-move'));
    if (G.mode && G.mode.cells && show) (G.mode.cells.show || G.mode.cells).forEach(([r, c]) => targets.set(r + ',' + c, 't-' + (G.mode.type === 'generator' ? (G.mode.stage === 'piece' ? 'genplus' : 'genminus') : G.mode.type)));      // show: клетки, которые подсвечиваем (остальные нажимаются, но выглядят опасными)
    let kingPos = [];
    if (G.check) {
        kingPos = findKings(G.board, G.turn).filter(k => isAttacked(G.board, k[0], k[1], other(G.turn)));
        if (!kingPos.length) { const k0 = findKing(G.board, G.turn); if (k0) kingPos = [k0]; }
    }
    const must = new Set(G.over || G.mode || !actor ? [] : G.forced.map(m => m.fr + ',' + m.fc));

    let html = '';
    for (let ri = 0; ri < N; ri++) {
        for (let ci = 0; ci < N; ci++) {
            const r = flip ? N - 1 - ri : ri, c = flip ? N - 1 - ci : ci;
            let p = G.board[r][c];
            if (km && km.to[0] === r && km.to[1] === c) p = null;
            if (km && km.orig[0] === r && km.orig[1] === c) p = km.kp;
            const dc = (!p && G.decoys.find(x => x.r === r && x.c === c)) || null;
            let cls = 'cell ' + ((r + c) % 2 ? 'dark' : 'light');
            if (G.sel && show && G.sel.r === r && G.sel.c === c) cls += ' sel';
            if (G.last && ((G.last.fr === r && G.last.fc === c) || (G.last.tr === r && G.last.tc === c))) cls += ' last';
            const tm = targets.get(r + ',' + c);
            if (tm) cls += ' ' + tm;
            if (kingPos.some(k => k[0] === r && k[1] === c)) cls += ' incheck';

            html += `<div class="${cls}" data-r="${r}" data-c="${c}">`;
            if (ci === 0) html += `<span class="coord rank">${N - r}</span>`;
            if (ri === N - 1) html += `<span class="coord file">${FILES[c]}</span>`;

            if (wallAt(r, c)) html += '<div class="wall-mark"></div>';
            if (sharpAt(r, c)) html += '<div class="sharp-mark"></div>';
            const bt = burnAt(r, c);
            if (bt) html += `<div class="burn-mark"><span>🔥</span><i${bt.life === 1 ? ' class="warn"' : ''}>${Number.isFinite(bt.life) ? bt.life : '∞'}</i></div>`;
            G.fire.filter(x => x.kind === 'shomen' && x.c === c).forEach(f => { html += `<div class="shomen-mark ${f.owner}"></div>`; });
            G.fire.filter(x => x.r === r && x.c === c).forEach(f => {
                html += f.kind === 'arrow'
                    ? `<div class="arrow-mark ${f.owner}">🏹</div>`
                    : f.kind === 'shell'
                        ? `<div class="shell-mark ${f.owner}">🎯</div>`
                        : `<div class="fire-mark ${f.owner}">🔥</div>`;
            });
            const cvm = G.conv.find(x => x.r === r && x.c === c);
            if (cvm) html += `<div class="conv-mark">${{ '-1,0': '⬆', '1,0': '⬇', '0,-1': '⬅', '0,1': '➡' }[cvm.dir.map(x => (flip ? -x : x)).join(',')]}</div>`;
            const ptm = G.portals.find(x => x.r === r && x.c === c);
            if (ptm) html += ptm.owner === 'n'
                ? portalMarkHtml(ptm.id, [...new Set(G.portals.filter(x => x.owner === 'n').map(x => x.id))].sort((a, b) => a - b).indexOf(ptm.id) + 1)
                : `<div class="portal-mark pm${(G.hero[ptm.owner] === 'architect' ? 0 : 2) + ptm.id % 2}"><span>⇄</span></div>`;
            if (G.lureCells.some(x => x.r === r && x.c === c)) html += '<div class="lure-mark">🎣</div>';
            if (showTraps && G.traps.some(x => x.r === r && x.c === c && (seesSecret(x.owner) || x.owner === 'n'))) html += '<div class="trap-mark">🪤</div>';
            { const om = showTraps && G.omens && G.omens.find(x => x.r === r && x.c === c && seesSecret(x.owner)); if (om) html += `<div class="omen-mark${om.real ? '' : ' fake'}"><span>👁</span><i class="om-t${om.left === 1 ? ' warn' : ''}">${om.left}</i></div>`; }
            {
                const bn = G.bananas && G.bananas.find(x => x.r === r && x.c === c);
                if (bn && (bn.owner === 'n' || jesterSees(bn.owner))) html += `<div class="tile-mark banana-mark">🍌<i>${{ '-1,0': '⬆', '1,0': '⬇', '0,-1': '⬅', '0,1': '➡' }[bn.dir.map(x => (flip ? -x : x)).join(',')]}</i></div>`;
                else if (bn && bn.revealed) html += '<div class="tile-mark banana-mark">🍌</div>';      // раскрытая врагом кожура: видно, где она лежит, но не куда откидывает
            }
            if (G.vines.some(x => x.r === r && x.c === c)) { const vn = G.vines.find(x => x.r === r && x.c === c); html += `<div class="tile-mark vine-mark">🌿<i class="vine-t${vn.left === 1 ? ' warn' : ''}">${Number.isFinite(vn.left) ? vn.left : '∞'}</i></div>`; }
            if (G.virus.some(x => x.r === r && x.c === c)) html += '<div class="tile-mark virus-mark">☣️</div>';
            {
                const rt = G.rituals.find(x => x.r === r && x.c === c);
                if (rt) {
                    // онлайн: чужие плитки красные. За одним экраном обычный цвет у того, кто поставил ритуал первым
                    const mine = NET.on ? rt.owner === NET.me : rt.owner === G.rituals[0].owner;
                    html += `<div class="tile-mark ritual-mark${rt.owner === 'n' ? ' neutral' : mine ? '' : ' enemy'}">🕯️</div>`;
                }
            }
            const gm = G.gens.find(x => x.r === r && x.c === c);
            if (!gm && G.mode && G.mode.type === 'generator' && G.mode.a && G.mode.a[0] === r && G.mode.a[1] === c) html += '<div class="tile-mark gen-mark genpick">＋</div>';      // выбранный первым плюс уже виден синим
            if (gm) html += `<div class="tile-mark gen-mark ${gm.sign === '+' ? 'plus' : 'minus'} ${G.hero[gm.owner] === 'architect' ? '' : 'alt'}">${gm.sign === '+' ? '＋' : '－'}</div>`;
            const htm = (G.hatches || []).find(x => x.r === r && x.c === c);
            if (htm) html += '<div class="tile-mark hatch-mark"><span></span></div>';
            const chm = (G.chargers || []).find(x => x.r === r && x.c === c);
            if (chm) html += `<div class="tile-mark charger-mark ${chm.owner}${chm.spent ? ' spent' : ''}"><span>⚡</span></div>`;
            const hg = G.hogs.find(x => x.r === r && x.c === c);
            if (hg && (hg.visible || (showTraps && (viewerSide() ? hg.owner === viewerSide() : hg.owner === G.turn)))) html += `<div class="tile-mark hog-mark ${hg.visible ? '' : 'hidden-hog'}">⏳</div>`;

            if (dc) html += `<div class="piece ${dc.col} t-${dc.t}${showGhosts ? ' ghost' : ''}">${GLYPH[dc.t]}${dc.x && dc.x.length ? `<span class="xs">${dc.x.map(t => pImg(dc.col, t)).join('')}</span>` : ''}</div>`;
            if (p && !(p.invis && !(showInvis && (viewerSide() ? p.c === viewerSide() : true)))) {
                let pc = 'piece ' + p.c + ' t-' + p.t;
                if (p.shield) pc += ' shielded';
                if (p.frozen > 0) pc += ' frozen';
                if (p.snared > 0) pc += ' snared';
                if (p.zombie) pc += ' zombie';
                if (p.hypno) pc += ' hypno';
                if (p.charm > 0) pc += (p.charm >= CONFIG.charmFull ? ' charmed charm-full' : ' charmed');
                if (p.lure) pc += ' lured';
                if (p.ghost && showGhosts && (viewerSide() ? p.c === viewerSide() : true)) pc += ' ghost';
                if (p.invis) pc += ' invis';
                if (p.sup) pc += ' sup';
                if (p.phase || isPhase(p) || ritualAt(r, c)) pc += ' phase';
                if (auraProtected(G.board, r, c)) pc += ' aura';
                if (must.has(r + ',' + c)) pc += ' must';
                if (p.preds && p.preds.some(x => x.real && (viewerSide() ? x.by === viewerSide() : G.turn === x.by))) pc += ' pred-real';      // фиолетовое свечение: настоящее предсказание видит только наложившая его
                if (G.fx.some(x => x.r === r && x.c === c && x.type === 'land')) pc += ' pop';
                if (G.fx.some(x => x.r === r && x.c === c && x.type === 'heaven')) pc += ' from-sky';      // фигура спускается с небес
                if (G.fx.some(x => x.r === r && x.c === c && x.type === 'raise')) pc += ' crawl';      // зомби выкарабкивается из-под земли
                if (ANIM_HIDE.some(h => h.r === r && h.c === c && h.until > Date.now())) pc += ' anim-hide';
                html += `<div class="${pc}">${GLYPH[p.t]}`;
                if (p.x && p.x.length) html += `<span class="xs">${p.x.map(t => pImg(p.c, t)).join('')}</span>`;
                if (p.shield) html += THORNS + `<span class="shn">${tn(p.shield, p.shield === 1)}</span>`;
                if (p.zombie) html += '<span class="zb">☠</span>';
                if (p.hypno) html += `<span class="hy">👁${tn(p.hypno, p.hypno === 1 && !p.fresh)}</span>`;
                if (p.frozen > 0) html += `<span class="fz">❄${tn(p.frozen, p.frozen === 1)}</span>`;
                if (p.snared > 0) html += `<span class="sn">${p.shock ? '⚡' : '🪤'}</span>`;
                if (p.lure) html += '<span class="lr">🎣</span>';
                if (p.soul) html += '<span class="so">🔗</span>';
                if (p.scared) html += `<span class="sc">😱${p.scaredT ? tn(p.scaredT, p.scaredT === 1) : ''}</span>`;
                if (p.sup) html += '<span class="sp">⚛</span>';
                if (p.altruist > 0) html += `<span class="al">👼${tn(p.altruist, p.altruist === 1)}</span>`;
                if (p.preds) html += `<span class="pr">🔮${p.preds.map(x => tn(Math.max(1, Math.min(x.left, CONFIG.predTurns)), x.left <= 1)).join('·')}</span>`;      // настоящее оно или нет, не видно никому, кроме Гадалки по её памяти
                if (G.guess && p.uid && p.uid === G.guess.uid && seesSecret(G.guess.by)) html += '<span class="pr gs">📖</span>';
                if (p.t === 'j') html += `<span class="jl">${Number.isFinite(p.life) ? '⏳' + tn(p.life, p.life === 1) : '∞'}</span>`;
                if (p.t === 'x' && p.rob) html += `<span class="rb">${p.rob.kind === 'wing' ? '🪽' : '👢'}</span>`;
                if (p.t === 'x' && p.chg > 0) html += '<span class="chg">🔋</span>';
                if (p.t === 'u' && p.tur) html += `<span class="rb">${p.tur.kind === 'instant' ? '⚡' : '🎯'}</span>`;
                if (p.hare) html += `<span class="jl">🐇${Number.isFinite(p.hare.left) ? tn(p.hare.left, p.hare.left === 1) : '∞'}</span>`;
                if (p.charm > 0) html += `<span class="ch">💞${Math.min(100, p.charm)}%</span>`;
                if (p.cap > 0 && jesterSees(p.capBy)) html += `<span class="cp">🤡${tn(p.cap, p.cap <= 1)}</span>`;
                if (p.betray && jesterSees(p.betray)) html += '<span class="bt">🃏</span>';
                if (p.warded > 0) html += `<span class="wd">✴${tn(p.warded, p.warded === 1)}</span>`;
                if (p.bomb) html += `<span class="bm">💣${tn(p.bomb, p.bomb === 1)}</span>`;
                if (p.t === 'p' && brotherImmune(G.board, r, c)) html += '<span class="br">⚜</span>';
                html += '</div>';
            }

            if (G.fogs && G.fogs.some(x => x.r === r && x.c === c)) html += '<div class="fog-mark"></div>';
            G.fx.filter(x => x.r === r && x.c === c && x.type !== 'land' && (!x.only || !viewerSide() || x.only === viewerSide()) && !fxHidden(x, r, c))
                .forEach(x => {
                    if (x.delay > 0) ANIMQ.push({ k: 'lateFx', r, c, type: x.type, delay: x.delay });      // эффект появится, когда долетит снаряд
                    else if (x.type === 'raise') html += `<div class="fx fx-raise"><b class="mound"></b>${[[-0.42, -0.55, 0], [-0.3, -0.8, 40], [-0.15, -0.95, 90], [0.0, -1.0, 20], [0.15, -0.9, 120], [0.3, -0.75, 60], [0.42, -0.5, 10], [-0.22, -0.6, 170], [0.22, -0.65, 140], [0.05, -0.7, 220]].map((d, i) => `<i class="dirt" style="--dx:${d[0]};--dy:${d[1]};--dl:${d[2]}ms;--ds:${i % 3}"></i>`).join('')}</div>`;
                    else html += `<div class="fx fx-${x.type}"></div>`;
                });
            html += '</div>';
        }
    }
    el.innerHTML = html;
    el.classList.toggle('wrapped', ['w', 'b'].some(sd => G.hero[sd] === 'magician' && !(G.cd[sd].sawing > 0)));      // края доски соединены у Фокусника

    if (G.fx.some(x => x.type === 'boom' && !(x.delay > 0))) {
        el.classList.remove('shake');
        void el.offsetWidth;
        el.classList.add('shake');
    }
    G.fx = [];
    runAnimQueue();
}

const escH = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function avaHTML(a) {
    if (typeof a === 'string' && a.startsWith('ach:')) { const d = ACH[a.slice(4)]; if (d && d.img) return `<img class="ava-img" src="${escH(d.img)}" alt="">`; }
    if (typeof a === 'string' && a.startsWith('ava:')) { const d = AVA_BY[a.slice(4)]; if (d) return `<span class="ava-new${d.orb ? ' ava-orb a-' + d.id : ''}">${d.e}</span>`; }
    return escH(a && !/^(ach|ava):/.test(String(a)) ? a : '👤');
}
// Ник и маленькая аватарка игрока на карточке (в онлайн-партии, если игрок вошёл в аккаунт)
function panelCos(col) {      // оформление игрока на этой стороне (только в онлайн-партии)
    if (!NET.on) return cosClean(null);
    return cosClean(col === NET.me ? (ACC.profile && ACC.profile.cosmetics) : NET.oppCos);
}
function panelNick(col) {
    if (!NET.on) return '';
    let nick = '', ava = '';
    if (col === NET.me) { if (ACC.profile) { nick = ACC.profile.nick; ava = ACC.profile.avatar; } }
    else if (NET.oppNick) { nick = NET.oppNick; ava = NET.oppAvatar; }
    if (!nick) return '';
    const nc = panelCos(col).nc;
    return `<div class="pnick" data-notr><span class="pn-ava">${avaHTML(ava)}</span><span class="pn-name${nickCls(nc)}"${nickStyle(nc)}>${escH(nick)}</span></div>`;
}
// Окно «Описание способностей»: пассивки и способности героев обеих сторон
function openAbInfo() {
    if (!G) return;
    let h = '';
    ['w', 'b'].forEach(col => {
        const hero = HEROES[G.hero[col]];
        if (!hero || hero.plain) return;
        const ps = PASSIVES[hero.passive];
        h += `<div class="ai-hero ${col}"><h3>${hero.icon} ${hero.name} <small>· ${colorName(col)}</small></h3>`;
        h += `<div class="ai-row"><b>${ps.icon} ${ps.name}</b> <i>особая сила</i><p>${ps.desc}</p></div>`;
        hero.abilities.forEach(k => { const a = ABILITIES[k]; h += `<div class="ai-row"><b>${a.icon} ${a.name}</b>${abFreeDot(k)}<p>${abilityDescCd(k, col)}</p></div>`; });
        h += '</div>';
    });
    $('#abInfoBody').innerHTML = h || 'В этой партии нет героев.';
    $('#abInfo').classList.remove('hidden');
}
document.addEventListener('click', e => { if (e.target.closest('[data-info]')) openAbInfo(); });
$('#abInfoClose').addEventListener('click', () => $('#abInfo').classList.add('hidden'));
$('#abInfo').addEventListener('click', e => { if (e.target.id === 'abInfo') $('#abInfo').classList.add('hidden'); });

function panelHTML(col) {
    const hero = HEROES[G.hero[col]];
    const ps = PASSIVES[hero.passive];
    const isTurn = G.turn === col && !G.over;
    const active = isTurn && (!NET.on || col === NET.me);      // кнопки доступны только своему игроку
    const lock = !!(G.bonus || G.pairStep || (G.mode && G.mode.locked) || G.pendingPromo);
    let h = `<div class="panel-head"><span class="hero-icon">${hero.icon}</span>
    <div><div class="pname">${colorName(col)}</div><div class="hname">${hero.name}</div>${panelNick(col)}${rematchBadge(col)}</div>
    ${isTurn ? '<span class="turn-dot">ход</span>' : ''}${clockHTML(col)}${hero.plain ? '' : '<button class="pn-info" data-info title="Описание способностей">i</button>'}</div>`;
    if (G.pact && G.pact.plies > 0) h += `<div class="pact-note">🕊 ${L('Перемирие', 'Truce')}: ${L('ещё', 'for')} ${Math.ceil(G.pact.plies / 2)} ${plural(Math.ceil(G.pact.plies / 2))}</div>`;
    h += hero.plain ? '<div class="abilities">' : `<div class="passive" title="${ps.desc}"><span>${ps.icon}</span> Особая сила: <b>${ps.name}</b>${hero.passive === 'eureka' ? '<i class="free-dot" title="Не тратит ход"></i>' : ''}${hero.passive === 'eureka' && !eurekaReady(col) ? ' (' + L('КД ', 'CD ') + eurekaLeft(col) + ')' : ''}</div>${hero.passive === 'openbook' && NET.on && col === NET.me ? `<button class="peek-toggle${PEEK_ON ? ' on' : ''}" data-peek title="Показывать ли вам, как враг выбирает фигуры и способности">👁 Намерения врага: ${PEEK_ON ? 'вкл' : 'выкл'}</button>` : ''}<div class="abilities">`;

    const slowMode = !G.over && G.mode && G.mode.type === 'timeslow' && col !== G.turn && isActor();
    const tomMode = !G.over && G.mode && G.mode.type === 'tomato' && col !== G.turn && isActor();
    hero.abilities.forEach(k => {
        const a = ABILITIES[k], cd = G.cd[col][k];
        if (tomMode) {            // Красная обструкция: нажмите на способность врага
            if (G.disabled && G.disabled[col] && G.disabled[col][k] > 0) {      // уже отключённую выбрать нельзя
                h += `<button class="ab" disabled title="${abilityDescCd(k, col)}">
      <span class="ab-icon">${a.icon}</span><span class="ab-name">${a.name}</span><span class="ab-cd">🍅 уже отключена</span></button>`;
                return;
            }
            h += `<button class="ab slowable" data-tomato="${k}" title="${abilityDescCd(k, col)}">
      <span class="ab-icon">${a.icon}</span><span class="ab-name">${a.name}</span><span class="ab-cd">🍅 сюда</span></button>`;
            return;
        }
        const offT = (G.disabled && G.disabled[col] && G.disabled[col][k]) || 0;
        // «Ход — это ложь» и зеркало, пока в нём лежит эта способность: перезарядка скрыта от соперника, чтобы не выдавать применение
        const secret = k === 'lie' || FORTUNE_KEYS.includes(k) || (k === 'copy' && (G.lastAb[other(col)] === 'lie' || FORTUNE_KEYS.includes(G.lastAb[other(col)])));
        const hideCd = secret && (viewerSide() ? col !== viewerSide() : !active);
        if (slowMode) {
            h += `<button class="ab slowable" data-slow="${k}" title="${abilityDescCd(k, col)}">
      <span class="ab-icon">${a.icon}</span><span class="ab-name">${a.name}</span><span class="ab-cd">${secret ? '?' : ''} → +2</span>${(!secret && cd > 0) ? `<span class="cd-badge">⏳${cd}</span>` : ''}</button>`;
            return;
        }
        const peekPanel = !!(PEEK_ON && NET.on && col === G.turn && col !== NET.me && !G.over && G.hero[NET.me] === 'fortune');      // Гадалка видит, какой способностью враг целится
        const on = (active || peekPanel) && G.mode && (G.mode.via ? 'copy' : G.mode.type) === k;
        const can = active && !lock && abilityAvailable(col, k);
        const eu = active && !lock && !G.mode && !G.bonus && cd > 0 && !offT && !hideCd && eurekaReady(col);      // Эврика: можно обнулить перезарядку
        let sub = 'готово';
        if (cd > 0) sub = '';
        else if (active && G.bonus) sub = 'доп. ход';
        else if (active && G.forced.length && k !== 'apocalypse') sub = G.forcedKind === 'lure' ? 'приманка' : 'зомби рубит';
        else if (active && k === 'shomen' && !G.deaths) sub = 'до первой смерти';
        else if (active && !can) sub = 'нет целей';
        else if (k === 'copy' && can) sub = '→ ' + mirrorName(G.lastAb[other(col)]);
        if (offT) sub = '🍅 отключена';
        if (hideCd) sub = 'скрыто';      // применение не должно быть видно по перезарядке
        if (eu) sub = '💡 Эврика?';
        h += `<button class="ab ${on ? 'on' : ''}${offT ? ' tomatoed' : ''}${eu ? ' eureka-ready' : ''}" ${eu ? `data-eureka="${k}"` : `data-ab="${k}" ${can || on ? '' : 'disabled'}`} title="${abilityDescCd(k, col)}">
      <span class="ab-icon">${a.icon}</span><span class="ab-name">${a.name}${a.free ? '<i class="free-dot" title="Не тратит ход"></i>' : ''}</span><span class="ab-cd">${sub}</span>${(cd > 0 && !hideCd) ? `<span class="cd-badge">⏳${cd}</span>` : ''}${offT ? `<span class="tm-badge">🍅${tn(offT, offT === 1)}</span>` : ''}</button>`;
    });

    // Кнопка пассивки (Меткий глаз / Кагэватари): то же, что второй клик по королю
    if (ACTIVE_PASSIVES.includes(hero.passive)) {
        const pk = hero.passive, cd = G.cd[col][pk];
        const on = active && G.mode && G.mode.type === pk;
        const can = active && !lock && canPassive(col, pk);
        const sub = cd > 0 ? '' : (active && !can ? 'нет целей' : ((pk === 'aim' || pk === 'openbook' || (pk === 'timeslow' && !CONFIG.timePassiveCostsTurn)) ? 'бесплатно' : 'готово'));
        h += `<button class="ab passive-btn ${on ? 'on' : ''}" data-ab="${pk}" ${can || on ? '' : 'disabled'} title="${passiveDescCd(pk, col)}">
      <span class="ab-icon">${ps.icon}</span><span class="ab-name">${ps.name}${(pk === 'aim' || pk === 'openbook' || (pk === 'timeslow' && !CONFIG.timePassiveCostsTurn)) ? '<i class="free-dot" title="Не тратит ход"></i>' : ''}</span><span class="ab-cd">${sub}</span>${cd > 0 ? `<span class="cd-badge">⏳${cd}</span>` : ''}</button>`;
    }
    if (hero.passive === 'sawing') {      // пассивка Фокусника: просто показывает перезарядку
        const scd = G.cd[col].sawing | 0;
        h += `<button class="ab passive-btn" disabled title="${ps.desc}"><span class="ab-icon">${ps.icon}</span><span class="ab-name">${ps.name}</span><span class="ab-cd">${scd > 0 ? '' : 'готово'}</span>${scd > 0 ? `<span class="cd-badge">⏳${scd}</span>` : ''}</button>`;
    }
    if (hero.passive === 'harvest') {      // пассивка Некроманта: просто показывает перезарядку
        const scd = G.cd[col].harvest | 0;
        h += `<button class="ab passive-btn" disabled title="${ps.desc}"><span class="ab-icon">${ps.icon}</span><span class="ab-name">${ps.name}</span><span class="ab-cd">${scd > 0 ? '' : 'готово'}</span>${scd > 0 ? `<span class="cd-badge">⏳${scd}</span>` : ''}</button>`;
    }
    h += '</div>';

    // Сброс: фигуры кликабельны при воскрешении / поднятии зомби
    const m = G.mode;
    const clickable = !G.over && m && isActor() && ((m.type === 'raise') || (m.type === 'resurrect' && col === G.turn));
    const ok = {};
    h += '<div class="grave"><span class="glabel">Сброс:</span>';
    if (!G.grave[col].length) h += '<span class="empty">пусто</span>';
    G.grave[col].forEach((d, i) => {
        let dis = true;
        if (clickable) {
            const key = descKey(d);
            if (!(key in ok)) ok[key] = abilityCells(m.type, G.turn, d).length > 0;
            dis = !ok[key];
        }
        const sel = clickable && m.piece && m.piece.col === col && m.piece.idx === i;
        const extra = d.x && d.x.length ? `<span class="gxs">${d.x.map(t => pImg(col, t)).join('')}</span>` : '';
        h += `<button class="gp ${col} ${sel ? 'sel' : ''}" data-gi="${i}" data-col="${col}" title="${pieceSym(d)}" ${dis ? 'disabled' : ''}>${pImg(col, d.t)}${extra}</button>`;
    });
    h += '</div>';
    return h;
}

function renderPanels() {
    ['w', 'b'].forEach(col => {
        const el = $('#panel-' + col);
        const pc = panelCos(col);
        el.className = 'panel h-' + G.hero[col] + (pc.frame ? ' fr-' + pc.frame : '') + (pc.bg ? ' bg-' + pc.bg : '') + (G.turn === col && !G.over ? ' active' : '');
        el.innerHTML = panelHTML(col);
    });
}

function renderStatus() {
    const st = $('#status'), hi = $('#hint');
    if (G.over) {
        st.textContent = G.over.title; st.className = 'status over';
        hi.textContent = G.over.text + (NET.on ? (NET.oppLeft ? ' 🚪 Соперник вышел из партии.' : NET.againOpp ? ' ✅ Соперник готов к новой партии.' : NET.againMe ? ' ⏳ Вы готовы, ждём соперника.' : '') : '');
        return;
    }
    let s = `Ход: ${colorName(G.turn)}`;
    if (G.bonus) s += G.bonus.kind === 'zw' ? ` · ZA WARUDO, ход ${G.bonus.step}/2` : ' · доп. ход';
    if (G.check === 'check') s += ' · ШАХ!';
    else if (G.check === 'latent') s += ' · шах после взрыва!';
    st.textContent = s;
    st.className = 'status ' + G.turn;

    let h = 'Выберите фигуру или способность героя.';
    const m = G.mode;
    if (G.pairStep) {
        h = '🎭 Оригинал и двойник ходят вместе: теперь сходите второй фигурой пары (кликните на неё).';
    } else if (m) {
        const t = m.type;
        if (t === 'resurrect') h = m.piece ? 'Выберите свободную клетку на своей первой горизонтали (пешка: на любой из первых четырёх).' : 'Выберите фигуру в своём сбросе.';
        else if (t === 'raise') h = m.piece ? 'Выберите клетку на своей первой горизонтали: там встанет зомби.' : 'Выберите фигуру в любом сбросе: своём или чужом.';
        else if (t === 'shield') h = 'Выберите свою фигуру, на которую повесить щит.';
        else if (t === 'rescue') h = m.stage === 'piece' ? 'Выберите свою фигуру на вражеской половине.' : 'Выберите свободную клетку на своей первой горизонтали (пешка: на 2–4 горизонталь).';
        else if (t === 'fireball') h = 'Выберите клетку. Она взорвётся в начале вашего следующего хода и останется гореть.';
        else if (t === 'freeze') h = 'Выберите фигуру для заморозки (можно и свою, кроме короля).';
        else if (t === 'hypnosis') h = 'Выберите вражескую фигуру в радиусе 3×3 от любой вашей.';
        else if (t === 'illusion') h = m.stage === 'piece' ? 'Выберите фигуру, которая сходит и создаст двойника.'
            : m.stage === 'A' ? 'Куда пойдёт фигура?' : 'На какую клетку встанет двойник?';
        else if (t === 'confusion') h = m.stage === 'piece' ? 'Выберите вражескую фигуру (не короля).'
            : m.stage === 'A' ? 'Первый ход этой фигуры (без рубки). Он настоящий: фигура встанет туда.' : 'Второй ход этой фигуры с того места, где она стоит (без рубки).';
        else if (t === 'frankenstein') h = m.stage === 'piece' ? 'Выберите свою фигуру, которая поглотит другую.' : 'Выберите свою фигуру, которую она поглотит.';
        else if (t === 'apocalypse') h = m.stage === 'piece' ? 'Выберите своего зомби для дополнительного хода.' : 'Куда пойдёт зомби? Рубить не обязательно.';
        else if (t === 'conveyor') h = m.stage === 'piece' ? 'Выберите свободную клетку для конвейера.' : 'В какую сторону он толкает? Выберите соседнюю клетку в этом направлении.';
        else if (t === 'portals') h = m.stage === 'piece' ? 'Выберите клетку первого портала.' : 'Выберите клетку второго портала.';
        else if (t === 'relocate') h = m.stage === 'piece' ? 'Выберите особую клетку (огонь, метка, конвейер, портал, приманка).' : 'Куда перенести её? Нужна клетка без особых свойств.';
        else if (t === 'trap') h = 'Выберите свободную клетку для невидимого капкана.';
        else if (t === 'arrow') h = 'Выберите клетку в радиусе от короля. Стрела прилетит в начале вашего следующего хода.';
        else if (t === 'lure') h = 'Выберите свободную клетку или свою фигуру для приманки.';
        else if (t === 'aim') h = 'Выберите клетку в пределах 3 шагов от короля. Ход не тратится.';
        else if (t === 'teleport') h = 'Выберите свободное безопасное поле для короля. Это тратит ход.';
        else if (t === 'shomen') h = 'Выберите любую клетку нужной вертикали. В начале вашего следующего хода все фигуры на ней погибнут (кроме королей).';
        else if (t === 'phase') h = 'Выберите свою фигуру (не короля), сквозь которую смогут проходить ваши фигуры.';
        else if (t === 'soulmates') h = m.stage === 'piece' ? 'Выберите первую фигуру для связи душ.' : 'Выберите вторую фигуру.';
        else if (t === 'scream') h = 'Выберите вражескую фигуру, которую нужно напугать.';
        else if (t === 'guardian') h = 'Выберите союзную фигуру (не короля): она станет самоотверженной.';
        else if (t === 'purify') h = 'Выберите любую фигуру: с неё снимутся все эффекты, и она получит защиту от магии.';
        else if (t === 'virus') h = 'Выберите свободную клетку для заражённой плитки.';
        else if (t === 'vine') h = 'Выберите свободную клетку для лозы.';
        else if (t === 'ritual') h = 'Выберите свободную клетку для призрачной плитки.';
        else if (t === 'bumpuku') h = 'Выберите союзную фигуру (не короля), на которую повесить бомбу.';
        else if (t === 'generator') h = m.stage === 'piece' ? 'Выберите свободную клетку для плитки ПЛЮС (синяя).' : 'Выберите свободную клетку для плитки МИНУС (красная).';
        else if (t === 'groundhog') h = 'Выберите клетку для временной ловушки. Пустая: скрыто и бесплатно. С фигурой: видно, тратит ход.';
        else if (t === 'lie') h = m.stage === 'piece' ? 'Выберите фигуру, которая сделает ложный ход.' : m.stage === 'real' ? 'Выберите клетку НЕВИДИМОЙ фигуры (настоящий ход).' : 'Выберите клетку ИЛЛЮЗИИ (фейковый ход).';
        else if (t === 'superposition') h = 'Выберите любую фигуру (кроме короля): она получит суперпозицию.';
        else if (t === 'timeslow') h = 'Выберите способность врага в его панели: её перезарядка +2 сейчас и +1 до конца партии, у остальных (если они перезаряжаются) +1.';
        else if (t === 'fukashi') h = 'Выберите свою фигуру, которая станет невидимой.';
        else if (t === 'fenyan') h = 'Выберите любую клетку нужного цвета: все клетки этого цвета станут острыми. Потом сделайте ход.';
        else if (t === 'pretense') h = '🃏 Притворство: выберите вражеского слона или коня. Это тайно, враг ничего не увидит. После 10-го хода врага можно будет потратить ход и дважды нажать на неё: она перейдёт к вам навсегда.';
        else if (t === 'blunder') h = 'Выберите свою фигуру (не короля): на неё наденется шутовской колпак. Враг не узнает, на какую.';
        else if (t === 'banana') h = m.stage === 'dir' ? 'Выберите соседнюю клетку: в эту сторону поскользнётся фигура. Ход не тратится.' : 'Выберите свободную клетку для невидимой банановой кожуры. Ход не тратится.';
        else if (t === 'jaws') h = 'Выберите свободную клетку на первых трёх горизонталях вашей стороны: там появятся заводные челюсти.';
        else if (t === 'prediction' || t === 'charlatan') h = '🔮 Выберите фигуру (не короля): она получит предсказание на ' + CONFIG.predTurns + ' ' + plural(CONFIG.predTurns) + '. Враг видит его, но не знает, настоящее оно или нет. Ход не тратится.';
        else if (t === 'unlucky' || t === 'badomen') h = '🍂 Выберите свободную клетку для невидимой ловушки: фигура, вставшая на неё, получит предсказание. Ход не тратится.';
        else if (t === 'openbook') h = '📖 Выберите вражескую фигуру, которой, по-вашему, враг походит следующим ходом. Это тайно и не тратит ход.';
        else if (t === 'charm') h = '💘 Выберите вражескую фигуру (не короля): она будет очарована на ' + CONFIG.charmPct + '%. Ход не тратится.';
        else if (t === 'tomato') h = '🍅 Нажмите на способность врага в его панели: она отключится на ' + CONFIG.tomatoTurns + ' ходов. Ход не тратится.';
        else if (t === 'kghost') h = 'Король ушёл из-под шаха: выберите клетку, где останется его иллюзия.';
        else if (t === 'fog') h = '🌫️ Выберите центр дымовой завесы 3×3 (любая клетка). Ход не тратится.';
        else if (t === 'hatch') h = m.need === 2 ? (m.stage === 'piece' ? 'Первое применение создаёт сразу два люка. Выберите клетку для первого.' : 'Выберите клетку для второго люка.') : 'Выберите свободную клетку для потайного люка.';
        else if (t === 'hocus') h = m.stage === 'piece' ? 'Выберите первую фигуру (не короля) для обмена.' : 'Выберите вторую фигуру в квадрате 5×5 вокруг первой: они поменяются местами.';
        else if (t === 'assistant') h = 'Выберите фигуру (не короля): она станет зайцем на ' + CONFIG.hareTurns + ' ваших хода.';
        else if (t === 'assemble') h = m.stage === 'spawn' ? '🤖 Робот готов: выберите свободную клетку на своих первых двух горизонталях, там он появится.' : 'Соберите робота на планшете.';
        else if (t === 'charger') h = '🔋 Выберите свободную клетку для плитки-зарядки.';
        else if (t === 'turret') h = m.stage === 'spawn' ? '🗼 Турель готова: выберите свободную клетку на своих первых трёх горизонталях, там она появится.' : 'Соберите турель на планшете.';
        else if (t === 'reprogram') h = m.stage === 'piece' ? '🛠 Выберите своего робота или свою турель для перепрограммирования (это тратит ход).' : 'Перестройте фигуру на планшете.';
        else if (t === 'hatchexit') h = m.plan ? '🪵 ' + m.label + ' попала на люк: выберите люк, из которого она вылезет.' : '🪵 Фигура провалилась в люк: выберите свободный люк, из которого она вылезет.';
        if (m.via) h = '🪞 Зеркало: ' + h;
    } else if (G.sel && G.board[G.sel.r][G.sel.c] && G.board[G.sel.r][G.sel.c].betray === G.turn && G.board[G.sel.r][G.sel.c].c !== G.turn) {
        h = '🃏 Нажмите на фигуру ещё раз: она навсегда перейдёт на вашу сторону. Это тратит ход.';
    } else if (G.archUsed && G.screamed) {
        h = '😱 Скример применён: теперь нужно применить другую способность (она закончит ход), ходить фигурой нельзя.';
    } else if (G.archUsed) {
        h = '🧰 Ходить фигурой уже нельзя: можно применить ещё способность или нажать «Завершить ход».';
    } else if (G.bonus) {
        h = G.bonus.kind === 'zw'
            ? (G.bonus.step === 1 ? '🕰️ ZA WARUDO: первый ход, им нельзя ни шаховать, ни рубить.' : '🕰️ ZA WARUDO: второй ход, теперь можно шаховать и рубить.')
            : '🌾 Дополнительный ход: походите любой фигурой (способности недоступны, своих пешек рубить уже нельзя).';
    } else if (G.forced.length) {
        h = G.forcedKind === 'lure'
            ? 'Приманка: вы обязаны срубить фигуру с приманкой или встать на клетку с приманкой (подсвеченной фигурой).'
            : 'Зомби обязан рубить: ходите подсвеченным зомби (цель на ваш выбор).';
    } else if (G.check) {
        h = 'Королю угрожает опасность: нужно защититься.';
    }
    if (BOT.on && !NET.on && !G.over && G.turn === BOT.side) h = '🤖 Бот думает...';
    if (NET.on && G.turn !== NET.me) {
        const tm = G.mode && ENG_TAB_MODES.includes(G.mode.type) && G.mode.stage !== 'spawn' && G.mode.stage !== 'piece';      // соперник сидит в планшете Инженера
        h = NET.lost ? 'Соединение потеряно.' : tm ? '🔧 Враг мастерит...' : '⏳ Ход соперника...';
        if (!NET.lost && !tm && !G.over && PEEK_ON && G.hero[NET.me] === 'fortune' && G.mode) { const A0 = G.mode.via ? { name: 'Зеркало' } : (ABILITIES[G.mode.type] || PASSIVES[G.mode.type]); if (A0) h += ' · 📖 целится: ' + A0.name; }
    }
    hi.textContent = h;
    renderChat();
    const ni = $('#netInfo');
    ni.classList.toggle('hidden', !NET.on);
    if (NET.on) ni.textContent = `Онлайн: вы играете ${NET.me === 'w' ? 'белыми' : 'чёрными'}${G.turn === NET.me ? ' · ваш ход' : ''}${NET.lost ? ' · соединение потеряно' : ''}${NET.peerKnown ? ' · ' + peerText() : ''}${NET.rated === false ? ' · дружеская партия' : ''}`;
}

function renderLog() {
    const ol = $('#log');
    // Все записи одного хода (ход фигурой, способности, события) идут под одним номером
    const groups = [];
    G.log.forEach(e => {
        if (e.only && !(viewerSide() ? viewerSide() === e.only : G.turn === e.only)) return;      // записи только для одного игрока (Гадалка, попытки на невидимку)
        const g = groups[groups.length - 1];
        if (e.n && g && g.n === e.n) g.items.push(e); else groups.push({ n: e.n, items: [e] });
    });
    // внутри номера: сначала ходы и способности игрока, затем события хода (щит рассеялся, иллюзия исчезла и т. д.)
    groups.forEach(g => { g.items = g.items.filter(e => e.c !== 'n').concat(g.items.filter(e => e.c === 'n')); });
    ol.innerHTML = groups.map(g => {
        const who = (g.items.find(e => e.c === 'w' || e.c === 'b') || g.items[0]).c;
        if (!g.n) return `<li class="${who}" style="list-style:none">${g.items.map(e => e.text).join('<br>')}</li>`;
        return `<li class="${who}" value="${g.n}">${g.items.map((e, i) => (i ? `<div class="log-sub">${e.text}</div>` : e.text)).join('')}</li>`;
    }).join('');
    ol.scrollTop = ol.scrollHeight;
}

/* =====================================================================
   ЭКРАН ВЫБОРА ГЕРОЕВ И ПОДКЛЮЧЕНИЕ СОБЫТИЙ
   ===================================================================== */
const openHeroes = new Set();   // у каких героев раскрыто «Подробнее»

// Зелёный кружок «не тратит ход» (то же правило, что и в панели героя во время партии)
const FREE_DOT = '<i class="free-dot" title="Не тратит ход"></i>';
const abFreeDot = k => (ABILITIES[k].free ? FREE_DOT : '');
const psFreeDot = pk => ((pk === 'aim' || pk === 'openbook' || (pk === 'timeslow' && !CONFIG.timePassiveCostsTurn)) ? FREE_DOT : '');

/* ---------- Замки героев и магические шары ---------- */
// Замки работают только в рейтинговых онлайн-партиях. В дружеских комнатах и на одном экране открыты все герои.
const lockActive = () => !!(NET.on && NET.rated);
const heroOpen = id => !(HEROES[id] && (HEROES[id].dev || HEROES[id].closed)) && (CONFIG.freeHeroes.includes(id) || UNL.heroes.includes(id));      // герои с пометкой dev в рейтинге закрыты (сервер их пока не знает)

async function loadUnlocks() {
    if (!SB || !ACC.user) { UNL.orbs = 0; UNL.heroes = []; UNL.items = []; return; }
    try {
        let { data, error } = await SB.from('user_unlocks').select('orbs,heroes,items').eq('user_id', ACC.user.id).maybeSingle();
        if (error) ({ data, error } = await SB.from('user_unlocks').select('orbs,heroes').eq('user_id', ACC.user.id).maybeSingle());
        if (error) return;
        UNL.orbs = data ? (data.orbs | 0) : 0;
        UNL.heroes = data && Array.isArray(data.heroes) ? data.heroes : [];
        UNL.items = data && Array.isArray(data.items) ? data.items : [];
    } catch (e) { /* без сети оставляем как было */ }
}

function orbBarHTML() {
    return `<div class="orb-bar"><div class="orb-line"><span class="orb-ball ${UNL.orbs ? 'full' : ''}">🔮</span> ${L('Магические шары', 'Magic orbs')}: <b>${UNL.orbs}/100</b></div>` +
        `<div class="orb-sub">${L('Заблокированный герой стоит 1 шар. Шар дают после каждой рейтинговой партии (победа, поражение или ничья). В банке помещается до 100 шаров.', 'A locked hero costs 1 orb. You get one orb after every rated game (win, loss or draw). The bank holds up to 100 orbs.')}</div></div>`;
}

function showOrbNote(gained) {
    let el = document.getElementById('goOrb');
    if (!el) { el = document.createElement('div'); el.id = 'goOrb'; el.className = 'go-orb'; $('#goText').insertAdjacentElement('afterend', el); }
    el.textContent = gained
        ? L('🔮 Вы получили магический шар! Потратьте его в коллекции: на героя или на кастомизацию.', '🔮 You got a magic orb! Spend it in the collection: on a hero or on customization.')
        : L('🔮 Шар не выдан: банк полон (100 шаров). Потратьте шары в коллекции.', '🔮 No orb this time: your bank is full (100 orbs). Spend some in the collection.');
}

// Открыть героя за шар: подтверждение, запрос в Supabase, анимация замка
async function tryUnlock(id, card) {
    if (UNL.busy) return;
    if (HEROES[id] && HEROES[id].closed) { uiAlert(L('Этот герой пока закрыт: он ещё в разработке.', 'This hero is closed for now: it is still in development.')); return; }
    if (HEROES[id] && HEROES[id].dev) { uiAlert(L('Этот герой пока доступен только в дружеских партиях и на одном экране.', 'This hero is only available in friendly games and on one screen for now.')); return; }
    if (!SB || !ACC.user) { uiAlert(L('Нужен вход в аккаунт.', 'Please sign in first.')); return; }
    await loadUnlocks();
    if (heroOpen(id)) { refreshHeroViews(); return; }
    if (UNL.orbs < 1) { uiAlert(L('Чтобы открыть героя, нужен магический шар. Его дают после рейтинговой партии: за победу, поражение или ничью.', 'You need a magic orb to unlock a hero. You get one after a rated game: win, loss or draw.')); return; }
    if (!uiConfirm(L(`Открыть героя «${HEROES[id].name}» за 1 магический шар?`, `Unlock ${HEROES[id].name} for 1 magic orb?`))) return;
    UNL.busy = true;
    const { error } = await SB.rpc('unlock_hero', { p_hero: id });
    if (error) {
        UNL.busy = false;
        await loadUnlocks();
        uiAlert(L('Не получилось открыть героя. Попробуйте ещё раз.', 'Could not unlock the hero. Please try again.'));
        refreshHeroViews();
        return;
    }
    await loadUnlocks();
    const lock = card && card.querySelector('.hero-lock');
    if (!lock) { UNL.busy = false; refreshHeroViews(); return; }
    card.classList.add('unlocking');                                  // замок трясётся
    setTimeout(() => { lock.textContent = '🔓'; lock.classList.add('opened'); }, 700);       // открывается
    setTimeout(() => {                                                // маленький взрыв
        const burst = document.createElement('div');
        burst.className = 'lock-burst';
        burst.innerHTML = Array.from({ length: 14 }, (_, i) => `<i style="--a:${i * (360 / 14)}deg"></i>`).join('');
        card.appendChild(burst);
        card.classList.add('flash');
        card.classList.remove('locked');
        lock.classList.add('gone');
    }, 1050);
    setTimeout(() => { UNL.busy = false; refreshHeroViews(); }, 1900);
}

// Обновить всё, где показаны герои: экран выбора и коллекцию
function refreshHeroViews() {
    buildSetup();
    if (!$('#coll').classList.contains('hidden')) renderCollection();
}

/* ---------- Коллекция героев: читать про героев и открывать закрытых за шар ---------- */
const collOpen = new Set();   // у каких героев в коллекции раскрыто «Подробнее»
const COLL = { tab: 'heroes', busy: false, achs: [], achLoaded: false, open: new Set() };      // вкладка коллекции и защита от двойного нажатия
function heroesCollHTML() {
    const ids = Object.keys(HEROES);
    const have = ids.filter(heroOpen).length;
    let html = ACC.user
        ? orbBarHTML()
        : `<div class="orb-bar"><div class="orb-sub">${L('Войдите в аккаунт, чтобы получать магические шары и открывать героев. В дружеских партиях и на одном экране доступны все герои.', 'Sign in to earn magic orbs and unlock heroes. In friendly games and on one screen every hero is available.')}</div></div>`;
    html += `<p class="sub">${L('Открыто для рейтинговых партий', 'Unlocked for rated games')}: <b>${have}/${ids.filter(i => !HEROES[i].closed).length}</b></p>`;
    html += ids.map(id => {
        const h = HEROES[id], ps = PASSIVES[h.passive], open = collOpen.has(id), locked = !heroOpen(id);
        return `
      <div class="hero-card ${open ? 'open' : ''} ${locked ? 'locked' : ''}" data-hero="${id}">${locked ? '<div class="hero-lock">🔒</div>' : ''}
        <div class="hc-head"><span class="hc-icon">${h.icon}</span>
          <div><div class="hc-name">${h.name}</div><div class="hc-tag">${h.tag}</div></div></div>
        <div class="hc-abs"><span class="chip chip-ps">${ps.icon} ${ps.name}${psFreeDot(h.passive)}</span>${h.abilities.map(k => `<span class="chip">${ABILITIES[k].icon} ${ABILITIES[k].name}${abFreeDot(k)}</span>`).join('')}</div>
        <button class="hc-more" type="button">${open ? 'Скрыть ▴' : 'Подробнее ▾'}</button>
        ${open ? `<div class="hc-details"><div class="hc-passive"><b>${ps.icon} Особая сила: ${ps.name}${psFreeDot(h.passive)}</b><br><span>${ps.desc}</span>${cdBadgeHTML(CONFIG.cooldown[h.passive])}</div>
        <ul>${h.abilities.map(k => `<li><b>${ABILITIES[k].icon} ${ABILITIES[k].name}${abFreeDot(k)}</b><br><span>${abilityDesc(k)}</span>${cdBadgeHTML(CONFIG.cooldown[k])}</li>`).join('')}</ul></div>` : ''}
        ${locked && !h.closed ? `<button class="hc-unlock" type="button">🔓 ${L('Открыть за 1 шар', 'Unlock for 1 orb')}</button>` : ''}
      </div>`;
    }).join('');
    return html;
}

// Вкладка «Кастомизация»: доски, рамки и фоны карточки героя, аватарки, цвет ника
function cusItems(kind, list, cur, mini) {
    return list.map(it => {
        const lock = it.orb && !cosOwned(kind, it);
        return `<button class="cus-item${cur === it.id ? ' chosen' : ''}${lock ? ' locked' : ''}" data-cus="${kind}:${it.id}" type="button">${mini(it)}<span class="cus-nm">${cosNm(it)}</span>${it.orb ? `<span class="cus-orb">${lock ? '🔮 1' : '🔮 ✓'}</span>` : ''}</button>`;
    }).join('');
}
const cusNone = (kind, cur) => `<button class="cus-item${!cur ? ' chosen' : ''}" data-cus="${kind}:none" type="button"><span class="cus-mini"></span><span class="cus-nm">${L('Без', 'None')}</span></button>`;
const cusSec = (key, title, sub, body) => { const o = COLL.open.has(key); return `<button class="cus-h cus-fold${o ? ' open' : ''}" data-fold="${key}" type="button"><span>${title}</span><span class="cus-arr">${o ? '▴' : '▾'}</span></button>${o ? `${sub ? `<div class="cus-sub">${sub}</div>` : ''}${body}` : ''}`; };
function cusHTML() {
    const logged = !!(SB && ACC.user && ACC.profile);
    const cos = cosClean(logged ? ACC.profile.cosmetics : null);
    let h = logged
        ? `<div class="orb-bar"><div class="orb-line"><span class="orb-ball ${UNL.orbs ? 'full' : ''}">🔮</span> ${L('Магические шары', 'Magic orbs')}: <b>${UNL.orbs}/100</b></div><div class="orb-sub">${L('Предметы со значком 🔮 открываются за 1 шар и остаются у вас навсегда. Шар дают после каждой рейтинговой партии (победа, поражение или ничья).', 'Items marked 🔮 cost 1 orb and stay yours for good. You get one orb after every rated game (win, loss or draw).')}</div></div>`
        : `<div class="orb-bar"><div class="orb-sub">${L('Войдите в аккаунт, чтобы менять рамку, фон карточки, аватарку и цвет ника. Доску можно менять и без входа.', 'Sign in to change your card frame, background, avatar and nickname colour. The board can be changed without signing in.')}</div></div>`;
    const hero = HEROES.paladin || Object.values(HEROES)[0];
    const nick = logged ? ACC.profile.nick : L('Ваш ник', 'Your nick');
    h += `<div class="cus-prevwrap"><div class="panel h-paladin${cos.frame ? ' fr-' + cos.frame : ''}${cos.bg ? ' bg-' + cos.bg : ''} cus-prev"><div class="panel-head"><span class="hero-icon">${hero.icon}</span><div><div class="pname">${L('Белые', 'White')}</div><div class="hname">${hero.name}</div><div class="pnick" data-notr><span class="pn-ava">${avaHTML(logged ? ACC.profile.avatar : '')}</span><span class="pn-name${nickCls(cos.nc)}"${nickStyle(cos.nc)}>${escH(nick)}</span></div></div></div></div><div class="cus-sub">${L('Так вашу карточку видит соперник в онлайн-партии.', 'This is how your opponent sees your card in an online game.')}</div></div>`;
    h += cusSec('board', L('🎨 Доска', '🎨 Board'), L('Доску видите только вы: у соперника онлайн своя.', 'Only you see your board: your opponent has their own.'),
        `<div class="cus-boards">${THEMES.map(t => `<button class="theme-btn ${t.id === themeId ? 'chosen' : ''}" data-theme="${t.id}" type="button"><span class="tp"><i style="background:${t.light}"></i><i style="background:${t.dark}"></i><i style="background:${t.dark}"></i><i style="background:${t.light}"></i></span><span>${t.name}</span></button>`).join('')}</div>`);
    h += cusSec('frame', L('🖼 Рамка карточки героя', '🖼 Hero card frame'), '',
        `<div class="cus-grid">${cusNone('frame', cos.frame)}${cusItems('frame', COS.frames, cos.frame, it => `<span class="cus-mini fr-${it.id}"></span>`)}</div>`);
    h += cusSec('bg', L('🌄 Фон карточки героя', '🌄 Hero card background'), '',
        `<div class="cus-grid">${cusNone('bg', cos.bg)}${cusItems('bg', COS.backs, cos.bg, it => `<span class="cus-mini bg-${it.id}"></span>`)}</div>`);
    const curAva = logged ? String(ACC.profile.avatar || '') : '';
    const avBtn = (val, lock, orb) => `<button class="cus-av${curAva === val ? ' chosen' : ''}${lock ? ' locked' : ''}" data-cav="${escH(val)}" type="button"><span class="cus-ava">${avaHTML(val)}</span>${orb ? `<span class="cus-orb">${lock ? '🔮 1' : '🔮'}</span>` : ''}</button>`;
    const avList = [
        ...COLL.achs.map(v => avBtn(v, false, false)),
        ...COS.avas.filter(a => a.orb).map(a => avBtn('ava:' + a.id, !cosOwned('ava', a), true)),
        ...COS.avas.filter(a => !a.orb).map(a => avBtn('ava:' + a.id, false, false)),
        ...AVATARS.map(v => avBtn(v, false, false))
    ];
    h += cusSec('ava', L('👤 Аватарки', '👤 Avatars'), L('Нажмите на аватарку, чтобы выбрать её. Аватарки со значком 🔮 стоят 1 шар и остаются у вас навсегда.', 'Tap an avatar to pick it. Avatars marked 🔮 cost 1 orb and stay yours for good.'),
        `<div class="cus-grid cus-avagrid">${avList.join('')}</div>`);
    const cur = cos.nc;
    h += cusSec('nick', L('✏️ Цвет ника', '✏️ Nickname colour'), L('Цвет виден на карточке в онлайн-партии и в профиле. Слишком тёмные цвета автоматически осветляются.', 'The colour shows on your card in online games and in your profile. Very dark colours are lightened automatically.'),
        `<div class="cus-colors"><button class="cus-color none${!cur ? ' chosen' : ''}" data-cus="nc:none" type="button" title="${L('Без цвета', 'No colour')}">✕</button>${COS.colors.map(c => `<button class="cus-color${cur === c ? ' chosen' : ''}" data-cus="nc:${c}" type="button" style="background:${c}"></button>`).join('')}<label class="cus-color pick" title="${L('Свой цвет', 'Custom colour')}">🎨<input type="color" id="cusColor" value="${/^#/.test(cur) ? cur : '#ff6ec7'}"></label></div>
        <div class="cus-grid">${cusItems('nc', COS.ncfx, cur, it => `<span class="cus-nick${nickCls(it.id)}">${L('Ник', 'Nick')}</span>`)}</div>`);
    return h;
}

async function cosBuy(kind, it) {      // открыть предмет за шар (всё проверяет и списывает сервер Supabase)
    await loadUnlocks();
    if (cosOwned(kind, it)) return true;
    if (UNL.orbs < 1) { uiAlert(L('Нужен магический шар. Его дают после рейтинговой партии: за победу, поражение или ничью.', 'You need a magic orb. You get one after a rated game: win, loss or draw.')); return false; }
    if (!uiConfirm(L(`Открыть «${cosNm(it)}» за 1 магический шар?`, `Unlock "${cosNm(it)}" for 1 magic orb?`))) return false;
    const { error } = await SB.rpc('unlock_item', { p_item: cosKey(kind, it.id) });
    await loadUnlocks();
    if (error) { uiAlert(L('Не получилось открыть предмет. Если ошибка повторяется, проверьте, что в Supabase выполнен SQL для кастомизации.', 'Could not unlock the item. If this keeps happening, make sure the customization SQL has been run in Supabase.')); return false; }
    return true;
}
async function cosSave(kind, val) {
    let r;
    if (kind === 'ava') r = await SB.rpc('set_avatar_item', { p_ava: 'ava:' + val });
    else { const c = cosClean(ACC.profile.cosmetics); c[kind] = val; r = await SB.rpc('set_cosmetics', { p_frame: c.frame, p_bg: c.bg, p_nc: c.nc }); }
    if (r.error) { uiAlert(L('Не удалось сохранить. Если ошибка повторяется, проверьте, что в Supabase выполнен SQL для кастомизации.', 'Could not save. If this keeps happening, make sure the customization SQL has been run in Supabase.')); return; }
    ACC.loading = false; await loadProfile();
    if (!$('#coll').classList.contains('hidden')) renderCollection();
}
async function cusPick(key) {
    if (!SB || !ACC.user || !ACC.profile) { uiAlert(L('Войдите в аккаунт, чтобы менять оформление.', 'Sign in to change your look.')); return; }
    if (COLL.busy) return;
    const k = key.indexOf(':'), kind = key.slice(0, k), id = key.slice(k + 1);
    const list = { frame: COS.frames, bg: COS.backs, ava: COS.avas, nc: COS.ncfx }[kind];
    if (!list) return;
    let it = null;
    if (id !== 'none') {
        it = list.find(x => x.id === id) || null;
        if (!it && !(kind === 'nc' && /^#[0-9a-f]{6}$/i.test(id))) return;
    }
    COLL.busy = true;
    try {
        if (it && it.orb && !cosOwned(kind, it) && !(await cosBuy(kind, it))) return;
        await cosSave(kind, id === 'none' ? '' : id);
    } finally { COLL.busy = false; }
}

async function loadCollAchs() {      // картинки-достижения, которые есть у игрока
    try {
        const r = await SB.from('user_achievements').select('ach').eq('user_id', ACC.user.id);
        COLL.achs = (r.data || []).map(x => x.ach).filter(a => ACH[a] && ACH[a].img).map(a => 'ach:' + a);
    } catch (e) { /* останутся обычные аватарки */ }
    if (!$('#coll').classList.contains('hidden') && COLL.tab === 'cus') renderCollection();
}
async function cavPick(v) {      // выбор аватарки из коллекции: обычная, достижение или новая
    if (!SB || !ACC.user || !ACC.profile) { uiAlert(L('Войдите в аккаунт, чтобы менять аватарку.', 'Sign in to change your avatar.')); return; }
    if (v.startsWith('ava:')) { cusPick('ava:' + v.slice(4)); return; }
    if (!AVATARS.includes(v) && !COLL.achs.includes(v)) return;
    if (COLL.busy) return;
    COLL.busy = true;
    try {
        const { error } = await SB.rpc('set_avatar', { p_avatar: v });
        if (error) { uiAlert(authError(error)); return; }
        ACC.loading = false; await loadProfile();
        if (!$('#coll').classList.contains('hidden')) renderCollection();
    } finally { COLL.busy = false; }
}

function renderCollection() {
    const tab = COLL.tab;
    let html = `<div class="coll-tabs"><button type="button" data-ctab="heroes" class="${tab === 'heroes' ? 'on' : ''}">${L('Герои', 'Heroes')}</button><button type="button" data-ctab="cus" class="${tab === 'cus' ? 'on' : ''}">${L('Кастомизация', 'Customization')}</button></div>`;
    if (tab === 'cus' && SB && ACC.user && !COLL.achLoaded) { COLL.achLoaded = true; loadCollAchs(); }
    html += tab === 'cus' ? cusHTML() : heroesCollHTML();
    const ov = $('#coll'), top = ov.scrollTop;
    $('#collBody').innerHTML = html;
    ov.scrollTop = top;
}

function buildSetup() {
    if (lockActive() && NET.me && !heroOpen(selectedHeroes[NET.me])) selectedHeroes[NET.me] = 'paladin';   // заблокированного героя в рейтинге выбрать нельзя
    const sb = $('#startBtn');
    if (NET.on) sb.textContent = NET.ready ? 'Отменить готовность' : 'Готов';
    else sb.textContent = 'Начать партию';
    if (NET.on && NET.oppLeft) { sb.textContent = 'Оппонент отключился'; sb.disabled = true; } else sb.disabled = false;
    ['w', 'b'].forEach(side => {
        if (NET.on && side !== NET.me) {          // героя соперника не показываем до начала партии
            $(`.side-pick[data-side="${side}"] .hero-list`).innerHTML =
                `<div class="opp-wait">${NET.oppReady ? '✅ Соперник готов' : '⏳ Соперник выбирает героя...'}</div>`;
            return;
        }
        $(`.side-pick[data-side="${side}"] .hero-list`).innerHTML = (lockActive() ? orbBarHTML() : '') + '<button class="rand-hero" type="button">🎲 Случайный герой</button>' + Object.entries(HEROES).map(([id, h]) => {
            const ps = PASSIVES[h.passive], open = openHeroes.has(id), locked = (lockActive() && !heroOpen(id)) || !!h.closed;
            return `
      <div class="hero-card ${selectedHeroes[side] === id ? 'chosen' : ''} ${open ? 'open' : ''} ${locked ? 'locked' : ''}" data-hero="${id}">${locked ? '<div class="hero-lock">🔒</div>' : ''}
        <div class="hc-head"><span class="hc-icon">${h.icon}</span>
          <div><div class="hc-name">${h.name}</div><div class="hc-tag">${h.tag}</div></div></div>
        <div class="hc-abs"><span class="chip chip-ps">${ps.icon} ${ps.name}${psFreeDot(h.passive)}</span>${h.abilities.map(k => `<span class="chip">${ABILITIES[k].icon} ${ABILITIES[k].name}${abFreeDot(k)}</span>`).join('')}</div>
        <button class="hc-more" type="button">${open ? 'Скрыть ▴' : 'Подробнее ▾'}</button>
        ${open ? `<div class="hc-details"><div class="hc-passive"><b>${ps.icon} Особая сила: ${ps.name}${psFreeDot(h.passive)}</b><br><span>${ps.desc}</span>${cdBadgeHTML(CONFIG.cooldown[h.passive])}</div>
        <ul>${h.abilities.map(k => `<li><b>${ABILITIES[k].icon} ${ABILITIES[k].name}${abFreeDot(k)}</b><br><span>${abilityDesc(k)}</span>${cdBadgeHTML(CONFIG.cooldown[k])}</li>`).join('')}</ul></div>` : ''}
      </div>`;
        }).join('');
    });
}

/* ---------- Доски (цвета плиток). Это личная настройка: у соперника онлайн она может быть другой ---------- */
const THEMES = [
    { id: 'pink', name: 'Розовая', light: '#fff3f8', dark: '#ff6ec7', frame: '#ff3fa4' },
    { id: 'classic', name: 'Классика', light: '#f0d9b5', dark: '#b58863', frame: '#5b3a1f' },
    { id: 'green', name: 'Зелёная', light: '#eeeed2', dark: '#769656', frame: '#3b5323' },
    { id: 'blue', name: 'Голубая', light: '#dee3e6', dark: '#8ca2ad', frame: '#4a6572' },
    { id: 'night', name: 'Ночная', light: '#8f9bbd', dark: '#2f3b57', frame: '#1c2438' },
    { id: 'violet', name: 'Фиолетовая', light: '#efe6ff', dark: '#9b7be0', frame: '#6a45c2' },
    { id: 'coral', name: 'Коралловая', light: '#ffe9e0', dark: '#e8806a', frame: '#a8402e' },
    { id: 'sunset', name: 'Закат', light: '#ffe8c2', dark: '#ef8a4c', frame: '#a1481b' },
    { id: 'gold', name: 'Золотая', light: '#fff4cf', dark: '#d4a43a', frame: '#8a6516' },
    { id: 'sand', name: 'Песочная', light: '#f4e7c8', dark: '#c9a66b', frame: '#7a5a2b' },
    { id: 'wood', name: 'Дерево', light: '#ead2a8', dark: '#9a6b3f', frame: '#4a2f17' },
    { id: 'cherry', name: 'Вишнёвая', light: '#fde6ea', dark: '#c2385a', frame: '#7a1d36' },
    { id: 'rose', name: 'Чайная роза', light: '#fff1f0', dark: '#d99a9a', frame: '#8c4b4b' },
    { id: 'lavender', name: 'Лаванда', light: '#ece6f7', dark: '#a595c9', frame: '#6b5a96' },
    { id: 'mint', name: 'Мятная', light: '#e6fff4', dark: '#5cc9a0', frame: '#2c7a5b' },
    { id: 'forest', name: 'Лесная', light: '#dfe8d0', dark: '#4f7a45', frame: '#254a24' },
    { id: 'sky', name: 'Небесная', light: '#e6f4ff', dark: '#7bb7f0', frame: '#2d6aa6' },
    { id: 'ocean', name: 'Океан', light: '#d8f1ff', dark: '#3d8fd1', frame: '#1d4f7e' },
    { id: 'ice', name: 'Ледяная', light: '#f0fbff', dark: '#8fd3e8', frame: '#3f8fa8' },
    { id: 'graphite', name: 'Графит', light: '#cfd2d8', dark: '#5a5f69', frame: '#2a2d33' },
    { id: 'candy', name: 'Конфетная', light: '#fff0fa', dark: '#7fd6ff', frame: '#ff8cc6' },
    { id: 'obsidian', name: 'Обсидиан', light: '#9aa0b4', dark: '#14161f', frame: '#07080c' },
    { id: 'emeraldb', name: 'Изумрудная', light: '#d9fbe8', dark: '#1f9d6b', frame: '#0e5a3c' },
    { id: 'amethyst', name: 'Аметист', light: '#f1e4ff', dark: '#7a3fc4', frame: '#46207a' },
    { id: 'peach', name: 'Персиковая', light: '#fff0e3', dark: '#f2a07b', frame: '#a85a34' }
];
let themeId = 'pink';
try { const saved = localStorage.getItem('spellschess-theme'); if (THEMES.some(t => t.id === saved)) themeId = saved; } catch (e) { /* без сохранения */ }

function renderThemePicker() {
    const html = THEMES.map(t => `
      <button class="theme-btn ${t.id === themeId ? 'chosen' : ''}" data-theme="${t.id}" type="button">
        <span class="tp"><i style="background:${t.light}"></i><i style="background:${t.dark}"></i><i style="background:${t.dark}"></i><i style="background:${t.light}"></i></span>
        <span>${t.name}</span></button>`).join('');
    $('#themeRow').innerHTML = html;
    const r2 = document.getElementById('themeRow2');      // то же самое в окне выбора доски (из настроек)
    if (r2) r2.innerHTML = html;
}

function applyTheme(id) {
    const t = THEMES.find(x => x.id === id) || THEMES[0];
    themeId = t.id;
    const root = document.documentElement;
    if (root && root.style && root.style.setProperty) {
        root.style.setProperty('--light', t.light);
        root.style.setProperty('--dark', t.dark);
        root.style.setProperty('--frame', t.frame);
    }
    try { localStorage.setItem('spellschess-theme', t.id); } catch (e) { /* без сохранения */ }
    renderThemePicker();
}

function openSetup() {
    buildSetup();
    NET.ready = false; NET.oppReady = false; NET.oppHero = null; NET.lastStart = null;
    NET.againMe = false; NET.againOpp = false;
    buildSetup();
    const sn = $('#setupNet');
    sn.classList.remove('warn');
    sn.classList.toggle('hidden', !NET.on);
    if (NET.on) sn.textContent = `Вы играете ${NET.me === 'w' ? 'белыми' : 'чёрными'}. Выберите героя и нажмите «Готов»: партия начнётся, когда готовы оба. Героя соперника вы увидите только на старте.`;
    $('#gameover').classList.add('hidden');
    $('#promo').classList.add('hidden');
    $('#setup').classList.remove('hidden');
    updatePeerLabel();
    $('#setupLeave').classList.remove('hidden');
    if (lockActive()) loadUnlocks().then(() => { if (!$('#setup').classList.contains('hidden')) buildSetup(); });
    if (NET.on && NET.oppLeft) markOppLeft();
}

$('#setup').addEventListener('click', e => {
    const more = e.target.closest('.hc-more');
    if (more) {                                      // «Подробнее» не выбирает героя
        const id = more.closest('.hero-card').dataset.hero;
        if (openHeroes.has(id)) openHeroes.delete(id); else openHeroes.add(id);
        buildSetup();
        return;
    }
    const rb = e.target.closest('.rand-hero');
    if (rb) {
        const sd = rb.closest('.side-pick').dataset.side;
        if (NET.on && (sd !== NET.me || NET.ready)) return;
        const ids = Object.keys(HEROES).filter(hid => !HEROES[hid].closed && (!lockActive() || heroOpen(hid)));
        selectedHeroes[sd] = ids[Math.floor(Math.random() * ids.length)];
        buildSetup();
        setTimeout(() => { const ch = document.querySelector(`.side-pick[data-side="${sd}"] .hero-card.chosen`); if (ch) ch.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 50);
        return;
    }
    const card = e.target.closest('.hero-card');
    if (!card) return;
    const side = card.closest('.side-pick').dataset.side;
    if (NET.on && (side !== NET.me || NET.ready)) return;   // онлайн: героя выбираете только за себя и до нажатия «Готов»
    if (HEROES[card.dataset.hero] && HEROES[card.dataset.hero].closed) { uiAlert(L('Этот герой пока закрыт: он ещё в разработке.', 'This hero is closed for now: it is still in development.')); return; }
    if (lockActive() && !heroOpen(card.dataset.hero)) { tryUnlock(card.dataset.hero, card); return; }   // замок: предложить открыть за шар
    selectedHeroes[side] = card.dataset.hero;
    buildSetup();
});
function toggleReady() {
    if (NET.oppLeft) return;
    if (lockActive() && !heroOpen(selectedHeroes[NET.me])) { buildSetup(); return; }
    NET.ready = !NET.ready;
    netSend({ t: 'ready', ready: NET.ready, hero: selectedHeroes[NET.me] });
    buildSetup();
    maybeStart();
}

// Партия начинается, когда оба нажали «Готов». Запускает хозяин комнаты и сообщает героев и общее число для случайностей.
function maybeStart() {
    if (!(NET.on && NET.host && NET.ready && NET.oppReady && NET.oppHero)) return;
    _seed = NET.fischer ? -1 - ((Math.random() * 2147483646) | 0) : (Math.random() * 2147483647) | 0;      // отрицательное число = шахматы Фишера
    const heroes = { [NET.me]: selectedHeroes[NET.me], [other(NET.me)]: NET.oppHero };
    NET.lastStart = { seed: _seed, heroes, tc: NET.tc || 0, inc: NET.inc || 0, mode: NET.mode || null, rated: !!NET.rated, custom: CUSTOM || null, hostColor: NET.me };
    netSend({ t: 'start', ...NET.lastStart });
    selectedHeroes = heroes;
    NET.ready = false; NET.oppReady = false;
    startGame(); playVsIntro();
}

// Пока вы нажали «Готов», а партия не началась, раз в 3 секунды повторяем сигнал (на случай потерянного сообщения)
setInterval(() => {
    if (NET.on && !NET.lost && NET.ready && !$('#setup').classList.contains('hidden')) netSend({ t: 'ready', ready: true, hero: selectedHeroes[NET.me] });
}, 3000);

$('#startBtn').addEventListener('click', () => {
    if (NET.on) { toggleReady(); return; }
    _seed = (LOCALBOARD.mode === 'fischer' && !CUSTOM) ? -1 - ((Math.random() * 2147483646) | 0) : (Math.random() * 2147483647) | 0;      // отрицательное число = шахматы Фишера
    botSaveRec();      // прошлая недоигранная партия с ботом тоже сохраняется
    BOT.rec = (BOT.on && !CUSTOM) ? { seed: _seed, log: [], saved: false, level: BOT.level, side: BOT.side, t: Date.now(), heroes: { ...selectedHeroes } } : null;
    startGame(); playVsIntro();
});

function boardCellAct(r, c) {
    if (!G || G.over || G.pendingPromo) return;
    if (CONFIRM.on && !(NET.on && (NET.lost || !isActor())) && needsConfirm(r, c)) {      // режим «подтверждать ход кнопкой»
        CONFIRM.pend = { r, c };
        render();
        return;
    }
    CONFIRM.pend = null;
    netDo({ t: 'cell', r, c });
}
$('#board').addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    boardCellAct(+cell.dataset.r, +cell.dataset.c);
});

$('#app').addEventListener('click', e => {
    if (!G || G.over || G.pendingPromo) return;
    const tm = e.target.closest('[data-tomato]');
    if (tm && !tm.disabled) { netDo({ t: 'tomato', k: tm.dataset.tomato }); return; }
    const sl = e.target.closest('[data-slow]');
    if (sl && !sl.disabled) { netDo({ t: 'slow', k: sl.dataset.slow }); return; }
    const eu = e.target.closest('[data-eureka]');
    if (eu && !eu.disabled) { eurekaAsk(eu.dataset.eureka); return; }
    const ab = e.target.closest('[data-ab]');
    if (ab && !ab.disabled) { netDo({ t: 'ab', k: ab.dataset.ab }); return; }
    const gp = e.target.closest('[data-gi]');
    if (gp && !gp.disabled) netDo({ t: 'grave', i: +gp.dataset.gi, col: gp.dataset.col });
});

$('#promoBtns').addEventListener('click', e => {
    const b = e.target.closest('[data-promo]');
    if (!b || !G.pendingPromo) return;
    netDo({ t: 'promo', p: b.dataset.promo });
});

$('#btnNew').addEventListener('click', () => {
    if (NET.on && G && G.over) { rematchPress(); return; }
    if (!G || G.over || uiConfirm('Начать новую игру? Текущая партия будет потеряна.')) {
        netSend({ t: 'abort' });
        openSetup();
    }
});
// «Сыграть ещё» в онлайн-партии: игрок остаётся у доски, сопернику приходит знак «готов»; в новую партию оба переходят, когда нажали оба
function rematchPress() {
    if (NET.oppLeft) { leaveToMenu(); return; }
    NET.againMe = !NET.againMe;      // повторное нажатие отменяет готовность
    netSend({ t: 'again', on: NET.againMe });
    if (NET.againMe && NET.againOpp) { rematchGo(); return; }
    render();
}
function rematchGo() {
    NET.againMe = false; NET.againOpp = false;
    openSetup();
}
function updateRematchUI() {
    const go = $('#goNew'), ag = $('#goAgain'), bn = $('#btnNew');
    if (!go || !ag || !bn) return;
    const over = !!(NET.on && G && G.over), gone = over && !!NET.oppLeft, on = over && !gone;
    const label = gone ? 'В меню' : !on ? 'Сыграть ещё' : NET.againMe ? '⏳ Ждём соперника (отменить)' : NET.againOpp ? '✅ Сыграть ещё' : 'Сыграть ещё';
    if (go.textContent !== label) go.textContent = label;
    const note = gone ? '🚪 Соперник вышел из партии' : !on ? '' : NET.againOpp ? '✅ Соперник готов к новой партии' : NET.againMe ? '⏳ Вы готовы. Ждём соперника...' : '';
    if (ag.textContent !== note) ag.textContent = note;
    ag.classList.toggle('hidden', !note);
    ag.classList.toggle('gone', gone);
    const bl = on ? label : 'Новая игра';
    if (bn.textContent !== bl) bn.textContent = bl;
}
// Знак на карточке игрока: готов к новой партии
function rematchBadge(col) {
    if (!NET.on || !G || !G.over || NET.oppLeft) return '';
    return (col === NET.me ? NET.againMe : NET.againOpp) ? '<div class="pn-ready">✅ готов сыграть ещё</div>' : '';
}
// пока ждём соперника, раз в 3 секунды повторяем знак (на случай потерянного сообщения)
setInterval(() => { if (NET.on && !NET.lost && NET.againMe && G && G.over) netSend({ t: 'again', on: true }); }, 3000);
$('#goNew').addEventListener('click', () => { if (NET.on) { rematchPress(); return; } openSetup(); });
$('#goView').addEventListener('click', () => $('#gameover').classList.add('hidden'));
$('#goExit').addEventListener('click', () => { if (NET.on && !NET.oppLeft) netSend({ t: 'leave' }); leaveToMenu(); });
$('#btnExit').addEventListener('click', () => { if (NET.on && !NET.oppLeft) netSend({ t: 'leave' }); leaveToMenu(); });      // та же кнопка «Выйти», но в панели у доски: она остаётся, когда окно конца партии закрыто      // выйти на начальный экран; сопернику придёт «вышел»
$('#btnEnd').addEventListener('click', () => {
    if (G && !G.over && G.archUsed && !G.check && !G.pendingPromo) netDo({ t: 'end' });
});

$('#btnResign').addEventListener('click', () => {
    if (!G || G.over) return;
    if (NET.on) {
        if (uiConfirm('Сдаться?')) { netSend({ t: 'resign' }); resignSide(NET.me); }
        return;
    }
    if (uiConfirm(`${colorName(G.turn)} сдаются?`)) resignSide(G.turn);
});
$('#btnDraw').addEventListener('click', () => {
    if (!G || G.over) return;
    if (NET.on) { netSend({ t: 'draw' }); uiAlert('Ничья предложена, ждём ответа соперника.'); return; }
    if (uiConfirm('Оба игрока согласны на ничью?')) drawGame();
});
$('#btnSound').addEventListener('click', e => {
    CONFIG.sound = !CONFIG.sound;
    e.currentTarget.textContent = CONFIG.sound ? '🔊' : '🔇';
});
$('#btnGhost').addEventListener('click', e => {
    showGhosts = !showGhosts;
    e.currentTarget.classList.toggle('off', !showGhosts);
    if (G) render();
});
$('#btnInvis').addEventListener('click', e => {
    showInvis = !showInvis;
    e.currentTarget.classList.toggle('off', !showInvis);
    if (G) render();
});
$('#btnTraps').addEventListener('click', e => {
    showTraps = !showTraps;
    e.currentTarget.classList.toggle('off', !showTraps);
    if (G) render();
});

document.addEventListener('keydown', e => { if (e.key === 'Escape' && G && !G.over) netDo({ t: 'esc' }); });

/* ---------- Комнаты (PeerJS: бесплатный сервис только знакомит игроков, дальше они соединяются напрямую) ---------- */
const PEER_PREFIX = 'spellschess-';
const PEER_OPTS = {
    config: {
        iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:global.stun.twilio.com:3478' },
            { urls: ['turn:openrelay.metered.ca:80', 'turn:openrelay.metered.ca:443', 'turn:openrelay.metered.ca:443?transport=tcp'], username: 'openrelayproject', credential: 'openrelayproject' }
        ]
    }
};
/* ---------- Чат с соперником (можно заглушить) ---------- */
const chatMsgs = [];
const esc = t => String(t).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// Красная точка у кнопки «Меню» (телефон): соперник написал, а окно меню с чатом закрыто
function setChatUnread(on) { const b = document.getElementById('mMenu'); if (b) b.classList.toggle('has-unread', !!on); }

function renderChat() {
    const el = $('#chatLog');
    el.innerHTML = chatMsgs.slice(-60).map(m => `<div class="chat-msg ${m.me ? 'me' : 'them'}"><b>${tr(m.me ? 'Вы' : 'Соперник')}:</b> ${esc(m.text)}</div>`).join('') +
        (NET.muted ? `<div class="chat-note">${tr('Сообщения соперника заглушены')}</div>` : '');
    el.scrollTop = el.scrollHeight;
    $('#chat').classList.toggle('hidden', !NET.on);
    $('#chatMute').textContent = NET.muted ? '🔕' : '🔔';
}

function sendChat() {
    const inp = $('#chatInput');
    const text = String(inp.value || '').trim().slice(0, 300);
    if (!text || !NET.on || NET.lost) return;
    inp.value = '';
    chatMsgs.push({ me: true, text });
    netSend({ t: 'chat', text });
    renderChat();
}

const lobbyStatus = t => { $('#lobbyStatus').textContent = t; };
const newCode = () => Array.from({ length: 5 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');

/* ---------- Запасной способ: через собственный сервер (server.js), по обычному TCP. Работает через Radmin VPN ---------- */
// В обычном браузере сервер игры на том же адресе. В приложении (оболочка Capacitor) файлы лежат внутри, а сервер снаружи.
const API = (/^https?:$/.test(location.protocol) && !window.Capacitor) ? '' : 'https://spellschess.onrender.com';
let RELAY = false;
let RELAY_CHECKED = false;
fetch(API + '/ping').then(r => r.text()).then(t => {
    RELAY = t.trim() === 'spellschess';
    if (RELAY) lobbyStatus('Режим «через сервер» включён: создавайте комнату или входите по коду.');
}).catch(() => { }).finally(() => { RELAY_CHECKED = true; });

// На бесплатном Render сервер просыпается до минуты: пока не выяснили, есть ли сервер, комнату не создаём (иначе игра уйдёт в PeerJS и двое не соединятся)
function whenRelayChecked(fn) {
    if (RELAY_CHECKED) { fn(); return; }
    lobbyStatus('Сервер просыпается, подождите немного...');
    setTimeout(() => whenRelayChecked(fn), 1000);
}

function relayConn(code, role, ticket, resume) {
    const h = {};
    let queue = Promise.resolve();
    const sid = (resume && resume.sid) || Math.random().toString(36).slice(2, 12);      // при возврате в партию берём прежний sid
    let mid = 0;
    const es = new EventSource(API + `/events?room=${code}&role=${role}&sid=${sid}` + (ticket ? `&ticket=${ticket}` : '') + (resume ? `&last=${resume.last | 0}` : ''));
    const conn = {
        open: false,
        info: { code, role, sid },
        on(ev, fn) { h[ev] = fn; },
        send(m) {
            const my = ++mid;
            queue = queue.then(async () => {      // до 4 попыток; сервер отбрасывает дубликаты по номеру
                for (let i = 0; i < 4; i++) {
                    try { const r = await fetch(API + `/send?room=${code}&role=${role}&sid=${sid}&mid=${my}`, { method: 'POST', body: JSON.stringify(m) }); if (r.ok) return; } catch (e) { /* повторим */ }
                    await new Promise(ok => setTimeout(ok, 700 * (i + 1)));
                }
            });
        },
        close() { es.close(); }
    };
    es.onmessage = e => {
        const m = JSON.parse(e.data);
        if (m.t === '__open') { if (!conn.open) { conn.open = true; if (h.open) h.open(); } }
        else if (m.t === '__close') { conn.open = false; if (h.close) h.close(); }
        else if (m.t === '__badpass') { lobbyStatus('Неверный пароль или комната уже занята.'); es.close(); }
        else if (m.t === '__nohost') { lobbyStatus('Комната закрыта или не найдена.'); es.close(); }
        else if (m.t === '__taken') { lobbyStatus('Комната уже занята.'); es.close(); }
        else if (h.data) h.data(m);
    };
    es.onerror = () => { if (es.readyState === 2) { conn.open = false; if (h.close) h.close(); } };
    return conn;
}

function attachConn(c) {
    NET.conn = c;
    c.on('open', () => {
        if (NET.resumed && G && !G.over) { NET.resumed = false; sendAuth(); return; }      // вернулись в идущую партию: окно подготовки не открываем
        NET.on = true;
        NET.me = NET.host ? (NET.hostColor || 'w') : other(NET.hostColor || 'w');      // цвет хозяина комнаты: выбранный им (гость узнаёт его из сообщения tc)
        NET.oppLeft = false;
        $('#lobby').classList.add('hidden');
        openSetup();
        tcOnOpen();
        sendAuth();
    });
    c.on('data', netRecv);
    c.on('close', () => {
        if (!NET.on) return;
        opponentGone('Соперник отключился. Вам засчитана победа.');
    });
}

// Соперник ушёл или пропал: оставшемуся игроку засчитывается победа, после подтверждения его возвращает на главный экран
function opponentGone(text) {
    NET.lost = true;
    NET.oppLeft = true;
    if (!$('#setup').classList.contains('hidden')) { markOppLeft(); return; }
    if (G && !G.over && !REPLAY.on) {
        G.over = { winner: NET.me, title: 'Победа', text };
        render();
        showGameOver();      // отправляет итог на сервер для рейтинга
        setTimeout(() => { uiAlert(text); leaveToMenu(); }, 300);
        return;
    }
    if (G && G.over && !G.leftLogged) { G.leftLogged = true; addLog('n', '🚪 Соперник вышел из партии'); }
    if (G) render();
}
function leaveToMenu() {
    clearResume();
    try { if (NET.conn && NET.conn.close) NET.conn.close(); } catch (e) { /* всё равно перезагрузим */ }
    setTimeout(() => location.reload(), 600);
}

// Аватар и оформление карточки соперника берём из его профиля (если в Supabase ещё нет колонки cosmetics, берём только аватар)
async function loadOppLook(id) {
    try {
        let r = await SB.from('profiles').select('avatar,cosmetics').eq('id', id).maybeSingle();
        if (r.error) r = await SB.from('profiles').select('avatar').eq('id', id).maybeSingle();
        if (r && r.data && NET.oppId === id) { NET.oppAvatar = r.data.avatar; NET.oppCos = r.data.cosmetics || null; if (G) render(); }
    } catch (e) { /* без оформления соперника */ }
}

function netRecv(m) {
    switch (m.t) {
        case 'leave':
            opponentGone('Соперник покинул партию. Вам засчитана победа.');
            break;
        case 'peer':
            NET.peerKnown = true; NET.oppNick = String(m.nick || '').slice(0, 16); NET.oppRating = m.rating | 0; NET.oppId = /^[0-9a-f-]{36}$/i.test(m.id || '') ? m.id : null; if (isBlocked(NET.oppId)) NET.muted = true;
            NET.oppAvatar = null; NET.oppCos = null;
            if (NET.oppId && SB) loadOppLook(NET.oppId);
            updatePeerLabel(); if (G) render();
            break;
        case 'again':      // соперник нажал (или отменил) «Сыграть ещё»
            NET.againOpp = !!m.on;
            if (NET.againOpp && NET.againMe && G && G.over) { rematchGo(); break; }
            if (G) render();
            break;
        case 'ready':
            // соперник всё ещё жмёт «Готов», хотя у нас партия уже началась: наше «start» потерялось, шлём ещё раз
            if (NET.host && NET.lastStart && m.ready && G && !G.over && ((G.done ? G.done.w + G.done.b : 0) === 0)) { netSend({ t: 'start', ...NET.lastStart }); break; }
            NET.oppReady = !!m.ready;
            NET.oppHero = m.ready ? m.hero : null;
            buildSetup();
            maybeStart();
            break;
        case 'start':
            if (!NET.host) { if (NET.lastSeed === m.seed && G && !G.over) break; NET.lastSeed = m.seed; if (m.tc !== undefined) NET.tc = m.tc; if (m.inc !== undefined) NET.inc = m.inc | 0; if (m.mode !== undefined) NET.mode = MODES[m.mode] ? m.mode : null; if (m.rated !== undefined) NET.rated = !!m.rated; selectedHeroes = { ...m.heroes }; _seed = m.seed; CUSTOM = normCfg(m.custom); NET.ready = false; NET.oppReady = false; startGame(); playVsIntro(); }
            break;
        case 'orb':
            showOrbNote(!!m.gained);
            loadUnlocks();
            break;
        case 'chat':
            if (!NET.muted && typeof m.text === 'string') { chatMsgs.push({ me: false, text: m.text.slice(0, 300) }); renderChat(); if (!$('#app').classList.contains('sheet-open')) setChatUnread(true); }
            break;
        case 'in':
            if (G && !G.over && G.turn !== NET.me) {
                if (typeof m.ck === 'number' && CLOCK && CLOCK.on && CLOCK.left) (m.ckp === 'o' ? CLOCK.open : CLOCK.left)[other(NET.me)] = Math.max(0, m.ck);      // часы соперника: его точное значение
                applyInput(m.m);
            }
            break;
        case 'resign': resignSide(other(NET.me)); break;
        case 'draw':
            if (uiConfirm('Соперник предлагает ничью. Согласны?')) { netSend({ t: 'drawOk' }); drawGame(); }
            else netSend({ t: 'drawNo' });
            break;
        case 'drawOk': drawGame(); break;
        case 'drawNo': uiAlert('Соперник отказался от ничьей.'); break;
        case 'abort': openSetup(); break;
    }
}

$('#chatSend').addEventListener('click', sendChat);
$('#chatInput').addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });
$('#chatMute').addEventListener('click', () => { NET.muted = !NET.muted; renderChat(); });
$('#themeRow').addEventListener('click', e => {
    const b = e.target.closest('[data-theme]');
    if (b) applyTheme(b.dataset.theme);
});
$('#themeRow2').addEventListener('click', e => {
    const b = e.target.closest('[data-theme]');
    if (b) applyTheme(b.dataset.theme);
});
$('#btnTheme').addEventListener('click', () => applyTheme(THEMES[(THEMES.findIndex(t => t.id === themeId) + 1) % THEMES.length].id));
// (кнопки лобби подключены ниже, после настроек времени)


/* =====================================================================
   ЯЗЫК: русский / английский. Игра пишет всё по-русски, а при выборе English
   весь видимый текст переводится по словарю ниже (в тексте экрана, подсказках и окнах).
   ===================================================================== */
const EN = {
    "До 10-го вашего хода радиус на 1 меньше.": "Until your 10th move the range is 1 smaller.",
    "🎴 Коллекция": "🎴 Collection",
    "🎴 Коллекция героев": "🎴 Hero collection",
    "⟵ Назад": "⟵ Back",
    "Особая сила:": "Special power:",
    "Воскрешение": "Resurrection",
    "Возвращает вашу фигуру из сброса на свободную клетку первой горизонтали (пешку на любую из первых четырёх).": "Returns your piece from the graveyard to a free square on your first rank (a pawn to any of the first four ranks).",
    "Око за око": "Eye for an Eye",
    "На ": "For ",
    " хода фигура получает шипы: срубивший её погибает.": " turns a piece gets thorns: whoever captures it dies.",
    "Спасение": "Rescue",
    "Переносит вашу фигуру с вражеской половины на свободную клетку первой горизонтали (пешку на 2–4).": "Moves your piece from the enemy half to a free square on your first rank (a pawn to ranks 2–4).",
    "Огненный шар": "Fireball",
    "Метка в радиусе 5 от короля. В начале вашего хода взрыв, затем клетка горит 3 хода: вставшие на неё и прошедшие сквозь фигуры сгорают (конь перепрыгивает). Уничтожает плитки.": "A mark within 5 squares of your king. It explodes at the start of your turn, then the square burns for 3 turns: pieces that stop on it or pass through it burn up (knights jump over). Destroys tiles.",
    "Заморозка": "Freeze",
    "Любая фигура (кроме короля) на ": "Any piece (except a king) for ",
    " хода не ходит, её нельзя срубить, и магия на неё не действует. Исключение: огненный шар.": " turns cannot move or be captured, and magic does not affect it. Exception: Fireball.",
    "Зеркало": "Mirror",
    "Повторяет последнюю способность врага.": "Repeats the enemy's last ability.",
    "Иллюзия": "Illusion",
    "Создаёт двойника фигуры. Они ходят только вместе, двойник никого не рубит. Рассеивается: при шахе оригиналом или двойником, если король встал под шах двойника, при угрозе вражеской пешки оригиналу или двойнику, а также если вражеская фигура пройдёт сквозь двойника или встанет на его клетку (визуально он мешает как настоящая фигура).": "Creates a double of a piece. They move only together; the double captures nothing. It fades when the original or the double gives check, when a king steps into the double's check, when an enemy pawn threatens the original or the double, or when an enemy piece passes through it or lands on its square (visually it blocks like a real piece).",
    "Гипноз": "Hypnosis",
    "Вражеская фигура в радиусе 3×3 от вашей фигуры ходит за вас ": "An enemy piece within 3×3 of one of your pieces moves for you for ",
    " ваших хода или пока не срубит фигуру. Короля нельзя.": " of your turns, or until it captures a piece. Kings are immune.",
    "Замешательство": "Confusion",
    "Вражеская фигура (не король) делает два хода подряд по вашему выбору, без рубки.": "An enemy piece (not a king) makes two moves in a row of your choice, without capturing.",
    "Зомби": "Zombies",
    "Кладбище": "Graveyard",
    "Поднимает из мёртвых фигуру из вашего или вражеского сброса в виде зомби и только на первой горизонтали (пешки можно на первых четырёх). Зомби фигуры обязаны рубить, если есть такая возможность.": "Raises a piece from your own or the enemy graveyard as a zombie, only on the first rank (pawns on any of the first four ranks). Zombie pieces must capture if they can.",
    "Поднимает фигуру из любого сброса зомби на свободную клетку первой горизонтали (пешку на любую из первых четырёх).": "Raises a piece from any graveyard as a zombie on a free square of your first rank (a pawn on any of the first four ranks).",
    "Франкенштейн": "Frankenstein",
    "Фигура рубит свою фигуру и получает её ходы.": "A piece captures its own piece and gains its moves.",
    "Апокалипсис": "Apocalypse",
    "Дополнительный ход любым зомби (даже вражеским: он рубит своих), без обязательной рубки. Потом обычный ход.": "An extra move with any zombie (even an enemy one: it captures its own side), with no forced capture. Then a normal move.",
    "Прозрачность": "Transparency",
    "Фигура становится прозрачной для ваших фигур: они проходят сквозь неё, но не встают.": "A piece becomes transparent to your pieces: they pass through it but cannot stop on it.",
    "Соулмейты": "Soulmates",
    "Связывает две фигуры: когда одна погибает, все связанные фигуры в радиусе 3×3 от неё гибнут тоже.": "Links two pieces: when one dies, all linked pieces within 3×3 of it die too.",
    "Скример": "Screamer",
    "Дальность хода вражеской фигуры (не короля) становится 1: ладья по прямым, слон по диагонали, ферзь в любую сторону, конь как слон. Пешка идёт только на 1 вперёд и не рубит. Страх спадает после хода, у пешки и через ": "An enemy piece's (not a king's) move range becomes 1: rook straight, bishop diagonally, queen any direction, knight like a bishop. A pawn moves only 1 forward and cannot capture. Fear ends after the piece moves; for a pawn also after ",
    " хода.": " turns.",
    "Сёмен-ути": "Shomen-uchi",
    "Недоступен до первой смерти. Отмечает вертикаль: в начале вашего хода все фигуры на ней погибают.": "Unavailable until the first death. Marks a file: at the start of your turn all pieces on it die.",
    "Фукаши": "Fukashi",
    "Фигура невидима для врага, но блокирует ходы: пройти сквозь неё значит срубить её. Раскрывается, если срубила, дала шах или ей грозит пешка (по диагонали). Если пешка идёт прямо на неё или фигура, которую она связывает, пытается сойти с линии, невидимка раскрывается, а ход не тратится.": "A piece is invisible to the enemy but blocks moves: passing through it means capturing it. It is revealed if it captures, gives check, or is threatened by a pawn (diagonally). If a pawn moves straight into it, or a piece it pins tries to leave the line, it is revealed and the turn is not spent.",
    "Фен-Янь": "Fen-Yan",
    "Все клетки одного цвета острые на ваш ход и ход врага: вставшая на острую клетку фигура погибает. Клетки, на которых в момент применения стоят фигуры, острыми не становятся.": "All squares of one colour become sharp for your turn and the enemy's turn: a piece that stops on a sharp square dies. Squares occupied by pieces when it is cast do not become sharp.",
    "Конвейер": "Conveyor",
    "Плитка толкает фигуру на себе (и колонну перед ней) на клетку вперёд в конце каждого хода.": "A tile that pushes the piece on it (and the column in front of it) one square forward at the end of every turn.",
    "Порталы": "Portals",
    "Две связанные плитки: ход через портал продолжается из второго, вставшая фигура переносится на второй. Одновременно две пары.": "Two linked tiles: a move through one portal continues from the other; a piece that stops on one is carried to the other. Two pairs at a time.",
    "Перемещение": "Relocation",
    "Переносит любую плитку или портал на свободную клетку.": "Moves any tile or portal to a free square.",
    "Капкан": "Trap",
    "Невидимый капкан: вставшая на него фигура (не король) пропускает следующий ход.": "An invisible trap: a piece (not a king) that steps on it skips its next turn.",
    "Стрела": "Arrow",
    "Лук": "Bow",
    "Метка в радиусе 5 от короля: в начале вашего хода стрела убивает фигуру на ней.": "A mark within 5 squares of your king: at the start of your turn the arrow kills the piece on it.",
    "Ангел-хранитель": "Guardian Angel",
    " ходов союзная фигура самоотверженна: если рядом (3×3) другую союзную фигуру убивают (рубкой, огненным шаром, стрелой, взрывом и т. п.), она меняется с ней местами и гибнет вместо неё.": " turns an allied piece is selfless: if another allied piece next to it (3×3) is killed (by capture, fireball, arrow, explosion, etc.), it swaps places with it and dies instead.",
    "Очищение": "Purification",
    "Снимает с любой фигуры все эффекты (баффы и дебаффы) и на ": "Removes all effects (buffs and debuffs) from any piece and for ",
    " хода даёт защиту от магии.": " turns grants protection from magic.",
    "Ход — это ложь": "The Move Is a Lie",
    "Выберите клетку, куда встанет невидимая фигура, и клетку её иллюзии (оба хода обычные ходы фигуры). Невидимость и иллюзия раскрываются и рассеиваются по обычным правилам, ошибки игрока на его совести. После хода врага правда раскрывается.": "Choose the square for the invisible piece and the square for its illusion (both are normal moves of the piece). Invisibility and the illusion are revealed and fade by the usual rules; the player's mistakes are on them. After the enemy's move the truth is revealed.",
    "Вирус": "Virus",
    "Заражённая плитка: вставшая на неё фигура (не король) становится зомби.": "An infected tile: a piece (not a king) that steps on it becomes a zombie.",
    "Лоза": "Vine",
    "Лоза блокирует путь дальше себя. Исчезает, когда на неё встаёт фигура, или через ": "The vine blocks the path beyond it. It disappears when a piece steps on it, or after ",
    " ваших хода.": " of your turns.",
    " ваших ходов.": " of your turns.",
    "Ритуал": "Ritual",
    "Призрачная плитка: стоящая на ней фигура (своя или вражеская) прозрачна для ваших фигур. Сквозь вражескую фигуру на ней можно пройти и можно её срубить.": "A ghostly tile: a piece standing on it (yours or an enemy's) is transparent to your pieces. You can pass through an enemy piece on it, and also capture it.",
    "Бумпуку": "Bumpuku",
    "Бомба на союзной фигуре (не короле) взрывается на вашем ": "A bomb on an allied piece (not a king) explodes on your ",
    "-м ходе после применения и убивает всех в 3×3. Срубленная фигура не взрывается.": "th turn after use and kills everything in 3×3. A captured piece does not explode.",
    "Короткое замыкание": "Short circuit",
    "Плитки плюс и минус. Все плюсы связаны со всеми минусами: если фигуры стоят и на плюсе, и на минусе, их убивает разряд.": "Plus and minus tiles. Every plus is linked to every minus: if pieces stand on both a plus and a minus, a discharge kills them.",
    "Ход сурка": "Groundhog Move",
    "Ловушка (королю не страшна) стоит, пока не сработает один раз: фигура на ней возвращается туда, откуда пришла. На пустой клетке скрыта и ход не тратит, на фигуре видна, тратит ход и срабатывает на новую фигуру.": "A trap (kings are immune) stays until it triggers once: the piece on it goes back to where it came from. On an empty square it is hidden and costs no turn; on a piece it is visible, costs a turn, and triggers on a new piece.",
    "Два хода подряд, но первым ходом нельзя ни шаховать, ни рубить.": "Two moves in a row, but the first move can neither give check nor capture.",
    "Мисклик!": "Misclick!",
    "Отменяет ход противника и ваш предыдущий ход.": "Cancels the opponent's move and your previous move.",
    "Суперпозиция": "Superposition",
    "Одноразово: фигура (не король) не мешает, если на её клетку встала или прошла сквозь неё другая фигура, и возвращается на клетку прошлого хода. Если вернуться нельзя, ничего не происходит. Если на клетку возврата встала ходившая фигура, её рубят.": "One-time: a piece (not a king) does not block when another piece stops on or passes through its square, and returns to the square of its last move. If it cannot return, nothing happens. If the moving piece lands on the return square, it is captured.",
    "Приманка": "Lure",
    "Приманка на вашей фигуре или просто на клетке без фигуры (видна всем): вражеская фигура (не король) обязана срубить её или встать на её клетку.": "A lure on your piece or simply on an empty square (visible to all): an enemy piece (not a king) must capture it or step on its square.",
    "Братство": "Brotherhood",
    "Две пешки рядом на одной горизонтали нельзя срубить. Три и более подряд: эффекта нет.": "Two pawns side by side on one rank cannot be captured. Three or more in a row: no effect.",
    "Магический барьер": "Magic Barrier",
    "Ваши фигуры в радиусе 3×3 от короля неуязвимы для магии, их можно только срубить.": "Your pieces within 3×3 of your king are immune to magic; they can only be captured.",
    "Двоится в глазах": "Double Vision",
    "Король, ушедший из-под шаха сам, оставляет иллюзию на другой клетке, куда мог уйти. Она появляется одновременно с ним и дальше ходит с королём как обычная.": "A king that escapes check by itself leaves an illusion on another square it could have gone to. It appears at the same time and then moves with the king like a normal illusion.",
    "Жатва": "Harvest",
    "Можно рубить свои пешки: это даёт дополнительный ход (при шахе доп. хода нет, зато перезарядка способностей −1).": "You may capture your own pawns: this gives an extra move (if it gives check there is no extra move, but all cooldowns are reduced by 1).",
    "Паранормальщина": "Paranormal Activity",
    "Король прозрачен для ваших фигур. Рядом с вашей фигурой он может «вселиться» в цепочку ваших фигур (каждая в 3×3 от предыдущей) и появиться на свободной клетке в 3×3 от любой из них.": "The king is transparent to your pieces. Next to one of your pieces it can “possess” a chain of your pieces (each within 3×3 of the previous) and appear on a free square within 3×3 of any of them.",
    "Мастер на все руки": "Jack of All Trades",
    "За ход можно применить несколько способностей, но после первой фигурой ходить нельзя. Потом «Завершить ход».": "You may use several abilities per turn, but after the first you cannot move a piece. Then press “End turn”.",
    "Кагэватари": "Kagewatari",
    "Король телепортируется на любое безопасное свободное поле, даже из-под шаха. Второй клик по королю или кнопка. Тратит ход.": "The king teleports to any safe free square, even out of check. Click the king a second time or use the button. Costs a turn.",
    "Замедление времени": "Time Slow",
    "Второй клик по королю или кнопка, затем способность врага: её перезарядка +2 сейчас и +1 на всю партию, у остальных перезаряжающихся +1 сейчас. ": "Click the king a second time or use the button, then pick an enemy ability: its cooldown +2 now and +1 for the whole game; other recharging abilities +1 now. ",
    "Тратит ход.": "Costs a turn.",
    "Ход не тратится.": "Costs no turn.",
    " Перезарядка ": " Cooldown ",
    "Меткий глаз": "Sharp Eye",
    "Второй клик по королю или кнопка: метка стрелы в радиусе 3 шагов вокруг короля (шаг: на клетку вверх, вниз или вбок). Ход не тратится.": "Click the king a second time or use the button: an arrow mark within 3 steps of the king (a step is one square up, down or sideways). Costs no turn.",
    "Выберите клетку в пределах 3 шагов от короля. Ход не тратится.": "Choose a square within 3 steps of your king. Costs no turn.",
    "Паладин": "Paladin",
    "Защита и святость": "Protection & Holiness",
    "Маг": "Mage",
    "Классика": "Classic",
    "Экстрасенс": "Psychic",
    "Обман и контроль": "Deception & Control",
    "Некромант": "Necromancer",
    "Смерть и сшивка": "Death & Stitching",
    "Охотник": "Hunter",
    "Ловушки и добыча": "Traps & Prey",
    "Призрак": "Phantom",
    "Проклятия и скорость": "Curses & Speed",
    "Самурай": "Samurai",
    "Всё ради победы": "All for Victory",
    "Архитектор": "Architect",
    "Перестройка по своим правилам": "Rebuilding by Own Rules",
    "Повелитель времени": "Time Lord",
    "Похититель темпа": "Tempo Thief",
    "Белые": "White",
    "Чёрные": "Black",
    "ход": "turn",
    "хода": "turns",
    "ходов": "turns",
    " Перезарядка: ": " Cooldown: ",
    "⏳ Ход сурка: невидимая фигура вернулась назад": "⏳ Groundhog Move: an invisible piece went back",
    "⏳ Ход сурка: ": "⏳ Groundhog Move: ",
    " возвращается с ": " returns from ",
    " на ": " on ",
    "ей угрожает пешка": "a pawn threatens it",
    "король встал под её угрозу": "a king stepped under its threat",
    "её можно взять на проходе": "it can be captured en passant",
    "она встала перед вражеской пешкой": "it stands in front of an enemy pawn",
    "шах": "check",
    " стала видимой (": " became visible (",
    "🎭 Иллюзия на ": "🎭 Illusion on ",
    " рассеялась (": " faded (",
    "оригинал исчез": "the original is gone",
    "ей что-то угрожало": "something threatened it",
    "Партия началась: Белые — ": "The game has started: White — ",
    ", Чёрные — ": ", Black — ",
    "🥷 Невидимая фигура сделала ход": "🥷 An invisible piece made a move",
    "конвейер": "conveyor",
    "плитку короткого замыкания": "short-circuit tile",
    "заражённую плитку": "infected tile",
    "лозу": "vine",
    "призрачную плитку": "ghost tile",
    "🔥 Огонь уничтожает ": "🔥 Fire destroys the ",
    "удар Сёмен-ути": "Shomen-uchi strike",
    "⚔️ Сёмен-ути по вертикали ": "⚔️ Shomen-uchi on file ",
    "взрыв": "explosion",
    "💣 Бумпуку: взрыв на ": "💣 Bumpuku: explosion on ",
    "🏹 Стрела": "🏹 Arrow",
    "💥 Взрыв": "💥 Explosion",
    ": там никого нет": ": nobody is there",
    ": цель неуязвима для магии": ": the target is immune to magic",
    "стрела": "arrow",
    "огонь": "fire",
    " уничтожает ": " destroys ",
    "Мат!": "Checkmate!",
    " побеждают.": " win.",
    "Пат": "Stalemate",
    "У игрока нет возможных действий. Ничья.": "The player has no possible actions. Draw.",
    "Ничья": "Draw",
    "На доске остались только короли.": "Only kings are left on the board.",
    " сгорает на ": " burns on ",
    "🪤 Невидимая фигура попадает в капкан": "🪤 An invisible piece falls into a trap",
    " попадает в капкан на ": " falls into a trap on ",
    "☣️ Невидимая фигура заражена и становится зомби": "☣️ An invisible piece is infected and becomes a zombie",
    " заражена и становится зомби": " is infected and becomes a zombie",
    "⚡ Короткое замыкание: ": "⚡ Short circuit: ",
    " поражена разрядом": " was struck by the discharge",
    "острая клетка": "sharp square",
    " гибнет на острой клетке ": " dies on a sharp square ",
    "🗡 Острые клетки исчезли": "🗡 The sharp squares are gone",
    "😱 Пешка на ": "😱 The pawn on ",
    " больше не боится": " is no longer afraid",
    "🛡 Щит ": "🛡 Shield ",
    " рассеялся": " faded",
    " вырывается из-под гипноза": " breaks free of hypnosis",
    " и ": " and ",
    "👀 Двоится в глазах: король оставил свою иллюзию": "👀 Double Vision: the king left its illusion",
    " рассеялась (своя фигура)": " faded (own piece)",
    "оригинал изменился": "the original changed",
    " (на проходе)": " (en passant)",
    " 🌵 шипы уничтожили ": " 🌵 the thorns destroyed ",
    " срублена вернувшейся фигурой": " was captured by the returning piece",
    " погиб на острой клетке": " died on a sharp square",
    " сгорел в огне": " burned in the fire",
    " срубила фигуру и вырывается из-под гипноза": " captured a piece and breaks free of hypnosis",
    "👼 Ангел-хранитель: ": "👼 Guardian Angel: ",
    " с ": " from ",
    " меняется местами с ": " swaps places with ",
    " и гибнет вместо неё": " and dies in its place",
    "⚛ Суперпозиция: ": "⚛ Superposition: ",
    " возвращается на ": " returns to ",
    "она срубила фигуру": "it captured a piece",
    "☠️ Апокалипсис: обязательная рубка зомби отменена до конца хода": "☠️ Apocalypse: forced zombie captures are cancelled until the end of the turn",
    "🕰️ ZA WARUDO: второй ход": "🕰️ ZA WARUDO: second move",
    "🌾 Жатва с шахом: перезарядка способностей −1, доп. хода нет": "🌾 Harvest with check: cooldowns −1, no extra move",
    "🌾 Жатва: дополнительный ход": "🌾 Harvest: extra move",
    "🤥 Ход — это ложь: ": "🤥 The Move Is a Lie: ",
    " на самом деле на ": " is really on ",
    " (показывали ": " (shown on ",
    " самоотверженна (": " is selfless (",
    " очищена и защищена от магии (": " is purified and protected from magic (",
    ": заражённая плитка на ": ": infected tile on ",
    ": лоза на ": ": vine on ",
    ": призрачная плитка на ": ": ghost tile on ",
    ": бомба повешена на невидимую фигуру": ": a bomb was attached to an invisible piece",
    ": бомба на ": ": bomb on ",
    " (взрыв на ": " (explodes on your ",
    "-м вашем ходу)": "th turn)",
    " в суперпозиции": " is in superposition",
    " нацелен на ": " aimed at ",
    " (взрыв в начале вашего следующего хода)": " (explodes at the start of your next turn)",
    " нацелена на ": " aimed at ",
    " (прилетит в начале вашего следующего хода)": " (strikes at the start of your next turn)",
    ": капкан установлен (место скрыто)": ": trap set (location hidden)",
    " цепляется на ": " attaches to ",
    " лежит на ": " lies on ",
    " нацелен на вертикаль ": " aimed at file ",
    " (удар в начале вашего следующего хода)": " (strikes at the start of your next turn)",
    " стала прозрачной для своих": " became transparent to allies",
    "это была иллюзия": "it was an illusion",
    " по ": " at ",
    ": цель оказалась иллюзией и рассеялась": ": the target was an illusion and faded",
    " напугана (дальность хода 1": " is scared (move range 1",
    ": одна из фигур скрылась из виду": ": one of the pieces vanished from sight",
    " заморожен на ": " frozen for ",
    " подчиняется на ": " is controlled for ",
    "🎭 Иллюзия: ": "🎭 Illusion: ",
    "🧪 Франкенштейн: ": "🧪 Frankenstein: ",
    " поглощает ": " absorbs ",
    " и становится ": " and becomes ",
    "🪂 Спасение: ": "🪂 Rescue: ",
    "💫 Замешательство: ": "💫 Confusion: ",
    "вверх": "up",
    "вниз": "down",
    "влево": "left",
    "вправо": "right",
    ": толкает ": ": pushes ",
    ": плитка ": ": tile ",
    ": связь душ между ": ": soul link between ",
    "🔗 Связь душ: ": "🔗 Soul link: ",
    " гибнет вслед за ": " dies after ",
    " клетки острые (ваш ход и ход врага). Теперь сделайте ход": " squares are sharp (your turn and the enemy's turn). Now make a move",
    "🌀 Кагэватари: король ": "🌀 Kagewatari: king ",
    "🎯 Меткий глаз: стрела нацелена на ": "🎯 Sharp Eye: arrow aimed at ",
    " (ход не потрачен)": " (no turn spent)",
    " ZA WARUDO! Время остановлено: два хода подряд, первым нельзя ни шаховать, ни рубить": " ZA WARUDO! Time is stopped: two moves in a row, the first can neither give check nor capture",
    " Мисклик! Время отмотано: отменены ход противника и ваш предыдущий ход": " Misclick! Time is rewound: the opponent's move and your previous move are cancelled",
    ": временная ловушка на ": ": groundhog trap on ",
    ": временная ловушка установлена (место скрыто)": ": groundhog trap set (location hidden)",
    " +1 (и +1 навсегда)": " +1 (and +1 permanently)",
    " Замедление времени: перезарядка врага ": " Time Slow: enemy cooldown ",
    ": плюс ": ": plus ",
    ", минус ": ", minus ",
    "Рокировка (ОК) или обычный ход короля без ладьи (Отмена)?": "Castle (OK) or a normal king move without the rook (Cancel)?",
    "Сдача": "Resignation",
    "Ничья по согласию.": "Draw by agreement.",
    "</span> Особая сила: <b>": "</span> Special power: <b>",
    "готово": "ready",
    "перезарядка: ": "cooldown: ",
    "доп. ход": "extra move",
    "приманка": "lure",
    "зомби рубит": "zombie must capture",
    "до первой смерти": "until the first death",
    "нет целей": "no targets",
    "скрыто": "hidden",
    "бесплатно": "free",
    "Сброс:": "Graveyard:",
    "пусто": "empty",
    "Ход: ": "Turn: ",
    " · ZA WARUDO, ход ": " · ZA WARUDO, move ",
    " · доп. ход": " · extra move",
    " · ШАХ!": " · CHECK!",
    " · шах после взрыва!": " · check after the explosion!",
    "Выберите фигуру или способность героя.": "Select a piece or a hero ability.",
    "🎭 Оригинал и двойник ходят вместе: теперь сходите второй фигурой пары (кликните на неё).": "🎭 The original and the double move together: now move the second piece of the pair (click it).",
    "Выберите свободную клетку на своей первой горизонтали (пешка: на любой из первых четырёх).": "Choose a free square on your first rank (pawn: any of the first four ranks).",
    "Выберите фигуру в своём сбросе.": "Choose a piece in your graveyard.",
    "Выберите клетку на своей первой горизонтали: там встанет зомби.": "Choose a square on your first rank: the zombie will stand there.",
    "Выберите фигуру в любом сбросе: своём или чужом.": "Choose a piece in any graveyard: yours or the enemy's.",
    "Выберите свою фигуру, на которую повесить щит.": "Choose your piece to put the shield on.",
    "Выберите свою фигуру на вражеской половине.": "Choose your piece on the enemy half.",
    "Выберите свободную клетку на своей первой горизонтали (пешка: на 2–4 горизонталь).": "Choose a free square on your first rank (pawn: ranks 2–4).",
    "Выберите клетку. Она взорвётся в начале вашего следующего хода и останется гореть.": "Choose a square. It will explode at the start of your next turn and keep burning.",
    "Выберите фигуру для заморозки (можно и свою, кроме короля).": "Choose a piece to freeze (your own too, except the king).",
    "Выберите вражескую фигуру в радиусе 3×3 от любой вашей.": "Choose an enemy piece within 3×3 of any of yours.",
    "Выберите фигуру, которая сходит и создаст двойника.": "Choose the piece that will move and create a double.",
    "Куда пойдёт фигура?": "Where will the piece go?",
    "На какую клетку встанет двойник?": "Which square will the double stand on?",
    "Выберите вражескую фигуру (не короля).": "Choose an enemy piece (not the king).",
    "Первый ход этой фигуры (без рубки). Он настоящий: фигура встанет туда.": "This piece's first move (no capture). It is real: the piece will stand there.",
    "Второй ход этой фигуры с того места, где она стоит (без рубки).": "This piece's second move from where it stands now (no capture).",
    "Первый ход этой фигуры (без рубки).": "This piece's first move (no capture).",
    "Второй ход этой фигуры (без рубки).": "This piece's second move (no capture).",
    "Выберите свою фигуру, которая поглотит другую.": "Choose your piece that will absorb another.",
    "Выберите свою фигуру, которую она поглотит.": "Choose your piece to be absorbed.",
    "Выберите своего зомби для дополнительного хода.": "Choose your zombie for the extra move.",
    "Куда пойдёт зомби? Рубить не обязательно.": "Where will the zombie go? Capturing is optional.",
    "Выберите свободную клетку для конвейера.": "Choose a free square for the conveyor.",
    "В какую сторону он толкает? Выберите соседнюю клетку в этом направлении.": "Which way does it push? Choose the adjacent square in that direction.",
    "Выберите клетку первого портала.": "Choose the square of the first portal.",
    "Выберите клетку второго портала.": "Choose the square of the second portal.",
    "Выберите особую клетку (огонь, метка, конвейер, портал, приманка).": "Choose a special square (fire, mark, conveyor, portal, lure).",
    "Куда перенести её? Нужна клетка без особых свойств.": "Where to move it? The square must have no special properties.",
    "Выберите свободную клетку для невидимого капкана.": "Choose a free square for the invisible trap.",
    "Выберите клетку в радиусе от короля. Стрела прилетит в начале вашего следующего хода.": "Choose a square within range of your king. The arrow strikes at the start of your next turn.",
    "Выберите свободную клетку или свою фигуру для приманки.": "Choose a free square or your own piece for the lure.",
    "Выберите клетку: ": "Choose a square: ",
    " вперёд и ": " forward and ",
    " в сторону от короля. Ход не тратится.": " sideways from the king. Costs no turn.",
    "Выберите свободное безопасное поле для короля. Это тратит ход.": "Choose a free safe square for the king. This costs a turn.",
    "Выберите любую клетку нужной вертикали. В начале вашего следующего хода все фигуры на ней погибнут (кроме королей).": "Choose any square on the file you want. At the start of your next turn all pieces on it die (except kings).",
    "Выберите свою фигуру (не короля), сквозь которую смогут проходить ваши фигуры.": "Choose your piece (not the king) that your pieces will be able to pass through.",
    "Выберите первую фигуру для связи душ.": "Choose the first piece for the soul link.",
    "Выберите вторую фигуру.": "Choose the second piece.",
    "Выберите вражескую фигуру, которую нужно напугать.": "Choose the enemy piece to scare.",
    "Выберите союзную фигуру (не короля): она станет самоотверженной.": "Choose an allied piece (not the king): it will become selfless.",
    "Выберите любую фигуру: с неё снимутся все эффекты, и она получит защиту от магии.": "Choose any piece: all effects are removed from it and it gains protection from magic.",
    "Выберите свободную клетку для заражённой плитки.": "Choose a free square for the infected tile.",
    "Выберите свободную клетку для лозы.": "Choose a free square for the vine.",
    "Выберите свободную клетку для призрачной плитки.": "Choose a free square for the ghost tile.",
    "Выберите союзную фигуру (не короля), на которую повесить бомбу.": "Choose an allied piece (not the king) to attach the bomb to.",
    "Выберите свободную клетку для плитки ПЛЮС.": "Choose a free square for the PLUS tile.",
    "Выберите свободную клетку для плитки МИНУС.": "Choose a free square for the MINUS tile.",
    "Выберите клетку для временной ловушки. Пустая: скрыто и бесплатно. С фигурой: видно, тратит ход.": "Choose a square for the groundhog trap. Empty: hidden and free. With a piece: visible, costs a turn.",
    "Выберите фигуру, которая сделает ложный ход.": "Choose the piece that will make the false move.",
    "Выберите клетку НЕВИДИМОЙ фигуры (настоящий ход).": "Choose the square of the INVISIBLE piece (the real move).",
    "Выберите клетку ИЛЛЮЗИИ (фейковый ход).": "Choose the square of the ILLUSION (the fake move).",
    "Выберите любую фигуру (кроме короля): она получит суперпозицию.": "Choose any piece (except the king): it gains superposition.",
    "Выберите способность врага в его панели: её перезарядка +2 сейчас и +1 до конца партии, у остальных (если они перезаряжаются) +1.": "Choose an enemy ability in its panel: its cooldown +2 now and +1 for the rest of the game; the others (if recharging) +1.",
    "Выберите свою фигуру, которая станет невидимой.": "Choose your piece that will become invisible.",
    "Выберите любую клетку нужного цвета: все клетки этого цвета станут острыми. Потом сделайте ход.": "Choose any square of the colour you want: all squares of that colour become sharp. Then make a move.",
    "Король ушёл из-под шаха: выберите клетку, где останется его иллюзия.": "The king escaped check: choose the square where its illusion will stay.",
    "🪞 Зеркало: ": "🪞 Mirror: ",
    "🧰 Ходить фигурой уже нельзя: можно применить ещё способность или нажать «Завершить ход».": "🧰 You can no longer move a piece: use another ability or press “End turn”.",
    "🕰️ ZA WARUDO: первый ход, им нельзя ни шаховать, ни рубить.": "🕰️ ZA WARUDO: first move, it can neither give check nor capture.",
    " (иллюзия сразу рассеялась: ": " (the illusion faded at once: ",
    " стала невидимой": " became invisible",
    " острая клетка": " sharp tile",
    " горящая клетка": " burning tile",
    "🕰️ ZA WARUDO: второй ход, теперь можно шаховать и рубить.": "🕰️ ZA WARUDO: second move, check and captures are allowed now.",
    "🌾 Дополнительный ход: походите любой фигурой (способности недоступны, своих пешек рубить уже нельзя).": "🌾 Extra move: move any piece (abilities are unavailable, you can no longer capture your own pawns).",
    "Приманка: вы обязаны срубить фигуру с приманкой или встать на клетку с приманкой (подсвеченной фигурой).": "Lure: you must capture the piece with the lure or step on the lure's square (with the highlighted piece).",
    "Зомби обязан рубить: ходите подсвеченным зомби (цель на ваш выбор).": "A zombie must capture: move the highlighted zombie (target of your choice).",
    "Королю угрожает опасность: нужно защититься.": "Your king is in danger: defend it.",
    "Соединение потеряно.": "Connection lost.",
    "⏳ Ход соперника...": "⏳ Opponent's turn...",
    "Онлайн: вы играете ": "Online: you play ",
    "Отменить готовность": "Cancel ready",
    "Готов": "Ready",
    "Начать партию": "Start game",
    " Особая сила: ": " Special power: ",
    "Розовая": "Pink",
    "Зелёная": "Green",
    "Голубая": "Light blue",
    "Ночная": "Night",
    "Фиолетовая": "Violet",
    "Вы играете ": "You play ",
    ". Выберите героя и нажмите «Готов»: партия начнётся, когда готовы оба. Героя соперника вы увидите только на старте.": ". Choose a hero and press “Ready”: the game starts when both are ready. You will see the opponent's hero only at the start.",
    "Начать новую игру? Текущая партия будет потеряна.": "Start a new game? The current game will be lost.",
    "Сдаться?": "Resign?",
    " сдаются?": " resign?",
    "Ничья предложена, ждём ответа соперника.": "Draw offered, waiting for the opponent's answer.",
    "Оба игрока согласны на ничью?": "Do both players agree to a draw?",
    "Вы": "You",
    "Соперник": "Opponent",
    "Сообщения соперника заглушены": "Opponent's messages are muted",
    "Режим «через сервер» включён: создавайте комнату или входите по коду.": "Server mode is on: create a room or join by code.",
    "Комната создана. Отправьте код другу и ждите, пока он зайдёт.": "Room created. Send the code to a friend and wait for them to join.",
    "Не загрузилась библиотека PeerJS: проверьте интернет и обновите страницу.": "The PeerJS library failed to load: check your internet and reload the page.",
    "Ошибка соединения: ": "Connection error: ",
    "Введите код комнаты.": "Enter the room code.",
    "Подключаемся...": "Connecting...",
    "Не получилось подключиться. Проверьте код и попробуйте ещё раз.": "Could not connect. Check the code and try again.",
    "Комнаты с таким кодом нет.": "There is no room with that code.",
    "Соединение с соперником потеряно.": "The connection with the opponent was lost.",
    "Соперник предлагает ничью. Согласны?": "The opponent offers a draw. Do you accept?",
    "Соперник отказался от ничьей.": "The opponent declined the draw.",
    "Быстрая игра работает только на сайте с сервером игры.": "Quick game works only on the site with the game server.",
    "Сервер занят, попробуйте позже.": "The server is busy, try again later.",
    "Ищем соперника... оставайтесь на этой странице.": "Looking for an opponent... stay on this page.",
    "Соперник найден, подключаемся...": "Opponent found, connecting...",
    "Не удалось связаться с сервером.": "Could not reach the server.",
    "Код скопирован: ": "Code copied: ",
    "Такой код уже занят, нажмите «Создать комнату» ещё раз.": "That code is already taken, press “Create room” again.",
    "✅ Соперник готов": "✅ Opponent is ready",
    "⏳ Соперник выбирает героя...": "⏳ Opponent is choosing a hero...",
    "Подробнее ▾": "Details ▾",
    "Скрыть ▴": "Hide ▴",
    "Каждая сторона выбирает героя. В свой ход можно либо походить фигурой, либо применить способность героя. Все способности стартуют с перезарядкой 3.": "Each side picks a hero. On your turn you either move a piece or use a hero ability. All abilities start with a cooldown of 3.",
    "Доска": "Board",
    "☕ Поддержать проект": "☕ Support the project",
    "Автор проекта: FrouzyG ·": "Project author: FrouzyG ·",
    "Telegram-канал": "Telegram channel",
    "Как будете играть?": "How do you want to play?",
    "Вдвоём за одним экраном": "Two players on one screen",
    "онлайн": "online",
    "Быстрая игра: найти соперника": "Quick game: find an opponent",
    "или с другом по коду": "or with a friend by code",
    "Создать комнату": "Create room",
    "Код комнаты:": "Room code:",
    "Копировать": "Copy",
    "Вам, как хозяину комнаты, вводить код не нужно: просто отправьте его другу.": "As the room host you do not need to enter the code: just send it to your friend.",
    "Войти": "Join",
    "Сдаться": "Resign",
    "Новая игра": "New game",
    "Завершить ход": "End turn",
    "Шут": "Jester",
    "Трюки и сюрпризы": "Tricks & Surprises",
    "Притворство": "Pretense",
    "Бриллиантовый зевок": "Brilliant Blunder",
    "Банановая кожура": "Banana Peel",
    "Заводные челюсти": "Windup Jaws",
    "Красная обструкция": "Red Obstruction",
    "В начале партии тайно выберите вражеского слона или коня: Предательство. Враг ходит ею как обычно. После 10-го хода врага можно потратить ход и дважды нажать на неё: она навсегда сменит цвет и будет подчиняться только вам (в этот ход сама не ходит).": "At the start of the game, secretly pick an enemy bishop or knight: Betrayal. The enemy moves it as usual. After the enemy's 10th move you can spend your turn and click it twice: it changes color for good and obeys only you (it does not move on that turn).",
    "Шутовской колпак на вашу фигуру (враг не видит, на какую): 3 хода врага она не может рубить и создавать шахи. Срубивший её погибает, а колпак слетает. Перед четвёртым ходом врага колпак слетает сам: фигура снова создаёт угрозу, и её можно срубить.": "A jester's hat on your piece (the enemy cannot see which): for 3 enemy turns it cannot capture or give check. Whoever captures it dies, and the hat falls off. Before the enemy's fourth turn the hat falls off by itself: the piece threatens again and can be captured.",
    "Невидимая для врага кожура на свободной клетке с направлением (вверх, вниз, влево, вправо): вставшая на неё фигура (не король) поскальзывается и съезжает на соседнюю клетку в эту сторону, кожура исчезает. Ход не тратится.": "A peel invisible to the enemy on a free square with a direction (up, down, left, right): a piece (not a king) that steps on it slips onto the neighbouring square in that direction and the peel vanishes. Costs no turn.",
    "Фигура на первых трёх горизонталях вашей стороны: ходит и рубит на 1 клетку по вертикали и горизонтали, живёт 5 ваших ходов. Её можно срубить.": "A piece on the first three ranks of your side: moves and captures 1 square vertically and horizontally, lives for 5 of your turns. It can be captured.",
    "Помидор в одну из способностей врага: она отключается на 5 ходов врага (перезарядка идёт как обычно). Нельзя бросить в уже отключённую способность. Ход не тратится.": "A tomato at one of the enemy's abilities: it is disabled for 5 enemy turns (its cooldown keeps running as usual). Cannot be thrown at an ability that is already disabled. Costs no turn.",
    "🍅 уже отключена": "🍅 already disabled",
    "(ход не потрачен)": "(no turn spent)",
    "🃏 Одна из фигур готова предавать": "🃏 One of the pieces is ready to betray",
    "🃏 Притворство: выберите вражеского слона или коня. Это тайно, враг ничего не увидит. После 10-го хода врага можно будет потратить ход и дважды нажать на неё: она перейдёт к вам навсегда.": "🃏 Pretense: choose an enemy bishop or knight. It is secret, the enemy sees nothing. After the enemy's 10th move you can spend a turn and click it twice: it becomes yours for good.",
    "🃏 Нажмите на фигуру ещё раз: она навсегда перейдёт на вашу сторону. Это тратит ход.": "🃏 Click the piece once more: it will switch to your side for good. This costs your turn.",
    " должна была погибнуть": " was supposed to die",
    "✴ Невидимая фигура под Очищением уничтожает капкан": "✴ An invisible piece under Purify destroys the trap",
    "✴ Невидимая фигура под Очищением уничтожает банановую кожуру": "✴ An invisible piece under Purify destroys the banana peel",
    " под Очищением уничтожает капкан на ": " under Purify destroys the trap on ",
    " под Очищением уничтожает кожуру на ": " under Purify destroys the peel on ",
    "Выберите свою фигуру (не короля): на неё наденется шутовской колпак. Враг не узнает, на какую.": "Choose your piece (not the king): it gets a jester's hat. The enemy will not know which.",
    "Выберите соседнюю клетку: в эту сторону поскользнётся фигура. Ход не тратится.": "Choose a neighbouring square: a piece will slip in that direction. Costs no turn.",
    "Выберите свободную клетку для невидимой банановой кожуры. Ход не тратится.": "Choose a free square for an invisible banana peel. Costs no turn.",
    "Выберите свободную клетку на первых трёх горизонталях вашей стороны: там появятся заводные челюсти.": "Choose a free square on the first three ranks of your side: windup jaws will appear there.",
    "🍅 Нажмите на способность врага в его панели: она отключится на 5 ходов. Ход не тратится.": "🍅 Click an enemy ability in its panel: it will be disabled for 5 turns. Costs no turn.",
    "🃏 Шут: Притворство применено втайне": "🃏 Jester: Pretense used in secret",
    "🃏 Предательство: ": "🃏 Betrayal: ",
    " переходит на сторону Шута": " switches to the Jester's side",
    "🤡 Колпак слетел с ": "🤡 The hat fell off ",
    ": время вышло": ": time is up",
    ": фигура погибла": ": the piece died",
    " (Очищение)": " (Purify)",
    " осталась жива": " stayed alive",
    " погибла": " died",
    "🦷 Заводные челюсти на ": "🦷 Windup jaws on ",
    " ломаются и рассыпаются": " break and fall apart",
    "🍌 Банановая кожура: ловушка установлена (место скрыто, ход не потрачен)": "🍌 Banana Peel: trap set (location hidden, no turn spent)",
    "на одну из фигур надет шутовской колпак (на какую, знает только Шут)": "a jester's hat is put on one of the pieces (only the Jester knows which)",
    "🍅 сюда": "🍅 here",
    "🍅 отключена": "🍅 disabled",
    " отключена на ": " is disabled for ",
    "на её клетку попытались поставить плитку или ловушку": "someone tried to place a tile or trap on its square",
    "на неё применили Ход сурка": "Groundhog Move was used on it",
    "🎲 Случайный герой": "🎲 Random hero",
    " (две иллюзии столкнулись": " (two illusions collided",
    "две иллюзии столкнулись": "two illusions collided",
    "пешка угрожает двойнику": "a pawn threatens the double",
    " 🪚 (через край доски)": " 🪚 (through the board edge)",
    "из люка вылезла фигура": "a piece came out of the hatch",
    "из люка хотели выйти на её клетку": "someone tried to exit a hatch onto its square",
    "в неё упёрлась пешка": "a pawn bumped into it",
    "Соперник отключился. Вам засчитана победа.": "Your opponent disconnected. You are awarded the win.",
    "Соперник покинул партию. Вам засчитана победа.": "Your opponent left the game. You are awarded the win.",
    "Победа": "Victory",
    "⚪ Нейтральная": "⚪ Neutral",
    "Без героев (обычные шахматы, способностей нет)": "No heroes (plain chess, no abilities)",
    "Без героя": "No hero",
    "Размер доски": "Board size",
    "Партия началась: обычные шахматы, без героев": "The game has started: plain chess, no heroes",
    "пешка угрожает оригиналу": "a pawn threatens the original",
    "оригинал даёт шах": "the original gives check",
    "двойник даёт шах": "the double gives check",
    "сквозь неё прошла фигура": "a piece passed through it",
    "на её клетку попытались встать": "someone tried to stand on its square",
    "ей встали под угрозу": "someone stepped under its threat",
    "Время партии": "Game time",
    "Время партии: определится, когда подключится соперник.": "Game time: will be set when your opponent connects.",
    "Время партии: ": "Game time: ",
    " мин": " min",
    " на игрока": " per player",
    "без лимита": "no limit",
    "без ограничения времени": "no time limit",
    "Без лимита времени": "No time limit",
    "Любая": "Any",
    "По времени": "By time",
    "Без лимита": "No limit",
    "Искать партию:": "Find a game:",
    "Время вышло": "Time is up",
    "Нет первого хода": "No first move",
    " побеждают по времени.": " win on time.",
    "✔ Подтвердить": "✔ Confirm",
    "✖ Отмена": "✖ Cancel",
    "Подтверждение хода кнопкой: включено": "Move confirmation button: on",
    "Подтверждение хода кнопкой: выключено": "Move confirmation button: off",
    "📜 Журнал": "📜 Log",
    "💬 Чат": "💬 Chat",
    "☰ Меню": "☰ Menu",
    "✕ Закрыть": "✕ Close",
    "В начало партии": "To the start",
    "Ход назад": "Step back",
    "Ход вперёд": "Step forward",
    "К текущей позиции": "To the current position",
    "Чат": "Chat",
    "Журнал": "Log",
    "Особые правила": "Special rules",
    "Короли навсегда неуязвимы для магии.": "Kings are permanently immune to magic.",
    "Большинство способностей тратят ход. Те, что ход не тратят, отмечены зелёным кружком справа от названия.": "Most abilities cost a turn. Those that do not are marked with a green dot to the right of the name.",
    "Все способности стартуют с перезарядкой 3.": "All abilities start with a cooldown of 3.",
    "Описание способности и особой силы видно во всплывающей подсказке при наведении на кнопку.": "The description of an ability or special power is shown in a tooltip when you hover over the button.",
    "Если визуально ход сделать невозможно, это не значит, что он невозможен на самом деле: невидимые фигуры, иллюзии, скрытые ловушки и фейки могут менять картину.": "If a move looks impossible, that does not mean it really is: invisible pieces, illusions, hidden traps and fakes can change the picture.",
    "После мата можно нажать «Посмотреть доску» и рассмотреть финальную позицию.": "After checkmate you can press “View board” to study the final position.",
    "Esc отменяет выбор.": "Esc cancels the selection.",
    "Превращение пешки": "Pawn promotion",
    "Посмотреть доску": "View board",
    "Сыграть ещё": "Play again",
    "КОД": "CODE",
    "Звук": "Sound",
    "Сменить доску": "Change board",
    "Подсвечивать иллюзии Экстрасенса": "Highlight Psychic illusions",
    "Показывать капканы Охотника": "Show Hunter traps",
    "Показывать невидимые фигуры Самурая": "Show Samurai invisible pieces",
    "Архитектор: закончить ход после способностей": "Architect: end the turn after abilities",
    "Заглушить соперника": "Mute opponent",
    "Сообщение...": "Message...",
    "Выберите героя в левой колонке": "Choose a hero in the left column",
    "Выберите героя в правой колонке": "Choose a hero in the right column",
    "Классика ": "Classic ",
    "Ожидание": "Waiting",
    "белыми": "white",
    "чёрными": "black",
    "белые": "white",
    "чёрные": "black",
    "погибли ": "died: ",
    "никого не задело": "nobody was hit",
    "светлые": "light",
    "тёмные": "dark",
    " · соединение потеряно": " · connection lost",
    "Не тратит ход": "Costs no turn",
    "встаёт зомби": "rises as a zombie",
    "возвращается": "returns",
    "Коралловая": "Coral",
    "Закат": "Sunset",
    "Золотая": "Gold",
    "Песочная": "Sand",
    "Дерево": "Wood",
    "Вишнёвая": "Cherry",
    "Чайная роза": "Tea rose",
    "Лаванда": "Lavender",
    "Мятная": "Mint",
    "Лесная": "Forest",
    "Небесная": "Sky",
    "Океан": "Ocean",
    "Ледяная": "Ice",
    "Графит": "Graphite",
    "Конфетная": "Candy", "🎟 Секретный код": "🎟 Secret code", "Введите код, чтобы получить награду (один раз на аккаунт)": "Enter a code to get a reward (once per account)", "Применить": "Apply", "Обсидиан": "Obsidian", "Изумрудная": "Emerald", "Аметист": "Amethyst", "Персиковая": "Peach",
    "⚡ Быстрый поиск: рейтинговая партия": "⚡ Quick search: rated game",
    "🚪 Комнаты: дружеская партия": "🚪 Rooms: friendly game",
    "на одном экране": "on one screen",
    "Пуля": "Bullet",
    "Блиц": "Blitz",
    "Рапид": "Rapid",
    "Классика": "Classical",
    "Без времени": "No time limit",
    "1 мин": "1 min",
    "5 мин": "5 min",
    "15 мин": "15 min",
    "30 мин": "30 min",
    "Время указано на каждого игрока. Нужен вход в аккаунт, у каждого режима свой рейтинг.": "Time is per player. Sign-in is required, and each mode has its own rating.",
    "Создать комнату или войти в комнату": "Create a room or join a room",
    "Игра на одном экране": "Game on one screen",
    "Начать": "Start",
    "Создать комнату": "Create a room",
    "Минут на игрока": "Minutes per player",
    "Добавка за ход, сек": "Increment per move, sec",
    "Партий": "Games",
    "Комната закрыта или не найдена.": "The room is closed or was not found.",
    "Комната уже занята.": "The room is already taken.",
    "Быстрый поиск работает только на сайте с сервером игры.": "Quick search works only on the site with the game server.",
    "Рейтинговые партии доступны после входа в аккаунт.": "Rated games are available after signing in.",
    "Сервер просыпается, подождите немного...": "The server is waking up, please wait...",
    "Конфиденциальность": "Privacy",
    "📲 Установить приложение": "📲 Install the app",
    "📲 Чтобы установить игру на iPhone: «Поделиться» → «На экран Домой».": "📲 To install on iPhone: Share → Add to Home Screen.",
    "🚩 Жалоба на соперника": "🚩 Report your opponent",
    "Оскорбления в чате": "Abuse in chat",
    "Спам": "Spam",
    "Читерство": "Cheating",
    "Неприемлемый ник или аватар": "Inappropriate nickname or avatar",
    "Другое": "Other",
    "Комментарий (необязательно)": "Comment (optional)",
    "Отправить жалобу": "Send report",
    "Отмена": "Cancel",
    "Пожаловаться на соперника": "Report your opponent",
    "Заблокировать соперника": "Block your opponent",
    "🚫 Заблокировать": "🚫 Block",
    "✅ Разблокировать": "✅ Unblock",
    "🗑 Удалить аккаунт": "🗑 Delete account",
    "Жалобы работают в играх через сервер.": "Reports work in games through the server.",
    "Жалобу можно отправлять не чаще раза в 30 секунд.": "You can send a report once every 30 seconds.",
    "Не удалось отправить жалобу. Попробуйте ещё раз.": "Could not send the report. Please try again.",
    "Жалоба отправлена, спасибо. Мы её рассмотрим.": "Report sent, thank you. We will review it.",
    "Этот игрок без аккаунта, заблокировать можно только вошедших игроков. Сообщения можно заглушить кнопкой 🔔.": "This player has no account: only signed-in players can be blocked. You can mute messages with the 🔔 button.",
    "Заблокировать этого игрока? Его сообщения будут скрыты. Разблокировать можно в его профиле.": "Block this player? Their messages will be hidden. You can unblock them on their profile.",
    "Удалить аккаунт навсегда? Профиль, рейтинг и достижения будут стёрты, это нельзя отменить.": "Delete your account forever? Your profile, rating and achievements will be erased. This cannot be undone.",
    "Точно удалить? Восстановить аккаунт будет невозможно.": "Really delete? The account cannot be restored.",
    "Не удалось удалить аккаунт. Попробуйте ещё раз или напишите на eriksonfg510@gmail.com.": "Could not delete the account. Try again or write to eriksonfg510@gmail.com.",
    "Аккаунт удалён.": "Account deleted.",
    "🚪 Список комнат": "🚪 Room list",
    "🚪 Комнаты": "🚪 Rooms",
    "Пароль комнаты (необязательно)": "Room password (optional)",
    "🧩 Редактор доски": "🧩 Board editor",
    "♟ Фигуры": "♟ Pieces",
    "🧱 Плитки": "🧱 Tiles",
    "Зеркальное редактирование": "Mirror editing",
    "Без зеркала": "No mirror",
    "По вертикали": "Vertical",
    "По вертикали и горизонтали": "Vertical and horizontal",
    "Классическая расстановка": "Classic setup",
    "Очистить доску": "Clear board",
    "💾 Сохранить в слот": "💾 Save to slot",
    "📂 Загрузить слот": "📂 Load slot",
    "🗑 Очистить слот": "🗑 Empty slot",
    "Использовать эту доску": "Use this board",
    "Название доски (необязательно)": "Board name (optional)",
    "Доска для партии": "Board for the game",
    "Создать комнату": "Create a room",
    "Открытые комнаты": "Open rooms",
    "⟳ Обновить": "⟳ Refresh",
    "Пароль": "Password",
    "Открытых комнат пока нет.": "No open rooms yet.",
    "Не удалось загрузить список комнат.": "Could not load the room list.",
    "Комнаты работают только на сайте с сервером игры.": "Rooms work only on the site with the game server.",
    "Список комнат работает только на сайте с сервером игры.": "The room list works only on the site with the game server.",
    "Сервер занят, попробуйте позже.": "The server is busy, try again later.",
    "Не удалось связаться с сервером.": "Could not reach the server.",
    "Комната создана (с паролем) и видна в списке. Ждём соперника...": "Room created (password-protected) and visible in the list. Waiting for an opponent...",
    "Комната создана и видна в списке. Ждём соперника...": "Room created and visible in the list. Waiting for an opponent...",
    "Неверный пароль.": "Wrong password.",
    "Слишком много попыток, подождите минуту.": "Too many attempts, wait a minute.",
    "Комната уже занята или закрыта.": "The room is already taken or closed.",
    "Неверный пароль или комната уже занята.": "Wrong password or the room is already taken.",
    "⟵ Выйти": "⟵ Leave",
    "Выйти из партии?": "Leave the game?",
    "▶ Повтор": "▶ Replay",
    "✕ Выйти из повтора": "✕ Exit replay",
    "Автоповтор": "Autoplay",
    "Для этой партии записи ходов нет.": "This game has no recorded moves.",
    "Сначала выйдите из онлайн-партии.": "Leave the online game first.",
    "Не удалось загрузить повтор.": "Could not load the replay.",
    "Рейтинговая партия": "Rated game",
    "Выйти из партии": "Leave the game",
    "Оппонент отключился": "Opponent disconnected",
    "⚠️ Оппонент отключился.": "⚠️ Your opponent disconnected.",
    "Соперник покинул партию.": "Your opponent left the game.",
    " Дружеская партия: рейтинг не меняется.": " Friendly game: rating does not change.",
    " Партия рейтинговая.": " Rated game.",
    " · дружеская партия": " · friendly game",
    " · Дружеская": " · Friendly",
    "📜 Профиль": "📜 Profile",
    "Достижения": "Achievements",
    "Бета-тестер": "Beta tester",
    "Участвовал в бета-тестировании SpellsChess": "Took part in the SpellsChess beta test",
    "Метка в радиусе 5 от короля. В начале вашего хода взрыв, затем 3 хода клетка горит: фигуры на ней сгорают. Уничтожает плитки.": "A mark within 5 squares of your king. It explodes at the start of your turn, then burns for 3 turns: pieces on it burn up. Destroys tiles.",
    "Вражеская фигура (не король) ходит только на 1 клетку: конь как слон, пешка вперёд без рубки. Страх спадает после её хода, у пешки через ": "An enemy piece (not a king) moves only 1 square: a knight like a bishop, a pawn forward without capturing. The fear wears off after its move, for a pawn after ",
    " хода фигура прикрывает союзников в 3×3: если любую из них убивают (рубкой или магией), она меняется с ней местами и гибнет вместо неё.": " turns the piece covers allies in 3×3: if one of them is killed (by capture or magic), it swaps places with that ally and dies instead.",
    "Выберите клетку, куда встанет невидимая фигура, и клетку её иллюзии (оба хода обычные). После хода врага правда раскрывается.": "Choose the square for the invisible piece and the square for its illusion (both are normal moves). After the enemy's move the truth is revealed.",
    "Одноразово: фигура (не король) не мешает, через неё можно пройти и встать на её клетку, а она возвращается на клетку прошлого хода (если там встала ходившая фигура, ту рубят).": "One-time: a piece (not a king) does not block: others can pass through it or stop on its square, and it returns to its previous square (if the moving piece stopped there, it is captured).",
    "Невидима для врага, но блокирует ходы (пройти сквозь неё значит срубить). Раскрывается, если рубит, даёт шах или ей грозит пешка. Если ход врага упирается в неё, она раскрывается, а ход не тратится.": "Invisible to the enemy but blocks moves (passing through it means capturing it). Revealed if it captures, gives check or is threatened by a pawn. If the enemy's move runs into it, it is revealed and the move is not spent.",
    "Все клетки одного цвета острые на ваш ход и ход врага: вставшая на них фигура погибает. Занятые клетки острыми не становятся.": "All squares of one color are sharp on your turn and the enemy's: a piece that stops on them dies. Occupied squares do not become sharp.",
    "Одноразовая ловушка (королю не страшна): вставшая на неё фигура возвращается, откуда пришла. На пустой клетке скрыта и ход не тратит; на фигуре видна и тратит ход.": "A one-time trap (kings are immune): a piece that steps on it goes back where it came from. On an empty square it is hidden and costs no turn; on a piece it is visible and costs a turn.",
    "Тайный колпак на вашей фигуре: ": "A secret cap on your piece: ",
    " хода врага она не рубит и не даёт шах. Срубивший её погибает. Перед четвёртым ходом врага колпак слетает.": " enemy turns it can't capture or give check. Whoever captures it dies. Before the enemy's fourth turn the cap falls off.",
    "Скрытая кожура на свободной клетке с направлением: вставшая на неё фигура (не король) съезжает на соседнюю клетку в эту сторону, кожура исчезает. Ход не тратится.": "A hidden peel on a free square with a direction: a piece (not a king) that steps on it slides to the neighboring square that way, and the peel disappears. Costs no turn.",
    "Отключает способность врага на ": "Disables an enemy ability for ",
    " ходов (перезарядка идёт). Ход не тратится.": " turns (its cooldown keeps running). Costs no turn.",
    "Король прозрачен для ваших фигур и может «вселиться» в цепочку ваших фигур (каждая в 3×3 от предыдущей), появившись рядом с любой из них.": "The king is transparent to your pieces and can \"possess\" a chain of your pieces (each within 3×3 of the previous one), appearing next to any of them.",
    "Король, ушедший из-под шаха, оставляет иллюзию на другой клетке, куда мог уйти. Дальше она ходит с королём как обычная, но в партии с матом рассеивается при любой угрозе ей или королю.": "A king that escapes check leaves an illusion on another square it could have gone to. Afterwards it moves with the king like a normal illusion, but in a checkmate game it fades at any threat to it or to the king.",
    "В начале партии тайно выберите вражеского слона или коня. После ": "At the start, secretly choose an enemy bishop or knight. After the enemy's ",
    "-го хода врага можно потратить ход и дважды нажать на неё: она навсегда перейдёт к вам.": "th turn you can spend a turn and click it twice: it joins you for good.",
    "Найти игрока по нику": "Find a player by nick",
    "Найти": "Find",
    "Никого не нашли.": "Nobody found.",
    "Сменить аватар": "Change avatar",
    "Не удалось сменить аватар.": "Could not change the avatar.",
    "Партий": "Games",
    "Побед %": "Win rate",
    "Любимый герой": "Favourite hero",
    "История партий": "Match history",
    "Партий пока нет.": "No games yet.",
    "Игрок не найден.": "Player not found.",
    "Не удалось загрузить профиль.": "Could not load the profile.",
    "Победа": "Win",
    "Поражение": "Loss",
    "🏆 Рейтинг": "🏆 Leaderboard",
    "Рейтинг": "Rating",
    "Ник": "Nick",
    "В / П / Н": "W / L / D",
    "Загрузка...": "Loading...",
    "Пока никого нет.": "Nobody yet.",
    "Не удалось загрузить рейтинг.": "Could not load the leaderboard.",
    "Этот ник уже занят, придумайте другой.": "This nickname is taken, pick another one.",
    "Не удалось сохранить ник. Попробуйте ещё раз.": "Could not save the nickname. Try again.",
    "Нужен вход в аккаунт.": "Please sign in.",
    "👤 Войти / Регистрация": "👤 Sign in / Sign up",
    "Выйти": "Sign out",
    "Вход": "Sign in",
    "Регистрация": "Sign up",
    "Войти через Google": "Sign in with Google",
    "или по почте": "or with email",
    "Почта": "Email",
    "Пароль (от 6 символов)": "Password (6+ characters)",
    "Ник (3–16 символов)": "Nickname (3–16 characters)",
    "Нет аккаунта? Регистрация": "No account? Sign up",
    "Уже есть аккаунт? Войти": "Already have an account? Sign in",
    "Закрыть": "Close",
    "Как вас называть?": "Choose a nickname",
    "Сохранить ник": "Save nickname",
    "Введите почту и пароль.": "Enter email and password.",
    "Пароль должен быть не короче 6 символов.": "Password must be at least 6 characters.",
    "Ник: 3–16 символов, буквы, цифры, пробел, _ и -.": "Nickname: 3–16 characters, letters, digits, space, _ and -.",
    "Неверная почта или пароль.": "Wrong email or password.",
    "Эта почта уже зарегистрирована. Нажмите «Войти».": "This email is already registered. Press “Sign in”.",
    "Письмо отправлено. Подтвердите почту по ссылке в письме и затем войдите.": "Email sent. Confirm your email via the link, then sign in.",
    "Подтвердите почту по ссылке из письма, затем войдите.": "Confirm your email via the link, then sign in.",
    "Слишком много попыток, подождите немного.": "Too many attempts, please wait a bit.",
    "Не загрузилась библиотека входа: проверьте интернет и обновите страницу.": "The sign-in library did not load: check your internet and refresh the page.",
    "Не удалось выполнить вход. Попробуйте ещё раз.": "Sign-in failed. Please try again."
};
Object.assign(EN, {
    "Всплывающие объявления способностей": "Ability announcements",
    "Анимации на доске (полёты, эффекты)": "Board animations (flights, effects)",
    "Фокусник": "Magician",
    "Фокусы и пропажи": "Tricks & Vanishing Acts",
    [PASSIVES.sawing.name]: "Sawing the Board",
    [PASSIVES.sawing.desc]: "For your pieces the left and right edges of the board are connected: bishops, rooks and queens pass through an edge, pawns capture across it, a knight jumps to the other side. The top and bottom are not connected. The passive does not work on the king. When any of your pieces has passed through an edge, the passive is switched off for all your pieces for " + CONFIG.sawingCooldown + " turns.",
    [ABILITIES.fog.name]: "Stage Fog",
    [ABILITIES.fog.desc]: "Smoke covers a 3×3 square around the chosen square (anywhere on the board) for " + CONFIG.fogTurns + " of your turns. Pieces (not kings) in the smoke are invisible to the opponent, and the log does not show where exactly in the fog a piece stood. Costs no turn.",
    [ABILITIES.hatch.name]: "Secret Hatch",
    [ABILITIES.hatch.desc]: "Creates a hatch tile on a free square. A piece (not a king) that steps on it falls through and climbs out of another free hatch of the mover's choice. If there is no other free hatch, nothing happens. The player's king must not be left in check after the fall: if a safe exit exists, only safe exits can be chosen, and if none exists the move onto the hatch is not allowed.",
    [ABILITIES.hocus.name]: "Hocus Pocus",
    [ABILITIES.hocus.desc]: "Swaps two pieces (not kings) within a 5×5 square around the first one. Your king must not be left in check.",
    [ABILITIES.assistant.name]: "Assistant",
    [ABILITIES.assistant.desc]: "Turns any piece (not a king) into a hare for " + CONFIG.hareTurns + " turns of the piece's owner: your own piece for your turns, an enemy piece for the enemy's turns. The hare cannot capture and moves like a queen, then the piece changes back.",
    "🌫️ Выберите центр дымовой завесы 3×3 (любая клетка). Ход не тратится.": "🌫️ Choose the centre of the 3×3 smoke screen (any square). Costs no turn.",
    "Выберите свободную клетку для потайного люка.": "Choose a free square for the secret hatch.",
    "Выберите первую фигуру (не короля) для обмена.": "Choose the first piece (not a king) to swap.",
    "Выберите вторую фигуру в квадрате 5×5 вокруг первой: они поменяются местами.": "Choose the second piece in the 5×5 square around the first: they will swap places.",
    "🪵 Фигура провалилась в люк: выберите свободный люк, из которого она вылезет.": "🪵 The piece fell through the hatch: choose a free hatch it climbs out of.",
    "Нет первого хода": "No first move",
    "🌫️ Дым рассеялся": "🌫️ The smoke has cleared",
    "🪵 Фигура проваливается в потайной люк и вылезает из другого": "🪵 A piece falls through a secret hatch and climbs out of another"
});
Object.assign(EN, {
    "Инженер": "Engineer",
    "Робототехника": "Robotics",
    [PASSIVES.eureka.name]: "Eureka",
    [PASSIVES.eureka.desc]: "You can nullify the cooldown of any of your abilities: click an ability that is recharging and confirm with the check mark. After use, Eureka itself recharges for 30 turns.",
    " (использована)": " (used)",
    " (перезаряжается)": " (recharging)",
    "💡 Эврика?": "💡 Eureka?",
    "💡 ЭВРИКА": "💡 EUREKA",
    "ОБНУЛИТЬ ПЕРЕЗАРЯДКУ СПОСОБНОСТИ": "NULLIFY THE COOLDOWN OF",
    "? ПОСЛЕ ЭТОГО ЭВРИКА ПЕРЕЗАРЯЖАЕТСЯ 30 ХОДОВ.": "? AFTER THAT, EUREKA RECHARGES FOR 30 TURNS.",
    "ДА": "YES",
    "НЕТ": "NO",
    "🔋 Робот заряжен: этот ход бесплатный (им нельзя ни шаховать, ни рубить), потом вы ещё сходите как обычно.": "🔋 The robot is charged: this move is free (it can neither give check nor capture), then you still make your normal move.",
    "🔋 Плитка разряжена: роботов она больше не заряжает": "🔋 The tile is discharged: it no longer charges robots",
    "🔋 Заряд потрачен: бесплатный ход робота сделан, обычный ход ещё впереди": "🔋 Charge spent: the free robot move is done, your normal move is still ahead",
    "🛠 Выберите своего робота или свою турель для перепрограммирования (это тратит ход).": "🛠 Choose your robot or your turret to reprogram (this uses your move).",
    "Перестройте фигуру на планшете.": "Rebuild the piece on the tablet.",
    "ПЕРЕПРОГРАММИРОВАНИЕ · КД:": "REPROGRAMMING · CD:",
    "Турель-конденсатор на": "Capacitor turret on",
    "заряжает робота на": "charges the robot on",
    "оглушает": "stuns",
    "турель уничтожена, выстрела не будет": "the turret is destroyed, no shot",
    "РАДИУС ТУРЕЛИ ЗАНОВО. НОВАЯ КЛЕТКА +1 КД, УБРАННАЯ −1 КД.": "TURRET RADIUS FROM SCRATCH. NEW SQUARE +1 CD, REMOVED SQUARE −1 CD.",
    "КАЖДАЯ КЛЕТКА +1 КД. ВЫБРАНО": "EACH SQUARE +1 CD. CHOSEN",
    "РАДИУС ТУРЕЛИ ЗАНОВО. НОВАЯ КЛЕТКА +2 КД, УБРАННАЯ −2 КД.": "TURRET RADIUS FROM SCRATCH. NEW SQUARE +2 CD, REMOVED SQUARE −2 CD.",
    "Робот: синие клетки: ходит, красные: ходит и рубит, жёлтые: только рубит.": "Robot: blue squares: moves, red: moves and captures, yellow: captures only.",
    [ABILITIES.assemble.name]: "Robot Assembly",
    [ABILITIES.assemble.desc]: "A tablet opens: you build a robot piece (boot: walks and captures along chosen directions without jumping over pieces, range can be upgraded; wing: jumps to chosen squares of a 5×5 area). The robot appears on a free square of your first two ranks. Cooldown 3 plus extra for every upgrade.",
    [ABILITIES.charger.name]: "Charger",
    [ABILITIES.charger.desc]: "Creates a charger tile on a free square. A piece that steps on the tile gets a discharge: an ordinary piece (not a king) is stunned and skips its next move, like in a trap. A robot gets 1 charge: next time it moves for free without using your main move (this move cannot give check), and then you make your normal move. You may also move another piece: the charge stays. A turret constantly spreads a charge around itself.",
    "Этот герой пока доступен только в дружеских партиях и на одном экране.": "This hero is only available in friendly games and on one screen for now.",
    "🤖 Робот готов: выберите свободную клетку на своих первых двух горизонталях, там он появится.": "🤖 The robot is ready: choose a free square on your first two ranks, it will appear there.",
    "Соберите робота на планшете.": "Build the robot on the tablet.",
    "🔋 Выберите свободную клетку для плитки-зарядки.": "🔋 Choose a free square for the charger tile.",
    "🔋 Зарядка: робот на плитке получает бесплатный ход. Сходите им (подсвечен), после этого обычный ход.": "🔋 Charger: the robot on the tile gets a free move. Move it (highlighted), then make your normal move.",
    " · зарядка, бесплатный ход робота": " · charger, free robot move",
    "🔋 Зарядка: бесплатный ход робота сделан, теперь обычный ход": "🔋 Charger: the free robot move is done, now your normal move",
    "🔋 Робот на зарядке": "🔋 The robot on the charger",
    "получает бесплатный ход": "gets a free move",
    "робот (крыло) появляется на": "robot (wing) appears on",
    "робот (сапог) появляется на": "robot (boot) appears on",
    "ВЫБОР ФИГУРЫ": "CHOOSE A PIECE",
    "САПОГ": "BOOT",
    "КРЫЛО": "WING",
    "+0 КД": "+0 CD",
    "+3 КД": "+3 CD",
    "+2 КД": "+2 CD",
    "КАЖДАЯ КЛЕТКА +3 КД. ВЫБРАНО": "EACH SQUARE +3 CD. CHOSEN",
    "САПОГ: ХОДИТ И РУБИТ, НЕ ПРЫГАЯ ЧЕРЕЗ ФИГУРЫ. КРЫЛО: ПРЫГАЕТ ПО КЛЕТКАМ.": "BOOT: WALKS AND CAPTURES WITHOUT JUMPING OVER PIECES. WING: JUMPS ACROSS SQUARES.",
    "НАПРАВЛЕНИЯ ХОДЬБЫ": "WALKING DIRECTIONS",
    "НАПРАВЛЕНИЯ АТАКИ": "ATTACK DIRECTIONS",
    "ПОДТВЕРДИТЬ ×2": "CONFIRM ×2",
    "КАЖДАЯ СТРЕЛКА +1 КД. ХОД НА КЛЕТКУ ВПЕРЁД.": "EACH ARROW +1 CD. MOVES ONE SQUARE.",
    "КАЖДАЯ СТРЕЛКА +1 КД. НУЖНО ВЫБРАТЬ ХОТЯ БЫ ОДНО НАПРАВЛЕНИЕ.": "EACH ARROW +1 CD. PICK AT LEAST ONE DIRECTION.",
    "ЧТО ДАЛЬШЕ?": "WHAT NEXT?",
    "ДАЛЬНОСТЬ": "RANGE",
    "ГОТОВО": "DONE",
    "НАПРАВЛЕНИЯ СОВПАЛИ: ДАЛЬНОСТЬ ХОДЬБЫ И АТАКИ ВМЕСТЕ, КАЖДЫЙ ШАГ +2 КД.": "DIRECTIONS MATCH: WALKING AND ATTACK RANGE GROW TOGETHER, EACH STEP +2 CD.",
    "ДАЛЬНОСТЬ ХОДЬБЫ, КАЖДЫЙ ШАГ +1 КД.": "WALKING RANGE, EACH STEP +1 CD.",
    "ПРЫЖКИ: ХОД И АТАКА": "JUMPS: MOVE AND ATTACK",
    "КАЖДАЯ КЛЕТКА +2 КД. ВЫБРАНО": "EACH SQUARE +2 CD. CHOSEN",
    "УСИЛИТЬ": "UPGRADE",
    "ВСЕ 8 КЛЕТОК УЖЕ ВЫБРАНЫ, УСИЛИТЬ НЕЛЬЗЯ.": "ALL 8 SQUARES ARE ALREADY CHOSEN, NO UPGRADE POSSIBLE.",
    "УСИЛЕНИЕ: ТОЛЬКО ХОДЬБА": "UPGRADE: WALKING ONLY",
    "КАЖДАЯ КЛЕТКА +1 КД. ВСЕГО КЛЕТОК": "EACH SQUARE +1 CD. TOTAL SQUARES",
    " ИЗ ": " OF ",
    "СБОРКА РОБОТА · КД:": "ROBOT ASSEMBLY · CD:",
    "◀ НАЗАД": "◀ BACK",
    "ПРОДОЛЖИТЬ ▶": "CONTINUE ▶",
    "Закрыть планшет": "Close the tablet",
    "Забыли пароль?": "Forgot your password?",
    "Восстановление пароля": "Password recovery",
    "Новый пароль": "New password",
    "Отправить письмо": "Send the email",
    "Сохранить пароль": "Save password",
    "Вспомнили пароль? Войти": "Remembered it? Sign in",
    "Введите почту, на которую зарегистрирован аккаунт.": "Enter the email your account is registered with.",
    "Если такая почта зарегистрирована, мы отправили письмо со ссылкой для нового пароля. Загляните и в «Спам».": "If this email is registered, we have sent a message with a link to set a new password. Check the spam folder too.",
    "Новый пароль должен отличаться от старого.": "The new password must differ from the old one.",
    "Ссылка устарела. Нажмите «Забыли пароль?» и запросите письмо заново.": "The link has expired. Press “Forgot your password?” and request a new email.",
    [ABILITIES.turret.name]: "Turret Assembly",
    [ABILITIES.turret.desc]: "A tablet opens: you build a stationary turret. Instant fire: you choose squares of a 3×3 radius; an enemy that enters them after the turret appears is destroyed at once (enemies already standing in the radius when it appears are not hit). Long-range artillery: you choose squares of a 5×5 radius; if a new enemy appears in one of them, a shot lands there after a turn. The turret appears on a free square of your first three ranks. Cooldown 5 plus extra for every square of the radius.",
    [ABILITIES.reprogram.name]: "Reprogramming",
    [ABILITIES.reprogram.desc]: "Uses your move. A robot is rebuilt from scratch on the tablet (as when assembling, the previous choice stays and can be removed or added to), a turret's radius is chosen anew. Cooldown 4, plus extra for every NEW square or direction: for a robot as when assembling, for a turret 2 each (long-range artillery 1 each). Every REMOVED one lowers the cooldown by the same amount, but it never drops below the base 4.",
    "🗼 Турель готова: выберите свободную клетку на своих первых трёх горизонталях, там она появится.": "🗼 The turret is ready: choose a free square on your first three ranks, it will appear there.",
    "Соберите турель на планшете.": "Build the turret on the tablet.",
    "🛠 Выберите своего робота или свою турель для перепрограммирования (ход не тратится).": "🛠 Choose your robot or your turret to reprogram (does not use your move).",
    "Перенастройте фигуру на планшете.": "Reconfigure the piece on the tablet.",
    "🔋 Зарядка: бесплатный ход робота сделан, обычный ход ещё впереди": "🔋 Charger: the free robot move is done, your normal move is still ahead",
    "ВЫБОР ТУРЕЛИ": "CHOOSE A TURRET",
    "МГНОВЕННАЯ": "INSTANT",
    "СТРЕЛЬБА": "FIRE",
    "ДАЛЬНЯЯ": "LONG-RANGE",
    "АРТИЛЛЕРИЯ": "ARTILLERY",
    "МГНОВЕННАЯ: ВРАГ В РАДИУСЕ 3×3 УНИЧТОЖАЕТСЯ СРАЗУ. АРТИЛЛЕРИЯ: РАДИУС 5×5, ВЫСТРЕЛ ЧЕРЕЗ ХОД.": "INSTANT: AN ENEMY IN THE 3×3 RADIUS IS DESTROYED AT ONCE. ARTILLERY: 5×5 RADIUS, SHOT AFTER A TURN.",
    "РАДИУС: МГНОВЕННАЯ СТРЕЛЬБА": "RADIUS: INSTANT FIRE",
    "РАДИУС: АРТИЛЛЕРИЯ": "RADIUS: ARTILLERY",
    "КАЖДАЯ КЛЕТКА +2 КД. ВЫБРАНО": "EACH SQUARE +2 CD. CHOSEN",
    "НУЖНА ХОТЯ БЫ ОДНА.": "AT LEAST ONE IS NEEDED.",
    "СБОРКА ТУРЕЛИ · КД:": "TURRET ASSEMBLY · CD:",
    "ПЕРЕПРОГРАММИРОВАНИЕ": "REPROGRAMMING",
    "ПЕРЕПРОГРАММИРОВАНИЕ · КД:": "REPROGRAMMING · CD:",
    "ПРИМЕНИТЬ ▶": "APPLY ▶",
    "РАДИУС ТУРЕЛИ. КАЖДАЯ НОВАЯ КЛЕТКА +2 КД.": "TURRET RADIUS. EACH NEW SQUARE +2 CD.",
    "ТОЛЬКО ХОДЬБА РОБОТА. КАЖДАЯ НОВАЯ КЛЕТКА +1 КД.": "ROBOT WALKING ONLY. EACH NEW SQUARE +1 CD.",
    "ТОЛЬКО ХОДЬБА РОБОТА. КАЖДОЕ НОВОЕ НАПРАВЛЕНИЕ +1 КД.": "ROBOT WALKING ONLY. EACH NEW DIRECTION +1 CD.",
    "🎯 Выстрел турели": "🎯 Turret shot",
    "наводится на": "aims at",
    "выстрел через ход": "the shot lands after a turn",
    "мгновенно уничтожает": "instantly destroys",
    "Турель на": "Turret on",
    "перенастроена": "reconfigured",
    "перенастроен": "reconfigured"
});

// Принцесса: английский перевод
Object.assign(EN, {
    "Принцесса": "Princess",
    "Очарование и перемирие": "Charm and truce",
    "Стокгольмский синдром": "Stockholm Syndrome",
    "Очарование": "Charm",
    "Мирный пакт": "Peace Pact",
    [PASSIVES.stockholm.desc]: "An enemy piece that checks your king gets +" + CONFIG.stockholmPct + "% charm. When an enemy piece has " + CONFIG.charmFull + "-100% charm, you can spend your turn to convert it to your side: click it twice (not while in check).",
    [ABILITIES.charm.desc]: "Charms an enemy piece (not a king) by " + CONFIG.charmPct + "%. Doesn't cost a turn.",
    [ABILITIES.pact.desc]: "A truce for 1-3 turns of your choice: while it lasts, nobody can capture pieces or give check. It covers your turn and the enemy's turn, and ends after the enemy's move. Doesn't cost a turn, not while in check.",
    ["💘 Выберите вражескую фигуру (не короля): она будет очарована на " + CONFIG.charmPct + "%. Ход не тратится."]: "💘 Choose an enemy piece (not a king): it will be charmed by " + CONFIG.charmPct + "%. Doesn't cost a turn.",
    "Этот герой пока закрыт: он ещё в разработке.": "This hero is closed for now: it is still in development."
});

// Гадалка: английский перевод
Object.assign(EN, {
    "Гадалка": "Fortune Teller",
    "Предсказания и гадания": "Predictions and fortune-telling",
    [PASSIVES.openbook.name]: "Open Book",
    [PASSIVES.openbook.desc]: "You see when the enemy clicks on their pieces: the piece's moves are highlighted, and you see which ability they are aiming (but not the exact target until they use it). Once every " + CONFIG.cooldown.openbook + " turns you can secretly pick an enemy piece that, in your opinion, the enemy will move next turn. If you guessed right, all your abilities get −1 cooldown. Choosing does not use your move.",
    "Предсказание": "Prediction",
    [ABILITIES.prediction.desc]: "An enemy piece (not a king) gets a prediction: if it is not moved during your next " + CONFIG.predTurns + " turns, it dies on the enemy's turn. The enemy sees the prediction but does not know whether it is real. The cooldown is hidden. Does not use your move.",
    "Шарлатанство": "Quackery",
    [ABILITIES.charlatan.desc]: "A fake prediction: it looks exactly like a real one, but nothing happens when the counter runs out. The cooldown is hidden. Does not use your move.",
    "Невезучий ход": "Unlucky Move",
    [ABILITIES.unlucky.desc]: "A trap invisible to the enemy that lasts " + CONFIG.unluckyTurns + " enemy turns: a piece that steps on it gets a real prediction. The cooldown is hidden. Does not use your move.",
    "Плохая примета": "Bad Omen",
    [ABILITIES.badomen.desc]: "The same as Unlucky Move, but the prediction is fake and the trap lasts " + CONFIG.omenTurns + " enemy turns. The cooldown is hidden. Does not use your move.",
    "👁 Намерения врага: вкл": "👁 Enemy intentions: on",
    "👁 Намерения врага: выкл": "👁 Enemy intentions: off",
    "Показывать ли вам, как враг выбирает фигуры и способности": "Whether you see how the enemy picks pieces and abilities",
    ["🔮 Выберите вражескую фигуру (не короля): она получит предсказание на " + CONFIG.predTurns + " ваших хода. Враг видит его, но не знает, настоящее оно или нет. Ход не тратится."]: "🔮 Choose an enemy piece (not a king): it gets a prediction for " + CONFIG.predTurns + " of your turns. The enemy sees it but does not know whether it is real. Does not use your move.",
    "🍂 Выберите свободную клетку для невидимой ловушки: фигура, вставшая на неё, получит предсказание. Ход не тратится.": "🍂 Choose a free square for an invisible trap: a piece that steps on it gets a prediction. Does not use your move.",
    "📖 Выберите вражескую фигуру, которой, по-вашему, враг походит следующим ходом. Это тайно и не тратит ход.": "📖 Choose the enemy piece you think the enemy will move next turn. This is secret and does not use your move.",
    "· 📖 целится:": "· 📖 aiming:",
    "🔮 Предсказание:": "🔮 Prediction:",
    "получает предсказание": "gets a prediction",
    "👁 Ловушка Гадалки установлена (место скрыто)": "👁 A Fortune Teller trap is set (location hidden)",
    "Предсказание на": "The prediction on",
    "рассеялось: оно было фальшивым": "faded: it was fake",
    "цель неуязвима для магии": "the target is immune to magic",
    "Предсказание сбылось:": "The prediction came true:",
    "погибает": "dies",
    "✴ Фигура под защитой от магии уничтожает ловушку": "✴ A piece protected from magic destroys the trap",
    "🔮 Невидимая фигура наступает на ловушку и получает предсказание": "🔮 An invisible piece steps on a trap and gets a prediction",
    "наступает на ловушку на": "steps on a trap on",
    "и получает предсказание": "and gets a prediction",
    "📖 Как открытая книга: догадка сделана втайне (ход не потрачен)": "📖 Open Book: the guess is made in secret (move not used)",
    "📖 Догадка верна: перезарядка всех способностей −1": "📖 The guess is right: all ability cooldowns −1",
    "📖 Догадка не оправдалась": "📖 The guess was wrong",
    "🔎 На": "🔎 On",
    "оказалась фигура": "there turned out to be a piece",
    "туда попытались поставить плитку или ловушку": "you tried to place a tile or a trap there",
    "туда попытались встать": "you tried to place a piece there",
    "туда попытались положить банановую кожуру": "you tried to put a banana peel there",
    "Попытка не удалась, невидимость сохраняется": "The attempt failed, the invisibility stays"
});

// Краткие описания: оставлена только суть самой способности. Здесь же английский перевод
(function () {
    const pl = n => plural(n);
    const en = n => (n === 1 ? 'turn' : 'turns');
    const ord = n => n + (['st', 'nd', 'rd'][n - 1] || 'th');
    const C = CONFIG;
    const SHORT = {
        doubleVision: ['Король, ушедший из-под шаха, оставляет иллюзию на другой клетке, куда мог уйти. Дальше она ходит вместе с королём.',
            'A king that escapes check leaves an illusion on another square it could have gone to. It then moves together with the king.'],
        timeslow: ['Кнопка или второй клик по королю, затем способность врага: её перезарядка +2 сейчас и +1 до конца партии, у остальных перезаряжающихся +1 сейчас. ' + (C.timePassiveCostsTurn ? 'Тратит ход.' : 'Ход не тратится.'),
        'A button or a second click on the king, then an enemy ability: its cooldown +2 now and +1 for the rest of the game, other abilities on cooldown +1 now. ' + (C.timePassiveCostsTurn ? 'Uses your move.' : 'Does not use your move.')],
        pretense: ['Тайно выберите вражеского слона или коня. После ' + C.betrayAfter + '-го хода врага можно потратить ход, и она навсегда перейдёт к вам.',
        'Secretly choose an enemy bishop or knight. After the enemy\'s ' + ord(C.betrayAfter) + ' move you can spend a move and it becomes yours for good.'],
        sawing: ['Левый и правый край доски соединены для ваших фигур (кроме короля). После прохода сквозь край пассивка отключается у всех ваших фигур на ' + C.sawingCooldown + ' ' + pl(C.sawingCooldown) + '.',
        'The left and right edges of the board are connected for your pieces (except the king). After a piece passes through an edge, the passive is disabled for all your pieces for ' + C.sawingCooldown + ' ' + en(C.sawingCooldown) + '.'],
        eureka: ['Можно обнулить перезарядку любой своей способности: нажмите на неё и подтвердите. Сама Эврика перезаряжается 30 ходов.',
            'You can reset the cooldown of any of your abilities: press it and confirm. Eureka itself then recharges for 30 turns.'],
        openbook: ['Видно, как враг выбирает фигуры и способности (цель не видно). Раз в ' + C.cooldown.openbook + ' хода тайно выберите фигуру, которой враг, по-вашему, походит дальше: угадали, и перезарядка ваших способностей −1. Ход не тратится.',
        'You see how the enemy picks pieces and abilities (not the target). Once every ' + C.cooldown.openbook + ' turns, secretly choose the piece you think the enemy will move next: if you are right, all your cooldowns drop by 1. Does not use your move.'],
        illusion: ['Создаёт двойника фигуры: они ходят только вместе, двойник не рубит. Рассеивается при шахе, при угрозе вражеской пешки, а также если враг пройдёт сквозь двойника или встанет на его клетку.',
            'Creates a double of a piece: they move only together, and the double cannot capture. It dissolves on check, when an enemy pawn threatens it, or when an enemy passes through it or steps on its square.'],
        raise: ['Поднимает фигуру из любого сброса как зомби на вашей первой горизонтали (пешку на любую из первых четырёх). Зомби обязаны рубить, если могут.',
            'Raises a piece from either graveyard as a zombie on your first rank (a pawn on any of the first four). Zombies must capture if they can.'],
        scream: ['Вражеская фигура (не король) ходит только на 1 клетку (конь как слон, пешка без рубки). Страх спадает после её хода, у пешки через ' + C.scaredPawnTurns + ' ' + pl(C.scaredPawnTurns) + '. Затем нужно применить другую способность, и она закончит ход.',
        'An enemy piece (not a king) can move only 1 square (a knight like a bishop, a pawn cannot capture). The fear fades after its move, for a pawn after ' + C.scaredPawnTurns + ' ' + en(C.scaredPawnTurns) + '. Then you must use another ability, and it ends your turn.'],
        fukashi: ['Невидима для врага, но блокирует ходы. Раскрывается, если рубит, даёт шах, ей грозит пешка или враг упирается в неё (ход врага не тратится).',
            'Invisible to the enemy, but it blocks moves. It is revealed when it captures, gives check, is threatened by a pawn, or the enemy runs into it (the enemy\'s move is not used).'],
        portals: ['Две связанные плитки: вставшая на портал фигура переносится на второй, а ход через портал продолжается из второго. Одновременно действуют две пары.',
            'Two linked tiles: a piece that steps on a portal is carried to the other one, and a move through a portal continues from the other. Two pairs can exist at once.'],
        ritual: ['Призрачная плитка: стоящая на ней фигура (своя или вражеская) прозрачна для ваших фигур: сквозь неё можно проходить и можно её рубить.',
            'A ghost tile: a piece standing on it (yours or the enemy\'s) is transparent to your pieces: they can pass through it and capture it.'],
        bumpuku: ['Бомба на союзной фигуре (не короле): на вашем ' + C.bumpukuTurns + '-м ходе после применения убивает всех в 3×3. Если фигуру срубят, бомба не взрывается. Ход не тратится.',
        'A bomb on an allied piece (not the king): on your ' + ord(C.bumpukuTurns) + ' turn after use it kills everything in 3×3. If the piece is captured, the bomb does not explode. Does not use your move.'],
        harvest: ['Можно рубить свои пешки: это даёт дополнительный ход (при шахе доп. хода нет, зато перезарядка способностей −1). После срабатывания Жатва уходит на перезарядку ' + C.harvestCooldown + ' ' + pl(C.harvestCooldown) + '.',
        'You can capture your own pawns: it gives an extra move (with check there is no extra move, but ability cooldowns drop by 1). After it triggers, Harvest goes on cooldown for ' + C.harvestCooldown + ' ' + en(C.harvestCooldown) + '.'],
        trap: ['Невидимый капкан: вставшая на него фигура (не король) пропускает следующие ' + C.trapTurns + ' ' + pl(C.trapTurns) + '.',
        'An invisible trap: a piece (not a king) that steps on it skips its next ' + C.trapTurns + ' ' + en(C.trapTurns) + '.'],
        generator: ['Плитки плюс и минус (сначала плюс, потом минус). Фигуры, стоящие и на плюсе, и на минусе, убивает разряд.',
            'Plus and minus tiles (plus first, then minus). Pieces standing on both a plus and a minus are killed by a discharge.'],
        groundhog: ['Одноразовая ловушка: вставшая фигура (не король) возвращается, откуда пришла. На пустой клетке скрыта и ход не тратит, на фигуре видна и тратит ход.',
            'A one-time trap: a piece (not a king) that steps on it returns to where it came from. On an empty square it is hidden and does not use your move; on a piece it is visible and uses your move.'],
        superposition: ['Одноразово: на клетку фигуры (не короля) можно встать, а она вернётся на клетку своего прошлого хода. Если там уже стоит другая фигура, её рубят.',
            'One-time: you can step onto the square of a piece (not a king), and it returns to the square of its previous move. If another piece is standing there, it is captured.'],
        banana: ['Скрытая кожура на свободной клетке с направлением: вставшая фигура (не король) съезжает на соседнюю клетку в эту сторону. Ход не тратится.',
            'A hidden peel on a free square with a direction: a piece (not a king) that steps on it slides to the neighboring square in that direction. Does not use your move.'],
        fog: ['Дым 3×3 вокруг выбранной клетки на ' + C.fogTurns + ' ваших ' + pl(C.fogTurns) + ': фигуры (не короли) в нём невидимы для врага. Ход не тратится.',
        'Smoke 3×3 around the chosen square for ' + C.fogTurns + ' of your ' + en(C.fogTurns) + ': pieces (not kings) in it are invisible to the enemy. Does not use your move.'],
        hatch: ['Люки на свободных клетках (первый раз сразу два, дальше по одному). Вставшая на люк фигура (не король) вылезает из другого люка на выбор ходящего.',
            'Hatches on free squares (two the first time, then one at a time). A piece (not a king) that steps on a hatch climbs out of another hatch of the mover\'s choice.'],
        hocus: ['Меняет местами две любые фигуры (кроме королей) в квадрате 5×5 вокруг первой. Ваш король не должен остаться под шахом.',
            'Swaps any two pieces (except kings) within a 5×5 square around the first one. Your king must not be left in check.'],
        assistant: ['Превращает фигуру (не короля) в зайца на ' + C.hareTurns + ' ' + pl(C.hareTurns) + ' её владельца. Заяц не рубит и ходит как ферзь, потом фигура возвращается.',
        'Turns a piece (not a king) into a hare for ' + C.hareTurns + ' of its owner\'s ' + en(C.hareTurns) + '. The hare cannot capture and moves like a queen, then the piece returns.'],
        assemble: ['Собираете робота на планшете; он появится на свободной клетке ваших первых двух горизонталей. Двойной клик по роботу покажет, как он ходит.',
            'You build a robot on the tablet; it appears on a free square of your first two ranks. Double-click a robot to see how it moves.'],
        charger: ['Плитка-зарядка: вставшая обычная фигура (не король) оглушается и пропускает ход. Первый вставший робот получает заряд на один бесплатный ход (без шаха и рубки), после чего плитка для роботов разряжена.',
            'A charger tile: an ordinary piece (not a king) that steps on it is stunned and skips a turn. The first robot to step on it gets a charge for one free move (no check, no capture), after which the tile is discharged for robots.'],
        turret: ['Собираете неподвижную турель на планшете; она появится на свободной клетке ваших первых трёх горизонталей. Двойной клик по турели покажет, как она стреляет.',
            'You build a stationary turret on the tablet; it appears on a free square of your first three ranks. Double-click a turret to see how it shoots.'],
        reprogram: ['Тратит ход. Перестраивает робота или радиус турели на планшете. Новые клетки и направления увеличивают перезарядку, убранные уменьшают (ниже базовой не опускается).',
            'Uses your move. Rebuilds a robot or a turret\'s radius on the tablet. New squares and directions raise the cooldown, removed ones lower it (never below the base).'],
        freeze: ['Любая фигура (кроме короля) на ' + C.freezeTurns + ' ' + pl(C.freezeTurns) + ' не ходит, её нельзя срубить, и магия на неё не действует.',
        'Any piece (except a king) cannot move for ' + C.freezeTurns + ' ' + en(C.freezeTurns) + ', cannot be captured, and magic does not affect it.'],
        jaws: ['Фигура на первых трёх горизонталях вашей стороны: ходит и рубит на 1 клетку по вертикали и горизонтали, живёт ' + C.jawsTurns + ' ваших ходов.',
        'A piece on the first three ranks of your side: moves and captures 1 square vertically and horizontally, lives for ' + C.jawsTurns + ' of your turns.'],
        blunder: ['Тайный колпак на вашей фигуре: ' + C.capTurns + ' ' + pl(C.capTurns) + ' врага она не рубит и не даёт шах. Срубивший её погибает.',
        'A secret hat on your piece: for ' + C.capTurns + ' enemy ' + en(C.capTurns) + ' it cannot capture or give check. Whoever captures it dies.'],
        prediction: ['Фигура (не король) получает предсказание: если ею не походят за ваши ' + C.predTurns + ' следующих ' + pl(C.predTurns) + ', она погибнет на ходе врага. Видно предсказание, но не видно, настоящее ли оно. Перезарядка скрыта. Ход не тратится.',
        'A piece (not a king) gets a prediction: if it is not moved during your next ' + C.predTurns + ' ' + en(C.predTurns) + ', it dies on the enemy\'s turn. The prediction is visible, but whether it is real is not. The cooldown is hidden. Does not use your move.'],
        charlatan: ['Фальшивое предсказание: выглядит как настоящее, но в конце ничего не происходит. Перезарядка скрыта. Ход не тратится.',
            'A fake prediction: it looks like a real one, but nothing happens at the end. The cooldown is hidden. Does not use your move.'],
        unlucky: ['Невидимая для врага ловушка на ' + C.unluckyTurns + ' ' + pl(C.unluckyTurns) + ' врага: вставшая на неё фигура получает настоящее предсказание. Если враг наступил в первые ' + C.omenRefreshTurns + ' ' + pl(C.omenRefreshTurns) + ', способность перезаряжается. Перезарядка скрыта. Ход не тратится.',
        'A trap invisible to the enemy for ' + C.unluckyTurns + ' enemy ' + en(C.unluckyTurns) + ': a piece that steps on it gets a real prediction. If the enemy steps on it during its first ' + C.omenRefreshTurns + ' ' + en(C.omenRefreshTurns) + ', the ability is recharged. The cooldown is hidden. Does not use your move.'],
        badomen: ['То же, что Невезучий ход, но предсказание фальшивое и перезаряжается своя способность. Перезарядка скрыта. Ход не тратится.',
            'The same as Unlucky Move, but the prediction is fake and this ability is the one recharged. The cooldown is hidden. Does not use your move.']
    };
    const add = {};
    Object.keys(SHORT).forEach(k => {
        const o = PASSIVES[k] || ABILITIES[k];
        if (!o) return;
        o.desc = SHORT[k][0];
        add[o.desc] = SHORT[k][1];
    });
    // подсказка при выборе цели для предсказания (теперь можно и на свою фигуру)
    add['🔮 Выберите фигуру (не короля): она получит предсказание на ' + C.predTurns + ' ' + pl(C.predTurns) + '. Враг видит его, но не знает, настоящее оно или нет. Ход не тратится.'] =
        '🔮 Choose a piece (not a king): it gets a prediction for ' + C.predTurns + ' ' + en(C.predTurns) + '. The enemy sees it but does not know whether it is real. Does not use your move.';
    add['😱 Скример применён: теперь нужно применить другую способность (она закончит ход), ходить фигурой нельзя.'] = '😱 Scream used: now you must use another ability (it ends your turn), you cannot move a piece.';
    add['🍀 Ловушка сработала в первые ходы: способность готова снова'] = '🍀 The trap went off early: the ability is ready again';
    Object.assign(EN, add);
})();

let PEEK_ON = true;      // кнопка Гадалки: видеть намерения врага или нет
try { PEEK_ON = localStorage.getItem('spellschess-peek') !== '0'; } catch (e) { /* по умолчанию включено */ }
document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-peek]');
    if (!b) return;
    PEEK_ON = !PEEK_ON;
    try { localStorage.setItem('spellschess-peek', PEEK_ON ? '1' : '0'); } catch (err) { /* без сохранения */ }
    if (G) render();
});

let LANG = 'ru';
try {
    const saved = localStorage.getItem('spellschess-lang');
    LANG = saved || (String(navigator.language || 'ru').toLowerCase().startsWith('ru') ? 'ru' : 'en');
} catch (e) { /* язык по умолчанию */ }
const CYR = /[А-Яа-яЁё]/;
let EN_RULES = null;
const escRe = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function tr(str) {
    if (LANG !== 'en' || typeof str !== 'string' || !CYR.test(str)) return str;
    if (EN[str] !== undefined) return EN[str];
    if (!EN_RULES) {
        EN_RULES = Object.keys(EN).sort((a, b) => b.length - a.length).map(k => {
            const pre = CYR.test(k[0]) ? '(?<![А-Яа-яЁё])' : '';
            const post = CYR.test(k[k.length - 1]) ? '(?![А-Яа-яЁё])' : '';
            return [new RegExp(pre + escRe(k) + post, 'g'), EN[k]];
        });
    }
    let out = str;
    for (const [re, to] of EN_RULES) out = out.replace(re, () => to);
    return out.replace(/(returns from [a-h][1-8]) on /g, '$1 to ');
}
const uiAlert = m => alert(tr(m));
const uiConfirm = m => confirm(tr(m));

// Перевод экрана: текстовые узлы и подсказки (title, placeholder); оригинал хранится, чтобы вернуть русский
const TR_ATTRS = ['title', 'placeholder'];
const noTr = n => { const el = n.nodeType === 1 ? n : n.parentElement; return !!(el && el.closest && el.closest('[data-notr]')); };

function translateNode(n) {
    if (LANG !== 'en' || !n) return;
    if (n.nodeType === 3) {
        if (CYR.test(n.nodeValue) && !noTr(n)) {
            const t = tr(n.nodeValue);
            if (t !== n.nodeValue) { n.__ru = n.nodeValue; n.nodeValue = t; }     // без лишних записей, иначе наблюдатель зациклится
        }
    } else if (n.nodeType === 1) {
        if (n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
        TR_ATTRS.forEach(a => {
            const v = n.getAttribute(a);
            if (v && CYR.test(v) && !noTr(n)) {
                const t = tr(v);
                if (t !== v) { (n.__ruAttr = n.__ruAttr || {})[a] = v; n.setAttribute(a, t); }
            }
        });
        n.childNodes.forEach(translateNode);
    }
}

function restoreNode(n) {
    if (!n) return;
    if (n.nodeType === 3) { if (n.__ru !== undefined) { n.nodeValue = n.__ru; delete n.__ru; } }
    else if (n.nodeType === 1) {
        if (n.__ruAttr) { Object.keys(n.__ruAttr).forEach(a => n.setAttribute(a, n.__ruAttr[a])); delete n.__ruAttr; }
        n.childNodes.forEach(restoreNode);
    }
}

function setLang(l) {
    restoreNode(document.body);
    LANG = l;
    try { localStorage.setItem('spellschess-lang', l); } catch (e) { /* без сохранения */ }
    if (document.documentElement) document.documentElement.lang = l;
    ['langSetup', 'btnLang'].forEach(id => { $('#' + id).textContent = l === 'ru' ? '🌐 English' : '🌐 Русский'; });
    buildSetup();
    renderThemePicker();
    renderChat();
    if (G) render();
    translateNode(document.body);
}

if (typeof MutationObserver !== 'undefined' && document.body) {
    new MutationObserver(recs => {
        if (LANG !== 'en') return;
        recs.forEach(r => {
            if (r.type === 'childList') r.addedNodes.forEach(translateNode);
            else if (r.type === 'characterData') translateNode(r.target);
            else if (r.type === 'attributes') translateNode(r.target);
        });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: TR_ATTRS });
}
['langSetup', 'btnLang'].forEach(id => $('#' + id).addEventListener('click', () => setLang(LANG === 'ru' ? 'en' : 'ru')));

/* ---------- Свои модельки фигур: положите картинки в папку pieces (wK.png, bQ.png и т. д.) ---------- */
(function detectPieceImages() {
    if (typeof Image === 'undefined') return;
    const names = ['wK', 'wQ', 'wR', 'wB', 'wN', 'wP', 'bK', 'bQ', 'bR', 'bB', 'bN', 'bP'];
    const exts = ['png', 'svg', 'webp'];
    const tryExt = i => {
        if (i >= exts.length) return;
        const im = new Image();
        im.onload = () => {
            names.forEach(n => document.documentElement.style.setProperty('--img-' + n, `url("pieces/${n}.${exts[i]}")`));
            if (document.body) document.body.classList.add('img-pieces');
        };
        im.onerror = () => tryExt(i + 1);
        im.src = 'pieces/wK.' + exts[i];
    };
    tryExt(0);
})();

['donateLobby', 'donateSetup', 'donateGame'].forEach(id => {
    const a = $('#' + id);
    if (DONATE_URL && !window.Capacitor) { a.href = DONATE_URL; a.classList.remove('hidden'); }
});
applyTheme(themeId);
buildSetup();
setLang(LANG);

// ===== Мобильная версия: строка статуса, нижняя панель и выезжающее окно «меню / журнал / чат» =====
(function () {
    const g = id => document.getElementById(id);
    const app = g('app'), st = g('status'), hi = g('hint'), ms = g('mStatus'), mh = g('mHint');
    const end = g('btnEnd'), mEnd = g('mEnd'), chat = g('chat');
    if (!app || !ms || !mh || !mEnd) return;

    const sync = () => {
        if (ms.textContent !== st.textContent) ms.textContent = st.textContent;
        const cls = 'm-status ' + st.className.replace('status', '').trim();
        if (ms.className !== cls) ms.className = cls;
        if (mh.textContent !== hi.textContent) mh.textContent = hi.textContent;
        mEnd.classList.toggle('hidden', end.classList.contains('hidden'));
        mEnd.disabled = end.disabled;
    };
    const obs = new MutationObserver(sync);
    [st, hi].forEach(n => obs.observe(n, { childList: true, characterData: true, subtree: true, attributes: true }));
    obs.observe(end, { attributes: true });
    sync();

    const openSheet = target => {
        app.classList.add('sheet-open');
        setChatUnread(false);
        setTimeout(() => { if (target) target.scrollIntoView({ block: 'start' }); else g('mClose').scrollIntoView({ block: 'start' }); }, 30);
    };
    const closeSheet = () => app.classList.remove('sheet-open');

    g('mMenu').addEventListener('click', () => openSheet(null));
    g('mClose').addEventListener('click', closeSheet);
    mEnd.addEventListener('click', () => end.click());
    app.addEventListener('click', e => { if (e.target === app) closeSheet(); });      // тап по затемнению закрывает окно
    ['btnDraw', 'btnResign', 'btnNew', 'btnExit'].forEach(id => g(id).addEventListener('click', closeSheet));
})();


// ===== Кнопки только для тех героев, что есть в партии =====
function syncHeroButtons() {
    if (!G) return;
    const has = h => G.hero.w === h || G.hero.b === h;
    const set = (id, on) => { const b = document.getElementById(id); if (b) b.classList.toggle('nohero', !on); };
    set('btnGhost', has('hypnotist'));                      // иллюзии Экстрасенса
    set('btnTraps', has('hunter') || has('jester'));        // капканы Охотника и скрытое Шута (кожура, колпак, предатель)
    set('btnInvis', has('samurai') || has('hypnotist') || has('magician'));    // невидимки Самурая и Экстрасенса («Ход — это ложь»)
    // «Завершить ход» (Архитектор) скрывает updateEndBtn()
}

// ===== Перемотка ходов: только просмотр, партию не меняет =====
const REW = { snaps: [], idx: -1, g: null, lastLen: -1, broken: false, fresh: false, undo: false };   // idx -1: показываем текущую позицию

// Запасная глубокая копия: пропускает функции и узлы страницы, понимает Set/Map и циклические ссылки
function softClone(v, seen = new WeakMap()) {
    if (v === null || typeof v !== 'object') return typeof v === 'function' ? undefined : v;
    if (typeof v.nodeType === 'number') return undefined;
    if (seen.has(v)) return seen.get(v);
    if (v instanceof Set) { const s = new Set(); seen.set(v, s); v.forEach(x => s.add(softClone(x, seen))); return s; }
    if (v instanceof Map) { const m = new Map(); seen.set(v, m); v.forEach((x, k) => m.set(k, softClone(x, seen))); return m; }
    if (Array.isArray(v)) { const a = []; seen.set(v, a); v.forEach(x => a.push(softClone(x, seen))); return a; }
    const o = {}; seen.set(v, o);
    Object.keys(v).forEach(k => { const x = softClone(v[k], seen); if (x !== undefined || v[k] === undefined) o[k] = x; });
    return o;
}
function takeSnap() {
    if (!G || REW.broken || !G.log) return;
    if (REW.g !== G || G.log.length < REW.lastLen) {
        let keep = -1;
        if (REW.undo && REW.snaps.length) {            // Мисклик: оставляем всё до отменённых ходов
            const want = G.log.length - 1;             // длина журнала до записи про мисклик
            for (let i = REW.snaps.length - 1; i >= 0; i--) if (REW.snaps[i].log.length === want) { keep = i; break; }
        }
        if (keep >= 0) { REW.snaps.length = keep + 1; REW.lastLen = REW.snaps[keep].log.length; REW.idx = Math.min(REW.idx, keep); REW.g = G; }
        else { REW.snaps = []; REW.idx = -1; REW.g = G; REW.lastLen = -1; REW.fresh = false; }   // новая партия
        REW.undo = false;
    }
    if (G.log.length === REW.lastLen) return;
    if (REPLAY_REC) REPLAY.pfx.push(...(G.fx || []).map(x => ({ ...x })));      // эффекты на клетках (взрыв, воскрешение, дым) для повтора
    try {
        const { log, ...rest } = G;
        let snap;
        try { snap = structuredClone(rest); } catch (e1) { snap = softClone(rest); }      // в онлайн-партии в состоянии может оказаться то, что structuredClone не берёт
        snap.log = log.slice();
        snap.sel = null; snap.moves = []; snap.mode = null; snap.fx = [];
        if (REPLAY_REC) { snap.rfx = REPLAY.pfx; REPLAY.pfx = []; }
        REW.snaps.push(snap);
        REW.lastLen = G.log.length;
        if (REW.idx >= 0) REW.fresh = true;      // пока смотрели прошлое, в партии появился новый ход
    } catch (e) { REW.broken = true; }
}

const viewWrap = fn => function (...a) {
    const snap = REW.idx >= 0 ? REW.snaps[REW.idx] : null;
    if (snap && G !== snap) {
        const real = G;
        G = snap;
        try { return fn.apply(this, a); } finally { G = real; }
    }
    return fn.apply(this, a);
};
const _render = render;
render = function () {
    if (G) takeSnap();      // снимки делаем всегда, в том числе пока смотрим прошлое
    viewWrap(_render).call(this);
    syncHeroButtons();
    updateRewindUI();
};
renderPanels = viewWrap(renderPanels);
renderBoard = viewWrap(renderBoard);
renderStatus = viewWrap(renderStatus);
renderLog = viewWrap(renderLog);
updateEndBtn = viewWrap(updateEndBtn);

function rewindTo(i) {
    const last = REW.snaps.length - 1;
    if (last < 0) return;
    const cur = REW.idx < 0 ? last : REW.idx;
    i = Math.max(0, Math.min(last, i));
    const ev = REPLAY.on && i === cur + 1 && REPLAY.ev[i] ? REPLAY.ev[i] : null;      // шаг на один ход вперёд: показываем звуки и анимации этого хода
    let tomato = null;
    if (ev) {
        const tgt = i === last ? G : REW.snaps[i];
        tgt.fx = (REW.snaps[i].rfx || []).map(x => ({ ...x }));
        ev.forEach(e => {
            if (e.k === 'anim') { if (ANIM.board) ANIMQ.push({ ...e.a }); }
            else if (e.k === 'tomato' && ANIM.board) tomato = tomatoPrepare(e.col, e.en, e.key);
        });
    }
    REW.idx = i === last ? -1 : i;
    if (REW.idx < 0) REW.fresh = false;
    render();
    if (ev) {
        ev.forEach(e => {
            if (e.k === 'sfx') { if (e.delay > 0) setTimeout(() => sfx(e.key), e.delay * 1000); else sfx(e.key); }
            else if (e.k === 'banner') abilityBanner(e.key);
        });
        if (tomato) tomatoFly(tomato);
    }
}
function rewindStep(d) {
    const last = REW.snaps.length - 1;
    const cur = REW.idx < 0 ? last : REW.idx;
    rewindTo(cur + d);
}

function updateRewindUI() {
    const box = document.getElementById('rewind');
    if (!box) return;
    const n = REW.snaps.length, last = n - 1;
    const cur = REW.idx < 0 ? last : REW.idx;
    box.classList.toggle('hidden', REW.broken || n < 2);
    document.getElementById('app').classList.toggle('viewing', REW.idx >= 0);
    document.getElementById('rwLabel').textContent = Math.max(cur, 0) + ' / ' + Math.max(last, 0);
    document.getElementById('rwStart').disabled = cur <= 0;
    document.getElementById('rwPrev').disabled = cur <= 0;
    document.getElementById('rwNext').disabled = cur >= last;
    document.getElementById('rwEnd').disabled = cur >= last;
    document.getElementById('rwEnd').classList.toggle('glow', REW.fresh && REW.idx >= 0);      // подсветка кнопки «к текущей позиции»
}

document.getElementById('rwStart').addEventListener('click', () => rewindTo(0));
document.getElementById('rwPrev').addEventListener('click', () => rewindStep(-1));
document.getElementById('rwNext').addEventListener('click', () => rewindStep(1));
document.getElementById('rwEnd').addEventListener('click', () => rewindTo(REW.snaps.length - 1));

// Пока смотрим прошлое, доска и панели героев не реагируют на нажатия
document.addEventListener('click', e => {
    if (REW.idx >= 0 && e.target.closest && e.target.closest('#board, .panel, #btnEnd, #mEnd')) { e.stopPropagation(); e.preventDefault(); }
}, true);
document.addEventListener('keydown', e => {
    if (!G || document.getElementById('app').classList.contains('hidden')) return;
    const typing = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA');
    if (typing) return;
    if (e.key === 'ArrowLeft') { rewindStep(-1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { rewindStep(1); e.preventDefault(); }
    else if (e.key === 'Escape' && REW.idx >= 0) { e.stopImmediatePropagation(); rewindTo(REW.snaps.length - 1); }
}, true);


// ===== Телефон: описание способности по долгому нажатию =====
(function () {
    let timer = null, tip = null, suppress = false, hideT = null;
    const hideTip = () => { if (tip) { tip.remove(); tip = null; } clearTimeout(hideT); };
    const showTip = btn => {
        hideTip();
        const nameEl = btn.querySelector('.ab-name');
        const title = btn.getAttribute('title') || '';
        const head = nameEl ? nameEl.textContent.trim() : '';
        tip = document.createElement('div');
        tip.className = 'ab-tip';
        tip.setAttribute('data-notr', '');
        tip.innerHTML = (head ? '<b></b><br>' : '') + '<span></span>';
        if (head) tip.querySelector('b').textContent = head;
        tip.querySelector('span').textContent = title;
        document.body.appendChild(tip);
        hideT = setTimeout(hideTip, 6000);
    };
    const buttonAt = (panel, x, y) => Array.from(panel.querySelectorAll('.ab, .passive')).find(b => {
        const r = b.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    });
    document.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'touch') return;
        const panel = e.target.closest && e.target.closest('.panel');
        if (!tip || !(e.target.closest && e.target.closest('.ab-tip'))) hideTip();
        if (!panel) return;
        const btn = buttonAt(panel, e.clientX, e.clientY);
        if (!btn) return;
        clearTimeout(timer);
        timer = setTimeout(() => { suppress = true; showTip(btn); if (navigator.vibrate) navigator.vibrate(15); }, 450);
    });
    const cancel = () => clearTimeout(timer);
    document.addEventListener('pointerup', () => { cancel(); if (suppress) setTimeout(() => { suppress = false; }, 400); });
    document.addEventListener('pointercancel', cancel);
    document.addEventListener('pointermove', e => { if (e.pointerType === 'touch' && Math.abs(e.movementX) + Math.abs(e.movementY) > 6) cancel(); });
    // после долгого нажатия отпускание не должно срабатывать как обычный клик
    document.addEventListener('click', e => { if (suppress) { e.stopPropagation(); e.preventDefault(); suppress = false; } }, true);
    document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('.panel')) e.preventDefault(); });
})();


// ===== Подтверждение хода кнопкой (включается кнопкой ✅, по умолчанию выключено) =====
const CONFIRM = { on: false, pend: null };
try { CONFIRM.on = localStorage.getItem('sc_confirm') === '1'; } catch (e) { }

// Клик по клетке «завершает» действие: ход фигуры или выбор цели способности (выбор своей фигуры для способности не в счёт)
function needsConfirm(r, c) {
    if (!G || G.over) return false;
    if (G.pairStep) return !!(G.sel && G.moves.some(m => m.tr === r && m.tc === c));
    if (G.mode) {
        const m = G.mode;
        if (STAGED.includes(m.type) && m.stage === 'piece') return false;
        return !!(m.cells && m.cells.some(x => x[0] === r && x[1] === c));
    }
    return !!(G.sel && G.moves.some(m => m.tr === r && m.tc === c));
}

function updateConfirmUI() {
    if (CONFIRM.pend && (!G || G.over || REW.idx >= 0 || !needsConfirm(CONFIRM.pend.r, CONFIRM.pend.c))) CONFIRM.pend = null;
    const btn = document.getElementById('btnConfirm');
    if (btn) { btn.classList.toggle('off', !CONFIRM.on); btn.title = CONFIRM.on ? 'Подтверждение хода кнопкой: включено' : 'Подтверждение хода кнопкой: выключено'; }
    const app = document.getElementById('app');
    app.classList.toggle('confirm-pending', !!CONFIRM.pend);
    document.querySelectorAll('#board .cell.pending').forEach(el => el.classList.remove('pending'));
    if (CONFIRM.pend) {
        const el = document.querySelector(`#board .cell[data-r="${CONFIRM.pend.r}"][data-c="${CONFIRM.pend.c}"]`);
        if (el) el.classList.add('pending');
    }
}
const _renderConfirm = render;
render = function () { _renderConfirm.call(this); updateConfirmUI(); };

document.getElementById('btnConfirm').addEventListener('click', () => {
    CONFIRM.on = !CONFIRM.on;
    try { localStorage.setItem('sc_confirm', CONFIRM.on ? '1' : '0'); } catch (e) { }
    CONFIRM.pend = null;
    if (G) render(); else updateConfirmUI();
});
document.getElementById('cfOk').addEventListener('click', () => {
    const p = CONFIRM.pend;
    CONFIRM.pend = null;
    if (!p || !G || G.over) { if (G) render(); return; }
    netDo({ t: 'cell', r: p.r, c: p.c });
});
document.getElementById('cfNo').addEventListener('click', () => { CONFIRM.pend = null; render(); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && CONFIRM.pend) { e.stopImmediatePropagation(); CONFIRM.pend = null; render(); }
}, true);
updateConfirmUI();


// =====================================================================
//  ВРЕМЯ ПАРТИИ: выбор в лобби, шахматные часы, подбор соперника по времени
// =====================================================================
const L = (ru, en) => (LANG === 'en' ? en : ru);
const clampInt = (v, a, b) => Math.max(a, Math.min(b, parseInt(v, 10) || 0));
const MODES = { bullet: { name: 'Пуля', en: 'Bullet', min: 1 }, blitz: { name: 'Блиц', en: 'Blitz', min: 5 }, rapid: { name: 'Рапид', en: 'Rapid', min: 15 }, classic: { name: 'Классика', en: 'Classical', min: 30 } };
const modeName = k => (MODES[k] ? L(MODES[k].name, MODES[k].en) : '');
const PRESETS = { bullet: { min: 1, inc: 0 }, blitz: { min: 5, inc: 0 }, rapid: { min: 15, inc: 0 }, classic: { min: 30, inc: 0 }, none: { min: 0, inc: 0 } };
// Время всегда считается на каждого игрока: min — минут (0 = без лимита), inc — секунд добавки после каждого хода
const ROOMSET = { min: 15, inc: 0 }, LOCALSET = { min: 15, inc: 0 };
try { const s = JSON.parse(localStorage.getItem('sc_times') || '{}'); if (s.room) Object.assign(ROOMSET, s.room); if (s.local) Object.assign(LOCALSET, s.local); } catch (e) { }
[ROOMSET, LOCALSET].forEach(o => { o.min = clampInt(o.min, 0, 180); o.inc = clampInt(o.inc, 0, 60); });
const saveTimes = () => { try { localStorage.setItem('sc_times', JSON.stringify({ room: ROOMSET, local: LOCALSET })); } catch (e) { } };
const fmtTime = (min, inc) => (min > 0
    ? L(`${min} мин на игрока`, `${min} min per player`) + (inc > 0 ? L(` + ${inc} с за ход`, ` + ${inc} s per move`) : '')
    : L('без лимита времени', 'no time limit'));

// Выбор времени: пять готовых вариантов или своё время и добавка за ход
function timePicker(root, st, onChange) {
    const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
    root.textContent = '';
    root.classList.add('time-pick');
    const seg = mk('div', 'tp-presets'), btns = {};
    [['bullet', 'Пуля', '1 мин'], ['blitz', 'Блиц', '5 мин'], ['rapid', 'Рапид', '15 мин'], ['classic', 'Классика', '30 мин'], ['none', 'Без времени', '']].forEach(([k, n, sub]) => {
        const b = mk('button'); b.dataset.p = k; b.append(mk('b', '', n)); if (sub) b.append(mk('span', '', sub));
        seg.appendChild(b); btns[k] = b;
    });
    const row = mk('div', 'tp-custom');
    const l1 = mk('label', '', 'Минут на игрока'), i1 = mk('input');
    const l2 = mk('label', '', 'Добавка за ход, сек'), i2 = mk('input');
    [[i1, 180], [i2, 60]].forEach(([inp, mx]) => { inp.type = 'number'; inp.min = 0; inp.max = mx; inp.inputMode = 'numeric'; });
    l1.appendChild(i1); l2.appendChild(i2); row.append(l1, l2);
    const sum = mk('div', 'tp-sum'); sum.setAttribute('data-notr', '');
    root.append(seg, row, sum);
    const paintLight = () => {
        const p = Object.keys(PRESETS).find(k => PRESETS[k].min === st.min && PRESETS[k].inc === st.inc);
        Object.entries(btns).forEach(([k, b]) => b.classList.toggle('on', k === p));
        sum.textContent = fmtTime(st.min, st.inc);
    };
    const paint = () => { i1.value = st.min; i2.value = st.inc; paintLight(); };
    seg.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        st.min = PRESETS[b.dataset.p].min; st.inc = PRESETS[b.dataset.p].inc;
        paint(); onChange();
    });
    i1.addEventListener('input', () => { st.min = clampInt(i1.value, 0, 180); paintLight(); onChange(); });
    i2.addEventListener('input', () => { st.inc = clampInt(i2.value, 0, 60); paintLight(); onChange(); });
    paint();
}

// После соединения хозяин сообщает гостю время, добавку и режим партии
function tcOnOpen() {
    if (NET.host) netSend({ t: 'tc', min: NET.tc || 0, inc: NET.inc || 0, rated: !!NET.rated, mode: NET.mode || null, fischer: !!NET.fischer, custom: !!NET.custom, hostColor: NET.hostColor || 'w' });
    updateSetupTc();
}
const _netRecvTc = netRecv;
netRecv = function (m) {
    if (m && m.t === 'tc') { if (!NET.host) { NET.tc = m.min | 0; NET.inc = m.inc | 0; NET.rated = !!m.rated; NET.mode = MODES[m.mode] ? m.mode : null; NET.fischer = !!m.fischer; NET.custom = !!m.custom; NET.hostColor = m.hostColor === 'b' ? 'b' : 'w'; NET.me = other(NET.hostColor); if (!$('#setup').classList.contains('hidden')) buildSetup(); updateSetupTc(); } return; }
    if (m && m.t === 'flag') { if (m.side === other(NET.me)) flagSide(m.side, !!m.opening); return; }
    _netRecvTc(m);
};
function curTc() {
    if (NET.on) return typeof NET.tc === 'number' ? NET.tc : null;     // null: ещё не определено
    return LOCALSET.min;
}
const curInc = () => (NET.on ? (NET.inc | 0) : LOCALSET.inc);
function updateSetupTc() {
    const el = document.getElementById('setupTc');
    if (!el) return;
    const tc = curTc();
    el.classList.remove('hidden');
    let txt = tc === null ? L('Время партии: определится, когда подключится соперник.', 'Game time: will be set when your opponent connects.') : L('Время партии: ', 'Game time: ') + fmtTime(tc, curInc()) + '.';
    if (NET.on && tc !== null) txt += NET.rated ? L(` Рейтинговая партия, режим «${modeName(NET.mode)}».`, ` Rated game, ${modeName(NET.mode)} mode.`) : L(' Дружеская партия: рейтинг не меняется.', ' Friendly game: rating does not change.');
    if (NET.on && NET.custom) txt += L(' Режим: своя доска из редактора.', ' Mode: custom board from the editor.');
    if (NET.on && NET.fischer) txt += L(' Режим: шахматы Фишера (случайная расстановка).', ' Mode: Fischer random chess.');
    el.textContent = txt;
}
const _openSetupTc = openSetup;
openSetup = function () { _openSetupTc.apply(this, arguments); updateSetupTc(); };

// ---------- часы ----------
let CLOCK = { on: false, left: { w: 0, b: 0 }, last: 0, grace: 0 };
function fmtClock(sec) {
    sec = Math.max(0, Math.ceil(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), x = sec % 60;
    const p = n => String(n).padStart(2, '0');
    return h ? `${h}:${p(m)}:${p(x)}` : `${p(m)}:${p(x)}`;
}
// Пока игрок не сделал свой первый ход, идёт особое время на первый ход, а основные часы стоят
function inOpening(side) {
    return !!(CLOCK.on && CLOCK.open && G && !G.over && !((G.done && G.done[side]) > 0));
}
const clockText = side => (inOpening(side) ? '♟ ' + fmtClock(CLOCK.open[side]) : fmtClock(CLOCK.left[side]));
function clockHTML(col) {
    if (!CLOCK.on) return '';
    return `<span class="clock${inOpening(col) ? ' opening' : ''}" data-clock="${col}" data-notr>${clockText(col)}</span>`;
}
function initClock() {
    const tc = curTc() || 0;
    CLOCK = { on: tc > 0, left: { w: tc * 60, b: tc * 60 }, open: { w: CONFIG.openingSeconds, b: CONFIG.openingSeconds }, inc: curInc(), prev: G ? G.turn : 'w', last: performance.now(), grace: 0 };
    if (G) render();
}
const _startGameTc = startGame;
startGame = function () { _startGameTc.apply(this, arguments); initClock(); };

function flagSide(side, opening) {
    if (!G || G.over) return;
    if (opening) {      // не успел сделать первый ход за особое время
        CLOCK.open[side] = 0;
        G.over = { winner: other(side), title: 'Нет первого хода', text: L(`${colorName(side)} не сделали первый ход за ${Math.round(CONFIG.openingSeconds / 60 * 10) / 10} мин. ${colorName(other(side))} побеждают.`, `${colorName(side)} did not make the first move in time. ${colorName(other(side))} win.`) };
        render(); showGameOver();
        return;
    }
    CLOCK.left[side] = 0;
    G.over = { winner: other(side), title: 'Время вышло', text: `${colorName(other(side))} побеждают по времени.` };
    render(); showGameOver();
}
function paintClocks() {
    document.querySelectorAll('.clock[data-clock]').forEach(el => {
        const side = el.dataset.clock, op = inOpening(side), t = op ? CLOCK.open[side] : CLOCK.left[side];
        const txt = clockText(side);
        if (el.textContent !== txt) el.textContent = txt;
        el.classList.toggle('running', !!G && !G.over && G.turn === side);
        el.classList.toggle('opening', op);
        el.classList.toggle('low', t < 30);
    });
}
setInterval(() => {
    const now = performance.now();
    const dt = (now - CLOCK.last) / 1000;
    CLOCK.last = now;
    if (!CLOCK.on || !G || G.over || INTRO.on || document.getElementById('app').classList.contains('hidden')) return;      // во время заставки VS время не идёт
    const side = G.turn;
    const opening = inOpening(side);                      // до первого хода идёт особое время, основное стоит
    const pool = opening ? CLOCK.open : CLOCK.left;
    pool[side] = Math.max(0, pool[side] - dt);
    paintClocks();
    if (pool[side] > 0) { CLOCK.grace = 0; return; }
    if (!NET.on || side === NET.me) {                     // своё время вышло: сообщаем сопернику
        if (NET.on) netSend({ t: 'flag', side, opening });
        flagSide(side, opening);
    } else {                                              // время соперника: ждём его сообщения, иначе засчитываем сами
        if (!CLOCK.grace) CLOCK.grace = now + 5000;
        else if (now > CLOCK.grace) flagSide(side, opening);
    }
}, 200);
const _renderClock = render;
render = function () {
    // когда ход перешёл к другому, предыдущему игроку добавляется время за ход
    if (CLOCK.on && G && !G.over && CLOCK.prev && G.turn !== CLOCK.prev && G.done && G.done[CLOCK.prev] > 1) CLOCK.left[CLOCK.prev] += CLOCK.inc || 0;      // за первый ход добавки нет: он шёл на особом времени
    if (G && CLOCK.on) CLOCK.prev = G.turn;
    _renderClock.call(this); paintClocks();
    saveResume();      // запоминаем онлайн-партию, чтобы в неё можно было вернуться после закрытия приложения
};


// ===== Заставка в начале партии: карточки героев с никами выезжают друг против друга, между ними VS, потом карточки улетают =====
const INTRO = { on: false };
function vsCardHTML(col) {
    const hk = G.hero[col], h = HEROES[hk] || { icon: '♟', name: '', tag: '' };
    const cos = panelCos(col);
    let nick = '', ava = '';
    if (NET.on) {
        if (col === NET.me) { if (ACC.profile) { nick = ACC.profile.nick; ava = ACC.profile.avatar; } }
        else if (NET.oppNick) { nick = NET.oppNick; ava = NET.oppAvatar; }
    }
    const cls = `panel h-${hk}${cos.frame ? ' fr-' + cos.frame : ''}${cos.bg ? ' bg-' + cos.bg : ''}`;
    const you = NET.on && col === NET.me ? `<div class="vs-you">${L('ВЫ', 'YOU')}</div>` : '';
    return `<div class="vs-wrap ${col === (NET.on ? NET.me : (BOT.on ? other(BOT.side) : 'w')) ? 'vs-l' : 'vs-r'}"><div class="vs-card ${cls}">${you}<div class="vs-side">${colorName(col)}</div><div class="vs-icon">${h.icon}</div><div class="vs-hero">${h.name}</div><div class="vs-tag">${h.tag || ''}</div>${nick ? `<div class="vs-nick" data-notr><span class="pn-ava">${avaHTML(ava)}</span><span class="pn-name${nickCls(cos.nc)}"${nickStyle(cos.nc)}>${escH(nick)}</span></div>` : ''}</div></div>`;
}
function playVsIntro() {
    if (!G || REPLAY.on) return;
    if (G.hero.w === 'none' && G.hero.b === 'none') return;      // обычные шахматы без героев: показывать нечего
    const old = document.getElementById('vsIntro'); if (old) old.remove();
    const full = ANIM.board !== false, left = NET.on ? NET.me : (BOT.on ? other(BOT.side) : 'w');
    const ov = document.createElement('div');
    ov.id = 'vsIntro'; ov.className = 'vs-ov' + (full ? '' : ' calm');
    ov.innerHTML = vsCardHTML(left) + `<div class="vs-mid"><div class="vs-ring"></div><div class="vs-vs">VS</div></div>` + vsCardHTML(other(left)) + '<div class="vs-flash"></div>';
    document.body.appendChild(ov);
    translateNode(ov);
    INTRO.on = true;
    const t0 = performance.now();
    let gone = false;
    const out = () => {
        if (gone) return; gone = true;
        ov.classList.add('out');
        setTimeout(() => { ov.remove(); INTRO.on = false; CLOCK.last = performance.now(); }, full ? 850 : 450);
    };
    setTimeout(() => { try { sfx('boom'); } catch (e) { } }, full ? 600 : 100);
    setTimeout(out, full ? 2900 : 1300);
    ov.addEventListener('click', () => { if (performance.now() - t0 > 1500) out(); });      // нажатием можно пропустить, когда карточки уже показались
}

// ===== Чат: на компьютере под правой рамкой героя, на телефоне внутри выезжающего меню =====
(function () {
    const g = id => document.getElementById(id);
    const chat = g('chat'), app = g('app'), log = g('log');
    if (!chat || !app || !log) return;
    const side = app.querySelector('.side-col'), logTitle = log.previousElementSibling;
    const mq = window.matchMedia('(max-width: 760px), (any-pointer: coarse) and (min-width: 761px) and (max-width: 1400px) and (min-height: 480px), (any-pointer: coarse) and (orientation: landscape) and (max-height: 479px)');
    const place = () => {
        if (mq.matches) { if (chat.parentElement !== side) side.insertBefore(chat, logTitle); }
        else if (chat.parentElement !== app) app.insertBefore(chat, side);
    };
    if (mq.addEventListener) mq.addEventListener('change', place); else mq.addListener(place);
    place();
})();


// Внутри подбора целей и выбора клетки вражеская невидимка выглядит как свободная клетка
const _abilityCellsV = abilityCells;
abilityCells = function (key, col, t, first) {
    const prev = VIEWER;
    VIEWER = col;
    try { return JESTER_KEYS.includes(key) ? jesterCells(key, col) : MAGI_KEYS.includes(key) ? magiCells(key, col, first) : ENG_KEYS.includes(key) ? engCells(key, col) : _abilityCellsV.apply(this, arguments); } finally { VIEWER = prev; }
};
const _onModeCellV = onModeCell;
onModeCell = function () {
    const prev = VIEWER;
    VIEWER = G.turn;
    try { return _onModeCellV.apply(this, arguments); } finally { VIEWER = prev; }
};




// =====================================================================
//  ШУТ
// =====================================================================
// Предательством можно пользоваться только после определённого хода врага
const betrayReady = col => !!(G && G.done && (G.done[other(col)] || 0) >= CONFIG.betrayAfter);
const jesterSees = side => !!side && showTraps && (viewerSide() ? side === viewerSide() : side === G.turn);      // скрытые вещи Шута видит только он

// Фигура ходит как своя за Шута: на время подсчёта ходов её цвет подменяется
const asJester = (p, col, fn) => fn();      // предательской фигурой ходить нельзя: её можно только перевести на свою сторону
const _selectableMovesJ = selectableMoves;
selectableMoves = function (r, c) { return asJester(G.board[r][c], G.turn, () => _selectableMovesJ(r, c)); };

// ---------- Принцесса ----------
// Мирный пакт: игрок выбрал число ходов, перемирие идёт его ход и ход врага (по 2 хода на каждый выбранный)
function doPact(n) {
    const m = G.mode;
    if (!m || m.type !== 'pact' || !(n >= 1 && n <= 3)) return;
    if (G.pact && G.pact.plies > 0) { cancelAbilityMode(); return; }
    const A = ABILITIES.pact;
    G.pact = { by: G.turn, plies: n * 2 };
    sfx('choir');
    finishAbility('pact', `${A.icon} ${A.name}: по указанию принцессы между фигурами перемирие на ${n} ${plural(n)} (рубить и ставить шах нельзя)`);
}
// Во время перемирия фигуры не рубят и не создают шахи (как фигура в колпаке)
const _pseudoMovesPact = pseudoMoves;
pseudoMoves = function (b, r, c) {
    const mv = _pseudoMovesPact(b, r, c);
    if (typeof G === 'undefined' || !G || !G.pact || !(G.pact.plies > 0)) return mv;
    const p = b[r][c];
    if (!p) return mv;
    return mv.filter(m => {
        if (m.ep) return false;
        const t = b[m.tr][m.tc];
        if (t && t.c !== p.c && !t.ghost) return false;
        return !givesCheck(b, m);
    });
};
// Стокгольмский синдром: враг, давший шах нашему королю, очаровывается на +10%
function stockholmHit(col) {
    const kp = findKing(G.board, col);
    if (!kp) return;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (!p || p.c === col || p.ghost || p.invis || p.t === 'k' || kSafe(p) || magicProof(G.board, r, c, col, true)) continue;
        if (!attackSquares(G.board, r, c).some(([x, y]) => x === kp[0] && y === kp[1])) continue;
        p.charm = Math.min(100, (p.charm | 0) + CONFIG.stockholmPct);
        G.fx.push({ r, c, type: 'hypno' });
        addLog(col, `${PASSIVES.stockholm.icon} ${PASSIVES.stockholm.name}: ${pieceSym(p)} ${sqName(r, c)} дала шах и очарована на ${p.charm}%`);
    }
}
// Можно ли перевести очарованную фигуру на свою сторону (тратит ход, под шахом нельзя)
function canStockholm(col, r, c) {
    if (G.over || G.bonus || G.pairStep || G.pendingPromo || (G.forced && G.forced.length) || G.archUsed || G.check) return false;
    const p = G.board[r][c];
    if (!p || p.c === col || G.hero[col] !== 'princess' || p.ghost || p.invis || p.orig || kSafe(p) || (p.charm | 0) < CONFIG.charmFull) return false;
    if (magicProof(G.board, r, c, col, true)) return false;
    const nb = cloneBoard(G.board);
    nb[r][c].c = col;
    delete nb[r][c].charm;
    return safeAfter(nb, col);
}
function doStockholm(r, c) {
    const col = G.turn, p = G.board[r][c];
    if (!p || !canStockholm(col, r, c)) { G.sel = null; G.moves = []; render(); return; }
    p.c = col; delete p.charm;
    G.fx.push({ r, c, type: 'hypno' });
    sfx('hypno');
    G.last = null; G.sel = null; G.moves = []; G.mode = null; G.ep = null;
    addLog(col, `${PASSIVES.stockholm.icon} ${PASSIVES.stockholm.name}: ${pieceSym(p)} ${sqName(r, c)} переходит на сторону Принцессы`);
    endTurn();
}
// Свиток Мирного пакта: игрок выбирает, на сколько ходов перемирие
function syncPactDialog() {
    if (typeof document === 'undefined') return;
    const want = !!(G && !G.over && G.mode && G.mode.type === 'pact' && isActor());
    let el = document.getElementById('pactDlg');
    if (!want) { if (el) el.remove(); return; }
    if (el) return;
    el = document.createElement('div');
    el.id = 'pactDlg';
    el.className = 'pact-dlg';
    el.innerHTML = `<div class="pact-scroll"><div class="pact-title">📜 ${L('Мирный пакт', 'Peace Pact')}</div>`
        + `<p>${L('По указанию принцессы между фигурами перемирие на', 'By the princess\u2019s decree, the pieces are at peace for')} <b>…</b> ${L('хода. Рубить и ставить шах нельзя.', 'turns. No captures and no checks.')}</p>`
        + `<div class="pact-btns"><button data-n="1">1 ${L('ход', 'turn')}</button><button data-n="2">2 ${L('хода', 'turns')}</button><button data-n="3">3 ${L('хода', 'turns')}</button></div>`
        + `<button class="pact-cancel" data-cancel>${L('Отмена', 'Cancel')}</button></div>`;
    el.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.dataset.n) netDo({ t: 'pact', n: +b.dataset.n }); else netDo({ t: 'esc' });
    });
    document.body.appendChild(el);
}

// Фигура в колпаке не рубит и не создаёт шахи
const _pseudoMovesJ = pseudoMoves;
pseudoMoves = function (b, r, c) {
    const mv = _pseudoMovesJ(b, r, c), p = b[r][c];
    if (!p || !(p.cap > 0)) return mv;
    return mv.filter(m => {
        if (m.ep) return false;
        const t = b[m.tr][m.tc];
        if (t && t.c !== p.c && !t.ghost) return false;
        return !givesCheck(b, m);
    });
};

const JESTER_KEYS = ['blunder', 'banana', 'jaws', 'tomato', 'pretense'];
function jesterCells(key, col) {
    const b = G.board, cells = [];
    if (key === 'blunder') {
        if (!safeAfter(cloneBoard(b), col)) return cells;      // под шахом колпак не спасает короля, а ход тратит: нельзя
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === col && !p.ghost && !kSafe(p) && p.t !== 'j' && !(p.cap > 0)) cells.push([r, c]);
        }
    } else if (key === 'banana') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if (isFreeCell(r, c)) cells.push([r, c]);      // чужая скрытая кожура или капкан не мешают: новая ляжет поверх
        }
    } else if (key === 'jaws') {
        ownThree(col).forEach(r => {
            for (let c = 0; c < N; c++) {
                if (!isEmptyCell(r, c)) continue;
                const nb = cloneBoard(b);
                nb[r][c] = { ...mk('j', col), moved: true };
                bananaSlideOnBoard(nb, r, c, col);      // поставленные на свою кожуру челюсти съедут: учитываем это
                if (safeAfter(nb, col)) cells.push([r, c]);
            }
        });
    } else if (key === 'tomato') {
        if (HEROES[G.hero[other(col)]].abilities.some(k => !(G.disabled[other(col)][k] > 0))) cells.push([0, 0]);      // цель выбирается кнопкой в панели врага
    } else if (key === 'pretense') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c !== col && !p.ghost && !p.invis && (p.t === 'b' || p.t === 'n') && !p.betray) cells.push([r, c]);
        }
    }
    return cells;
}

// Предательство: можно ли сейчас перевести фигуру на свою сторону (ход потратится, король не должен остаться под шахом)
function canBetray(col, r, c) {
    if (G.over || G.bonus || G.pairStep || G.pendingPromo || (G.forced && G.forced.length) || G.archUsed) return false;
    const p = G.board[r][c];
    if (!p || p.betray !== col || p.c === col || !betrayReady(col)) return false;
    const nb = cloneBoard(G.board);
    nb[r][c].c = col;
    return safeAfter(nb, col);
}

function doBetray(r, c) {
    const col = G.turn, p = G.board[r][c];
    if (!p || !canBetray(col, r, c)) { G.sel = null; G.moves = []; render(); return; }
    p.c = col; delete p.betray;
    G.fx.push({ r, c, type: 'hypno' });
    sfx('hypno');
    G.last = null; G.sel = null; G.moves = []; G.mode = null; G.ep = null;
    addLog(col, `🃏 Предательство: ${pieceSym(p)} ${sqName(r, c)} переходит на сторону Шута`);
    endTurn();
}

// Притворство: перед первым ходом Шут обязан тайно выбрать предателя
function startPretenseIfNeeded(c) {
    if (!G.pretense || G.pretense[c] !== 'pending') return;
    const cells = jesterCells('pretense', c);
    if (!cells.length) { G.pretense[c] = 'done'; return; }
    G.sel = null; G.moves = [];
    G.mode = { type: 'pretense', locked: true, cells };
}

function placeBanana(from, to) {
    const col = G.turn, cdKey = (G.mode && G.mode.via) || 'banana';
    G.bananas = G.bananas.filter(x => !(x.r === from[0] && x.c === from[1]));      // одинаковые ловушки: действует последняя
    G.bananas.push({ r: from[0], c: from[1], owner: col, dir: [to[0] - from[0], to[1] - from[1]] });
    G.cd[col][cdKey] = cdOf(col, cdKey);
    G.lastAb[col] = 'banana';
    abilityBanner('banana');
    sfx('trap');
    addLog(col, '🍌 Банановая кожура: ловушка установлена (место скрыто, ход не потрачен)');
    G.mode = null; G.sel = null; G.moves = [];
    render();
}

// Фигура (не король), вставшая на кожуру, съезжает на соседнюю клетку и кожура исчезает
function sweepBananas() {
    if (!G.bananas || !G.bananas.length) return;
    const gone = new Set();
    const fire = bn => {
        if (gone.has(bn)) return;
        const p = G.board[bn.r][bn.c];
        if (!p || kSafe(p) || p.ghost) return;
        gone.add(bn);
        if (p.warded > 0) {      // Очищение: фигура давит кожуру без последствий
            addLog('n', p.invis ? '✴ Невидимая фигура под Очищением уничтожает банановую кожуру' : `✴ ${pieceSym(p)} под Очищением уничтожает кожуру на ${sqName(bn.r, bn.c)}`);
            return;
        }
        const tr = bn.r + bn.dir[0], tc = bn.c + bn.dir[1];
        const sq = sqName(bn.r, bn.c);
        sfx('trap');
        if (inb(tr, tc) && !G.board[tr][tc]) {
            G.board[tr][tc] = p;
            G.board[bn.r][bn.c] = null;
            p.prev = [bn.r, bn.c];
            if (!p.invis) G.fx.push({ r: tr, c: tc, type: 'land' });
            queueAnim({ k: 'slide', from: [bn.r, bn.c], to: [tr, tc] });
            addLog('n', p.invis ? '🍌 Невидимая фигура поскальзывается на банановой кожуре' : `🍌 ${pieceSym(p)} поскальзывается на кожуре на ${sq} и съезжает на ${sqName(tr, tc)}`);
            const next = G.bananas.find(x => !gone.has(x) && x.r === tr && x.c === tc);      // цепочка: на новой клетке тоже кожура
            if (next) fire(next);
        } else {
            addLog('n', p.invis ? '🍌 Невидимая фигура наступает на банановую кожуру' : `🍌 ${pieceSym(p)} наступает на кожуру на ${sq}, но съехать некуда`);
        }
    };
    G.bananas.forEach(bn => fire(bn));
    G.bananas = G.bananas.filter(bn => !gone.has(bn));
}

// =====================================================================
//  ФОКУСНИК
// =====================================================================
const MAGI_KEYS = ['fog', 'hatch', 'hocus', 'assistant'];
let HATCH_TAIL = null;      // что делать после выбора люка (продолжение хода), в состояние партии не входит
const MAGI_MEMO = new Map();      // проверка «можно ли применить» тяжёлая, поэтому запоминаем её на время одного состояния партии

const fogAt = (r, c) => !!(G && G.fogs && G.fogs.some(f => f.r === r && f.c === c));

// Раскрыть записи журнала, скрытые за невидимой фигурой
function unhideLogs(p) {
    if (p.uid) G.log.forEach(e => { if (e.hid === p.uid) { e.text = e.real + ' 🥷'; delete e.hid; delete e.real; } });
}

// Фигуры (не короли) в дыму невидимы, вышедшие из дыма становятся видимыми
function syncFog() {
    if (!G || !G.board) return;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (!p) continue;
        const inFog = fogAt(r, c) && !kSafe(p) && !p.ghost && p.t !== 'j' && !p.lie;
        if (inFog) {
            if (!p.invis && !p.fogSeen) { p.invis = true; p.fog = true; }
        } else if (p.fog) {
            delete p.fog; delete p.fogSeen;
            if (p.invis) { delete p.invis; unhideLogs(p); }
        }
    }
}

// Сценический туман: клетка и всё в двух шагах (по вертикали и горизонтали)
function doFog(r, c) {
    const col = G.turn, A = ABILITIES.fog;
    if (!G.fogs) G.fogs = [];
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {      // квадрат 3×3 вокруг выбранной клетки
        const rr = r + dr, cc = c + dc;
        if (!inb(rr, cc)) continue;
        const old = G.fogs.find(f => f.r === rr && f.c === cc);
        if (old) { old.left = CONFIG.fogTurns + 1; old.owner = col; }
        else G.fogs.push({ r: rr, c: cc, owner: col, left: CONFIG.fogTurns + 1 });
        G.fx.push({ r: rr, c: cc, type: 'smoke' });
    }
    sfx('poof');
    G.last = null;
    syncFog();
    finishAbility('fog', `${A.icon} ${A.name}: дым над ${sqName(r, c)} и рядом (ход не потрачен)`);
}

// Потайной люк: плитка на свободной клетке
function doHatch(r, c, first) {
    const A = ABILITIES.hatch;
    if (!G.hatches) G.hatches = [];
    if (!G.hatchUsed) G.hatchUsed = { w: false, b: false };
    G.hatchUsed[G.turn] = true;
    const cells = first ? [first, [r, c]] : [[r, c]];
    cells.forEach(([hr, hc]) => { G.hatches.push({ r: hr, c: hc, owner: G.turn }); G.fx.push({ r: hr, c: hc, type: 'cast' }); });
    sfx('trap');
    finishAbility('hatch', first ? `${A.icon} ${A.name}: два люка, ${sqName(first[0], first[1])} и ${sqName(r, c)}` : `${A.icon} ${A.name}: люк на ${sqName(r, c)}`);
}

// Свободные люки, из которых может вылезти фигура, упавшая в люк на (r, c)
// Люк открыт для выхода: пусто; там иллюзия (она не мешает и рассеется); или вражеская невидимка (игрок о ней не знает: выбор раскроет её и отменит ход)
function hatchCellOpen(r, c, p, b) {
    const q = (b || G.board)[r][c];
    if (!q) return true;
    if (q === p) return false;
    if (q.ghost) return true;      // иллюзия не мешает вылезти на её клетку (она рассеется), даже если выходит другая иллюзия
    return !!(p && q.invis && q.c !== p.c);
}
const hatchExits = (r, c, p) => (G.hatches || []).filter(h => !(h.r === r && h.c === c) && hatchCellOpen(h.r, h.c, p));
let HATCH_UNDO = null;      // состояние до хода на люк (нужно, если выбранный выход окажется занят невидимкой и ход придётся отменить)
let HATCH_PLAN = null;      // выбор выходов при создании иллюзии и в «Ходе — это ложь»

// Фигура провалилась в люк from и вылезла из люка to
// Эффекты появления, исчезновения и перемещения не выдают фигуру в тумане или невидимку (онлайн: их видит только владелец фигуры)
const FOG_HIDDEN_FX = ['ghost', 'poof', 'hypno', 'revive', 'raise', 'trap', 'shield', 'cast'];
function fxHidden(x, r, c) {
    if (!NET.on || !FOG_HIDDEN_FX.includes(x.type)) return false;
    const q = G.board[r][c];
    if (q && q.invis && !q.ghost) return q.c !== NET.me;
    return fogAt(r, c) && !(q && q.c === NET.me);
}

function hatchFall(from, to, pp) {
    const p = pp || G.board[from[0]][from[1]];      // pp: фигуру уже сняли с доски (две фигуры проваливаются одновременно)
    if (!p) return;
    // Капкан под люком срабатывает на фигуре, которая в него провалилась: она пропустит следующий ход, и этот эффект остаётся на ней и после падения
    const ti = G.traps.findIndex(t => t.r === from[0] && t.c === from[1]);
    if (ti >= 0 && !kSafe(p) && !p.ghost) {
        G.traps.splice(ti, 1);
        p.snared = 2;      // посреди хода ставим 2: в конце хода одна единица спадёт, и фигура всё равно пропустит следующий ход (как у Зарядки)
        if (!p.invis) G.fx.push({ r: from[0], c: from[1], type: 'trap' });
        sfx('trap');
        addLog('n', p.invis ? '🪤 Невидимая фигура попадает в капкан' : `🪤 ${pieceSym(p)} попадает в капкан на ${sqName(from[0], from[1])} и проваливается в люк`);
    }
    if (!pp) G.board[from[0]][from[1]] = null;
    G.board[to[0]][to[1]] = p;
    p.prev = [from[0], from[1]];
    if (p.t === 'p' && to[0] === (p.c === 'w' ? 0 : N - 1)) p.noPromo = true;      // вылезла из люка на последнюю горизонталь: не превращается
    G.fx.push({ r: to[0], c: to[1], type: 'ghost' });
    const hid = p.invis || fogAt(from[0], from[1]) || fogAt(to[0], to[1]);
    if (!hid) { queueAnim({ k: 'hatch', from: [from[0], from[1]], to: [to[0], to[1]] }); sfx('poof'); }      // в тумане ни анимации, ни звука
    G.last = null;
    if (hid) addLog('n', '🪵 Фигура проваливается в потайной люк и вылезает из другого');
    else addLog('n', `🪵 ${pieceSym(p)} проваливается в люк на ${sqName(from[0], from[1])} и вылезает на ${sqName(to[0], to[1])}`);
    syncFog();
}

// Фигура (или иллюзия) приходит из люка from в люк to: иллюзия на выходе рассеивается, невидимка раскрывается, а ход отменяется. true: ход отменён
function hatchGo(from, to) {
    const p = G.board[from[0]][from[1]], q = G.board[to[0]][to[1]];
    if (q && q.invis && !q.ghost && p && q.c !== p.c) { hatchBump(to); return true; }
    if (q && q.ghost && p && q !== p) vanishGhost(to[0], to[1], 'из люка вылезла фигура');
    hatchFall(from, to);
    return false;
}
// Из люка попытались выйти на место невидимой фигуры: она раскрывается, ход не тратится (состояние возвращается к началу хода)
function hatchBump(to) {
    HATCH_TAIL = null;
    const u = HATCH_UNDO; HATCH_UNDO = null;
    if (u) {
        const log = G.log, n = u.logLen;
        Object.keys(G).forEach(k => { if (k !== 'log') delete G[k]; });
        Object.assign(G, structuredClone(u.state));
        G.log = log; G.log.length = n;
    }
    G.mode = null;
    revealPiece(to[0], to[1], 'из люка хотели выйти на её клетку');
    G.moves = G.sel ? selectableMoves(G.sel.r, G.sel.c) : [];
    render();
}

// После хода: фигура, вставшая на люк, проваливается (если есть свободный люк). true: ход продолжится после выбора игрока
function hatchTrigger(p, mv, cont) {
    if (!G.hatches || !G.hatches.length) return false;
    const q = G.board[mv.tr][mv.tc];
    if (q !== p || kSafe(p) || auraProtected(G.board, mv.tr, mv.tc)) return false;
    if (!G.hatches.some(h => h.r === mv.tr && h.c === mv.tc)) return false;
    let exits = hatchExits(mv.tr, mv.tc, p);
    if (!exits.length) return false;
    const hx = hatchSafeExits(G.board, mv.tr, mv.tc, p.c);      // выйти можно только туда, где король в безопасности (если такие есть)
    if (hx && hx.safe.length) exits = hx.safe;
    if (exits.length === 1) return hatchGo([mv.tr, mv.tc], [exits[0].r, exits[0].c]);
    HATCH_TAIL = cont;
    G.sel = null; G.moves = [];
    G.mode = { type: 'hatchexit', locked: true, from: [mv.tr, mv.tc], cells: exits.map(h => [h.r, h.c]) };
    render();
    return true;
}

// Иллюзия и «Ход — это ложь» ходят двумя фигурами сразу: если обе (или одна) встали на люки, выходы выбираются ДО того, как что-то сдвинулось
// items: [{ p, to: [r, c], label }], первым идёт оригинал. cont(chosen): chosen[i] = [r, c] выхода для i-й фигуры или undefined. onBump(r, c): выбран выход с невидимкой
function hatchPlan(items, cont, onBump) {
    const falls = [];
    items.forEach((it, i) => {
        if (G.hatches && G.hatches.length && !kSafe(it.p) && !auraProtected(G.board, it.to[0], it.to[1], it.p) && G.hatches.some(h => h.r === it.to[0] && h.c === it.to[1])) falls.push(i);
    });
    HATCH_PLAN = { items, falls, chosen: [], idx: 0, cont, onBump, via: G.mode && G.mode.via, from: items[0].from };      // via: способность вызвана через Зеркало
    hatchPlanNext();
}
function hatchPlanNext() {
    const P = HATCH_PLAN;
    while (P.idx < P.falls.length) {
        const i = P.falls[P.idx], it = P.items[i];
        // Оригинал и копия проваливаются одновременно: люк, куда упала другая фигура, освобождается, поэтому выйти можно и из него.
        // Нельзя выйти только из своего люка, из люка, где фигура остаётся стоять (король), и из уже выбранного
        const stay = P.items.filter((x, j) => !P.falls.includes(j)).map(x => x.to);
        const exits = (G.hatches || []).filter(h => {
            if (h.r === it.to[0] && h.c === it.to[1]) return false;
            if (stay.some(l => l[0] === h.r && l[1] === h.c)) return false;
            if (P.chosen.some(ch => ch && ch[0] === h.r && ch[1] === h.c)) return false;
            if (P.falls.some(j => P.items[j].to[0] === h.r && P.items[j].to[1] === h.c)) return true;      // туда упала другая фигура: люк освободится
            if (P.from && h.r === P.from[0] && h.c === P.from[1]) return true;      // клетку, с которой фигура ушла, она освободила
            return hatchCellOpen(h.r, h.c, it.p);
        });
        if (!exits.length) { P.idx++; continue; }
        if (exits.length === 1) { hatchPlanTake(exits[0].r, exits[0].c); if (!HATCH_PLAN) return; continue; }
        G.mode = { type: 'hatchexit', locked: true, plan: true, via: P.via, label: it.label, cells: exits.map(h => [h.r, h.c]) };
        render();
        return;
    }
    HATCH_PLAN = null;
    G.mode = P.via ? { type: 'hatchplan', via: P.via } : null;
    P.cont(P.chosen);
}
function hatchPlanTake(r, c) {
    const P = HATCH_PLAN, i = P.falls[P.idx];
    const q = G.board[r][c];
    if (q && q.invis && !q.ghost && q.c !== P.items[i].p.c) { HATCH_PLAN = null; G.mode = null; P.onBump(r, c); return; }
    P.chosen[i] = [r, c];
    P.idx++;
}
function hatchPlanPick(r, c) {
    hatchPlanTake(r, c);
    if (HATCH_PLAN) hatchPlanNext();
}
// Применяет выбранные выходы: фигура и иллюзия уже стоят на люках и появляются из выбранных одновременно
function hatchApplyPlan(items, chosen) {
    const mv = [];
    items.forEach((it, i) => {
        if (!chosen[i]) return;
        const at = pieceObjAt(it.p);
        if (at) mv.push({ p: it.p, from: at, to: chosen[i] });
    });
    if (!mv.length) return;
    mv.forEach(m => { G.board[m.from[0]][m.from[1]] = null; });      // сначала обе фигуры исчезают в люках...
    if (mv.length > 1 && rnd() < 0.5) mv.reverse();                  // ...порядок записи в журнале случайный: по нему не вычислить, где иллюзия
    mv.forEach(m => {                                                // ...и потом появляются из выбранных люков одновременно
        const q = G.board[m.to[0]][m.to[1]];
        if (q && q.ghost && q !== m.p) vanishGhost(m.to[0], m.to[1], 'из люка вылезла фигура');
        hatchFall(m.from, m.to, m.p);
    });
}
// Выбранный выход оказался занят невидимкой: способность отменяется целиком, ничего не потрачено
function hatchPlanBump(r, c) {
    G.mode = null; G.sel = null; G.moves = [];
    revealPiece(r, c, 'из люка хотели выйти на её клетку');
    render();
}

// Фокус-Покус: две фигуры в квадрате 5×5 вокруг первой
const hocusPiece = (p, col, r, c) => !!p && !kSafe(p) && !(r !== undefined ? auraProtected(G.board, r, c, p) : p.warded > 0) && !p.soul && !p.sup && !p.lie && !hiddenFor(p, col);      // фигура под защитой от магии (Очищение или барьер Мага): Фокус-Покус её не меняет
function hocusOk(a, b2, col) {
    const b = G.board, p = b[a[0]][a[1]], q = b[b2[0]][b2[1]];
    if (!hocusPiece(p, col, a[0], a[1]) || !hocusPiece(q, col, b2[0], b2[1])) return false;
    if (p.ghost || q.ghost) {      // иллюзия среди целей: она просто рассеется
        const nb0 = cloneBoard(b);
        [a, b2].forEach(([rr, cc]) => { if (nb0[rr][cc].ghost) nb0[rr][cc] = null; });
        return safeAfter(nb0, col);
    }
    const promoRow = c => (c === 'w' ? 0 : N - 1);
    if ((p.t === 'p' && b2[0] === promoRow(p.c)) || (q.t === 'p' && a[0] === promoRow(q.c))) return false;      // пешка не должна оказаться на горизонтали превращения (на своей первой можно)
    const nb = cloneBoard(b);
    dropGhostOn(nb, a[0], a[1]); dropGhostOn(nb, b2[0], b2[1]);      // двойники этих фигур рассеются
    const pa = { ...nb[a[0]][a[1]] }, pb = { ...nb[b2[0]][b2[1]] };
    nb[a[0]][a[1]] = pb;
    nb[b2[0]][b2[1]] = pa;
    return safeAfter(nb, col);
}
function hocusCells(col, a, first) {
    const out = [];
    for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
        const r = a[0] + dr, c = a[1] + dc;
        if (!inb(r, c) || (!dr && !dc)) continue;
        if (hocusOk(a, [r, c], col)) { out.push([r, c]); if (first) return out; }
    }
    return out;
}

// Ассистент: фигура может стать зайцем, если после этого ваш король в безопасности
function assistantOk(r, c, col) {
    const b = G.board, p = b[r][c];
    if (!p || kSafe(p) || p.t === 'j' || p.t === 'h' || p.t === 'u' || p.soul || p.sup || p.lie || hiddenFor(p, col)) return false;
    if (p.c !== col && !p.ghost && magicProof(b, r, c)) return false;
    const nb = cloneBoard(b);
    dropGhostOn(nb, r, c);
    nb[r][c] = { ...nb[r][c], t: 'h', x: undefined };
    return safeAfter(nb, col);
}

function magiCells(key, col, first) {
    const b = G.board;
    if (first && (key === 'hocus' || key === 'assistant')) {
        const mkey = [key, col, G.turnNo || 0, G.log.length, (G.fogs || []).length, (G.hatches || []).length, G.over ? 1 : 0].join('|');
        if (MAGI_MEMO.has(mkey)) return MAGI_MEMO.get(mkey);
        if (MAGI_MEMO.size > 40) MAGI_MEMO.clear();
        const res = magiCellsRaw(key, col, true);
        MAGI_MEMO.set(mkey, res);
        return res;
    }
    return magiCellsRaw(key, col, first);
}
function magiCellsRaw(key, col, first) {
    const b = G.board, cells = [];
    if (key === 'fog') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) cells.push([r, c]);
    } else if (key === 'hatch') {
        if (!safeAfter(cloneBoard(b), col)) return cells;      // под шахом плитка не спасает короля, а ход тратит
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (isFreeCell(r, c)) { cells.push([r, c]); if (first && cells.length >= 2) return cells; }
    } else if (key === 'hocus') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            if (!hocusPiece(b[r][c], col, r, c)) continue;
            if (hocusCells(col, [r, c], true).length) { cells.push([r, c]); if (first) return cells; }
        }
    } else if (key === 'assistant') {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (assistantOk(r, c, col)) { cells.push([r, c]); if (first) return cells; }
    }
    return cells;
}

function doHocus(a, b2) {
    const A = ABILITIES.hocus, bd = G.board;
    const p = bd[a[0]][a[1]], q = bd[b2[0]][b2[1]];
    const ghosts = [a, b2].filter(([r, c]) => bd[r][c].ghost);
    if (ghosts.length) {      // вражеская иллюзия выглядела настоящей фигурой
        ghosts.forEach(([r, c]) => vanishGhost(r, c, 'это была иллюзия', true));
        finishAbility('hocus', `${A.icon} ${A.name}: среди целей была иллюзия, она рассеялась`);
        return;
    }
    bd[a[0]][a[1]] = q;
    bd[b2[0]][b2[1]] = p;
    p.moved = true; q.moved = true;
    delete p.fogSeen; delete q.fogSeen;
    const hid = p.invis || q.invis || fogAt(a[0], a[1]) || fogAt(b2[0], b2[1]);      // невидимая фигура или туман: ни анимации, ни звука
    if (!hid) {
        G.fx.push({ r: a[0], c: a[1], type: 'poof' }, { r: b2[0], c: b2[1], type: 'poof' });
        queueAnim({ k: 'swap', a: [a[0], a[1]], b: [b2[0], b2[1]] });
        sfx('illusion');
    }
    G.last = null;
    finishAbility('hocus', hid
        ? `${A.icon} ${A.name}: две фигуры поменялись местами (в тумане)`
        : `${A.icon} ${A.name}: ${pieceSym(p)} ${sqName(a[0], a[1])} ⇄ ${pieceSym(q)} ${sqName(b2[0], b2[1])}`);
}

function doAssistant(r, c) {
    const col = G.turn, A = ABILITIES.assistant, p = G.board[r][c];
    if (p.ghost) {
        vanishGhost(r, c, 'это была иллюзия', true);
        finishAbility('assistant', `${A.icon} ${A.name} по ${sqName(r, c)}: цель оказалась иллюзией и рассеялась`);
        return;
    }
    const orig = pieceSym(p), origT = p.t;
    p.hare = { t: p.t, x: p.x ? [...p.x] : undefined, left: (p.orig || p.c) === col ? CONFIG.hareTurns + 1 : CONFIG.hareTurns, by: col };      // у своей фигуры +1: срок уменьшится ещё в конце хода, когда способность применена
    p.t = 'h'; delete p.x;
    const hid = p.invis || fogAt(r, c);      // невидимая фигура или туман: ни анимации, ни звука
    if (!hid) {
        if (ANIM.board) queueAnim({ k: 'hat', at: [r, c], piece: { c: p.c, t: origT } });
        else sfx('illusion');
    }
    G.last = null;
    finishAbility('assistant', hid
        ? `${A.icon} ${A.name}: фигура в тумане превращается в зайца на ${CONFIG.hareTurns} ${plural(CONFIG.hareTurns)}`
        : `${A.icon} ${A.name}: ${orig} на ${sqName(r, c)} превращается в зайца на ${CONFIG.hareTurns} ${plural(CONFIG.hareTurns)}`);
}

// Заяц снова становится фигурой
function revertHare(r, c, p) {
    const h = p.hare;
    delete p.hare;
    p.t = h.t;
    if (h.x && h.x.length) p.x = h.x;
    let note = '';
    const edge = p.t === 'p' && r === (p.c === 'w' ? 0 : N - 1);      // пешка оказалась на последней горизонтали: превращается сразу, как только заяц исчез
    G.fx.push({ r, c, type: 'poof' });
    addLog('n', p.invis ? '🐇 Заяц снова становится фигурой' : `🐇 Заяц на ${sqName(r, c)} снова становится фигурой: ${pieceSym(p)}${note}`);
    if (edge && !p.noPromo) {
        p.promoPending = true;      // выбор фигуры в начале хода владельца
        if (!p.invis) { G.fx.push({ r, c, type: 'land' }); addLog('n', `♟ Пешка на ${sqName(r, c)} дошла до края: выбор фигуры в начале хода`); }
    }
}

/* =====================================================================
   ИНЖЕНЕР
   Сборка робота и сборка турели: планшет с зелёным ретро-экраном. Каждый нажатый квадрат идёт как обычное действие игрока (t: 'eng'),
   поэтому онлайн и в повторах всё считается одинаково. Робот: фигура типа 'x', её правила лежат в p.rob.
   Турель: неподвижная фигура типа 'u', её радиус лежит в p.tur.
   Направления в планшете считаются от своей стороны (вверх = вперёд), в p.rob и p.tur лежат готовые смещения [строка, столбец].
   ===================================================================== */
const ENG_KEYS = ['assemble', 'charger', 'turret', 'reprogram'];
const ENG_TAB_MODES = ['assemble', 'turret', 'reprogram'];
const ENG_DUMMY = { kind: 'boot', walk: [[1, 0]], atk: [], wr: 1, ar: 1 };      // пробный робот для проверки клеток появления
const ENG_MAX_JUMP = 8;                                                          // сколько клеток крыла можно выбрать всего

const engHas = (arr, d) => arr.some(x => x[0] === d[0] && x[1] === d[1]);
const engToggle = (arr, d) => { const k = arr.findIndex(x => x[0] === d[0] && x[1] === d[1]); if (k >= 0) arr.splice(k, 1); else arr.push([d[0], d[1]]); };
const engSign = col => (col === 'w' ? 1 : -1);
const engAbs = (col, d) => [d[0] * engSign(col), d[1] * engSign(col)];       // из «вид игрока» в доску (и обратно: знак тот же)
const turRows = col => (col === 'w' ? [N - 1, N - 2, N - 3] : [0, 1, 2]);

// Клетки: появление робота (две первые горизонтали), появление турели (три первые), плитка-зарядка (любая свободная),
// перепрограммирование (свои роботы и турели). Король остаётся в безопасности
function engCells(key, col) {
    const b = G.board, cells = [];
    if (key === 'assemble' || key === 'turret') {
        const rows = key === 'turret' ? turRows(col) : (col === 'w' ? [N - 1, N - 2] : [0, 1]);
        const sample = key === 'turret' ? { ...mk('u', col), moved: true, tur: { kind: 'instant', cells: [[1, 0]], seen: [] } } : { ...mk('x', col), moved: true, rob: ENG_DUMMY };
        rows.forEach(r => {
            if (r < 0 || r >= N) return;
            for (let c = 0; c < N; c++) {
                if (wallAt(r, c) || (G.board[r][c] && !(VIEWER && hiddenFor(G.board[r][c], VIEWER)))) continue;      // роботу и турели нужна клетка без фигур, плитки не мешают
                const nb = cloneBoard(b);
                nb[r][c] = { ...sample };
                if (safeAfter(nb, col)) cells.push([r, c]);
            }
        });
    } else if (key === 'charger') {
        if (!safeAfter(cloneBoard(b), col)) return cells;      // под шахом плитка не спасает короля, а ход тратит
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (isFreeCell(r, c)) cells.push([r, c]);
    } else if (key === 'reprogram') {
        if (!safeAfter(cloneBoard(b), col)) return cells;      // под шахом перепрограммирование не спасает короля, а ход тратит: как «действие» для мата и пата не считается
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = b[r][c];
            if (p && p.c === col && !p.orig && !p.ghost && ((p.t === 'x' && p.rob) || (p.t === 'u' && p.tur))) cells.push([r, c]);
        }
    }
    return cells;
}

// Направления ходьбы и атаки совпали: дальность усиливается у обеих сразу
const engSame = m => m.walk.length > 0 && m.walk.length === m.atk.length && m.walk.every(d => engHas(m.atk, d));
// Сколько перезарядки добавляет собранное к базовой
function engCost(m) {
    if (m.type === 'turret') return (m.tk === 'artillery' ? 1 : 2) * m.tc.length;      // мгновенная стрельба: +2 КД за клетку, дальняя артиллерия: +1
    if (m.kind === 'wing') return 2 + 3 * m.ja.length + m.jw.length;
    if (m.kind !== 'boot') return 0;
    return m.walk.length + m.atk.length + (m.wr - 1) * (engSame(m) ? 2 : 1);
}
// Готовые правила робота. Белые: вверх по экрану = к чёрным (строка −1); чёрные: наоборот
function engBuild(m, col) {
    const abs = d => engAbs(col, d);
    if (m.kind === 'wing') return { kind: 'wing', ja: m.ja.map(abs), jw: m.jw.map(abs) };
    return { kind: 'boot', walk: m.walk.map(abs), atk: m.atk.map(abs), wr: m.wr, ar: engSame(m) ? m.wr : 1 };
}

function engFinish(m) {
    if (m.rb) { if (engReproRobState(m).changed) doReproRobot(m); return; }      // перепрограммирование робота: ничего не менялось, планшет остаётся
    m.stage = 'spawn'; m.sel = null;
    m.cells = abilityCells(m.type, G.turn);
    if (!m.cells.length) { cancelAbilityMode(); return; }
    G.sel = null;
    render();
}

// Перепрограммирование турели: что изменилось и сколько это стоит
function engReproState(m) {
    const rp = m.rp;
    if (!rp) return { cost: 0, changed: false, valid: false };
    const key = d => d[0] + ',' + d[1];
    const diff = (a, b) => a.filter(d => !b.some(x => key(x) === key(d))).length;      // клеток в a, которых нет в b
    const w = rp.tk === 'artillery' ? 1 : 2;
    const added = w * diff(rp.tc, rp.old), removed = w * diff(rp.old, rp.tc);      // новые клетки дороже перезарядку, убранные такой же суммой убавляют её
    return { added, removed, cost: Math.max(0, added - removed), changed: diff(rp.tc, rp.old) + diff(rp.old, rp.tc) > 0, valid: rp.tc.length >= 1 };
}
// Перепрограммирование робота: заново проходится сборка, прежний выбор остаётся. Платятся только новые клетки и направления
function engReproRobState(m) {
    const o = m.old, key = d => d[0] + ',' + d[1];
    const diff = (a, b) => a.filter(d => !b.some(x => key(x) === key(d))).length;
    const same = (a, b) => diff(a, b) === 0 && diff(b, a) === 0;
    if (m.kind === 'wing') {
        const added = 3 * diff(m.ja, o.ja) + diff(m.jw, o.jw), removed = 3 * diff(o.ja, m.ja) + diff(o.jw, m.jw);
        return { added, removed, cost: Math.max(0, added - removed), changed: !(same(m.ja, o.ja) && same(m.jw, o.jw)) };
    }
    const oldSame = o.walk.length > 0 && o.walk.length === o.atk.length && o.walk.every(d => o.atk.some(x => key(x) === key(d)));      // у прежнего робота дальность усиливала и ходьбу, и атаку
    const added = diff(m.walk, o.walk) + diff(m.atk, o.atk) + Math.max(0, m.wr - o.wr) * (engSame(m) ? 2 : 1);
    const removed = diff(o.walk, m.walk) + diff(o.atk, m.atk) + Math.max(0, o.wr - m.wr) * (oldSame ? 2 : 1);
    return { added, removed, cost: Math.max(0, added - removed), changed: !(same(m.walk, o.walk) && same(m.atk, o.atk) && m.wr === o.wr) };
}

// Выделить (или снять) все клетки радиуса турели: 3×3 или 5×5 без центра
function engSelAll(list, lim) {
    const total = (2 * lim + 1) ** 2 - 1, full = list.length >= total;
    list.length = 0;
    if (full) return;
    for (let i = -lim; i <= lim; i++) for (let j = -lim; j <= lim; j++) if (i || j) list.push([i, j]);
}
function engInput(msg) {
    const m = G.mode;
    if (!m || !ENG_TAB_MODES.includes(m.type) || m.stage === 'spawn' || m.stage === 'piece' || !msg) return;
    const a = msg.a, v = msg.v, st = m.stage;
    const go = ns => { m.hist.push(st); m.stage = ns; m.sel = null; };
    const okD = (d, lim) => Array.isArray(d) && d.length === 2 && d.every(x => Number.isInteger(x) && Math.abs(x) <= lim) && (d[0] || d[1]);
    if (a === 'close') { cancelAbilityMode(); return; }
    if (a === 'back') {
        if (!m.hist.length) { cancelAbilityMode(); return; }
        m.stage = m.hist.pop(); m.sel = null;
        if (m.stage === 'piece') { m.cells = abilityCells('reprogram', G.turn); m.rp = null; m.target = null; m.rb = false; m.hist = []; }
        render();
        return;
    }
    if (m.type === 'turret') {
        if (a === 'pick') {
            if (st === 'tkind' && (v === 'instant' || v === 'artillery')) m.sel = v; else return;
        } else if (a === 'jump') {
            if (st !== 'tcells' || !okD(v, m.tk === 'instant' ? 1 : 2)) return;
            engToggle(m.tc, v);
        } else if (a === 'all') {
            if (st !== 'tcells') return;
            engSelAll(m.tc, m.tk === 'instant' ? 1 : 2);
        } else if (a === 'next') {
            if (st === 'tkind') { if (m.sel !== 'instant' && m.sel !== 'artillery') return; if (m.tk !== m.sel) m.tc = []; m.tk = m.sel; go('tcells'); }
            else if (st === 'tcells') { if (!m.tc.length) return; engFinish(m); return; }
            else return;
        } else return;
        render();
        return;
    }
    if (m.type === 'reprogram' && !m.rb) {      // перепрограммирование турели: радиус заново
        const rp = m.rp;
        if (st !== 'rp' || !rp) return;
        if (a === 'jump') {
            if (!okD(v, rp.tk === 'instant' ? 1 : 2)) return;
            engToggle(rp.tc, v);
        } else if (a === 'all') {
            engSelAll(rp.tc, rp.tk === 'instant' ? 1 : 2);
        } else if (a === 'next') {
            const s2 = engReproState(m);
            if (!s2.valid || !s2.changed) return;
            doReprogram(m);
            return;
        } else return;
        render();
        return;
    }
    // ---- сборка робота ----
    if (a === 'pick') {
        if ((st === 'kind' && (v === 'boot' || v === 'wing')) || ((st === 'after' || st === 'wingafter') && (v === 'boot' || v === 'x'))) {
            if (st === 'wingafter' && v === 'boot' && m.ja.length >= ENG_MAX_JUMP) return;
            m.sel = v;
        } else return;
    } else if (a === 'dir') {
        if (!okD(v, 1)) return;
        if (st === 'walk') engToggle(m.walk, v); else if (st === 'atk') engToggle(m.atk, v); else return;
    } else if (a === 'jump') {
        if (!okD(v, 2)) return;
        if (st === 'wing') {
            const had = engHas(m.ja, v), inJw = engHas(m.jw, v);
            if (!had && !inJw && m.ja.length + m.jw.length >= ENG_MAX_JUMP) return;
            if (!had && inJw) { const k2 = m.jw.findIndex(x => x[0] === v[0] && x[1] === v[1]); m.jw.splice(k2, 1); }      // клетка из «только ходьба» становится «ходьба и атака»
            engToggle(m.ja, v);
        } else if (st === 'wingplus') {
            if (engHas(m.ja, v)) return;
            if (!engHas(m.jw, v) && m.ja.length + m.jw.length >= ENG_MAX_JUMP) return;
            engToggle(m.jw, v);
        } else return;
    } else if (a === 'range') {
        if (st !== 'range' || (v !== 1 && v !== -1)) return;
        m.wr = Math.max(1, Math.min(N - 1, m.wr + v));
    } else if (a === 'x2') {
        if (st !== 'walk' || !m.walk.length) return;
        m.atk = m.walk.map(d => [d[0], d[1]]);
        go('after');
    } else if (a === 'next') {
        if (st === 'kind') { if (m.sel !== 'boot' && m.sel !== 'wing') return; m.kind = m.sel; go(m.sel === 'boot' ? 'walk' : 'wing'); }
        else if (st === 'walk') go('atk');
        else if (st === 'atk') { if (m.walk.length + m.atk.length < 1) return; go('after'); }
        else if (st === 'after') {
            if (m.sel === 'boot') go('range');
            else if (m.sel === 'x') { if (!m.rb) m.wr = 1; engFinish(m); return; }
            else return;
        }
        else if (st === 'range') { engFinish(m); return; }
        else if (st === 'wing') { if (!m.ja.length) return; go('wingafter'); }
        else if (st === 'wingafter') {
            if (m.sel === 'boot') { if (m.ja.length >= ENG_MAX_JUMP) return; go('wingplus'); }
            else if (m.sel === 'x') { engFinish(m); return; }
            else return;
        }
        else if (st === 'wingplus') { engFinish(m); return; }
    } else return;
    render();
}

// Робот появляется на выбранной клетке; перезарядка = 3 + цена улучшений
function doAssemble(r, c) {
    const m = G.mode, col = G.turn, A = ABILITIES.assemble;
    const rob = engBuild(m, col);
    if (guardPlacement(col, r, c, nb => { nb[r][c] = { ...mk('x', col), moved: true, rob }; })) { cancelAbilityMode(); return; }
    const cost = engCost(m);
    G.board[r][c] = { ...mk('x', col), moved: true, rob };
    if (!G.engCost) G.engCost = { w: 0, b: 0, wt: 0, bt: 0, wr: 0, br: 0 };
    G.engCost[col] = cost;
    G.last = null;
    G.fx.push({ r, c, type: 'revive' });
    sfx('hammer');
    finishAbility('assemble', `${A.icon} ${A.name}: робот (${rob.kind === 'wing' ? 'крыло' : 'сапог'}) появляется на ${sqName(r, c)}`);
}

// Турель появляется на выбранной клетке; перезарядка = 5 + 2 за каждую клетку радиуса
function doTurret(r, c) {
    const m = G.mode, col = G.turn, A = ABILITIES.turret;
    const tur = { kind: m.tk, cells: m.tc.map(d => engAbs(col, d)), seen: [] };
    if (guardPlacement(col, r, c, nb => { nb[r][c] = { ...mk('u', col), moved: true, tur }; })) { cancelAbilityMode(); return; }
    G.board[r][c] = { ...mk('u', col), moved: true, tur };
    turretSeen(r, c);
    if (!G.engCost) G.engCost = { w: 0, b: 0, wt: 0, bt: 0, wr: 0, br: 0 };
    G.engCost[col + 't'] = engCost(m);
    G.last = null;
    G.fx.push({ r, c, type: 'revive' });
    sfx('hammer');
    finishAbility('turret', `${A.icon} ${A.name}: ${tur.kind === 'instant' ? 'мгновенная стрельба' : 'дальняя артиллерия'} на ${sqName(r, c)}`);
}

// Перепрограммирование турели: радиус заново, тратит ход
function doReprogram(m) {
    const col = G.turn, A = ABILITIES.reprogram;
    const [r, c] = m.target, p = G.board[r][c], s2 = engReproState(m), rp = m.rp;
    if (!p || !p.tur) { cancelAbilityMode(); return; }
    p.tur.cells = rp.tc.map(d => engAbs(col, d));
    turretSeen(r, c);
    if (!G.engCost) G.engCost = { w: 0, b: 0, wt: 0, bt: 0, wr: 0, br: 0 };
    G.engCost[col + 'r'] = s2.cost;
    G.fx.push({ r, c, type: 'cast' });
    sfx('cast');
    finishAbility('reprogram', `${A.icon} ${A.name}: турель на ${sqName(r, c)} перенастроена`);
}
// Перепрограммирование робота: правила собираются заново по тому же планшету, тратит ход
function doReproRobot(m) {
    const col = G.turn, A = ABILITIES.reprogram;
    const [r, c] = m.target, p = G.board[r][c], s2 = engReproRobState(m);
    if (!p || p.t !== 'x') { cancelAbilityMode(); return; }
    p.rob = engBuild(m, col);
    if (!G.engCost) G.engCost = { w: 0, b: 0, wt: 0, bt: 0, wr: 0, br: 0 };
    G.engCost[col + 'r'] = s2.cost;
    G.fx.push({ r, c, type: 'cast' });
    sfx('cast');
    finishAbility('reprogram', `${A.icon} ${A.name}: робот на ${sqName(r, c)} перестроен`);
}

// Плитка-зарядка
function doCharger(r, c) {
    const col = G.turn, A = ABILITIES.charger;
    if (!G.chargers) G.chargers = [];
    G.chargers.push({ r, c, owner: col });
    G.fx.push({ r, c, type: 'cast' });
    sfx('trap');
    G.last = null;
    finishAbility('charger', `${A.icon} ${A.name}: плитка на ${sqName(r, c)}`);
}

// Бесплатный ход: у робота есть заряд (он получает его, вставая на плитку-зарядку) и он ещё не ходил бесплатно в этот ход
const chargeFree = (p, r, c) => !!p && p.t === 'x' && p.chg > 0 && !p.ghost && p.c === G.turn && !p.orig && !(G.chargeUsed || []).includes(p.uid);
// Ход ставит шах сопернику? Бесплатным ходом шаховать нельзя: такой ход идёт как обычный и заряд не тратит
function engGivesCheck(mv) {
    const nb = cloneBoard(G.board);
    applyMove(nb, mv, 'q');
    return kingAttacked(nb, other(G.turn));
}

/* ---------- Турель: радиус, срабатывание, выстрел ---------- */
const turKey = (q, rr, cc) => (q.ghost ? 'g' + (q.pair || 0) + ':' + rr + ',' + cc : String(uidOf(q)));
// Враги, которые стоят в радиусе турели сейчас
function turEnemies(r, c, p) {
    const out = [];
    p.tur.cells.forEach(([dr, dc]) => {
        const rr = r + dr, cc = c + dc;
        if (rr < 0 || rr >= N || cc < 0 || cc >= N) return;
        const q = G.board[rr][cc];
        if (q && q.c !== p.c) out.push([rr, cc, q]);
    });
    return out;
}
// Запомнить, кто уже стоит в радиусе (они не считаются «новым появлением»)
function turretSeen(r, c) {
    const p = G.board[r][c];
    if (p && p.tur) p.tur.seen = turEnemies(r, c, p).map(([rr, cc, q]) => turKey(q, rr, cc));
}
// В конце каждого хода: мгновенная турель уничтожает врагов в радиусе, артиллерия готовит выстрел на новых
// Пуля турели: летит по прямой от турели к цели. Возвращает время полёта в секундах
function queueBullet(from, to, piece, dur) {
    if (!ANIM.board) return 0;
    const d = dur || clampN(0.22 + Math.hypot(from[0] - to[0], from[1] - to[1]) * 0.05, 0.28, 0.6);
    const pc = piece && !piece.invis && !piece.ghost ? { c: piece.c, t: piece.t } : null;
    queueAnim({ k: 'flight', kind: 'bullet', from: [from[0], from[1]], to: [to[0], to[1]], dur: d, piece: pc });
    return d;
}
function turretScan() {
    const list = [];
    G.board.forEach((row, r) => row.forEach((p, c) => { if (p && p.t === 'u' && p.tur && !p.ghost) list.push([r, c, p]); }));
    let died = false;
    list.forEach(([r, c, p]) => {
        if (G.board[r][c] !== p) return;      // турель уже уничтожена в этот же момент
        const near = turEnemies(r, c, p), here = sqName(r, c);
        if (p.tur.kind === 'instant') {
            const seenI = new Set(p.tur.seen || []);      // кто уже стоял в радиусе при появлении (или перенастройке) турели, того она не трогает
            near.forEach(([rr, cc, q]) => {
                if (G.board[rr][cc] !== q) return;
                if (seenI.has(turKey(q, rr, cc))) return;
                const sq = sqName(rr, cc);
                if (magicProof(G.board, rr, cc, p.c)) { if (!q.invis) addLog('n', `⚡ Турель на ${here} целится в ${sq}: цель неуязвима для магии`); return; }
                const fd = queueBullet([r, c], [rr, cc], q);      // пуля вылетает из турели, сама турель не вспыхивает
                G.fx.push({ r: rr, c: cc, type: 'arrowhit', delay: fd });
                sfxLater('arrow', fd);
                if (q.ghost) { vanishGhost(rr, cc, 'выстрел турели'); addLog('n', `⚡ Турель на ${here} стреляет в ${sq}`); died = true; return; }
                const dp = guardSwap(rr, cc) || q;
                G.board[rr][cc] = null;
                toGrave(dp);
                addLog('n', `⚡ Турель на ${here} мгновенно уничтожает ${pieceSym(dp)} на ${sq}`);
                died = true;
            });
            turretSeen(r, c);
        } else {
            const seen = new Set(p.tur.seen || []);
            near.forEach(([rr, cc, q]) => {
                if (seen.has(turKey(q, rr, cc))) return;
                if (G.fire.some(f => f.kind === 'shell' && f.r === rr && f.c === cc && f.owner === p.c)) return;
                G.fire.push({ r: rr, c: cc, owner: p.c, kind: 'shell', wait: 1, tu: uidOf(p) });
                addLog('n', `🎯 Турель на ${here} наводится на ${sqName(rr, cc)}: выстрел через ход`);
            });
            turretSeen(r, c);
        }
    });
    if (died) { soulSync(); checkIllusions(); }
}

/* ---------- Эврика: один раз за бой аннулировать перезарядку способности ---------- */
const EUREKA_CD = 30;      // перезарядка самой Эврики: 20 своих ходов (тикает вместе с перезарядкой способностей)
const eurekaLeft = col => (G && G.eurekaCd && G.eurekaCd[col] > 0) ? G.eurekaCd[col] : 0;
const eurekaReady = col => !!G && G.hero[col] === 'engineer' && eurekaLeft(col) <= 0;
function doEureka(k) {
    const col = G.turn;
    if (G.over || G.mode || G.bonus || !eurekaReady(col) || !HEROES[G.hero[col]].abilities.includes(k) || !(G.cd[col][k] > 0)) return;
    G.cd[col][k] = 0;
    if (!G.eurekaCd) G.eurekaCd = { w: 0, b: 0 };
    G.eurekaCd[col] = EUREKA_CD;
    G.fx.push({ r: -1, c: -1, type: 'cast' });
    sfx('shield');
    addLog(col, `💡 Эврика! Перезарядка способности «${ABILITIES[k].name}» аннулирована`);
    render();
}
// Подтверждение: два зелёных квадрата, галочка и крестик
function eurekaAsk(k) {
    if (!G || !eurekaReady(G.turn) || !isActor()) return;
    let dlg = document.getElementById('eurekaDlg');
    if (!dlg) {
        dlg = document.createElement('div');
        dlg.id = 'eurekaDlg';
        dlg.className = 'eng-ov hidden';
        dlg.addEventListener('click', e => {
            const b = e.target.closest('[data-eu]');
            if (!b) return;
            dlg.classList.add('hidden');
            if (b.dataset.eu === 'yes') { SFX.engOk(); netDo({ t: 'eureka', k: dlg.dataset.k }); }
            else SFX.engBack();
        });
        document.body.appendChild(dlg);
    }
    dlg.dataset.k = k;
    dlg.innerHTML = `<div class="eng-tab"><div class="eng-screen"><div class="eng-inner">
        <div class="eng-head"><span class="eng-title">💡 ЭВРИКА</span></div>
        <div class="eng-body"><div class="eng-note ask">ОБНУЛИТЬ ПЕРЕЗАРЯДКУ СПОСОБНОСТИ «<b class="eu-name">${ABILITIES[k].name}</b>»? ПОСЛЕ ЭТОГО ЭВРИКА ПЕРЕЗАРЯЖАЕТСЯ 30 ХОДОВ.</div>
        <div class="eng-row"><button class="eng-sq big" data-eu="yes">${engPix('check')}<i>ДА</i></button><button class="eng-sq big" data-eu="no">${engPix('cross')}<i>НЕТ</i></button></div></div>
      </div></div></div>`;
    dlg.classList.remove('hidden');
    SFX.engSwitch();
}

/* ---------- Подсветка клеток робота и турели при нажатии ---------- */
let ENG_TAP = null;      // последнее нажатие на доску: для двойного нажатия
let ENG_INFO = null;      // { r, c, stamp }: осмотр чужой (или любой, когда не ваш ход) фигуры-робота или турели
const engSpecial = p => !!p && !p.ghost && ((p.t === 'x' && p.rob) || (p.t === 'u' && p.tur));
// Клетки робота: m: ходит, c: рубит (ходьба и рубка по направлениям считаются с учётом стоящих на пути фигур)
function robMap(b, r, c) {
    const p = b[r][c], rb = robNow(p), out = new Map();
    const add = (rr, cc, k) => { const key = rr + ',' + cc; const o = out.get(key) || { m: false, c: false }; o[k] = true; out.set(key, o); };
    if (rb.kind === 'wing') {
        (rb.ja || []).forEach(([dr, dc]) => { const tc = wcol(p, c + dc); if (r + dr >= 0 && r + dr < N && tc >= 0) { add(r + dr, tc, 'm'); add(r + dr, tc, 'c'); } });
        (rb.jw || []).forEach(([dr, dc]) => { const tc = wcol(p, c + dc); if (r + dr >= 0 && r + dr < N && tc >= 0) add(r + dr, tc, 'm'); });
        return out;
    }
    (rb.walk || []).forEach(([dr, dc]) => rayWalk(b, r, c, dr, dc, (rr, cc, t, path) => {
        if (path.length >= rb.wr) return true;
        if (t && !t.ghost) return true;
        add(rr, cc, 'm');
        return false;
    }));
    (rb.atk || []).forEach(([dr, dc]) => rayWalk(b, r, c, dr, dc, (rr, cc, t, path) => {
        if (path.length >= rb.ar) return true;
        if (t && !t.ghost) { if (t.c !== p.c) add(rr, cc, 'c'); return true; }
        add(rr, cc, 'c');
        return false;
    }));
    return out;
}
function engPaintInfo() {
    const root = document.getElementById('board');
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.cell.rbi-m,.cell.rbi-b,.cell.rbi-c,.cell.rbi-t,.cell.rbi-a').forEach(el => el.classList.remove('rbi-m', 'rbi-b', 'rbi-c', 'rbi-t', 'rbi-a'));
    root.querySelectorAll('.piece.charged').forEach(el => el.classList.remove('charged'));
    if (!G || (G.over && !REPLAY.on)) return;
    // осматриваемая фигура: чужая (по нажатию) или выбранная своя
    let tgt = null;
    if (ENG_INFO) {
        const q = G.board[ENG_INFO.r][ENG_INFO.c];
        if (engSpecial(q) && ENG_INFO.stamp === G.log.length) tgt = [ENG_INFO.r, ENG_INFO.c]; else ENG_INFO = null;
    }
    if (!tgt && G.sel && !G.mode && isActor() && engSpecial(G.board[G.sel.r][G.sel.c])) tgt = [G.sel.r, G.sel.c];      // только у самого игрока: сопернику не видно, на что он смотрит
    const cellEl = (r, c) => root.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
    if (tgt) {
        const [r, c] = tgt, p = G.board[r][c];
        if (p.t === 'x') {
            robMap(G.board, r, c).forEach((o, key) => {
                const [rr, cc] = key.split(',').map(Number), el = cellEl(rr, cc);
                if (el) el.classList.add(o.m && o.c ? 'rbi-b' : o.m ? 'rbi-m' : 'rbi-c');
            });
        } else {
            p.tur.cells.forEach(([dr, dc]) => { const rr = r + dr, cc = c + dc; if (rr < 0 || rr >= N || cc < 0 || cc >= N) return; const el = cellEl(rr, cc); if (el) el.classList.add(p.tur.kind === 'instant' ? 'rbi-t' : 'rbi-a'); });
        }
        const LEG = p.t === 'x'
            ? ['Робот: синие клетки: ходит, красные: ходит и рубит, жёлтые: только рубит.', 'Robot: blue squares: moves, red: moves and captures, yellow: captures only.']
            : p.tur.kind === 'instant'
                ? ['Турель: красные клетки: враг в них уничтожается сразу.', 'Turret: red squares: an enemy there is destroyed at once.']
                : ['Турель: жёлтые клетки: если в них появится враг, через ход туда прилетит выстрел.', 'Turret: yellow squares: if an enemy appears there, a shot lands on it after a turn.'];
        ['hint', 'mHint'].forEach(id => { const h = document.getElementById(id); if (h) h.textContent = L(LEG[0], LEG[1]); });
    }
    // заряженный робот: его ход бесплатный
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const q = G.board[r][c]; if (q && q.t === 'x' && q.chg > 0) { const el = cellEl(r, c), pe = el && el.querySelector('.piece'); if (pe) pe.classList.add('charged'); } }
    if (!G.mode && isActor() && G.sel && chargeFree(G.board[G.sel.r][G.sel.c], G.sel.r, G.sel.c)) ['hint', 'mHint'].forEach(id => { const h = document.getElementById(id); if (h) h.textContent = L('🔋 Робот заряжен: этот ход бесплатный (им нельзя ни шаховать, ни рубить), потом вы ещё сходите как обычно.', '🔋 The robot is charged: this move is free (it can neither give check nor capture), then you still make your normal move.'); });
}
// Нажатие на чужого (или, когда не ваш ход, любого) робота или турель: показать, куда они дотягиваются, ничего не отправляя сопернику
document.getElementById('board').addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (!cell || !G || (G.over && !REPLAY.on) || G.pendingPromo) return;
    const r = +cell.dataset.r, c = +cell.dataset.c, p = G.board[r][c];
    const me = NET.on ? NET.me : G.turn;
    const actor = isActor();
    const special = engSpecial(p) && (REPLAY.on || !(p.invis && p.c !== me));
    const now = Date.now();
    if (special && ENG_TAP && ENG_TAP.r === r && ENG_TAP.c === c && now - ENG_TAP.t < 380) {      // двойное нажатие: планшет Инженера с настройками этого робота или турели
        ENG_TAP = null;
        e.stopImmediatePropagation(); e.preventDefault();
        ENG_INFO = null;
        engViewOpen(p);
        render();
        return;
    }
    ENG_TAP = { r, c, t: now };
    if (REPLAY.on) {      // в повторе нажатие на робота или турель показывает, куда они дотягиваются
        e.stopImmediatePropagation();
        ENG_INFO = (special && !(ENG_INFO && ENG_INFO.r === r && ENG_INFO.c === c)) ? { r, c, stamp: G.log.length } : null;
        render();
        return;
    }
    if (ENG_MIN && G.mode && ENG_TAB_MODES.includes(G.mode.type) && G.mode.stage !== 'spawn' && G.mode.stage !== 'piece') {      // планшет свёрнут: доска только для осмотра, сборка не сбрасывается
        e.stopImmediatePropagation();
        if (special) ENG_INFO = (ENG_INFO && ENG_INFO.r === r && ENG_INFO.c === c) ? null : { r, c, stamp: G.log.length };
        else ENG_INFO = null;
        render();
        return;
    }
    const aimed = !!(G.mode && G.mode.cells && G.mode.cells.some(x => x[0] === r && x[1] === c)) || !!(G.sel && G.moves.some(m => m.tr === r && m.tc === c)) || !!G.pairStep;
    if (special && !aimed && (p.c !== me || !actor)) {
        e.stopImmediatePropagation();
        ENG_INFO = (ENG_INFO && ENG_INFO.r === r && ENG_INFO.c === c) ? null : { r, c, stamp: G.log.length };
        render();
        return;
    }
    ENG_INFO = null;
}, true);

/* ---------- Двойное нажатие на робота или турель: планшет Инженера только для просмотра ---------- */
let ENG_VIEW_FLIP = false;      // окно просмотра перевёрнуто на 180° (вид со стороны соперника)
let ENG_VIEW_P = null;          // какой робот или турель сейчас показаны
function engViewHTML(p) {
    const d3 = [-1, 0, 1], d5 = [-2, -1, 0, 1, 2];
    const view = d => { const a = engAbs(p.c, d); return ENG_VIEW_FLIP ? [-a[0], -a[1]] : a; };      // как эти настройки выглядели на планшете у владельца (или перевёрнуто)
    const has = (list, v) => list.some(x => x[0] === v[0] && x[1] === v[1]);
    const dir = (list, sprite) => '<div class="eng-grid g3">' + d3.map(i => d3.map(j => {
        if (!i && !j) return `<div class="eng-sq static">${engPix(sprite)}</div>`;
        const deg = Math.round(Math.atan2(j, -i) * 180 / Math.PI);
        return `<div class="eng-sq${has(list, [i, j]) ? ' on' : ''}"><span class="eng-rot" style="transform:rotate(${deg}deg)">${engPix('arrow')}</span></div>`;
    }).join('')).join('') + '</div>';
    const cells = (n, atk, walk, sprite) => {
        const rng = n === 3 ? d3 : d5;
        return `<div class="eng-grid g${n}">` + rng.map(i => rng.map(j => {
            if (!i && !j) return `<div class="eng-sq static">${engPix(sprite)}</div>`;
            const a = has(atk, [i, j]), w = has(walk, [i, j]);
            return `<div class="eng-sq${a || w ? ' on' : ''}${w && !a ? ' walk' : ''}"></div>`;
        }).join('')).join('') + '</div>';
    };
    const owner = p.c === 'w' ? 'БЕЛЫЕ' : 'ЧЁРНЫЕ';
    let title = '', body = '', note = '';
    if (p.t === 'u') {
        const inst = p.tur.kind === 'instant';
        title = (inst ? 'ТУРЕЛЬ: МГНОВЕННАЯ СТРЕЛЬБА' : 'ТУРЕЛЬ: ДАЛЬНЯЯ АРТИЛЛЕРИЯ') + ' · ' + owner;
        body = cells(inst ? 3 : 5, p.tur.cells.map(view), [], 'tower');
        note = inst ? 'КРАСНЫЕ КЛЕТКИ РАДИУСА: ВРАГ, ВОШЕДШИЙ В НИХ, УНИЧТОЖАЕТСЯ СРАЗУ.' : 'ВЫБРАННЫЕ КЛЕТКИ РАДИУСА: ЕСЛИ В НИХ ПОЯВИТСЯ ВРАГ, ЧЕРЕЗ ХОД ТУДА ПРИЛЕТИТ ВЫСТРЕЛ.';
    } else if (p.rob.kind === 'wing') {
        title = 'РОБОТ: КРЫЛО · ' + owner;
        body = cells(5, p.rob.ja.map(view), p.rob.jw.map(view), 'pawn');
        note = 'СВЕТЛЫЕ КЛЕТКИ: ХОДЬБА И АТАКА. ТЁМНЫЕ КЛЕТКИ: ТОЛЬКО ХОДЬБА.';
    } else {
        title = 'РОБОТ: САПОГ · ' + owner;
        body = `<div class="ev-row">
            <div class="ev-col"><div class="ev-lab">ХОДЬБА</div>${dir(p.rob.walk.map(view), 'pawn')}</div>
            <div class="ev-col"><div class="ev-lab">АТАКА</div>${dir(p.rob.atk.map(view), 'sword')}</div>
            <div class="ev-col"><div class="ev-lab">ДАЛЬНОСТЬ</div><div class="eng-sq big static">${engPix('boot')}<b class="eng-num">${p.rob.wr}</b></div></div></div>`;
        note = `ДАЛЬНОСТЬ ХОДЬБЫ: ${p.rob.wr}. ДАЛЬНОСТЬ АТАКИ: ${p.rob.ar}.`;
    }
    return `<div class="eng-tab eng-view"><button class="eng-close" data-evclose="1" title="Закрыть">✕</button>
      <div class="eng-screen"><div class="eng-inner">
        <div class="eng-head"><span class="eng-title">${title}</span></div>
        <div class="eng-body">${body}</div>
        <div class="eng-note">${note}</div>
        <div class="eng-foot"><button class="eng-btn${ENG_VIEW_FLIP ? ' flip-on' : ''}" data-evflip="1">⇅ ПЕРЕВЕРНУТЬ</button><button class="eng-btn" data-evclose="1">ЗАКРЫТЬ</button></div>
      </div></div></div>`;
}
function engViewOpen(p) {
    if (!engSpecial(p)) return;
    let ov = document.getElementById('engView');
    if (!ov) {
        ov = document.createElement('div');
        ov.id = 'engView';
        ov.className = 'eng-ov hidden';
        ov.addEventListener('click', e => {
            if (e.target.closest('[data-evflip]')) {      // кнопка переворота: перерисовать то же окно в другом виде
                ENG_VIEW_FLIP = !ENG_VIEW_FLIP;
                if (ENG_VIEW_P) { ov.innerHTML = engViewHTML(ENG_VIEW_P); translateNode(ov); }
                SFX.engSwitch();
                return;
            }
            if (e.target === ov || e.target.closest('[data-evclose]')) { ov.classList.add('hidden'); SFX.engBack(); }
        });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') ov.classList.add('hidden'); });
        document.body.appendChild(ov);
    }
    ENG_VIEW_P = p;
    ENG_VIEW_FLIP = false;      // каждый раз открывается как у владельца, переворот включается кнопкой
    ov.innerHTML = engViewHTML(p);
    ov.classList.remove('hidden');
    SFX.engSwitch();
    translateNode(ov);
}
Object.assign(EN, {
    "РОБОТ: САПОГ": "ROBOT: BOOT", "РОБОТ: КРЫЛО": "ROBOT: WING", "БЕЛЫЕ": "WHITE", "ЧЁРНЫЕ": "BLACK",
    "ТУРЕЛЬ: МГНОВЕННАЯ СТРЕЛЬБА": "TURRET: INSTANT FIRE", "ТУРЕЛЬ: ДАЛЬНЯЯ АРТИЛЛЕРИЯ": "TURRET: LONG-RANGE ARTILLERY",
    "ХОДЬБА": "WALK", "АТАКА": "ATTACK", "ДАЛЬНОСТЬ": "RANGE", "ЗАКРЫТЬ": "CLOSE", "⇅ ПЕРЕВЕРНУТЬ": "⇅ FLIP",
    "СВЕТЛЫЕ КЛЕТКИ: ХОДЬБА И АТАКА. ТЁМНЫЕ КЛЕТКИ: ТОЛЬКО ХОДЬБА.": "LIGHT SQUARES: WALK AND ATTACK. DARK SQUARES: WALK ONLY.",
    "КРАСНЫЕ КЛЕТКИ РАДИУСА: ВРАГ, ВОШЕДШИЙ В НИХ, УНИЧТОЖАЕТСЯ СРАЗУ.": "RADIUS SQUARES: AN ENEMY THAT ENTERS THEM IS DESTROYED AT ONCE.",
    "ВЫБРАННЫЕ КЛЕТКИ РАДИУСА: ЕСЛИ В НИХ ПОЯВИТСЯ ВРАГ, ЧЕРЕЗ ХОД ТУДА ПРИЛЕТИТ ВЫСТРЕЛ.": "RADIUS SQUARES: IF AN ENEMY APPEARS IN THEM, A SHOT LANDS ON IT AFTER A TURN."
});

/* ---------- Пиксельные картинки и экран планшета ---------- */
const ENG_SPR = {
    // пешка: маленькая голова, шея, широкое тело и основание
    pawn: ['...##...', '..####..', '..####..', '...##...', '..####..', '..####..', '.######.', '.######.', '########'],
    // меч: длинный клинок, широкая гарда, короткая рукоять (ниже собирается пешка с мечом)
    blade: ['..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..', '######', '######', '..##..', '..##..'],
    boot: ['.####.....', '.####.....', '.####.....', '.####.....', '.####.....', '.#######..', '.#########', '.#########', '.#########', '.#########'],
    wing: ['#.........', '##........', '###.......', '.####.....', '.######...', '..#######.', '...#######', '....######', '.....####.'],
    arrow: ['....#....', '...###...', '..#####..', '.#######.', '....#....', '....#....', '....#....', '....#....', '....#....'],
    plus: ['...#...', '...#...', '...#...', '#######', '...#...', '...#...', '...#...'],
    minus: ['.......', '.......', '.......', '#######', '.......', '.......', '.......'],
    bolt: ['.....###.', '....###..', '...###...', '..######.', '.....##..', '....##...', '...##....', '..#......', '.#.......'],
    target: ['...###...', '.##...##.', '.#..#..#.', '#...#...#', '#.#####.#', '#...#...#', '.#..#..#.', '.##...##.', '...###...'],
    tower: ['..####..', '.######.', '..####..', '..####..', '.######.', '.######.', '########', '########'],
    check: ['.........', '........#', '.......##', '......##.', '#....##..', '##..##...', '.####....', '..##.....', '...#.....'],
    cross: Array.from({ length: 9 }, (_, i) => Array.from({ length: 9 }, (_, j) => (Math.abs(i - j) <= 1 || Math.abs(i + j - 8) <= 1) ? '#' : '.').join(''))
};
// пешка с мечом: пешка внизу слева, меч справа
ENG_SPR.sword = ENG_SPR.blade.map((row, i) => {
    const off = ENG_SPR.blade.length - ENG_SPR.pawn.length;
    return (i >= off ? ENG_SPR.pawn[i - off] : '........') + '.' + row;
});
function engPix(name) {
    const g = ENG_SPR[name], w = g[0].length, h = g.length;
    let rects = '';
    g.forEach((row, y) => { for (let x = 0; x < w; x++) if (row[x] === '#') rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`; });
    return `<svg class="eng-pix${w > h + 3 ? ' wide' : ''}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" fill="currentColor">${rects}</svg>`;
}

function engTabletHTML(m) {
    const st = m.stage, d3 = [-1, 0, 1], d5 = [-2, -1, 0, 1, 2];
    const kindNow = m.kind || m.sel;
    let title = '', body = '', note = '', ok = true, x2 = false, allBtn = '', costLine = '', nextLabel = 'ПРОДОЛЖИТЬ ▶';
    const selAllBtn = (list, lim) => `<button class="eng-btn eng-x2" data-eng="all">${list.length >= (2 * lim + 1) ** 2 - 1 ? 'СНЯТЬ ВСЕ' : 'ВЫДЕЛИТЬ ВСЕ'}</button>`;
    const sq = (act, val, on, inner, label, dis) => `<button class="eng-sq big${on ? ' on' : ''}" data-eng="${act}" data-v="${val}" ${dis ? 'disabled' : ''}>${inner}<i>${label}</i></button>`;
    // сетка со стрелками (направления робота)
    const dirGrid = list => '<div class="eng-grid g3">' + d3.map(i => d3.map(j => {
        if (!i && !j) return `<div class="eng-sq static">${engPix(st === 'atk' ? 'sword' : 'pawn')}</div>`;
        const deg = Math.round(Math.atan2(j, -i) * 180 / Math.PI);
        return `<button class="eng-sq${engHas(list, [i, j]) ? ' on' : ''}" data-eng="dir" data-v="${i},${j}"><span class="eng-rot" style="transform:rotate(${deg}deg)">${engPix('arrow')}</span></button>`;
    }).join('')).join('') + '</div>';
    // сетка клеток 3×3 или 5×5: list: выбранные, lock: заблокированные (уже выбраны раньше), walk: цвет «только ходьба»
    const cellGrid = (n, list, lock, walk, centerSprite) => {
        const rng = n === 3 ? d3 : d5, full = (lock ? lock.length : 0) + list.length >= (n === 3 ? 8 : ENG_MAX_JUMP);
        return `<div class="eng-grid g${n}">` + rng.map(i => rng.map(j => {
            if (!i && !j) return `<div class="eng-sq static">${engPix(centerSprite)}</div>`;
            const inL = lock && engHas(lock, [i, j]), inS = engHas(list, [i, j]);
            const dis = inL || (n === 5 && walk && !inS && full);
            return `<button class="eng-sq${inS ? ' on' : ''}${inS && walk ? ' walk' : ''}${inL ? ' on lock' : ''}" data-eng="jump" data-v="${i},${j}" ${dis ? 'disabled' : ''}></button>`;
        }).join('')).join('') + '</div>';
    };
    if (m.type === 'turret') {
        costLine = `СБОРКА ТУРЕЛИ · КД: 5 + ${engCost(m)} = ${5 + engCost(m)}`;
        if (st === 'tkind') {
            title = 'ВЫБОР ТУРЕЛИ';
            body = '<div class="eng-row">' + sq('pick', 'instant', m.sel === 'instant', engPix('bolt'), 'МГНОВЕННАЯ<br>СТРЕЛЬБА') + sq('pick', 'artillery', m.sel === 'artillery', engPix('target'), 'ДАЛЬНЯЯ<br>АРТИЛЛЕРИЯ') + '</div>';
            note = 'МГНОВЕННАЯ: ВРАГ В РАДИУСЕ 3×3 УНИЧТОЖАЕТСЯ СРАЗУ. АРТИЛЛЕРИЯ: РАДИУС 5×5, ВЫСТРЕЛ ЧЕРЕЗ ХОД.';
            ok = m.sel === 'instant' || m.sel === 'artillery';
        } else {
            title = m.tk === 'instant' ? 'РАДИУС: МГНОВЕННАЯ СТРЕЛЬБА' : 'РАДИУС: АРТИЛЛЕРИЯ';
            body = cellGrid(m.tk === 'instant' ? 3 : 5, m.tc, null, false, 'tower');
            allBtn = selAllBtn(m.tc, m.tk === 'instant' ? 1 : 2);
            note = `КАЖДАЯ КЛЕТКА +${m.tk === 'artillery' ? 1 : 2} КД. ВЫБРАНО ${m.tc.length}. НУЖНА ХОТЯ БЫ ОДНА.`;
            ok = m.tc.length >= 1;
        }
    } else if (m.type === 'reprogram' && !m.rb) {
        const rp = m.rp, s2 = engReproState(m);
        title = 'ПЕРЕПРОГРАММИРОВАНИЕ';
        nextLabel = 'ПРИМЕНИТЬ ▶';
        ok = s2.valid && s2.changed;
        costLine = `ПЕРЕПРОГРАММИРОВАНИЕ · КД: ${CONFIG.cooldown.reprogram} + ${s2.added} − ${s2.removed} = ${CONFIG.cooldown.reprogram + s2.cost}`;
        body = cellGrid(rp.tk === 'instant' ? 3 : 5, rp.tc, null, false, 'tower');
        allBtn = selAllBtn(rp.tc, rp.tk === 'instant' ? 1 : 2);
        note = rp.tk === 'artillery' ? 'РАДИУС ТУРЕЛИ ЗАНОВО. НОВАЯ КЛЕТКА +1 КД, УБРАННАЯ −1 КД.' : 'РАДИУС ТУРЕЛИ ЗАНОВО. НОВАЯ КЛЕТКА +2 КД, УБРАННАЯ −2 КД.';
    } else {
        if (m.rb) { const rs = engReproRobState(m); costLine = `ПЕРЕПРОГРАММИРОВАНИЕ · КД: ${CONFIG.cooldown.reprogram} + ${rs.added} − ${rs.removed} = ${CONFIG.cooldown.reprogram + rs.cost}`; }
        else costLine = `СБОРКА РОБОТА · КД: 3 + ${engCost({ ...m, kind: kindNow })} = ${3 + engCost({ ...m, kind: kindNow })}`;
        if (st === 'kind') {
            title = 'ВЫБОР ФИГУРЫ';
            body = '<div class="eng-row">' + sq('pick', 'boot', m.sel === 'boot', engPix('boot'), 'САПОГ<br>+0 КД') + sq('pick', 'wing', m.sel === 'wing', engPix('wing'), 'КРЫЛО<br>+2 КД') + '</div>';
            note = 'САПОГ: ХОДИТ И РУБИТ, НЕ ПРЫГАЯ ЧЕРЕЗ ФИГУРЫ. КРЫЛО: ПРЫГАЕТ ПО КЛЕТКАМ.';
            ok = m.sel === 'boot' || m.sel === 'wing';
        } else if (st === 'walk') {
            title = 'НАПРАВЛЕНИЯ ХОДЬБЫ'; x2 = true;
            body = dirGrid(m.walk);
            note = 'КАЖДАЯ СТРЕЛКА +1 КД. ХОД НА КЛЕТКУ ВПЕРЁД.';
        } else if (st === 'atk') {
            title = 'НАПРАВЛЕНИЯ АТАКИ';
            body = dirGrid(m.atk);
            note = 'КАЖДАЯ СТРЕЛКА +1 КД. НУЖНО ВЫБРАТЬ ХОТЯ БЫ ОДНО НАПРАВЛЕНИЕ.';
            ok = m.walk.length + m.atk.length >= 1;
        } else if (st === 'after') {
            title = 'ЧТО ДАЛЬШЕ?';
            body = '<div class="eng-row">' + sq('pick', 'boot', m.sel === 'boot', engPix('boot'), 'ДАЛЬНОСТЬ') + sq('pick', 'x', m.sel === 'x', engPix('cross'), 'ГОТОВО') + '</div>';
            ok = m.sel === 'boot' || m.sel === 'x';
        } else if (st === 'range') {
            title = 'ДАЛЬНОСТЬ';
            body = `<div class="eng-row"><div class="eng-sq big static">${engPix('pawn')}</div><div class="eng-col"><button class="eng-sq mini" data-eng="range" data-v="1">${engPix('plus')}</button><div class="eng-sq big static">${engPix('boot')}<b class="eng-num">${m.wr}</b></div><button class="eng-sq mini" data-eng="range" data-v="-1">${engPix('minus')}</button></div></div>`;
            note = engSame(m) ? 'НАПРАВЛЕНИЯ СОВПАЛИ: ДАЛЬНОСТЬ ХОДЬБЫ И АТАКИ ВМЕСТЕ, КАЖДЫЙ ШАГ +2 КД.' : 'ДАЛЬНОСТЬ ХОДЬБЫ, КАЖДЫЙ ШАГ +1 КД.';
        } else if (st === 'wing') {
            title = 'ПРЫЖКИ: ХОД И АТАКА';
            body = cellGrid(5, m.ja, null, false, 'pawn');
            note = `КАЖДАЯ КЛЕТКА +3 КД. ВЫБРАНО ${m.ja.length} ИЗ ${ENG_MAX_JUMP}.`;
            ok = m.ja.length >= 1;
        } else if (st === 'wingafter') {
            title = 'ЧТО ДАЛЬШЕ?';
            body = '<div class="eng-row">' + sq('pick', 'boot', m.sel === 'boot', engPix('boot'), 'УСИЛИТЬ', m.ja.length >= ENG_MAX_JUMP) + sq('pick', 'x', m.sel === 'x', engPix('cross'), 'ГОТОВО') + '</div>';
            note = m.ja.length >= ENG_MAX_JUMP ? 'ВСЕ 8 КЛЕТОК УЖЕ ВЫБРАНЫ, УСИЛИТЬ НЕЛЬЗЯ.' : '';
            ok = m.sel === 'boot' || m.sel === 'x';
        } else if (st === 'wingplus') {
            title = 'УСИЛЕНИЕ: ТОЛЬКО ХОДЬБА';
            body = cellGrid(5, m.jw, m.ja, true, 'pawn');
            note = `КАЖДАЯ КЛЕТКА +1 КД. ВСЕГО КЛЕТОК ${m.ja.length + m.jw.length} ИЗ ${ENG_MAX_JUMP}.`;
        }
    }
    return `<div class="eng-tab"><button class="eng-close" data-eng="close" title="Закрыть планшет">✕</button><button class="eng-min" data-eng="min" title="Свернуть планшет">—</button>
      <div class="eng-screen"><div class="eng-inner">
        <div class="eng-head"><span class="eng-title">${title}</span>${x2 ? '<button class="eng-btn eng-x2" data-eng="x2" ' + (m.walk.length ? '' : 'disabled') + '>ПОДТВЕРДИТЬ ×2</button>' : ''}${allBtn}</div>
        <div class="eng-body">${body}</div>
        <div class="eng-note">${note}</div>
        <div class="eng-cost">${costLine}</div>
        <div class="eng-foot"><button class="eng-btn" data-eng="back">◀ НАЗАД</button><button class="eng-btn" data-eng="next" ${ok ? '' : 'disabled'}>${nextLabel}</button></div>
      </div></div></div>`;
}

/* ---------- Звуки планшета: ретро-пиксельные «пшик» и бипы (только у того, кто нажимает) ---------- */
function engNoise(d, v, delay = 0, hp = 3000) {
    if (!CONFIG.sound) return;
    try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        const n = Math.max(1, Math.floor(actx.sampleRate * d)), buf = actx.createBuffer(1, n, actx.sampleRate), data = buf.getChannelData(0);
        for (let i = 0; i < n; i += 4) { const x = Math.random() * 2 - 1; for (let j = 0; j < 4 && i + j < n; j++) data[i + j] = x; }      // «пиксельный» шум: значение держится по 4 отсчёта
        const src = actx.createBufferSource(), g = actx.createGain(), f = actx.createBiquadFilter();
        f.type = 'highpass'; f.frequency.value = hp;
        const t = actx.currentTime + delay;
        g.gain.setValueAtTime(v, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.buffer = buf; src.connect(f); f.connect(g); g.connect(actx.destination);
        src.start(t);
    } catch (e) { /* звук не критичен */ }
}
Object.assign(SFX, {
    engClick: () => tone(1200, 0.025, 'square', 0.03),
    engPick: () => { tone(700, 0.04, 'square', 0.04); tone(1050, 0.05, 'square', 0.04, 0.04); },
    engOn: () => { tone(1000, 0.03, 'square', 0.035); tone(1500, 0.035, 'square', 0.03, 0.03); },
    engOff: () => { tone(1000, 0.03, 'square', 0.035); tone(600, 0.04, 'square', 0.03, 0.03); },
    engBack: () => { tone(800, 0.03, 'square', 0.035); tone(500, 0.05, 'square', 0.035, 0.03); },
    engSwitch: () => { engNoise(0.09, 0.05, 0, 2500);[1800, 900, 1400, 600].forEach((f, i) => tone(f, 0.02, 'square', 0.025, i * 0.02)); },
    engOk: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.07, 'square', 0.035, i * 0.06)),
    engMin: () => { tone(900, 0.04, 'square', 0.03); tone(450, 0.06, 'square', 0.03, 0.04); },
    engMax: () => { tone(450, 0.04, 'square', 0.03); tone(900, 0.06, 'square', 0.03, 0.04); },
    raise: () => { tone(70, 0.5, 'sawtooth', 0.07); tone(110, 0.4, 'square', 0.04, 0.2);[150, 120, 170, 110, 140].forEach((f, i) => tone(f, 0.05, 'square', 0.025, 0.12 + i * 0.09)); engNoise(0.35, 0.03, 0.1, 600); }      // и земля сыплется
});

let ENG_POS = { x: 0, y: 0 };      // куда сдвинули планшет мышкой
let ENG_MIN = false;      // планшет свёрнут: на доску можно смотреть, ничего не сбрасывается
let ENG_LAST = null;      // какой экран планшета был показан в прошлый раз (для «глюка» при переходе)
function renderEngTablet() {
    let ov = document.getElementById('engTablet'), mini = document.getElementById('engMini');
    const m = G && G.mode;
    const show = !!(m && ENG_TAB_MODES.includes(m.type) && m.stage !== 'spawn' && m.stage !== 'piece' && !G.over && isActor() && !REPLAY.on && REW.idx < 0);
    if (!show) {
        if (ov) ov.classList.add('hidden');
        if (mini) mini.classList.add('hidden');
        if (ENG_LAST && m && ENG_TAB_MODES.includes(m.type) && m.stage === 'spawn' && isActor() && !REPLAY.on) SFX.engOk();      // сборка подтверждена
        ENG_MIN = false; ENG_LAST = null; ENG_POS = { x: 0, y: 0 };
        return;
    }
    if (!ov) {
        ov = document.createElement('div');
        ov.id = 'engTablet';
        ov.className = 'eng-ov';
        ov.addEventListener('click', e => {
            const b = e.target.closest('[data-eng]');
            if (!b || b.disabled) return;
            const act = b.dataset.eng;
            if (act === 'min') { SFX.engMin(); ENG_MIN = true; renderEngTablet(); return; }      // только у себя, соперник ничего не видит
            if (act === 'pick') SFX.engPick();
            else if (act === 'dir' || act === 'jump') (b.classList.contains('on') ? SFX.engOff : SFX.engOn)();
            else if (act === 'range') SFX.engOn();
            else if (act === 'back' || act === 'close') SFX.engBack();
            else SFX.engClick();
            let v = b.dataset.v;
            if (v !== undefined) { if (v.includes(',')) v = v.split(',').map(Number); else if (/^-?\d+$/.test(v)) v = Number(v); }
            netDo({ t: 'eng', a: act, v });
        });
        // на компьютере планшет можно таскать за серую рамку или заголовок, как окно
        ov.addEventListener('pointerdown', e => {
            if (e.pointerType === 'touch' || e.button > 0) return;
            const tab = e.target.closest('.eng-tab');
            if (!tab || e.target.closest('button') || !(e.target === tab || e.target.closest('.eng-head'))) return;
            const r0 = tab.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, ox = ENG_POS.x, oy = ENG_POS.y;
            tab.setPointerCapture(e.pointerId);
            tab.classList.add('dragging');
            const mv = ev => {
                const nl = clampN(r0.left + ev.clientX - sx, 0, Math.max(0, innerWidth - r0.width)), nt = clampN(r0.top + ev.clientY - sy, 0, Math.max(0, innerHeight - r0.height));
                ENG_POS = { x: ox + nl - r0.left, y: oy + nt - r0.top };
                tab.style.transform = `translate(${ENG_POS.x}px,${ENG_POS.y}px)`;
            };
            const up = () => { tab.classList.remove('dragging'); tab.removeEventListener('pointermove', mv); tab.removeEventListener('pointerup', up); tab.removeEventListener('pointercancel', up); };
            tab.addEventListener('pointermove', mv);
            tab.addEventListener('pointerup', up);
            tab.addEventListener('pointercancel', up);
            e.preventDefault();
        });
        document.body.appendChild(ov);
    }
    if (!mini) {
        mini = document.createElement('button');
        mini.id = 'engMini';
        mini.className = 'eng-mini-btn hidden';
        mini.addEventListener('click', () => { SFX.engMax(); ENG_MIN = false; ENG_LAST = null; render(); });
        document.body.appendChild(mini);
    }
    const key = m.type + ':' + m.stage;
    if (ENG_MIN) {
        ov.classList.add('hidden');
        mini.textContent = '📟 ' + L('Планшет', 'Tablet');
        mini.classList.remove('hidden');
        ENG_LAST = key;
        return;
    }
    mini.classList.add('hidden');
    ov.innerHTML = engTabletHTML(m);
    ov.classList.remove('hidden');
    { const tb = ov.querySelector('.eng-tab'); if (tb && (ENG_POS.x || ENG_POS.y)) tb.style.transform = `translate(${ENG_POS.x}px,${ENG_POS.y}px)`; }
    if (key !== ENG_LAST) {      // переход между экранами: экран на микросекунду «глючит» и расплывается, как переключение камер
        const sc = ov.querySelector('.eng-inner');      // дрожит только содержимое, серая рамка и край экрана стоят на месте
        if (sc && ANIM.board !== false) sc.classList.add('glitch');      // при выключенных анимациях (🎬) экран не дрожит
        SFX.engSwitch();
    }
    ENG_LAST = key;
}
const _renderEngBase = render;
render = function () {
    _renderEngBase.apply(this, arguments);
    try { renderEngTablet(); } catch (e) { /* планшет не должен ломать партию */ }
    try { engPaintInfo(); } catch (e) { /* подсветка тоже */ }
};

// Выбор своего робота или турели для перепрограммирования (нажатие на клетку на доске)
function engPickRepro(r, c) {
    const m = G.mode, col = G.turn, p = G.board[r][c];
    if (!p || !m.cells.some(x => x[0] === r && x[1] === c)) return;
    const ui = d => engAbs(col, d), cp = arr => arr.map(d => [d[0], d[1]]);
    m.hist = ['piece']; m.target = [r, c]; m.sel = null; m.cells = [];
    if (p.t === 'u') {
        const t = cp(p.tur.cells.map(ui));
        m.rb = false; m.stage = 'rp'; m.rp = { kind: 'turret', tk: p.tur.kind, tc: cp(t), old: cp(t) };
    } else {
        m.rb = true; m.rp = null; m.kind = p.rob.kind;
        if (p.rob.kind === 'wing') { m.ja = cp(p.rob.ja.map(ui)); m.jw = cp(p.rob.jw.map(ui)); m.walk = []; m.atk = []; m.wr = 1; m.stage = 'wing'; }
        else { m.walk = cp(p.rob.walk.map(ui)); m.atk = cp(p.rob.atk.map(ui)); m.wr = p.rob.wr; m.ja = []; m.jw = []; m.stage = 'walk'; }
        m.old = { walk: cp(m.walk), atk: cp(m.atk), wr: m.wr, ja: cp(m.ja), jw: cp(m.jw) };      // что было до перепрограммирования
    }
    render();
}

/* =====================================================================
   АНИМАЦИИ СПОСОБНОСТЕЙ
   ===================================================================== */
// Полоска с названием способности: быстро влетает слева в центр доски, медленно плывёт, быстро улетает вправо
const BANNER_SKIP = ['lie'];      // секретные способности не показываем, чтобы не выдавать их применение
function abilityBanner(key) {
    let bannerName = null;
    if (FORTUNE_KEYS.includes(key)) { key = mirrorShown(key); bannerName = ABILITIES[key].name + '?'; }      // настоящая и фальшивая версии показываются одинаково: «Предсказание?» и «Невезучий ход?»
    if (REPLAY_REC && !BANNER_SKIP.includes(key)) { REPLAY_REC.push({ k: 'banner', key }); return; }
    try {
        if (typeof document === 'undefined' || !ANIM.banner || BANNER_SKIP.includes(key)) return;
        const A = ABILITIES[key] || PASSIVES[key], board = $('#board');
        if (!A || !board || !board.offsetWidth) return;
        document.querySelectorAll('.ab-banner-box').forEach(e => e.remove());
        const rect = board.getBoundingClientRect();
        const box = document.createElement('div');
        box.className = 'ab-banner-box';
        box.style.cssText = `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`;
        const strip = document.createElement('div');
        strip.className = 'ab-banner';
        strip.innerHTML = `<span class="abb-icon">${A.icon}</span><span class="abb-name">${bannerName || A.name}</span>`;
        box.appendChild(strip);
        document.body.appendChild(box);
        const anim = strip.animate([
            { transform: 'translateX(-105%)', offset: 0, easing: 'cubic-bezier(.15,.85,.25,1)' },     // быстро влетает
            { transform: 'translateX(-3%)', offset: 0.14, easing: 'linear' },
            { transform: 'translateX(3%)', offset: 0.78, easing: 'cubic-bezier(.6,0,1,.7)' },         // медленно плывёт около секунды
            { transform: 'translateX(105%)', offset: 1 }                                                // быстро улетает вправо
        ], { duration: 1700, fill: 'both' });
        anim.onfinish = () => box.remove();
        setTimeout(() => box.remove(), 2600);
    } catch (e) { }
}

// Помидор: вылетает из панели Шута, падает на кнопку способности врага и размазывается по ней
function tomatoPrepare(col, en, k) {
    if (REPLAY_REC) return null;
    try {
        if (!ANIM.board) return null;
        const pan = document.querySelector('#panel-' + col);
        const src = pan && (pan.querySelector('.hero-icon') || pan);
        const btn = document.querySelector(`#panel-${en} [data-tomato="${k}"]`);
        if (!src || !btn) return null;
        const a = src.getBoundingClientRect(), b = btn.getBoundingClientRect();
        if (!a.width || !b.width) return null;
        return { x0: a.left + a.width / 2, y0: a.top + a.height / 2, x1: b.left + b.width / 2, y1: b.top + b.height / 2, b, en, k };
    } catch (e) { return null; }
}
function tomatoFly(f) {
    if (!f) return;
    try {
        const hold = document.querySelector(`#panel-${f.en} [data-ab="${f.k}"]`);
        if (hold) hold.classList.add('tomato-pending');       // пятно на кнопке появится, когда помидор долетит
        const t = document.createElement('div');
        t.className = 'tomato-fly';
        t.textContent = '🍅';
        document.body.appendChild(t);
        const at = (x, y, sc, rot) => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${sc}) rotate(${rot}deg)`;
        const mx = (f.x0 + f.x1) / 2, my = Math.min(f.y0, f.y1) - 110;
        const anim = t.animate([
            { transform: at(f.x0, f.y0, 0.5, 0), offset: 0, easing: 'ease-out' },
            { transform: at(mx, my, 1.4, 300), offset: 0.5, easing: 'ease-in' },
            { transform: at(f.x1, f.y1, 1, 640), offset: 1 }
        ], { duration: 700, fill: 'forwards' });
        const land = () => {
            t.remove();
            sfx('splat');      // помидор долетел: «смяк»
            if (hold && hold.isConnected) hold.classList.remove('tomato-pending');
            const sp = document.createElement('div');
            sp.className = 'tomato-splat';
            sp.style.cssText = `left:${f.b.left}px;top:${f.b.top}px;width:${f.b.width}px;height:${f.b.height}px`;
            document.body.appendChild(sp);
            setTimeout(() => sp.remove(), 2800);
        };
        anim.onfinish = land;
        setTimeout(() => { if (t.isConnected) land(); }, 1200);
    } catch (e) { }
}
// Своя картинка помидора (необязательно): pieces/tomato.png
(function () {
    if (typeof Image === 'undefined') return;
    const im = new Image();
    im.onload = () => { document.documentElement.style.setProperty('--img-tomato', 'url("pieces/tomato.png")'); if (document.body) document.body.classList.add('img-tomato'); };
    im.src = 'pieces/tomato.png';
})();

/* ---------- Анимации на доске: полёты, скольжение, дым, вознесение ---------- */
const cellEl = (r, c) => document.querySelector(`#board .cell[data-r="${r}"][data-c="${c}"]`);
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));

// Поставить в очередь полёт снаряда к цели. Возвращает время полёта в секундах (0, если анимации выключены)
function queueFlight(owner, f, kind, piece) {
    if (!ANIM.board) return 0;
    const kp = findKing(G.board, owner);
    const dist = kp ? Math.hypot(kp[0] - f.r, kp[1] - f.c) : 6;
    const dur = clampN(0.35 + dist * 0.06, 0.45, 0.9) * (kind === 'arrow' ? 0.8 : 1);
    const pc = piece && !piece.invis && !piece.ghost ? { c: piece.c, t: piece.t } : null;
    queueAnim({ k: 'flight', kind, from: kp ? [kp[0], kp[1]] : null, to: [f.r, f.c], dur, piece: pc });
    return dur;
}

// Свист при скольжении на банане: «фууить»
function sfxWhistle() {
    if (!CONFIG.sound) return;
    try {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(450, t);
        o.frequency.exponentialRampToValueAtTime(2300, t + 0.28);
        o.frequency.exponentialRampToValueAtTime(700, t + 0.66);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.07, t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
        o.connect(g); g.connect(actx.destination);
        o.start(t); o.stop(t + 0.72);
    } catch (e) { }
}

// Спрятать настоящую фигуру на клетке на ms миллисекунд (пока по экрану летит её копия)
function hideCell(r, c, ms) {
    const h = { r, c, until: Date.now() + ms };
    ANIM_HIDE.push(h);
    const e = cellEl(r, c), pe = e && e.querySelector('.piece:not(.doomed)');
    if (pe) pe.classList.add('anim-hide');
    setTimeout(() => {
        const i = ANIM_HIDE.indexOf(h); if (i >= 0) ANIM_HIDE.splice(i, 1);
        const e2 = cellEl(r, c), p2 = e2 && e2.querySelector('.piece.anim-hide');
        if (p2) p2.classList.remove('anim-hide');
    }, ms);
}

// Копия фигуры поверх экрана на месте клетки (fixed), чтобы перерисовка доски её не стирала
function pieceClone(realPiece, cellRect) {
    const cl = realPiece.cloneNode(true);
    cl.classList.remove('pop', 'anim-hide', 'sel');
    cl.classList.add('anim-clone');
    cl.style.cssText = `position:fixed;left:${cellRect.left}px;top:${cellRect.top}px;width:${cellRect.width}px;height:${cellRect.height}px;z-index:90;margin:0;`;
    document.body.appendChild(cl);
    return cl;
}

function runAnimQueue() {
    if (REPLAY_REC) { ANIMQ.length = 0; return; }
    if (!ANIMQ.length) return;
    const q = ANIMQ.splice(0);
    if (!ANIM.board && !q.every(a => a.k === 'lateFx')) return;
    q.slice(-12).forEach(a => {
        try {
            if (a.k === 'lateFx') {
                setTimeout(() => {
                    const e = cellEl(a.r, a.c);
                    if (e) e.insertAdjacentHTML('beforeend', `<div class="fx fx-${a.type}"></div>`);
                    if (a.type === 'boom') { const b = $('#board'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
                }, a.delay * 1000);
            } else if (a.k === 'flight') {
                const te = cellEl(a.to[0], a.to[1]);
                if (!te) return;
                const tr = te.getBoundingClientRect(), br = $('#board').getBoundingClientRect();
                const x1 = tr.left + tr.width / 2, y1 = tr.top + tr.height / 2;
                let x0, y0;
                if (a.from) { const fe = cellEl(a.from[0], a.from[1]), fr = fe && fe.getBoundingClientRect(); x0 = fr ? fr.left + fr.width / 2 : x1; y0 = fr ? fr.top + fr.height / 2 : br.top - 40; }
                else { x0 = x1; y0 = br.top - 40; }
                if (Math.abs(x0 - x1) < 2 && Math.abs(y0 - y1) < 2) y0 = br.top - 40;
                // убитая фигура остаётся на клетке, пока не долетит снаряд
                if (a.piece && !te.querySelector('.piece')) {
                    const gp = document.createElement('div');
                    gp.className = `piece ${a.piece.c} t-${a.piece.t} doomed`;
                    gp.innerHTML = GLYPH[a.piece.t];
                    te.appendChild(gp);
                    setTimeout(() => gp.remove(), a.dur * 1000);
                }
                const pr = document.createElement('div');
                pr.className = 'proj proj-' + a.kind;
                document.body.appendChild(pr);
                const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
                const at = (x, y, sc, rot) => `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`;
                let frames;
                if (a.kind === 'arrow' || a.kind === 'bullet') {
                    frames = [{ transform: at(x0, y0, 0.8, ang), offset: 0 }, { transform: at(x1, y1, 1, ang), offset: 1 }];
                } else {
                    const lift = Math.min(140, 40 + Math.hypot(x1 - x0, y1 - y0) * 0.25);
                    frames = [
                        { transform: at(x0, y0, 0.5, 0), offset: 0, easing: 'ease-out' },
                        { transform: at((x0 + x1) / 2, (y0 + y1) / 2 - lift, 1.15, 180), offset: 0.5, easing: 'ease-in' },
                        { transform: at(x1, y1, 1, 360), offset: 1 }
                    ];
                }
                const an = pr.animate(frames, { duration: a.dur * 1000, easing: a.kind === 'arrow' ? 'cubic-bezier(.3,0,.8,.6)' : 'linear', fill: 'forwards' });      // пуля летит ровно
                an.onfinish = () => pr.remove();
                setTimeout(() => pr.remove(), a.dur * 1000 + 400);
            } else if (a.k === 'slide') {
                const se = cellEl(a.from[0], a.from[1]), de = cellEl(a.to[0], a.to[1]);
                const real = de && de.querySelector('.piece');
                if (!se || !real) return;
                const sr = se.getBoundingClientRect(), dr = de.getBoundingClientRect();
                const dx = dr.left - sr.left, dy = dr.top - sr.top;
                const cl = pieceClone(real, sr);
                hideCell(a.to[0], a.to[1], 720);
                sfxWhistle();
                const an = cl.animate([
                    { transform: 'translate(0,0) rotate(0deg) scale(1)', offset: 0, easing: 'ease-out' },
                    { transform: `translate(${dx / 2}px,${dy / 2 - sr.height * 0.55}px) rotate(180deg) scale(1.3)`, offset: 0.5, easing: 'ease-in' },
                    { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(1)`, offset: 1 }
                ], { duration: 700, fill: 'forwards' });
                an.onfinish = () => cl.remove();
                setTimeout(() => cl.remove(), 1100);
            } else if (a.k === 'rescue') {
                const se = cellEl(a.from[0], a.from[1]), de = cellEl(a.to[0], a.to[1]);
                const real = de && de.querySelector('.piece');
                if (!se || !real) return;
                const sr = se.getBoundingClientRect();
                const cl = pieceClone(real, sr);
                hideCell(a.to[0], a.to[1], 700);
                const an = cl.animate([
                    { transform: 'translateY(0) scale(1)', opacity: 1, filter: 'brightness(1)', offset: 0 },
                    { transform: `translateY(${-sr.height * 1.6}px) scale(1.15)`, opacity: 0, filter: 'brightness(2.4) drop-shadow(0 0 12px #fff)', offset: 1 }
                ], { duration: 650, easing: 'ease-in', fill: 'forwards' });
                an.onfinish = () => cl.remove();
                setTimeout(() => cl.remove(), 1000);
                setTimeout(() => {      // потом плавно появляется на новом месте
                    const e2 = cellEl(a.to[0], a.to[1]), p2 = e2 && e2.querySelector('.piece');
                    if (p2) p2.animate([
                        { opacity: 0, transform: 'translateY(-40%) scale(0.7)', filter: 'brightness(2.4)' },
                        { opacity: 1, transform: 'none', filter: 'none' }
                    ], { duration: 550, easing: 'ease-out' });
                }, 700);
            } else if (a.k === 'hatch') {
                const se = cellEl(a.from[0], a.from[1]), de = cellEl(a.to[0], a.to[1]);
                const real = de && de.querySelector('.piece');
                if (!se || !real) return;
                const sr = se.getBoundingClientRect(), dr = de.getBoundingClientRect();
                hideCell(a.to[0], a.to[1], 950);
                const down = pieceClone(real, sr);
                const an1 = down.animate([
                    { transform: 'translateY(0) scale(1)', opacity: 1, offset: 0 },
                    { transform: `translateY(${sr.height * 0.35}px) scale(0.1)`, opacity: 0, offset: 1 }
                ], { duration: 450, easing: 'ease-in', fill: 'forwards' });
                an1.onfinish = () => down.remove();
                setTimeout(() => {
                    const up = pieceClone(real, dr);
                    const an2 = up.animate([
                        { transform: `translateY(${dr.height * 0.35}px) scale(0.1)`, opacity: 0, offset: 0 },
                        { transform: 'translateY(0) scale(1)', opacity: 1, offset: 1 }
                    ], { duration: 450, easing: 'ease-out', fill: 'forwards' });
                    an2.onfinish = () => up.remove();
                    setTimeout(() => up.remove(), 800);
                }, 480);
                setTimeout(() => down.remove(), 900);
            } else if (a.k === 'swap') {
                [[a.a, a.b, -1], [a.b, a.a, 1]].forEach(([x, y, sgn]) => {
                    const xe = cellEl(x[0], x[1]), ye = cellEl(y[0], y[1]);
                    const real = xe && xe.querySelector('.piece');
                    if (!xe || !ye || !real) return;
                    const xr = xe.getBoundingClientRect(), yr = ye.getBoundingClientRect();
                    const cl = pieceClone(real, yr);
                    hideCell(x[0], x[1], 700);
                    const dx = xr.left - yr.left, dy = xr.top - yr.top;
                    const an = cl.animate([
                        { transform: 'translate(0,0) scale(1)', offset: 0, easing: 'ease-out' },
                        { transform: `translate(${dx / 2}px,${dy / 2 + sgn * yr.height * 0.6}px) scale(1.2) rotate(${sgn * 20}deg)`, offset: 0.5, easing: 'ease-in' },
                        { transform: `translate(${dx}px,${dy}px) scale(1)`, offset: 1 }
                    ], { duration: 650, fill: 'forwards' });
                    an.onfinish = () => cl.remove();
                    setTimeout(() => cl.remove(), 1000);
                });
            } else if (a.k === 'hat') {
                // Шляпа плавно опускается и накрывает целую фигуру, короткая барабанная дробь, шляпа улетает вверх, под ней заяц
                const te = cellEl(a.at[0], a.at[1]);
                if (!te) return;
                const rect = te.getBoundingClientRect();
                const LIFT = 1250;      // через столько мс шляпа взлетает и заяц становится виден
                hideCell(a.at[0], a.at[1], LIFT);
                const gp = document.createElement('div');      // прежняя фигура целиком, без деформации
                gp.className = `piece ${a.piece.c} t-${a.piece.t} anim-clone`;
                gp.innerHTML = GLYPH[a.piece.t];
                gp.style.cssText = `position:fixed;left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;z-index:90;margin:0;`;
                document.body.appendChild(gp);
                setTimeout(() => gp.remove(), LIFT);
                const hat = document.createElement('div');
                hat.className = 'magic-hat';
                // шляпа-колпак рисуется рисунком (не эмодзи), чтобы точно накрывать фигуру: ширина 1.3 клетки, по центру клетки
                const HW = rect.width * 1.3, HH = rect.height * 1.25;
                hat.innerHTML = '<svg viewBox="0 0 130 125" width="100%" height="100%" aria-hidden="true">'
                    + '<ellipse cx="65" cy="107" rx="62" ry="12" fill="#14101a"/>'
                    + '<path d="M17 20 Q17 8 65 8 Q113 8 113 20 L113 104 Q65 114 17 104 Z" fill="#1d1824"/>'
                    + '<ellipse cx="65" cy="20" rx="48" ry="9" fill="#2c2536"/>'
                    + '<path d="M17 80 L113 80 L113 96 Q65 106 17 96 Z" fill="#b3263a"/>'
                    + '</svg>';
                hat.style.cssText = `left:${rect.left + rect.width / 2 - HW / 2}px;top:${rect.top + rect.height / 2 - HH / 2}px;width:${HW}px;height:${HH}px;`;
                document.body.appendChild(hat);
                const up = -rect.height * 2.6;
                const shake = (off, rot, x) => ({ transform: `translateX(${x}px) rotate(${rot}deg)`, opacity: 1, offset: off });
                const an = hat.animate([
                    { transform: `translateY(${up}px) rotate(-14deg)`, opacity: 0, offset: 0, easing: 'ease-in' },
                    { transform: `translateY(${up * 0.8}px) rotate(-10deg)`, opacity: 1, offset: 0.05, easing: 'cubic-bezier(.3,0,.7,1)' },
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1, offset: 0.24 },
                    shake(0.29, 3, 2), shake(0.33, -3, -2), shake(0.37, 3, 2), shake(0.41, -3, -2),
                    shake(0.45, 3, 2), shake(0.49, -3, -2), shake(0.53, 3, 2), shake(0.57, -3, -2),
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1, offset: 0.625, easing: 'cubic-bezier(.5,0,.9,.5)' },
                    { transform: `translateY(${up * 1.4}px) rotate(16deg)`, opacity: 0, offset: 1 }
                ], { duration: 2000, fill: 'forwards' });
                an.onfinish = () => hat.remove();
                setTimeout(() => hat.remove(), 2400);
                setTimeout(() => sfx('drumroll'), 460);
                setTimeout(() => sfx('poof'), LIFT);
            }
        } catch (e) { }
    });
}

// Кнопки 📢 (объявления способностей) и 🎬 (анимации на доске)
function updateAnimUI() {
    const b1 = document.getElementById('btnBanner'), b2 = document.getElementById('btnAnim');
    if (b1) b1.classList.toggle('off', !ANIM.banner);
    if (b2) b2.classList.toggle('off', !ANIM.board);
}
const saveAnim = () => { try { localStorage.setItem('sc_anim', JSON.stringify(ANIM)); } catch (e) { } };
document.getElementById('btnBanner').addEventListener('click', () => { ANIM.banner = !ANIM.banner; saveAnim(); updateAnimUI(); });
document.getElementById('btnAnim').addEventListener('click', () => { ANIM.board = !ANIM.board; saveAnim(); updateAnimUI(); });
updateAnimUI();

// Красная обструкция: способность врага отключена на несколько его ходов
function doTomato(k) {
    if (!G.mode || G.mode.type !== 'tomato') return;
    const col = G.turn, en = other(col);
    if (!HEROES[G.hero[en]].abilities.includes(k)) return;
    if (G.disabled[en][k] > 0) return;      // в уже отключённую способность помидор не бросить
    const cdKey = G.mode.via || 'tomato';
    if (REPLAY_REC) REPLAY_REC.push({ k: 'tomato', col, en, key: k });
    const flight = tomatoPrepare(col, en, k);      // откуда и куда лететь (до перерисовки панелей)
    G.disabled[en][k] = CONFIG.tomatoTurns;
    G.cd[col][cdKey] = cdOf(col, cdKey);
    G.lastAb[col] = 'tomato';
    sfx('cast');
    abilityBanner('tomato');
    addLog(col, `🍅 Красная обструкция: способность «${ABILITIES[k].name}» врага отключена на ${CONFIG.tomatoTurns} ${plural(CONFIG.tomatoTurns)} (ход не потрачен)`);
    G.mode = null; G.sel = null; G.moves = [];
    render();      // ход не тратится
    tomatoFly(flight);
}

// Своя модель челюстей: pieces/jaws.png
(function () {
    if (typeof Image === 'undefined') return;
    const im = new Image();
    im.onload = () => { document.documentElement.style.setProperty('--img-jaws', 'url("pieces/jaws.png")'); if (document.body) document.body.classList.add('img-jaws'); };
    im.src = 'pieces/jaws.png';
})();

/* =====================================================================
   АККАУНТЫ (Supabase): вход, ник, рейтинг. Ключ ниже публичный (publishable).
   Ники и рейтинг хранятся в таблице profiles; менять рейтинг может только сервер.
   ===================================================================== */
const SUPA_URL = 'https://fuqopbjpxeugdvnlxanb.supabase.co';
const SUPA_KEY = 'sb_publishable_xVvPSDswx_P2D-kguqgznQ_5cjBAcMN';
let SB = null;
try { if (window.supabase && window.supabase.createClient) SB = window.supabase.createClient(SUPA_URL, SUPA_KEY); } catch (e) { SB = null; }
const ACC = { user: null, profile: null, needNick: false, loading: false };
let authMode = 'login';   // login | signup | nick
const NICK_RE = /^[\p{L}\p{N}_\- ]{3,16}$/u;
const authMsg = t => { $('#authMsg').textContent = t || ''; };

const peerText = () => (LANG === 'en' ? 'Opponent: ' : 'Соперник: ') + (NET.oppNick ? NET.oppNick + (NET.oppRating ? ' (⭐ ' + NET.oppRating + ')' : '') : (LANG === 'en' ? 'guest' : 'гость'));
function updatePeerLabel() {
    const el = $('#setupPeer');
    if (!el) return;
    const show = !!(NET.on && NET.peerKnown);
    el.classList.toggle('hidden', !show);
    el.classList.toggle('link', !!NET.oppId);
    if (show) el.textContent = peerText();
}
async function sendAuth() {
    if (!RELAY) return;      // токен отправляем только на наш сервер, никогда по PeerJS
    let token = '';
    try { if (SB) { const { data } = await SB.auth.getSession(); if (data && data.session) token = data.session.access_token; } } catch (e) { /* играем гостем */ }
    netSend({ t: 'auth', token });
}

function accRefresh() {
    const u = ACC.user, p = ACC.profile;
    const nm = $('#accName');
    nm.textContent = '';
    if (u) { const nk = document.createElement('span'); nk.textContent = ' ' + (p ? p.nick : (u.email || '').split('@')[0]); applyNickEl(nk, p && p.cosmetics); nm.append(avaNode(p && p.avatar), nk); }
    nm.classList.toggle('hidden', !u);
    $('#accBtn').classList.toggle('hidden', !!u);
    $('#accOut').classList.toggle('hidden', !u);
    if (u && ACC.needNick && !p && $('#auth').classList.contains('hidden')) openAuth('nick');
}

async function loadProfile() {
    if (!SB || !ACC.user || ACC.loading) return;
    ACC.loading = true;
    const uid = ACC.user.id;
    const get = async () => { let r = await SB.from('profiles').select('nick,avatar,cosmetics').eq('id', uid).maybeSingle(); if (r.error) r = await SB.from('profiles').select('nick,avatar').eq('id', uid).maybeSingle(); return r; };
    try {
        let { data, error } = await get();
        if (error) throw error;
        if (!data) {                          // профиля ещё нет: пробуем ник, указанный при регистрации
            const want = ACC.user.user_metadata && ACC.user.user_metadata.nick;
            if (want) { const r = await SB.rpc('set_nick', { p_nick: want }); if (!r.error) { const g = await get(); data = g.data; } }
        }
        if (ACC.user && ACC.user.id === uid) { ACC.profile = data || null; ACC.needNick = !data; accRefresh(); }
    } catch (e) { /* без сети профиль не показываем, но и ник не просим */ }
    ACC.loading = false;
}

function openAuth(mode) {
    authMode = mode;
    const nick = mode === 'nick', signup = mode === 'signup', reset = mode === 'reset', newp = mode === 'newpass', cn = mode === 'changenick';
    $('#authTitle').textContent = cn ? 'Новый ник (1 🔮)' : nick ? 'Как вас называть?' : signup ? 'Регистрация' : reset ? 'Восстановление пароля' : newp ? 'Новый пароль' : 'Вход';
    $('#authGoogleBox').classList.toggle('hidden', nick || reset || newp || cn || !!window.Capacitor);   // в приложении вход через Google пока скрыт: Google не пускает во встроенный браузер
    $('#authEmail').classList.toggle('hidden', nick || newp || cn);
    $('#authPass').classList.toggle('hidden', nick || reset || cn);
    $('#authPass2').classList.toggle('hidden', !newp);
    $('#authNick').classList.toggle('hidden', !(nick || signup || cn));
    $('#authPass').autocomplete = (signup || newp) ? 'new-password' : 'current-password';
    $('#authPass').placeholder = newp ? L('Новый пароль (от 6 символов)', 'New password (6+ characters)') : L('Пароль (от 6 символов)', 'Password (6+ characters)');
    $('#authSubmit').textContent = cn ? 'Сменить ник за 🔮' : nick ? 'Сохранить ник' : signup ? 'Регистрация' : reset ? 'Отправить письмо' : newp ? 'Сохранить пароль' : 'Войти';
    $('#authSwitch').classList.toggle('hidden', nick || newp || cn);
    $('#authSwitch').textContent = signup ? 'Уже есть аккаунт? Войти' : reset ? 'Вспомнили пароль? Войти' : 'Нет аккаунта? Регистрация';
    $('#authForgot').classList.toggle('hidden', mode !== 'login');
    authMsg('');
    $('#auth').classList.remove('hidden');
}

function authError(err) {
    const m = String((err && err.message) || '');
    if (/no_orb/i.test(m)) return 'Для смены ника нужен 1 магический шар. Его дают после рейтинговой партии.';
    if (/reauthentication|reauth/i.test(m)) return 'Для смены пароля нужно войти заново. Выйдите и войдите снова или нажмите «Забыли пароль?».';
    if (/nick_taken/i.test(m)) return 'Этот ник уже занят, придумайте другой.';
    if (/bad_nick/i.test(m)) return 'Ник: 3–16 символов, буквы, цифры, пробел, _ и -.';
    if (/bad_avatar/i.test(m)) return 'Не удалось сменить аватар.';
    if (/not_authenticated/i.test(m)) return 'Нужен вход в аккаунт.';
    if (/invalid login/i.test(m)) return 'Неверная почта или пароль.';
    if (/already registered|already been registered/i.test(m)) return 'Эта почта уже зарегистрирована. Нажмите «Войти».';
    if (/not confirmed/i.test(m)) return 'Подтвердите почту по ссылке из письма, затем войдите.';
    if (/rate limit|too many/i.test(m)) return 'Слишком много попыток, подождите немного.';
    if (/at least 6/i.test(m)) return 'Пароль должен быть не короче 6 символов.';
    if (/different from the old|same as the old/i.test(m)) return 'Новый пароль должен отличаться от старого.';
    if (/session missing|expired|invalid.*token|otp/i.test(m)) return 'Ссылка устарела. Нажмите «Забыли пароль?» и запросите письмо заново.';
    return m || 'Не удалось выполнить вход. Попробуйте ещё раз.';
}

async function authSubmit() {
    if (!SB) { authMsg('Не загрузилась библиотека входа: проверьте интернет и обновите страницу.'); return; }
    const btn = $('#authSubmit');
    btn.disabled = true;
    try {
        if (authMode === 'nick') {
            const nick = $('#authNick').value.trim();
            if (!NICK_RE.test(nick)) { authMsg('Ник: 3–16 символов, буквы, цифры, пробел, _ и -.'); return; }
            const { error } = await SB.rpc('set_nick', { p_nick: nick });
            if (error) { authMsg(authError(error)); return; }
            ACC.needNick = false; ACC.loading = false;
            $('#auth').classList.add('hidden');
            await loadProfile();
            return;
        }
        if (authMode === 'changenick') {      // смена ника за 1 магический шар (всё проверяет и списывает сервер Supabase)
            const nick = $('#authNick').value.trim();
            if (!NICK_RE.test(nick)) { authMsg('Ник: 3–16 символов, буквы, цифры, пробел, _ и -.'); return; }
            if (ACC.profile && nick === ACC.profile.nick) { authMsg('Это ваш текущий ник.'); return; }
            if (!uiConfirm(`Сменить ник на «${nick}» за 1 магический шар? Шар будет потрачен.`)) return;
            const { error } = await SB.rpc('change_nick', { p_nick: nick });
            if (error) { authMsg(authError(error)); return; }
            $('#auth').classList.add('hidden');
            ACC.loading = false; await loadProfile(); await loadUnlocks();
            if (ACC.user) openProfile(ACC.user.id);
            return;
        }
        if (authMode === 'reset') {      // забыли пароль: письмо со ссылкой на новый пароль
            const mail = $('#authEmail').value.trim();
            if (!mail) { authMsg('Введите почту, на которую зарегистрирован аккаунт.'); return; }
            const { error } = await SB.auth.resetPasswordForEmail(mail, { redirectTo: location.origin + location.pathname });
            if (error) { authMsg(authError(error)); return; }
            authMsg('Если такая почта зарегистрирована, мы отправили письмо со ссылкой для нового пароля. Загляните и в «Спам».');
            return;
        }
        if (authMode === 'newpass') {      // пришли по ссылке из письма: задаём новый пароль
            const np = $('#authPass').value;
            if (np.length < 6) { authMsg('Пароль должен быть не короче 6 символов.'); return; }
            if (np !== $('#authPass2').value) { authMsg('Пароли не совпадают.'); return; }
            const { error } = await SB.auth.updateUser({ password: np });
            if (error) { authMsg(authError(error)); return; }
            $('#authPass').value = ''; $('#authPass2').value = '';
            $('#auth').classList.add('hidden');
            uiAlert('Пароль изменён.');
            return;
        }
        const email = $('#authEmail').value.trim(), pass = $('#authPass').value;
        if (!email || !pass) { authMsg('Введите почту и пароль.'); return; }
        if (authMode === 'signup') {
            const nick = $('#authNick').value.trim();
            if (!NICK_RE.test(nick)) { authMsg('Ник: 3–16 символов, буквы, цифры, пробел, _ и -.'); return; }
            if (pass.length < 6) { authMsg('Пароль должен быть не короче 6 символов.'); return; }
            const { data, error } = await SB.auth.signUp({ email, password: pass, options: { data: { nick }, emailRedirectTo: location.origin + location.pathname } });
            if (error) { authMsg(authError(error)); return; }
            if (data.session) $('#auth').classList.add('hidden');
            else authMsg('Письмо отправлено. Подтвердите почту по ссылке в письме и затем войдите.');
            return;
        }
        const { error } = await SB.auth.signInWithPassword({ email, password: pass });
        if (error) { authMsg(authError(error)); return; }
        $('#auth').classList.add('hidden');
    } catch (e) { authMsg('Не удалось выполнить вход. Попробуйте ещё раз.'); }
    finally { btn.disabled = false; }
}

const mkEl = (tag, cls, text, notr) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; if (notr) e.setAttribute('data-notr', ''); return e; };
const PLAYER_COLS = 'id,nick,avatar,wins,losses,draws,r_bullet,r_blitz,r_rapid,r_classic,g_bullet,g_blitz,g_rapid,g_classic';
let TOPMODE = 'blitz';

function renderPlayers(box, data) {
    box.textContent = '';
    if (!data.length) { box.textContent = 'Никого не нашли.'; return; }
    data.forEach((p, i) => {
        const row = mkEl('div', 'top-row link' + (ACC.user && ACC.user.id === p.id ? ' me' : ''));
        const n = mkEl('span', '', '', true);
        n.append(avaNode(p.avatar), ' ' + p.nick);
        row.append(mkEl('span', '', i + 1, true), n, mkEl('span', '', p['r_' + TOPMODE], true), mkEl('span', '', p['g_' + TOPMODE], true));
        row.addEventListener('click', () => openProfile(p.id));
        box.appendChild(row);
    });
}

async function openTop(query) {
    $('#top').classList.remove('hidden');
    document.querySelectorAll('#topTabs button').forEach(b => b.classList.toggle('on', b.dataset.mode === TOPMODE));
    const box = $('#topList');
    box.textContent = 'Загрузка...';
    if (!SB) { box.textContent = 'Не удалось загрузить рейтинг.'; return; }
    try {
        let q = SB.from('profiles').select(PLAYER_COLS).order('r_' + TOPMODE, { ascending: false }).limit(20);
        if (query) q = q.ilike('nick', '%' + query + '%'); else q = q.gt('g_' + TOPMODE, 0);
        const { data, error } = await q;
        if (error) throw error;
        if (!data.length && !query) { box.textContent = 'Пока никого нет.'; return; }
        renderPlayers(box, data);
    } catch (e) { box.textContent = 'Не удалось загрузить рейтинг.'; }
}
function findPlayers() { openTop($('#topSearch').value.trim().replace(/[%_,()*\\]/g, '')); }

/* ---------- Профиль игрока: статистика, график рейтинга, история партий ---------- */
// Аватар: либо смайлик, либо картинка-достижение вида «ach:beta» (картинка берётся из описания достижения)
function avaNode(avatar) {
    if (typeof avatar === 'string' && avatar.startsWith('ach:')) {
        const d = ACH[avatar.slice(4)];
        if (d && d.img) { const im = document.createElement('img'); im.src = d.img; im.alt = d.name; im.className = 'ava-img'; return im; }
    }
    if (typeof avatar === 'string' && avatar.startsWith('ava:')) {
        const d = AVA_BY[avatar.slice(4)];
        if (d) { const sp = document.createElement('span'); sp.className = 'ava-new' + (d.orb ? ' ava-orb a-' + d.id : ''); sp.textContent = d.e; return sp; }
    }
    return document.createTextNode(avatar && !/^(ach|ava):/.test(String(avatar)) ? avatar : '👤');
}
const ACH = { beta: { name: 'Бета-тестер', desc: 'Участвовал в бета-тестировании SpellsChess', img: 'achievements/beta.png' } };
const heroLabel = id => (HEROES[id] ? HEROES[id].icon + ' ' + HEROES[id].name : '—');
const AVATARS = [...new Set([...Object.values(HEROES).filter(h => !h.closed).map(h => h.icon), '😎', '😀', '😈', '🤖', '👽', '👻', '💀', '🤡', '🦊', '🐺', '🦁', '🐯', '🐼', '🐸', '🐵', '🦉', '🦅', '🐙', '🦇', '🐉', '🐲', '🦄', '🧙', '🧛', '🧟', '🥷', '🧝', '🧞', '🎭', '🎩', '👑', '🎲', '♟️', '🏆', '💎', '🔮', '🪄', '🗡️', '🛡️', '🏹', '🔥', '❄️', '⚡', '🌙', '☀️', '🌈', '🍀', '🍕', '🍩', '🚀', '🛸', '🎯', '🧿'])];

async function openProfile(uid, selMode) {
    if (!SB || !/^[0-9a-f-]{36}$/i.test(uid || '')) return;
    $('#prof').classList.remove('hidden');
    const gl = $('#profGames');
    $('#profNick').textContent = '…'; $('#profAva').textContent = ''; $('#profSub').textContent = '';
    $('#profStats').textContent = ''; $('#profGraph').innerHTML = '';
    $('#profAvaPick').classList.add('hidden'); $('#profAvaBtn').classList.add('hidden');
    $('#profDelBtn').classList.add('hidden'); $('#profBlockBtn').classList.add('hidden'); $('#profNickBtn').classList.add('hidden'); $('#profPassBtn').classList.add('hidden');
    gl.textContent = 'Загрузка...';
    try {
        const pr = await SB.from('profiles').select(PLAYER_COLS + ',created_at').eq('id', uid).maybeSingle();
        if (pr.error) throw pr.error;
        const p = pr.data;
        if (!p) { $('#profNick').textContent = ''; gl.textContent = 'Игрок не найден.'; return; }
        const gm = await SB.from('games').select('id,white,black,result,created_at,white_hero,black_hero,white_delta,black_delta,reason,moves,rated,seed,mode')
            .or(`white.eq.${uid},black.eq.${uid}`).order('created_at', { ascending: false }).limit(30);
        if (gm.error) throw gm.error;
        const games = gm.data || [];
        const oppIds = [...new Set(games.map(g => (g.white === uid ? g.black : g.white)))];
        const names = {};
        if (oppIds.length) { const o = await SB.from('profiles').select('id,nick,avatar').in('id', oppIds); (o.data || []).forEach(x => { names[x.id] = x; }); }

        $('#profNick').textContent = p.nick; applyNickEl($('#profNick'), null); loadProfNickColor(uid);
        $('#profAva').textContent = '';
        $('#profAva').appendChild(avaNode(p.avatar));
        $('#profSub').textContent = p.created_at ? (LANG === 'en' ? 'Joined ' : 'На сайте с ') + new Date(p.created_at).toLocaleDateString() : '';
        const mine = ACC.user && ACC.user.id === uid;
        $('#profAvaBtn').classList.toggle('hidden', !mine);
        PROF.uid = uid;
        $('#profDelBtn').classList.toggle('hidden', !mine);
        $('#profNickBtn').classList.toggle('hidden', !mine); $('#profPassBtn').classList.toggle('hidden', !mine);
        $('#profBlockBtn').classList.toggle('hidden', !!mine);
        $('#profBlockBtn').textContent = isBlocked(uid) ? '✅ Разблокировать' : '🚫 Заблокировать';

        // Достижения
        const achBox = $('#profAch'); achBox.textContent = ''; $('#profAchH').classList.add('hidden');
        try {
            const ar = await SB.from('user_achievements').select('ach').eq('user_id', uid);
            (ar.data || []).forEach(x => {
                const d = ACH[x.ach];
                if (!d) return;
                const bx = mkEl('div', 'ach');
                bx.title = d.name + ' — ' + d.desc;
                const im = document.createElement('img');
                im.src = d.img; im.alt = d.name;
                bx.append(im, mkEl('span', '', d.name));
                achBox.appendChild(bx);
                $('#profAchH').classList.remove('hidden');
            });
        } catch (e) { /* достижения необязательны */ }

        // Рейтинги: у каждого режима свой; нажатие на режим показывает его график
        const keys = Object.keys(MODES);
        const sel = (selMode && MODES[selMode]) ? selMode : keys.slice().sort((a, b) => p['g_' + b] - p['g_' + a])[0] && p['g_' + keys.slice().sort((a, b) => p['g_' + b] - p['g_' + a])[0]] > 0 ? keys.slice().sort((a, b) => p['g_' + b] - p['g_' + a])[0] : 'blitz';
        const stats = $('#profStats');
        keys.forEach(k => {
            const d = mkEl('div', 'stat-box mode-box' + (k === sel ? ' sel' : ''));
            d.append(mkEl('b', '', p['r_' + k], true), mkEl('span', '', modeName(k) + ' · ' + p['g_' + k], true));
            d.addEventListener('click', () => openProfile(uid, k));
            stats.appendChild(d);
        });
        const total = p.wins + p.losses + p.draws;
        const heroCount = {};
        games.forEach(g => { const hid = g.white === uid ? g.white_hero : g.black_hero; if (hid) heroCount[hid] = (heroCount[hid] || 0) + 1; });
        const fav = Object.keys(heroCount).sort((a, b) => heroCount[b] - heroCount[a])[0];
        const box = (label, val, notr) => { const d = mkEl('div', 'stat-box'); d.append(mkEl('b', '', val, notr), mkEl('span', '', label)); return d; };
        stats.append(box('Партий', total, true), box('Побед %', total ? Math.round(100 * p.wins / total) + '%' : '—', true), box('Любимый герой', fav ? heroLabel(fav) : '—'));

        // График выбранного режима: идём от текущего значения назад по изменениям
        const deltaOf = g => (g.white === uid ? g.white_delta : g.black_delta) || 0;
        const ratings = [p['r_' + sel]];
        games.filter(g => g.mode === sel).forEach(g => { ratings.unshift(ratings[0] - deltaOf(g)); });
        if (ratings.length > 1) {
            const lo = Math.min(...ratings), hi = Math.max(...ratings), span = Math.max(hi - lo, 10);
            const pts = ratings.map((v, i) => `${(i / (ratings.length - 1)) * 292 + 4},${62 - ((v - lo) / span) * 54 + 4}`).join(' ');
            $('#profGraph').innerHTML = `<polyline points="${pts}"/>`;
        }

        // История партий
        gl.textContent = '';
        if (!games.length) gl.textContent = 'Партий пока нет.';
        games.forEach(g => {
            const my = g.white === uid, oppId = my ? g.black : g.white, opp = names[oppId];
            const res = g.result === 'd' ? 'd' : ((g.result === 'w') === my ? 'w' : 'l');
            const d = my ? g.white_delta : g.black_delta;
            const row = mkEl('div', 'game-row ' + res);
            const oppEl = mkEl('span', 'opp-link', '', true);
            if (opp) oppEl.append(avaNode(opp.avatar), ' ' + opp.nick); else oppEl.textContent = '?';
            oppEl.addEventListener('click', () => openProfile(oppId));
            row.append(
                mkEl('span', '', new Date(g.created_at).toLocaleDateString(), true),
                oppEl,
                mkEl('span', 'badge', res === 'w' ? 'Победа' : res === 'l' ? 'Поражение' : 'Ничья'),
                mkEl('span', 'delta', d == null ? '' : (d > 0 ? '+' : '') + d, true)
            );
            const sub = mkEl('span', 'game-sub');
            sub.append(mkEl('span', '', heroLabel(my ? g.white_hero : g.black_hero) + ' vs ' + heroLabel(my ? g.black_hero : g.white_hero)));
            if (g.mode) sub.append(mkEl('span', '', ' · ' + modeName(g.mode), true));
            else if (g.rated === false) sub.append(mkEl('span', 'tag-friendly', ' · Дружеская'));
            if (g.reason) sub.append(mkEl('span', '', ' · ' + g.reason));
            if (g.moves) sub.append(mkEl('span', '', ' · ' + g.moves + (LANG === 'en' ? ' moves' : ' ходов'), true));
            if (g.seed != null) {
                const wn = my ? p.nick : (opp ? opp.nick : '?'), bn = my ? (opp ? opp.nick : '?') : p.nick;
                const rb = mkEl('button', 'small-btn rp-btn', '▶ Повтор');
                rb.addEventListener('click', () => watchReplay(g.id, wn + ' ⚔ ' + bn));
                sub.append(rb);
            }
            row.appendChild(sub);
            gl.appendChild(row);
        });
    } catch (e) { gl.textContent = 'Не удалось загрузить профиль.'; }
}

async function loadProfNickColor(uid) {      // цвет ника в профиле (отдельным запросом, чтобы профиль открывался и без колонки cosmetics)
    try {
        const r = await SB.from('profiles').select('cosmetics').eq('id', uid).maybeSingle();
        if (!r.error && r.data && $('#profNick').textContent) applyNickEl($('#profNick'), r.data.cosmetics);
    } catch (e) { /* без цвета */ }
}

async function openAvatarPick() {
    const box = $('#profAvaPick');
    if (!box.classList.contains('hidden')) { box.classList.add('hidden'); return; }
    box.textContent = '';
    // картинки-достижения, которые есть у игрока (любое достижение с картинкой подходит автоматически)
    let owned = [];
    try {
        const r = await SB.from('user_achievements').select('ach').eq('user_id', ACC.user.id);
        owned = (r.data || []).map(x => x.ach).filter(a => ACH[a] && ACH[a].img).map(a => 'ach:' + a);
    } catch (e) { /* останутся только смайлики */ }
    [...owned, ...AVATARS].forEach(a => {
        const b = document.createElement('button');
        b.setAttribute('data-notr', '');
        b.appendChild(avaNode(a));
        if (a.startsWith('ach:')) { b.classList.add('ava-ach'); b.title = ACH[a.slice(4)].name; }
        b.addEventListener('click', async () => {
            const { error } = await SB.rpc('set_avatar', { p_avatar: a });
            if (error) { uiAlert(authError(error)); return; }
            ACC.loading = false; await loadProfile();
            if (ACC.user) openProfile(ACC.user.id);
        });
        box.appendChild(b);
    });
    await loadUnlocks();      // новые аватарки из коллекции: бесплатные и уже открытые за шар
    COS.avas.filter(it => !it.orb || cosOwned('ava', it)).forEach(it => {
        const b = document.createElement('button');
        b.setAttribute('data-notr', '');
        b.appendChild(avaNode('ava:' + it.id));
        b.addEventListener('click', async () => {
            const { error } = await SB.rpc('set_avatar_item', { p_ava: 'ava:' + it.id });
            if (error) { uiAlert(authError(error)); return; }
            ACC.loading = false; await loadProfile();
            if (ACC.user) openProfile(ACC.user.id);
        });
        box.appendChild(b);
    });
    box.classList.remove('hidden');

}

$('#accBtn').addEventListener('click', () => {
    if (!SB) { uiAlert('Не загрузилась библиотека входа: проверьте интернет и обновите страницу.'); return; }
    openAuth('login');
});
$('#accName').addEventListener('click', () => { if (!ACC.user) return; if (ACC.profile) openProfile(ACC.user.id); else openAuth('nick'); });
$('#accOut').addEventListener('click', async () => { if (SB) { try { await SB.auth.signOut(); } catch (e) { /* выйдем и так */ } } ACC.user = null; ACC.profile = null; ACC.needNick = false; accRefresh(); });
$('#accTop').addEventListener('click', () => { $('#topSearch').value = ''; openTop(); });
$('#topFind').addEventListener('click', findPlayers);
$('#topTabs').addEventListener('click', e => { const b = e.target.closest('button[data-mode]'); if (!b) return; TOPMODE = b.dataset.mode; findPlayers(); });
$('#topSearch').addEventListener('keydown', e => { if (e.key === 'Enter') findPlayers(); });
$('#profClose').addEventListener('click', () => $('#prof').classList.add('hidden'));
$('#profAvaBtn').addEventListener('click', openAvatarPick);
$('#profNickBtn').addEventListener('click', async () => {
    if (!SB || !ACC.user) return;
    await loadUnlocks();
    if (UNL.orbs < 1) { uiAlert(L('Чтобы сменить ник, нужен 1 магический шар. Его дают после каждой рейтинговой партии (победа, поражение или ничья).', 'Changing your nickname costs 1 magic orb. You get one after every rated game (win, loss or draw).')); return; }
    $('#prof').classList.add('hidden');
    $('#authNick').value = ACC.profile ? ACC.profile.nick : '';
    openAuth('changenick');
});
$('#profPassBtn').addEventListener('click', () => {
    if (!SB || !ACC.user) return;
    $('#prof').classList.add('hidden');
    $('#authPass').value = ''; $('#authPass2').value = '';
    openAuth('newpass');
});
$('#setupPeer').addEventListener('click', () => { if (NET.oppId) openProfile(NET.oppId); });
$('#topClose').addEventListener('click', () => $('#top').classList.add('hidden'));
$('#accColl').addEventListener('click', () => {
    $('#coll').classList.remove('hidden');
    renderCollection();
    loadUnlocks().then(() => { if (!$('#coll').classList.contains('hidden')) renderCollection(); });
});
$('#collClose').addEventListener('click', () => $('#coll').classList.add('hidden'));
$('#collBody').addEventListener('click', e => {
    const tb = e.target.closest('[data-ctab]');
    if (tb) { COLL.tab = tb.dataset.ctab; renderCollection(); return; }
    const fb = e.target.closest('[data-fold]');
    if (fb) { const k = fb.dataset.fold; if (COLL.open.has(k)) COLL.open.delete(k); else COLL.open.add(k); renderCollection(); return; }
    const cv = e.target.closest('[data-cav]');
    if (cv) { cavPick(cv.dataset.cav); return; }
    const cb = e.target.closest('[data-cus]');
    if (cb) { cusPick(cb.dataset.cus); return; }
    const th = e.target.closest('[data-theme]');
    if (th) { applyTheme(th.dataset.theme); renderCollection(); return; }
    const card = e.target.closest('.hero-card');
    if (!card) return;
    const id = card.dataset.hero;
    if (e.target.closest('.hc-more')) { if (collOpen.has(id)) collOpen.delete(id); else collOpen.add(id); renderCollection(); return; }
    if (e.target.closest('.hc-unlock')) tryUnlock(id, card);
});
$('#collBody').addEventListener('change', e => { if (e.target.id === 'cusColor') cusPick('nc:' + e.target.value); });
$('#authSubmit').addEventListener('click', authSubmit);
$('#authSwitch').addEventListener('click', () => openAuth(authMode === 'login' ? 'signup' : 'login'));
$('#authForgot').addEventListener('click', () => openAuth('reset'));
$('#authClose').addEventListener('click', () => $('#auth').classList.add('hidden'));
['authEmail', 'authPass', 'authNick'].forEach(id => $('#' + id).addEventListener('keydown', e => { if (e.key === 'Enter') authSubmit(); }));
$('#authGoogle').addEventListener('click', async () => {
    if (!SB) { authMsg('Не загрузилась библиотека входа: проверьте интернет и обновите страницу.'); return; }
    const { error } = await SB.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
    if (error) authMsg(authError(error));
});

if (SB) {
    SB.auth.onAuthStateChange((ev, session) => {
        if (ev === 'PASSWORD_RECOVERY') setTimeout(() => openAuth('newpass'), 0);      // человек пришёл по ссылке из письма
        const prev = ACC.user && ACC.user.id;
        ACC.user = session ? session.user : null;
        if (!ACC.user) { ACC.profile = null; ACC.needNick = false; UNL.orbs = 0; UNL.heroes = []; UNL.items = []; accRefresh(); return; }
        if (ACC.user.id !== prev) ACC.profile = null;
        accRefresh();
        if (!ACC.profile) setTimeout(loadProfile, 0);
        setTimeout(loadUnlocks, 0);
    });
}


/* ---------- Выход из онлайн-партии (на экране выбора героев) и сообщение «оппонент отключился» ---------- */
function markOppLeft() {
    const sn = $('#setupNet');
    sn.classList.remove('hidden');
    sn.classList.add('warn');
    sn.textContent = '⚠️ Оппонент отключился.';
    $('#setupPeer').classList.add('hidden');
    buildSetup();
}
$('#setupLeave').addEventListener('click', () => {
    if (!NET.on) { $('#lobby').classList.remove('hidden'); return; }      // игра на одном экране: просто назад в главное меню
    if (!uiConfirm('Выйти из партии?')) return;
    clearResume();
    netSend({ t: 'leave' });
    $('#setupLeave').disabled = true;
    setTimeout(() => { try { if (NET.conn && NET.conn.close) NET.conn.close(); } catch (e) { /* всё равно перезагрузим */ } location.reload(); }, 500);
});
$('#setupLeave').classList.remove('hidden');      // кнопка «Выйти» видна и при игре за одним экраном (возвращает в главное меню)


/* =====================================================================
   ПОВТОР ПАРТИИ: берём записанные действия игроков и проигрываем их заново на том же «зерне».
   Игра полностью детерминирована (так же работает онлайн), поэтому получается точная копия партии.
   ===================================================================== */
const REPLAY = { on: false, timer: null, ev: [], pfx: [] };      // ev[i]: звуки, анимации и баннеры хода, после которого получился снимок i

async function watchReplay(gid, title) {
    if (NET.on) { uiAlert('Сначала выйдите из онлайн-партии.'); return; }
    if (!SB) return;
    try {
        const r = await SB.from('games').select('seed,white_hero,black_hero,log').eq('id', gid).maybeSingle();
        const d = r.data;
        if (r.error || !d || d.seed == null || !Array.isArray(d.log) || !HEROES[d.white_hero] || !HEROES[d.black_hero]) { uiAlert('Для этой партии записи ходов нет.'); return; }
        startReplay(d, title);
    } catch (e) { uiAlert('Не удалось загрузить повтор.'); }
}

function startReplay(d, title) {
    ['prof', 'top', 'auth', 'lobby', 'setup', 'gameover', 'promo'].forEach(id => $('#' + id).classList.add('hidden'));
    REPLAY.on = true;
    showGhosts = true; showInvis = true; showTraps = true;
    selectedHeroes = { w: d.white_hero, b: d.black_hero };
    _seed = d.seed;
    CUSTOM = null;
    let rlog = d.log;
    if (rlog.length && rlog[0] && rlog[0].t === 'cfg') { CUSTOM = normCfg(rlog[0].c); rlog = rlog.slice(1); }      // партия на своей доске: первая запись содержит саму доску
    startGame();
    CLOCK.on = false;
    const animWas = { ...ANIM };
    ANIM.board = true; ANIM.banner = true;      // для записи нужны настоящие эффекты; проигрываться они будут по одному, при перемотке вперёд
    REPLAY.ev = []; REPLAY.pfx = [];
    REPLAY_REC = [];      // пока идёт промотка, звуки и анимации не играются, а записываются по ходам
    let carry = [];
    try {
        for (const m of rlog) {
            if (!G || G.over) break;
            const before = REW.snaps.length;
            try { applyInput(m); } catch (e) { break; }
            carry = carry.concat(REPLAY_REC); REPLAY_REC = [];
            if (REW.snaps.length > before && carry.length) { REPLAY.ev[before] = carry; carry = []; }
        }
    } finally {
        REPLAY_REC = null;
        Object.assign(ANIM, animWas);
        ANIMQ.length = 0; ANIM_HIDE.length = 0;
        if (G) G.fx = [];
    }
    $('#app').classList.add('replaying');
    $('#replayBar').classList.remove('hidden');
    $('#rpTitle').textContent = (LANG === 'en' ? 'Replay: ' : 'Повтор: ') + title;
    $('#rwPlay').classList.remove('hidden');
    render();
    rewindTo(0);
}

function replayAuto() {
    const btn = $('#rwPlay');
    if (REPLAY.timer) { clearTimeout(REPLAY.timer); REPLAY.timer = null; btn.textContent = '▶▶'; return; }
    btn.textContent = '⏸';
    const tick = () => {
        const last = REW.snaps.length - 1, cur = REW.idx < 0 ? last : REW.idx;
        if (cur >= last) { replayAuto(); return; }
        rewindTo(cur + 1);
        const ev = REPLAY.ev[cur + 1] || [];      // на ходах со способностями и полётами ждём подольше, чтобы анимация успела доиграть
        const wait = ev.some(e => e.k === 'banner') ? 2000 : ev.some(e => e.k === 'anim' || e.k === 'tomato') ? 1300 : 800;
        REPLAY.timer = setTimeout(tick, wait);
    };
    REPLAY.timer = setTimeout(tick, 0);
}
$('#rwPlay').addEventListener('click', replayAuto);
$('#rpExit').addEventListener('click', () => location.reload());
['btnDraw', 'btnResign', 'btnNew', 'btnEnd'].forEach(id => $('#' + id).addEventListener('click', e => { if (REPLAY.on) { e.stopImmediatePropagation(); e.preventDefault(); } }, true));


/* =====================================================================
   СТАРТ ПАРТИИ: быстрый поиск (рейтинг), комнаты (дружеские), игра на одном экране
   ===================================================================== */
const ROOMS = { timer: null };
const sleep = ms => new Promise(ok => setTimeout(ok, ms));
const roomsMsg = t => { $('#roomsMsg').textContent = t || ''; };

function showWait(text) {
    $('#searchText').textContent = text;
    $('#searchBox').classList.remove('hidden');
    document.querySelectorAll('#quickModes button').forEach(b => { b.disabled = true; });
    $('#lobbyRooms').disabled = true;
}
$('#searchCancel').addEventListener('click', () => location.reload());

// ----- быстрый поиск: рейтинговая партия, четыре режима -----
async function startQuick(mode) {
    while (!RELAY_CHECKED) { lobbyStatus('Сервер просыпается, подождите немного...'); await sleep(1000); }
    if (!RELAY) { lobbyStatus('Быстрый поиск работает только на сайте с сервером игры.'); return; }
    if (!ACC.user || !ACC.profile) {
        lobbyStatus('Рейтинговые партии доступны после входа в аккаунт.');
        if (SB && !ACC.user) openAuth('login');
        return;
    }
    try {
        const j = await (await fetch(API + '/quick?mode=' + mode)).json();
        if (!j.room) { lobbyStatus('Сервер занят, попробуйте позже.'); return; }
        NET.mode = mode; NET.rated = true; NET.tc = MODES[mode].min; NET.inc = 0; NET.fischer = false; NET.custom = false; CUSTOM = null;
        NET.host = j.role === 'host'; NET.hostColor = 'w';
        lobbyStatus('');
        showWait(NET.host ? L(`Ищем соперника: ${modeName(mode)}...`, `Looking for an opponent: ${modeName(mode)}...`) : L('Соперник найден, подключаемся...', 'Opponent found, connecting...'));
        attachConn(relayConn(j.room, j.role));
    } catch (e) { lobbyStatus('Не удалось связаться с сервером.'); }
}
$('#quickModes').addEventListener('click', e => {
    const b = e.target.closest('button[data-mode]');
    if (b && !b.disabled) startQuick(b.dataset.mode);
});

// ----- игра на одном экране -----
$('#lobbyLocal').addEventListener('click', () => { BOT.want = false; BOT.on = false; $('#local h2').textContent = 'Игра на одном экране'; $('#localBotBox').classList.add('hidden'); timePicker($('#localTimePick'), LOCALSET, saveTimes); boardPicker($('#localBoardPick'), LOCALBOARD, true); $('#localMsg').textContent = ''; $('#local').classList.remove('hidden'); });
function botPickRefresh() {
    document.querySelectorAll('#localBotColor button').forEach(b => b.classList.toggle('on', b.dataset.bc === BOT.color));
    document.querySelectorAll('#localBotLevel button').forEach(b => b.classList.toggle('on', +b.dataset.bl === BOT.level));
}
document.querySelectorAll('#localBotColor button').forEach(b => b.addEventListener('click', () => { BOT.color = b.dataset.bc; botPickRefresh(); }));
document.querySelectorAll('#localBotLevel button').forEach(b => b.addEventListener('click', () => { BOT.level = +b.dataset.bl; botPickRefresh(); }));
$('#lobbyBot').addEventListener('click', () => { BOT.want = true; $('#local h2').textContent = 'Игра с ботом'; $('#localBotBox').classList.remove('hidden'); botPickRefresh(); timePicker($('#localTimePick'), LOCALSET, saveTimes); boardPicker($('#localBoardPick'), LOCALBOARD, true); $('#localMsg').textContent = ''; $('#local').classList.remove('hidden'); });
$('#localClose').addEventListener('click', () => { BOT.want = false; $('#local').classList.add('hidden'); });
$('#localStart').addEventListener('click', () => {
    if (LOCALBOARD.mode === 'custom' && !LOCALBOARD.cfg) { $('#localMsg').textContent = L('Сначала выберите доску в редакторе.', 'First choose a board in the editor.'); return; }
    CUSTOM = LOCALBOARD.mode === 'custom' ? LOCALBOARD.cfg : null;
    NET.custom = false;
    BOT.on = BOT.want; BOT.want = false;      // игра с ботом: цвет человека выбран в окне
    BOT.mem = {}; BOT.prevVis = {}; BOT.lastMoved = null; BOT.trackKey = '';
    if (BOT.on) { const mine = BOT.color === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : BOT.color; BOT.side = other(mine); }
    ['w', 'b'].forEach(x => { const h2 = document.querySelector('.side-pick[data-side="' + x + '"] h2'); if (h2) h2.textContent = (x === 'w' ? 'Белые' : 'Чёрные') + (BOT.on && BOT.side === x ? ': бот 🤖' : ''); });
    saveTimes(); $('#local').classList.add('hidden'); $('#lobby').classList.add('hidden');
});

// ----- комнаты: создать (время, добавка, пароль) или войти -----
async function loadRooms() {
    const box = $('#roomsList');
    try {
        const list = await (await fetch(API + '/lobby/list')).json();
        box.textContent = '';
        if (!list.length) { box.textContent = 'Открытых комнат пока нет.'; return; }
        list.forEach(rm => {
            const row = mkEl('div', 'room-row');
            const left = mkEl('div');
            left.append(mkEl('div', '', (rm.pass ? '🔒 ' : '') + (rm.nick || L('Гость', 'Guest')), true));
            left.append(mkEl('div', 'room-sub', fmtTime(rm.min, rm.inc), true));
            const btn = mkEl('button', 'small-btn', 'Войти');
            row.append(left, btn);
            const pwBox = mkEl('div', 'room-pw hidden');
            const inp = document.createElement('input');
            inp.type = 'password'; inp.maxLength = 20; inp.placeholder = 'Пароль'; inp.autocomplete = 'off';
            pwBox.appendChild(inp);
            if (rm.pass) row.appendChild(pwBox);
            const go = () => {
                if (rm.pass && pwBox.classList.contains('hidden')) { pwBox.classList.remove('hidden'); inp.focus(); return; }
                joinListed(rm.room, inp.value);
            };
            btn.addEventListener('click', go);
            inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
            box.appendChild(row);
        });
    } catch (e) { box.textContent = 'Не удалось загрузить список комнат.'; }
}

function openRooms() {
    if (NET.on) return;
    roomsMsg('');
    timePicker($('#roomTimePick'), ROOMSET, saveTimes);
    boardPicker($('#roomBoardPick'), ROOMBOARD, true);
    colorPicker($('#roomColorPick'), ROOMCOLOR);
    $('#rooms').classList.remove('hidden');
    $('#roomsList').textContent = 'Загрузка...';
    loadRooms();
    clearInterval(ROOMS.timer);
    ROOMS.timer = setInterval(() => { if ($('#rooms').classList.contains('hidden')) { clearInterval(ROOMS.timer); return; } if (!document.activeElement || document.activeElement.type !== 'password') loadRooms(); }, 5000);
}
function closeRooms() { clearInterval(ROOMS.timer); $('#rooms').classList.add('hidden'); }

async function makeListedRoom() {
    if (!RELAY) { roomsMsg('Комнаты работают только на сайте с сервером игры.'); return; }
    if (ROOMBOARD.mode === 'custom' && !ROOMBOARD.cfg) { roomsMsg(L('Сначала выберите доску в редакторе.', 'First choose a board in the editor.')); return; }
    const btn = $('#roomMake');
    btn.disabled = true;
    try {
        let token = '';
        try { if (SB) { const { data } = await SB.auth.getSession(); if (data && data.session) token = data.session.access_token; } } catch (e) { /* без входа тоже можно */ }
        saveTimes();
        const pass = $('#roomPass').value;
        const j = await (await fetch(API + '/lobby/create', { method: 'POST', body: JSON.stringify({ min: ROOMSET.min, inc: ROOMSET.inc, pass, token }) })).json();
        if (!j.room) { roomsMsg('Сервер занят, попробуйте позже.'); return; }
        NET.tc = ROOMSET.min; NET.inc = ROOMSET.inc; NET.rated = false; NET.mode = null; NET.host = true; NET.hostColor = ROOMCOLOR.v === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : ROOMCOLOR.v; NET.fischer = ROOMBOARD.mode === 'fischer'; CUSTOM = ROOMBOARD.mode === 'custom' ? ROOMBOARD.cfg : null; NET.custom = !!CUSTOM;
        closeRooms();
        showWait(pass ? L('Комната создана (с паролем). Ждём соперника...', 'Room created (password-protected). Waiting for an opponent...') : L('Комната создана и видна в списке. Ждём соперника...', 'Room created and visible in the list. Waiting for an opponent...'));
        attachConn(relayConn(j.room, 'host'));
    } catch (e) { roomsMsg('Не удалось связаться с сервером.'); }
    finally { btn.disabled = false; }
}

async function joinListed(room, pw) {
    try {
        const r = await fetch(API + '/lobby/join', { method: 'POST', body: JSON.stringify({ room, pw }) });
        const j = await r.json().catch(() => ({}));
        if (r.status === 403) { roomsMsg('Неверный пароль.'); return; }
        if (r.status === 429) { roomsMsg('Слишком много попыток, подождите минуту.'); return; }
        if (!r.ok || !j.ticket) { roomsMsg('Комната уже занята или закрыта.'); loadRooms(); return; }
        NET.host = false; NET.hostColor = 'w'; NET.tc = undefined; NET.inc = 0; NET.rated = false; NET.mode = null; NET.fischer = false; NET.custom = false; CUSTOM = null;
        closeRooms();
        showWait(L('Подключаемся...', 'Connecting...'));
        attachConn(relayConn(room, 'guest', j.ticket));
    } catch (e) { roomsMsg('Не удалось связаться с сервером.'); }
}

$('#lobbyRooms').addEventListener('click', () => whenRelayChecked(() => { if (!RELAY) { lobbyStatus('Список комнат работает только на сайте с сервером игры.'); return; } openRooms(); }));
$('#roomMake').addEventListener('click', makeListedRoom);
$('#roomsRefresh').addEventListener('click', () => { roomsMsg(''); loadRooms(); });
$('#roomsClose').addEventListener('click', closeRooms);

/* =====================================================================
   БЕЗОПАСНОСТЬ ИГРОКОВ: блокировка, жалобы, удаление аккаунта (требования Google Play и App Store)
   ===================================================================== */
const PROF = { uid: null };
const BLOCK = new Set();
try { JSON.parse(localStorage.getItem('sc_blocked') || '[]').forEach(x => { if (/^[0-9a-f-]{36}$/i.test(x)) BLOCK.add(x); }); } catch (e) { }
const saveBlock = () => { try { localStorage.setItem('sc_blocked', JSON.stringify([...BLOCK])); } catch (e) { /* не страшно */ } };
function isBlocked(uid) { return !!uid && BLOCK.has(uid); }

$('#profBlockBtn').addEventListener('click', () => {
    if (!PROF.uid) return;
    if (BLOCK.has(PROF.uid)) { BLOCK.delete(PROF.uid); }
    else { BLOCK.add(PROF.uid); if (NET.on && NET.oppId === PROF.uid) { NET.muted = true; renderChat(); } }
    saveBlock();
    $('#profBlockBtn').textContent = isBlocked(PROF.uid) ? '✅ Разблокировать' : '🚫 Заблокировать';
});

$('#chatBlock').addEventListener('click', () => {
    if (!NET.on) return;
    if (!NET.oppId) { uiAlert('Этот игрок без аккаунта, заблокировать можно только вошедших игроков. Сообщения можно заглушить кнопкой 🔔.'); return; }
    if (!uiConfirm('Заблокировать этого игрока? Его сообщения будут скрыты. Разблокировать можно в его профиле.')) return;
    BLOCK.add(NET.oppId); saveBlock();
    NET.muted = true; renderChat();
});

function openReport() {
    if (!NET.on) return;
    if (!(NET.conn && NET.conn.info)) { uiAlert('Жалобы работают в играх через сервер.'); return; }
    $('#reportMsg').textContent = '';
    $('#reportText').value = '';
    $('#report').classList.remove('hidden');
}
$('#chatReport').addEventListener('click', openReport);
$('#reportClose').addEventListener('click', () => $('#report').classList.add('hidden'));
$('#reportSend').addEventListener('click', async () => {
    const i = NET.conn && NET.conn.info;
    if (!i) return;
    const btn = $('#reportSend');
    btn.disabled = true;
    try {
        const r = await fetch(API + `/report?room=${i.code}&role=${i.role}&sid=${i.sid}`, { method: 'POST', body: JSON.stringify({ reason: $('#reportReason').value, text: $('#reportText').value }) });
        if (r.status === 429) { $('#reportMsg').textContent = 'Жалобу можно отправлять не чаще раза в 30 секунд.'; return; }
        if (!r.ok) { $('#reportMsg').textContent = 'Не удалось отправить жалобу. Попробуйте ещё раз.'; return; }
        $('#report').classList.add('hidden');
        uiAlert('Жалоба отправлена, спасибо. Мы её рассмотрим.');
    } catch (e) { $('#reportMsg').textContent = 'Не удалось связаться с сервером.'; }
    finally { btn.disabled = false; }
});

$('#profDelBtn').addEventListener('click', async () => {
    if (!SB || !ACC.user) return;
    if (!uiConfirm('Удалить аккаунт навсегда? Профиль, рейтинг и достижения будут стёрты, это нельзя отменить.')) return;
    if (!uiConfirm('Точно удалить? Восстановить аккаунт будет невозможно.')) return;
    const { error } = await SB.rpc('delete_my_account');
    if (error) { uiAlert('Не удалось удалить аккаунт. Попробуйте ещё раз или напишите на eriksonfg510@gmail.com.'); return; }
    try { await SB.auth.signOut(); } catch (e) { /* аккаунта уже нет */ }
    ACC.user = null; ACC.profile = null; ACC.needNick = false;
    accRefresh();
    $('#prof').classList.add('hidden');
    uiAlert('Аккаунт удалён.');
});

/* =====================================================================
   УСТАНОВКА КАК ПРИЛОЖЕНИЕ (PWA)
   ===================================================================== */
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('#installBtn').classList.remove('hidden'); });
window.addEventListener('appinstalled', () => { installEvt = null; $('#installBtn').classList.add('hidden'); });
$('#installBtn').addEventListener('click', async () => {
    if (!installEvt) return;
    installEvt.prompt();
    try { await installEvt.userChoice; } catch (e) { /* пользователь передумал */ }
    installEvt = null;
    $('#installBtn').classList.add('hidden');
});
{
    const standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone && !window.Capacitor) $('#iosHint').classList.remove('hidden');
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.Capacitor) navigator.serviceWorker.register('sw.js').catch(() => { });
}

/* =====================================================================
   РЕДАКТОР ДОСКИ (режим «своя доска»)
   Фигуры хранятся строками: заглавные буквы белые фигуры, строчные чёрные, точка пустая клетка.
   Плитки хранятся списком: { k: вид, r, c, o: владелец, d: направление, id: пара портала, s: знак генератора }.
   ===================================================================== */
const BOARD_SLOTS = 10;
const ED_CH = '.KQRBNPJXHkqrbnpjxh';      // X/x: роботы Инженера (правила лежат в cfg.robs)
//      // J/j: заводные челюсти без таймера жизни
const CLASSIC_ROWS = ['rnbqkbnr', 'pppppppp', '........', '........', '........', '........', 'PPPPPPPP', 'RNBQKBNR'];
const chColor = ch => (ch === ch.toUpperCase() ? 'w' : 'b');
const swapCase = ch => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase());
const ROOMBOARD = { mode: 'classic', cfg: null }, LOCALBOARD = { mode: 'classic', cfg: null };
const ROOMCOLOR = { v: 'r' };      // цвет хозяина комнаты: 'w', 'b' или 'r' (случайный, по умолчанию)
try { const sc = localStorage.getItem('sc_roomcolor'); if (sc === 'w' || sc === 'b' || sc === 'r') ROOMCOLOR.v = sc; } catch (e) { }

const TILE_KINDS = ['wall', 'conv', 'portal', 'gen', 'virus', 'vine', 'ritual', 'hatch', 'trap', 'lure', 'banana', 'burn', 'hog', 'fog', 'charger'];
const TILE_DIRS = { '-1,0': '⬆', '1,0': '⬇', '0,-1': '⬅', '0,1': '➡' };
// 20 цветов для пар порталов: пара получает цвет по своему номеру, дальше цвета идут по кругу
const PORTAL_COLS = ['#ff4646', '#3d8bff', '#39e08b', '#ffd24a', '#c04dff', '#ff8a3d', '#2fd6e6', '#ff5fb8', '#a6e22e', '#6c5ce7',
    '#14b8a6', '#ff7a7a', '#b5651d', '#f1f1f1', '#7ec8ff', '#e040fb', '#98f5c9', '#fa8072', '#8a9a2b', '#4f6bff'];
function portalMarkHtml(id, rank) {
    const col = PORTAL_COLS[(id - 1) % PORTAL_COLS.length];
    return `<div class="portal-mark" style="background:radial-gradient(circle, rgba(0,0,0,.65), ${col});color:${col}"><span>⇄</span><i class="pn">${rank}</i></div>`;
}
// Что показывается в панели плиток. own: у плитки есть владелец; dir: нужно направление; pair: пара портала
const TILE_PALETTE = [
    { id: 'wall', k: 'wall', ico: '🧱', ru: 'Стена', en: 'Wall' },
    { id: 'conv', k: 'conv', ico: '➡', ru: 'Конвейер', en: 'Conveyor', own: true, dir: true },
    { id: 'portal', k: 'portal', ico: '🌀', ru: 'Портал (пары без ограничения)', en: 'Portal (any number of pairs)', pair: true },
    { id: 'gen+', k: 'gen', s: '+', ico: '＋', ru: 'Короткое замыкание +', en: 'Short circuit +', own: true },
    { id: 'gen-', k: 'gen', s: '-', ico: '－', ru: 'Короткое замыкание −', en: 'Short circuit −', own: true },
    { id: 'virus', k: 'virus', ico: '☣️', ru: 'Заражённая плитка', en: 'Infected tile', own: true },
    { id: 'vine', k: 'vine', ico: '🌿', ru: 'Лоза', en: 'Vine', own: true },
    { id: 'ritual', k: 'ritual', ico: '🕯️', ru: 'Ритуал', en: 'Ritual', own: true, neu: true },
    { id: 'hatch', k: 'hatch', ico: '🪵', ru: 'Потайной люк', en: 'Trapdoor', own: true },
    { id: 'trap', k: 'trap', ico: '🪤', ru: 'Капкан', en: 'Snare', own: true, neu: true },
    { id: 'lure', k: 'lure', ico: '🎣', ru: 'Приманка', en: 'Lure', own: true, neu: true },
    { id: 'banana', k: 'banana', ico: '🍌', ru: 'Банан', en: 'Banana', own: true, neu: true, dir: true },
    { id: 'burn', k: 'burn', ico: '🔥', ru: 'Горящая клетка', en: 'Burning square', own: true },
    { id: 'hog', k: 'hog', ico: '⏳', ru: 'Ход сурка', en: 'Groundhog tile', own: true },
    { id: 'charger', k: 'charger', ico: '🔋', ru: 'Плитка-зарядка', en: 'Charger tile', own: true },
    { id: 'fog', k: 'fog', ico: '🌫️', ru: 'Дым (поверх всего)', en: 'Smoke (over anything)' }
];

// Проверка и приведение доски к единому виду (годится и для данных от соперника)
const MAX_N = 16;      // самый большой размер доски
function normCfg(x) {
    if (!x || !Array.isArray(x.rows) || x.rows.length < 8 || x.rows.length > MAX_N) return null;
    const sz = x.rows.length;
    const rows = [], n = { w: 0, b: 0, kw: 0, kb: 0 };
    for (let r = 0; r < sz; r++) {
        const row = x.rows[r];
        if (typeof row !== 'string' || row.length !== sz) return null;
        for (let c = 0; c < sz; c++) {
            const ch = row[c];
            if (!ED_CH.includes(ch)) return null;
            if ((ch === 'P' || ch === 'p') && (r === 0 || r === sz - 1)) return null;
            if (ch === '.') continue;
            const sd = chColor(ch);
            n[sd]++;
            if (ch.toLowerCase() === 'k') n['k' + sd]++;
        }
        rows.push(row);
    }
    if (!n.w || !n.b) return null;
    const tiles = [], base = new Set(), fogs = new Set(), pairs = {};
    for (const t of (Array.isArray(x.tiles) ? x.tiles.slice(0, 520) : [])) {
        if (!t || !TILE_KINDS.includes(t.k) || !Number.isInteger(t.r) || !Number.isInteger(t.c) || t.r < 0 || t.r >= sz || t.c < 0 || t.c >= sz) return null;
        const key = t.r + ',' + t.c, o = t.o === 'b' ? 'b' : (t.o === 'n' && ['ritual', 'trap', 'lure', 'banana'].includes(t.k)) ? 'n' : 'w', nt = { k: t.k, r: t.r, c: t.c, o };
        if (t.k === 'fog') { if (fogs.has(key)) return null; fogs.add(key); nt.o = 'n'; tiles.push(nt); continue; }      // дым всегда нейтральный (в старых досках владелец сбрасывается)
        if (base.has(key)) return null;
        base.add(key);
        if (t.k === 'wall' && rows[t.r][t.c] !== '.') return null;
        if (t.k === 'conv' || t.k === 'banana') {
            if (!Array.isArray(t.d) || !TILE_DIRS[t.d.join(',')]) return null;
            nt.d = [t.d[0], t.d[1]];
        }
        if (t.k === 'gen') { if (t.s !== '+' && t.s !== '-') return null; nt.s = t.s; }
        if (t.k === 'portal') {
            if (!Number.isInteger(t.id) || t.id < 1 || t.id > 999) return null;
            nt.id = t.id; nt.o = 'n';
            pairs[t.id] = (pairs[t.id] || 0) + 1;
        }
        tiles.push(nt);
    }
    if (Object.values(pairs).some(v => v !== 2)) return null;      // у портала должна быть ровно одна пара
    const robs = [], robKey = new Set();
    for (const o of (Array.isArray(x.robs) ? x.robs.slice(0, 100) : [])) {
        if (!o || !Number.isInteger(o.r) || !Number.isInteger(o.c) || o.r < 0 || o.r >= sz || o.c < 0 || o.c >= sz) return null;
        if (!'Xx'.includes(rows[o.r][o.c])) return null;
        const key = o.r + ',' + o.c;
        if (robKey.has(key)) return null;
        robKey.add(key);
        const rb = normRob(o.rob, sz);
        if (!rb) return null;
        robs.push({ r: o.r, c: o.c, rob: rb });
    }
    for (let r = 0; r < sz; r++) for (let c = 0; c < sz; c++) if ('Xx'.includes(rows[r][c]) && !robKey.has(r + ',' + c)) return null;      // у каждого робота должны быть правила
    const win = {};
    ['w', 'b'].forEach(sd => {
        const k = n['k' + sd];
        win[sd] = k === 0 ? 'all' : (x.win && x.win[sd] === 'all' ? 'all' : 'mate');
    });
    return { v: 2, size: sz, plain: !!x.plain, name: String(x.name || '').slice(0, 20), rows, tiles, robs, win };
}
// Правила робота из редактора (или от соперника): строгая проверка
function normRob(rb, sz) {
    if (!rb || typeof rb !== 'object') return null;
    const dirs = (a, lim, max) => {
        if (!Array.isArray(a) || a.length > max) return null;
        const out = [], seen = new Set();
        for (const d of a) {
            if (!Array.isArray(d) || d.length !== 2 || !d.every(v => Number.isInteger(v) && Math.abs(v) <= lim) || (!d[0] && !d[1])) return null;
            const k = d[0] + ',' + d[1];
            if (seen.has(k)) return null;
            seen.add(k); out.push([d[0], d[1]]);
        }
        return out;
    };
    if (rb.kind === 'wing') {
        const ja = dirs(rb.ja, 2, ENG_MAX_JUMP), jw = dirs(rb.jw, 2, ENG_MAX_JUMP);
        if (!ja || !jw || !ja.length || ja.length + jw.length > ENG_MAX_JUMP) return null;
        if (jw.some(d => ja.some(e => e[0] === d[0] && e[1] === d[1]))) return null;
        return { kind: 'wing', ja, jw };
    }
    if (rb.kind === 'boot') {
        const walk = dirs(rb.walk, 1, 8), atk = dirs(rb.atk, 1, 8);
        if (!walk || !atk || walk.length + atk.length < 1) return null;
        if (!Number.isInteger(rb.wr) || rb.wr < 1 || rb.wr > sz - 1 || !Number.isInteger(rb.ar) || rb.ar < 1 || rb.ar > sz - 1) return null;
        return { kind: 'boot', walk, atk, wr: rb.wr, ar: rb.ar };
    }
    return null;
}

function boardFromCfg(cfg) {
    return cfg.rows.map((row, r) => [...row].map((ch, c) => {
        if (ch === '.') return null;
        const col = chColor(ch), t = ch.toLowerCase(), p = mk(t, col), home = col === 'w' ? cfg.rows.length - 1 : 0, std = cfg.rows.length === 8;      // рокировка только на доске 8×8
        if (t === 'k') p.moved = !(std && r === home && c === 4);                     // рокировка возможна, только если король и ладья на своих местах
        if (t === 'r') p.moved = !(std && r === home && (c === 0 || c === 7));
        if (t === 'h') { p.moved = true; p.hare = { t: 'p', left: Infinity, by: col }; }      // заяц из редактора остаётся зайцем всю партию
        if (t === 'j') { p.moved = true; p.life = Infinity; }      // челюсти из редактора живут всю партию
        if (t === 'x') { p.moved = true; const o = (cfg.robs || []).find(q => q.r === r && q.c === c); if (o) p.rob = JSON.parse(JSON.stringify(o.rob)); }      // робот Инженера со своими правилами
        return p;
    }));
}

// Расставляет плитки из редактора по состоянию партии
function installTiles(g, cfg) {
    let maxId = 0;
    (cfg.tiles || []).forEach(t => {
        const b = { r: t.r, c: t.c, owner: t.o };
        switch (t.k) {
            case 'wall': g.walls.push({ r: t.r, c: t.c }); break;
            case 'conv': g.conv.push({ ...b, dir: [...t.d] }); break;
            case 'portal': g.portals.push({ ...b, id: t.id }); maxId = Math.max(maxId, t.id); break;
            case 'gen': g.gens.push({ ...b, sign: t.s }); break;
            case 'virus': g.virus.push(b); break;
            case 'vine': g.vines.push({ ...b, left: Infinity }); break;
            case 'ritual': g.rituals.push(b); break;
            case 'hatch': g.hatches.push(b); break;
            case 'trap': g.traps.push(b); break;
            case 'lure': g.lureCells.push(b); break;
            case 'banana': g.bananas.push({ ...b, dir: [...t.d] }); break;
            case 'burn': g.burn.push({ ...b, life: Infinity }); break;
            case 'hog': g.hogs.push({ ...b, exempt: null, visible: true }); break;
            case 'fog': g.fogs.push({ ...b, left: Infinity }); break;
            case 'charger': if (!g.chargers) g.chargers = []; g.chargers.push({ r: t.r, c: t.c, owner: t.o }); break;
        }
    });
    if (maxId) g.nextPortal = maxId + 1;
}

function loadSlots() {
    let a = [];
    try { a = JSON.parse(localStorage.getItem('sc_boards') || '[]'); } catch (e) { }
    return Array.from({ length: BOARD_SLOTS }, (_, i) => normCfg(a[i]));
}
function saveSlots(list) { try { localStorage.setItem('sc_boards', JSON.stringify(list)); } catch (e) { } }
const cfgPieceCount = cfg => cfg.rows.join('').replace(/\./g, '').length;
const cfgTileCount = cfg => (cfg.tiles || []).length;

// ---------- состояние редактора ----------
const ED = { n: 8, plain: false, rows: null, tiles: [], robs: [], tool: 'P', tab: 'pieces', tileId: 'wall', opt: { o: 'w', d: [1, 0], pair: 1 }, mirror: 0, slot: 0, win: { w: null, b: null }, onPick: null, msg: '', slots: [] };
const edSideName = sd => (sd === 'w' ? L('белых', 'White') : L('чёрных', 'Black'));
const edBaseAt = (r, c) => ED.tiles.find(t => t.r === r && t.c === c && t.k !== 'fog');
const edFogAt = (r, c) => ED.tiles.find(t => t.r === r && t.c === c && t.k === 'fog');

function edCounts() {
    const n = { w: { n: 0, k: 0 }, b: { n: 0, k: 0 } };
    ED.rows.forEach(row => row.forEach(ch => {
        if (ch === '.') return;
        const sd = chColor(ch);
        n[sd].n++;
        if (ch.toLowerCase() === 'k') n[sd].k++;
    }));
    return n;
}
function edCfg() {
    const cnt = edCounts(), win = {};
    ['w', 'b'].forEach(sd => { win[sd] = cnt[sd].k === 0 ? 'all' : (ED.win[sd] === 'all' ? 'all' : 'mate'); });
    return { v: 2, size: ED.n, plain: !!ED.plain, name: $('#edName').value.trim().slice(0, 20), rows: ED.rows.map(r => r.join('')), tiles: ED.tiles.map(t => ({ ...t, d: t.d ? [...t.d] : undefined })), robs: ED.robs.map(o => ({ r: o.r, c: o.c, rob: JSON.parse(JSON.stringify(o.rob)) })), win };
}

function edOpen(onPick, cfg) {
    const base = cfg || { rows: CLASSIC_ROWS, tiles: [], win: { w: null, b: null }, name: '' };
    ED.n = base.rows.length;
    ED.plain = !!base.plain;
    ED.rows = base.rows.map(r => [...r]);
    ED.tiles = (base.tiles || []).map(t => ({ ...t, d: t.d ? [...t.d] : undefined }));
    ED.robs = (base.robs || []).map(o => ({ r: o.r, c: o.c, rob: JSON.parse(JSON.stringify(o.rob)) }));
    ED.win = { w: null, b: null };
    const cnt = edCounts();
    ['w', 'b'].forEach(sd => { if (cnt[sd].k >= 1 && base.win && base.win[sd]) ED.win[sd] = base.win[sd]; });
    ED.onPick = onPick; ED.msg = ''; ED.slots = loadSlots();
    $('#edName').value = base.name || '';
    $('#editor').classList.remove('hidden');
    edRender();
}

// Значок плитки в клетке редактора (те же классы, что и в игре)
function edTileHtml(t) {
    const own = (t.o === 'b' ? ' ed-b' : '');
    switch (t.k) {
        case 'wall': return '<div class="wall-mark"></div>';
        case 'conv': return `<div class="conv-mark">${TILE_DIRS[t.d.join(',')]}</div><span class="ed-own ${t.o}"></span>`;
        case 'portal': return portalMarkHtml(t.id, [...new Set(ED.tiles.filter(x => x.k === 'portal').map(x => x.id))].sort((a, b) => a - b).indexOf(t.id) + 1);
        case 'gen': return `<div class="tile-mark gen-mark ${t.s === '+' ? 'plus' : 'minus'}">${t.s === '+' ? '＋' : '－'}</div><span class="ed-own ${t.o}"></span>`;
        case 'virus': return `<div class="tile-mark virus-mark">☣️</div><span class="ed-own ${t.o}"></span>`;
        case 'vine': return `<div class="tile-mark vine-mark">🌿<i class="vine-t">∞</i></div><span class="ed-own ${t.o}"></span>`;
        case 'ritual': return `<div class="tile-mark ritual-mark${t.o === 'b' ? ' enemy' : t.o === 'n' ? ' neutral' : ''}">🕯️</div><span class="ed-own ${t.o}"></span>`;
        case 'hatch': return `<div class="tile-mark hatch-mark"><span></span></div><span class="ed-own ${t.o}"></span>`;
        case 'trap': return `<div class="trap-mark">🪤</div><span class="ed-own ${t.o}"></span>`;
        case 'lure': return `<div class="lure-mark">🎣</div><span class="ed-own ${t.o}"></span>`;
        case 'banana': return `<div class="tile-mark banana-mark">🍌<i>${TILE_DIRS[t.d.join(',')]}</i></div><span class="ed-own ${t.o}"></span>`;
        case 'burn': return `<div class="burn-mark"><span>🔥</span><i>∞</i></div><span class="ed-own ${t.o}"></span>`;
        case 'hog': return `<div class="tile-mark hog-mark">⏳</div><span class="ed-own ${t.o}"></span>`;
        case 'fog': return '<div class="fog-mark"></div>';
        case 'charger': return `<div class="tile-mark charger-mark ${t.o}"><span>⚡</span></div><span class="ed-own ${t.o}"></span>`;
    }
    return '';
}

// Смена размера доски: верх и низ расстановки остаются у своих краёв, по горизонтали всё центрируется
function edResize(nn) {
    if (nn === ED.n) return;
    const o = ED.n, half = Math.floor(Math.min(o, nn) / 2), off = Math.floor((nn - o) / 2);
    const mapR = r => (r < half ? r : (r >= nn - half ? r - (nn - o) : -1));
    const rows = Array.from({ length: nn }, () => Array(nn).fill('.'));
    for (let r = 0; r < nn; r++) for (let c = 0; c < nn; c++) {
        const or = mapR(r), oc = c - off;
        if (or >= 0 && or < o && oc >= 0 && oc < o) rows[r][c] = ED.rows[or][oc];
    }
    const inv = r => { for (let q = 0; q < nn; q++) if (mapR(q) === r) return q; return -1; };
    const tiles = [];
    ED.tiles.forEach(t => { const nr = inv(t.r), nc = t.c + off; if (nr >= 0 && nc >= 0 && nc < nn) tiles.push({ ...t, r: nr, c: nc, d: t.d ? [...t.d] : undefined }); });
    const robs = [];
    ED.robs.forEach(o => { const nr = inv(o.r), nc = o.c + off; if (nr >= 0 && nc >= 0 && nc < nn) robs.push({ r: nr, c: nc, rob: o.rob }); });
    ED.n = nn; ED.rows = rows; ED.tiles = tiles; ED.robs = robs; ED.msg = ''; edFixWin(); edRender();
}
function edRender() {
    for (let r = 0; r < ED.n; r++) for (let c = 0; c < ED.n; c++) if ('Xx'.includes(ED.rows[r][c]) && !ED.robs.some(o => o.r === r && o.c === c)) ED.rows[r][c] = '.';      // робот без правил не бывает
    ED.robs = ED.robs.filter(o => ED.rows[o.r] && 'Xx'.includes(ED.rows[o.r][o.c]));
    $('#edBoard').style.setProperty('--en', ED.n);
    $('#edPlain').checked = !!ED.plain;
    $('#edSize').innerHTML = [8, 10, 12, 14, 16].map(v => `<button data-sz="${v}" class="${ED.n === v ? 'on' : ''}">${v}×${v}</button>`).join('');
    // доска
    let h = '';
    for (let r = 0; r < ED.n; r++) for (let c = 0; c < ED.n; c++) {
        const ch = ED.rows[r][c];
        h += `<div class="cell ${(r + c) % 2 ? 'dark' : 'light'}" data-r="${r}" data-c="${c}">`;
        if (c === 0) h += `<span class="coord rank">${ED.n - r}</span>`;
        if (r === ED.n - 1) h += `<span class="coord file">${FILES[c]}</span>`;
        const bt = edBaseAt(r, c);
        if (bt) h += edTileHtml(bt);
        if (ch !== '.') h += `<div class="piece ${chColor(ch)} t-${ch.toLowerCase()}">${GLYPH[ch.toLowerCase()]}${'Xx'.includes(ch) ? `<span class="ed-rb">${(ED.robs.find(o => o.r === r && o.c === c) || { rob: {} }).rob.kind === 'wing' ? '🪽' : '👢'}</span>` : ''}</div>`;
        const ft = edFogAt(r, c);
        if (ft) h += edTileHtml(ft);
        h += '</div>';
    }
    $('#edBoard').innerHTML = h;
    // вкладки
    $('.ed-tabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.tab === ED.tab));
    $('#edPalette').classList.toggle('hidden', ED.tab !== 'pieces');
    $('#edTilePanel').classList.toggle('hidden', ED.tab !== 'tiles');
    // фигуры для расстановки
    const nm = { k: L('король', 'king'), q: L('ферзь', 'queen'), r: L('ладья', 'rook'), b: L('слон', 'bishop'), n: L('конь', 'knight'), p: L('пешка', 'pawn'), j: L('заводные челюсти (без таймера)', 'windup jaws (no timer)'), h: L('заяц Фокусника (ходит как ферзь, никого не рубит, остаётся зайцем всю партию)', 'Magician hare (moves like a queen, captures nothing, stays a hare all game)'), x: L('робот Инженера (настраивается на планшете, нажмите на робота на доске, чтобы перенастроить)', 'Engineer robot (set up on a tablet; click a robot on the board to reconfigure)') };
    let p = '';
    ['K', 'Q', 'R', 'B', 'N', 'P', 'J', 'X', 'H', 'k', 'q', 'r', 'b', 'n', 'p', 'j', 'x', 'h'].forEach(ch => {
        p += `<button class="ed-tool${ED.tab === 'pieces' && ED.tool === ch ? ' on' : ''}" data-tool="${ch}" title="${(chColor(ch) === 'w' ? L('Белая ', 'White ') : L('Чёрная ', 'Black ')) + nm[ch.toLowerCase()]}">${pImg(chColor(ch), ch.toLowerCase())}</button>`;
    });
    p += `<button class="ed-tool erase${ED.tool === '.' ? ' on' : ''}" data-tool="." title="${L('Ластик: сначала убирает дым, потом фигуру, потом плитку', 'Eraser: removes smoke first, then the piece, then the tile')}">✖</button>`;
    $('#edPalette').innerHTML = p;
    // плитки
    const cur = TILE_PALETTE.find(x => x.id === ED.tileId);
    let tp = TILE_PALETTE.map(x => `<button class="ed-tile${ED.tab === 'tiles' && ED.tileId === x.id ? ' on' : ''}" data-tile="${x.id}" title="${L(x.ru, x.en)}"><span>${x.ico}</span><b>${L(x.ru, x.en)}</b></button>`).join('');
    tp += `<button class="ed-tile erase${ED.tool === '.' ? ' on' : ''}" data-tool="." title="${L('Ластик', 'Eraser')}"><span>✖</span><b>${L('Ластик', 'Eraser')}</b></button>`;
    $('#edTiles').innerHTML = tp;
    let op = '';
    if (cur.own && !cur.pair) op += `<div class="ed-optrow"><span>${L('Владелец:', 'Owner:')}</span>` + (cur.neu ? ['w', 'b', 'n'] : ['w', 'b']).map(o => `<button class="${(ED.opt.o === 'n' && !cur.neu ? 'w' : ED.opt.o) === o ? 'on' : ''}" data-o="${o}">${o === 'w' ? L('⬜ Белые', '⬜ White') : o === 'b' ? L('⬛ Чёрные', '⬛ Black') : L('⚪ Нейтральная', '⚪ Neutral')}</button>`).join('') + '</div>';
    if (cur.dir) op += `<div class="ed-optrow"><span>${L('Направление:', 'Direction:')}</span>` + Object.entries(TILE_DIRS).map(([k, a]) => `<button class="${ED.opt.d.join(',') === k ? 'on' : ''}" data-d="${k}">${a}</button>`).join('') + '</div>';
    if (cur.pair) op += `<div class="ed-hint">${L('Нажмите на клетку: первый портал ждёт пару, следующий сам с ним свяжется. Пар можно ставить сколько угодно: у каждой пары свой цвет и номер. Убрать портал: нажмите на него ещё раз или ластиком, вторая половина пары уйдёт вместе с ним. На порталы зеркало не действует.', 'Click a square: the first portal waits for its pair and the next one links to it. Place as many pairs as you like: each pair has its own colour and number. To remove one, click it again or use the eraser: its partner goes with it. Mirror does not affect portals.')}</div>`;
    $('#edTileOpts').innerHTML = op;
    $('#edMirror').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.m === ED.mirror));
    // слоты
    $('#edSlots').innerHTML = ED.slots.map((cfg, i) => `<button class="ed-slot${ED.slot === i ? ' on' : ''}" data-slot="${i}"><b>${L('Слот', 'Slot')} ${i + 1}</b><span>${cfg ? ((cfg.name || L('без названия', 'untitled')).replace(/</g, '&lt;') + ' · ' + cfgPieceCount(cfg) + (cfgTileCount(cfg) ? ' + ' + cfgTileCount(cfg) : '')) : L('пусто', 'empty')}</span></button>`).join('');
    // условия победы
    const cnt = edCounts();
    let w = '', need = false;
    ['w', 'b'].forEach(sd => {
        const who = sd === 'w' ? L('Белых', 'White') : L('Чёрных', 'Black'), k = cnt[sd].k;
        if (k >= 1) {
            const cur = ED.win[sd] === 'all' ? 'all' : 'mate';
            w += `<div>${L(`Чтобы победить ${who} (королей: ${k}):`, `To beat ${who} (${k} ${k === 1 ? 'king' : 'kings'}):`)}</div>`
                + `<label><input type="radio" name="edwin-${sd}" data-win="${sd}" value="mate"${cur === 'mate' ? ' checked' : ''}>${k === 1 ? L('поставить мат королю', 'checkmate the king') : L('поставить мат хотя бы одному королю', 'checkmate at least one king')}</label>`
                + `<label><input type="radio" name="edwin-${sd}" data-win="${sd}" value="all"${cur === 'all' ? ' checked' : ''}>${L('срубить все их фигуры (короли тоже рубятся и уязвимы для магии)', 'capture all of their pieces (kings can be captured and are open to magic)')}</label>`;
        } else {
            w += `<div>${L(`У ${who} нет королей: чтобы победить, нужно срубить все их фигуры.`, `${who} has no kings: to win, capture all of their pieces.`)}</div>`;
        }
    });
    $('#edWin').innerHTML = w;
    $('#edWin').classList.toggle('need', need);
    $('#edMsg').textContent = ED.msg;
}

// Клетки с учётом зеркала. Возвращает [r, c, flipV, flipH]
function edMirrorCells(r, c) {
    const t = [[r, c, false, false]];
    if (ED.mirror >= 1) t.push([ED.n - 1 - r, c, true, false]);          // по вертикали: сверху вниз, цвет и владелец меняются
    if (ED.mirror >= 2) { t.push([r, ED.n - 1 - c, false, true]); t.push([ED.n - 1 - r, ED.n - 1 - c, true, true]); }
    return t;
}
function edFixWin() { const cnt = edCounts();['w', 'b'].forEach(sd => { if (cnt[sd].k < 1) ED.win[sd] = null; }); }

// Поставить фигуру (или убрать) с учётом зеркала
function edPlace(r, c) {
    let ch = ED.tool;
    if (ch === '.') return edErase(r, c);
    if (ch === 'X' || ch === 'x') {      // робот: сначала планшет, потом он встаёт на доску
        const wl = edBaseAt(r, c);
        if (wl && wl.k === 'wall') { ED.msg = L('На стене фигуру ставить нельзя: сначала уберите стену.', 'A piece cannot stand on a wall: remove the wall first.'); edRender(); return; }
        edRobOpen(r, c, chColor(ch));
        return;
    }
    if (ED.rows[r][c] === ch) ch = '.';          // повторное нажатие той же фигурой убирает её
    const t = edMirrorCells(r, c).map(([tr, tc, fv]) => [tr, tc, fv ? swapCase(ch) : ch]);
    if ((ch === 'P' || ch === 'p') && t.some(x => x[0] === 0 || x[0] === ED.n - 1)) {
        ED.msg = L('Пешку нельзя ставить на первую и последнюю горизонталь.', 'A pawn cannot be placed on the first or last rank.');
        edRender(); return;
    }
    if (ch !== '.' && t.some(([tr, tc]) => { const b = edBaseAt(tr, tc); return b && b.k === 'wall'; })) {
        ED.msg = L('На стене фигуру ставить нельзя: сначала уберите стену.', 'A piece cannot stand on a wall: remove the wall first.');
        edRender(); return;
    }
    t.forEach(([tr, tc, tch]) => { ED.rows[tr][tc] = tch; });
    ED.msg = '';
    edFixWin();
    edRender();
}

// Ластик: сначала дым, потом фигура, потом плитка
function edErase(r, c) {
    edMirrorCells(r, c).forEach(([tr, tc]) => {
        const f = edFogAt(tr, tc);
        if (f) { ED.tiles = ED.tiles.filter(x => x !== f); return; }
        if (ED.rows[tr][tc] !== '.') { ED.rows[tr][tc] = '.'; return; }
        const b = edBaseAt(tr, tc);
        if (b) ED.tiles = ED.tiles.filter(x => x !== b && !(b.k === 'portal' && x.k === 'portal' && x.id === b.id));      // у портала уходит и вторая половина пары
    });
    ED.msg = '';
    edFixWin();
    edRender();
}

// Плитка с учётом отражения
function edTileFor(item, r, c, fv, fh) {
    const flip = o => (fv ? (o === 'w' ? 'b' : o === 'b' ? 'w' : o) : o);
    const t = { k: item.k, r, c, o: (item.pair || item.k === 'fog') ? 'n' : (item.own ? flip(ED.opt.o === 'n' && !item.neu ? 'w' : ED.opt.o) : 'w') };
    if (item.dir) { const [dr, dc] = ED.opt.d; t.d = [fv ? -dr : dr, fh ? -dc : dc]; }
    if (item.s) t.s = item.s;
    if (item.pair) t.id = 0;      // номер пары назначает edPlacePortal
    return t;
}
// Портал: первый нажатый ждёт пару, следующий сам с ним связывается. Пар можно ставить сколько угодно.
// Нажатие на уже стоящий портал убирает его вместе с парой.
function edPlacePortal(r, c) {
    const there = edBaseAt(r, c);
    if (there && there.k === 'portal') {
        ED.tiles = ED.tiles.filter(x => !(x.k === 'portal' && x.id === there.id));
        ED.msg = ''; edRender(); return;
    }
    const cnt = {};
    ED.tiles.forEach(x => { if (x.k === 'portal') cnt[x.id] = (cnt[x.id] || 0) + 1; });
    const ids = Object.keys(cnt).map(Number);
    const lone = ids.filter(id => cnt[id] === 1).sort((a, b) => a - b)[0];
    const id = lone || (Math.max(0, ...ids) + 1);
    ED.tiles = ED.tiles.filter(x => !(x.r === r && x.c === c && x.k !== 'fog'));
    ED.tiles.push({ k: 'portal', r, c, id, o: 'n' });
    ED.msg = lone ? '' : L('Поставьте второй портал: он свяжется с первым.', 'Place the second portal: it will link to the first.');
    edRender();
}
function edPlaceTile(r, c) {
    const item = TILE_PALETTE.find(x => x.id === ED.tileId);
    if (item.pair) { edPlacePortal(r, c); return; }
    const cells = item.pair ? [[r, c, false, false]] : edMirrorCells(r, c);
    const same = (a, b) => a && a.k === b.k && a.o === b.o && a.s === b.s && a.id === b.id && (a.d || []).join() === (b.d || []).join();
    // нажатие на ту же плитку с теми же настройками убирает её
    const first = edTileFor(item, r, c, false, false), there = item.k === 'fog' ? edFogAt(r, c) : edBaseAt(r, c);
    const removing = same(there, first);
    for (const [tr, tc, fv, fh] of cells) {
        const t = edTileFor(item, tr, tc, fv, fh);
        if (item.k === 'fog') {
            ED.tiles = ED.tiles.filter(x => !(x.r === tr && x.c === tc && x.k === 'fog'));
            if (!removing) ED.tiles.push(t);
            continue;
        }
        if (t.k === 'wall' && !removing && ED.rows[tr][tc] !== '.') { ED.msg = L('На клетке стоит фигура: стену ставить нельзя.', 'There is a piece on that square: a wall cannot be placed.'); edRender(); return; }
        if (t.k === 'portal' && !removing && ED.tiles.filter(x => x.k === 'portal' && x.id === t.id && !(x.r === tr && x.c === tc)).length >= 2) {
            ED.msg = L('У этой пары уже два портала. Уберите лишний или выберите другую пару.', 'This pair already has two portals. Remove one or choose another pair.'); edRender(); return;
        }
        ED.tiles = ED.tiles.filter(x => !(x.r === tr && x.c === tc && x.k !== 'fog'));
        if (!removing) ED.tiles.push(t);
    }
    ED.msg = '';
    edRender();
}

// Можно ли сохранить и играть: возвращает текст проблемы или ''
function edValidate() {
    const cnt = edCounts();
    if (!cnt.w.n || !cnt.b.n) return L('У каждой стороны должна быть хотя бы одна фигура.', 'Each side needs at least one piece.');
    for (const sd of ['w', 'b']) {
    }
    const pairs = {};
    ED.tiles.filter(t => t.k === 'portal').forEach(t => { pairs[t.id] = (pairs[t.id] || 0) + 1; });
    for (const id of Object.keys(pairs)) {
        if (pairs[id] !== 2) return L('У каждого портала должна быть пара: поставьте второй или уберите лишний.', 'Every portal needs a partner: place the second one or remove the extra.');
    }
    const cfg = edCfg(), saved = G, savedN = N;
    let bad = '';
    try {
        N = ED.n;
        G = newState(boardFromCfg(cfg), cfg.plain ? { w: 'none', b: 'none' } : { w: 'paladin', b: 'paladin' }, cfg.win);
        installTiles(G, cfg);
        for (const sd of ['w', 'b']) {
            if (!allMode(sd) && kingAttacked(G.board, sd)) { bad = L(`Королю ${edSideName(sd)} грозит шах: так сохранить нельзя.`, `The ${edSideName(sd)} king is in check: this cannot be saved.`); break; }
        }
        if (!bad && !anyLegalMove(G.board, 'w')) bad = L('У белых нет ни одного хода: партия закончилась бы сразу.', 'White has no legal moves: the game would end at once.');
    } catch (e) { bad = L('Не удалось проверить доску.', 'Could not check the board.'); }
    finally { G = saved; N = savedN; }
    return bad;
}

// ---------- события ----------
// ---------- перетаскивание фигур и плиток по доске редактора ----------
// Потяните фигуру на другую клетку: она переедет, а если там стоит другая фигура, они поменяются местами.
// Если на клетке нет фигуры, тянется плитка. Чтобы потянуть плитку из-под фигуры, держите Shift или Alt.
let edNoClick = false, edDrag = null;
const edCellEl = (r, c) => $('#edBoard').querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
function edDragKind(r, c, alt) {
    const piece = ED.rows[r][c] !== '.', base = edBaseAt(r, c), fog = edFogAt(r, c);
    if (alt) return base ? 'tile' : fog ? 'fog' : null;
    return piece ? 'piece' : base ? 'tile' : fog ? 'fog' : null;
}
function edDragApply(a, b, kind) {
    const [ar, ac] = a, [br, bc] = b;
    const fail = m => { ED.msg = m; edRender(); };
    if (kind === 'piece') {
        const chA = ED.rows[ar][ac], chB = ED.rows[br][bc];
        const badPawn = (ch, r) => (ch === 'P' || ch === 'p') && (r === 0 || r === ED.n - 1);
        if (badPawn(chA, br) || (chB !== '.' && badPawn(chB, ar))) return fail(L('Пешка не может стоять на первой и последней горизонтали.', 'A pawn cannot stand on the first or last rank.'));
        const wall = edBaseAt(br, bc);
        if (wall && wall.k === 'wall') return fail(L('На клетке стена: фигуру сюда не поставить.', 'There is a wall on that square: a piece cannot go there.'));
        ED.rows[ar][ac] = chB; ED.rows[br][bc] = chA;
        const oA = ED.robs.find(o => o.r === ar && o.c === ac), oB = ED.robs.find(o => o.r === br && o.c === bc);
        if (oA) { oA.r = br; oA.c = bc; }
        if (oB) { oB.r = ar; oB.c = ac; }
    } else if (kind === 'tile') {
        const tA = edBaseAt(ar, ac), tB = edBaseAt(br, bc);
        if (!tA) return edRender();
        if (tA.k === 'wall' && ED.rows[br][bc] !== '.') return fail(L('На клетке стоит фигура: стену сюда не поставить.', 'There is a piece on that square: a wall cannot go there.'));
        if (tB && tB.k === 'wall' && ED.rows[ar][ac] !== '.') return fail(L('На клетке стоит фигура: стену сюда не поставить.', 'There is a piece on that square: a wall cannot go there.'));
        tA.r = br; tA.c = bc;
        if (tB) { tB.r = ar; tB.c = ac; }
    } else {
        const fA = edFogAt(ar, ac), fB = edFogAt(br, bc);
        if (!fA) return edRender();
        fA.r = br; fA.c = bc;
        if (fB) { fB.r = ar; fB.c = ac; }
    }
    ED.msg = '';
    edFixWin();
    edRender();
}
function edDragStop() {
    document.removeEventListener('pointermove', edDragMove);
    document.removeEventListener('pointerup', edDragUp);
    document.removeEventListener('pointercancel', edDragCancel);
    if (edDrag && edDrag.ghost) edDrag.ghost.remove();
}
function edDragMove(e) {
    const d = edDrag;
    if (!d) return;
    if (!d.on) {
        if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
        const src = edCellEl(d.r, d.c);
        if (!src) { edDragStop(); edDrag = null; return; }
        d.on = true;
        const rect = src.getBoundingClientRect(), g = src.cloneNode(true);
        g.querySelectorAll('.coord').forEach(x => x.remove());
        if (d.kind === 'piece') [...g.children].forEach(ch => { if (!ch.classList.contains('piece')) ch.remove(); });
        else g.querySelectorAll('.piece').forEach(x => x.remove());
        g.classList.add('ed-ghost');
        g.style.width = rect.width + 'px'; g.style.height = rect.height + 'px';
        g.style.setProperty('--cell', rect.width + 'px');
        $('#edBoard').parentElement.appendChild(g);
        d.ghost = g;
        src.classList.add('ed-drag-src');
    }
    d.ghost.style.left = e.clientX + 'px'; d.ghost.style.top = e.clientY + 'px';
    const el = document.elementFromPoint(e.clientX, e.clientY), cc = el && el.closest('#edBoard .cell');
    if (d.over && d.over !== cc) d.over.classList.remove('ed-drop');
    if (cc && (cc.dataset.r !== String(d.r) || cc.dataset.c !== String(d.c))) { cc.classList.add('ed-drop'); d.over = cc; } else d.over = null;
}
function edDragUp(e) {
    const d = edDrag;
    edDragStop();
    edDrag = null;
    if (!d || !d.on) return;
    edNoClick = true; setTimeout(() => { edNoClick = false; }, 80);
    const el = document.elementFromPoint(e.clientX, e.clientY), cc = el && el.closest('#edBoard .cell');
    if (cc && (+cc.dataset.r !== d.r || +cc.dataset.c !== d.c)) edDragApply([d.r, d.c], [+cc.dataset.r, +cc.dataset.c], d.kind);
    else edRender();
}
function edDragCancel() {
    const d = edDrag;
    edDragStop();
    edDrag = null;
    if (d && d.on) edRender();
}
$('#edBoard').addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    const cell = e.target.closest('.cell');
    if (!cell) return;
    const r = +cell.dataset.r, c = +cell.dataset.c, kind = edDragKind(r, c, e.shiftKey || e.altKey);
    if (!kind) return;
    edDrag = { r, c, kind, x: e.clientX, y: e.clientY, on: false, ghost: null, over: null };
    document.addEventListener('pointermove', edDragMove);
    document.addEventListener('pointerup', edDragUp);
    document.addEventListener('pointercancel', edDragCancel);
});

$('#edBoard').addEventListener('click', e => {
    if (edNoClick) return;
    const cell = e.target.closest('.cell');
    if (!cell) return;
    const r = +cell.dataset.r, c = +cell.dataset.c;
    if (ED.tool === '.') edErase(r, c);
    else if (ED.tab === 'pieces' && 'Xx'.includes(ED.rows[r][c])) edRobOpen(r, c, chColor(ED.rows[r][c]));      // нажатие на робота: перенастроить
    else if (ED.tab === 'tiles') edPlaceTile(r, c);
    else edPlace(r, c);
});
$('#edBoard').addEventListener('contextmenu', e => {          // правая кнопка мыши убирает (сначала дым, потом фигуру, потом плитку)
    const cell = e.target.closest('.cell');
    if (!cell) return;
    e.preventDefault();
    edErase(+cell.dataset.r, +cell.dataset.c);
});
$('.ed-tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    ED.tab = b.dataset.tab;
    if (ED.tab === 'pieces' && !'KQRBNPJXHkqrbnpjxh.'.includes(ED.tool)) ED.tool = 'P';
    if (ED.tab === 'tiles' && ED.tool !== '.') ED.tool = 'T';
    edRender();
});
$('#edPalette').addEventListener('click', e => { const b = e.target.closest('[data-tool]'); if (b) { ED.tool = b.dataset.tool; edRender(); } });
$('#edTiles').addEventListener('click', e => {
    const er = e.target.closest('[data-tool]');
    if (er) { ED.tool = '.'; edRender(); return; }
    const b = e.target.closest('[data-tile]');
    if (b) { ED.tileId = b.dataset.tile; ED.tool = 'T'; edRender(); }
});
$('#edTileOpts').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.o) ED.opt.o = b.dataset.o;
    if (b.dataset.d) ED.opt.d = b.dataset.d.split(',').map(Number);
    if (b.dataset.pair) ED.opt.pair = +b.dataset.pair;
    edRender();
});
$('#edMirror').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { ED.mirror = +b.dataset.m; edRender(); } });
$('#edSlots').addEventListener('click', e => { const b = e.target.closest('[data-slot]'); if (b) { ED.slot = +b.dataset.slot; ED.msg = ''; edRender(); } });
$('#edPlain').addEventListener('change', e => { ED.plain = e.target.checked; });
$('#edSize').addEventListener('click', e => { const b = e.target.closest('[data-sz]'); if (b) edResize(+b.dataset.sz); });
$('#edWin').addEventListener('change', e => { const i = e.target.closest('[data-win]'); if (i) { ED.win[i.dataset.win] = i.value; ED.msg = ''; edRender(); } });
$('#edClassic').addEventListener('click', () => { ED.n = 8; ED.rows = CLASSIC_ROWS.map(r => [...r]); ED.tiles = []; ED.robs = []; ED.win = { w: null, b: null }; ED.msg = ''; edRender(); });
$('#edClear').addEventListener('click', () => { ED.rows = Array.from({ length: ED.n }, () => Array(ED.n).fill('.')); ED.tiles = []; ED.robs = []; ED.win = { w: null, b: null }; ED.msg = ''; edRender(); });
$('#edSave').addEventListener('click', () => {
    const bad = edValidate();
    if (bad) { ED.msg = bad; edRender(); return; }
    const cfg = normCfg(edCfg());
    if (!cfg) { ED.msg = L('Эту доску сохранить нельзя.', 'This board cannot be saved.'); edRender(); return; }
    ED.slots[ED.slot] = cfg;
    saveSlots(ED.slots);
    ED.msg = L(`Сохранено в слот ${ED.slot + 1}.`, `Saved to slot ${ED.slot + 1}.`);
    edRender();
});
$('#edLoad').addEventListener('click', () => {
    const cfg = ED.slots[ED.slot];
    if (!cfg) { ED.msg = L('Этот слот пуст.', 'This slot is empty.'); edRender(); return; }
    ED.n = cfg.rows.length;
    ED.plain = !!cfg.plain;
    ED.rows = cfg.rows.map(r => [...r]);
    ED.tiles = (cfg.tiles || []).map(t => ({ ...t, d: t.d ? [...t.d] : undefined }));
    ED.robs = (cfg.robs || []).map(o => ({ r: o.r, c: o.c, rob: JSON.parse(JSON.stringify(o.rob)) }));
    ED.win = { w: null, b: null };
    const cnt = edCounts();
    ['w', 'b'].forEach(sd => { if (cnt[sd].k >= 1) ED.win[sd] = cfg.win[sd]; });
    $('#edName').value = cfg.name || '';
    ED.msg = L(`Загружен слот ${ED.slot + 1}.`, `Loaded slot ${ED.slot + 1}.`);
    edRender();
});
$('#edDel').addEventListener('click', () => {
    ED.slots[ED.slot] = null;
    saveSlots(ED.slots);
    ED.msg = L(`Слот ${ED.slot + 1} очищен.`, `Slot ${ED.slot + 1} emptied.`);
    edRender();
});
$('#edUse').addEventListener('click', () => {
    const bad = edValidate();
    if (bad) { ED.msg = bad; edRender(); return; }
    const cfg = normCfg(edCfg());
    if (!cfg) { ED.msg = L('Эту доску использовать нельзя.', 'This board cannot be used.'); edRender(); return; }
    $('#editor').classList.add('hidden');
    if (ED.onPick) ED.onPick(cfg);
});
$('#edClose').addEventListener('click', () => $('#editor').classList.add('hidden'));

/* ---------- Роботы в редакторе: тот же планшет Инженера, но без перезарядки и без партии ---------- */
let EDROB = null;      // { r, c, col, m, last }
function edRobMode(col, rob) {
    const sg = engSign(col), view = d => [d[0] * sg, d[1] * sg];      // из «вида игрока» в доску и обратно: знак тот же
    const m = { type: 'assemble', stage: 'kind', kind: null, sel: null, walk: [], atk: [], ja: [], jw: [], wr: 1, hist: [], rb: false, ed: true };
    if (rob) {
        m.kind = rob.kind; m.sel = rob.kind; m.rb = true;      // уже стоящий робот: прежний выбор остаётся, его можно изменить
        if (rob.kind === 'wing') { m.ja = rob.ja.map(view); m.jw = rob.jw.map(view); } else { m.walk = rob.walk.map(view); m.atk = rob.atk.map(view); m.wr = rob.wr; }
        m.old = { kind: m.kind, walk: m.walk.map(d => [...d]), atk: m.atk.map(d => [...d]), ja: m.ja.map(d => [...d]), jw: m.jw.map(d => [...d]), wr: m.wr };
    }
    return m;
}
function edRobOpen(r, c, col) {
    const cur = ED.robs.find(o => o.r === r && o.c === c);
    EDROB = { r, c, col, m: edRobMode(col, cur && ED.rows[r][c] === (col === 'w' ? 'X' : 'x') ? cur.rob : null), last: null };
    edRobDraw();
}
function edRobDraw() {
    let ov = document.getElementById('edRobTab');
    if (!ov) {
        ov = document.createElement('div');
        ov.id = 'edRobTab';
        ov.className = 'eng-ov hidden';
        ov.style.zIndex = 4000;
        ov.addEventListener('click', e => {
            const b = e.target.closest('[data-eng]');
            if (!b || b.disabled || !EDROB) return;
            const act = b.dataset.eng;
            if (act === 'pick') SFX.engPick();
            else if (act === 'dir' || act === 'jump') (b.classList.contains('on') ? SFX.engOff : SFX.engOn)();
            else if (act === 'range') SFX.engOn();
            else if (act === 'back' || act === 'close') SFX.engBack();
            else SFX.engClick();
            let v = b.dataset.v;
            if (v !== undefined) { if (v.includes(',')) v = v.split(',').map(Number); else if (/^-?\d+$/.test(v)) v = Number(v); }
            edRobInput(act, v);
        });
        document.body.appendChild(ov);
    }
    if (!EDROB) { ov.classList.add('hidden'); return; }
    ov.innerHTML = engTabletHTML(EDROB.m)
        .replace(/<div class="eng-cost">[\s\S]*?<\/div>/, `<div class="eng-cost">${L('РЕДАКТОР ДОСКИ: ' + (EDROB.col === 'w' ? 'БЕЛЫЙ РОБОТ' : 'ЧЁРНЫЙ РОБОТ'), 'BOARD EDITOR: ' + (EDROB.col === 'w' ? 'WHITE ROBOT' : 'BLACK ROBOT'))}</div>`)
        .replace(/<button class="eng-min"[^>]*>[^<]*<\/button>/, '');
    ov.classList.remove('hidden');
    const key = EDROB.m.stage;
    if (key !== EDROB.last) {
        const sc = ov.querySelector('.eng-inner');
        if (sc && EDROB.last !== null && ANIM.board !== false) sc.classList.add('glitch');      // при выключенных анимациях экран не дрожит
        if (EDROB.last !== null) SFX.engSwitch();
    }
    EDROB.last = key;
}
function edRobInput(a, v) {
    const m = EDROB.m, st = m.stage;
    const go = ns => { m.hist.push(st); m.stage = ns; m.sel = null; };
    const okD = (d, lim) => Array.isArray(d) && d.length === 2 && d.every(x => Number.isInteger(x) && Math.abs(x) <= lim) && (d[0] || d[1]);
    if (a === 'close') { EDROB = null; edRobDraw(); return; }
    if (a === 'back') {
        if (!m.hist.length) { EDROB = null; edRobDraw(); return; }
        m.stage = m.hist.pop(); m.sel = null; edRobDraw(); return;
    }
    if (a === 'pick') {
        if ((st === 'kind' && (v === 'boot' || v === 'wing')) || ((st === 'after' || st === 'wingafter') && (v === 'boot' || v === 'x'))) {
            if (st === 'wingafter' && v === 'boot' && m.ja.length >= ENG_MAX_JUMP) return;
            m.sel = v;
        } else return;
    } else if (a === 'dir') {
        if (!okD(v, 1)) return;
        if (st === 'walk') engToggle(m.walk, v); else if (st === 'atk') engToggle(m.atk, v); else return;
    } else if (a === 'jump') {
        if (!okD(v, 2)) return;
        if (st === 'wing') {
            const had = engHas(m.ja, v), inJw = engHas(m.jw, v);
            if (!had && !inJw && m.ja.length + m.jw.length >= ENG_MAX_JUMP) return;
            if (!had && inJw) { const k2 = m.jw.findIndex(x => x[0] === v[0] && x[1] === v[1]); m.jw.splice(k2, 1); }
            engToggle(m.ja, v);
        } else if (st === 'wingplus') {
            if (engHas(m.ja, v)) return;
            if (!engHas(m.jw, v) && m.ja.length + m.jw.length >= ENG_MAX_JUMP) return;
            engToggle(m.jw, v);
        } else return;
    } else if (a === 'range') {
        if (st !== 'range' || (v !== 1 && v !== -1)) return;
        m.wr = Math.max(1, Math.min(ED.n - 1, m.wr + v));
    } else if (a === 'x2') {
        if (st !== 'walk' || !m.walk.length) return;
        m.atk = m.walk.map(d => [d[0], d[1]]);
        go('after');
    } else if (a === 'next') {
        if (st === 'kind') { if (m.sel !== 'boot' && m.sel !== 'wing') return; m.kind = m.sel; go(m.sel === 'boot' ? 'walk' : 'wing'); }
        else if (st === 'walk') go('atk');
        else if (st === 'atk') { if (m.walk.length + m.atk.length < 1) return; go('after'); }
        else if (st === 'after') {
            if (m.sel === 'boot') go('range');
            else if (m.sel === 'x') { if (!m.rb) m.wr = 1; edRobFinish(); return; }
            else return;
        }
        else if (st === 'range') { edRobFinish(); return; }
        else if (st === 'wing') { if (!m.ja.length) return; go('wingafter'); }
        else if (st === 'wingafter') {
            if (m.sel === 'boot') { if (m.ja.length >= ENG_MAX_JUMP) return; go('wingplus'); }
            else if (m.sel === 'x') { edRobFinish(); return; }
            else return;
        }
        else if (st === 'wingplus') { edRobFinish(); return; }
    } else return;
    edRobDraw();
}
// Планшет закрыт галочкой: робот встаёт на доску (с учётом зеркала: копии отражаются)
function edRobFinish() {
    const { r, c, col, m } = EDROB;
    const base = engBuild(m, col), cells = edMirrorCells(r, c);
    if (cells.some(([tr, tc]) => { const b = edBaseAt(tr, tc); return b && b.k === 'wall'; })) {
        ED.msg = L('На стене фигуру ставить нельзя: сначала уберите стену.', 'A piece cannot stand on a wall: remove the wall first.');
        EDROB = null; edRobDraw(); edRender(); return;
    }
    const refl = (d, fv, fh) => [fv ? -d[0] : d[0], fh ? -d[1] : d[1]];
    cells.forEach(([tr, tc, fv, fh]) => {
        const cc = fv ? other(col) : col;
        const rob = base.kind === 'wing'
            ? { kind: 'wing', ja: base.ja.map(d => refl(d, fv, fh)), jw: base.jw.map(d => refl(d, fv, fh)) }
            : { kind: 'boot', walk: base.walk.map(d => refl(d, fv, fh)), atk: base.atk.map(d => refl(d, fv, fh)), wr: base.wr, ar: base.ar };
        ED.rows[tr][tc] = cc === 'w' ? 'X' : 'x';
        ED.robs = ED.robs.filter(o => !(o.r === tr && o.c === tc));
        ED.robs.push({ r: tr, c: tc, rob });
    });
    EDROB = null; ED.msg = ''; edFixWin(); edRobDraw(); edRender();
    SFX.engOk();
}

// ---------- выбор доски в комнатах и на одном экране ----------
function boardPicker(root, st, allowFischer) {
    root.textContent = '';
    root.classList.add('bd-pick');
    const modes = [['classic', L('Обычные шахматы', 'Classic chess')]];
    if (allowFischer) modes.push(['fischer', L('🎲 Шахматы Фишера', '🎲 Fischer random')]);
    modes.push(['custom', L('🧩 Своя доска', '🧩 Custom board')]);
    const seg = mkEl('div', 'bd-seg'), btns = {};
    modes.forEach(([k, name]) => { const b = mkEl('button', '', name, true); b.type = 'button'; seg.appendChild(b); btns[k] = b; });
    const info = mkEl('div', 'bd-info', '', true);
    const edit = mkEl('button', 'small-btn', L('✏️ Редактор доски', '✏️ Board editor'), true);
    edit.type = 'button';
    root.append(mkEl('b', '', L('Доска для партии', 'Board for the game'), true), seg, info, edit);
    const paint = () => {
        Object.entries(btns).forEach(([k, b]) => b.classList.toggle('on', k === st.mode));
        edit.classList.toggle('hidden', st.mode !== 'custom');
        info.classList.toggle('hidden', st.mode === 'classic');
        if (st.mode === 'fischer') info.textContent = L('Фигуры на первой и последней горизонталях расставляются случайно, у обеих сторон одинаково. Рокировка по правилам Chess960: король встаёт на g или c, ладья на f или d (нажмите на ладью или на клетку короля).', 'Pieces on the first and last ranks are placed randomly, the same for both sides. Chess960 castling: the king goes to g or c, the rook to f or d (tap the rook or the king target square).');
        else if (st.mode === 'custom') info.textContent = st.cfg ? L(`Выбрана доска: ${st.cfg.name || 'без названия'} (фигур: ${cfgPieceCount(st.cfg)}${cfgTileCount(st.cfg) ? ', плиток: ' + cfgTileCount(st.cfg) : ''}).`, `Selected board: ${st.cfg.name || 'untitled'} (${cfgPieceCount(st.cfg)} pieces${cfgTileCount(st.cfg) ? ', ' + cfgTileCount(st.cfg) + ' tiles' : ''}).`) : L('Доска не выбрана: откройте редактор, соберите или загрузите доску и нажмите «Использовать эту доску».', 'No board selected: open the editor, build or load a board and press “Use this board”.');
    };
    Object.entries(btns).forEach(([k, b]) => b.addEventListener('click', () => { st.mode = k; paint(); }));
    edit.addEventListener('click', () => edOpen(cfg => { st.cfg = cfg; paint(); }, st.cfg));
    paint();
}

function colorPicker(root, st) {
    root.textContent = '';
    root.classList.add('bd-pick');
    const seg = mkEl('div', 'bd-seg'), btns = {};
    [['w', L('⬜ Белые', '⬜ White')], ['b', L('⬛ Чёрные', '⬛ Black')], ['r', L('🎲 Случайно', '🎲 Random')]].forEach(([k, name]) => {
        const b = mkEl('button', '', name, true); b.type = 'button'; seg.appendChild(b); btns[k] = b;
        b.addEventListener('click', () => { st.v = k; paint(); try { localStorage.setItem('sc_roomcolor', k); } catch (e) { } });
    });
    root.append(mkEl('b', '', L('Ваши фигуры', 'Your pieces'), true), seg);
    const paint = () => Object.entries(btns).forEach(([k, b]) => b.classList.toggle('on', k === st.v));
    paint();
}


/* =====================================================================
   ВОЗВРАТ В ОНЛАЙН-ПАРТИЮ
   Пока идёт партия, браузер запоминает комнату. Если приложение закрылось или страница перезагрузилась (например, на телефоне),
   при следующем открытии игра заново собирает партию из записи ходов на сервере и возвращает игрока на то же место.
   Если соперник за это время пропал на минуту, ему засчитывается поражение (это решает сервер).
   ===================================================================== */
const RESUME_KEY = 'sc_resume';
let _resumeSavedAt = 0;
function clearResume() { try { localStorage.removeItem(RESUME_KEY); } catch (e) { } }
function saveResume() {
    if (!NET.on || !G || G.over || REPLAY.on || !NET.conn || !NET.conn.info || !NET.conn.info.sid) return;
    const now = Date.now();
    if (now - _resumeSavedAt < 1500) return;
    _resumeSavedAt = now;
    try {
        localStorage.setItem(RESUME_KEY, JSON.stringify({
            v: 1, ts: now, room: NET.conn.info.code, role: NET.conn.info.role, sid: NET.conn.info.sid,
            me: NET.me, hostColor: NET.hostColor || 'w', tc: NET.tc || 0, inc: NET.inc || 0, rated: !!NET.rated, mode: NET.mode || null, custom: !!NET.custom,
            clock: CLOCK && CLOCK.on ? { left: { ...CLOCK.left }, open: { ...CLOCK.open } } : null
        }));
    } catch (e) { }
}

async function tryResume() {
    let sv = null;
    try { sv = JSON.parse(localStorage.getItem(RESUME_KEY) || 'null'); } catch (e) { }
    if (!sv) return;
    if (sv.v !== 1 || !sv.room || !sv.sid || Date.now() - sv.ts > 10 * 60 * 1000) { clearResume(); return; }
    for (let i = 0; !RELAY_CHECKED && i < 120; i++) await sleep(500);      // сервер на бесплатном Render просыпается до минуты
    if (!RELAY || G) return;
    let st = null;
    try { const r = await fetch(API + `/state?room=${sv.room}&role=${sv.role}&sid=${sv.sid}`); if (r.ok) st = await r.json(); } catch (e) { }
    if (!st || !st.start || !Array.isArray(st.inputs)) { clearResume(); return; }
    ['lobby', 'setup', 'prof', 'top', 'auth', 'coll', 'rooms', 'local', 'gameover', 'promo', 'editor', 'report'].forEach(id => { const el = $('#' + id); if (el) el.classList.add('hidden'); });
    NET.on = true; NET.host = sv.role === 'host'; NET.hostColor = sv.hostColor; NET.me = sv.me;
    NET.tc = sv.tc; NET.inc = sv.inc; NET.rated = !!sv.rated; NET.mode = MODES[sv.mode] ? sv.mode : null; NET.custom = !!sv.custom; NET.fischer = false;
    NET.lost = false; NET.oppLeft = false; NET.resumed = true;
    const conn = relayConn(sv.room, sv.role, null, { sid: sv.sid, last: st.seq });      // те же sid и номер последнего сообщения: сервер доставит пропущенное
    conn.open = true;
    attachConn(conn);
    const m = st.start;
    selectedHeroes = { ...m.heroes }; _seed = m.seed; CUSTOM = normCfg(m.custom);
    startGame();
    // партия заново проигрывается в памяти без звуков и анимаций (так же, как повтор)
    const animWas = { ...ANIM };
    ANIM.board = true; ANIM.banner = true;
    REPLAY_REC = [];
    NET.on = false;
    try {
        for (const inp of st.inputs) {
            if (!G || G.over) break;
            if (inp && inp.t === 'cfg') continue;
            try { applyInput(inp); } catch (e) { break; }
            REPLAY_REC = [];
        }
    } finally {
        NET.on = true;
        REPLAY_REC = null;
        Object.assign(ANIM, animWas);
        ANIMQ.length = 0; ANIM_HIDE.length = 0;
        if (G) G.fx = [];
    }
    NET.resumed = false;
    if (!G) { clearResume(); return; }
    if (st.result && !G.over) {      // пока вас не было, партия закончилась (сдача, время, отключение)
        G.over = st.result === 'd' ? { winner: null, title: 'Ничья', text: 'Партия окончена вничью.' } : { winner: st.result, title: st.result === NET.me ? 'Победа' : 'Поражение', text: `${colorName(st.result)} побеждают.` };
    }
    if (G.over) { G.repSent = true; render(); showGameOver(); clearResume(); return; }
    if (sv.clock && CLOCK.on) {      // часы: то, что было записано, минус время, пока вас не было
        CLOCK.left = { ...sv.clock.left }; CLOCK.open = { ...sv.clock.open };
        const away = Math.max(0, (Date.now() - sv.ts) / 1000), pool = inOpening(G.turn) ? CLOCK.open : CLOCK.left;
        pool[G.turn] = Math.max(1, pool[G.turn] - away);
        CLOCK.last = performance.now(); CLOCK.prev = G.turn;
    }
    sendAuth();
    render();
}
// На замороженную фигуру нельзя накинуть ни бафф, ни дебафф: способности по одной фигуре её не выбирают
const FROZEN_BLOCK = ['prediction', 'charlatan', 'shield', 'rescue', 'guardian', 'purify', 'bumpuku', 'phase', 'fukashi', 'superposition', 'scream', 'hypnosis', 'confusion', 'assistant', 'hocus', 'soulmates', 'lie', 'illusion', 'blunder', 'frankenstein'];
const _abilityCellsFrozen = abilityCells;
abilityCells = function (key) {
    const res = _abilityCellsFrozen.apply(this, arguments);
    if (!FROZEN_BLOCK.includes(key) || !Array.isArray(res) || !G) return res;
    const ok = ([r, c]) => { const q = G.board[r] && G.board[r][c]; return !(q && q.frozen > 0); };
    const out = res.filter(ok);
    if (res.show) out.show = res.show.filter(ok);
    return out;
};

// Клетки, куда на этом ходу уже пробовали поставить что-то и нашли невидимую фигуру, второй раз выбрать нельзя
const _abilityCellsProbed = abilityCells;
abilityCells = function (key) {
    const res = _abilityCellsProbed.apply(this, arguments);
    if (!G || !G.probed || !G.probed.length || !FREE_CELL_KEYS.includes(key) || !Array.isArray(res)) return res;
    const ok = ([r, c]) => !G.probed.includes(r + ',' + c);
    const out = res.filter(ok);
    if (res.show) out.show = res.show.filter(ok);
    return out;
};

// ===== Перетаскивание фигуры на клетку (мышью и пальцем). Обычные клики работают как раньше =====
(function () {
    const board = document.getElementById('board');
    if (!board) return;
    let d = null, swallow = false;
    const stop = () => {
        if (d && d.ghost) d.ghost.remove();
        board.querySelectorAll('.drag-src').forEach(x => x.classList.remove('drag-src'));
        document.body.classList.remove('piece-drag');
        d = null;
    };
    const place = (g, x, y) => { g.style.left = x + 'px'; g.style.top = y + 'px'; };
    board.addEventListener('pointerdown', e => {
        if (d || (e.pointerType === 'mouse' && e.button !== 0)) return;
        const cell = e.target.closest('.cell');
        if (!cell || !G || G.over || G.pendingPromo || REPLAY.on || REW.idx >= 0) return;
        const r = +cell.dataset.r, c = +cell.dataset.c, p = G.board[r] && G.board[r][c];
        if (!p || p.c !== G.turn || (NET.on && (NET.lost || !isActor()))) return;      // тащить можно только свою фигуру в свой ход
        d = { id: e.pointerId, r, c, x0: e.clientX, y0: e.clientY, on: false, ghost: null };
    });
    document.addEventListener('pointermove', e => {
        if (!d || e.pointerId !== d.id) return;
        if (!d.on) {
            if (Math.abs(e.clientX - d.x0) + Math.abs(e.clientY - d.y0) < 10) return;
            if (!G || G.over || G.mode) { stop(); return; }      // во время способностей перетаскивание не нужно
            const same = G.sel && G.sel.r === d.r && G.sel.c === d.c;
            if (!same) {
                if (G.sel) netDo({ t: 'esc' });
                CONFIRM.pend = null;
                netDo({ t: 'cell', r: d.r, c: d.c });
            }
            if (!G.sel || G.sel.r !== d.r || G.sel.c !== d.c) { stop(); return; }      // выбрать эту фигуру нельзя
            const src = board.querySelector(`.cell[data-r="${d.r}"][data-c="${d.c}"] .piece`);
            if (!src) { stop(); return; }
            const sz = src.getBoundingClientRect(), g = src.cloneNode(true);
            g.classList.add('drag-ghost');
            g.style.width = sz.width + 'px'; g.style.height = sz.height + 'px';
            document.body.appendChild(g);
            src.classList.add('drag-src');
            d.ghost = g; d.on = true; d.w = sz.width; d.h = sz.height;
            document.body.classList.add('piece-drag');
            try { board.setPointerCapture(e.pointerId); } catch (x) { }
        }
        place(d.ghost, e.clientX - d.w / 2, e.clientY - d.h * 0.8);      // фигура чуть выше пальца, чтобы её было видно
        e.preventDefault();
        const el = document.elementFromPoint(e.clientX, e.clientY), cell = el && el.closest ? el.closest('#board .cell') : null;
        board.querySelectorAll('.drag-over').forEach(x => x.classList.remove('drag-over'));
        if (cell) cell.classList.add('drag-over');
    }, { passive: false });
    const finish = (e, drop) => {
        if (!d || e.pointerId !== d.id) return;
        const was = d.on;
        let cell = null;
        if (was && drop) { const el = document.elementFromPoint(e.clientX, e.clientY); cell = el && el.closest ? el.closest('#board .cell') : null; }
        board.querySelectorAll('.drag-over').forEach(x => x.classList.remove('drag-over'));
        const from = d;
        stop();
        if (was) {
            swallow = true; setTimeout(() => { swallow = false; }, 350);      // клик после перетаскивания игнорируем
            if (cell) {
                const r = +cell.dataset.r, c = +cell.dataset.c;
                if (r !== from.r || c !== from.c) boardCellAct(r, c);      // отпустили на другой клетке: как обычное нажатие на неё
            }
        }
    };
    document.addEventListener('pointerup', e => finish(e, true));
    document.addEventListener('pointercancel', e => finish(e, false));
    document.addEventListener('click', e => { if (swallow) { e.stopPropagation(); e.preventDefault(); swallow = false; } }, true);
    board.addEventListener('dragstart', e => e.preventDefault());
})();

Object.assign(EN, {
    "🔧 Враг мастерит...": "🔧 The enemy is tinkering...",
    "⏳ Ждём соперника (отменить)": "⏳ Waiting for the opponent (cancel)",
    "✅ Сыграть ещё": "✅ Play again",
    "✅ Соперник готов к новой партии": "✅ The opponent is ready for a new game",
    "⏳ Вы готовы. Ждём соперника...": "⏳ You are ready. Waiting for the opponent...",
    "✅ готов сыграть ещё": "✅ ready to play again",
    "ВЫДЕЛИТЬ ВСЕ": "SELECT ALL",
    "СНЯТЬ ВСЕ": "CLEAR ALL",
    "Описание способностей": "Abilities guide",
    "ⓘ Способности героев": "ⓘ Hero abilities",
    "особая сила": "special power",
    "В этой партии нет героев.": "There are no heroes in this game.",
    "✏️ Сменить ник (🔮 1)": "✏️ Change nickname (🔮 1)",
    "🔑 Сменить пароль": "🔑 Change password",
    "Новый ник (1 🔮)": "New nickname (1 🔮)",
    "Сменить ник за 🔮": "Change nickname for 🔮",
    "Повторите пароль": "Repeat the password",
    "Пароли не совпадают.": "The passwords do not match.",
    "Пароль изменён.": "Password changed.",
    "Это ваш текущий ник.": "This is your current nickname.",
    "Для смены ника нужен 1 магический шар. Его дают после рейтинговой партии.": "Changing your nickname costs 1 magic orb. You get one after a rated game.",
    "Для смены пароля нужно войти заново. Выйдите и войдите снова или нажмите «Забыли пароль?».": "To change your password, sign in again: sign out and in, or press “Forgot password?”.",
    "Плитка-зарядка": "Charger tile",
    "РЕДАКТОР ДОСКИ": "BOARD EDITOR"
});
/* ---------- Настройки: шестерёнка на начальном экране ---------- */
const SET_ITEMS = [
    { id: 'btnConfirm', ico: '✅', name: 'Подтверждение хода', desc: 'Перед ходом фигуры появляется кнопка подтверждения: защита от случайных нажатий.' },
    { id: 'btnBanner', ico: '📢', name: 'Объявления способностей', desc: 'Крупная надпись на экране, когда кто-то применяет способность.' },
    { id: 'btnAnim', ico: '🎬', name: 'Анимации на доске', desc: 'Полёты, вспышки и другие эффекты на доске. Выключите, если игра тормозит.' },
    { id: 'btnSound', ico: '🔊', name: 'Звуки', desc: 'Включает и выключает все звуки игры. Громкость настраивается ползунком выше.', sound: true },
    { id: 'btnGhost', ico: '👁', name: 'Иллюзии Экстрасенса', desc: 'Подсвечивать иллюзии Экстрасенса на доске.' },
    { id: 'btnTraps', ico: '🪤', name: 'Капканы Охотника', desc: 'Показывать капканы Охотника на доске.' },
    { id: 'btnInvis', ico: '🥷', name: 'Невидимые фигуры Самурая', desc: 'Показывать невидимые фигуры Самурая на доске.' }
];
function buildSettings() {
    $('#setVol').value = Math.round(VOLUME * 100);
    $('#setVolNum').textContent = Math.round(VOLUME * 100) + '%';
    $('#setLangRu').classList.toggle('active', LANG === 'ru');
    $('#setLangEn').classList.toggle('active', LANG === 'en');
    const th = THEMES.find(t => t.id === themeId);
    $('#setSwitches').innerHTML = SET_ITEMS.map(it => {
        const b = document.getElementById(it.id);
        const on = it.sound ? CONFIG.sound : !(b && b.classList.contains('off'));
        return `<div class="set-row"><div class="set-txt"><b>${it.ico} ${it.name}</b><span>${it.desc}</span></div><button class="set-toggle${on ? ' on' : ''}" data-set="${it.id}" aria-pressed="${on}"><i></i></button></div>`;
    }).join('') + `<div class="set-row"><div class="set-txt"><b>🎨 Доска</b><span>Цвета доски: ${th ? th.name : ''}. Откроется окно с выбором доски.</span></div><button class="small-btn" data-theme-open="1">Выбрать</button></div>`;
    translateNode($('#settings'));
}
const openSettings = () => { buildSettings(); $('#settings').classList.remove('hidden'); };
['settingsBtn', 'btnSettings'].forEach(id => $('#' + id).addEventListener('click', openSettings));      // шестерёнка в лобби и кнопка «Настройки» в партии
$('#themePickClose').addEventListener('click', () => { $('#themePick').classList.add('hidden'); buildSettings(); });
$('#themePick').addEventListener('click', e => { if (e.target.id === 'themePick') { $('#themePick').classList.add('hidden'); buildSettings(); } });
$('#setClose').addEventListener('click', () => $('#settings').classList.add('hidden'));
// Секретный код: награду выдаёт сервер, один раз на аккаунт, у каждого кода ограничено число использований
$('#setCodeBtn').addEventListener('click', async () => {
    const msg = $('#setCodeMsg'), inp = $('#setCode'), btn = $('#setCodeBtn'), code = inp.value.trim();
    const say = (t, ok) => { msg.textContent = t; msg.classList.remove('hidden'); msg.style.color = ok ? '#7dff9a' : '#ff9a9a'; };
    if (!code) { say(L('Введите код.', 'Enter a code.')); return; }
    if (!SB || !ACC.user) { say(L('Войдите в аккаунт, чтобы ввести код.', 'Sign in to enter a code.')); return; }
    btn.disabled = true;
    try {
        const { data, error } = await SB.rpc('redeem_code', { p_code: code });
        if (error) {
            const m = String(error.message || '');
            say(m.includes('already_used') ? L('Вы уже использовали этот код.', 'You have already used this code.')
                : m.includes('code_exhausted') ? L('Этот код больше не действует: использования закончились.', 'This code is no longer valid: all uses are gone.')
                    : m.includes('bad_code') ? L('Такого кода нет.', 'No such code.')
                        : L('Не получилось применить код. Попробуйте позже.', 'Could not apply the code. Try again later.'));
        } else {
            inp.value = '';
            await loadUnlocks();
            if (!$('#coll').classList.contains('hidden')) renderCollection();
            say(L(`Код принят! Магических шаров на аккаунте: ${data}.`, `Code accepted! Magic orbs on your account: ${data}.`), true);
        }
    } catch (e) { say(L('Нет связи с сервером.', 'No connection to the server.')); }
    finally { btn.disabled = false; }
});
$('#setCode').addEventListener('keydown', e => { if (e.key === 'Enter') $('#setCodeBtn').click(); });
$('#settings').addEventListener('click', e => {
    if (e.target.id === 'settings') { $('#settings').classList.add('hidden'); return; }
    if (e.target.closest('[data-theme-open]')) { renderThemePicker(); $('#themePick').classList.remove('hidden'); return; }      // окно выбора доски
    const b = e.target.closest('[data-set]');
    if (!b) return;
    const src = document.getElementById(b.dataset.set);
    if (src) src.click();
    buildSettings();
});
$('#setVol').addEventListener('input', e => { setVolume(e.target.value / 100); $('#setVolNum').textContent = e.target.value + '%'; });
$('#setVol').addEventListener('change', () => { if (CONFIG.sound && SFX.move) SFX.move(); });      // короткий пробный звук
$('#setLangRu').addEventListener('click', () => { if (LANG !== 'ru') setLang('ru'); buildSettings(); });
$('#setLangEn').addEventListener('click', () => { if (LANG !== 'en') setLang('en'); buildSettings(); });
Object.assign(EN, {
    "🌐 Язык": "🌐 Language",
    "🔊 Громкость звуков": "🔊 Sound volume",
    "Подтверждение хода": "Move confirmation",
    "Перед ходом фигуры появляется кнопка подтверждения: защита от случайных нажатий.": "A confirm button appears before a move: protection from accidental taps.",
    "Объявления способностей": "Ability announcements",
    "Крупная надпись на экране, когда кто-то применяет способность.": "A big banner on screen when someone uses an ability.",
    "Анимации на доске": "Board animations",
    "Полёты, вспышки и другие эффекты на доске. Выключите, если игра тормозит.": "Flights, flashes and other effects on the board. Turn off if the game lags.",
    "Звуки": "Sounds",
    "Включает и выключает все звуки игры. Громкость настраивается ползунком выше.": "Turns all game sounds on or off. Volume is set with the slider above.",
    "Иллюзии Экстрасенса": "Psychic illusions",
    "Подсвечивать иллюзии Экстрасенса на доске.": "Highlight the Psychic's illusions on the board.",
    "Капканы Охотника": "Hunter traps",
    "Показывать капканы Охотника на доске.": "Show the Hunter's traps on the board.",
    "Невидимые фигуры Самурая": "Samurai invisible pieces",
    "Показывать невидимые фигуры Самурая на доске.": "Show the Samurai's invisible pieces on the board.",
    "🎨 Доска": "🎨 Board",
    "Выбрать": "Choose",
    "🎨 Выбор доски": "🎨 Choose a board",
    "Готово": "Done",
    "⚙️ Настройки": "⚙️ Settings",
    "Цвета доски": "Board colors",
    "Сменить": "Change",
    "Закрыть": "Close",
    "Выйти": "Exit",
    "В меню": "To menu",
    "🚪 Соперник вышел из партии": "🚪 The opponent left the game",
    "Игра с ботом": "Game against the bot",
    "Игра на одном экране": "Game on one screen",
    "🤖 Играть с ботом": "🤖 Play against the bot",
    "против бота": "against the bot",
    "Чёрные: бот 🤖": "Black: bot 🤖",
    "Белые: бот 🤖": "White: bot 🤖",
    "Ваш цвет": "Your color",
    "⚪ Белые": "⚪ White",
    "⚫ Чёрные": "⚫ Black",
    "🎲 Случайно": "🎲 Random",
    "Сложность бота": "Bot difficulty",
    "Лёгкий": "Easy",
    "📼 Повторы с ботом": "📼 Replays against the bot",
    "Повторы игр с ботом": "Replays of bot games",
    "Пока нет записанных партий. Сыграйте с ботом, и повтор появится здесь.": "No recorded games yet. Play against the bot and the replay will appear here.",
    "▶ Смотреть": "▶ Watch",
    "Нормальный": "Normal",
    "Сложный": "Hard",
    "🤖 Бот думает...": "🤖 The bot is thinking...",
    "🤖 Бот запутался и сдаётся": "🤖 The bot got confused and resigns"
});
// =====================================================================
//  БОТ. Играет одним цветом против человека за одним экраном.
//  Ходы: оценка материала и расположения, угрозы на 2 хода вперёд (уровень «Обычный») или поиск на 3 хода (уровень «Сильный»).
//  Способности: для каждой есть оценка «насколько это выгодно прямо сейчас», применяются только при выгоде.
// =====================================================================
const BOT = { on: false, want: false, side: 'b', color: 'w', level: 2, turnKey: '', tried: new Set(), idle: 0, busy: false };
const BOT_LEVELS = {
    1: { name: 'Лёгкий', depth: 1, noise: 0.7, abil: 0.3 },       // смотрит только на ближайший результат хода, часто ошибается, редко применяет способности
    2: { name: 'Нормальный', depth: 2, noise: 0.18, abil: 1 },    // видит ответ соперника на один ход вперёд
    3: { name: 'Сложный', depth: 3, noise: 0.04, abil: 1 }        // считает на три хода вперёд
};
const BOT_VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
// Цена набора ходов: ладья+слон считается ферзём (9, а не 8), остальное складывается с небольшой надбавкой за универсальность
const botTypesVal = ts => {
    const set = new Set(ts);
    set.delete('p'); set.delete('k');
    if (set.has('q')) { set.delete('r'); set.delete('b'); }
    let v = 0, parts = set.size;
    if (set.has('r') && set.has('b')) { v += 9; set.delete('r'); set.delete('b'); parts = set.size + 1; }
    set.forEach(t => { v += BOT_VAL[t] !== undefined ? BOT_VAL[t] : 1; });
    return v * (1 + 0.05 * Math.max(0, parts - 1));
};
// Цена фигуры: сшитая (Франкенштейн) стоит по сумме всех своих ходов, а не только по первому типу
const botVal = p => (p ? ((p.x && p.x.length && p.t !== 'p') ? botTypesVal([p.t, ...p.x]) : (BOT_VAL[p.t] !== undefined ? BOT_VAL[p.t] : 2)) : 0);
const botVis = p => !!p && !hiddenFor(p, BOT.side);

// ---------- что бот видит: невидимки, туман, «Ход — это ложь» ----------
// Бот видит доску так же, как человек: вражеские невидимки пропадают с неё (кроме тех, чьё место он знает: они встали на месте),
// иллюзии выглядят настоящими фигурами. Где может быть невидимка, бот прикидывает по её прошлому месту.
BOT.mem = {}; BOT.prevVis = {}; BOT.lastMoved = null; BOT.view = null; BOT.risk = null; BOT.lieProb = 0; BOT.lieAt = null;
function botView() {
    const vb = visionBoard(G.board, BOT.side);
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (p && p.c !== BOT.side && p.invis && !p.ghost && knownSpot(p, r, c)) vb[r][c] = { ...p, invis: false };      // стоит на знакомой клетке
    }
    return vb;
}
function botTrack() {      // запоминаем, где невидимые фигуры врага были видны в последний раз и сколько ходов прошло
    const side = BOT.side, opp = other(side), mem = BOT.mem, seen = new Set(), nowVis = {};
    let visibleMoved = false, moved = null;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (!p || p.c !== opp || p.ghost) continue;
        const id = String(uidOf(p)), hid = hiddenFor(p, side);
        seen.add(id);
        if (!hid || knownSpot(p, r, c)) {
            const was = BOT.prevVis[id];
            if (was && (was[0] !== r || was[1] !== c)) { visibleMoved = true; moved = { id, t: p.t, x: p.x, from: was, to: [r, c] }; }
            nowVis[id] = [r, c];
            mem[id] = { t: p.t, x: p.x, last: [r, c], age: 0, hid };
        }
    }
    Object.keys(mem).forEach(id => {
        if (!seen.has(id)) { delete mem[id]; return; }
        if (!nowVis[id] && !visibleMoved) mem[id].age = Math.min(mem[id].age + 1, 3);      // ход врага без видимого хода: невидимка могла сходить
        mem[id].hid = !nowVis[id];
    });
    BOT.lastMoved = visibleMoved ? moved : BOT.lastMoved;
    BOT.prevVis = nowVis;
}
// клетки, куда фигура могла дойти из прошлого места за несколько ходов (по пустым клеткам видимой доски)
function botReach(vb, t, x, color, from, steps) {
    let frontier = [from];
    const all = new Map();
    for (let k = 0; k < Math.min(steps, 2) && all.size < 70; k++) {
        const next = [];
        frontier.forEach(([r, c]) => {
            const tmp = cloneBoard(vb);
            tmp[r][c] = { t, x: x || [], c: color, moved: true };
            pseudoMoves(tmp, r, c).forEach(m => {
                if (vb[m.tr][m.tc]) return;
                const key = m.tr + ',' + m.tc;
                if (!all.has(key)) { all.set(key, [m.tr, m.tc]); next.push([m.tr, m.tc]); }
            });
        });
        frontier = next;
    }
    return [...all.values()];
}
// карта опасности: насколько вероятно, что невидимая фигура врага бьёт эту клетку (с учётом того, ради чего она могла туда пойти)
function botRisk(vb) {
    const side = BOT.side, opp = other(side);
    BOT.lieProb = 0; BOT.lieAt = null;
    const map = Array.from({ length: N }, () => Array(N).fill(0));
    let any = false, minAtt = 99;
    const add = (t, x, cells, prob) => {
        if (!cells.length) return;
        const items = cells.map(([r, c]) => {
            const tmp = cloneBoard(vb);
            tmp[r][c] = { t, x: x || [], c: opp, moved: true };
            const atk = attackSquares(tmp, r, c);
            let w = 1;
            atk.forEach(([ar, ac]) => { const q = vb[ar][ac]; if (q && q.c === side) w += q.t === 'k' ? 2 : botVal(q) * 0.2; });      // ради чего: клетки с угрозами вероятнее
            return { atk, w };
        });
        const W = items.reduce((a, b) => a + b.w, 0);
        items.forEach(it => it.atk.forEach(([ar, ac]) => { map[ar][ac] += prob * it.w / W; }));
        any = true;
        minAtt = Math.min(minAtt, botVal({ t }));
    };
    Object.values(BOT.mem).forEach(m => {
        if (!m.hid || m.age < 1 || !m.last) return;
        add(m.t, m.x, botReach(vb, m.t, m.x, opp, m.last, m.age), 1);
    });
    // «Ход — это ложь»: пока способность у врага готова, его последний видимый ход мог быть обманом, а настоящая фигура стоит рядом невидимой
    const oh = HEROES[G.hero[opp]];
    if (oh && oh.abilities.includes('lie') && !(G.cd[opp].lie > 0) && !(G.disabled[opp].lie > 0) && BOT.lastMoved && G.board[BOT.lastMoved.to[0]] && G.board[BOT.lastMoved.to[0]][BOT.lastMoved.to[1]]) {
        const lm = BOT.lastMoved;
        const cells = botReach(vb, lm.t, lm.x, opp, lm.from, 1).filter(([r, c]) => !(r === lm.to[0] && c === lm.to[1]));
        // чем глупее выглядит ход (особенно зевок дорогой фигуры), тем вероятнее, что это приманка
        const bait = vb[lm.to[0]][lm.to[1]];
        let hang = 0;
        if (bait) {
            botMovesOf(side).forEach(m => {
                if (m.tr !== lm.to[0] || m.tc !== lm.to[1]) return;
                const att = vb[m.fr][m.fc];
                hang = Math.max(hang, botVal(bait) - (isAttacked(vb, m.tr, m.tc, opp) ? botVal(att) : 0));
            });
        }
        const prob = Math.min(0.6, 0.06 + 0.54 * Math.min(1, hang / 5));
        BOT.lieProb = prob; BOT.lieAt = lm.to;
        add(lm.t, lm.x, cells, prob);
    }
    return any ? { map, minAtt } : null;
}
// ожидаемая потеря от невидимок, если после хода доска такая
function botHiddenLoss(nb, side) {
    const rk = BOT.risk;
    if (!rk) return 0;
    let worst = 0;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = nb[r][c];
        if (!p || p.c !== side || p.t === 'k' || !rk.map[r][c]) continue;
        const v = isAttacked(nb, r, c, side) ? Math.max(0, botVal(p) - rk.minAtt) : botVal(p);
        worst = Math.max(worst, rk.map[r][c] * v);
    }
    return worst;
}

// ---------- ходы ----------
function botPos(p, r, c, side) {      // небольшие надбавки за расположение фигуры
    const cr = Math.abs(3.5 - r) + Math.abs(3.5 - c);
    if (p.t === 'n' || p.t === 'b') return (6 - cr) * 0.05;
    if (p.t === 'p') { const adv = side === 'b' ? r : N - 1 - r; return adv * 0.04 + (c >= 2 && c <= N - 3 ? 0.05 : 0); }
    if (p.t === 'q') return (6 - cr) * 0.01;
    return 0;
}
function botEval(b, side) {      // оценка позиции глазами side: материал и расположение
    let s = 0;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = b[r][c];
        if (!p || (p.ghost && p.c === BOT.side)) continue;      // своя иллюзия материала не добавляет
        const v = botVal(p) + botPos(p, r, c, p.c);
        s += p.c === side ? v : -v;
    }
    return s;
}
function botNega(b, side, depth, alpha, beta, dl) {
    if (depth === 0 || performance.now() > dl) return botEval(b, side);
    const moves = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = b[r][c];
        if (p && p.c === side) pseudoMoves(b, r, c).forEach(m => { if (!m.decoy && !m.ghostBump) { const t = b[m.tr][m.tc]; m.__o = t ? botVal(t) * 10 - botVal(p) : 0; moves.push(m); } });
    }
    if (!moves.length) return 0;
    moves.sort((x, y) => y.__o - x.__o);
    let best = -1e9;
    for (const m of moves) {
        const nb = cloneBoard(b);
        const res = applyMove(nb, m, 'q');
        let v;
        if (res.dead.some(d => d.t === 'k' && d.c !== side)) v = 10000 + depth;      // король соперника срублен: другой ход он не мог
        else v = -botNega(nb, other(side), depth - 1, -beta, -alpha, dl);
        if (v > best) best = v;
        if (best > alpha) alpha = best;
        if (alpha >= beta) break;
    }
    return best;
}
// Штраф за ход в зону мгновенной турели врага: фигура, которая входит в радиус извне, погибает сразу
function botTurretPenalty(mv, piece, side) {
    const vb = BOT.view || G.board;
    let pen = 0;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const t = vb[r][c];
        if (!t || t.t !== 'u' || !t.tur || t.c === side || t.tur.kind !== 'instant') continue;
        const inRange = (rr, cc) => t.tur.cells.some(([dr, dc]) => r + dr === rr && c + dc === cc);
        if (inRange(mv.tr, mv.tc) && !inRange(mv.fr, mv.fc)) pen = Math.max(pen, botVal(piece) + 0.5);
    }
    return pen;
}
// Оценка хода mv для стороны side (по умолчанию бот): чем больше, тем лучше
function botScoreMove(mv, lv, side) {
    side = side || BOT.side;
    const opp = other(side);
    const piece = G.board[mv.fr][mv.fc];
    let nb = cloneBoard(BOT.view || G.board);
    const res = applyMove(nb, mv, 'q');
    if (G.hatches && G.hatches.length && nb[mv.tr][mv.tc] && nb[mv.tr][mv.tc].c === side && !res.thorn && !res.burned) {      // ход на плитку-люк: фигура проваливается и вылезает из лучшего люка
        const fl = botHatchExitBest(nb, mv.tr, mv.tc, side);
        if (fl) nb = fl.b2;
    }
    let score = 0, discharge = 0;
    if (G.gens && G.gens.length) {      // плитки короткого замыкания: ход может запустить разряд
        const mat = bb => { let q = 0; bb.forEach(row => row.forEach(x => { if (x && x.t !== 'k') q += (x.c === side ? 1 : -1) * botVal(x); })); return q; };
        const before = mat(nb);
        gensDischargeOnBoard(nb);
        discharge = mat(nb) - before;
        if (!findKing(nb, side)) discharge -= 1000; else if (!findKing(nb, opp)) discharge += 1000;
    }
    if (lv.depth >= 3) {
        const dl = performance.now() + 1800;      // на один ход отводим не больше пары секунд
        score = -botNega(nb, opp, lv.depth - 1, -1e9, 1e9, dl);
    } else {
        res.dead.forEach(d => { score += d.c === opp ? botVal(d) : -botVal(d); });
        score += discharge;      // разряд плиток замыкания
        let worst = 0, replies = 0;
        for (let r = 0; r < N && lv.depth >= 2; r++) for (let c = 0; c < N; c++) {
            const q = nb[r][c];
            if (!q || q.c !== opp) continue;
            for (const m of legalMovesAt(nb, r, c)) {
                replies++;
                const t = nb[m.tr][m.tc];
                let g = t && t.c === side ? botVal(t) : 0;
                if (g > 0 && isAttacked(nb, m.tr, m.tc, side)) g -= botVal(q);      // нашу фигуру там защищают
                if (g > worst) worst = g;
            }
        }
        if (lv.depth >= 2) { if (!replies) score += !safeAfter(nb, opp) ? 1000 : -30; score -= worst; }      // мат или пат; ответ соперника (только с уровня «Нормальный»)
    }
    if (mv.promo) score += 8;
    score += botPos(piece, mv.tr, mv.tc, side) - botPos(piece, mv.fr, mv.fc, side);
    if (piece.pair && side === BOT.side) score -= piece.ghost ? 0.8 : 0.3;      // фигура с иллюзией: вторая фигура пары обязана сходить следом
    if (piece.t === 'n' || piece.t === 'b') score += piece.moved ? 0 : 0.2;
    if (piece.t === 'k') score += mv.castle ? 0.7 : -0.35;
    if (piece.t === 'q' && !piece.moved && (G.done ? G.done[side] : 0) < 4) score -= 0.25;      // ферзём в самом начале лучше не бегать
    if (!safeAfter(nb, opp)) score += 0.4;      // шах
    if (side === BOT.side) score -= botHiddenLoss(nb, side) + botTurretPenalty(mv, piece, side);      // невидимка врага может ударить; турель врага убивает входящих
    if (side === BOT.side && BOT.lieAt && mv.tr === BOT.lieAt[0] && mv.tc === BOT.lieAt[1]) { const cap = res.dead.find(d => d.c !== side); if (cap) score -= BOT.lieProb * botVal(cap); }      // вдруг рубим приманку
    return score + Math.random() * lv.noise;
}
function botMovesOf(side) {
    const list = [], vb = BOT.view || G.board;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = vb[r][c];
        if (!p || p.c !== side) continue;
        legalMovesAt(vb, r, c).forEach(m => { if (!m.decoy && !m.ghostBump) list.push(m); });
    }
    return list;
}
function botAllMoves() {      // ходы бота по правилам игры (с учётом особых состояний хода)
    const side = BOT.side, list = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = G.board[r][c];
        if (!p || p.c !== side) continue;
        selectableMoves(r, c).forEach(m => { if (!m.decoy && !m.ghostBump) list.push(m); });
    }
    return list;
}
function botBestOf(moves, lv, side) {
    let best = null, bestS = -1e9;
    const t0 = performance.now();
    for (const m of moves) {
        const sc = botScoreMove(m, lv, side);
        if (sc > bestS) { bestS = sc; best = m; }
        if (performance.now() - t0 > 3500) break;
    }
    return { best, score: bestS };
}

// ---------- обстановка на доске для способностей ----------
const botKey = (r, c) => r + ',' + c;
function botCtx() {
    const side = BOT.side, opp = other(side), b = BOT.view || G.board;
    const ctx = { side, opp, b, mine: [], theirs: [], oppMoves: [] };
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = b[r][c];
        if (!p) continue;
        if (p.c === side) { if (!p.ghost) ctx.mine.push({ r, c, p }); }
        else ctx.theirs.push({ r, c, p });      // в «видимой» доске невидимок уже нет
    }
    ctx.theirs.forEach(e => legalMovesAt(b, e.r, e.c).forEach(m => ctx.oppMoves.push({ m, e })));
    ctx.threats = [];
    ctx.oppMoves.forEach(({ m, e }) => {
        const t = b[m.tr][m.tc];
        if (!t || t.c !== side || t.t === 'k') return;
        const defended = isAttacked(b, m.tr, m.tc, side);
        const loss = botVal(t) - (defended ? botVal(e.p) : 0);
        ctx.threats.push({ from: [m.fr, m.fc], to: [m.tr, m.tc], att: e.p, tgt: t, loss, mv: m });
    });
    ctx.real = ctx.threats.filter(t => t.loss > 0.25);      // угрозы, которые реально стоят нам материала
    ctx.myMovesOf = k => botMovesOf(k);
    return ctx;
}
const botCells = k => { try { const r = abilityCells(k, BOT.side); return Array.isArray(r) ? r : []; } catch (e) { return []; } };
const botHas = (cells, r, c) => cells.some(x => x[0] === r && x[1] === c);
// сколько раз и какими фигурами враг может встать на пустую клетку (для ловушек)
function botStepScore(ctx, r, c) {
    let mx = 0, n = 0;
    ctx.oppMoves.forEach(({ m, e }) => { if (m.tr === r && m.tc === c && !ctx.b[r][c]) { n++; mx = Math.max(mx, botVal(e.p)); } });
    const mine = isAttacked(ctx.b, r, c, ctx.side);
    return { mx, n, mine, v: n ? (mx * (mine ? 0.6 : 0.2) + Math.min(n, 3) * 0.2) : 0 };
}
function botMyPreds() { let n = 0; G.board.forEach(row => row.forEach(p => { if (p && p.preds && p.preds.some(x => x.by === BOT.side)) n++; })); return n; }

// Лучшая рубка стороны side на доске b (с учётом порталов и конвейеров, которые сейчас в игре): выигрыш материала за вычетом ответной потери
function botCapGain(b, side) {
    const opp = other(side);
    let best = 0;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = b[r][c];
        if (!p || p.c !== side || p.ghost) continue;
        pseudoMoves(b, r, c).forEach(m => {
            const t = b[m.tr][m.tc];
            if (!t || t.c !== opp || t.t === 'k') return;
            best = Math.max(best, botVal(t) - (isAttacked(b, m.tr, m.tc, opp) ? botVal(p) : 0));
        });
    }
    return best;
}
// Что даёт фигура p, если встанет на (r,c): лучшая рубка, шах королю, вилка. Исходную клетку фигуры снимаем с доски заранее
function botThreatAt(b, r, c, p) {
    const opp = other(p.c);
    const nb = cloneBoard(b);
    nb[r][c] = p;
    let gain = 0, forks = 0, check = false;
    pseudoMoves(nb, r, c).forEach(m => {
        const t = nb[m.tr][m.tc];
        if (!t || t.c !== opp) return;
        if (t.t === 'k') { check = true; return; }
        const g = botVal(t) - (isAttacked(nb, m.tr, m.tc, opp) ? botVal(p) : 0);
        if (g > 0) { forks++; gain = Math.max(gain, g); }
    });
    const hang = isAttacked(nb, r, c, opp) && !isAttacked(nb, r, c, p.c) ? botVal(p) : 0;      // там её просто срубят
    return gain + (check ? 1.5 : 0) + (forks >= 2 ? 1.5 : 0) - hang;
}
// Самые вероятные ходы врага на пустые клетки (по его оценке хода): для конвейеров и плиток замыкания
function botEnemyTop(ctx, n) {
    const key = (G.turnNo || 0) + ':' + G.turn + ':' + (G.done ? G.done.w + G.done.b : 0) + ':' + G.log.length;
    if (BOT.etKey === key && BOT.et) return BOT.et.slice(0, n);
    const list = [];
    botMovesOf(ctx.opp).forEach(m => {
        if (ctx.b[m.tr][m.tc]) return;
        list.push({ m, s: botScoreMove(m, { depth: 1, noise: 0 }, ctx.opp) });
    });
    list.sort((a, b2) => b2.s - a.s);
    BOT.etKey = key; BOT.et = list;
    return list.slice(0, n);
}
// Оценка расстановки плиток для нас: слабый удар врага, сильный наш, разряд замыкания в нашу пользу или против
function botTileScore(ctx) {
    const b = ctx.b, side = ctx.side, opp = ctx.opp;
    let sc = -botCapGain(b, opp) + 0.7 * botCapGain(b, side);
    const g = G.gens || [];
    const occ = (sign, col) => g.filter(x => x.sign === sign && b[x.r][x.c] && !b[x.r][x.c].ghost && b[x.r][x.c].c === col);
    const free = sign => g.filter(x => x.sign === sign && !b[x.r][x.c]);
    // риск: враг жертвует фигуру, вставая на свободную плитку противоположного знака, и разряд убивает наши фигуры на плитках
    ['+', '-'].forEach(have => {
        const need = have === '+' ? '-' : '+';
        const mine = occ(have, side);
        if (!mine.length) return;
        const loss = mine.reduce((a, x) => a + botVal(b[x.r][x.c]), 0);
        free(need).forEach(t => ctx.oppMoves.forEach(({ m, e }) => { if (m.tr === t.r && m.tc === t.c) sc -= Math.max(0, loss - botVal(e.p)) * 0.8; }));
    });
    // выгода: вражеские фигуры на плитках одного знака, а свободную противоположную плитку наша дешёвая фигура может занять
    ['+', '-'].forEach(have => {
        const need = have === '+' ? '-' : '+';
        const en = occ(have, opp);
        if (!en.length) return;
        const gain = en.reduce((a, x) => a + botVal(b[x.r][x.c]), 0);
        free(need).forEach(t => { if (botMovesOf(side).some(m => m.tr === t.r && m.tc === t.c && !b[m.tr][m.tc] && botVal(b[m.fr][m.fc]) <= 1)) sc += 0.65 * gain; });
    });
    return sc;
}
// ---------- оценки способностей: возвращают { v, cell, kind } или null ----------
// kind: 'def' (спасаемся, когда иначе теряем материал), 'off' (нападаем, если выгоднее обычного хода), 'free' (ход не тратится)
const BOT_EVAL = {
    shield(ctx, cells) {
        let best = null;
        ctx.real.forEach(t => {
            const [r, c] = t.to;
            if (t.tgt.shield || botVal(t.tgt) < 3 || !botHas(cells, r, c)) return;
            const v = t.loss + 0.25 * botVal(t.att);
            if (!best || v > best.v) best = { v, cell: [r, c], kind: 'def' };
        });
        return best;
    },
    guardian(ctx, cells) {
        let best = null;
        ctx.mine.forEach(({ r, c, p }) => {
            if (p.t === 'k' || botVal(p) > 3 || p.altruist || !botHas(cells, r, c)) return;
            let sum = 0;
            ctx.real.forEach(t => { if (Math.abs(t.to[0] - r) <= 1 && Math.abs(t.to[1] - c) <= 1 && !(t.to[0] === r && t.to[1] === c)) sum += t.loss; });
            if (sum >= 2 && (!best || sum > best.v)) best = { v: sum, cell: [r, c], kind: 'free' };
        });
        return best;
    },
    purify(ctx, cells) {
        let best = null;
        ctx.mine.forEach(({ r, c, p }) => {
            if (p.t === 'k' || !botHas(cells, r, c)) return;
            let v = 0;
            if (p.frozen > 0) v += botVal(p) * 0.7;
            if (p.snared > 0) v += botVal(p) * 0.6;
            if (p.scaredT > 0) v += botVal(p) * 0.5;
            if (p.zombie) v += botVal(p) * 0.5;
            if (p.bomb) v += 6;
            if (p.preds) v += botVal(p) * 0.45 * p.preds.length;
            if (v >= 2.2 && (!best || v > best.v)) best = { v, cell: [r, c], kind: 'off' };
        });
        return best;
    },
    freeze(ctx, cells) {
        let best = null;
        const byAtt = new Map();
        ctx.real.forEach(t => { const kk = botKey(...t.from); byAtt.set(kk, (byAtt.get(kk) || 0) + t.loss); });      // убрать нападающего
        byAtt.forEach((v, kk) => { const [r, c] = kk.split(',').map(Number); if (botHas(cells, r, c) && ctx.b[r][c].t !== 'k' && (!best || v > best.v)) best = { v: v * 0.9, cell: [r, c], kind: 'def' }; });
        ctx.real.forEach(t => {      // заморозить свою фигуру под ударом: её нельзя срубить
            const [r, c] = t.to;
            if (botVal(t.tgt) >= 5 && botHas(cells, r, c) && (!best || t.loss * 0.7 > best.v)) best = { v: t.loss * 0.7, cell: [r, c], kind: 'def' };
        });
        return best;
    },
    fireball(ctx, cells) {
        let best = null;
        ctx.theirs.forEach(({ r, c, p }) => { const v = botVal(p) * 0.35; if (p.t !== 'k' && botHas(cells, r, c) && v >= 2.2 && (!best || v > best.v)) best = { v, cell: [r, c], kind: 'off' }; });
        return best;
    },
    hypnosis(ctx, cells) {
        let best = null;
        cells.forEach(([r, c]) => {
            const p = ctx.b[r][c];
            if (!p || p.c !== ctx.opp || p.t === 'k') return;
            let g = 0;
            legalMovesAt(ctx.b, r, c).forEach(m => {
                const t = ctx.b[m.tr][m.tc];
                if (!t || t.c !== ctx.opp || t.t === 'k') return;
                const nb = cloneBoard(ctx.b); nb[m.tr][m.tc] = nb[r][c]; nb[r][c] = null;
                g = Math.max(g, botVal(t) - (isAttacked(nb, m.tr, m.tc, ctx.opp) ? botVal(p) : 0));
            });
            if (g >= 2.2 && (!best || g > best.v)) best = { v: g, cell: [r, c], kind: 'off' };
        });
        return best;
    },
    virus(ctx, cells) {
        if (G.virus && G.virus.length >= 2) return null;
        let best = null;
        cells.forEach(([r, c]) => { const sc = botStepScore(ctx, r, c); if (sc.n >= 2 && (!best || sc.v > best.v)) best = { v: 1.5 + Math.random() * 0.3, cell: [r, c], kind: 'free' }; });
        return best;
    },
    trap(ctx, cells) {
        let best = null;
        cells.forEach(([r, c]) => { const sc = botStepScore(ctx, r, c); if (sc.v >= 2.2 && (!best || sc.v > best.v)) best = { v: sc.v, cell: [r, c], kind: 'off' }; });
        return best;
    },
    charger(ctx, cells) {
        let best = null;
        cells.forEach(([r, c]) => { const sc = botStepScore(ctx, r, c); const v = sc.v * 0.85; if (v >= 2.2 && (!best || v > best.v)) best = { v, cell: [r, c], kind: 'off' }; });
        return best;
    },
    arrow(ctx, cells) {
        let best = null;
        ctx.theirs.forEach(({ r, c, p }) => {
            if (p.t === 'k' || botVal(p) < 3 || !botHas(cells, r, c)) return;
            const mob = legalMovesAt(ctx.b, r, c).length;
            const v = mob <= 1 ? botVal(p) * 0.7 : 0;      // стрела бьёт по метке в начале нашего хода: надёжно только по почти неподвижной фигуре
            if (v >= 2.2 && (!best || v > best.v)) best = { v, cell: [r, c], kind: 'off' };
        });
        return best;
    },
    vine(ctx, cells) {
        let best = null;
        ctx.real.forEach(t => {
            const dr = Math.sign(t.to[0] - t.from[0]), dc = Math.sign(t.to[1] - t.from[1]);
            let r = t.from[0] + dr, c = t.from[1] + dc;
            while ((r !== t.to[0] || c !== t.to[1]) && inb(r, c)) {      // клетки между нападающим и целью
                if (!ctx.b[r][c] && botHas(cells, r, c) && (!best || t.loss * 0.9 > best.v)) best = { v: t.loss * 0.9, cell: [r, c], kind: 'def' };
                r += dr; c += dc;
            }
        });
        return best;
    },
    assistant(ctx, cells) {
        let best = null;
        const byAtt = new Map();
        ctx.real.forEach(t => { if (t.att.t !== 'p') { const kk = botKey(...t.from); byAtt.set(kk, (byAtt.get(kk) || 0) + t.loss); } });
        byAtt.forEach((v, kk) => { const [r, c] = kk.split(',').map(Number); if (botHas(cells, r, c) && (!best || v * 0.8 > best.v)) best = { v: v * 0.8, cell: [r, c], kind: 'def' }; });
        return best;
    },
    blunder(ctx, cells) {
        let best = null;
        ctx.real.forEach(t => {
            const [r, c] = t.to;
            if (!botHas(cells, r, c) || botVal(t.att) < botVal(t.tgt)) return;
            const v = t.loss * 0.7 + botVal(t.att) * 0.2;
            if (!best || v > best.v) best = { v, cell: [r, c], kind: 'def' };
        });
        return best;
    },
    fog(ctx, cells) {
        if (G.fogs && G.fogs.length) return null;
        let best = null;
        cells.forEach(([r, c]) => {
            let sum = 0;
            ctx.mine.forEach(m => { if (m.p.t !== 'k' && Math.abs(m.r - r) <= 1 && Math.abs(m.c - c) <= 1) sum += botVal(m.p); });
            if (sum >= 7 && (!best || sum > best.s)) best = { v: 1.6, s: sum, cell: [r, c], kind: 'free' };
        });
        return best;
    },
    prediction(ctx, cells) {      // настоящее предсказание: на фигуру, которой врагу невыгодно или некуда ходить
        if (botMyPreds() >= 3) return null;
        let best = null;
        ctx.theirs.forEach(({ r, c, p }) => {
            if (p.t === 'k' || p.preds || !botHas(cells, r, c)) return;
            const moves = legalMovesAt(ctx.b, r, c);
            const safe = moves.filter(m => !isAttacked(ctx.b, m.tr, m.tc, ctx.side)).length;
            const w = !moves.length ? 1 : safe === 0 ? 0.9 : safe <= 2 ? 0.55 : 0.2;
            const v = botVal(p) * w + Math.random() * 0.4;
            if (v >= 1.5 && (!best || v > best.v)) best = { v, cell: [r, c], kind: 'free' };
        });
        return best;
    },
    charlatan(ctx, cells) {      // блеф: фальшивое предсказание на другой фигуре, чтобы врагу было страшно
        if (botMyPreds() >= 3) return null;
        const cand = [];
        ctx.theirs.forEach(({ r, c, p }) => { if (p.t !== 'k' && !p.preds && botVal(p) >= 3 && botHas(cells, r, c)) cand.push([r, c]); });
        if (!cand.length) return null;
        return { v: 1.5, cell: cand[(Math.random() * cand.length) | 0], kind: 'free' };
    },
    unlucky(ctx, cells) { return botOmen(ctx, cells, 2.2); },
    badomen(ctx, cells) { return botOmen(ctx, cells, 1.2); },
    hocus(ctx, cells) {      // Фокус-покус: поменять две фигуры так, чтобы потом выгодно срубить
        let best = null;
        const side = ctx.side, opp = ctx.opp;
        cells.forEach(([r1, c1]) => {
            const f = ctx.b[r1][c1];
            if (!f || f.t === 'k') return;
            for (let r2 = Math.max(0, r1 - 2); r2 <= Math.min(N - 1, r1 + 2); r2++) for (let c2 = Math.max(0, c1 - 2); c2 <= Math.min(N - 1, c1 + 2); c2++) {
                const q = ctx.b[r2][c2];
                if (!q || q.t === 'k' || (r1 === r2 && c1 === c2)) continue;
                if ((f.t === 'p' && (r2 === 0 || r2 === N - 1)) || (q.t === 'p' && (r1 === 0 || r1 === N - 1))) continue;
                const nb = cloneBoard(ctx.b);
                nb[r1][c1] = q; nb[r2][c2] = f;
                if (!safeAfter(nb, side)) continue;
                let g = 0;
                for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
                    const p = nb[r][c];
                    if (!p || p.c !== side) continue;
                    pseudoMoves(nb, r, c).forEach(m => {
                        const t = nb[m.tr][m.tc];
                        if (!t || t.c !== opp || t.t === 'k') return;
                        const n2 = cloneBoard(nb); applyMove(n2, m, 'q');
                        if (!safeAfter(n2, side)) return;
                        g = Math.max(g, botVal(t) - (isAttacked(n2, m.tr, m.tc, opp) ? botVal(p) : 0));
                    });
                }
                g -= 0.4;      // враг успеет ответить
                if (g >= 2.5 && (!best || g > best.v)) best = { v: g, cell: [r1, c1], second: [r2, c2], kind: 'off' };
            }
        });
        return best;
    },
    shomen(ctx, cells) {      // Сёмен: вертикаль, где погибнет больше фигур врага, чем наших
        let best = null;
        for (let c = 0; c < N; c++) {
            let en = 0, me = 0, mx = 0, king = false;
            for (let r = 0; r < N; r++) {
                const p = ctx.b[r][c];
                if (!p) continue;
                if (p.t === 'k') king = true;
                else if (p.c === ctx.opp) { en += botVal(p); mx = Math.max(mx, botVal(p)); }
                else me += botVal(p);
            }
            const v = en - mx - me;      // враг успеет увести самую дорогую фигуру
            const cell = cells.find(x => x[1] === c);
            if (!king && cell && v >= 3 && (!best || v > best.v)) best = { v, cell, kind: 'off' };
        }
        return best;
    },
    misclick(ctx) {      // Мисклик: откатить два хода, если за них мы потеряли материал
        const n = HIST.length;
        if (n < 3 || !HIST[n - 3] || !HIST[n - 3].state) return null;
        const mat = b => { let s2 = 0; b.forEach(row => row.forEach(p => { if (p && !p.ghost) s2 += (p.c === ctx.side ? 1 : -1) * botVal(p); })); return s2; };
        const v = mat(HIST[n - 3].state.board) - mat(G.board);
        return v >= 3 ? { v, kind: 'free', special: 'zwuse' } : null;
    },
    rescue(ctx, cells) {      // Спасение: унести свою фигуру из-под удара на первую горизонталь
        let best = null;
        ctx.real.forEach(t => {
            const [r, c] = t.to;
            if (botHas(cells, r, c) && (!best || t.loss > best.v)) best = { v: t.loss, cell: [r, c], kind: 'def', second: cs => { const safe = cs.filter(([a, b2]) => !isAttacked(ctx.b, a, b2, ctx.opp)); const pool = safe.length ? safe : cs; return pool.length ? pool[(Math.random() * pool.length) | 0] : null; } };
        });
        return best;
    },
    apocalypse(ctx, cells) {      // Апокалипсис: лишний ход зомби (в том числе вражеским), если он что-то рубит
        let best = null;
        cells.forEach(([zr, zc]) => {
            const z = G.board[zr][zc];
            if (!z) return;
            (zombieMoves(zr, zc, ctx.side) || []).forEach(m => {
                const t = G.board[m.tr][m.tc];
                if (!t || t.c !== ctx.opp || t.t === 'k') return;
                const g = botVal(t) - (isAttacked(ctx.b, m.tr, m.tc, ctx.opp) ? botVal(z) * 0.5 : 0);
                if (g >= 1.5 && (!best || g > best.v)) best = { v: g, cell: [zr, zc], second: [m.tr, m.tc], kind: 'free', special: 'apo' };
            });
        });
        return best;
    },
    lure(ctx, cells) {      // Приманка: враг обязан срубить нашу фигуру, и это ему невыгодно
        let best = null;
        ctx.mine.forEach(({ r, c, p }) => {
            if (p.t === 'k' || !botHas(cells, r, c)) return;
            const caps = ctx.oppMoves.filter(x => x.m.tr === r && x.m.tc === c);
            if (!caps.length) return;
            const defended = isAttacked(ctx.b, r, c, ctx.side);
            let enemyBest = -1e9;
            caps.forEach(x => { enemyBest = Math.max(enemyBest, botVal(p) - (defended ? botVal(x.e.p) : 0)); });
            const g = -enemyBest;
            if (g >= 2 && (!best || g > best.v)) best = { v: g, cell: [r, c], kind: 'off' };
        });
        return best;
    },
    bumpuku(ctx, cells) {      // Бумпуку: бомба на фигуре, рядом с которой много дорогих фигур врага
        let best = null;
        ctx.mine.forEach(({ r, c, p }) => {
            if (p.t === 'k' || p.bomb || !botHas(cells, r, c)) return;
            let en = 0, me = 0;
            for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
                const q = inb(r + dr, c + dc) && ctx.b[r + dr][c + dc];
                if (!q) continue;
                if (q.c === ctx.opp) en += botVal(q); else me += botVal(q);
            }
            const v = (en - me) * 0.5;      // враг может увести фигуры, поэтому не всё достанется
            if (v >= 3 && (!best || v > best.v)) best = { v, cell: [r, c], kind: 'free' };
        });
        return best;
    },
    groundhog(ctx, cells) {      // Ход сурка: скрытая ловушка на пустой клетке, куда враг скорее всего пойдёт дорогой фигурой
        let best = null;
        cells.forEach(([r, c]) => {
            if (ctx.b[r][c]) return;
            const sc = botStepScore(ctx, r, c);
            if ((sc.mx >= 5 || (sc.mx >= 3 && sc.n >= 2)) && (!best || sc.v > best.v)) best = { v: 1.5 + sc.n * 0.1, cell: [r, c], kind: 'free' };
        });
        return best;
    },
    soulmates(ctx, cells) {      // Связь душ: две соседние вражеские фигуры, одну из которых мы можем срубить
        let best = null;
        const myCaps = botMovesOf(ctx.side).filter(m => { const t = ctx.b[m.tr][m.tc]; return t && t.c === ctx.opp; });
        ctx.theirs.forEach(A => {
            if (A.p.t === 'k' || !botHas(cells, A.r, A.c)) return;
            const cap = myCaps.find(m => m.tr === A.r && m.tc === A.c);
            if (!cap) return;
            const net = botVal(A.p) - (isAttacked(ctx.b, A.r, A.c, ctx.opp) ? botVal(ctx.b[cap.fr][cap.fc]) : 0);
            if (net < -1) return;
            ctx.theirs.forEach(B => {
                if (B === A || B.p.t === 'k' || botVal(B.p) < 3 || Math.abs(B.r - A.r) > 1 || Math.abs(B.c - A.c) > 1 || !botHas(cells, B.r, B.c)) return;
                const v = (net + botVal(B.p)) * 0.6;      // враг может успеть разорвать связь
                if (v >= 2.5 && (!best || v > best.v)) best = { v, cell: [A.r, A.c], second: [B.r, B.c], kind: 'off' };
            });
        });
        return best;
    },
    banana(ctx, cells) {      // Банановая кожура: враг съедет на клетку, где мы его срубим
        let best = null;
        cells.forEach(([r, c]) => {
            if (ctx.b[r][c]) return;
            const sc = botStepScore(ctx, r, c);
            if (sc.mx < 3) return;
            [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
                const lr = r + dr, lc = c + dc;
                if (!inb(lr, lc) || ctx.b[lr][lc] || !isAttacked(ctx.b, lr, lc, ctx.side)) return;
                const v = sc.mx * 0.6;
                if (v >= 1.8 && (!best || v > best.v)) best = { v, cell: [r, c], second: [lr, lc], kind: 'free' };
            });
        });
        return best;
    },
    copy(ctx) {      // Зеркало: повторить последнюю способность врага, если её выгодно применить нам
        const eff = G.lastAb && G.lastAb[ctx.opp];
        if (!eff || eff === 'copy' || NO_TARGET.includes(eff) || !BOT_EVAL[eff] || ['tomato', 'zawarudo', 'misclick'].includes(eff)) return null;
        const ev = BOT_EVAL[eff](ctx, botCells(eff));
        if (!ev || !ev.cell || ev.special) return null;
        return { ...ev, v: ev.v - 0.3, kind: ev.kind === 'free' ? 'off' : ev.kind };
    },
    assemble(ctx, cells) {      // Инженер: собрать робота (ходит вперёд и в стороны, рубит по диагонали вперёд): это лишняя фигура на поле, берём её, когда нет угроз и нет явно лучшего хода
        const robots = ctx.mine.filter(m => m.p.t === 'x').length;
        if (robots >= 3 || ctx.real.length || (G.done[ctx.side] || 0) < 2 || !cells.length) return null;
        const best0 = BOT.curBestS === undefined ? 0 : BOT.curBestS;
        return { v: 2.7 - 0.7 * robots - best0, kind: 'cmp', special: 'assemble' };      // первый робот берём, если лучший обычный ход не лучше 1,8; каждый следующий строже
    },
    phase(ctx, cells) {      // Прозрачность (Призрак): сделать свою фигуру проницаемой, чтобы наши дальнобойные фигуры ударили сквозь неё
        const base = new Set();
        ctx.mine.forEach(({ r, c, p }) => { if (['q', 'r', 'b'].includes(p.t)) pseudoMoves(ctx.b, r, c).forEach(m => base.add(r + ',' + c + '>' + m.tr + ',' + m.tc)); });
        let best = null;
        cells.forEach(([r, c]) => {
            const B = ctx.b[r][c];
            if (!B || B.phase || B.t === 'k') return;
            const nb = cloneBoard(ctx.b);
            nb[r][c] = null;      // прозрачная фигура лучам не мешает
            let g = 0;
            ctx.mine.forEach(({ r: sr, c: sc, p: S }) => {
                if (!['q', 'r', 'b'].includes(S.t) || (sr === r && sc === c)) return;
                pseudoMoves(nb, sr, sc).forEach(m => {
                    const t = nb[m.tr][m.tc];
                    if (!t || t.c !== ctx.opp || t.t === 'k' || base.has(sr + ',' + sc + '>' + m.tr + ',' + m.tc)) return;
                    g = Math.max(g, botVal(t) - (isAttacked(ctx.b, m.tr, m.tc, ctx.opp) ? botVal(S) : 0));
                });
            });
            const v = g * 0.6;      // враг успеет ответить
            if (v >= 2.5 && (!best || v > best.v)) best = { v, cell: [r, c], kind: 'off' };
        });
        return best;
    },
    fukashi(ctx, cells) {      // Фукаши: спрятать дорогую фигуру под ударом (оборона) или, если всё спокойно и позиция равна, сделать невидимой ключевую агрессивную фигуру
        let best = null;
        ctx.real.forEach(t => {
            const [r, c] = t.to;
            if (botVal(t.tgt) < 3 || t.att.t === 'p' || t.tgt.invis || !botHas(cells, r, c)) return;      // пешка раскроет невидимку
            const v = t.loss * 0.8;
            if (!best || v > best.v) best = { v, cell: [r, c], kind: 'def' };
        });
        if (best || ctx.real.some(t => t.loss >= 2)) return best;      // серьёзная угроза: только оборона; мелкие неприятности не мешают
        let mat = 0;
        ctx.b.forEach(row => row.forEach(p => { if (p && p.t !== 'k') mat += (p.c === ctx.side ? 1 : -1) * botVal(p); }));
        if (Math.abs(mat) > 2 || (G.done[ctx.side] || 0) < 5 || ctx.mine.some(m => m.p.invis && m.p.t !== 'k')) return null;      // позиция неравная или уже есть невидимка
        const fwd = r => (ctx.side === 'w' ? N - 1 - r : r);
        ctx.mine.forEach(({ r, c, p }) => {
            if (p.t === 'k' || p.t === 'p' || botVal(p) < 3 || p.invis || !botHas(cells, r, c)) return;
            let agg = 0;
            attackSquares(ctx.b, r, c).forEach(([ar, ac]) => { const q = ctx.b[ar][ac]; if (q && q.c === ctx.opp) agg += q.t === 'k' ? 3 : botVal(q) * 0.6; else if (fwd(ar) >= 4) agg += 0.25; });
            agg += Math.max(0, fwd(r) - 3) * 0.4;      // чем дальше вперёд, тем агрессивнее
            if (agg >= 3.2 && (!best || agg > best.v)) best = { v: Math.min(agg, 3.2) + 0.1, cell: [r, c], kind: 'off' };
        });
        return best;
    },
    confusion(ctx, cells) {      // Замешательство: увести нападающую фигуру врага двумя ходами туда, где она уже никому не угрожает
        if (!ctx.real.length) return null;
        const baseLoss = Math.max(...ctx.real.map(t => t.loss));
        const seen = new Set();
        let best = null;
        ctx.real.forEach(t0 => {
            const [r, c] = t0.from, kk = r + ',' + c;
            if (seen.has(kk) || !botHas(cells, r, c) || ctx.b[r][c].t === 'k') return;
            seen.add(kk);
            confusionOptions(r, c).forEach(o => {      // варианты берём у самой игры: оба хода допустимы
                o.seconds.forEach(m2 => {
                    const b2 = cloneBoard(ctx.b);
                    const mover = b2[r][c]; b2[r][c] = null; b2[m2.tr][m2.tc] = mover;      // сначала снимаем: второй ход мог вернуть фигуру на то же место
                    let worst = 0;
                    for (let r2 = 0; r2 < N; r2++) for (let c2 = 0; c2 < N; c2++) {
                        const e = b2[r2][c2];
                        if (!e || e.c !== ctx.opp) continue;
                        pseudoMoves(b2, r2, c2).forEach(m => {
                            const q = b2[m.tr][m.tc];
                            if (!q || q.c !== ctx.side || q.t === 'k') return;
                            worst = Math.max(worst, botVal(q) - (isAttacked(b2, m.tr, m.tc, ctx.side) ? botVal(e) : 0));
                        });
                    }
                    const v = baseLoss - worst;
                    if (v >= 2 && (!best || v > best.v)) best = { v, cell: [r, c], seq: [[o.m1.tr, o.m1.tc], [m2.tr, m2.tc]], kind: 'def' };
                });
            });
        });
        return best;
    },
    turret(ctx, cells) {      // Инженер: турель мгновенной стрельбы перед собой, пока нет угроз
        if (ctx.mine.some(m => m.p.t === 'u') || ctx.real.length || (G.done[ctx.side] || 0) < 6 || !cells.length) return null;
        return { v: 2.7, kind: 'off', special: 'turret' };
    },
    conveyor(ctx, cells) {      // Конвейер: ускорить свою пешку, откинуть вражескую, вывести коня или слона на сильную клетку, испортить вражеский ход
        const side = ctx.side, opp = ctx.opp, b = ctx.b, fwd = side === 'w' ? -1 : 1;
        const adv = (r, col) => (col === 'w' ? N - 1 - r : r);
        let best = null;
        const take = (v, cell, dir) => { if (v >= 2.2 && (!best || v > best.v)) best = { v, cell, second: [cell[0] + dir[0], cell[1] + dir[1]], kind: 'off' }; };
        // 1) пешки: ускорение своей и отбрасывание вражеской на этой вертикали
        cells.forEach(([r, c]) => {
            if (b[r][c]) return;
            const nr = r + fwd;
            if (!inb(nr, c)) return;
            let v = 0;
            const mine = inb(r - fwd, c) ? b[r - fwd][c] : null;
            if (mine && mine.c === side && mine.t === 'p' && !b[nr][c]) v += 0.8 + 0.35 * adv(r - fwd, side);
            const en = b[nr][c];
            if (en && en.c === opp && en.t === 'p') v += 0.7 + 0.3 * adv(nr, opp);
            take(v, [r, c], [fwd, 0]);
        });
        // 2) конь, слон и другие: встать на конвейер и оказаться на клетке с вилкой, шахом или угрозой, куда обычным ходом не попасть
        ctx.mine.forEach(({ r, c, p }) => {
            if (!['n', 'b', 'r', 'q'].includes(p.t)) return;
            const base = b.map(row => row.slice()); base[r][c] = null;
            let baseBest = botThreatAt(base, r, c, p);
            botMovesOf(side).filter(m => m.fr === r && m.fc === c && !b[m.tr][m.tc]).forEach(m => { baseBest = Math.max(baseBest, botThreatAt(base, m.tr, m.tc, p)); });      // чего фигура добьётся и без конвейера
            botMovesOf(side).filter(m => m.fr === r && m.fc === c && !b[m.tr][m.tc] && botHas(cells, m.tr, m.tc)).forEach(m => {
                conveyorDirs(m.tr, m.tc, side).forEach(d => {
                    const fr = m.tr + d[0], fc = m.tc + d[1];
                    if (!inb(fr, fc) || b[fr][fc]) return;
                    const gain = botThreatAt(base, fr, fc, p) - baseBest;
                    take(gain * 0.8, [m.tr, m.tc], d);
                });
            });
        });
        // 3) испортить вероятный ход врага: на клетке его лучшего хода конвейер уносит фигуру туда, где она бесполезна или под ударом
        botEnemyTop(ctx, 4).forEach(({ m }) => {
            const E = b[m.fr][m.fc];
            if (!E || E.t === 'k' || !botHas(cells, m.tr, m.tc)) return;
            const base = b.map(row => row.slice()); base[m.fr][m.fc] = null;
            const atX = botThreatAt(base, m.tr, m.tc, E);
            conveyorDirs(m.tr, m.tc, side).forEach(d => {
                const lr = m.tr + d[0], lc = m.tc + d[1];
                if (!inb(lr, lc) || base[lr][lc]) return;
                const at = botThreatAt(base, lr, lc, E);      // с учётом того, что там её могут срубить (штраф внутри)
                take((atX - at) * 0.7, [m.tr, m.tc], d);      // враг увидит плитку и может не идти туда, поэтому не на все 100%
            });
        });
        return best;
    },
    portals(ctx, cells) {      // Порталы: одновременно перекрыть удар врага и открыть свой, считая настоящие ходы с порталами
        const side = ctx.side, b = ctx.b;
        const empty = cells.filter(([r, c]) => !b[r][c]);
        if (empty.length < 2) return null;
        const baseE = botCapGain(b, ctx.opp), baseM = botCapGain(b, side);
        const A = [];
        const addA = (r, c) => { if (botHas(empty, r, c) && !A.some(x => x[0] === r && x[1] === c)) A.push([r, c]); };
        ctx.real.forEach(t => {      // клетки на пути удара по нашей фигуре
            const dr = Math.sign(t.to[0] - t.from[0]), dc = Math.sign(t.to[1] - t.from[1]);
            let r = t.from[0] + dr, c = t.from[1] + dc;
            while ((r !== t.to[0] || c !== t.to[1]) && inb(r, c)) { addA(r, c); r += dr; c += dc; }
        });
        ctx.mine.forEach(({ r, c, p }) => {      // первые клетки на лучах наших дальнобойных фигур
            const dirs = p.t === 'q' ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] : p.t === 'r' ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : p.t === 'b' ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : [];
            dirs.forEach(([dr, dc]) => { for (let k = 1; k <= 4; k++) { const rr = r + dr * k, cc = c + dc * k; if (!inb(rr, cc) || b[rr][cc]) break; addA(rr, cc); } });
        });
        const B = empty.filter(([r, c]) => ctx.theirs.some(e => e.p.t !== 'k' && botVal(e.p) >= 3 && Math.max(Math.abs(e.r - r), Math.abs(e.c - c)) <= 2)).slice(0, 14);
        if (!A.length || !B.length) return null;
        const old = G.portals;
        let best = null;
        try {
            A.slice(0, 10).forEach(a => B.forEach(b2 => {
                if (a[0] === b2[0] && a[1] === b2[1]) return;
                G.portals = old;      // portalsWith добавляет пару к тому, что уже в G.portals, поэтому каждый раз начинаем с исходных
                G.portals = portalsWith(side, a, b2, -1);
                const e2 = botCapGain(b, ctx.opp), m2 = botCapGain(b, side);
                const v = (baseE - e2) + 0.9 * (m2 - baseM) - 0.3;      // порталы нужны и для атаки: свою угрозу враг успеет парировать лишь частично
                if (v >= 2.2 && (!best || v > best.v)) best = { v, cell: a, second: b2, kind: 'off' };
            }));
        } finally { G.portals = old; }
        return best;
    },
    generator(ctx, cells) {      // Короткое замыкание: добить уже стоящих на плитках или расставить плитки там, куда враг сам захочет пойти
        const g = G.gens || [];
        const occ = (sign, col) => g.filter(x => x.sign === sign && ctx.b[x.r][x.c] && !ctx.b[x.r][x.c].ghost && ctx.b[x.r][x.c].c === col);
        let best = null;
        // 1) вражеские фигуры уже на плитках одного знака: ставим противоположную там, куда шагнёт наша дешёвая фигура
        ['+', '-'].forEach(have => {
            const need = have === '+' ? '-' : '+';
            const en = occ(have, ctx.opp);
            if (!en.length || occ(need, ctx.opp).length || occ(need, ctx.side).length || occ(have, ctx.side).length) return;
            const gain = en.reduce((a, x) => a + botVal(ctx.b[x.r][x.c]), 0);
            botMovesOf(ctx.side).forEach(m => {
                const q = ctx.b[m.fr][m.fc];
                if (ctx.b[m.tr][m.tc] || q.t === 'k' || botVal(q) > 1 || !botHas(cells, m.tr, m.tc)) return;
                const v = (gain - botVal(q)) * 0.65;
                if (v >= 2.4 && (!best || v > best.v)) best = { v, X: [m.tr, m.tc], need, mode: 'combo' };
            });
        });
        if (best) {
            let Y = null, ys = -1;
            cells.forEach(([r, c]) => { if (ctx.b[r][c] || (r === best.X[0] && c === best.X[1])) return; const sc = botStepScore(ctx, r, c).v + Math.random() * 0.2; if (sc > ys) { ys = sc; Y = [r, c]; } });
            if (!Y) return null;
            return { v: best.v, cell: best.need === '+' ? best.X : Y, second: best.need === '+' ? Y : best.X, kind: 'off' };      // первая клетка — плюс, вторая — минус
        }
        // 2) расстановка заранее: плитки на клетках двух лучших ходов врага разными фигурами, чтобы ему пришлось встать на обе
        const top = botEnemyTop(ctx, 8).filter(x => x.s >= 0.8 && botHas(cells, x.m.tr, x.m.tc) && ctx.b[x.m.fr][x.m.fc].t !== 'k');      // только по-настоящему хорошие ходы врага
        for (let i = 0; i < top.length; i++) for (let k = i + 1; k < top.length; k++) {
            const A = top[i].m, B2 = top[k].m;
            if ((A.tr === B2.tr && A.tc === B2.tc) || (A.fr === B2.fr && A.fc === B2.fc)) continue;
            const v = 0.35 * (botVal(ctx.b[A.fr][A.fc]) + botVal(ctx.b[B2.fr][B2.fc]));
            if (v >= 2.4 && (!best || v > best.v)) best = { v, A, B2 };
        }
        return best ? { v: best.v, cell: [best.A.tr, best.A.tc], second: [best.B2.tr, best.B2.tc], kind: 'off' } : null;      // плюс на лучший ход, минус на второй
    },
    relocate(ctx, cells) {      // Перенос плитки: спасти позицию или перенести плитку туда, где она сработает на нас
        const base = botTileScore(ctx);
        let best = null;
        cells.forEach(([r, c]) => {
            const tiles = cellProps(r, c).tiles;
            if (!tiles.length || tiles.some(t => !G.gens.includes(t) && !G.portals.includes(t))) return;      // переносим только порталы и плитки замыкания
            relocateDests(r, c, ctx.side).slice(0, 24).forEach(([dr, dc]) => {
                let undo = null;
                try { undo = moveProps([r, c], [dr, dc]); const v = botTileScore(ctx) - base - 0.3; if (v >= 2.2 && (!best || v > best.v)) best = { v, cell: [r, c], second: [dr, dc], kind: 'def' }; }
                finally { if (undo) undo(); }
            });
        });
        return best;
    },
    ritual(ctx, cells) {      // Ритуал (бесплатно, ставим часто): призрачная плитка там, куда враг вероятно встанет, особенно чтобы закрыться от нашей угрозы
        if ((G.rituals || []).filter(x => x.owner === ctx.side).length >= 3) return null;
        const b = ctx.b;
        const byCell = new Map();
        ctx.oppMoves.forEach(({ m, e }) => { if (!b[m.tr][m.tc]) { const kk = m.tr + ',' + m.tc; if (!byCell.has(kk)) byCell.set(kk, []); byCell.get(kk).push({ m, e }); } });
        let best = null;
        byCell.forEach((list, kk) => {
            const [r, c] = kk.split(',').map(Number);
            if (!botHas(cells, r, c)) return;
            let delta = 0;
            list.slice(0, 4).forEach(({ m, e }) => {
                const nb = cloneBoard(b); nb[m.fr][m.fc] = null; nb[r][c] = e.p;
                const without = botCapGain(nb, ctx.side);
                G.rituals.push({ r, c, owner: ctx.side });
                let withT = without;
                try { withT = botCapGain(nb, ctx.side); } finally { G.rituals.pop(); }
                delta += Math.max(0, withT - without) * botVal(e.p) / 5;      // чем дороже фигура врага, тем вероятнее он туда не пойдёт, но тем больнее ошибка
            });
            const v = 1.45 + Math.min(2, delta) * 0.4 + Math.min(list.length, 3) * 0.1 + Math.random() * 0.1;
            if (!best || v > best.v) best = { v, cell: [r, c], kind: 'free' };
        });
        return best;
    },
    scream(ctx, cells) {      // Скример: ослабить ключевую фигуру врага (защитника или фигуру в идеальной позиции), дальше нужна ещё способность
        const b = ctx.b;
        const baseE = botCapGain(b, ctx.opp), baseM = botCapGain(b, ctx.side);
        let best = null;
        cells.forEach(([r, c]) => {
            const E = b[r][c];
            if (!E || E.t === 'k' || E.scared || E.ghost) return;
            const nb = cloneBoard(b); nb[r][c] = { ...E, scared: true };
            const e2 = botCapGain(nb, ctx.opp), m2 = botCapGain(nb, ctx.side);
            const mob0 = pseudoMoves(b, r, c).length, mob1 = pseudoMoves(nb, r, c).length;
            let v = (baseE - e2) + 0.7 * (m2 - baseM);      // ослабленный защитник пропускает нашу рубку, ослабленный нападающий меньше угрожает
            if (botVal(E) >= 3) v += Math.max(0, mob0 - mob1) * 0.12;      // фигура теряет простор
            v -= 0.4;
            if (v >= 2.2 && (!best || v > best.v)) best = { v, cell: [r, c], kind: 'off' };
        });
        return best;
    },
    tomato(ctx) { return botTomatoList(ctx.opp).length ? { v: 1.7, kind: 'free', special: 'tomato' } : null; },
    zawarudo() { return { v: 0, kind: 'free', special: 'zw' }; }
};
function botOmen(ctx, cells, need) {
    if (G.omens && G.omens.filter(o => o.owner === ctx.side).length >= 4) return null;
    let best = null;
    cells.forEach(([r, c]) => {
        if (G.omens && G.omens.some(o => o.owner === ctx.side && Math.abs(o.r - r) <= 1 && Math.abs(o.c - c) <= 1)) return;      // ловушки на разных местах
        const sc = botStepScore(ctx, r, c);
        const v = sc.mx >= need ? 1.6 + sc.n * 0.1 + Math.random() * 0.3 : 0;
        if (v && (!best || v > best.v)) best = { v, cell: [r, c], kind: 'free' };
    });
    return best;
}

// ---------- выполнение способностей ----------
function botRunCell(k, cell) {
    const side = BOT.side, turnBefore = G.turn, cdBefore = G.cd[side][k];
    BOT.tried.add(k);
    applyInput({ t: 'ab', k });
    if (!G.mode || !G.mode.cells || !botHas(G.mode.cells, cell[0], cell[1])) { if (G.mode) cancelAbilityMode(); return false; }
    applyInput({ t: 'cell', r: cell[0], c: cell[1] });
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.turn !== turnBefore || G.cd[side][k] !== cdBefore;
}
// ---------- Челюсти Шута и Фен-Янь Самурая: бот ловит фигуры ----------
// Что сторона side может срубить на доске nb: «ряд,столбец» цели -> лучшая рубка и её чистый выигрыш (с учётом защиты цели)
function botCapMap(nb, side) {
    const opp = other(side), map = {}, def = {};
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = nb[r][c];
        if (!p || p.c !== side || p.ghost) continue;
        pseudoMoves(nb, r, c).forEach(m => {
            const t = nb[m.tr][m.tc];
            if (!t || t.c !== opp || t.t === 'k' || t.ghost) return;
            const k = m.tr + ',' + m.tc;
            if (def[k] === undefined) def[k] = isAttacked(nb, m.tr, m.tc, opp);
            const g = botVal(t) - (def[k] ? botVal(p) : 0);
            if (!map[k] || g > map[k].g) map[k] = { g, fr: r, fc: c, tr: m.tr, tc: m.tc };
        });
    }
    return map;
}
const botMapMax = map => Object.values(map).reduce((a, x) => Math.max(a, x.g), 0);
// Может ли вражеская фигура на (er,ec) уйти от удара стороны side: на клетку, которую мы не бьём (острая клетка тоже смертельна) или срубив что-то
function botCanFlee(nb, er, ec, side) {
    const e = nb[er][ec];
    for (const m of legalMovesAt(nb, er, ec)) {
        const t = nb[m.tr][m.tc];
        if (t) { if (!isAttacked(nb, m.tr, m.tc, side) || botVal(t) >= botVal(e)) return true; continue; }
        if (G.sharp.length && sharpAt(m.tr, m.tc)) continue;      // острая клетка: фигура погибнет
        if (!isAttacked(nb, m.tr, m.tc, side)) return true;
    }
    return false;
}
// Сколько мы выигрываем на доске nb, если вражеские фигуры под ударом уйти не могут (или их две и спасти можно только одну)
function botTrapValue(nb, side, before, afterMap) {
    const after = afterMap || botCapMap(nb, side), trapped = [], loose = [];
    Object.keys(after).forEach(k => {
        const e = after[k];
        if (e.g < 1.2) return;
        if (before && before[k] && before[k].g >= e.g - 0.5) return;      // эту угрозу мы и так имели
        (botCanFlee(nb, e.tr, e.tc, side) ? loose : trapped).push(e.g);
    });
    const sum = a => a.reduce((x, y) => x + y, 0);
    let v = sum(trapped) * 0.9;
    if (loose.length >= 2 || (loose.length && trapped.length)) v += (sum(loose) - Math.max(...loose)) * 0.8;      // враг успеет спасти только одну
    else if (loose.length) v += loose[0] * 0.15;
    return v;
}
// Заводные челюсти: поймать фигуру (угроза, от которой некуда уйти, или вилка), а если нам грозит потеря, то экстренно закрыть или прикрыть
BOT_EVAL.jaws = function (ctx, cells) {
    const side = ctx.side, opp = ctx.opp;
    if (!cells.length || !ctx.theirs.length) return null;
    const t0 = performance.now();
    const before = botCapMap(ctx.b, side), risk0 = botMapMax(botCapMap(ctx.b, opp));
    let best = null;
    for (const [r, c] of cells) {
        if (performance.now() - t0 > 1500) break;
        if (ctx.b[r][c]) continue;
        const nb = cloneBoard(ctx.b);
        nb[r][c] = { ...mk('j', side), moved: true, life: CONFIG.jawsTurns + 1 };
        const risk1 = botMapMax(botCapMap(nb, opp));
        const defV = risk0 - risk1;      // на сколько челюсти уменьшили нашу ближайшую потерю (закрыли линию удара или прикрыли фигуру)
        let offV = 0;
        if (!isAttacked(nb, r, c, opp)) offV = botTrapValue(nb, side, before) - Math.max(0, risk1 - risk0) * 0.9;      // сами челюсти враг срубить не может
        let cand = null;
        if (risk0 >= 2 && defV >= 1.5 && defV - 0.1 >= offV) cand = { v: defV - 0.1, cell: [r, c], kind: 'def' };
        else if (offV > 0) cand = { v: offV, cell: [r, c], kind: 'off' };
        if (cand && (!best || cand.v > best.v)) best = cand;
    }
    return best;
};
// Вертикаль col для Сёмен-ути: что враг потеряет (он уводит одну самую ценную фигуру, которая может покинуть вертикаль) минус наши потери
function botShomenColScore(b, side, col) {
    let en = 0, me = 0, maxF = 0;
    for (let r = 0; r < N; r++) {
        const p = b[r][col];
        if (!p || p.t === 'k' || p.ghost) continue;
        if (p.c === side) { me += botVal(p); continue; }
        en += botVal(p);
        const out = legalMovesAt(b, r, col).some(m => m.tc !== col && (b[m.tr][m.tc] || !(G.sharp.length && sharpAt(m.tr, m.tc))));
        if (out) maxF = Math.max(maxF, botVal(p));
    }
    const s = en - maxF - me;
    return en && s >= 3 ? s : -1e9;
}
// Фен-Янь: острые клетки одного цвета на наш ход и ход врага. Ловим фигуру: ходом создаём угрозу, а уйти можно только на острые клетки
// (конь бьёт, а слон, которому некуда уйти по своему цвету, стоит), либо ставим Сёмен-ути и перекрываем фигурам на вертикали пути отхода.
// Считаем лучший ход или Сёмен с острыми клетками и без них; применяем, если выигрыш не меньше 1,4. Задуманное запоминаем в BOT.plan
BOT_EVAL.fenyan = function (ctx, cells) {
    const side = ctx.side, opp = ctx.opp;
    if (!cells.length) return null;
    const t0 = performance.now();
    const skip = [];
    G.board.forEach((row, r) => row.forEach((p, c) => { if (p) skip.push(r + ',' + c); }));
    const options = botAllMoves().filter(m => !m.decoy).map(m => ({ m }));
    if (HEROES[G.hero[side]].abilities.includes('shomen') && abilityAvailable(side, 'shomen') && !BOT.tried.has('shomen')) {
        for (let c = 0; c < N; c++) options.push({ col: c });
    }
    if (!options.length) return null;
    const score = o => {
        if (o.col !== undefined) return botShomenColScore(ctx.b, side, o.col);
        const nb = cloneBoard(ctx.b);
        const res = applyMove(nb, o.m, 'q');
        if (res.dead.some(d => d.c === side)) return -1e9;      // ход на острую клетку убил бы нашу же фигуру
        let s = 0;
        res.dead.forEach(d => { if (d.c === opp) s += botVal(d); });
        s += botTrapValue(nb, side, null);
        return s - 0.9 * botMapMax(botCapMap(nb, opp));
    };
    const run = () => {
        let b = null;
        for (const o of options) {
            if (performance.now() - t0 > 2500) return null;      // не успели: честного сравнения нет
            const sc = score(o);
            if (!b || sc > b.s) b = { s: sc, o };
        }
        return b;
    };
    const base = run();
    if (!base) return null;
    let best = null;
    for (const parity of [0, 1]) {
        G.sharp.push({ parity, owner: side, left: 2, skip });
        let r1 = null;
        try { r1 = run(); } finally { G.sharp.pop(); }
        if (!r1) return null;
        if (r1.s > -1e8 && (!best || r1.s > best.s)) best = { s: r1.s, o: r1.o, parity };
    }
    if (!best) return null;
    const v = best.s - Math.max(base.s, 0);
    if (v < 1.4) return null;
    const cell = cells.find(([r, c]) => (r + c) % 2 === best.parity);
    if (!cell) return null;
    const key = (G.turnNo || 0) + ':' + G.turn + ':' + (G.done ? G.done.w + G.done.b : 0);
    const plan = best.o.col !== undefined ? { key, ab: 'shomen', col: best.o.col } : { key, m: best.o.m };
    return { v, cell, kind: 'free', plan };
};
// Франкенштейн: наша фигура A рубит свою фигуру V и получает её ходы (V гибнет). Бот применяет редко:
// 1) спасение: A под ударом, а срубив свою фигуру она уходит на безопасную клетку (и A дороже жертвы);
// 2) выгодное перемещение: A получает НОВЫЕ ходы, от нового положения есть польза (угроза, вилка), и враг не убьёт её на новом месте
// Слияние без новых ходов (конь+конь, ферзь+слон) бот делает только как спасение более сильной фигуры
BOT_EVAL.frankenstein = function (ctx, cells) {
    const side = ctx.side, opp = ctx.opp;
    if (!cells.length) return null;
    const t0 = performance.now();
    const before = botCapMap(ctx.b, side), mapOpp0 = botCapMap(ctx.b, opp), risk0 = botMapMax(mapOpp0);
    const act = (map, r, c) => Object.values(map).reduce((a, e) => (e.fr === r && e.fc === c && e.g >= 0.7 ? Math.max(a, e.g) : a), 0);      // лучшая угроза от фигуры на (r,c)
    let best = null;
    for (const [r, c] of cells) {
        const A = ctx.b[r][c];
        if (!A || A.c !== side) continue;
        for (const [tr, tc] of frankTargets(r, c)) {
            if (performance.now() - t0 > 1800) return best;
            const V = ctx.b[tr][tc];
            if (!V || V.c !== side) continue;
            const nb = cloneBoard(ctx.b);
            eatApply(nb, r, c, tr, tc);
            const F = nb[tr][tc];
            const newTypes = moveTypes(F).filter(t => !moveTypes(A).includes(t)).length;
            const mat = botVal(F) - botVal(A) - botVal(V);      // итог самого слияния: потеряли V, получили новые ходы
            const mapOpp1 = botCapMap(nb, opp), risk1 = botMapMax(mapOpp1);
            const lossA = (mapOpp0[r + ',' + c] || { g: 0 }).g, lossF = (mapOpp1[tr + ',' + tc] || { g: 0 }).g;
            let cand = null;
            if (lossA >= 1.5 && botVal(A) > botVal(V) && lossA - lossF >= 1.5) {      // спасение более сильной фигуры
                cand = { v: lossA - lossF + mat, cell: [r, c], second: [tr, tc], kind: 'def' };
            } else if (newTypes >= 1) {      // выгодное слияние: новые ходы + польза от нового места - риск
                const gain = botTrapValue(nb, side, before) + Math.max(0, act(botCapMap(nb, side), tr, tc) - act(before, r, c)) * 0.25;
                const v = gain + mat - Math.max(0, risk1 - risk0) * 0.9 - 0.5;      // -0,5: слияние редкое, нужен явный выигрыш
                if (v > 0) cand = { v, cell: [r, c], second: [tr, tc], kind: 'off' };
            }
            if (cand && (!best || cand.v > best.v)) best = cand;
        }
    }
    return best;
};
// ---------- Потайные люки Фокусника ----------
// Фигура, вставшая на плитку, проваливается и вылезает из другой свободной плитки (выбирает тот, кто ходит). Люки общие: ими пользуется и враг.
// Лучший выход для фигуры на (tr,tc) доски b (стоящей там после хода): оцениваем доску после падения ответом врага. cellsOpt: допустимые выходы
function botHatchExitBest(b, tr, tc, side, cellsOpt) {
    const hx = hatchSafeExits(b, tr, tc, side);
    if (!hx) return null;
    let list = hx.safe.length ? hx.safe : hx.exits;
    if (cellsOpt) list = list.filter(h => botHas(cellsOpt, h.r, h.c));
    let best = null;
    for (const h of list) {
        const o = b[h.r][h.c];
        if (o && !o.ghost) continue;      // занято невидимкой: ход отменился бы
        const b2 = cloneBoard(b);
        b2[h.r][h.c] = b2[tr][tc]; b2[tr][tc] = null;
        const sc = -botNega(b2, other(side), 1, -1e9, 1e9, performance.now() + 300);
        if (!best || sc > best.sc) best = { sc, h, b2 };
    }
    return best;
}
// Поставить люк(и) там, где это выгодно нам: неожиданно перебросить фигуру на опасное для врага место (вилка, шах с угрозой, фигура в ловушке)
// и при этом не дать то же самое врагу (он ходит первым и пользуется люками тоже). Считаем лучший заброс фигуры для обеих сторон по всем люкам
BOT_EVAL.hatch = function (ctx, cells) {
    const side = ctx.side, opp = ctx.opp, b = ctx.b;
    if (!cells.length) return null;
    const t0 = performance.now(), over = () => performance.now() - t0 > 2400;
    const need2 = !(G.hatchUsed && G.hatchUsed[side]);
    const old = (G.hatches || []).map(h => [h.r, h.c]);
    const mapUs0 = botCapMap(b, side), mapThem0 = botCapMap(b, opp);
    const riskUs0 = botMapMax(mapThem0), riskThem0 = botMapMax(mapUs0);
    // куда можно сходить на пустую клетку (не пешкой и не королём): по клетке список фигур
    const entries = { [side]: {}, [opp]: {} };
    const addEntries = (sd, moves) => moves.forEach(m => {
        const p = b[m.fr][m.fc];
        if (!p || p.t === 'p' || p.t === 'k' || kSafe(p) || b[m.tr][m.tc]) return;
        (entries[sd][m.tr + ',' + m.tc] = entries[sd][m.tr + ',' + m.tc] || []).push([m.fr, m.fc]);
    });
    addEntries(side, botMovesOf(side));
    addEntries(opp, ctx.oppMoves.map(x => x.m));
    // ценность заброса фигуры sd с (fr,fc) на пустую клетку x
    const cache = {};
    const val = (sd, fr, fc, x) => {
        const key = sd + fr + ',' + fc + '>' + x[0] + ',' + x[1];
        if (key in cache) return cache[key];
        const o = other(sd), nb = cloneBoard(b);
        nb[x[0]][x[1]] = nb[fr][fc]; nb[fr][fc] = null;
        let v = -1e9;
        if (safeAfter(nb, sd)) {
            const aft = botCapMap(nb, sd), bef = sd === side ? mapUs0 : mapThem0;
            v = botTrapValue(nb, sd, bef, aft);
            if (!safeAfter(nb, o)) {      // шах и при этом новая угроза: шах надо отбивать, а потом мы рубим
                let nm = 0;
                Object.keys(aft).forEach(k => { if (!bef[k] || bef[k].g < aft[k].g - 0.5) nm = Math.max(nm, aft[k].g); });
                v += nm * 0.8;
            }
            v -= Math.max(0, botMapMax(botCapMap(nb, o)) - (sd === side ? riskUs0 : riskThem0)) * 0.9;
            if (sd === opp) {      // враг уводит из-под нашего удара фигуру, которой иначе некуда деться
                const L = (mapUs0[fr + ',' + fc] || { g: 0 }).g;
                if (L >= 1.5 && !botCanFlee(b, fr, fc, side) && ((botCapMap(nb, side)[x[0] + ',' + x[1]] || { g: 0 }).g < 0.5)) v += L;
            }
        }
        return (cache[key] = v);
    };
    // лучший заброс стороны sd при наборе люков H
    const tele = (sd, H) => {
        let best = 0;
        for (const h of H) {
            const ents = entries[sd][h[0] + ',' + h[1]];
            if (!ents) continue;
            for (const x of H) {
                if (x === h || (x[0] === h[0] && x[1] === h[1]) || b[x[0]][x[1]]) continue;
                for (const [fr, fc] of ents) best = Math.max(best, val(sd, fr, fc, x));
            }
        }
        return best;
    };
    const judge = news => {
        const H = old.concat(news);
        if (H.length < 2) return null;
        const ours = tele(side, H) * 0.7 - 0.3;      // враг ходит раньше и может помешать, поэтому скидка
        if (ours < 1.5) return null;
        return ours - tele(opp, H);
    };
    let best = null;
    if (need2) {
        // первый люк (вход) обязательно там, куда мы можем сходить; второй (выход) среди клеток поближе к фигурам врага
        const near = c => ctx.theirs.reduce((m, e) => (e.p.t === 'p' ? m : Math.min(m, Math.abs(e.r - c[0]) + Math.abs(e.c - c[1]))), 99);
        const exitsC = cells.slice().sort((p, q) => near(p) - near(q)).slice(0, 24);
        for (const A of cells) {
            if (!entries[side][A[0] + ',' + A[1]] && !old.length) continue;
            for (const B of exitsC) {
                if (over()) break;
                if (A[0] === B[0] && A[1] === B[1]) continue;
                const v = judge([A, B]);
                if (v !== null && (!best || v > best.v)) best = { v, cell: A, second: B, kind: 'off' };
            }
        }
    } else {
        for (const Y of cells) {
            if (over()) break;
            const v = judge([Y]);
            if (v !== null && (!best || v > best.v)) best = { v, cell: Y, kind: 'off' };
        }
    }
    return best;
};
// ---------- Иллюзия Экстрасенса ----------
// Оригинал сходит на A (тихо, без шаха и рубки: иначе двойник тут же рассеется), двойник встаёт на B. Двойник никого не рубит, но враг не знает, кто из двоих настоящий.
// Ставим так, чтобы оба выглядели полезно (нападали на фигуры врага или прикрывали наши, которым грозят), настоящий стоял в безопасности,
// а двойник мог стоять и под боем (его потеря ничего не стоит, а враг, срубивший его на защищённой клетке, подставится). Сравниваем с лучшим обычным ходом.
BOT_EVAL.illusion = function (ctx, cells) {
    const side = ctx.side, opp = ctx.opp, b = ctx.b;
    if (!cells.length) return null;
    if (b.some(row => row.some(p => p && p.ghost && p.c === side))) return null;      // одной иллюзии хватает
    const t0 = performance.now(), over = () => performance.now() - t0 > 2200;
    const best0 = BOT.curBestS === undefined ? 0 : BOT.curBestS;
    const lv = BOT_LEVELS[BOT.level] || BOT_LEVELS[1], low = { depth: Math.min(2, lv.depth), noise: 0 };
    // фигура того же типа на (r,c): чем она «полезна» (нападает на фигуры врага, прикрывает наши под ударом)
    const useful = (bd, r, c) => {
        let att = 0, def = 0;
        attackSquares(bd, r, c).forEach(([x, y]) => {
            const t = bd[x][y];
            if (!t || t.t === 'k' || t.ghost) return;
            if (t.c === opp) att = Math.max(att, botVal(t));
            else if (t.c === side && isAttacked(bd, x, y, opp)) def = Math.max(def, botVal(t) * 0.8);
        });
        return att + def;
    };
    const first = [];
    for (const [r, c] of cells) {
        const p = b[r][c];
        if (!p || p.t === 'p' || p.ghost || p.pair) continue;
        illusionOptions(r, c).forEach(o => {
            if (b[o.A.tr][o.A.tc]) return;      // рубка оригиналом рассеяла бы двойника
            const nb = cloneBoard(b);
            applyMove(nb, o.A, 'q');
            if (!nb[o.A.tr][o.A.tc] || !safeAfter(nb, opp)) return;      // шах тоже рассеивает
            first.push({ r, c, p, o, nb, base: botScoreMove(o.A, low, side) });
        });
        if (over()) break;
    }
    first.sort((x, y) => y.base - x.base);
    let best = null;
    for (const f of first.slice(0, 6)) {
        if (f.base < best0 - 1.5) break;      // сам ход оригинала слишком слабый
        const uA = useful(f.nb, f.o.A.tr, f.o.A.tc);
        for (const B of f.o.Bs) {
            if (over()) break;
            if (!ghostViable(f.nb, B.tr, B.tc, f.p, f.o.A.tr, f.o.A.tc)) continue;
            const tmp = cloneBoard(f.nb);
            tmp[B.tr][B.tc] = { ...mk(f.p.t, side), x: [...(f.p.x || [])] };
            const uB = useful(tmp, B.tr, B.tc);
            const lo = Math.min(uA, uB);
            let bluff = lo >= 1 ? lo * 0.3 - Math.abs(uA - uB) * 0.1 : lo * 0.1;      // оба должны выглядеть полезно и примерно одинаково
            if (isAttacked(f.nb, B.tr, B.tc, opp) && isAttacked(f.nb, B.tr, B.tc, side)) bluff += 0.4;      // двойник под боем на защищённой клетке: срубивший его подставится
            const total = f.base + bluff;
            if (!best || total > best.total) best = { total, r: f.r, c: f.c, A: f.o.A, B };
        }
    }
    if (!best) return null;
    return { v: best.total - best0, cell: [best.r, best.c], seq: [[best.A.tr, best.A.tc], [best.B.tr, best.B.tc]], kind: 'cmp' };
};
// ---------- Перепрограммирование робота Инженера ----------
const BOT_DIRS8 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
const BOT_ORTH4 = [[-1, 0], [0, -1], [0, 1], [1, 0]], BOT_DIAG4 = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const BOT_KNIGHT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
// У стороны col нет ни одного хода (мат, если ещё и шах)
function botNoMoves(b, col) {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const p = b[r][c];
        if (p && p.c === col && !p.ghost && legalMovesAt(b, r, c).length) return false;
    }
    return true;
}
// Перестроить робота, если от этого явная польза: вилка, шах (или мат) новыми ходами, новая угроза, либо робот сейчас бесполезен (забился в угол, почти не может ходить)
// и после перестройки получит много ходов. Перебираем готовые схемы и по одному изменению от лучшей; считаем по настоящим ходам робота. Тратит ход, поэтому сравниваем с лучшим обычным
BOT_EVAL.reprogram = function (ctx, cells) {
    const side = ctx.side, opp = ctx.opp, b = ctx.b;
    const robots = cells.filter(([r, c]) => b[r][c] && b[r][c].t === 'x' && b[r][c].rob && !b[r][c].frozen && !b[r][c].snared);
    if (!robots.length) return null;
    const t0 = performance.now(), over = () => performance.now() - t0 > 2300;
    const ui = d => engAbs(side, d), cp = arr => arr.map(d => [d[0], d[1]]);
    const before = botCapMap(b, side), best0 = BOT.curBestS === undefined ? 0 : BOT.curBestS;
    let best = null;
    for (const [r, c] of robots) {
        const R = b[r][c], rb = R.rob;
        const cur = rb.kind === 'wing'
            ? { kind: 'wing', ja: cp(rb.ja.map(ui)), jw: cp(rb.jw.map(ui)), walk: [], atk: [], wr: 1 }
            : { kind: 'boot', walk: cp(rb.walk.map(ui)), atk: cp(rb.atk.map(ui)), wr: rb.wr, ja: [], jw: [] };
        const old = { walk: cp(cur.walk), atk: cp(cur.atk), wr: cur.wr, ja: cp(cur.ja), jw: cp(cur.jw) };
        const score = sp => {
            const nb = cloneBoard(b);
            nb[r][c] = { ...R, rob: engBuild(sp, side) };
            const moves = pseudoMoves(nb, r, c).length;
            const aft = botCapMap(nb, side);
            let v = (moves === 0 ? -0.8 : 0.15 * Math.min(10, moves)) + botTrapValue(nb, side, before, aft);      // робот без ходов бесполезен
            v -= 0.04 * engReproRobState({ ...sp, old }).added;      // небольшой штраф за рост перезарядки
            if (!safeAfter(nb, opp)) {      // шах роботом: мат или шах с новой угрозой
                if (botNoMoves(nb, opp)) v += 30;
                else { let nm = 0; Object.keys(aft).forEach(k => { if (!before[k] || before[k].g < aft[k].g - 0.5) nm = Math.max(nm, aft[k].g); }); v += 0.8 * nm; }
            }
            return v;
        };
        const norm = sp => ({ ...sp, walk: cp(sp.walk), atk: cp(sp.atk), ja: cp(sp.ja), jw: cp(sp.jw) });
        const base = score(cur);
        const cands = [];
        if (cur.kind === 'wing') {
            cands.push({ ...cur, ja: cp(BOT_KNIGHT), jw: [] });
        } else {
            cands.push({ ...cur, walk: cp(BOT_DIRS8), atk: cp(BOT_DIRS8), wr: 1 });
            [3, 5].forEach(w => { cands.push({ ...cur, walk: cp(BOT_ORTH4), atk: cp(BOT_ORTH4), wr: w }); cands.push({ ...cur, walk: cp(BOT_DIAG4), atk: cp(BOT_DIAG4), wr: w }); });
            [2, 3].forEach(w => cands.push({ ...cur, walk: cp(BOT_DIRS8), atk: cp(BOT_DIRS8), wr: w }));
        }
        // по одному изменению от текущей и от лучшей схемы
        const neighbors = sp => {
            const out = [];
            if (sp.kind === 'wing') {
                for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
                    if (!i && !j) continue;
                    const ja = cp(sp.ja), k = ja.findIndex(x => x[0] === i && x[1] === j);
                    if (k >= 0) ja.splice(k, 1); else if (ja.length + sp.jw.length < ENG_MAX_JUMP) ja.push([i, j]); else continue;
                    if (ja.length) out.push({ ...sp, ja, jw: sp.jw.filter(x => !(x[0] === i && x[1] === j)) });
                }
            } else {
                BOT_DIRS8.forEach(d => {
                    [['walk', 'atk'], ['atk', 'walk']].forEach(([f]) => {
                        const arr = cp(sp[f]), k = arr.findIndex(x => x[0] === d[0] && x[1] === d[1]);
                        if (k >= 0) arr.splice(k, 1); else arr.push([d[0], d[1]]);
                        const n2 = { ...sp, [f]: arr };
                        if (n2.walk.length + n2.atk.length >= 1) out.push(n2);
                    });
                });
                if (sp.wr > 1) out.push({ ...sp, wr: sp.wr - 1 });
                if (sp.wr < N - 1) out.push({ ...sp, wr: sp.wr + 1 });
            }
            return out;
        };
        const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
        const evalList = list => {
            let bs = null;
            for (const sp of list) {
                if (over()) break;
                const sc = score(sp);
                if (!bs || sc > bs.sc) bs = { sp, sc };
            }
            return bs;
        };
        let top = evalList(cands.concat(neighbors(cur)));
        for (let step = 0; step < 4 && top && !over(); step++) {      // дожимаем лучшую схему ещё несколькими шагами (в том числе убираем лишние направления)
            const nx = evalList(neighbors(top.sp));
            if (nx && nx.sc > top.sc + 0.02) top = nx; else break;
        }
        if (!top || same(norm(top.sp), norm(cur))) continue;
        const stt = engReproRobState({ ...top.sp, old });
        if (!stt.changed) continue;
        const gain = top.sc - base;      // штраф за перезарядку уже внутри оценки
        if (!best || gain > best.gain) best = { gain, plan: { cell: [r, c], kind: cur.kind, walk: top.sp.walk, atk: top.sp.atk, wr: top.sp.wr, ja: top.sp.ja } };
    }
    if (!best) return null;
    return { v: best.gain - best0, kind: 'cmp', special: 'repro', plan: best.plan };
};
// Выполнить перепрограммирование на планшете: переключаем направления до нужных, потом дальность
function botDoRepro(pl) {
    const side = BOT.side, turnBefore = G.turn, cdBefore = G.cd[side].reprogram;
    BOT.tried.add('reprogram');
    applyInput({ t: 'ab', k: 'reprogram' });
    if (!G.mode || G.mode.type !== 'reprogram' || !botHas(G.mode.cells || [], pl.cell[0], pl.cell[1])) { if (G.mode) cancelAbilityMode(); return false; }
    applyInput({ t: 'cell', r: pl.cell[0], c: pl.cell[1] });
    if (!G.mode || !G.mode.rb || G.mode.kind !== pl.kind) { if (G.mode) cancelAbilityMode(); return false; }
    const eng = (a, v) => applyInput({ t: 'eng', a, v });
    const key = d => d[0] + ',' + d[1];
    const sync = (cur, want, act) => {      // переключаем те направления, где текущее не совпало с нужным
        const c0 = cur.map(key), w0 = want.map(key);
        BOT_DIRS8.concat(BOT_KNIGHT, [[-2, 0], [2, 0], [0, -2], [0, 2], [-2, -2], [-2, 2], [2, -2], [2, 2]]).forEach(d => { if (c0.includes(key(d)) !== w0.includes(key(d))) eng(act, d); });
    };
    if (pl.kind === 'boot') {
        sync(G.mode.walk, pl.walk, 'dir'); eng('next');
        sync(G.mode.atk, pl.atk, 'dir'); eng('next');
        eng('pick', 'boot'); eng('next');
        for (let i = 0; i < 10 && G.mode && G.mode.stage === 'range' && G.mode.wr !== pl.wr; i++) eng('range', G.mode.wr < pl.wr ? 1 : -1);
        eng('next');
    } else {
        sync(G.mode.ja, pl.ja, 'jump'); eng('next');
        eng('pick', 'x'); eng('next');
    }
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.turn !== turnBefore || G.cd[side].reprogram !== cdBefore;
}
const BOT_DANGER = { fireball: 3, freeze: 3, hypnosis: 3, arrow: 3, shomen: 3, prediction: 3, apocalypse: 3, zawarudo: 3, hocus: 3, confusion: 3, resurrect: 3, raise: 3, fenyan: 3, bumpuku: 3, misclick: 3, shield: 2.5, trap: 2.5, lure: 2.5, assistant: 2.5, scream: 2.5, soulmates: 2.5, illusion: 2.5, lie: 2.5, turret: 2.5, charger: 2.5, jaws: 2.5, blunder: 2.5 };
// опасные способности врага, которые сейчас готовы: только их стоит отключать помидором
const botTomatoList = opp => HEROES[G.hero[opp]].abilities.filter(k => !(G.cd[opp][k] > 0) && !(G.disabled[opp][k] > 0) && (BOT_DANGER[k] || 1) >= 3 && abilityAvailable(opp, k)).sort((a, b2) => (BOT_DANGER[b2] || 1) - (BOT_DANGER[a] || 1));
function botTomato() {      // бросить помидор в самую опасную готовую способность врага
    const side = BOT.side, opp = other(side);
    const list = botTomatoList(opp);
    if (!list.length) return false;
    const cdBefore = G.cd[side].tomato;
    BOT.tried.add('tomato');
    applyInput({ t: 'ab', k: 'tomato' });
    if (!G.mode || G.mode.type !== 'tomato') { if (G.mode) cancelAbilityMode(); return false; }
    applyInput({ t: 'tomato', k: list[0] });
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.cd[side].tomato !== cdBefore;
}
// Сборка робота на планшете: сапог с ходьбой вперёд и в стороны и рубкой по диагонали вперёд, потом клетка появления
function botAssemble() {
    const side = BOT.side, turnBefore = G.turn, cdBefore = G.cd[side].assemble;
    BOT.tried.add('assemble');
    applyInput({ t: 'ab', k: 'assemble' });
    if (!G.mode || G.mode.type !== 'assemble') { if (G.mode) cancelAbilityMode(); return false; }
    const eng = (a, v) => applyInput({ t: 'eng', a, v });
    eng('pick', 'boot'); eng('next');
    [[-1, 0], [0, -1], [0, 1]].forEach(d => eng('dir', d)); eng('next');
    [[-1, -1], [-1, 1]].forEach(d => eng('dir', d)); eng('next');
    eng('pick', 'x'); eng('next');
    if (!G.mode || G.mode.stage !== 'spawn' || !(G.mode.cells || []).length) { cancelAbilityMode(); return false; }
    let best = null, bs = -1e9;
    G.mode.cells.forEach(([r, c]) => { const sc = -Math.abs(c - 3.5) + (Math.abs(r - (side === 'w' ? N - 1 : 0)) === 1 ? 1 : 0) + Math.random() * 0.4; if (sc > bs) { bs = sc; best = [r, c]; } });
    applyInput({ t: 'cell', r: best[0], c: best[1] });
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.turn !== turnBefore || G.cd[side].assemble !== cdBefore;
}
// Способность в несколько кликов подряд: каждая клетка должна быть среди допустимых на своём шаге
function botRunSeq(k, a, rest) {
    const side = BOT.side, turnBefore = G.turn, cdBefore = G.cd[side][k];
    BOT.tried.add(k);
    applyInput({ t: 'ab', k });
    if (!G.mode || !botHas(G.mode.cells || [], a[0], a[1])) { if (G.mode) cancelAbilityMode(); return false; }
    applyInput({ t: 'cell', r: a[0], c: a[1] });
    for (const x of rest) {
        if (!G.mode) break;
        const cs = G.mode.cells || [];
        const pick = botHas(cs, x[0], x[1]) ? x : cs[0];      // если нужной клетки нет, берём любую допустимую: прошлые клики уже сыграны
        if (!pick) { cancelAbilityMode(); return false; }
        applyInput({ t: 'cell', r: pick[0], c: pick[1] });
    }
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.turn !== turnBefore || G.cd[side][k] !== cdBefore;
}
// Сборка турели мгновенной стрельбы: три клетки впереди (вперёд-влево, вперёд, вперёд-вправо). Враг, вставший в эти клетки, погибает сразу
function botBuildTurret() {
    const side = BOT.side, turnBefore = G.turn, cdBefore = G.cd[side].turret;
    BOT.tried.add('turret');
    applyInput({ t: 'ab', k: 'turret' });
    if (!G.mode || G.mode.type !== 'turret') { if (G.mode) cancelAbilityMode(); return false; }
    const eng = (a, v) => applyInput({ t: 'eng', a, v });
    eng('pick', 'instant'); eng('next');
    [[-1, -1], [-1, 0], [-1, 1]].forEach(d => eng('jump', d)); eng('next');
    if (!G.mode || G.mode.stage !== 'spawn' || !(G.mode.cells || []).length) { cancelAbilityMode(); return false; }
    let best = null, bs = -1e9;
    G.mode.cells.forEach(([r, c]) => {
        const fwd = side === 'w' ? N - 1 - r : r;      // чем дальше вперёд (до третьей горизонтали), тем шире зона перед турелью
        const sc = -Math.abs(c - 3.5) + Math.min(fwd, 2) * 0.8 + Math.random() * 0.4;
        if (sc > bs) { bs = sc; best = [r, c]; }
    });
    applyInput({ t: 'cell', r: best[0], c: best[1] });
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.turn !== turnBefore || G.cd[side].turret !== cdBefore;
}
// Способность в два клика: сначала фигура или клетка A, потом B (клетка или функция выбора из допустимых)
function botRunTwo(k, a, b) {
    const side = BOT.side, turnBefore = G.turn, cdBefore = G.cd[side][k];
    BOT.tried.add(k);
    applyInput({ t: 'ab', k });
    if (!G.mode || !botHas(G.mode.cells || [], a[0], a[1])) { if (G.mode) cancelAbilityMode(); return false; }
    applyInput({ t: 'cell', r: a[0], c: a[1] });
    if (G.mode) {
        const cs = G.mode.cells || [];
        const second = typeof b === 'function' ? b(cs) : (botHas(cs, b[0], b[1]) ? b : null);
        if (!second) { cancelAbilityMode(); return false; }
        applyInput({ t: 'cell', r: second[0], c: second[1] });
    }
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.turn !== turnBefore || G.cd[side][k] !== cdBefore;
}
// Воскрешение (Паладин) и поднятие зомби (Некромант): выбрать фигуру в сбросе, потом клетку
function botRevive(k, ctx, minVal) {
    const side = BOT.side;
    let pick = null;
    [side, ctx.opp].forEach(col => {
        if (k === 'resurrect' && col !== side) return;
        G.grave[col].forEach((d, i) => { if (d.t !== 'k' && (!pick || botVal(d) > pick.val)) pick = { col, i, val: botVal(d) }; });
    });
    if (!pick || pick.val < (minVal !== undefined ? minVal : (k === 'raise' ? 5 : 3))) return null;
    return { v: pick.val * 0.9, kind: 'off', special: 'revive', pick };
}
function botDoRevive(k, pick) {
    const side = BOT.side, turnBefore = G.turn, cdBefore = G.cd[side][k];
    BOT.tried.add(k);
    applyInput({ t: 'ab', k });
    if (!G.mode) return false;
    applyInput({ t: 'grave', i: pick.i, col: pick.col });
    if (!G.mode || !G.mode.cells || !G.mode.cells.length) { if (G.mode) cancelAbilityMode(); return false; }
    const cs = G.mode.cells, c = cs[(Math.random() * cs.length) | 0];
    applyInput({ t: 'cell', r: c[0], c: c[1] });
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.turn !== turnBefore || G.cd[side][k] !== cdBefore;
}
// Угадывание Гадалки (бесплатно): какой фигурой враг походит дальше
function botOpenbook(ctx, lv) {
    if (!canPassive(ctx.side, 'openbook')) return null;
    const mvs = botMovesOf(ctx.opp);
    if (!mvs.length) return null;
    const lv1 = { depth: 2, noise: 0.3 };
    const { best } = botBestOf(mvs.slice(0, 40), lv1, ctx.opp);
    return best ? { v: 1.5, kind: 'free', special: 'openbook', cell: [best.fr, best.fc] } : null;
}
function botDoOpenbook(cell) {
    BOT.tried.add('openbook');
    applyInput({ t: 'ab', k: 'openbook' });
    if (!G.mode || !G.mode.cells || !botHas(G.mode.cells, cell[0], cell[1])) { if (G.mode) cancelAbilityMode(); return false; }
    applyInput({ t: 'cell', r: cell[0], c: cell[1] });
    return !G.mode;
}
// ZA WARUDO: два хода подряд. Берём, если за первый тихий ход можно подготовить выгодное взятие вторым
function botZwPlan() {
    const side = BOT.side, opp = other(side);
    let best = { v: 0, m: null };
    const vb = BOT.view || G.board;
    const quiet = botMovesOf(side).filter(m => !vb[m.tr][m.tc] && !givesCheck(vb, m));
    quiet.slice(0, 40).forEach(m1 => {
        const nb = cloneBoard(vb); applyMove(nb, m1, 'q');
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
            const p = nb[r][c];
            if (!p || p.c !== side) continue;
            pseudoMoves(nb, r, c).forEach(m2 => {
                const t = nb[m2.tr][m2.tc];
                if (!t || t.c !== opp || t.t === 'k') return;
                const nb2 = cloneBoard(nb); applyMove(nb2, m2, 'q');
                const g = botVal(t) - (isAttacked(nb2, m2.tr, m2.tc, opp) ? botVal(p) : 0);
                if (g > best.v && safeAfter(nb2, side)) best = { v: g, m: m1 };
            });
        }
    });
    return best;
}

// Самурай: король телепортируется, когда иначе не уйти от шаха
function botTeleport() {
    const side = BOT.side, ps = HEROES[G.hero[side]].passive;
    if (ps !== 'teleport' || !canPassive(side, 'teleport')) return false;
    BOT.tried.add('teleport');
    applyInput({ t: 'ab', k: 'teleport' });
    if (!G.mode || !G.mode.cells || !G.mode.cells.length) { if (G.mode) cancelAbilityMode(); return false; }
    let best = null, bs = -1e9;
    G.mode.cells.forEach(([r, c]) => {
        let sc = Math.random() * 0.3;
        for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) { const q = inb(r + dr, c + dc) && G.board[r + dr][c + dc]; if (q) sc += (q.c === side ? 0.5 : -0.4) * (Math.abs(dr) <= 1 && Math.abs(dc) <= 1 ? 1 : 0.5); }
        if (sc > bs) { bs = sc; best = [r, c]; }
    });
    applyInput({ t: 'cell', r: best[0], c: best[1] });
    if (G.mode) { cancelAbilityMode(); return false; }
    return true;
}
// Способность в несколько кликов (выбор, потом клетка и т. д.): кликаем по случайным подходящим клеткам
function botRunMulti(k) {
    const side = BOT.side, turnBefore = G.turn, cdBefore = G.cd[side][k];
    BOT.tried.add(k);
    applyInput({ t: 'ab', k });
    for (let i = 0; i < 4 && G.mode; i++) {
        const cs = G.mode.cells || [];
        if (!cs.length) break;
        const c = cs[(Math.random() * cs.length) | 0];
        applyInput({ t: 'cell', r: c[0], c: c[1] });
    }
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.turn !== turnBefore || G.cd[side][k] !== cdBefore;
}
// Ходов нет, а партия не закончилась: пробуем любую способность на любую подходящую клетку
function botLastResort() {
    const side = BOT.side;
    if (botTeleport()) return true;
    for (const k of HEROES[G.hero[side]].abilities) {
        if (BOT.tried.has(k) || NO_TARGET.includes(k) || k === 'copy' || !abilityAvailable(side, k)) continue;      // мгновенные способности вслепую не трогаем
        if (k === 'resurrect' || k === 'raise') { const rv = botRevive(k, botCtx(), 0); if (rv && botDoRevive(k, rv.pick)) return true; BOT.tried.add(k); continue; }
        for (let i = 0; i < 4; i++) { BOT.tried.delete(k); if (botRunMulti(k)) return true; }
        BOT.tried.add(k);
    }
    return false;
}

// Ход — это ложь: настоящий ход делается невидимой фигурой, а враг видит иллюзию на другой клетке. Сам ход при этом не пропадает,
// поэтому бот ходит так, как собирался, и выбирает иллюзию там, где враг охотнее всего её срубит (под его ударом)
function botTryLie(best, ctx) {
    const side = BOT.side, k = 'lie';
    if (!HEROES[G.hero[side]].abilities.includes(k) || !abilityAvailable(side, k) || BOT.tried.has(k)) return false;
    BOT.tried.add(k);
    const turnBefore = G.turn, cdBefore = G.cd[side][k];
    applyInput({ t: 'ab', k });
    if (!G.mode || !botHas(G.mode.cells || [], best.fr, best.fc)) { if (G.mode) cancelAbilityMode(); return false; }
    applyInput({ t: 'cell', r: best.fr, c: best.fc });
    if (!G.mode || !botHas(G.mode.cells || [], best.tr, best.tc)) { cancelAbilityMode(); return false; }
    applyInput({ t: 'cell', r: best.tr, c: best.tc });
    if (!G.mode) return G.turn !== turnBefore || G.cd[side][k] !== cdBefore;
    const cs = G.mode.cells || [];
    if (!cs.length) { cancelAbilityMode(); return false; }
    const bait = cs.filter(([r, c]) => isAttacked(ctx.b, r, c, ctx.opp));      // иллюзия под ударом: врагу захочется её срубить
    const pool = bait.length ? bait : cs;
    const f = pool[(Math.random() * pool.length) | 0];
    applyInput({ t: 'cell', r: f[0], c: f[1] });
    if (G.mode) { cancelAbilityMode(); return false; }
    return G.turn !== turnBefore || G.cd[side][k] !== cdBefore;
}
// Оценка и применение способностей. chain: Архитектор уже применил способность в этом ходу (ходить фигурой нельзя),
// поэтому вторая и третья способности ничего не стоят по ходу, и порог выгоды ниже
function botAbilityPhase(ctx, bestS, chain) {
    BOT.curBestS = bestS;      // лучший обычный ход: с ним сравнивают способности, которые сами заменяют ход (Иллюзия)
    const side = BOT.side, lv = BOT_LEVELS[BOT.level] || BOT_LEVELS[1], hero = HEROES[G.hero[side]];
    const cands = [];
    const consider = (k, ev) => { if (ev && !BOT.tried.has(k)) cands.push({ k, ...ev }); };
    hero.abilities.forEach(k => {
        if (k === 'resurrect' || k === 'raise') { if (abilityAvailable(side, k)) consider(k, botRevive(k, ctx)); return; }
        const fn = BOT_EVAL[k];
        if (!fn || !abilityAvailable(side, k)) return;
        if (fn === BOT_EVAL.zawarudo) { const plan = botZwPlan(); if (plan.v >= 3 && plan.v >= bestS + 1.5) consider(k, { v: plan.v, kind: 'free', special: 'zwuse' }); return; }
        consider(k, fn(ctx, botCells(k)));
    });
    if (hero.passive === 'openbook' && !chain) consider('openbook', botOpenbook(ctx, lv));
    cands.sort((a, b2) => b2.v - a.v);
    for (const cd of cands) {
        const free = !!(ABILITIES[cd.k] && ABILITIES[cd.k].free) || cd.k === 'openbook';
        let ok = false;
        if (!chain) {
            if ((cd.kind === 'free' || free) && cd.special !== 'zwuse' && !['guardian', 'apocalypse', 'ritual'].includes(cd.k) && (BOT.patience || 0) > 0.65) continue;      // не применяем сразу, как только стало можно
            if (cd.kind === 'off' && (BOT.patience || 0) > 0.8 && cd.v < 4) continue;
        }
        if (cd.kind === 'free' || free) ok = cd.v >= 1.4 || cd.special === 'zwuse';
        else if (chain === 'force') ok = cd.v > 0.5;      // после Скримера нужна любая способность, берём лучшую из подходящих
        else if (chain) ok = cd.v >= (cd.kind === 'def' ? 1.5 : 1.8);
        else if (cd.kind === 'cmp') ok = cd.v >= 0.9;      // уже посчитано относительно лучшего обычного хода
        else if (cd.kind === 'def') ok = cd.v >= 2 && bestS <= -0.9 && cd.v >= -bestS * 0.7;
        else ok = cd.v >= Math.max(2.2, bestS + 1.6);
        if (!ok) continue;
        let done = false;
        if (cd.special === 'tomato') done = botTomato();
        else if (cd.special === 'revive') done = botDoRevive(cd.k, cd.pick);
        else if (cd.special === 'assemble') done = botAssemble();
        else if (cd.special === 'repro') done = botDoRepro(cd.plan);
        else if (cd.special === 'turret') done = botBuildTurret();
        else if (cd.special === 'openbook') done = botDoOpenbook(cd.cell);
        else if (cd.special === 'zwuse') { BOT.tried.add(cd.k); applyInput({ t: 'ab', k: cd.k }); done = true; }
        else if (cd.seq) done = botRunSeq(cd.k, cd.cell, cd.seq);
        else if (cd.second !== undefined) done = botRunTwo(cd.k, cd.cell, cd.second);
        else if (cd.cell) done = botRunCell(cd.k, cd.cell);
        if (done && cd.plan) BOT.plan = cd.plan;      // Фен-Янь: что бот собирается сделать следом
        if (done) return true;      // продолжим со следующего шага
    }
    return false;
}
// После Скримера обязательна ещё одна способность (она закончит ход): берём выгодную, иначе безвредную (Ритуал в пустую клетку, Прозрачность), иначе любую
function botScreamFollow() {
    const side = BOT.side;
    if (botAbilityPhase(botCtx(), 0, 'force')) return true;
    const hero = HEROES[G.hero[side]];
    if (hero.abilities.includes('ritual') && abilityAvailable(side, 'ritual') && !BOT.tried.has('ritual')) {
        const empties = botCells('ritual').filter(([r, c]) => !G.board[r][c]);
        if (empties.length && botRunCell('ritual', empties[(Math.random() * empties.length) | 0])) return true;
    }
    if (hero.abilities.includes('phase') && abilityAvailable(side, 'phase') && !BOT.tried.has('phase')) {
        const own = botCells('phase');
        if (own.length && botRunCell('phase', own[(Math.random() * own.length) | 0])) return true;
    }
    return botLastResort();
}
// ---------- один шаг бота ----------
function botStep() {
    const side = BOT.side, lv = BOT_LEVELS[BOT.level] || BOT_LEVELS[1];
    const key = (G.turnNo || 0) + ':' + G.turn + ':' + (G.done ? G.done.w + G.done.b : 0);
    if (key !== BOT.turnKey) { BOT.turnKey = key; BOT.tried = new Set(); BOT.idle = 0; BOT.patience = Math.random(); }
    BOT.idle++;
    if (key !== BOT.trackKey) { BOT.trackKey = key; botTrack(); }
    BOT.view = botView();
    BOT.risk = botRisk(BOT.view);
    if (G.pendingPromo) { applyInput({ t: 'promo', p: 'q' }); return; }
    if (G.mode && G.mode.locked) {      // обязательный выбор (Притворство Шута и т. п.)
        const cells = G.mode.cells || [];
        if (G.mode.type === 'hatchexit' && G.mode.from && cells.length) {      // выход из люка: берём тот, который лучше всего для нас
            const hb = botHatchExitBest(G.board, G.mode.from[0], G.mode.from[1], G.turn, cells);
            if (hb) { applyInput({ t: 'cell', r: hb.h.r, c: hb.h.c }); return; }
        }
        if (cells.length) { const c = cells[(Math.random() * cells.length) | 0]; applyInput({ t: 'cell', r: c[0], c: c[1] }); return; }
    }
    if (G.mode) { cancelAbilityMode(); return; }
    if (G.archUsed && G.screamed && !G.pendingPromo) {      // после Скримера обязательна ещё одна способность, она закончит ход
        if (botScreamFollow()) return;
        applyInput({ t: 'end' }); return;
    }
    if (G.archUsed && !G.check && !G.pendingPromo) {      // способность без хода уже применена
        if (BOT_LEVELS[BOT.level] && botAbilityPhase(botCtx(), 0, true)) return;      // Архитектор может применить ещё способности в этот же ход
        applyInput({ t: 'end' }); return;
    }
    if (G.pairStep) {      // иллюзия Экстрасенса: нужно сходить второй фигурой пары
        const ps = G.pairStep;
        applyInput({ t: 'cell', r: ps.r, c: ps.c });
        const mvs = (G.moves || []).filter(m => !m.decoy);
        if (mvs.length) {      // второй фигурой пары ходим лучшим ходом, а не случайным
            const low = { depth: Math.min(2, (BOT_LEVELS[BOT.level] || BOT_LEVELS[1]).depth), noise: 0 };
            let m = mvs[0], bs = -1e9;
            mvs.forEach(x => { const sc = botScoreMove(x, low, side); if (sc > bs) { bs = sc; m = x; } });
            applyInput({ t: 'cell', r: m.tr, c: m.tc });
        }
        return;
    }
    const hero = HEROES[G.hero[side]];
    const zw = G.bonus && G.bonus.kind === 'zw';
    const moves = botAllMoves();
    if (BOT.plan) {      // Фен-Янь только что применён: доводим задуманное (ход или Сёмен-ути)
        const pl = BOT.plan; BOT.plan = null;
        if (pl.key === key && !G.bonus) {
            if (pl.ab) { const pc = botCells(pl.ab).find(x => x[1] === pl.col); if (pc && abilityAvailable(side, pl.ab) && botRunCell(pl.ab, pc)) return; }
            else { const pm = moves.find(x => sameMove(x, pl.m)); if (pm) { applyInput({ t: 'cell', r: pm.fr, c: pm.fc }); applyInput({ t: 'cell', r: pm.tr, c: pm.tc }); return; } }
        }
    }
    // ход ZA WARUDO: первым тихим ходом готовим взятие
    if (zw && G.bonus.step === 1 && moves.length) {
        const plan = botZwPlan();
        const m = plan.m && moves.find(x => sameMove(x, plan.m)) || moves[(Math.random() * moves.length) | 0];
        applyInput({ t: 'cell', r: m.fr, c: m.fc }); applyInput({ t: 'cell', r: m.tr, c: m.tc });
        return;
    }
    const { best, score: bestS } = botBestOf(moves, lv, side);
    // способности: считаем выгоду каждой, применяем только когда она заметно лучше обычного хода
    if (!G.bonus && !G.archUsed && (lv.abil >= 1 || Math.random() < lv.abil)) { if (botAbilityPhase(botCtx(), bestS, false)) return; }
    // Гипнотизёр: ложный ход вместо обычного (ход тот же, но враг видит иллюзию на другой клетке)
    if (best && !G.bonus && !G.archUsed && hero.abilities.includes('lie') && Math.random() < 0.55 && bestS > -0.5) {
        if (botTryLie(best, botCtx())) return;
    }
    // Самурай: если после лучшего хода всё равно теряем много (например, шах без выхода), король телепортируется
    if (!best || (G.check && bestS <= -4)) { if (botTeleport()) return; }
    if (best) {
        applyInput({ t: 'cell', r: best.fr, c: best.fc });
        applyInput({ t: 'cell', r: best.tr, c: best.tc });
        return;
    }
    if (!botLastResort()) BOT.idle += 12;      // ни хода, ни способности: скоро сдаётся, а не висит
}

setInterval(() => {
    if (BOT.rec && !BOT.rec.saved && G && G.over && !REPLAY.on) botSaveRec();
    if (!BOT.on || NET.on || BOT.busy || !G || G.over || REPLAY.on || INTRO.on) return;
    if (G.turn !== BOT.side || $('#app').classList.contains('hidden')) return;
    BOT.busy = true;
    try { botStep(); } catch (e) { console.error('bot', e); BOT.idle += 5; }
    BOT.busy = false;
    if (BOT.idle > 40 && G && !G.over && G.turn === BOT.side) {      // застрял: чтобы партия не зависла, бот сдаётся
        BOT.on = false;
        addLog('n', '🤖 Бот запутался и сдаётся');
        resignSide(BOT.side);
    }
}, 650);


// ---------- повторы игр с ботом: хранятся в этом браузере ----------
const BOTREP_KEY = 'spellschess-botgames';
function botRepLoad() { try { return JSON.parse(localStorage.getItem(BOTREP_KEY) || '[]'); } catch (e) { return []; } }
function botRepStore(list) {
    for (let n = list.length; n >= 0; n--) { try { localStorage.setItem(BOTREP_KEY, JSON.stringify(list.slice(0, n))); return; } catch (e) { /* не хватило места: убираем самые старые */ } }
}
function botSaveRec() {
    const rec = BOT.rec;
    if (!rec || rec.saved || rec.log.length < 4) return;
    rec.saved = true;
    const list = botRepLoad();
    list.unshift({ id: rec.t, t: rec.t, seed: rec.seed, white_hero: rec.heroes.w, black_hero: rec.heroes.b, log: rec.log, result: (G && G.over) ? G.over.text : null, level: rec.level, botSide: rec.side, plies: rec.log.filter(m => m.t === 'cell').length >> 1 });
    botRepStore(list.slice(0, 20));
}
// все действия партии с ботом (и человека, и бота) записываются: игра детерминирована, этого хватает для повтора
const _applyInputPlain = applyInput;
applyInput = function (m) {
    const rec = BOT.rec;
    if (!rec || REPLAY.on || NET.on || !G || G.over) return _applyInputPlain(m);
    lastPick = null;
    const res = _applyInputPlain(m);
    const e = { ...m };
    if (lastPick) e.pick = lastPick;
    rec.log.push(e);
    return res;
};
window.addEventListener('beforeunload', () => { try { botSaveRec(); } catch (e) { /* ничего */ } });
function botRepOpen() {
    const box = $('#botRepList');
    box.textContent = '';
    const list = botRepLoad();
    if (!list.length) box.appendChild(mkEl('p', 'sub', 'Пока нет записанных партий. Сыграйте с ботом, и повтор появится здесь.'));
    list.forEach(g => {
        const hw = HEROES[g.white_hero], hb = HEROES[g.black_hero];
        if (!hw || !hb) return;
        const row = mkEl('div', 'botrep-row');
        const info = mkEl('div', 'botrep-info');
        info.appendChild(mkEl('b', '', hw.icon + ' ' + hw.name + ' — ' + hb.icon + ' ' + hb.name));
        info.appendChild(mkEl('span', '', new Date(g.t).toLocaleString() + ' · ' + L('Вы: ', 'You: ') + (g.botSide === 'w' ? L('чёрные', 'black') : L('белые', 'white')) + ' · ' + ((BOT_LEVELS[g.level] || {}).name || '') + ' · ' + (g.plies || 0) + ' ' + L('ходов', 'moves') + ' · ' + (g.result || L('не закончена', 'unfinished'))));
        const play = mkEl('button', 'small-btn', '▶ Смотреть');
        play.addEventListener('click', () => {
            BOT.on = false; BOT.want = false; BOT.rec = null;
            $('#botRep').classList.add('hidden');
            startReplay({ seed: g.seed, white_hero: g.white_hero, black_hero: g.black_hero, log: g.log }, hw.name + ' — ' + hb.name);
        });
        const del = mkEl('button', 'small-btn', '🗑');
        del.addEventListener('click', () => { botRepStore(botRepLoad().filter(x => x.id !== g.id)); botRepOpen(); });
        row.append(info, play, del);
        box.appendChild(row);
    });
    $('#botRep').classList.remove('hidden');
}
$('#lobbyBotRep').addEventListener('click', botRepOpen);
$('#botRepClose').addEventListener('click', () => $('#botRep').classList.add('hidden'));

// ---------- Звук ZA WARUDO (из видео, встроен в файл, отдельный файл не нужен) ----------
const ZW_SOUND = 'data:audio/mpeg;base64,SUQzBAAAAAAJFVRYWFgAAAASAAADbWFqb3JfYnJhbmQAaXNvbQBUWFhYAAAAEwAAA21pbm9yX3ZlcnNpb24ANTEyAFRYWFgAAAAkAAADY29tcGF0aWJsZV9icmFuZHMAaXNvbWlzbzJhdmMxbXA0MQBUWFhYAAAABgAAA0h3ADEAVFhYWAAABmEAAANMdk1ldGFJbmZvAHsiZGF0YSI6eyJhZHNUZW1wbGF0ZUlkIjoiIiwiYXBwVmVyc2lvbiI6IjIwLjMuMCIsImJ1c2luZXNzQ29tcG9uZW50SWQiOiIiLCJidXNpbmVzc1RlbXBsYXRlSWQiOiIiLCJjYXBhYmlsaXR5TmFtZSI6IiIsImNvbW1lcmNpYWxfcGFyYW1zIjp7fSwiZHJhZnRJbmZvIjp7fSwiZWRpdFNvdXJjZSI6IiIsImVkaXRUeXBlIjoiZWRpdCIsImVudGVyRnJvbSI6Im5ldyIsImV4cG9ydFR5cGUiOiJleHBvcnQiLCJleHRlbmRUZW1wbGF0ZUlkIjoiIiwiZXh0ZW5kVGVtcGxhdGVUeXBlIjowLCJmaWx0ZXJJZCI6IiIsImdyZWVuc2NyZWVuTGF5b3V0VHlwZSI6IiIsImluZm9TdGlja2VySWQiOiIiLCJsYXVuY2hNb2RlIjoibGF1bmNoIiwibGF1bmNoX2VudGVyX2Zyb20iOiJlbnRlcl9sYXVuY2giLCJsb2NrX2NudF9saXN0IjoiIiwibW92aWUzZFRleHRUZW1wbGF0ZUlkIjoiIiwib3JpZ2luYWxfdm9sdW1lIjoxMDAsIm9zIjoiYW5kcm9pZCIsInByb2R1Y3QiOiJ2aWN1dCIsInJlZ2lvbiI6IlJVIiwic2xvd01vdGlvbiI6Im5vbmUiLCJzb3VyY2VfcGxhdGZvcm0iOiJtb2JpbGVfMiIsInN0aWNrZXJJZCI6IiIsInRlbXBsYXRlSWQiOiIiLCJ0ZXh0U3BlY2lhbEVmZmVjdCI6IiIsInRoZW1lX3BhcmFtcyI6IltdIiwidHJhbnNmZXJNZXRob2QiOiIiLCJ0cmFuc2l0aW9ucyI6IiIsInVzZWRfdWdjX3RpbWJyZV9pbmZvIjoie1widGV4dF90b19zcGVlY2hcIjpbXSxcInZvaWNlX2NvbnZlcnNpb25cIjpbXX0iLCJ2aWRlb0FuaW1hdGlvbiI6IiIsInZpZGVvRWZmZWN0SWQiOiIiLCJ2aWRlb0lkIjoiN2U0YWI5NWItYTA2MC00YTgzLWE4OTgtYmJjMTRiODI4YjBiIn0sInNvdXJjZV90eXBlIjoidmljdXQifQBUWFhYAAAAMgAAA2FpZ2NfaW5mbwB7ImFpZ2NfbGFiZWxfdHlwZSI6MCwic291cmNlX2luZm8iOiIifQBUWFhYAAAAEgAAA2JpdHJhdGUAMTIwMDAwMDAAVFhYWAAAABIAAANtYXhyYXRlADMwMDAwMDAwAFRYWFgAAAASAAADdGVfaXNfcmVlbmNvZGUAMQBUU1NFAAAADwAAA0xhdmY2MC4xNi4xMDAAAAAAAAAAAAAAAP/7SMAAAAAAAAAAAAAAAAAAAAAAAEluZm8AAAAPAAAAQgAAQfQABwsLDxMTFhoaHiIiJioqLTExNTk5PUBAREhITFBQVFdXW19fY2dnam5ucnZ2en5+gYWFiYmNkZGVmJicoKCkqKirr6+zt7e7v7/CxsbKzs7S1dXZ3d3h5eXp7Ozw9PT4/Pz/AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEgAAAAAAAAEH0oDoIbQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/7SMQAAAcwA2FUEYACW6csAzDAAAAQOKKDTuAcB8Hw+CEQHFBgpxPUCZ+IPlHfyhyfB8EDn+IAx+CBz/g+f+CAIf///38SAgGPygIS4fBp3qGq1RDRpNmDnhY4sV0ZVHW/a/DKtyYxFh2KSJ6GdJxzR7JifoTUIfnzhQOIZgOqtkWtDBhStYQn0SZhQWaTsKlxmFld5ne0HVhag2B20UzSCHpbvWW+p6G7Rxc2U63oXnT1uWXKTNYmp7vjud0yyw06c/ly1TBeG7NXbUgDRFbIrTxwniex8DB0gtlles437np/0L0KJsAAQnK1l2G+q2iGyKVkiNdJoUe2Jf/7SMQLAI+Nm2j88oABvRTsqPMNoAY4uOHFcQZjh8xXI7RBj4gOOIoxGdDao1UK6pJRXIinINM1qEO856ORyCaFefqbWQ6KZns5Dod7o/VFpn3K5Dox0YxyNTW+e2vKjORZiCaFOit0r5FQgmg4fCwb2YhfoxyTR0zzQsCEoABVelxCNFhU5/uCcT5zpo/D/UjNoITHkytPgwFizMk4nCQBI+Wk3ji4dnANiL2WJUJnJ/DFSqHUNwrAW3NDx6oWQ0yMUFhGxTS4Jzlr2OilL0IsTsjt6B4q8QuLA55Zqbgklzst+sE7PDRXuNUAAbmFej1IU+sqnqKIjMRLWf/7SMQIgA3tL2JMJGfB3bPsnPSM+ITSCYoGBGm08q5Rhc7CEjjUWoX23wRwmEGEYFVoGKPlE6xlI9KR6HFynHM7De7DBPgyXk9SdafUThQ787//mRed/JMwpEfHm3wjFBQYFcNyw1kqoblIAJuurGb3/jGwSIAABdMxXDnLAfhzPmRCm8YFRGtNl6y6FNdG02rTUzFdpEyRZ6xAxqbHWPdaJIcXkROTOFo4pz9qWtlq99rVYCkoONRP5Ibg/M7tm+RTY1/n888i/NSuzXOrnyyERQiP6ReTuSNQ5iSY/8IIxPI1oltOT4xH97HMomSUSCpi7Cbg0lGnDCamp//7SMQIgA6l2WtHjFFB2CNsWYSNOE39lrBguDJFYpJphQs0CVMnAxbyAC07SbhuvLWZQTR3BzR3kkr7nZGWa03ZkRmYju9Xv09Kqp3PRFaq5Mn2Zf0b88l5aGVbno9HZUZptKk6qQhDP/WzIrZMjKQ5/qQR4J+su8iAwAACtPeGEgJ46fNwI9CDLYgAIj/QiMcI5KJzSQam36be0im6EIIGU1Ukj+z4IgnzpuZqFD8JCoSdrkMrVBFdsszcPaRW6IRPq7UHVVfJO/Ywpj1VyJCDi5k84oJ5hrB5LPknPQ+scA3CgGFDw3/9ydver1M1qoYVFZI02iAaUw6H1f/7SMQGAA4BEXmmGK/h27tufYSJeS21FKNg9V0peyjyNNkPaLoH2rlYxDltJPabttZGQa+vs78rKcyC23tc62bnzvm+zEJcELOIcgHLQmPZ///vyL9GGAOFjFCIOMepaw4DjeX6wql/rP/s/S8HBAA5RMsC4RA58wmDISMjNBSSCJVHCqBJ5L2ptUlPhhhbmtqrk9Tk6cowarudrqWHhMXYThpZclWa6FKIPIZJuzGtqNj0MVxQxXQ6F7rd1BO3ucYwcaokZHo/+l+v/opyqVH/b2Yt6SvL0denf+iorf1q2n/T//1BVYUyw9oAf+U7tWClEQgAAjqEM0azAv/7SMQGAA2dD2mHmEvBmJqtaMMJeNoCdtYDcJGdAWgkCsnuVJBMgTt6AgUxG0VVkxAmp9dpuTl1Tlaz4/RSFSQyWdkZKvTYvziSzsjaHRHWnp6O/kK/DB2pDJkwg48UEVya3J2kvAJzB6dKub/VnVsOk5I9LCoMK/AAEhKcFIDCmyVB3cSOH7YkKXiS0oLRWataORmoyd/c1Ox8yabCrzfNHoLlnYJWxmNu3RlQptq8hxt2muUEzh5Ea1hwk+g9Fj2jmhyYq6CJc6xiH3ItOtqndiP4tSTDTyDZHBljZRtyJJkgqvEYgXaZG6njk0KRABjLtijz3plSDBYNI//7SMQQAAwchXWnmGehmg2utpJgBAwnhnTwdHk4rBijeysZE064khGdQg8YPHSqSvWwsBYVa2LqJrnttShU6yRa9gr3rvyTHP/uO32dXHwjaEmu5SjQhGHNPUUkQVhggEcAWIAsQYsfLjKM+XbREQnkk5NRV6FDZjwzOrDrc2O1TnwpgufCglDQdOpPkAhQwekHmi4HTFkKMFib0xiP7rEJrLGiCUx+rpK66dCwk3lEFQEjsGS48LiUl1Dxih0TLiUkkIUo5t1i0ilc43125DGT+QWJxIObyZC4dV/nDflQ/Ip4ncpi6J5Woq0oQXCGqmX5bPZgCQjiQlRlhv/7SMQfgBStnWIZhgABziTtQx5gAProbbx6wdWerfmS8TCsiVt2ovyixbNcW5SuTO5u1ZX0o3iEeltc97dGsibv6xJOW2tt/qzBU8yKr+WWTjl94/3HZ6druzSd/LzMz05MzM/9cc47jyq+GZPJoxwPiEB//u/IAIIL4sYYqyWIUqh2K1rbmouKfVMCPO9jNROgpOim0y4EHHKwr/GPZFKmWkvpV8bmJmmmANnytd8z58+fUVvuK052pmr1/naL+d3NIAOxg9I0zzD+vVtvrfn//3/9BcmlzUQnYaQhyzv/SdeLNmjZP3//+FThrtufOcOkW1cDSqrZN7NFdf/7SMQGgA6BK2wY9YABy6btgx6AACyy4VTBU1ONtRek6x6Ib49V2VKnSB7q9o7CQTB1nqJqRApA6ZMTXfvfB+K2GpgT+Juv28T+w3uyZ74o9qIklA3NkiBj/5//OMr3//55rDWVoPBJv/Lo1HNoDAoiQsFj3/7v+ViW+20olYYbI/B/M0BwfwE7mjI4uO2c81hbIYXoR3Dq+YQ+ixHARokFpNsZWEBInNBvYxzSgbM8L9eZFcvI8o6xZpSXmP5qbIHpJk24kBpPWj0aKjJ4///xYc40+LTSXUkdxa8bFX/wO4Xw9ThNlG7/0uz/6OdQQJYEIWs/RnqJtfOlGv/7SMQGgA4g32sc8YABvBltpJQOkGJXUC/tFniG+OMYixqGMqlMWIBiwCiyCBA5hiDsuMLCCyDggotrFNM1hHAuhGZfYo6J3T/F26OEIhAeE4mDgWBNhIWDYZKICxMMayAsIBZJgPS5CmxNJejhZBoHMn6yGmkx/+gAZUgAAbgZJgwVJhYJEsEZTqtKtoFE1EbDTnxTxQeQLUiZxIWJYmjr81iBqTjEkgR0ulLdYDJ3TqbqeZMp4dwDAWNNTAMMhGXcwNgUJA6eDITWp1oeU1+7qaF8h0UVmUhzSYPOiyvxWV2aGU7FCxoBviQAAbDEfEpebRPVO9FwKgkfWv/7SMQKAA15EW8mGGvBt5it5MMNeLuObRsFYu9+y3HbVwavN9uwACC8nLOVu03QGGFl2Xl1PhJYFO0gb5Q6e4t+ay/wyhG45GpzTw8sxnCMmK8u3rYJknGjjml74ekG1PyGKvRdm/LkLPUK9awgcIAUC4FgMSdEWIV2q3Yi6lUeSSyyBm6XqH9Y+02w25zcndwkOMW56MFfN2KEHFClRlT/+O4naKUpltDcBF4bFjhWMKgGJZVI4eCRWFRJFlrrTrffs2hpt8OvWJDA9hYXq0K7OHKrWvFSwruuVQEGAIEoIgXAQfEJlpqj6MigDHIQsniSXVHKjF2bP9cxFP/7SMQQgAzsmW0EmGvBjJLtpPMMuCz9r10MWWicxyJDz2307TMnUc1qNkj0eKCeDQmJCYsVelSDtQhAQiWJn5AUHlVmcLjAKMMoA7VforsGapxSE9nLk9btH/0ACSAAADNjOPI/XqrHnhRHDiiRIkHPKOaIOZzRBiHbW82AoAiROLAABJTZiyyJM5nVKeaApDoVDo6dSLmCgimIf4GHii1CUJtDVEmbEtqkKaBkNs/5YqhTvUhcAu/BUBHtPu61FimkBAEpSgsKFqRSB0yDHUyVJpoPt7te8xWQU1U9avbf/waWemHTTlG8201j4UIg+FgAAGJCCVi8JicmWf/7SMQegAyof3FUYwACuLIs1x6wACsJoUYtKhcTm0v3otYATqHOWKSo13omv4KnetM3v9IDB9rwiJ/1MWdC2oIALF3EDEwQRLiGJ1RqRVDjUzLVEKxDzERJqSR0+KI8ncn2HsZrkodpSSjw3wVDcBOGxuUgORwO0EFBtpM8nhqOQSS5VpqmkbpQbGjeN8SocHQCUZDoMiW/LzQ1qT7WwfYyWprH7NhucTDoJZHIMmGbNFrZmDbRvip2VXx+NxJJB61WGp+CuEueDaa7i/3S2uP///r21CMb0ELBEEAIty1AXXzH/SEWrFQlcgRKB+7oEFFOVM0EUKaOCp50G//7SMQIAAzZNXNckoABk4vu9oxgAFLWhbaj3EhlWESHHFCZ1VdVVhVnPaQQZTk3dOQpyFfMezs1HJ/daK6bJujLbssjHnko+y/Vzv2qT8g4TFH/UAy7wQLeoU4oYaGPQXxr/JoWfISFVO3PrBTc7UKZSScxYgiLoMBnDTAlICIF05u7J5xAw0LestbY92kYgWmQN3UAXExEKCjYoIEkBOAyFMBsxlYOGUlxALAAmKgRLxYMqKcv158wbVbb0Ghr7/xztwU/6YDUo6ZNY1DfLW91EmsGAnCAMQx1ATlJoUq5nJeiO9pFbfSycPIFRXRWvnUZKTyxJSonj2RyM//7SMQVgBJR32i49YABwaDtQx6AAM1NiLsOQfx9HoklIoFq7iOSnFqCmcr6MUjpMtzjzVEZp1z31y53nDiRvtX02KRDHOR4fxFd//sOQmmxySrIutJeqc72/LviI7/+b6lb5Ydj4nr453t/93//9X9/////9+yOlYpPc3jTkVR9hzg705pGHgpVLbcTMCjCH9iwLmYgF54MlgGFZvFzzwSHCGGCqEFal1aJUPA2IDxlKsF2RPVJQdYx+Jhbh1idEqe580q0GbDxNfDbNC1M/9X/1i5cwOCIYXxZ5ViTn5oOFTbdkVEWdEp3u/oTMMG//foItYZUfwYjyJxNPv/7SMQHgA7E73U4xAABn5evN5IwAIPUPODsyxyxzdWg+BoprA+HYoLD3dbkP3kVKEZSBZj3YyT2tiyShUlTkGZ1JGWLpRONmbT2pYGPL3Xvf93aJLx/yv6n5ePeTKvaoJBth7a10o78uAV2ye4jt5D7OVLitwrc58RSzIpU4pq2wQkm5S4KiQkNsJirWkzzZrvEIPKBYU3NRTELUAYtVBGdPMGS5N87DWGRTJnU3Nyme/l99RYeBzFuwYZ4LDJw82a2rftvewQuBAa18VwAPltDR6l4kPKpFrY+3N5YkzAArHetKCU1MpCEEGm5R4GTRdNRKmn4SGiHKpJq1f/7SMQMAAx5MXmkjFKBkh1vdMGWYEybLZIig6Eudikw2FUAYSt2ou2rs8UMYyhZUFBejzIY8E/Q7v/qzDY70CG/5BKn/l/kRzmBAFxQHdQr0X9/fEjB0hd39YfDlv+2K7FLnZ5mgkolbAkPFpNEobs0iVKmnXKtw1i+qwdmYFr50EYlt1Zgky0IinWrLdj2znMiJqqamqTPoZQ6O/vvQp0aJGRBKxwmadxFqluJYKuzfT/S2ReVFBpMBCU5/4+VESqXkv7aKhazQAAIRUSaAswSKqIot43tli7PKyG+NspPJhS33cwolUSWC1mc2asrN0S7shnU47bNM7zZnf/7SMQbAAyM/3NEmEuBkaRu9MGKYN79Ne9pnK/qX2d3dDAh7d7wOhAQ2qHln6h7/xR3i72bt3ptFBFi40yy2rFiRkRgNrfyFEopt2T8fuPTRhbFGpZOxrEcS4UVqMNPTMCFTq21AT05GMHSI3qrChtESdSBj0TipN3zX8hEKt6rSiJ69bEtrohFNd7/Ot3UKjFgaTkVIrkPw6S+jcxLzCacsNN/e7t+Roknb2SAEkleuxXwSDpcvSItqax4lFPEwDJrtr0iQMFXYUKP/JESaO9tNmbNvtuVe9B0WDTmSSQaFRYQum3TZ9topTetBhzEpHIMIF3u4Ndawn/+G//7SMQqAAygj3WnpGHBjJZtGPMYoKGG2pQYoUKUDHhXjqnf4aURgwAADP0SIC2ypMnaCDIF2cEIkdssDFnnnpscKYem2GgVp6UUUyQkDcsDB5Uaosnf927UdS10yeW8IRuxcRGQYQcD6iCROIBOUBQuaCZ8yBKagOpbBK7Nr2IBDVR//T/n39K31YFElowSAS3MmDIsoDAgaXPqE2xRyaJZqIm+PXYASu74+uqkDIDZAepEwYOnntAxEcb60hZki6kUYGK8+IE5tiw3KoCARICcEbthQFyD0QeFLvF0C7HS+FgGz/qNqY0QvHDX0XxOz6WklHWwUSS1KqBQhP/7SMQ5AAzYcXWkmGOBhowutJSMuJSVCjPxaZmkhe4nECJjRQm9M0FJYoy+AGQN4SZxaaCTcmQPgAu4PNBxYcpuQBHhTXHsQ+yp/CIjeXtNxGetxqVf2dN+uQWDius0U5xnnRj0F1O2a/ap6kolJEQIoDpSEIy0Ac2JZEjJMLLoNt6A9hA6Oggi4BhFOg4DFEiYcO2gcFTxyPWsTuaVvQ0FouoaA4ReefVoxMGRixUqKix9qhcIhwPIIH+LI8zcZZz88neIXKEzq1Wvb1u537lb3dSEieurkkucvVSNlhKA5LUhiZAHMTY8hB5BIwn5OzStmSrz6x6BoZdGdP/7SMRIAAzclXWGJGUhmhsvdJMM/A81uXKsvUNcjSGXuRoToZGWiMro/k1zQ8gQCLPIkg5/F0GWJotOr3JoxH1UuF3UEaoxd1fZ+zA1buSHRjXVAApQlEoFSIZHg4IDkC8LONIJBJK0EUnQWi1xjfYc6auLg9pSQaVzFob4NSUTKRWZMoAgWQhI0OhFVepoQDYJioEMqJuSviyQjHivEx2wHxU43qMpCJo/a7r/8h1dabdA9jwBMIIAQDVUFIUDg+YCwBhJchSn9SaU7mLlKfwToDDAymqH6IHhr8VWHIdTKBr/WpUjvk8RyPPdCzUchYLBtILC3V9ur4kNGv/7SMRUgAw4fXNEmMAhmZgt6JMMsHg0G0e6suCYJiqG/1N8z/5kKmTJl1YqZCuAhojcGQGqQMktcZSRQbxRoY6yJxhBBUJLPUmQ3ehdonGg4wIpxw5PAoJUyXOhmqrEdij1wbUXNRfCF3+iIzqSdmUxHahUL9CYdLDJ6WBe+PYK1hkJpNEg8TKL/mbGBGf16jPLs6hUzqBCqIPKAAwEgEAAkF2Q0EC6NxaxKs2Ti9uH2ui13hq5AQK2M2a8l3UiyDA80OntT+Z3OfSbUzUxACG1l4aofIWTGX+a9RxDFkOC39FrrqAo/QdfX/qEwSeG9TcQpqb+WLA2ESLosf/7SMRjgAzE8XmjDFLhj54udJMNKP8sAQYrG2QQUEE91DqAiDRlwTDwp3IwdzJOJRszh1PbuoAFFaNdyB71jC5spcem7VYf0vLNVWpQxqgleWJhpDpWjaDp4NNFRjQZsOiWeGCZ7u0epEecRu8qrr10qdz2IzB46PGnanz0lPAIFSkAAFNOdQoJ3ERMRIopDMagTQCjRxK33cKsKHLdwQJqKbhJRYhnpS7DFoRFW4iFSzKcjgyRzZr8gIMEiDTIAE58oKscsEHCguaApFpyLv0KEsXHrgSD6c2lfRk5xOro/KfvT74EWUAAQQXyknG4ctn5zE1VdM0BSJrZrP/7SMRyAAzUqXmkmGkhmJbuNJMMuNT1o01I4XeJh6REiRfaWRPVQ4xHMWeuFVLGMyQpghT/Vi+q+x5mzMx1jVWNQsCqEplTQaQMEyBFGag6rN07ZvJFf/Ebayw+zI7f0GNP+wApOMAEgtuXsC8opCmhpz92EzGsrls7ImiTiSS+U2pkASF5jFFW5ZeoGFViLwiTvu44skcOcDQin/945AgRIGBecBc0L0JAGYEwlE7TdLbTE4g8l6xICKyYOkP8layuD5+65f0/qL0HAAJJV9g/HgRzE5MTsQ/BuA8Nrt4dJ7LoDBVGoeLst21r8VGSZqScSARIux7K0KASSf/7SMR/AAyoyW1GJGnBmZWt9MMNoGJvLqjat2d9OEShSYgIefdvMNAyUJtHICrZsVlflKRVykjxrYo+5mr6kNECbnjfqY36xElJZUQCk23TqQlZBsmP1AKBmUMIn2ixJDOM1gUDxuJohXRX3OREQmrxKLkZCdyV6Wfb/OHhE//ttYOLiRJH/rl9f/cpN+qRDW8lrz1fRP7+CCNUmO4z8Tv/7P/7Qyo4AkBAApKT5k1GIqGAUQIWzDLKbbUlCBYCEKOy5k1uFnK3aSBQNSpQEh/RUlovrNEl+L1W3pQHEAXCgoRD4o4Skjk28uJyphP9YKjAomOkiLwVBpmwaP/7SMSMgAzAjWrmJMtBd6eu6JMMopTL5uSyvPcGzv/Uerd/4hDUOwCUk7mB4dB9skHRwx5YIy8eApJ6JU7jR+dSnIQ6IEwCj7+ScMJlE4TKQ8Fdu91iZ0thbnH+u7F8frCSbbhEiHCX2ZaZGQoNVSZk0OgYvhxvszUzYPT8xtQB1HOLO//rRvnayApREQAASnM2I1ggENxebmgLARObZxqlyi5o6MAiTkrU4B+SSaRVEk4fsiG1YZScIRogQJissLwif3uLgBomByp3T94qrBRtwaf3dh8es48sdrPjo65Mo2UAZN1Zr+O4In0PkGAb4q/5pMp4sQ3oLmtRHv/7SMSeAAy0hW1GJMOBmRptnMMOWmKti/Zg9GXRaZIwOG1leqXdLLNIKKBciFJMuoTrvkpaNAzrzyPLr946stDHInb2MdN7aUaqXZGpa3SmaAKwKofKh1ifAREFgdRnioGHrFk8FYNbnhy41iwaABSTkRIqWMMc/F2tTqN68cxIA6BdEZhBJCULkQpI0IJh8xmzDDai5wqPEDLcCi8NnIrVo9l/cpJIaWqZqVBAzQLpYIu+p1ORD03rywKF9tgkUDwOnrVmsB2BECO4gXYFgRON5etFT/To9n+0CEUASm3NoA2wmJkMtfEXS0uT5GkCJ6mO3CVhtviVIxl6Uf/7SMSrgMzQb2rmJGfRih6swPSJerJyjjAVYnctmg1KQJPFQ3MQtu7NLNFr7HCBUR6iS+zsVUo5CLiACghx6vd2I6XziAs+7I92Rr2TtDicjet8iBwqCrcjOo92F5wEGhAcw44ugmJufagpRSY9qmYl0OTrP/RhqyqKaWQSUSXQOJ8RNik8ybJnqoHI+tLon7I9M4rCKNhnaT1SOybTVgqoqnJKe0xmzSxJNhR11OCrdOgRm1E5AKKmGIbFvIOXmQEYwSYUUXpOY5C/B7DO/X6Uq7MCJ6aD2Pw3CgS4Y2T+97+207fcbi3+pm/TbbaK6zWLpHVaxlfMzP3n2P/7SMS6gA1412RnpGvSFbut6MMVu3KUkdHjFWcnyxf6GRxAWJDyqxtpwqQ0N1JYM2Wi+j1iJfAWBLY1fg0AeF9q5g1Fyt//yhDnEBQAAACZnxFPw+SeltaGtKabID6dxhS4gvFE3TTVyrYhGBUbRl1dN2oZPHi7OntmsmNasjRdl0z9Jlqrsbl3VA7g1EEXiJrJIJ7lq5aGC95lpDpHSFiOZrjrxySCiz6mf/mrUhin9YwGJOJxJRsMZMxrrLcrWzVelrzatV/vRv3PBwHC8/zc2W2a3YR5MUJZjgcI00qhm9ElPSInPZmFGlGlbykZurMMCCwR///0Fob////7SMS1ABcmAXdEsP764MDsnPYaef////2uKQbqAIAANXyziRGgD/vwRBjCRTkKVS2VyjNhUNU6qVk3ssjxDGFVHaJiE7ROYXnNubYImQz4rA7V3g1s2xbxXTU81Z840qiFQ+zqFGUxLWgv4FkyXeE8I467LofYxqxYPmVRXOsYIJwhD7GHB6NEWr/Pbt3lgdKD16YSh6l2ZEsKiox9qtUZ6Zv/muTov1vm7rvr5zh5qxLQzX8M0NK/zUr9x3fP/qIQqKgmdllu/qUIgB6BjMjMwA6wDCQdZUwERUHCaBgkWQTtJyfiYpn2fi6hKV3KYafR8GLLzFtDKJiOQ//7SMRvgxWlx1ZsPQ3CtSkpQaYLkPIYjWUTkIOETCezqVcrFFuntwxP0yb9edkc/utbHABEM1bm4alMazfVYFWl52XV4zpo5jtemy49djWHKqWlSKMcg8Ea0Vuxe7f00OImEeKNS2WPE1QwwmjZhhjhZjm56orPZPcysvypghImIhKVrGAF4FcwwJnkV/oFwhUBAADBjxKYrlegj1SVKpTDIfLAQcmqlAS638nIfygTLK/2BXOk0htu1B8ElFtq82q22sLMIG/gv9G6HNeWk6nmyckeXEk+4JVA6Lx6PY8GJXEKcrItnj+HuP9QPJClkkYt/OHEAMO5d+MQ7P/7SMQ1ghMNr1LsvLUCb6EpRawmmIL0UaDOKiASPJIkaRDOzGdfcXUQOT6/IrVDopRbHod/ZfytT/+rgKHR3///wmERZI/pcGjTWKjQjzBljWlUghQiXcMCIGgbEkdU6lBV0Oy87+RGWLLTqcOmaS79M5A9whiJQa/ERzkkoiYAJDLkxftWlhjcEV27WKdrUtksppKbCoksLksZTvJXazpbeTYmQzvBEPx2Xyr/SPvm7nkg+JnRR3/cZf+K0UC7dYUo11n3K34koYOnAGdQaInCrlr/8bbV5rXOCEiKB5UADJS5KcOVB4F06EAlE54vQ6q9HurN5FX/ossa8v/7SMQOgw/BA1hsPHUBzyErjYehuCsxGk7OUmEy0QmhO095/LGbZCZ2RH3f+9pGHeFLb5n1qEvCpm1nc2JdYxk29bewt5np96gMkLV0+6YWV4Jprz/39+LYjdbE6ZCTIwcakLqrLPc9OT9JpvEEXccV///9jesKDtTBmIZh0xV8JZGptIm2YlQtCjL/zb+IzPZdxZEpaak85nBYzOG4XjbtzugLTJvVNWf6VUeCiMZy9gQ4RdCsr/T/516qyvACni5CsSiuHZk61UBFPaXS6cct3Nq8qvbO5Nd43rZRtcTyX07umVEfuSF1qWQe+KhaKcXjFbh+pZcuF2vLm//7SMQJAA61m3FHrFUx1x+saYYtepWVLd5sRIcPbEhLBNGrczispL8dXA22L/ZEM3CBWKQEz20vbRoO4Lfz/PoEL4+SuVwcVXm1d7Zt5y1eWjulrXVEK7msOQI5SwzXkVFp/1U6////v+VqIKdW+x+iCpH/Qj/7v0AghAGhEnI9RfuJEhInCVaZQ0iimZJRNR1FAZtuspo7U+uBYG2fP1390Ri4IgyOTxtEftk/18KL7w/SNcJ4cv+v/cQ/nyK946YPOTtyzXlUQxCv+OZfVVF9xPt6Xc+kTgAxiHK6At+r8ltxKmk2sl+zf//69inKAACIiISGRVyZEsqhN//7SMQGgA4s82WnrFUh05+rqYepuEoeypake2l9UErXHpNtWYY4UdHz4iWoNA1Mzz1/gmsFVdMjc8jMaQRy/irIoWi/+atyI7n6w9jtIp79FOazytFhmZ+8hL3poZ6K4IKgYEWCaPWaaYe2B1f/6jC4Fyv/tZ/1//3ggEIGhUpwvEHMbKMRf55igcEoFtDijEYg+kXcZZIEsCK1szlnO9BRKnwNarJTWTGcCVpW8aO91SR34Bd77rHfYaihKz7xnFsUr9GpigFt06SpuWNlzH+5h6H0NpaupY4w9iE4rQoxa3iAqP//2uTUUGXh7+XqAAXgFmtuhsI7RbFc2v/7SMQGgA4VBWlHtHNR0zCs6PWLSqqOyTtUOCxeI5P1O1ucq7Vm4DvFxqHqpkBEkTdX5RNCSDkJVEitBIEOIl0P1uZFaDhYkuOIg6y+gTCUlA0LpuXimc8/Bx6auUPbgs3YWNi8MPRtQVEqZLYMPf//0LU4i4r+kIBAkqCjE5aig63ggioWC0oYCtTqqnjvVKqGaWtrZTVbYzcO53C//rrWFXGXF6/33vx74R0T41jOBphB1cd/1g13Iip371ZPFebUiU05X4dvJTajqachQBEdjOt0Wa6KyW3c9f/////+osokaxX10/y5TT/+onUAgQDKmEBkVpQvtPCsrf/7SMQHAg34uVzsPWvBz6krzYWOoK+1G/7NH8Rb9sVLLHhUkitzLC8t7BrI99PrEH59ScWUSw/iS3rNrFOpf/iualmDMyT3LVPsKQRKzI+0rXYc9OV1TcKxcLNE4ocHUjnOlxaNMC766lwQMAbfc+QKO/maJ6u4AAlShsIcR0SommlytT1tFeeERmpLabKf3zd7OtD+WdP3rGnPzrwvbFHMAftEVsc8W6pxCPb1NNgtHCMpHt1P5QErJWqGmy+6YZA7Wun6iEogVsb4o0Ln89BjCH+ede5fopH7FIglEIjouAiWjUh5WzRvoGoEEgv9uIaxKU23Z0Ny7fQWK//7SMQIgw6li2ZnsE/Bzp9tCPYN+EGPPN6WzWnz92zC8gFHDyuNx1pRJDW1a2p8T01jXpLxLkrhPFfIle5398y8bv9lGT1flb4wV2L5t5/UlftQQRn3bclfd7XX70/0IqMl2cZg+ipJf1/q50IVFe8wUcPnDnFevZUAAGKYim1JKp233evI/r/jEfO+qwcG0yGvKhkqfjOFY6LPv2stPqIvbc9SubYJj8Q9B6JQ+EUhlosLt6b5vdpkhufx81efZQjsuM709ud+ej92rcDsnBDyxccwBEbYVSmghC3kIEPphFlcHAIcLhFJgo3/solukSBSblLofeXipRNpeP/7SMQHgAxVM3VGGGfRlJns3PWJ8nCNEkPp8pQChJL5ndlsRg46G+ARiws5sKb4k0POOAl8n/KI/b6fdmYjpVVVYCNv9Zm1vt82Y6Trn/7VeeankXNwESsSLnTuJeGqFKYHU///4h9cqDgEFEqWgdkAvxeMnTOoWR+i3zC8eyNpmz0zKqf2VB1C6bUfknG0299Xxfjvlhfkp2IZZzLJ5qtAizjPGqUSGUr2dlZH8EcsKXrQq/Vp0ooTvfO+rUlAlcXPf9Kr/1uXe+j1KkJeQsAAyk6ijvlRZS1D7Smi4wPvLPQQY/tWmTll6YIAy/k59RdFH+6oD085j7QVM//7SMQXAA2l32bnsOXRvCstHPMc6uy88EsqojilRwuqmCI6HmkGV/igjLevul+e2jETjJi3L9dbU2t+b/+imr/q1Nv//6v////MJg+DyeRDzYhe14BAAWk5WsQKcu5ccIbwdOxRSg9tS5gnC/m8Gu38Mxs1vU3BRqeCpdXzWuqBUAQw4XgPIxWPsOTS7JzjrqrThItZzEyaHD5V33Wz0Rke9aNXQ7Uu7M+1TZ+fu0fPaunaVYfV/k9/8MOh0N+s0HMGidUBQALSSi5FIih3lV8RtOxf527DRBJaXReMmN+FRr387qnL5IP45bVXGCHX1xIhkND7l3PbmAZZLv/7SMQcAA1872bnsWMRsCstHMWKckzh9YnsQKHLX2zlkS8/FFY0z772bb5ZrLYHTahUJiIs6vYfD02VeZ/+n///xGKLGFvy9FBBgCWk3C8AlgLwaKg1ZoXmF8UTcTv7/VTmR3a0QmQ3f8NrLNY/X/9PgByQ99vmRaEqo9N/utoNvYXHjZyo1Q2/TbxMW7ovvKQ5Fbt3TrqT0Toxm3r5Hpb83VLSp2KXaRMEVFq+h3///Bh3+xQFNJtyIpxJu808hIDKFNSEndOTGTxP0IRxnYpKGch9a2eol5Ug9vSsFApfZMmivUtei7zo7HcyMk1lQ6oHFpuaWMS+85GGqP/7SMQjgA3NMX+ktLNxmx1s6PSs8FhnWrsTjWHujl7qMzkRy10/xsSBMxFXTQ2H60p9+du+j9X5DldqvaAIMoIULtDaMQvpUpxpOZQqtBVtA+FoF4qWkwEGZe2gPNMsV1V1mjSeW3GyrqmWAOdf/5iF21ovd0yYBmtlWeIhnV0+quM9czCEeY11+67bxqNNEKWCcyx7U+F0nQ742Yyw9fY/o/dVAGAY2JIBRHYLuL0OhfRo2kyfqXhpmCxLbHaK4QjOQ2I2M3uRlybM+nrn5V9iQrWP87pu1dBIUv86p9sJX4ptrp/v5wo/mnswClrNKjWi8uGkQ5UGSd7vr//7SMQsAA3Q717HoVwByqFwdJauns+ODBK5O1IyWTsFWf4ozcm86c9afUGAi43JI2pEk53kTLl1WBDWvY2ZT3GakCxMlOV8Zb8l6SFZxxiFNtPbWH5XVXBzGRqZE0orMS8YJl0LktUnzzBSHw7Ew9m5aIW9y3kUv9vX8x9Qf3vbXTp3s1VHsc9rrPfy5zCiEnGC07dYrqMKR3kO73/LKgAYClJQOClUBPVlFxAGaLkiAkeXWm3GX0C8li6gzm7UcgpkTscS0nrpXuDrIP1uLaiZk08ndBR0OBbmimkgMkzTP03Psx8uIGtZqznSE3b+kspKFptVA1C+ss4ilf/7SMQugw3s72RnpafBoJ3siPYheAEWHSA4aUF/Zf/V1O/f1LuL/SAQDQgW5GUJD0fyeVB+wmBn0/W/EylLNvQzpGta1CK6m3RUrav6ucKbB9972ytr0Cl/5/77gJm8DTG04EgNahByK1DTd0KQWGrZc5ccjAZr5/r4ySTICkZkLn/q/uQp6f+36Xd31+q++gIBAAO72RAL7wcQ6eroWJfYibswQp74m0emLWRksO7q0sksiJb1tsB1fNXsIz69JPHidkmhYfUlUzj74l6shV0FAa2uZfbYtYpLEgEVMhgcZFTm93se5G/vFko9f6K/+ix3xUEAwAGauoLkEv/7SMQ2AAxo728mIO/BjJntpMMdaHJYDmBpWtL1ETpIHSwFipvKUUWh/dla6mWg846y0rZAJkHv2GUshFCjIYVKK6WcVsu5iMzrtd5gHByVOEnLBPMDiawKXQm5BZCS1zG670Bbs/j0q/Z7//ej/bUIAX4OhXGxYMx2PjlbCeqasu2WJ4Ii6mRTJEoCVOEeaSE1lGIjyEkd1E5Q20CAXrruCG34WWWOw0vboUWe1fExZHTcWfsJF4+H/ivzlBtI9W+GHKLvWpy8v3relMfT/jdlS7LN6wOJQAAp4CYkDJeC5UpBz9JCdhEqStmy5l8lXRO09C1FHONKPmonj//7SMRGAAyg72qmGRDBdpot5JQN6IDGsSk7H3g1UuwX7pwG0P/vS4fDuCGz+g2weg8KAVBaNexJE9HBS5rKO3Jf//R9PuAsVuna/2qByyRqMgIxypQBXcRWPoFj7GbBDX7ZPfBH1q193LM3XatiRq2mpwhGCTPs73YxdObs5xIFMvRUQytMh0OJ/+4USpUE8SPuvAzpIKkSotpiKoaytjR7KH57Rkj8aK2SjV1Q9btT6yAQCYmAEU293k0mEYgZoaggRIdXzWxEg9e4WGr/dyCEQhB6cZ/97Rf/2rByYyMsu92E9AxgtxSTesH2lCFrkHIcNjwlrTz1tZatYf/7SMRYAAyg622mHFSBlxKrdJGZ0KlZ1M9/q7cO88dqfgyNBY0eIyIdE1Z1EXo4am0jE44Umk5BorNL3ag2aOr+il+yXeyMk5hCyxAuU8S3zoIj1FmgNgQeMZX9SaWZJ8vYKilRCwraODaI0sSnw81pnu2IVCu99pkzCnvf/XiutanRVBKKMFF8RIX1SoxuBa///WMAYAAVaKuVC9LiUPRF0BGaMpnFb0yHBX4u+ehxkCYDY7W43cfeVSB42ZMlb9jzUFsizy3DapgMPvxuMRubd9wBxGQ8jB7oVglrXX6t3Xo8aEh3k6PWMWGFaJHbU2CrBUKapzZp3Tl7N//7SMRmAAyJE2+mJE3yLqIrHJwxqAUODy0W5lGG8yfL6CWF7ll7/Hh3BF7FgG+ioz//////0fv/KY0mkkUCS3BvzGXT+0E+hDrLMPqnuSW/vtzYXfLPBgMjX7Rb3KsIhIW4g17XT4bMqjzsMZA+0q3kFHIRkOjN0t6MrMiChz6f/////////////7yMkpxx6NMUy2IIMS7sxEDhRBSFOemV/q+pR0AEp61zLplu2L8GHxDzuH6ctmSecLlD1Bpsw7Zv3XydK184q5ZnY4kJDAS0WufPn07UU4qhfS40PKYMQylLRHUrRcWqgcGlTTIf////+z/0ctW9P/3////7SMRhgA0x+XujDLSZqzguqGKLi/9jOyKJUAFrq/966B39Zt9mFYk0CiiAAiRKsXRI4izAWIhRSwu1sUSGdA6mZl1Gvarl82pwJiF18PWrelfClrdUKICiTG9/KhugVis5qVOIfKUv+/dZFQz///////////7f//+6GcKxWfKMa4GmihNa3HiJYlr6Y0gAigCElNdxsi0KAlQrIpsWRoWtaWRbQFcroP7EnZBdwNSUjPXMTV0NSsggjtVWOHn7lWyoZ6KnOVuXo6cilkkU2dv//////Zf///0//9uRWd3ZHZXNsZy2HDTCUNEYa9Zza/Qq0aQLTROv42kIH//7SMRqgAypyWukjFZRk7ptNPSUcmazYu9ta5b4b6Zm1Bam96pp+lrfe68S7SSJef/2fyYmOXXrxS2p4WWNzTQU4KS//+ZzbZl0Fa2dWWpzjjMpzoFLplb////////7+v//U7KcWhTEEGY4mlGZUihTJJSNsHEAaSQASsK0yIWE4nkJSZdoD0KbPsby1yT8SSAQl1JZe702ktqlqnDwk6IuqCxy2vltuezv3RKMZW5CAIERgtoUtv5f///+vq//RvkqRGvVvb50nljA4NdkEgnGyvavOiS2osZoz8/KSdc+MFL/sFY+bJK8hoYa8VubZBBKq7EoXiGFWrxdkf/7SMR4gAx1qWuHmFFxhbOraJMWG9mSBxs9sZFCfl5cx8k6SGVOoatHFZWFcZOUUFbYyf/qb5///r9/1/+r//6q7ONMjDtYwE7IigMgwVGr2lpstBIJycWPU2fjWacLDuESPCwWS94S+3MKhjS+21b47SXW5bR/mV+DynG0fhz9e1W3/RlDmASmcjs3//qV6sGR2emipuvIrqlGrI+3Rep/8kk6lHYMdihRKqFjdQClNuKi2kGczIH2hZ1ocq5zyPZnfHOfsymg3g+gM6tLTAoHCWvLrWaHNv963SiEHkevWzfs1jNJVT5Z0+3RmIBBo5nIODoqJCytZOnLX//7SMSJgAwVl2MmGFG5jzDrJMMJv0POk2aVn/qz6O336t9Ub/VBVWEROKUVAACZrAxBqAWpkxFam0E3C5LhSl9US8WQIijB0oYIlGC/PyD6yasLilWstlIZCcVfmhMooMxnZSkeqVY6Hv3/38wM1V3WqGEJ9kHhVzqoSCrhCtyUtgwQsoX6CYjVbKhI8hUEkuQCQfRL0OEJMhhOaodhCz7Yk0olEv0ft8Rr0qYM2yJklItiyn1+jQblXOtIEXJsJs5k+fg0PQMKRsz57oECKjupTPuM8hCFQrynrU6LmBD/Q/0tn0RvN8jTvRBjBcuT9sfGAAElAqoSyYiGIP/7SMSagQydcUxnmLFJhZjo3PSNqOS0GAFEhAVEcDQMJCkKgD9PtHu4D5XrpDDrkYgYJXmSQTvQTAqDufqyFu02JOmme5/z0V/efM+efuoEwQ9FDgW/FIcBd1VazKjwvV84jVfKhcmcKwEPAAEtAgFEFIkQILMKibVeil6K6jj6Nfflkjpxl9SVzihIgSFIVQSLlESBu0EeVIGVVLOxk3OcZacbW23fw7KfVauSd4mFBqsR6O/b7bKMdDoyLU1VSzl1oZPV/tMq06UHkFwyGXeuAQJKcoGAkRRF3VC3Ffh04MhEutv/PwBJ6WKwJORSfnZyWy+PVIM5CCoh2v/7SMSqgwyBT0pnmFLZgBXoTYeZICh8ZpngShWRFOpXNOrymcQisYWMBBkOev9L8203PfjU+PP9+nrn3P+nyyfnxDT6CY0gS9ZyYFUEBXcB6kQBoreLng1G2SsNQsAMnHkfx5scrD0RC42ci42Tvwvq8d5VSCI9qs85hbE4m5kldFIOdaJD5T2WMM5lZkBdkl6u+jTGI6K6GsSpX0sVKKT/qsiqio8e4c5xLw9v0gDWEGIHCizGV/VCAICor4vjJY1Kpp7VYITBIlE4rhmcDwJKcr6e3H1n1H+ozG/g5adw0vhy3vIbn68jg+9XIWRSqOyTZA131oQrqbkOjP/7SMS8AAy5OUJsJK9BiCbpXYGiesmiM+nVtskjLm9UM6E+/R3FGR6PpQoACXcCbLdqbSMqiZGyNPRfqZ7Q2QQLUd1k8tf8KGRUheYFRci5O2k6ow2f07p6FKUyB1ksOFzeC6fM/fyShAm4ID3/+ECygTKoREfU7LIxH6MZMH3RzxWMdBoLmN95etJSsEFOQBdmSDQRw1EAXw8kGWIpmclh9J9mQhzQClgLAkaEgeLmjmJGE07ycDFu3g7pGIbQvpF51BIsUuT7fplWzNjMs5Znu1LBCV6xVypKRLcwl+k3p6uZEW5vWKpQoJ88LiP2IVUAApUBnoIYA55bwP/7SMTLgww9JURsMKmBjiZoCYYV6gNsHMlUoPEpgEkGBuCmElgis2zBV2I4O3A88Co/FgrpR7DlSOhWODEmEs/N2i+yzWqZMy4ax0TxCC55/i5271ngHrFexgiLXZVoWQkzYy//Gqsy4Rg1ACREFXzyOl8W2rHGZtbyrRKOHMY90wWToEQLmBcAsIpAwoOSF1AxJE4KnjaIcaRMZgv2KgCHhXLSYPFK8+Slt4sOmZsugaKWoJ29ja/8sewx9Q/9pO4aTXctRLdvsy8ds3qEgPiMe3r83+y2ZwuNSIhSGTsoXnUHUqixASFwfJSOQUwWoMJFFQACnAGyDKTANP/7SMTcAwwxA0ZsJG7Bj6WpDPMOGnBHJHdh4gTKwjcOAY6kVijRGlKYL2Qufx3nfDANikVEY0hUGwEEwlIIqiELIXMOBQw0Mo0S5MhiKijW/Zbv2RZtaO7BWc98801V/br5nqebfQr1lb22hMifyEAUioNLCoIr420e7KFXmogCCxjrL4BeJ3FVEdwYsNqAiGfhOkvQHGS0TCGhJDw4wcocsM3qk4VLnFaFcLmiIYozSB4xJJWXpaldL4CCd9VutsaJGQOlL4IdsXMCX5U46Dcnw8Fq5elpaxxsztX66Cbr7V4B3ChwNCm4d5k5XEV+P+0djb/1z/2qAAClAf/7SMTsg48IvThssREBwBznjYYN8I2FwBAsYDpmrsJJkUG4gOQkcnQbCMCyPknaHpNnVZ5D5YTPIpJr54K9eU7LZhlePIzVRxklOt3Jd7epkmxT9Pk7Hlc5WVjY9a6Z6TpgxUlrpxtaXBAEBhOONw0KkVPDBhSDo06VfPxvIOeTbBPU0Ki8cKIFiU0eUFi2PGmyJPGKI9xEYXtLnozIOJehAkrZXOwNZkj+OatWzB0seOSvlL4jDeLSXHDwhNEImSXGBA9YpiE6QWLmUJ11GBZ0rD4Jm4rXudKlKOVHrzP8/vRQWegPAQycueLhtRtWVCeiMOaHpYmUc9cAAv/7SMTrg87o9TxsJHGBz5dnAYYiUd0BsgEGczLVMBB1ggaHMNDQEdQxN1mUrUoZcpq7UlZnIIMHUeSWFpcNQ6Nyy1poChHLSGeF4yOOXKD9equvx5slZS8Ld5gsjgJ0ONmcpaKglGeZiWbPY1rHZ3I80172V1dAxu9vft/sP+rBEUBr0pWiTAASlATuLyj+KNAEVhwVKQ1VrSZS3EIZEO3ybyQrLGewAyt5V2MQbR1G0gkeXAbtnI5ldKOgZGC9hS0ludFp3YTozW3OK6X3007us4DpE23yZ3vrMBptHstRbyA9AGhYI0BbdLCJoBjop9pc7iVaJvU+HwAApf/7SMTpA43gnTpsvMnB55lmyZSayAIKAoghjUPMiUaVADIlGXIaUqqrokIownC5jcLeZqrhF9MpTqw8aEpcz/sr1Kj8kCfI9ohLnGzpEiRttlTlqM6ygkJUrQtTXx8W0129fS2JQTaB0lkqqjzJZ4xqFFUiwEPkh7Gin6C978hyfaVAAKkAgMxYI5YIRpDMnC56cBiRoUFjIYDAou9LQCIQs8WJl82Yr9mIu2VNambnGINao8Nanph+oPQwAayXKsvJF5ZQ1bqHC1AqRwXogwbTqMmz20/V39NvqHYW5goHhPMoq8Iulsh2/ds5oZ+GoMRuUVGoWf8zzVQu+v/7SMToAw55PzpsMFEByRZnDZYaWHKKAACsAQ7hgMNGF9hJUEAgshQ5McAQJt2dQYnClcv5cygcPuKpsy8OQaREQd/odRkA8PiEeWH6BGLh2hjGo1XJMRIlEcdac7jG2Qp/3qIvpW+t3tjzXdW2eWpNnlsfMzlb1buaU5UFOvBvLHCDN3JWgl8I3gIhZnBRjwYUVmxjmJBgIGIEpEHSgFhBoQwGDg4GDh7XF1oJBoJGm3VjbEqkuhlcNqzKoLBQUzuwcIgbiwRmD84Z1acQH5GK1OLScQdOL6jdguyuhaXUclpiyFRvP7DwbT+aU8uJKX+rl8zvIJz04GQ6+f/7SMTogw4InThsvStB7J9mzaYOmB62/k1CwW9SpKoABSwB2AW2AgEPS/SYzkoqIcx0A8ZxiYaz31d1kAgmRcLIiAcPD4gkIq6ZryCZw10xSQvL+XMwXY2LF0aEv6atZl9nQrG1EkrZcIQRx5/xI/4nEwHDBsIUFlRc/KLcvXBGi7+sAGgJZh6EBujCZ9AF4kYjBCN5DCExmMgR0iI6JQ8NBdQx2S5NE8MoNAKF2m5Pex5t3+bx0G+hLYY1DD/M+ZeugB0cTM5WGYlxh+VkYjU7EeLivazDp2+cMZVVZ+9/7FS5zNuteAhE9MHAK5k1WYCYYWyeGlakT/oo+//7SMTmA45FDzZtMFFB8J/mSaYOmLIa3wB/AdEP0kNeDwhk5Gkuecgxkjy0t8CAEH1kKjLjIP0xim+WwvyoG2eA6yQG6fidcD/ZTjNA3ktjTennBwZKuelHFZn8LMGIqqP5tZ19wrOVoF7bki6w47r4+Zp8+FjV9f/WcMx4Ii2VxUQgkEBQ/F1hj6aP10EAAEBJUlFZ2yWxxggADIRmpdQ/ulVOArBYy0nEoKyWpcBt1HM9Ayy/F0J/CjE4BSmXYhSEwa4Qo3g/IKCVaGHW2waXC1BG0OIs9RxMZVM50nkgIMzFCgtRpp1iUSXhodBMUy1AfyJci5KmFvGNwf/7SMTiAwx4xzpsMG9B8JXlyZww+K9P4anUmPM11V7GpEWT0uyhVLtWZz/msL/E/3vW/fGP6MCLUkKXbkrEPX1I3q3H/+c4zn4/////////tTV6Yzi00cCBdn//8yYBwVSZRmXKTEFNRTMuMTAwqqqqqqoAAJrVSEUilDkoxpYiRJhUAofSKitFA2AWAWBqKqqioqKirMzNZIcg1Fr//+VVVVf9VWvYWFhY4GlAqdiUFluq6zv//rO9X/4lDfrxF//8qdlg75UFtQNVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7SMTlgA60xTRVl4AC9y4ntzDwAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7SMS4A8rsmvpclAAAAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==';
let zwAudio = null;
SFX.zawarudo = () => {
    if (!CONFIG.sound) return;
    try {
        zwAudio = zwAudio || new Audio(ZW_SOUND);
        zwAudio.volume = 0.225;
        zwAudio.currentTime = 0;
        const pr = zwAudio.play();
        if (pr && pr.catch) pr.catch(() => { /* браузер не разрешил звук до первого нажатия */ });
    } catch (e) { /* звук не критичен */ }
};
tryResume();