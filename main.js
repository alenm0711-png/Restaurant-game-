// «Кафе на углу» — уютная 3D-игра про кафе. Three.js, без сборки.
import * as THREE from 'three';

const $ = (s) => document.querySelector(s);
const rand = (a) => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* =========================== ДАННЫЕ =========================== */
const ING = {
  bread: { e: '🍞', n: 'Хлеб', c: '#e8b46a' },
  cheese: { e: '🧀', n: 'Сыр', c: '#ffd34d' },
  tomato: { e: '🍅', n: 'Помидор', c: '#e8433a' },
  cucumber: { e: '🥒', n: 'Огурец', c: '#5fae3e' },
  lettuce: { e: '🥬', n: 'Салат', c: '#8fd14f' },
  lemon: { e: '🍋', n: 'Лимон', c: '#fff15a' },
  berries: { e: '🫐', n: 'Ягоды', c: '#5a5fd6' },
  water: { e: '💧', n: 'Вода', c: '#8fd3ff' },
  bun: { e: '🥯', n: 'Булочка', c: '#d99a4e' },
  patty: { e: '🥩', n: 'Котлета', c: '#8a4a2b' },
  batter: { e: '🥣', n: 'Тесто для блинов', c: '#f5deb0' },
  banana: { e: '🍌', n: 'Банан', c: '#ffe066' },
  strawberry: { e: '🍓', n: 'Клубника', c: '#ff4d6d' },
  milk: { e: '🥛', n: 'Молоко', c: '#ffffff' },
  dough: { e: '🫓', n: 'Тесто', c: '#f1d29b' },
  sauce: { e: '🥫', n: 'Томатный соус', c: '#c8261d' },
};

const RECIPES = {
  toast: { name: 'Сырный тост', e: '🥪', price: 10, steps: [
    { ing: 'bread', at: 'plate', text: 'Положи хлеб на тарелку' },
    { ing: 'cheese', at: 'plate', text: 'Положи сыр на хлеб' },
    { at: 'toaster', dur: 2.5, text: 'Поджарь в тостере' }] },
  salad: { name: 'Овощной салат', e: '🥗', price: 12, steps: [
    { ing: 'tomato', at: 'board', dur: 1.1, text: 'Нарежь помидор на доске' },
    { ing: 'cucumber', at: 'board', dur: 1.1, text: 'Нарежь огурец на доске' },
    { ing: 'lettuce', at: 'bowl', text: 'Положи листья салата в миску' },
    { at: 'bowl', dur: 1.5, text: 'Перемешай в миске' }] },
  lemonade: { name: 'Ягодный лимонад', e: '🍹', price: 10, steps: [
    { ing: 'lemon', at: 'jug', text: 'Положи лимон в кувшин' },
    { ing: 'berries', at: 'jug', text: 'Добавь ягоды в кувшин' },
    { ing: 'water', at: 'jug', text: 'Налей воду в кувшин' },
    { at: 'jug', dur: 1.5, text: 'Перемешай в кувшине' }] },
  burger: { name: 'Бургер', e: '🍔', price: 18, steps: [
    { ing: 'bun', at: 'plate', text: 'Положи нижнюю булочку на тарелку' },
    { ing: 'patty', at: 'stove', dur: 3, text: 'Пожарь котлету на плите' },
    { ing: 'cheese', at: 'plate', text: 'Добавь сыр' },
    { ing: 'lettuce', at: 'plate', text: 'Добавь листья салата' },
    { ing: 'bun', at: 'plate', text: 'Накрой второй булочкой' }] },
  pancakes: { name: 'Блинчики', e: '🥞', price: 15, steps: [
    { ing: 'batter', at: 'stove', dur: 2, text: 'Налей тесто на сковороду' },
    { at: 'stove', dur: 2, text: 'Переверни блинчик' },
    { ing: 'berries', at: 'plate', text: 'Добавь ягоды на тарелку' }] },
  smoothie: { name: 'Фруктовый коктейль', e: '🥤', price: 14, steps: [
    { ing: 'banana', at: 'jug', text: 'Положи банан в кувшин' },
    { ing: 'strawberry', at: 'jug', text: 'Добавь клубнику' },
    { ing: 'milk', at: 'jug', text: 'Налей молоко' },
    { at: 'jug', dur: 2, text: 'Взбей коктейль в кувшине' }] },
  pizza: { name: 'Пицца', e: '🍕', price: 20, steps: [
    { ing: 'dough', at: 'plate', text: 'Положи тесто на тарелку' },
    { ing: 'sauce', at: 'plate', text: 'Намажь томатный соус' },
    { ing: 'cheese', at: 'plate', text: 'Посыпь сыром' },
    { at: 'oven', dur: 4, text: 'Запеки в духовке' }] },
};
const SERVE_STEP = { at: 'serve', serve: true, text: 'Подай заказ: нажми на звонок 🛎 или на гостя' };
const STARTER = ['toast', 'salad', 'lemonade'];

const TYPES = {
  school: { name: 'Школьник', e: '🧒', body: '#5b8def', hat: '#ffd166', hatKind: 'cap', patience: 70, likes: ['toast', 'lemonade', 'smoothie', 'pancakes'] },
  tourist: { name: 'Турист', e: '🧳', body: '#7bc96f', hat: '#f4e1a1', hatKind: 'sun', patience: 65, likes: ['pizza', 'burger', 'pancakes', 'smoothie', 'salad'] },
  elder: { name: 'Пожилой гость', e: '👵', body: '#b58bd8', hat: '#eeeeee', hatKind: 'hair', patience: 120, likes: ['salad', 'toast', 'pancakes', 'lemonade'] },
  critic: { name: 'Критик', e: '🧐', body: '#3d405b', hat: '#22223b', hatKind: 'beret', patience: 80, likes: null },
  regular: { name: 'Постоянный гость', e: '😊', body: '#f28482', hat: '#84a59d', hatKind: 'beanie', patience: 95, likes: null },
};

const SHOP = [
  { id: 'r_burger', kind: 'recipe', recipe: 'burger', ico: '🍔', name: 'Рецепт: бургер', desc: 'Булочка, котлета, сыр, салат. Дорогое блюдо.', price: 40 },
  { id: 'r_pancakes', kind: 'recipe', recipe: 'pancakes', ico: '🥞', name: 'Рецепт: блинчики', desc: 'Тесто на сковороду, перевернуть, ягоды.', price: 35 },
  { id: 'r_smoothie', kind: 'recipe', recipe: 'smoothie', ico: '🥤', name: 'Рецепт: фруктовый коктейль', desc: 'Банан, клубника, молоко — взбить.', price: 30 },
  { id: 'r_pizza', kind: 'recipe', recipe: 'pizza', ico: '🍕', name: 'Рецепт: пицца', desc: 'Тесто, соус, сыр, запечь. Самое дорогое блюдо.', price: 60 },
  { id: 'sign', kind: 'deco', ico: '🪧', name: 'Новая вывеска', desc: 'Яркая вывеска с огоньками. +0.2 ⭐ к репутации.', price: 40 },
  { id: 'tables', kind: 'deco', ico: '🎨', name: 'Цветные столики', desc: 'Весёлые цвета для столиков и стульев.', price: 30 },
  { id: 'plant', kind: 'deco', ico: '🪴', name: 'Растение у окна', desc: 'Большой цветок в горшке. Уютнее!', price: 25 },
  { id: 'toaster', kind: 'help', ico: '⚡', name: 'Удобный тостер', desc: 'Тостер, плита и духовка готовят в 2 раза быстрее.', price: 50 },
  { id: 'shelf', kind: 'help', ico: '🧺', name: 'Доп. место для продуктов', desc: 'Новая полка. Гости ждут на 20% дольше.', price: 45 },
];

/* =========================== СОХРАНЕНИЕ =========================== */
const SAVE_KEY = 'kafe-na-uglu-v1';
const defaultSave = () => ({ day: 1, coins: 0, rep: 3, unlocked: [...STARTER], upgrades: [], tutorialDone: false, fav: null, vol: 0.7, muted: false, musicOn: true, sfxOn: true });
let save;
try { save = Object.assign(defaultSave(), JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch { save = defaultSave(); }
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {} };
const has = (u) => save.upgrades.includes(u);

/* =========================== ЗВУК (WebAudio) =========================== */
const Snd = {
  ctx: null,
  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const c = this.ctx = new C();
    this.master = c.createGain(); this.master.connect(c.destination);
    this.music = c.createGain(); this.music.connect(this.master);
    this.sfx = c.createGain(); this.sfx.connect(this.master);
    const len = c.sampleRate; this.nbuf = c.createBuffer(1, len, c.sampleRate);
    const d = this.nbuf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.apply(); this.startMusic();
  },
  apply() {
    if (!this.ctx) return;
    this.master.gain.value = save.muted ? 0 : save.vol;
    this.music.gain.value = save.musicOn ? 0.16 : 0;
    this.sfx.gain.value = save.sfxOn ? 0.7 : 0;
  },
  tone(f, dur, type = 'sine', vol = 0.4, when = 0, dest) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + when, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || this.sfx); o.start(t); o.stop(t + dur + 0.05);
  },
  noise(dur, freq, vol = 0.3, when = 0, q = 1, sweepTo) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + when, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.nbuf; s.loop = true; f.type = 'bandpass'; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.sfx); s.start(t); s.stop(t + dur + 0.05);
  },
  chop(d) { const n = Math.max(2, Math.round(d / 0.28)); for (let i = 0; i < n; i++) this.noise(0.07, 2600, 0.6, i * 0.28, 2); },
  fry(d) { this.noise(d, 5000, 0.12, 0, 0.6); for (let i = 0; i < d * 9; i++) this.noise(0.03, 3000 + Math.random() * 3000, 0.15, Math.random() * d, 3); },
  mix(d) { for (let i = 0; i < d / 0.5; i++) this.noise(0.45, 400, 0.35, i * 0.5, 1.5, 1600); },
  pour() { this.noise(0.6, 900, 0.25, 0, 2, 1800); },
  put() { this.tone(330, 0.08, 'triangle', 0.3); this.tone(495, 0.1, 'triangle', 0.2, 0.05); },
  pick() { this.tone(620, 0.06, 'triangle', 0.25); },
  ok() { this.tone(660, 0.12, 'triangle', 0.3); this.tone(990, 0.2, 'triangle', 0.3, 0.1); },
  err() { this.tone(330, 0.18, 'sine', 0.22); this.tone(277, 0.26, 'sine', 0.2, 0.12); },
  ding() { this.tone(1318, 0.7, 'sine', 0.35); this.tone(1976, 0.9, 'sine', 0.15, 0.02); },
  coin() { this.tone(988, 0.08, 'square', 0.1); this.tone(1319, 0.3, 'square', 0.1, 0.08); },
  door() { this.tone(880, 0.4, 'sine', 0.2); this.tone(698, 0.6, 'sine', 0.2, 0.18); },
  sad() { this.tone(392, 0.25, 'triangle', 0.22); this.tone(311, 0.4, 'triangle', 0.22, 0.2); },
  fanfare() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.35, 'triangle', 0.3, i * 0.13)); },
  startMusic() {
    const chords = [[262, 330, 392], [220, 262, 330], [175, 220, 262], [196, 247, 294]];
    const mel = [523, 587, 659, 784, 880, 784, 659, 587];
    let step = 0;
    setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const ch = chords[Math.floor(step / 8) % 4];
      if (step % 8 === 0) ch.forEach((f) => this.tone(f, 3.2, 'sine', 0.12, 0, this.music));
      if (step % 4 === 0) this.tone(ch[0] / 2, 1.4, 'triangle', 0.2, 0, this.music);
      if (Math.random() < 0.55) this.tone(rand(mel) * (Math.random() < 0.2 ? 0.5 : 1), 0.5, 'triangle', 0.08, 0, this.music);
      step++;
    }, 420);
  },
};

/* =========================== СЦЕНА =========================== */
const canvas = $('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#ffe9d2');
scene.fog = new THREE.Fog('#ffe9d2', 30, 60);
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
const CAM_DIR = new THREE.Vector3(0, 10, 11).normalize();
const CAM_TARGET = new THREE.Vector3(0, 1, 0.4);

scene.add(new THREE.HemisphereLight('#fff6e8', '#c99a7a', 1.15));
const sun = new THREE.DirectionalLight('#fff1dc', 1.5);
sun.position.set(5, 14, 7); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536);
Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13 }); sun.shadow.bias = -0.0005;
scene.add(sun);

const mat = (c, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...extra });
function mesh(geo, color, x, y, z, parent = scene, extra) {
  const m = new THREE.Mesh(geo, mat(color, extra)); m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}
function roundedBox(w, h, d, r) {
  const s = new THREE.Shape(), x = -w / 2 + r, y = -d / 2 + r, iw = w - 2 * r, id = d - 2 * r;
  s.moveTo(x, y - r); s.lineTo(x + iw, y - r); s.quadraticCurveTo(x + iw + r, y - r, x + iw + r, y);
  s.lineTo(x + iw + r, y + id); s.quadraticCurveTo(x + iw + r, y + id + r, x + iw, y + id + r);
  s.lineTo(x, y + id + r); s.quadraticCurveTo(x - r, y + id + r, x - r, y + id);
  s.lineTo(x - r, y); s.quadraticCurveTo(x - r, y - r, x, y - r);
  const g = new THREE.ExtrudeGeometry(s, { depth: h - 0.1, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 6 });
  g.rotateX(-Math.PI / 2); g.translate(0, -(h - 0.1) / 2, 0); g.computeVertexNormals(); return g;
}
const box = (w, h, d, c, x, y, z, r = 0, p = scene) => mesh(r ? roundedBox(w, h, d, r) : new THREE.BoxGeometry(w, h, d), c, x, y, z, p);
const cyl = (rt, rb, h, c, x, y, z, p = scene, seg = 28) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), c, x, y, z, p);
const sph = (r, c, x, y, z, p = scene) => mesh(new THREE.SphereGeometry(r, 20, 14), c, x, y, z, p);

// пол и стены
const floorTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#f3d9bd' : '#fbeee0'; g.fillRect(i * 64, j * 64, 64, 64); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(12, 10); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 22), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.9 }));
floor.rotation.x = -Math.PI / 2; floor.position.z = -1; floor.receiveShadow = true; scene.add(floor);
box(26, 8, 0.4, '#f7c9a8', 0, 4, -10.5);
box(0.4, 8, 22, '#f9d7bc', -12.4, 4, -1);
box(0.4, 8, 22, '#f9d7bc', 12.4, 4, -1);
box(26, 0.8, 0.45, '#e8a77f', 0, 0.4, -10.3); // плинтус
// окно
box(5.4, 3, 0.15, '#ffffff', -5, 4, -10.25);
mesh(new THREE.BoxGeometry(5, 2.6, 0.1), '#bfe6f5', -5, 4, -10.18, scene, { emissive: '#bfe6f5', emissiveIntensity: 0.35 });
box(0.12, 2.6, 0.15, '#ffffff', -5, 4, -10.12);
box(5.8, 0.2, 0.5, '#ffffff', -5, 2.45, -10.05);
// дверь
box(0.2, 4.2, 2.4, '#b5651d', -12.2, 2.1, -4.5, 0.08);
sph(0.12, '#f2c14e', -12.05, 2.1, -3.6);

// вывеска (канвас-текстура, меняется улучшением)
const signCanvas = document.createElement('canvas'); signCanvas.width = 512; signCanvas.height = 128;
const signTex = new THREE.CanvasTexture(signCanvas); signTex.colorSpace = THREE.SRGBColorSpace;
const signMesh = new THREE.Mesh(new THREE.BoxGeometry(6, 1.5, 0.2), [mat('#c76f45'), mat('#c76f45'), mat('#c76f45'), mat('#c76f45'), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 }), mat('#c76f45')]);
signMesh.position.set(4, 5.6, -10.2); scene.add(signMesh);
const signLights = [];
for (let i = 0; i < 9; i++) { const l = sph(0.1, '#ffe08a', 1.3 + i * 0.68, 6.5, -10.05); l.material.emissive = new THREE.Color('#ffcf40'); l.visible = false; signLights.push(l); }
function drawSign() {
  const g = signCanvas.getContext('2d'), fancy = has('sign');
  g.fillStyle = fancy ? '#2a9d8f' : '#e9a074'; g.fillRect(0, 0, 512, 128);
  g.strokeStyle = fancy ? '#ffe08a' : '#c76f45'; g.lineWidth = 10; g.strokeRect(8, 8, 496, 112);
  g.fillStyle = fancy ? '#fffaf3' : '#7a3e22'; g.font = `900 ${fancy ? 64 : 54}px Nunito, Segoe UI, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(fancy ? '☕ Кафе на углу' : 'КАФЕ', 256, 68);
  signTex.needsUpdate = true; signLights.forEach((l) => (l.visible = fancy));
}

/* ---- кухня (передний план) ---- */
const ST = {};
const pickables = [];
function station(id, label, x, z, topY, build) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  build(g);
  // невидимая крупная зона нажатия
  const hw = { fridge: 2, board: 2.2, stove: 2.3, plate: 1.8, bowl: 1.8, jug: 1.6, toaster: 1.7, oven: 2, serve: 1.4 }[id] || 2;
  const hh = Math.max(1, topY - 0.6);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(hw, hh, id === 'serve' ? 1.4 : 1.9), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.set(0, topY - hh / 2 + 0.35, id === 'serve' ? 0 : 0.1); hit.userData.hit = true; g.add(hit);
  const meshes = []; g.traverse((o) => { if (o.isMesh) { o.userData.station = id; meshes.push(o); pickables.push(o); } });
  ST[id] = { id, label, group: g, meshes, top: new THREE.Vector3(x, topY, z), stack: 0, labelEl: null, shake: 0 };
}
box(19.2, 1, 1.8, '#fffaf3', 0, 0.5, 3.6, 0.08);       // столешница
box(19.2, 0.9, 1.6, '#e9b48a', 0, 0.45, 3.65);        // фасад
for (let i = -4; i <= 4; i++) box(0.05, 0.6, 0.02, '#c98b5b', i * 2.1, 0.45, 4.46);

station('fridge', 'Холодильник', -8.6, 3.6, 3.6, (g) => {
  box(2, 3.6, 1.6, '#cfe8ff', 0, 1.8, 0, 0.2, g); box(1.9, 0.04, 0.02, '#9cc4e4', 0, 2.5, 0.82, 0, g);
  box(0.12, 0.8, 0.12, '#8aa', 0.75, 3.0, 0.86, 0, g); box(0.12, 0.8, 0.12, '#8aa', 0.75, 1.6, 0.86, 0, g);
});
let knife;
station('board', 'Доска', -5.2, 3.6, 1.25, (g) => {
  box(2, 0.16, 1.2, '#d9a066', 0, 1.1, 0, 0.08, g);
  knife = new THREE.Group(); knife.position.set(0.75, 1.3, -0.3); g.add(knife);
  box(0.08, 0.04, 0.7, '#dfe6ea', 0, 0, 0.2, 0, knife); box(0.1, 0.1, 0.35, '#5a3a22', 0, 0, -0.3, 0, knife);
});
let pan;
station('stove', 'Плита', -2.3, 3.6, 1.42, (g) => {
  box(2.1, 0.22, 1.3, '#555b66', 0, 1.1, 0, 0.06, g);
  cyl(0.42, 0.42, 0.05, '#222', 0.5, 1.24, 0, g);
  pan = new THREE.Group(); pan.position.set(-0.45, 1.3, 0); g.add(pan);
  cyl(0.5, 0.44, 0.12, '#2b2b2b', 0, 0, 0, pan); box(0.7, 0.06, 0.12, '#3a2a1a', 0.8, 0.03, 0, 0, pan);
});
station('plate', 'Тарелка', 0.4, 3.6, 1.15, (g) => {
  cyl(0.75, 0.6, 0.1, '#ffffff', 0, 1.06, 0, g); cyl(0.5, 0.5, 0.02, '#f1f1f1', 0, 1.12, 0, g);
});
station('bowl', 'Миска', 2.6, 3.6, 1.2, (g) => {
  const b = mesh(new THREE.SphereGeometry(0.7, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), '#8fd3c7', 0, 1.65, 0, g, { side: THREE.DoubleSide });
  b.scale.y = 0.85;
});
station('jug', 'Кувшин', 4.5, 3.6, 1.3, (g) => {
  mesh(new THREE.CylinderGeometry(0.42, 0.36, 1.1, 24, 1, true), '#d6f1ff', 0, 1.55, 0, g, { transparent: true, opacity: 0.55, side: THREE.DoubleSide });
  cyl(0.36, 0.36, 0.04, '#d6f1ff', 0, 1.02, 0, g);
  mesh(new THREE.TorusGeometry(0.25, 0.05, 8, 16, Math.PI), '#d6f1ff', 0.45, 1.6, 0, g).rotation.z = -Math.PI / 2;
});
let toasterBody;
station('toaster', 'Тостер', 6.4, 3.6, 1.95, (g) => {
  toasterBody = box(1.3, 0.85, 0.85, '#ff6f6f', 0, 1.43, 0, 0.22, g);
  box(0.8, 0.05, 0.12, '#333', 0, 1.87, -0.15, 0, g); box(0.8, 0.05, 0.12, '#333', 0, 1.87, 0.15, 0, g);
  box(0.12, 0.25, 0.12, '#444', 0.7, 1.5, 0, 0, g);
});
let ovenWin;
station('oven', 'Духовка', 8.5, 3.6, 2.7, (g) => {
  box(1.9, 1.7, 1.5, '#e4e4e4', 0, 1.85, 0, 0.12, g);
  ovenWin = mesh(new THREE.BoxGeometry(1.3, 0.8, 0.05), '#333', 0, 1.75, 0.76, g, { emissive: '#ff7a1a', emissiveIntensity: 0 });
  box(1.2, 0.08, 0.1, '#999', 0, 2.3, 0.8, 0, g);
  [-0.5, 0, 0.5].forEach((x) => cyl(0.08, 0.08, 0.06, '#666', x, 2.55, 0.76, g).rotation.x = Math.PI / 2);
});

// полки на правой стене
for (let i = 0; i < 2; i++) box(0.6, 0.1, 6, '#c98b5b', 11.9, 2.6 + i * 1.4, -2);
['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#f78c6b', '#a0e426'].forEach((c, i) => cyl(0.26, 0.26, 0.55, c, 11.9, 2.95 + Math.floor(i / 3) * 1.4, -3.6 + (i % 3) * 1.6));
const extraShelf = new THREE.Group(); scene.add(extraShelf);
box(0.6, 0.1, 6, '#c98b5b', 11.9, 5.4, -2, 0, extraShelf);
['#ffadad', '#ffd6a5', '#caffbf', '#9bf6ff'].forEach((c, i) => cyl(0.24, 0.24, 0.5, c, 11.9, 5.72, -4 + i * 1.3, extraShelf));
box(0.6, 0.1, 4, '#c98b5b', -11.9, 4.6, 0, 0, extraShelf);
['#bdb2ff', '#ffc6ff', '#fdffb6'].forEach((c, i) => cyl(0.24, 0.24, 0.5, c, -11.9, 4.92, -1.2 + i * 1.2, extraShelf));

/* ---- стойка выдачи ---- */
box(17, 1.3, 1.2, '#b5651d', 0, 0.65, -0.8, 0.1);
box(17.4, 0.15, 1.5, '#fff3e6', 0, 1.36, -0.8);
station('serve', 'Звонок', -7.3, -0.8, 1.75, (g) => {
  cyl(0.3, 0.38, 0.08, '#8a5a3c', 0, 1.47, 0, g);
  mesh(new THREE.SphereGeometry(0.3, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), '#f2c14e', 0, 1.5, 0, g, { metalness: 0.6, roughness: 0.3 });
  sph(0.06, '#f2c14e', 0, 1.83, 0, g);
});
ST.serve.label = 'Звонок 🛎';

/* ---- зал: столики ---- */
const tableTops = [], chairs = [];
const SEATS = [];
[-6, 0, 6].forEach((x) => {
  tableTops.push(cyl(1.25, 1.25, 0.14, '#d8b48f', x, 1.25, -7));
  cyl(0.13, 0.13, 1.2, '#8a5a3c', x, 0.62, -7); cyl(0.6, 0.6, 0.06, '#8a5a3c', x, 0.03, -7);
  [-1.8, 1.8].forEach((dx) => { chairs.push(cyl(0.48, 0.48, 0.12, '#c08c63', x + dx, 0.75, -7)); cyl(0.08, 0.08, 0.7, '#8a5a3c', x + dx, 0.37, -7); SEATS.push({ x: x + dx, z: -7, taken: null }); });
  cyl(0.12, 0.1, 0.25, '#fff', x + 0.3, 1.45, -7.2); // чашечка
});
function paintTables() {
  const tc = has('tables') ? ['#ffadad', '#caffbf', '#a0c4ff'] : ['#d8b48f', '#d8b48f', '#d8b48f'];
  const cc = has('tables') ? ['#ff8a5b', '#6bbf9f', '#ffd166', '#f28482', '#9b8cff', '#ff8a5b'] : Array(6).fill('#c08c63');
  tableTops.forEach((t, i) => t.material.color.set(tc[i])); chairs.forEach((c, i) => c.material.color.set(cc[i]));
}
// растение (улучшение)
const plant = new THREE.Group(); scene.add(plant);
cyl(0.55, 0.42, 0.9, '#c9774e', -9, 0.45, -9.3, plant);
sph(0.75, '#5cb85c', -9, 1.6, -9.3, plant); sph(0.55, '#6fcf6f', -9.5, 2.2, -9.1, plant); sph(0.5, '#4fa84f', -8.6, 2.3, -9.4, plant);
sph(0.15, '#ff8fab', -9.2, 2.6, -8.9, plant); sph(0.13, '#ffd166', -8.7, 1.9, -8.8, plant);
// маленький кактус всегда
cyl(0.25, 0.2, 0.35, '#e07a5f', -2.6, 2.75, -10.05); cyl(0.12, 0.12, 0.45, '#5cb85c', -2.6, 3.1, -10.05);

function applyUpgrades() {
  drawSign(); paintTables(); plant.visible = has('plant'); extraShelf.visible = has('shelf');
  toasterBody.material.color.set(has('toaster') ? '#4ecdc4' : '#ff6f6f');
  toasterBody.material.metalness = has('toaster') ? 0.4 : 0;
}

/* ---- жетоны ингредиентов на станциях ---- */
const tokens = new THREE.Group(); scene.add(tokens);
const anims = [];
function addToken(ingId, stId, animate = true) {
  const s = ST[stId], c = ING[ingId].c;
  const inside = stId === 'jug' || stId === 'bowl';
  const r = inside ? 0.28 : stId === 'stove' ? 0.38 : 0.5;
  const m = new THREE.Mesh(ingId === 'water' || ingId === 'milk' ? new THREE.CylinderGeometry(r, r, 0.16, 20) : new THREE.CylinderGeometry(r, r * 0.95, 0.14, 20), mat(c, ingId === 'water' ? { transparent: true, opacity: 0.6 } : {}));
  m.castShadow = true;
  const base = stId === 'stove' ? new THREE.Vector3(s.top.x - 0.45, 1.42, s.top.z) : s.top.clone();
  m.position.copy(base); m.position.y += s.stack * 0.15;
  if (inside) { m.position.x += (Math.random() - 0.5) * 0.15; m.position.z += (Math.random() - 0.5) * 0.15; }
  s.stack++;
  tokens.add(m);
  if (animate) { m.scale.setScalar(0.01); anims.push({ t: 0, dur: 0.35, fn: (k) => m.scale.setScalar(k < 0.7 ? k / 0.7 * 1.2 : 1.2 - (k - 0.7) / 0.3 * 0.2) }); }
}
function clearTokens() { while (tokens.children.length) { const m = tokens.children.pop(); m.geometry.dispose(); m.material.dispose(); } Object.values(ST).forEach((s) => (s.stack = 0)); }
function rebuildTokens(o) {
  clearTokens(); if (!o) return;
  const steps = RECIPES[o.recipe].steps;
  for (let i = 0; i < o.step && i < steps.length; i++) if (steps[i].ing) addToken(steps[i].ing, steps[i].at, false);
}

/* ---- гости ---- */
function makeGuest(type) {
  const T = TYPES[type], g = new THREE.Group();
  const body = mesh(new THREE.CapsuleGeometry(0.55, 0.9, 6, 16), T.body, 0, 1.1, 0, g);
  mesh(new THREE.CapsuleGeometry(0.16, 0.5, 4, 8), T.body, -0.62, 1.2, 0.05, g).rotation.z = 0.25;
  mesh(new THREE.CapsuleGeometry(0.16, 0.5, 4, 8), T.body, 0.62, 1.2, 0.05, g).rotation.z = -0.25;
  const head = new THREE.Group(); head.position.y = 2.35; g.add(head);
  sph(0.56, '#ffd9b8', 0, 0, 0, head);
  const dark = '#2d1b12';
  const eyes = [-0.19, 0.19].map((x) => sph(0.075, dark, x, 0.08, 0.5, head));
  const smile = mesh(new THREE.TorusGeometry(0.15, 0.035, 6, 14, Math.PI), dark, 0, -0.1, 0.52, head); smile.rotation.z = Math.PI;
  [-0.32, 0.32].forEach((x) => { const ch = sph(0.09, '#ff9e9e', x, -0.07, 0.45, head); ch.scale.z = 0.4; });
  if (T.hatKind === 'cap') { cyl(0.5, 0.56, 0.3, T.hat, 0, 0.42, 0, head); box(0.6, 0.06, 0.45, T.hat, 0, 0.3, 0.55, 0, head); }
  if (T.hatKind === 'sun') { cyl(0.9, 0.9, 0.05, T.hat, 0, 0.35, 0, head); cyl(0.42, 0.48, 0.35, T.hat, 0, 0.52, 0, head); cyl(0.49, 0.49, 0.08, '#e76f51', 0, 0.4, 0, head); }
  if (T.hatKind === 'hair') { const h = mesh(new THREE.SphereGeometry(0.6, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2.2), T.hat, 0, 0.05, -0.05, head); sph(0.25, T.hat, 0, 0.55, -0.25, head); [-0.19, 0.19].forEach((x) => mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 16), '#555', x, 0.08, 0.53, head)); void h; }
  if (T.hatKind === 'beret') { const b = cyl(0.55, 0.5, 0.15, T.hat, 0.08, 0.45, 0, head); b.rotation.z = -0.2; mesh(new THREE.TorusGeometry(0.13, 0.025, 6, 16), '#d4af37', 0.19, 0.08, 0.55, head); }
  if (T.hatKind === 'beanie') { mesh(new THREE.SphereGeometry(0.58, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), T.hat, 0, 0.12, 0, head); sph(0.14, '#fff', 0, 0.72, 0, head); }
  g.traverse((o) => { if (o.isMesh) pickables.push(o); });
  scene.add(g);
  return { group: g, body, head, eyes, smile };
}
function setMood(gu, mood) {
  const s = gu.vis.smile;
  if (mood === 'sad') { s.rotation.z = 0; s.position.y = -0.2; } else { s.rotation.z = Math.PI; s.position.y = -0.1; }
  s.scale.setScalar(mood === 'happy' ? 1.35 : 1);
}

/* =========================== КАМЕРА / РАЗМЕР =========================== */
function resize() {
  const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false);
  const narrow = w <= 700;
  const recipeEl = $('#recipe'), trayEl = $('#tray');
  const recipeVisible = !recipeEl.classList.contains('hidden');
  let p = 0, q = 0; const t = narrow ? 50 : 60;
  if (!narrow && recipeVisible) p = w - recipeEl.getBoundingClientRect().left;
  if (!trayEl.classList.contains('hidden')) q = h - trayEl.getBoundingClientRect().top;
  if (narrow && recipeVisible) q = h - recipeEl.getBoundingClientRect().top;
  if (!game.running && !game.started) { p = 0; q = 0; }
  const fullW = w + p, d = q - t, fullH = h + Math.abs(d), y0 = d > 0 ? d : 0;
  camera.aspect = fullW / fullH; camera.fov = 40;
  const T = Math.tan(THREE.MathUtils.degToRad(20));
  const hTan = T * (w - p) / fullH, vTan = T * (h - q - t) / fullH;
  const halfW = w - p < h - q - t ? 9.2 : 10.2;
  const dist = Math.max(halfW / Math.max(hTan, 0.05), 6.4 / Math.max(vTan, 0.05));
  camera.position.copy(CAM_TARGET).addScaledVector(CAM_DIR, clamp(dist, 12, 60));
  camera.lookAt(CAM_TARGET);
  camera.setViewOffset(fullW, fullH, p, y0, w, h);
  camera.updateProjectionMatrix();
}
addEventListener('resize', () => requestAnimationFrame(resize));

/* =========================== ИГРА =========================== */
const game = {
  started: false, running: false, paused: false, time: 0,
  guests: [], orders: [], active: null, held: null,
  plan: [], spawned: 0, nextSpawn: 0, slots: [null, null, null],
  stats: null, ending: false, tutorial: false, tutStage: 0, hintUntil: 0, orderSeq: 0,
};
const SLOT_X = [-4.6, 0, 4.6], SLOT_Z = -2.7, DOOR = { x: -12.6, z: -4.5 }, INSIDE = { x: -10, z: -4.5 };

function stepsOf(o) { return [...RECIPES[o.recipe].steps, SERVE_STEP]; }
function curStep(o) { return o ? stepsOf(o)[o.step] : null; }

function pickRecipe(type) {
  const T = TYPES[type], un = save.unlocked;
  if (type === 'regular') {
    if (!save.fav || !un.includes(save.fav)) { save.fav = rand(un); persist(); }
    if (Math.random() < 0.7) return save.fav;
  }
  if (type === 'tourist') { const exotic = un.filter((r) => !STARTER.includes(r)); if (exotic.length && Math.random() < 0.75) return rand(exotic); }
  const liked = T.likes ? T.likes.filter((r) => un.includes(r)) : [];
  return liked.length ? rand(liked) : rand(un);
}
function makePlan(day) {
  if (day === 1) return [{ type: 'school', recipe: 'toast' }, { type: 'tourist', recipe: 'lemonade' }, { type: 'elder', recipe: 'salad' }];
  const n = Math.min(3 + day, 10), pool = ['school', 'tourist', 'elder', 'school', 'tourist', 'elder', 'critic', 'regular'];
  const plan = [];
  for (let i = 0; i < n; i++) { const type = i === 1 ? 'regular' : i === 3 ? 'critic' : rand(pool); plan.push({ type, recipe: pickRecipe(type) }); }
  return plan;
}

function startDay() {
  // очистка
  game.guests.forEach((g) => { scene.remove(g.group); g.bubble?.remove(); g.group.traverse((o) => { if (o.isMesh) { const i = pickables.indexOf(o); if (i >= 0) pickables.splice(i, 1); } }); });
  SEATS.forEach((s) => (s.taken = null));
  Object.assign(game, { guests: [], orders: [], active: null, held: null, spawned: 0, slots: [null, null, null], time: 0, ending: false, hintUntil: 0 });
  game.plan = makePlan(save.day);
  game.nextSpawn = 1.2;
  game.stats = { served: 0, correct: 0, left: 0, coins: 0, repStart: save.rep, total: game.plan.length };
  game.tutorial = !save.tutorialDone && save.day === 1;
  game.tutStage = 0;
  game.started = true; game.running = true; game.paused = false;
  clearTokens(); applyUpgrades(); buildTray(); renderPanel(); updateHUD();
  ['#recipe', '#tray', '#hud'].forEach((s) => $(s).classList.remove('hidden'));
  $('#coach').classList.toggle('hidden', !game.tutorial);
  if (game.tutorial) coach('Привет! Это твоё кафе ☕ Сейчас придёт первый гость.');
  resize();
}

function spawnGuest(entry) {
  const slot = game.slots.indexOf(null); if (slot < 0) return false;
  const vis = makeGuest(entry.type), T = TYPES[entry.type];
  const dayK = 1 - Math.min(0.3, (save.day - 1) * 0.035);
  const maxP = T.patience * dayK * (has('shelf') ? 1.2 : 1);
  const gu = { id: ++game.orderSeq, type: entry.type, recipe: entry.recipe, vis, group: vis.group, state: 'enter', path: [INSIDE, { x: SLOT_X[slot], z: SLOT_Z }], slot, patience: maxP, maxP, order: null, bubble: null, seat: null, timer: 0, phase: Math.random() * 6 };
  game.slots[slot] = gu;
  gu.group.position.set(DOOR.x, 0, DOOR.z);
  gu.group.traverse((o) => { if (o.isMesh) o.userData.guest = gu; });
  game.guests.push(gu); game.spawned++;
  Snd.door(); updateHUD();
  return true;
}

function guestArrived(gu) {
  if (gu.state === 'enter') {
    gu.state = 'wait'; gu.group.rotation.y = 0;
    const o = { id: gu.id, guest: gu, recipe: gu.recipe, step: 0, mistakes: 0, cooking: null };
    gu.order = o; game.orders.push(o);
    makeBubble(gu);
    Snd.pick();
    if (!game.active) selectOrder(o);
    if (game.tutorial && game.tutStage === 0) { game.tutStage = 1; tutorialTick(); }
    renderPanel();
  } else if (gu.state === 'toSeat') {
    gu.state = 'sit'; gu.timer = 5 + Math.random() * 3; gu.group.position.y = 0.25; gu.group.rotation.y = gu.seat.x < Math.round(gu.seat.x / 6) * 6 ? Math.PI / 2 : -Math.PI / 2;
  } else if (gu.state === 'leave') {
    removeGuest(gu);
  }
}
function removeGuest(gu) {
  scene.remove(gu.group); gu.bubble?.remove();
  gu.group.traverse((o) => { if (o.isMesh) { const i = pickables.indexOf(o); if (i >= 0) pickables.splice(i, 1); o.geometry.dispose(); o.material.dispose(); } });
  game.guests.splice(game.guests.indexOf(gu), 1);
}
function freeSlot(gu) { if (gu.slot != null && game.slots[gu.slot] === gu) game.slots[gu.slot] = null; gu.slot = null; }
function sendHome(gu) {
  const p = gu.group.position;
  gu.state = 'leave'; gu.group.position.y = 0;
  gu.path = [{ x: p.x, z: -4.5 }, INSIDE, DOOR];
}

function makeBubble(gu) {
  const b = document.createElement('div'); b.className = 'bubble';
  const R = RECIPES[gu.recipe], T = TYPES[gu.type];
  const icons = R.steps.filter((s) => s.ing).map((s) => ING[s.ing].e).filter((e, i, a) => a.indexOf(e) === i).join('');
  b.innerHTML = `<div class="who">${T.e} ${T.name}</div><div class="dish">${R.e} ${R.name}</div><div class="icons">${icons}</div><div class="patience"><i></i></div>`;
  b.addEventListener('pointerup', (e) => { e.stopPropagation(); onGuestClick(gu); });
  $('#bubbles').appendChild(b); gu.bubble = b; gu.bar = b.querySelector('.patience i');
}

function selectOrder(o) {
  if (game.active === o) return;
  game.active = o; rebuildTokens(o); setHeld(null);
  game.guests.forEach((g) => g.bubble?.classList.toggle('active', g.order === o && !!o));
  renderPanel();
}
function pickNextOrder() {
  const next = game.orders.slice().sort((a, b) => a.guest.patience - b.guest.patience)[0] || null;
  game.active = null; selectOrder(next);
  if (!next) { clearTokens(); renderPanel(); }
}

function onGuestClick(gu) {
  if (!game.running || game.paused || !gu.order) return;
  const o = gu.order;
  if (game.active === o && curStep(o).serve) return tryAction('serve', game.held);
  if (game.active !== o) { selectOrder(o); Snd.pick(); say(`Готовим: ${RECIPES[o.recipe].e} ${RECIPES[o.recipe].name}`); }
  else if (curStep(o).serve) tryAction('serve', null);
}

function mistake(o, text) {
  o.mistakes++; Snd.err(); say('🙂 ' + text, 3200); game.hintUntil = game.time + 4;
  updateHighlights();
}

function tryAction(stId, ingId) {
  const o = game.active;
  if (!o) { say('Пока нет заказа — подожди гостя 🙂'); return false; }
  if (o.cooking) { say('Подожди чуть-чуть, ещё готовится… ⏳'); return false; }
  const s = curStep(o), L = (id) => `«${ST[id].label}»`;
  if (s.serve) {
    if (stId === 'serve') { serve(o); return true; }
    say(`${RECIPES[o.recipe].e} Блюдо готово! Нажми на звонок 🛎 на стойке или на гостя`); setHeld(null); return false;
  }
  if (stId === 'fridge' && !ingId) { say('Все продукты уже лежат в лотке внизу 👇'); return false; }
  if (s.ing) {
    const I = ING[s.ing];
    if (!ingId) { say(`Сначала возьми ${I.e} ${I.n} в лотке внизу, потом нажми на ${L(s.at)}`); game.hintUntil = game.time + 4; updateHighlights(); return false; }
    if (ingId !== s.ing) { mistake(o, `Сейчас нужен ${I.e} ${I.n}. ${s.text}.`); setHeld(null); return false; }
    if (stId !== s.at) { mistake(o, `${I.e} ${I.n} нужно положить сюда: ${L(s.at)}. ${s.text}.`); return false; }
  } else {
    if (ingId) { say(`Сейчас ничего брать не нужно. ${s.text} — нажми на ${L(s.at)}`); setHeld(null); game.hintUntil = game.time + 4; updateHighlights(); return false; }
    if (stId !== s.at) { mistake(o, `${s.text} — для этого нажми на ${L(s.at)}.`); return false; }
  }
  doStep(o, s); return true;
}

function doStep(o, s) {
  if (s.ing) { addToken(s.ing, s.at); setHeld(null); Snd.put(); if (s.ing === 'water' || s.ing === 'milk') Snd.pour(); }
  const fast = has('toaster') && ['toaster', 'oven', 'stove'].includes(s.at);
  const dur = (s.dur || 0) * (fast ? 0.5 : 1);
  if (dur > 0) {
    o.cooking = { t: 0, dur, at: s.at };
    if (s.at === 'board') Snd.chop(dur); else if (s.at === 'bowl' || s.at === 'jug') Snd.mix(dur); else Snd.fry(dur);
    renderPanel(); updateHighlights();
  } else completeStep(o);
}
function completeStep(o) {
  const s = curStep(o);
  o.cooking = null; o.step++;
  if (game.active === o) {
    floatAt(ST[s.at].top, '✓');
    if (curStep(o).serve) { Snd.ding(); floatAt(ST.plate.top, `${RECIPES[o.recipe].e} Готово!`, '', 0.8); o.guest.bubble?.classList.add('ready'); }
    else Snd.ok();
  }
  game.hintUntil = 0;
  renderPanel(); updateHighlights();
  if (game.tutorial) tutorialTick();
}

function serve(o) {
  const gu = o.guest, R = RECIPES[o.recipe], ratio = gu.patience / gu.maxP;
  let coins = R.price + Math.round(R.price * 0.5 * ratio) + (gu.type === 'regular' && o.recipe === save.fav ? 3 : 0);
  let rep = 0.1;
  if (gu.type === 'critic') rep += o.mistakes === 0 ? 0.3 : -0.15;
  if (has('sign')) rep += 0.02;
  save.coins += coins; save.rep = clamp(save.rep + rep, 0, 5);
  game.stats.served++; if (o.mistakes === 0) game.stats.correct++; game.stats.coins += coins;
  Snd.ding(); setTimeout(() => Snd.coin(), 250);
  const head = gu.group.position.clone(); head.y = 3.2;
  floatAt(head, `+${coins} 🪙`, 'coin');
  if (gu.type === 'critic') setTimeout(() => floatAt(head, o.mistakes === 0 ? '⭐ Идеально!' : '🤔 Неточно', o.mistakes === 0 ? '' : 'bad', 0), 500);
  bumpHUD();
  // гость уходит за столик
  game.orders.splice(game.orders.indexOf(o), 1);
  gu.order = null; gu.bubble?.remove(); gu.bubble = null;
  setMood(gu, 'happy'); gu.jump = 0.6;
  freeSlot(gu);
  const seat = SEATS.filter((s) => !s.taken).sort(() => Math.random() - 0.5)[0];
  if (seat) { seat.taken = gu; gu.seat = seat; gu.state = 'toSeat'; gu.path = [{ x: gu.group.position.x, z: -4.5 }, { x: seat.x, z: -4.5 }, { x: seat.x, z: seat.z }]; }
  else sendHome(gu);
  persist(); clearTokens(); pickNextOrder(); updateHUD();
  if (game.tutorial) tutorialTick(true);
}

function guestGivesUp(gu) {
  const o = gu.order;
  game.orders.splice(game.orders.indexOf(o), 1); gu.order = null;
  gu.bubble?.remove(); gu.bubble = null;
  setMood(gu, 'sad'); freeSlot(gu); sendHome(gu);
  save.rep = clamp(save.rep - 0.15, 0, 5); game.stats.left++;
  Snd.sad(); say(`${TYPES[gu.type].e} Гость не дождался и ушёл. Ничего, в следующий раз получится!`, 3000);
  if (game.active === o) { clearTokens(); pickNextOrder(); }
  persist(); updateHUD();
}

/* ---- обучение ---- */
function coach(text, withOk = false) {
  $('#coachText').innerHTML = text; $('#coachOk').classList.toggle('hidden', !withOk); $('#coach').classList.remove('hidden');
}
function tutorialTick(served = false) {
  if (!game.tutorial || game.tutStage >= 3) return;
  if (served) {
    game.tutStage = 3;
    coach('Отлично! Первый заказ подан 🎉<br>Дальше — сам. Следи за полосками терпения, а если забудешь шаг — жми «💡 Подсказка».', true);
    return;
  }
  const o = game.active; if (!o) return;
  if (game.tutStage === 1) coach(`Над гостем — его заказ: ${RECIPES[o.recipe].e} ${RECIPES[o.recipe].name}. Справа — рецепт по шагам.<br><b>${hintText(o)}</b>`);
  else coach(`<b>${hintText(o)}</b>`);
  game.tutStage = Math.max(game.tutStage, o.step > 0 ? 2 : 1);
}
function endTutorial() {
  game.tutorial = false; save.tutorialDone = true; persist();
  $('#coach').classList.add('hidden'); updateHighlights();
}

/* ---- подсказки ---- */
function hintText(o) {
  const s = curStep(o); if (!s) return '';
  if (o.cooking) return 'Готовится… подожди пару секунд ⏳';
  if (s.serve) return 'Нажми на звонок 🛎 на стойке (или на самого гостя), чтобы подать заказ';
  const L = `«${ST[s.at].label}»`;
  if (s.ing) {
    const I = ING[s.ing];
    return game.held === s.ing ? `Теперь нажми на ${L} — ${s.text.toLowerCase()}` : `${s.text}: нажми ${I.e} ${I.n} в лотке внизу, потом ${L} (или перетащи)`;
  }
  return `${s.text}: нажми на ${L}`;
}
function showHint() {
  const o = game.active;
  if (!o) { say(game.orders.length ? 'Нажми на гостя, чтобы выбрать заказ' : 'Пока гостей нет — скоро кто-нибудь зайдёт ☕'); return; }
  game.hintUntil = game.time + 6; say('💡 ' + hintText(o), 4500); updateHighlights(); Snd.pick();
}
let lastHL = '';
function updateHighlights() {
  const o = game.active, s = curStep(o);
  const wantIng = s && s.ing && !o.cooking && game.held !== s.ing ? s.ing : null;
  const wantSt = s && !o.cooking && (!s.ing || game.held === s.ing) ? s.at : null;
  document.querySelectorAll('.ing').forEach((b) => b.classList.toggle('glow', b.dataset.ing === wantIng));
  Object.values(ST).forEach((st) => st.labelEl?.classList.toggle('next', (s && st.id === s.at && !o.cooking) || false));
  game.hl = { ing: wantIng, st: wantSt };
  lastHL = `${wantIng}|${wantSt}`;
}

/* =========================== ИНТЕРФЕЙС =========================== */
let toastTimer;
function say(text, ms = 2600) {
  const t = $('#toast'); t.innerHTML = text; t.classList.remove('hidden');
  t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), ms);
}
const projV = new THREE.Vector3();
function toScreen(v3) { projV.copy(v3).project(camera); return { x: (projV.x + 1) / 2 * innerWidth, y: (1 - projV.y) / 2 * innerHeight, behind: projV.z > 1 }; }
function floatAt(v3, text, cls = '', dy = 0.5) {
  const p = toScreen(new THREE.Vector3(v3.x, v3.y + dy, v3.z));
  const el = document.createElement('div'); el.className = 'float ' + cls; el.textContent = text;
  el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; $('#floats').appendChild(el);
  setTimeout(() => el.remove(), 1200);
}
function updateHUD() {
  $('#day').textContent = save.day; $('#coins').textContent = save.coins; $('#rep').textContent = save.rep.toFixed(1);
  $('#guests').textContent = `${game.stats ? game.stats.served + game.stats.left : 0}/${game.plan.length || 0}`;
}
function bumpHUD() { ['#coins', '#rep'].forEach((s) => { const p = $(s).parentElement; p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }); }

function buildTray() {
  const need = new Set(); save.unlocked.forEach((r) => RECIPES[r].steps.forEach((s) => s.ing && need.add(s.ing)));
  const tray = $('#tray'); tray.innerHTML = '';
  Object.keys(ING).filter((k) => need.has(k)).forEach((k) => {
    const b = document.createElement('button'); b.className = 'ing'; b.dataset.ing = k;
    b.innerHTML = `${ING[k].e}<span>${ING[k].n.replace('Тесто для блинов', 'Тесто блин.').replace('Томатный соус', 'Соус')}</span>`;
    b.addEventListener('pointerdown', (e) => trayDown(e, k));
    tray.appendChild(b);
  });
  updateHighlights();
}
function setHeld(k) {
  game.held = k;
  document.querySelectorAll('.ing').forEach((b) => b.classList.toggle('held', b.dataset.ing === k));
  $('#ghost').classList.toggle('hidden', !k); if (k) $('#ghost').textContent = ING[k].e;
  updateHighlights();
  if (game.tutorial && game.active) tutorialTick();
}

function renderPanel() {
  const o = game.active, body = $('#recipeBody');
  if (!o) {
    body.innerHTML = `<div class="recipe-title">${game.orders.length ? 'Выбери заказ' : 'Ждём гостей…'}</div><div class="recipe-empty">${game.orders.length ? 'Нажми на гостя или его пузырь' : 'Скоро кто-нибудь зайдёт ☕'}</div>`;
    return;
  }
  const R = RECIPES[o.recipe], T = TYPES[o.guest.type];
  const items = stepsOf(o).map((s, i) => {
    const icon = s.serve ? '🛎' : s.ing ? ING[s.ing].e : s.at === 'toaster' || s.at === 'oven' || s.at === 'stove' ? '🔥' : s.at === 'board' ? '🔪' : '🥄';
    const cls = i < o.step ? 'done' : i === o.step ? 'next' : '';
    const prog = i === o.step && o.cooking ? '<div class="prog" style="width:0%"></div>' : '';
    return `<li class="${cls}">${icon} ${s.serve ? 'Подать гостю' : s.text}${prog}</li>`;
  }).join('');
  body.innerHTML = `<div class="recipe-title">${R.e} ${R.name}</div><div class="recipe-for">для: ${T.e} ${T.name}</div><ol class="steps">${items}</ol>`;
}

function buildLabels() {
  const wrap = $('#labels');
  Object.values(ST).forEach((s) => {
    const l = document.createElement('div'); l.className = 'label'; l.innerHTML = `<span>${s.label}</span>`; wrap.appendChild(l); s.labelEl = l;
    l.addEventListener('pointerup', (e) => { if (drag || !game.running || game.paused) return; e.stopPropagation(); tryAction(s.id, game.held); });
  });
}

/* ---- ввод: клик, касание, перетаскивание ---- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function pickAt(x, y) {
  ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(pickables, false);
  const g = hits.find((h) => h.object.userData.guest); const st = hits.find((h) => h.object.userData.station);
  if (g && (!st || g.distance < st.distance)) return g.object.userData;
  return st ? st.object.userData : null;
}
let drag = null;
function trayDown(e, k) {
  if (!game.running || game.paused) return;
  Snd.init();
  drag = { k, x: e.clientX, y: e.clientY, moved: false, wasHeld: game.held === k };
  e.preventDefault();
}
addEventListener('pointermove', (e) => {
  if (game.held || drag?.moved) { const g = $('#ghost'); g.style.left = e.clientX + 'px'; g.style.top = e.clientY - 24 + 'px'; }
  if (drag && !drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 10) { drag.moved = true; setHeld(drag.k); Snd.pick(); }
});
addEventListener('pointerup', (e) => {
  if (!drag) return;
  const d = drag; drag = null;
  if (d.moved) {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const lab = el?.closest?.('.label'); if (lab) { const st = Object.values(ST).find((x) => x.labelEl === lab); if (st) { tryAction(st.id, d.k); return; } }
    if (el === canvas) { const u = pickAt(e.clientX, e.clientY); if (u?.station) { tryAction(u.station, d.k); return; } if (u?.guest) { onGuestClick(u.guest); return; } }
    say('Перетащи продукт на нужную станцию на кухне 👆'); return;
  }
  if (d.wasHeld) setHeld(null); else { setHeld(d.k); Snd.pick(); }
});
let downPos = null;
canvas.addEventListener('pointerdown', (e) => { downPos = { x: e.clientX, y: e.clientY }; Snd.init(); });
canvas.addEventListener('pointerup', (e) => {
  if (!downPos || drag || !game.running || game.paused) return;
  if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 12) return;
  const u = pickAt(e.clientX, e.clientY);
  if (u?.station) tryAction(u.station, game.held);
  else if (u?.guest) onGuestClick(u.guest);
  else if (game.held) { setHeld(null); }
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' || e.key === 'p' || e.key === 'з') togglePause();
  if (e.key === 'h' || e.key === 'р') showHint();
});

/* ---- кнопки и экраны ---- */
function show(id, on = true) { $(id).classList.toggle('hidden', !on); }
function togglePause(force) {
  if (!game.running) return;
  game.paused = force ?? !game.paused; show('#pause', game.paused);
  $('#vol').value = save.vol; $('#musicOn').checked = save.musicOn; $('#soundOn').checked = save.sfxOn;
}
$('#btnPause').onclick = () => togglePause();
$('#btnResume').onclick = () => togglePause(false);
$('#btnRestartDay').onclick = () => { if (game.stats) { save.coins -= game.stats.coins; save.rep = game.stats.repStart; persist(); } togglePause(false); startDay(); };
$('#btnHint').onclick = () => showHint();
$('#btnSound').onclick = () => { Snd.init(); save.muted = !save.muted; persist(); Snd.apply(); $('#btnSound').textContent = save.muted ? '🔇' : '🔊'; };
$('#vol').oninput = (e) => { save.vol = +e.target.value; if (save.vol > 0 && save.muted) { save.muted = false; $('#btnSound').textContent = '🔊'; } persist(); Snd.apply(); };
$('#musicOn').onchange = (e) => { save.musicOn = e.target.checked; persist(); Snd.apply(); };
$('#soundOn').onchange = (e) => { save.sfxOn = e.target.checked; persist(); Snd.apply(); };
$('#coachOk').onclick = () => endTutorial();
$('#coachSkip').onclick = () => { endTutorial(); say('Обучение пропущено. Подсказка всегда под рецептом 💡'); };
$('#btnStart').onclick = () => { Snd.init(); show('#start', false); startDay(); };
$('#btnReset').onclick = () => { const keep = { vol: save.vol, muted: save.muted, musicOn: save.musicOn, sfxOn: save.sfxOn }; save = Object.assign(defaultSave(), keep); persist(); refreshStart(); applyUpgrades(); updateHUD(); };
$('#btnNextDay').onclick = () => { show('#results', false); startDay(); };
$('#btnShop').onclick = () => { show('#results', false); openShop(); };
$('#btnShopBack').onclick = () => { show('#shop', false); show('#results', true); renderResults(); };
document.addEventListener('visibilitychange', () => { if (document.hidden && game.running && !game.paused) togglePause(true); });

function refreshStart() {
  const cont = save.day > 1 || save.coins > 0;
  $('#btnStart').textContent = cont ? `Продолжить — день ${save.day}` : 'Начать';
  show('#btnReset', cont);
}

function endDay() {
  game.running = false; game.started = false; setHeld(null);
  ['#recipe', '#tray', '#coach', '#toast', '#arrow'].forEach((s) => show(s, false));
  clearTokens();
  game.result = { ...game.stats, day: save.day, repEnd: save.rep };
  save.day++; persist();
  Snd.fanfare();
  renderResults(); show('#results', true); resize();
}
function renderResults() {
  const r = game.result; if (!r) return;
  const dRep = r.repEnd - r.repStart;
  const repTxt = dRep > 0.001 ? `<b style="color:#3b9a2e">▲ +${dRep.toFixed(1)}</b>` : dRep < -0.001 ? `<b style="color:#d9534f">▼ ${dRep.toFixed(1)}</b>` : '<b>без изменений</b>';
  $('#resTitle').textContent = `Итоги дня ${r.day} ${r.left === 0 ? '🎉' : '☕'}`;
  $('#resStats').innerHTML = `
    <div>👥 Гостей обслужено <b>${r.served} из ${r.total}</b></div>
    <div>✅ Заказов без ошибок <b>${r.correct}</b></div>
    <div>🪙 Заработано монет <b>+${r.coins}</b></div>
    <div>⭐ Репутация <span>${r.repEnd.toFixed(1)} ${repTxt}</span></div>
    <div>💰 Всего монет <b>${save.coins}</b></div>`;
  $('#btnNextDay').textContent = `День ${save.day} ▶`;
  const canBuy = SHOP.some((it) => !owned(it) && save.coins >= it.price);
  $('#btnShop').textContent = canBuy ? '🛍 Улучшения (есть что купить!)' : '🛍 Улучшения';
}
const owned = (it) => (it.kind === 'recipe' ? save.unlocked.includes(it.recipe) : has(it.id));
function openShop() {
  $('#shopCoins').textContent = save.coins;
  const list = $('#shopList'); list.innerHTML = '';
  SHOP.forEach((it) => {
    const own = owned(it), d = document.createElement('div');
    d.className = 'item' + (own ? ' owned' : '');
    d.innerHTML = `<div class="ico">${it.ico}</div><div class="nm">${it.name}</div><div class="ds">${it.desc}</div><button ${own || save.coins < it.price ? 'disabled' : ''}>${own ? '✓ Куплено' : `🪙 ${it.price}`}</button>`;
    d.querySelector('button').onclick = () => {
      if (own || save.coins < it.price) return;
      save.coins -= it.price;
      if (it.kind === 'recipe') save.unlocked.push(it.recipe); else save.upgrades.push(it.id);
      if (it.id === 'sign') save.rep = clamp(save.rep + 0.2, 0, 5);
      persist(); applyUpgrades(); Snd.coin(); updateHUD(); openShop();
    };
    list.appendChild(d);
  });
  show('#shop', true);
}

/* =========================== ЦИКЛ =========================== */
const tmp = new THREE.Vector3();
function updateGuests(dt, t) {
  for (const gu of [...game.guests]) {
    const pos = gu.group.position;
    if (gu.path && gu.path.length) {
      const tg = gu.path[0], dx = tg.x - pos.x, dz = tg.z - pos.z, dist = Math.hypot(dx, dz), sp = 3.4 * dt;
      if (dist <= sp) { pos.x = tg.x; pos.z = tg.z; gu.path.shift(); if (!gu.path.length) guestArrived(gu); }
      else { pos.x += dx / dist * sp; pos.z += dz / dist * sp; gu.group.rotation.y = Math.atan2(dx, dz); pos.y = Math.abs(Math.sin(t * 9 + gu.phase)) * 0.15; }
    } else if (gu.state === 'wait') {
      pos.y = Math.abs(Math.sin(t * 1.6 + gu.phase)) * 0.05;
      const frozen = game.tutorial && game.tutStage < 3;
      if (!frozen) gu.patience -= dt;
      const k = gu.patience / gu.maxP;
      if (gu.bar) { gu.bar.style.width = clamp(k * 100, 0, 100) + '%'; gu.bar.style.background = k > 0.5 ? '#7bc96f' : k > 0.25 ? '#f2b53a' : '#ef6f6f'; gu.bubble.classList.toggle('warn', k <= 0.25); }
      if (k < 0.25) setMood(gu, 'sad');
      if (gu.patience <= 0) guestGivesUp(gu);
    } else if (gu.state === 'sit') {
      gu.timer -= dt; pos.y = 0.25 + Math.abs(Math.sin(t * 2 + gu.phase)) * 0.03;
      if (gu.timer <= 0) { gu.seat.taken = null; gu.seat = null; sendHome(gu); }
    }
    if (gu.jump > 0) { gu.jump -= dt; pos.y += Math.sin((0.6 - gu.jump) / 0.6 * Math.PI) * 0.6; }
    gu.vis.head.rotation.z = Math.sin(t * 1.3 + gu.phase) * 0.06;
  }
}
function updateCooking(dt) {
  for (const o of game.orders) {
    if (!o.cooking) continue;
    o.cooking.t += dt;
    if (o.cooking.t >= o.cooking.dur) completeStep(o);
  }
}
function stationFX(t) {
  const cookAt = {}; game.orders.forEach((o) => { if (o.cooking) cookAt[o.cooking.at] = o.cooking.t / o.cooking.dur; });
  const glow = 0.25 + 0.25 * Math.sin(t * 6), hl = game.hl || {};
  for (const s of Object.values(ST)) {
    const cooking = cookAt[s.id] != null;
    const target = (hl.st === s.id && game.running);
    s.meshes.forEach((m) => { if (m.material.emissive && m !== ovenWin) { m.material.emissive.set(cooking ? '#ff7a1a' : '#ffcf40'); m.material.emissiveIntensity = cooking ? 0.15 + 0.1 * Math.sin(t * 20) : target ? glow : 0; } });
    s.group.position.x = s.top.x + (cooking && s.id !== 'board' ? Math.sin(t * 40) * 0.02 : 0);
    if (s.labelEl) {
      const bar = s.labelEl.querySelector('.bar');
      if (cooking) { if (!bar) s.labelEl.insertAdjacentHTML('beforeend', '<div class="bar"><i></i></div>'); s.labelEl.querySelector('.bar i').style.width = cookAt[s.id] * 100 + '%'; }
      else if (bar) bar.remove();
    }
  }
  knife.position.y = 1.3 + (cookAt.board != null ? Math.abs(Math.sin(t * 11)) * 0.35 : 0);
  knife.rotation.x = cookAt.board != null ? -Math.abs(Math.sin(t * 11)) * 0.4 : 0;
  pan.rotation.z = cookAt.stove != null ? Math.sin(t * 8) * 0.06 : 0;
  ovenWin.material.emissiveIntensity = cookAt.oven != null ? 0.6 + 0.2 * Math.sin(t * 5) : 0;
  ST.bowl.group.rotation.y = cookAt.bowl != null ? t * 6 : 0;
  ST.jug.group.rotation.z = cookAt.jug != null ? Math.sin(t * 14) * 0.05 : 0;
  // прогресс в панели
  const o = game.active, pr = document.querySelector('.steps .prog');
  if (o?.cooking && pr) pr.style.width = (o.cooking.t / o.cooking.dur * 100) + '%';
}
function placeOverlays() {
  for (const gu of game.guests) {
    if (!gu.bubble) continue;
    const p = toScreen(tmp.set(gu.group.position.x, 3.25, gu.group.position.z));
    gu.bubble.style.left = p.x + 'px'; gu.bubble.style.top = p.y + 'px';
  }
  for (const s of Object.values(ST)) {
    if (!s.labelEl) continue;
    const show = game.running;
    s.labelEl.style.display = show ? '' : 'none'; if (!show) continue;
    const p = toScreen(tmp.set(s.top.x, s.id === 'serve' ? 2.1 : 0.15, s.top.z + (s.id === 'serve' ? 0 : 0.95)));
    s.labelEl.style.left = p.x + 'px'; s.labelEl.style.top = p.y + 'px';
  }
  // стрелка-подсказка
  const arrow = $('#arrow'), o = game.active, s = curStep(o), hl = game.hl || {};
  const on = game.running && !game.paused && o && !o.cooking && s && (game.tutorial || game.time < game.hintUntil);
  arrow.classList.toggle('hidden', !on);
  if (on) {
    if (hl.ing) { const b = document.querySelector(`.ing[data-ing="${hl.ing}"]`); if (b) { const r = b.getBoundingClientRect(); arrow.style.left = r.left + r.width / 2 + 'px'; arrow.style.top = r.top - 2 + 'px'; } }
    else if (hl.st) { const st = ST[hl.st]; const p = toScreen(tmp.set(st.top.x, st.top.y + 1.3, st.top.z)); arrow.style.left = p.x + 'px'; arrow.style.top = p.y + 'px'; }
  }
}

const clock = new THREE.Clock();
let wall = 0;
function tick(dt) {
  wall += dt;
  const live = game.running && !game.paused;
  if (live) {
    game.time += dt;
    // появление гостей
    const tutHold = game.tutorial && game.tutStage < 3 && game.spawned >= 1;
    if (game.spawned < game.plan.length && game.time >= game.nextSpawn && !tutHold) {
      if (spawnGuest(game.plan[game.spawned])) game.nextSpawn = game.time + Math.max(7, 15 - save.day * 1.2) + Math.random() * 3;
      else game.nextSpawn = game.time + 1;
    }
    updateGuests(dt, game.time); updateCooking(dt);
    // конец дня
    if (!game.ending && game.spawned >= game.plan.length && game.orders.length === 0 && game.guests.every((g) => g.state !== 'enter' && g.state !== 'wait')) {
      game.ending = true; setTimeout(endDay, 2500);
    }
  }
  for (let i = anims.length - 1; i >= 0; i--) { const a = anims[i]; a.t += dt; a.fn(Math.min(1, a.t / a.dur)); if (a.t >= a.dur) anims.splice(i, 1); }
}
renderer.setAnimationLoop(() => {
  tick(Math.min(clock.getDelta(), 0.1));
  signLights.forEach((l, i) => (l.material.emissiveIntensity = 0.5 + 0.5 * Math.sin(wall * 3 + i)));
  stationFX(wall);
  placeOverlays();
  renderer.render(scene, camera);
});

/* =========================== СТАРТ =========================== */
buildLabels(); applyUpgrades(); updateHUD(); refreshStart(); resize();
$('#btnSound').textContent = save.muted ? '🔇' : '🔊';
show('#hud', true);
