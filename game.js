const SERVER_URL = 'https://' + 'blockyblock-pay-geshtalt8.msk1.amvera.tech';

const tg = window.Telegram && window.Telegram.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

// --- ВИБРАЦИЯ ---
let isVibroOn = localStorage.getItem('bb_vibro') !== 'false';

function vibrate() {
  if (!isVibroOn) return;
  if (tg && tg.HapticFeedback) {
    tg.HapticFeedback.impactOccurred('heavy');
  } else if (navigator.vibrate) {
    navigator.vibrate(40);
  }
}

function toggleVibro() {
  isVibroOn = !isVibroOn;
  localStorage.setItem('bb_vibro', isVibroOn);
  updateVibroBtn();
  vibrate();
}

function updateVibroBtn() {
  const btn = document.getElementById('vibroBtn');
  if (btn) {
    btn.textContent = isVibroOn ? '📳' : '📴';
    btn.style.opacity = isVibroOn ? '1' : '0.5';
  }
}
updateVibroBtn();
let comboStreak = 0
// --- СБАЛАНСИРОВАННЫЙ ЗВУК ---
let isSoundOn = localStorage.getItem('bb_sound') !== 'false';

function toggleSound() {
  isSoundOn = !isSoundOn;
  localStorage.setItem('bb_sound', isSoundOn);
  updateSoundBtn();
  if (isSoundOn) playSound('pick');
}

function updateSoundBtn() {
  const btn = document.getElementById('soundBtn');
  if (btn) {
    btn.textContent = isSoundOn ? '🔊' : '🔇';
    btn.style.opacity = isSoundOn ? '1' : '0.5';
  }
}
updateSoundBtn();

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playSound(type) {
  if (!isSoundOn) return;
  try {

    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

  if (type === 'pick') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(540, now + 0.045);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now); osc.stop(now + 0.05);
    } else if (type === 'place') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(105, now + 0.11);
      gain.gain.setValueAtTime(0.62, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
      osc.start(now); osc.stop(now + 0.12);
    } else if (type === 'clear') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(790, now + 0.22);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.24);
      osc.start(now); osc.stop(now + 0.24);
   } else if (type === 'combo') {
      osc.type = 'triangle';
      const step = Math.min(comboStreak, 6) * 45;
      osc.frequency.setValueAtTime(520 + step, now);
      osc.frequency.setValueAtTime(660 + step, now + 0.07);
      osc.frequency.setValueAtTime(840 + step, now + 0.14);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
      osc.start(now); osc.stop(now + 0.28);
    } else if (type === 'record') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523, now);
      osc.frequency.setValueAtTime(659, now + 0.09);
      osc.frequency.setValueAtTime(784, now + 0.18);
      osc.frequency.setValueAtTime(1046, now + 0.27);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      osc.start(now); osc.stop(now + 0.45);
    } else if (type === 'gameover') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.35);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.36);
      osc.start(now); osc.stop(now + 0.36);
    }
  } catch (e) {}
}

// --- ВСЕ СКИНЫ ПО ВОЗРАСТАНИЮ ЦЕНЫ (ОТ 0 ДО 10 ЗВЁЗД) ---
const SKINS = [
  { id: 'classic', name: 'Классика', desc: 'Яркие стандартные блоки', price: 0, bg: 'bg-classic', colors: ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'] },
  { id: 'pastel_free', name: 'Пастельный рассвет', desc: 'Нежные пастельные тона (Бесплатно)', price: 0, bg: 'bg-pastel-free', colors: ['#f9a8d4', '#fde047', '#86efac', '#93c5fd', '#d8b4fe'] },
 { id: 'pumpkins', name: 'Тыквы 🎃', desc: 'Осенний хэллоуинский стиль', price: 0, bg: 'bg-pumpkins', cellClass: 'skin-pumpkins', colors: ['#ea580c', '#d97706', '#c2410c', '#b45309'] },
  { id: 'glitter_shine', name: 'Блёстки и сияние ✨', desc: 'Переливающиеся кристаллы со светом в уголках', price: 0, bg: 'bg-glitter', glow: true, cellClass: 'skin-glitter', colors: ['#f472b6', '#38bdf8', '#a78bfa', '#34d399', '#fbbf24'] },
  { id: 'oil_paint', name: 'Масляные краски 🎨', desc: 'Объёмные художественные мазки на холсте', price: 0, bg: 'bg-oil', cellClass: 'skin-oil', colors: ['#d97706', '#0284c7', '#059669', '#dc2626', '#7c3aed'] },
  { id: 'winter_frost', name: 'Морозная сказка ❄️', desc: 'Зимний ледяной скин с морозными узорами', price: 0, bg: 'bg-frost', glow: true, cellClass: 'skin-frost', colors: ['#38bdf8', '#7dd3fc', '#bae6fd', '#0ea5e9', '#0284c7'] },
  { id: 'candy_cane', name: 'Карамельный леденец 🍭', desc: 'Новогодняя красно-белая полосатая карамель', price: 0, bg: 'bg-candy', glow: true, cellClass: 'skin-candy', colors: ['#ef4444', '#dc2626', '#f87171', '#e11d48'] },
  { id: 'waffle_crust', name: 'Хрустящая вафля 🧇', desc: 'Тёплые золотистые вафельки с клеткой', price: 0, bg: 'bg-waffle', cellClass: 'skin-waffle', colors: ['#d98a3c', '#c87629', '#e2984a', '#b8661d'] },
  { id: 'deep_cosmos', name: 'Глубокий космос 🌌', desc: 'Яркие туманности с созвездиями и планетами', price: 0, bg: 'bg-cosmos', glow: true, cellClass: 'skin-cosmos', colors: ['#4f46e5', '#7c3aed', '#2563eb', '#9333ea'] },
  { id: 'ruby', name: 'Рубиновое свечение', desc: 'Алые блоки с мягким неоновым ореолом', price: 1, bg: 'bg-ruby', glow: true, cellClass: 'skin-ruby', colors: ['#f43f5e', '#e11d48', '#be123c', '#fb7185', '#9f1239'] },
  { id: 'sapphire', name: 'Сапфировое свечение', desc: 'Сияющие синие и голубые грани', price: 1, bg: 'bg-sapphire', glow: true, colors: ['#3b82f6', '#2563eb', '#38bdf8', '#60a5fa'] },
  { id: 'amber', name: 'Янтарное свечение', desc: 'Тёплое золотое и медовое сияние', price: 1, bg: 'bg-amber', glow: true, colors: ['#f59e0b', '#d97706', '#fbbf24', '#eab308'] },
  { id: 'amethyst', name: 'Аметистовое свечение', desc: 'Фиолетовые кристаллы со свечением', price: 1, bg: 'bg-amethyst', glow: true, colors: ['#a855f7', '#9333ea', '#c084fc', '#8b5cf6'] },
  {
    id: 'watermelons', name: 'Арбузики 🍉', desc: 'Внешний и внутренний вид на каждом квадрате', price: 1, bg: 'bg-watermelons',
    colors: ['#16a34a'],
    wmVariants: [
      { bg: '#16a34a', cellClass: 'skin-wm-rind' },
      { bg: '#ff4757', cellClass: 'skin-wm-flesh' },
      { bg: '#f43f5e', cellClass: 'skin-wm-slice' }
    ]
  },

  { id: 'bricks', name: 'Кирпичная кладка 🧱', desc: 'Объёмные терракотовые кирпичи с рельефом', price: 3, bg: 'bg-bricks', brick: true, colors: ['#b91c1c', '#9a3412', '#c2410c', '#7c2d12'] },
  { id: 'neon_cyber', name: 'Киберпанк Неон ⚡', desc: 'Ультра-яркий розовый и бирюзовый неон', price: 3, bg: 'bg-neon-cyber', glow: true, colors: ['#ec4899', '#06b6d4', '#d946ef', '#38bdf8'] },
  { id: 'neon_toxic', name: 'Токсичный Неон ☢️', desc: 'Кислотно-лаймовое и электрик свечение', price: 3, bg: 'bg-neon-toxic', glow: true, colors: ['#84cc16', '#22c55e', '#eab308', '#14b8a6'] },

 { id: 'steampunk_gear', name: 'Стимпанк: Шестерёнки ⚙️', desc: 'Латунные блоки с шестерёнками и свечением', price: 4, bg: 'bg-steampunk-gear', glow: true, cellClass: 'skin-steampunk-gear', colors: ['#b45309', '#d97706', '#92400e', '#ca8a04'] },
  { id: 'steampunk_copper', name: 'Стимпанк: Паровой котёл 🔥', desc: 'Медные трубы, пар и золотые искры', price: 4, bg: 'bg-steampunk-copper', glow: true, cellClass: 'skin-steampunk-copper', colors: ['#9a3412', '#b45309', '#78350f', '#c2410c'] },

  { id: 'pastel_mint', name: 'Пастель: Мята и Лимон', desc: 'Освежающие мятно-лимонные оттенки', price: 5, bg: 'bg-pastel-mint', colors: ['#a7f3d0', '#fef08a', '#bae6fd', '#fde68a'] },
  { id: 'pastel_lavender', name: 'Пастель: Лавандовый сон', desc: 'Мягкая сирень, пудра и небесный голубой', price: 5, bg: 'bg-pastel-lavender', colors: ['#ddd6fe', '#fbcfe8', '#c7d2fe', '#f5d0fe'] },
  { id: 'pastel_peach', name: 'Пастель: Персиковый мусс', desc: 'Тёплый персик, крем и розовый кварц', price: 5, bg: 'bg-pastel-peach', colors: ['#fed7aa', '#fecdd3', '#fde68a', '#fbcfe8'] },
  { id: 'photo_puzzle', name: 'Своё фото из галереи 📸', desc: 'Картинка складывается из кубиков и сохраняется у вас', price: 5, bg: 'bg-photo-puzzle', colors: ['#3b82f6'] },

{ id: 'skeletons', name: 'Скелеты и Кости 💀', desc: 'Мрачный костяной стиль с черепами', price: 7, bg: 'bg-skeletons', cellClass: 'skin-skeletons', colors: ['#334155', '#475569', '#1e293b', '#52525b'] },
  { id: 'zombies', name: 'Зомби Апокалипсис 🧟', desc: 'Токсичные зелёные блоки заражения', price: 7, bg: 'bg-zombies', cellClass: 'skin-zombies', colors: ['#15803d', '#4d7c0f', '#047857', '#3f6212'] },

  { id: 'gothic', name: 'Тёмная Готика 🦇', desc: 'Багровый бархат, серебро, розы и летучие мыши', price: 10, bg: 'bg-gothic', glow: true, cellClass: 'skin-gothic', colors: ['#4c0519', '#1e1b4b', '#31102f', '#581c87'] }
];

// --- ЭФФЕКТЫ РАСПАДА БЛОКОВ (5–9 ЗВЁЗД) ---
const EXPLOSION_STYLES = [
  { id: 'shards', name: '💥 Классические осколки', price: 0 },
  { id: 'smoke', name: '💨 Густой дым', price: 5 },
  { id: 'water', name: '💧 Утекающая вода', price: 6 },
  { id: 'bubbles', name: '🫧 Мыльные пузыри', price: 6 },
  { id: 'hearts', name: '💖 Сердечки', price: 7 },
  { id: 'confetti', name: '🎉 Праздничное конфетти', price: 7 },
  { id: 'lightning', name: '⚡ Электрические молнии', price: 8 },
  { id: 'firework', name: '🎆 Золотой салют', price: 9 }
];

const SIZE = 8;
const SHAPES = [
  // Мелкие и базовые
  [[1]],
  [[1, 1]], [[1], [1]],
  [[1, 1, 1]], [[1], [1], [1]],
  [[1, 1], [1, 1]],

  // Длинные палки 1x4 и 1x5
  [[1, 1, 1, 1]], [[1], [1], [1], [1]],
  [[1, 1, 1, 1, 1]], [[1], [1], [1], [1], [1]],

  // Малые уголки (все 4 поворота)
  [[1, 1], [1, 0]], [[1, 1], [0, 1]],
  [[1, 0], [1, 1]], [[0, 1], [1, 1]],

  // Большие уголки 3x3 (все 4 поворота)
  [[1, 1, 1], [1, 0, 0], [1, 0, 0]],
  [[1, 1, 1], [0, 0, 1], [0, 0, 1]],
  [[1, 0, 0], [1, 0, 0], [1, 1, 1]],
  [[0, 0, 1], [0, 0, 1], [1, 1, 1]],

  // T-образные (все 4 поворота: вниз, вверх ногами, вправо, влево)
  [[1, 1, 1], [0, 1, 0]],
  [[0, 1, 0], [1, 1, 1]],
  [[1, 0], [1, 1], [1, 0]],
  [[0, 1], [1, 1], [0, 1]],

  // L-образные (все 4 поворота)
  [[1, 0], [1, 0], [1, 1]],
  [[1, 1, 1], [1, 0, 0]],
  [[1, 1], [0, 1], [0, 1]],
  [[0, 0, 1], [1, 1, 1]],

  // J-образные (все 4 поворота)
  [[0, 1], [0, 1], [1, 1]],
  [[1, 0, 0], [1, 1, 1]],
  [[1, 1], [1, 0], [1, 0]],
  [[1, 1, 1], [0, 0, 1]],

  // Зигзаги Z и S (горизонтальные и вертикальные)
  [[1, 1, 0], [0, 1, 1]],
  [[0, 1], [1, 1], [1, 0]],
  [[0, 1, 1], [1, 1, 0]],
  [[1, 0], [1, 1], [0, 1]],

  // Большой квадрат 3x3
  [[1, 1, 1], [1, 1, 1], [1, 1, 1]]
];

// --- СОСТОЯНИЕ ИГРЫ ---
let board = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
let currentPieces = [null, null, null];
let score = 0;
let bestScore = Number(localStorage.getItem('bb_best') || 0);
let stars = Number(localStorage.getItem('bb_stars') || 0);
let ownedSkins = JSON.parse(localStorage.getItem('bb_owned_skins') || '["classic","pastel_free","pumpkins"]');
let activeSkin = localStorage.getItem('bb_active_skin') || 'classic';
let ownedFx = JSON.parse(localStorage.getItem('bb_owned_fx') || '["shards"]');
let activeFx = localStorage.getItem('bb_active_fx') || 'shards';
let savedPhotos = JSON.parse(localStorage.getItem('bb_saved_photos') || '[]');
let activePhoto = localStorage.getItem('bb_active_photo') || '';
let vipUntil = Number(localStorage.getItem('bb_vip_until') || 0);

const boardEl = document.getElementById('board');
const trayEl = document.getElementById('piecesTray');
const fxCanvas = document.getElementById('fxCanvas');
const fxCtx = fxCanvas.getContext('2d');
let particles = new Array();

function resizeCanvas() {
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function applyBackgroundForSkin(skinId) {
  const skin = SKINS.find(s => s.id === skinId) || SKINS[0];
  document.body.className = skin.bg || 'bg-classic';
  document.body.classList.toggle('theme-winter', skinId === 'winter_frost');
}

function spawnExplosion(x, y, color) {
  const count = 14;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const speed = activeFx === 'water' ? (1 + Math.random() * 2) : (2 + Math.random() * 4.5);
    particles.push({
      x, y,
      vx: activeFx === 'smoke' ? (Math.random() - 0.5) * 2.2 : Math.cos(angle) * speed,
      vy: activeFx === 'smoke' ? (-1.5 - Math.random() * 2.5) : activeFx === 'water' ? (1.5 + Math.random() * 3) : (Math.sin(angle) * speed - 1.2),
      life: 1, color, style: activeFx,
      size: activeFx === 'smoke' ? (10 + Math.random() * 10) : (5 + Math.random() * 5)
    });
  }
}

function animateFx() {
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;

    if (p.style === 'smoke') { p.size += 0.35; p.life -= 0.022; }
    else if (p.style === 'water') { p.vy += 0.28; p.life -= 0.028; }
    else { p.vy += 0.16; p.life -= 0.03; }

    if (p.life <= 0) { particles.splice(i, 1); continue; }

    fxCtx.save();
    fxCtx.globalAlpha = Math.max(0, p.life);
    fxCtx.fillStyle = p.color;
    fxCtx.font = `${Math.round(p.size * 2.2)}px sans-serif`;

    if (p.style === 'smoke') {
      fxCtx.beginPath(); fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fxCtx.fillStyle = 'rgba(203, 213, 225, 0.55)'; fxCtx.fill();
    } else if (p.style === 'water') {
      fxCtx.beginPath(); fxCtx.ellipse(p.x, p.y, p.size * 0.55, p.size * 1.35, 0, 0, Math.PI * 2);
      fxCtx.fillStyle = '#38bdf8'; fxCtx.fill();
} else {
      fxCtx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }
    fxCtx.restore();
  }
  requestAnimationFrame(animateFx);
}
animateFx();

let recordBrokenInRun = false;

function saveGameState() {
  try {
    localStorage.setItem('bb_saved_state', JSON.stringify({
      board,
      currentPieces,
      score,
      comboStreak
    }));
  } catch (e) {}
}

function updateHUD() {
  document.getElementById('score').textContent = score;
  if (score > bestScore) {
    if (!recordBrokenInRun && bestScore > 0) {
      recordBrokenInRun = true;
      const recEl = document.createElement('div');
      recEl.className = 'praise-word';
      recEl.style.color = '#ffd700';
      recEl.textContent = '🏆 НОВЫЙ РЕКОРД!';
      playSound('record') 
      document.body.appendChild(recEl);
      setTimeout(() => recEl.remove(), 1100);
      if (boardEl) {
        const rect = boardEl.getBoundingClientRect();
        spawnExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2, '#ffd700');
      }
    }
    bestScore = score;
    localStorage.setItem('bb_best', bestScore);
    syncScoreToServer(bestScore);
  }
  document.getElementById('bestScore').textContent = bestScore;
  document.getElementById('starsCount').textContent = stars;
  const shopStars = document.getElementById('shopStarsCount');
  if (shopStars) shopStars.textContent = stars;
  localStorage.setItem('bb_stars', stars);
  saveGameState();
}
function buildBoardDOM() {
  boardEl.innerHTML = '';
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      boardEl.appendChild(cell);
    }
  }
  renderBoard();
}

const ALL_SKIN_CLASSES = [
  'photo-tile', 'glow-block', 'brick-block',
  'skin-pumpkins', 'skin-glitter', 'skin-oil', 'skin-frost',
  'skin-candy', 'skin-waffle', 'skin-cosmos', 'skin-ruby',
  'skin-wm-rind', 'skin-wm-flesh', 'skin-wm-slice',
  'skin-steampunk-gear', 'skin-steampunk-copper',
  'skin-skeletons', 'skin-zombies', 'skin-gothic'
];

function applyCellVisual(el, cellData, r, c) {
  el.style.background = '';
  el.style.backgroundColor = '';
  el.style.backgroundImage = '';
  el.style.backgroundPosition = '';
  el.style.color = '';
  el.classList.remove(...ALL_SKIN_CLASSES);
  el.textContent = '';

  if (!cellData) return;

  if (activeSkin === 'photo_puzzle' && activePhoto) {
    el.classList.add('photo-tile');
    el.style.backgroundImage = `url(${activePhoto})`;
    el.style.backgroundPosition = `${(c / (SIZE - 1)) * 100}% ${(r / (SIZE - 1)) * 100}%`;
    return;
  }

  if (cellData.wmVariant) {
    el.style.backgroundColor = cellData.wmVariant.bg;
    if (cellData.wmVariant.cellClass) el.classList.add(cellData.wmVariant.cellClass);
    return;
  }

  el.style.backgroundColor = cellData.color;
  if (cellData.glow) { el.style.color = cellData.color; el.classList.add('glow-block'); }
  if (cellData.brick) el.classList.add('brick-block');
  if (cellData.cellClass) el.classList.add(cellData.cellClass);
}


function renderBoard(previewCells = new Array(), previewPiece = null) {
    const cells = boardEl.children;
    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            const el = cells[r * SIZE + c];
            el.classList.remove('preview', 'will-clear');
            applyCellVisual(el, board[r][c], r, c);
        }
    }

    previewCells.forEach(([r, c], idx) => {
        const el = cells[r * SIZE + c];
        if (el && previewPiece) {
            el.classList.add('preview');
            applyCellVisual(el, previewPiece.cellDetails[idx] || previewPiece, r, c);
        }
    });

    // Подсветка строк и столбцов, которые сгорят при постановке фигуры
    if (previewCells.length > 0 && previewPiece) {
        const previewSet = new Set(previewCells.map(([r, c]) => `${r},${c}`));
        const isFilled = (r, c) =>
            (board[r][c] !== null && board[r][c] !== 0) || previewSet.has(`${r},${c}`);

        for (let r = 0; r < SIZE; r++) {
            let rowFull = true;
            for (let c = 0; c < SIZE; c++) {
                if (!isFilled(r, c)) { rowFull = false; break; }
            }
            if (rowFull) {
                for (let c = 0; c < SIZE; c++) {
                    cells[r * SIZE + c].classList.add('will-clear');
                }
            }
        }

        for (let c = 0; c < SIZE; c++) {
            let colFull = true;
            for (let r = 0; r < SIZE; r++) {
                if (!isFilled(r, c)) { colFull = false; break; }
            }
            if (colFull) {
                for (let r = 0; r < SIZE; r++) {
                    cells[r * SIZE + c].classList.add('will-clear');
                }
            }
        }
    }
}

function getSmartWeightedShape(exclude3x3 = false) {
  const pool = [];
  for (const s of SHAPES) {
    let cells = 0;
    for (let r = 0; r < s.length; r++) {
      for (let c = 0; c < s[r].length; c++) {
        if (s[r][c]) cells++;
      }
    }
    const is3x3 = (s.length === 3 && s[0].length === 3 && cells === 9);
    if (is3x3 && exclude3x3) continue;

let weight = 10;
    if (is3x3) {
      weight = 25;
    } else if (cells === 1) {
      weight = score < 800 ? 3 : 0.8;
    } else if (cells === 2) {
      weight = score < 800 ? 4 : 1.5;
    } else if (cells === 3) {
      weight = score < 800 ? 5 : 2.5;
    } else if (cells >= 4) {
      weight = 14;
    }
    pool.push({ shape: s, weight, is3x3 });
  }

  const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
  let rnd = Math.random() * totalWeight;
  for (const item of pool) {
    rnd -= item.weight;
    if (rnd <= 0) return item;
  }
  return pool[0];
}

function generatePiece(forcedShape = null) {
  const shape = forcedShape || getSmartWeightedShape().shape;
  const skin = SKINS.find(s => s.id === activeSkin) || SKINS[0];
  const baseColor = skin.colors[Math.floor(Math.random() * skin.colors.length)];
  const baseIcon = skin.icons ? skin.icons[Math.floor(Math.random() * skin.icons.length)] : '';
  const cellDetails = new Array();

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c]) {
        if (skin.id === 'watermelons') {
          const wm = skin.wmVariants[Math.floor(Math.random() * skin.wmVariants.length)];
          cellDetails.push({ color: '#16a34a', wmVariant: wm });
        } else {
          cellDetails.push({ color: baseColor, icon: baseIcon, glow: !!skin.glow, bricks: !!skin.brick, cellClass: skin.cellClass || '' });
        }
      }
    }
  }
  return { shape, color: baseColor, icon: baseIcon, cellDetails };
}

function canSolveHand(grid, pieces) {
  if (pieces.length === 0) return true;
  const rows = grid.length;
  const cols = grid[0].length;

  for (let i = 0; i < pieces.length; i++) {
    const shape = pieces[i].shape;
    const h = shape.length;
    const w = shape[0].length;
    const remaining = pieces.filter((_, idx) => idx !== i);

    for (let r = 0; r <= rows - h; r++) {
      for (let c = 0; c <= cols - w; c++) {
        let fits = true;
        for (let pr = 0; pr < h && fits; pr++) {
          for (let pc = 0; pc < w; pc++) {
            if (shape[pr][pc] && grid[r + pr][c + pc]) {
              fits = false;
              break;
            }
          }
        }
        if (!fits) continue;

        const nextGrid = grid.map(row => [...row]);
        for (let pr = 0; pr < h; pr++) {
          for (let pc = 0; pc < w; pc++) {
            if (shape[pr][pc]) nextGrid[r + pr][c + pc] = 1;
          }
        }

        const fullRows = [];
        const fullCols = [];
        for (let rr = 0; rr < rows; rr++) {
          if (nextGrid[rr].every(cell => cell !== null && cell !== 0)) fullRows.push(rr);
        }
        for (let cc = 0; cc < cols; cc++) {
          let full = true;
          for (let rr = 0; rr < rows; rr++) {
            if (!nextGrid[rr][cc]) { full = false; break; }
          }
          if (full) fullCols.push(cc);
        }
        for (const rr of fullRows) nextGrid[rr].fill(null);
        for (const cc of fullCols) {
          for (let rr = 0; rr < rows; rr++) nextGrid[rr][cc] = null;
        }

        if (canSolveHand(nextGrid, remaining)) return true;
      }
    }
  }
  return false;
}

function spawnPieces() {
  let chosen = null;
  for (let attempt = 0; attempt < 25; attempt++) {
    const candidate = [];
    let has3x3 = false;
    for (let i = 0; i < 3; i++) {
      const picked = getSmartWeightedShape(has3x3);
      if (picked.is3x3) has3x3 = true;
      candidate.push(generatePiece(picked.shape));
    }
    if (canSolveHand(board, candidate)) {
      chosen = candidate;
      break;
    }
  }

  if (!chosen) {
    let has3x3 = false;
    chosen = [];
    for (let i = 0; i < 3; i++) {
      const picked = getSmartWeightedShape(has3x3);
      if (picked.is3x3) has3x3 = true;
      chosen.push(generatePiece(picked.shape));
    }
  }

  for (let i = 0; i < 3; i++) currentPieces[i] = chosen[i];
  renderTray();
  checkGameOver();
}

function createPieceElement(piece, cellPx = 17) {
  const rows = piece.shape.length;
  const cols = piece.shape[0].length;
  const grid = document.createElement('div');
  grid.className = 'piece-grid';
  grid.style.gridTemplateColumns = `repeat(${cols}, ${cellPx}px)`;

  let detailIdx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement('div');
      cell.style.width = cellPx + 'px';
      cell.style.height = cellPx + 'px';

      if (piece.shape[r][c]) {
        cell.className = 'p-cell';
        const meta = piece.cellDetails[detailIdx++];
        if (activeSkin === 'photo_puzzle' && activePhoto) {
          cell.style.backgroundImage = `url(${activePhoto})`;
          cell.style.backgroundSize = '300% 300%';
          cell.style.backgroundPosition = `${c * 50}% ${r * 50}%`;
        } else if (meta && meta.wmVariant) {
          cell.style.background = meta.wmVariant.bg;
          cell.textContent = meta.wmVariant.icon;
        } else {
          cell.style.background = meta.color;
          if (meta.glow) { cell.style.color = meta.color; cell.classList.add('glow-block'); }
          if (meta.brick) cell.classList.add('brick-block');
          if (meta.icon) cell.textContent = meta.icon;
        }
      } else {
        cell.className = 'p-cell empty';
      }
      grid.appendChild(cell);
    }
  }
  return grid;
}

function renderTray() {
  trayEl.innerHTML = '';
  currentPieces.forEach((piece, index) => {
    const slot = document.createElement('div');
    slot.className = 'piece-slot';
    if (piece) {
      slot.appendChild(createPieceElement(piece, 17));
      setupDrag(slot, index);
    }
    trayEl.appendChild(slot);
  });
}

function canPlace(shape, startR, startC) {
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c]) {
        const nr = startR + r;
        const nc = startC + c;
        if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE || board[nr][nc]) return false;
      }
    }
  }
  return true;
}

function setupDrag(slot, pieceIndex) {
  slot.onpointerdown = (e) => {
    const piece = currentPieces[pieceIndex];
    if (!piece) return;

    playSound('pick');

    const boardRect = boardEl.getBoundingClientRect();
    const innerSize = boardRect.width - 12;
    const step = innerSize / SIZE;
    const cellPx = Math.floor(step - 3);

    const clone = createPieceElement(piece, cellPx);
    clone.classList.add('drag-clone');
    document.body.appendChild(clone);
    slot.style.opacity = '0.2';

    const rows = piece.shape.length;
    const cols = piece.shape[0].length;
    const cloneW = cols * (cellPx + 3);
    const cloneH = rows * (cellPx + 3);
    const fingerLift = 72;

    const getGridPos = (clientX, clientY) => {
      const topLeftX = clientX - cloneW / 2;
      const topLeftY = clientY - cloneH - fingerLift + 20;

      clone.style.left = topLeftX + 'px';
      clone.style.top = topLeftY + 'px';

      const c = Math.round((topLeftX - (boardRect.left + 6)) / step);
      const r = Math.round((topLeftY - (boardRect.top + 6)) / step);
      return [r, c];
    };

    const updateMove = (x, y) => {
      const [r, c] = getGridPos(x, y);
      if (canPlace(piece.shape, r, c)) {
        const preview = new Array();
        for (let pr = 0; pr < rows; pr++) {
          for (let pc = 0; pc < cols; pc++) {
            if (piece.shape[pr][pc]) preview.push([r + pr, c + pc]);
          }
        }
        renderBoard(preview, piece);
      } else {
        renderBoard();
      }
    };

    updateMove(e.clientX, e.clientY);

    const onMove = (ev) => updateMove(ev.clientX, ev.clientY);
    const onUp = (ev) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      clone.remove();
      slot.style.opacity = '1';

      const [r, c] = getGridPos(ev.clientX, ev.clientY);
      if (canPlace(piece.shape, r, c)) {
        placePiece(piece, r, c, pieceIndex);
      } else {
        renderBoard();
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };
}

function placePiece(piece, startR, startC, pieceIndex) {
  playSound('place');
  let detailIdx = 0;
  for (let r = 0; r < piece.shape.length; r++) {
    for (let c = 0; c < piece.shape[r].length; c++) {
      if (piece.shape[r][c]) {
        board[startR + r][startC + c] = piece.cellDetails[detailIdx++];
      }
    }
  }
  score += detailIdx * 10;
  currentPieces[pieceIndex] = null;
  clearLines();
  renderBoard();
  renderTray();updateHUD();

  if (currentPieces.every(p => p === null)) spawnPieces();
  else checkGameOver();
}

function clearLines() {
  const fullRows = new Array();
  const fullCols = new Array();

  for (let r = 0; r < SIZE; r++) {
    if (board[r].every(cell => cell !== null)) fullRows.push(r);
  }
  for (let c = 0; c < SIZE; c++) {
    let full = true;
    for (let r = 0; r < SIZE; r++) {
      if (!board[r][c]) { full = false; break; }
    }
    if (full) fullCols.push(c);
  }

  const lines = fullRows.length + fullCols.length;
  if (lines > 0) {
    const rect = boardEl.getBoundingClientRect();
    const cellW = rect.width / SIZE;
    const clearedSet = new Set();

    fullRows.forEach(r => { for (let c = 0; c < SIZE; c++) clearedSet.add(`${r},${c}`); });
    fullCols.forEach(c => { for (let r = 0; r < SIZE; r++) clearedSet.add(`${r},${c}`); });

    clearedSet.forEach(key => {
      const [r, c] = key.split(',').map(Number);
      const color = (board[r][c] && board[r][c].color) || '#38bdf8';
      spawnExplosion(rect.left + c * cellW + cellW / 2, rect.top + r * cellW + cellW / 2, color);
      board[r][c] = null;
    });

comboStreak++;
    const earned = lines * 100 * lines * comboStreak;
    score += earned;
    vibrate();
    playSound(comboStreak > 1 || lines > 1 ? 'combo' : 'clear');

   if (comboStreak > 1 || lines > 1) {
      const toast = document.getElementById('comboToast');
      const mult = lines * comboStreak;
      toast.textContent = `COMBO x${mult}! +${earned}`;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 950);

      // 1. Тряска игрового поля
      boardEl.classList.remove('shake');
      void boardEl.offsetWidth;
      boardEl.classList.add('shake');

      // 2. Всплывающая похвала словами
      const words = ['КРУТО!', 'ОТЛИЧНО!', 'МАСТЕР!', 'НЕВЕРОЯТНО!'];
      const word = words[Math.min(mult - 2, words.length - 1)];
      const praiseEl = document.createElement('div');
      praiseEl.className = 'praise-word';
      praiseEl.textContent = word;
      document.body.appendChild(praiseEl);
      setTimeout(() => praiseEl.remove(), 950);

      // 3. Дополнительный салют из центра поля при мощном комбо (x3 и выше)
      if (mult >= 3) {
        spawnExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2, '#ffeb3b');
      }
    }
  } else {
    comboStreak = 0;
  }
  }

function checkGameOver() {
  const available = currentPieces.filter(Boolean);
  if (available.length === 0) return;
  for (const piece of available) {
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (canPlace(piece.shape, r, c)) return;
      }
    }
  }
 document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOverModal').classList.add('active');
    playSound('gameover');
    if (bestScore > 0 || score > 0) {
        syncScoreToServer(Math.max(bestScore, score));
    }
}

function restartGame() {board = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  score = 0;
  comboStreak = 0;
  recordBrokenInRun = false;
  document.getElementById('gameOverModal').classList.remove('active');
  updateHUD();
  renderBoard();
  spawnPieces();
}

function clearBoardPaid() {
  purchaseWithStars(20, 'Очистка игрового поля', () => {
    const rect = boardEl.getBoundingClientRect();
    spawnExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2, '#38bdf8');
    board = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
    renderBoard();
    playSound('clear');
  });
}

function reviveGamePaid() {
  purchaseWithStars(10, 'Возрождение в игре', () => {
    board = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
    document.getElementById('gameOverModal').classList.remove('active');
    renderBoard();
    spawnPieces();
    playSound('clear');
  });
}

function donateAuthor(amount) {
  purchaseWithStars(amount, `Поддержка автора (${amount} ⭐)`, () => {
    vipUntil = Date.now() + 24 * 60 * 60 * 1000;
    localStorage.setItem('bb_vip_until', vipUntil);
    syncScoreToServer(bestScore);
    if (tg) tg.showAlert(`Спасибо за поддержку (${amount} ⭐)! Вы получили 👑 Корону и Золотой ник в рейтинге на 24 часа!`);
  });
}

function openScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  updateHUD();
  if (id === 'shopScreen') renderShop();
  if (id === 'lbScreen') renderLeaderboard();
}

function renderShop() {
  const list = document.getElementById('shopList');
  list.innerHTML = '';

  SKINS.forEach(skin => {
    const owned = ownedSkins.includes(skin.id);
    const equipped = activeSkin === skin.id;

    const card = document.createElement('div');
    card.className = 'shop-card';

    const info = document.createElement('div');
    info.className = 'shop-info';
    const title = document.createElement('h4');
    title.textContent = skin.name;
    const desc = document.createElement('p');
    desc.textContent = skin.desc;
    info.appendChild(title);
    info.appendChild(desc);

    const btn = document.createElement('button');
    btn.className = 'shop-btn ' + (equipped ? 'equipped' : !owned ? 'star-price' : '');
    btn.textContent = equipped ? 'Надето' : owned ? 'Надеть' : ('⭐ ' + skin.price);

    btn.onclick = () => {
      if (owned) {
        activeSkin = skin.id;
        localStorage.setItem('bb_active_skin', activeSkin);
        applyBackgroundForSkin(activeSkin);
        renderTray();
        renderBoard();
        renderShop();
      } else {
        purchaseWithStars(skin.price, `Скин: ${skin.name}`, () => {
          ownedSkins.push(skin.id);
          localStorage.setItem('bb_owned_skins', JSON.stringify(ownedSkins));
          activeSkin = skin.id;
          localStorage.setItem('bb_active_skin', activeSkin);
          applyBackgroundForSkin(activeSkin);
          renderTray();
          renderBoard();
          renderShop();
        });
      }
    };

    card.appendChild(info);
    card.appendChild(btn);
    list.appendChild(card);
  });

  const photoBox = document.getElementById('photoUploadBox');
  if (ownedSkins.includes('photo_puzzle')) {
    photoBox.style.display = 'flex';
    renderPhotoGallery();
  } else {
    photoBox.style.display = 'none';
  }

  const fxList = document.getElementById('fxList');
  fxList.innerHTML = '';
  EXPLOSION_STYLES.forEach(fx => {
    const isOwned = ownedFx.includes(fx.id);
    const isActive = activeFx === fx.id;

    const card = document.createElement('div');
    card.className = 'shop-card';

    const info = document.createElement('div');
    info.className = 'shop-info';
    const title = document.createElement('h4');
    title.textContent = fx.name;
    info.appendChild(title);

    const btn = document.createElement('button');
    btn.className = 'shop-btn ' + (isActive ? 'equipped' : !isOwned ? 'star-price' : '');
    btn.textContent = isActive ? 'Выбрано' : isOwned ? 'Включить' : ('⭐ ' + fx.price);

    btn.onclick = () => {
      if (isOwned) {
        activeFx = fx.id;
        localStorage.setItem('bb_active_fx', activeFx);
        renderShop();
        spawnExplosion(window.innerWidth / 2, window.innerHeight / 2, '#facc15');
      } else {
        purchaseWithStars(fx.price, `Эффект распада: ${fx.name}`, () => {
          ownedFx.push(fx.id);
          localStorage.setItem('bb_owned_fx', JSON.stringify(ownedFx));
          activeFx = fx.id;
          localStorage.setItem('bb_active_fx', activeFx);
          renderShop();
          spawnExplosion(window.innerWidth / 2, window.innerHeight / 2, '#facc15');
        });
      }
    };

    card.appendChild(info);
    card.appendChild(btn);
    fxList.appendChild(card);
  });
}

function handlePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 320;
      canvas.height = 320;
      canvas.getContext('2d').drawImage(img, 0, 0, 320, 320);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
      savedPhotos.unshift(dataUrl);
      if (savedPhotos.length > 8) savedPhotos.pop();
      localStorage.setItem('bb_saved_photos', JSON.stringify(savedPhotos));
      activePhoto = dataUrl;
      activeSkin = 'photo_puzzle';
      localStorage.setItem('bb_active_photo', activePhoto);
      localStorage.setItem('bb_active_skin', activeSkin);
      applyBackgroundForSkin(activeSkin);
      renderPhotoGallery();
      renderBoard();
      spawnPieces();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function renderPhotoGallery() {
  const gallery = document.getElementById('photoGallery');
  gallery.innerHTML = '';
  savedPhotos.forEach((src, idx) => {
    const img = document.createElement('img');
    img.src = src;
    img.className = 'photo-thumb' + (activePhoto === src ? ' active' : '');
    img.onclick = () => {
      activePhoto = savedPhotos[idx];
      activeSkin = 'photo_puzzle';
      localStorage.setItem('bb_active_photo', activePhoto);
      localStorage.setItem('bb_active_skin', activeSkin);
      applyBackgroundForSkin(activeSkin);
      renderPhotoGallery();
      renderBoard();
      spawnPieces();
    };
    gallery.appendChild(img);
  });
}

async function purchaseWithStars(amount, title, onSuccess) {
  if (amount <= 0) { onSuccess(); return; }
  if (!tg || !tg.openInvoice) {
    alert('Оплата Telegram Stars работает только внутри Telegram!');
    return;
  }
  try {
    const userId = (tg.initDataUnsafe && tg.initDataUnsafe.user) ? tg.initDataUnsafe.user.id : 0;
    const res = await fetch(`${SERVER_URL}/create-invoice`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: userId, amount: amount, title: title })
    });
    if (!res.ok) {
      const errText = await res.text();
      tg.showAlert(`Ошибка сервера Amvera (${res.status}): ${errText.slice(0, 120)}`);
      return;
    }
    const data = await res.json();
    const link = data.invoiceLink || data.invoice_link || data.url;
    if (!link) {
      tg.showAlert('Сервер не вернул ссылку на оплату: ' + JSON.stringify(data));
      return;
    }
    tg.openInvoice(link, (status) => {
      if (status === 'paid') onSuccess();
      else if (status === 'failed') tg.showAlert('Платёж не прошёл. Попробуйте ещё раз.');
    });
  } catch (err) {
    tg.showAlert('Ошибка соединения с сервером оплаты: ' + err.message);
  }
updateHUD();
if (restored) {
    renderBoard();
    renderTray();
    checkGameOver();
} else {
    spawnPieces();
}

// Синхронизируем рекорд с сервером при запуске игры
(async function initLeaderboardSync() {
    if (bestScore > 0) {
        await syncScoreToServer(bestScore);
    }
    try {
        const res = await fetch(`${SERVER_URL}/leaderboard`);
        if (res.ok) {
            const serverPlayers = await res.json();
            const user = (tg && tg.initDataUnsafe) ? tg.initDataUnsafe.user : null;
            if (user && user.id && Array.isArray(serverPlayers)) {
                const me = serverPlayers.find(p => String(p.user_id) === String(user.id));
                if (me && me.score > bestScore) {
                    bestScore = me.score;
                    localStorage.setItem('bb_best_score', bestScore);
                    updateHUD();
                }
            }
        }
    } catch (e) {}
})();
}

async function syncScoreToServer(newBest) {
    try {
        const user = (tg && tg.initDataUnsafe) ? tg.initDataUnsafe.user : null;
        if (!user || !user.id) return;
        await fetch(`${SERVER_URL}/score`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_id: String(user.id),
                name: user.first_name || user.username || 'Игрок',
                score: newBest,
                vipUntil: vipUntil || 0
            })
        });
    } catch (e) {}
}

async function renderLeaderboard() {
    const list = document.getElementById('lbList');
    const user = (tg && tg.initDataUnsafe) ? tg.initDataUnsafe.user : null;
    const isVip = vipUntil > Date.now();

    if (bestScore > 0) {
        await syncScoreToServer(bestScore);
    }

    let players = [
        { name: user ? (user.first_name || user.username || 'Вы') : 'Вы', score: bestScore, isVip: isVip }
    ];

  try {
    const res = await fetch(`${SERVER_URL}/leaderboard`);
    if (res.ok) {
      const serverPlayers = await res.json();
      if (Array.isArray(serverPlayers) && serverPlayers.length > 0) players = serverPlayers;
    }
  } catch (e) {}

  players.sort((a, b) => b.score - a.score);
  list.innerHTML = '';

  players.forEach((p, i) => {
    const row = document.createElement('div');
    row.className = 'lb-row';

    const rank = document.createElement('div');
    rank.className = 'lb-rank';
    rank.textContent = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : ('#' + (i + 1));

    const name = document.createElement('div');
    name.className = 'lb-name';
    const playerVip = p.isVip || (p.vipUntil && p.vipUntil > Date.now());

    if (playerVip) {
      name.classList.add('vip-gold');
      name.textContent = '👑 ' + p.name;
    } else {
      name.style.color = getNickColor(p.name);
      name.textContent = p.name;
    }

    const sc = document.createElement('div');
    sc.className = 'lb-score';
    sc.textContent = p.score;

    row.appendChild(rank);row.appendChild(name);
    row.appendChild(sc);
    list.appendChild(row);
  });
}

// --- ЗАПУСК ---
applyBackgroundForSkin(activeSkin);
buildBoardDOM();

let restored = false;
try {
  const raw = localStorage.getItem('bb_saved_state');
  if (raw) {
    const saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.board) && Array.isArray(saved.currentPieces) && saved.currentPieces.some(p => p !== null)) {
      board = saved.board;
      for (let i = 0; i < 3; i++) currentPieces[i] = saved.currentPieces[i] || null;
      score = saved.score || 0;
      comboStreak = saved.comboStreak || 0;
      restored = true;
    }
  }
} catch (e) {}

updateHUD();
if (restored) {
  renderBoard();
  renderTray();
  checkGameOver();
} else {
  spawnPieces();
}
