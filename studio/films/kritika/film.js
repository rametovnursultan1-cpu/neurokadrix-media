// Reel: «Начальник сказал: переделай» · choose your level 1–5 (reaction to criticism) · staircase style
import { W, H, TAU, clamp, lerp, seg, eo, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, rays, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 1: 7.06, 2: 4.20, 3: 4.88, 4: 3.51, 5: 4.68, 6: 5.00, 7: 9.69 };
const T = { 1: .25 }; for (let i = 2; i <= 7; i++) T[i] = T[i - 1] + LD[i - 1] + (i === 2 ? .7 : .4);
const DUR = T[7] + LD[7] + 1.3;
const at = (i, f) => T[i] + LD[i] * f;
const CORAL = '#FF6B57', TEAL = '#14B8A6', YEL = '#FFD23F', BLU = '#4C6FFF', PUR = '#8B5CF6', WHITE = '#fff', SKIN = '#FFCF8A', PAPER = '#FFF8EC', RED = '#E63946';
const LC = [RED, CORAL, YEL, TEAL, BLU];
const BG = [['#3A1D2E', '#1E0F1A'], ['#3A1F14', '#1F100A'], ['#34300F', '#1C1A08'], ['#0F3432', '#081C1B'], ['#18245A', '#0C1330']];
const QUOTE = ['«Я ни на что|не гожусь»', '«Он ко мне|придирается»', 'Молча переделал,|но злюсь весь вечер', '«Что именно|не так?»', '«Спасибо!|Где мне расти?»'];
const TAG = ['ОБИДА НА СЕБЯ', 'ВИНОВАТ ДРУГОЙ', 'ТИХАЯ ЗЛОСТЬ', 'ВОПРОС → ДЕЛО', 'РОСТ'];
const MOOD = ['sad', 'angry', 'grumpy', 'focus', 'proud'];

function bg(t, c1, c2) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 3; const o = (t * 25) % 90;
  for (let x = -H; x < W + H; x += 90) { ctx.beginPath(); ctx.moveTo(x + o, 0); ctx.lineTo(x + o - H * .5, H); ctx.stroke(); }
}
function face(x, y, s, mood, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(8, 12, 110, 0, TAU); ctx.fill();
  ctx.fillStyle = mood === 'angry' ? '#FF9B7A' : SKIN; ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 10;
  const blink = Math.sin(t * 2.3) > .96 ? .15 : 1;
  const eyes = (ry = 16) => { for (const ex of [-40, 40]) { ctx.beginPath(); ctx.ellipse(ex, -15, 12, ry * blink, 0, 0, TAU); ctx.fill(); } };
  if (mood === 'sad') { ctx.beginPath(); ctx.moveTo(-65, -50); ctx.lineTo(-20, -62); ctx.moveTo(65, -50); ctx.lineTo(20, -62); ctx.stroke(); eyes(); ctx.beginPath(); ctx.arc(0, 70, 40, Math.PI + .4, -.4); ctx.stroke();
    ctx.fillStyle = '#7FD3FF'; const ty = (t * 120) % 80; ctx.beginPath(); ctx.ellipse(-42, 10 + ty, 9, 14, 0, 0, TAU); ctx.fill(); ctx.lineWidth = 4; ctx.stroke(); }
  else if (mood === 'angry') { ctx.beginPath(); ctx.moveTo(-70, -60); ctx.lineTo(-18, -38); ctx.moveTo(70, -60); ctx.lineTo(18, -38); ctx.stroke(); eyes(13); ctx.beginPath(); ctx.roundRect(-40, 40, 80, 26, 8); ctx.fill();
    ctx.strokeStyle = RED; ctx.lineWidth = 7; for (let i = 0; i < 3; i++) { const a = -.9 + i * .35, r = 140 + 8 * Math.sin(t * 12 + i); ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(Math.cos(a) * (r + 35), Math.sin(a) * (r + 35)); ctx.stroke(); } }
  else if (mood === 'grumpy') { ctx.beginPath(); ctx.moveTo(-65, -40); ctx.lineTo(-18, -40); ctx.moveTo(65, -40); ctx.lineTo(18, -40); ctx.stroke(); for (const ex of [-40, 40]) { ctx.beginPath(); ctx.arc(ex, -22, 12, 0, Math.PI); ctx.fill(); } ctx.beginPath(); ctx.moveTo(-35, 55); ctx.quadraticCurveTo(0, 40 + 6 * Math.sin(t * 5), 35, 55); ctx.stroke();
    ctx.fillStyle = '#9AA3B5'; for (let i = 0; i < 3; i++) { ctx.globalAlpha = .7; ctx.beginPath(); ctx.arc(-60 + i * 55, -150 - 8 * Math.sin(t * 3 + i), 24, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
  else if (mood === 'focus') { ctx.beginPath(); ctx.moveTo(-65, -55); ctx.lineTo(-20, -45); ctx.moveTo(65, -55); ctx.lineTo(20, -45); ctx.stroke(); eyes(); ctx.beginPath(); ctx.moveTo(-30, 55); ctx.lineTo(30, 50); ctx.stroke();
    txt('?', 120, -110, 90, YEL, { f: 'Russo', w: 400, stroke: 10, sc: INK, rot: .2 }); }
  else { for (const ex of [-40, 40]) { ctx.beginPath(); ctx.arc(ex, -12, 20, Math.PI + .3, -.3); ctx.stroke(); } ctx.beginPath(); ctx.arc(0, 28, 52, 0, Math.PI); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,90,90,.35)'; for (const ex of [-72, 72]) { ctx.beginPath(); ctx.arc(ex, 25, 18, 0, TAU); ctx.fill(); }
    ctx.fillStyle = YEL; for (let i = 0; i < 4; i++) { const a = t * 2 + i * TAU / 4, r = 150; star(Math.cos(a) * r, Math.sin(a) * r * .6 - 40, 20); } }
  ctx.restore();
}
function star(x, y, r) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * .45 : r; ctx.lineTo(Math.cos(j * TAU / 10 - Math.PI / 2) * rr, Math.sin(j * TAU / 10 - Math.PI / 2) * rr); } ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
// staircase: 5 steps, from bottom-left to top-right
const SX = 90, SY = 1480, SW = 180, SH = 120;
function stairs(t, lvl, k = 1) {
  for (let i = 0; i < 5; i++) { const x = SX + i * SW, y = SY - (i + 1) * SH, on = i <= lvl, kk = k;
    ctx.fillStyle = INK; ctx.fillRect(x + 10, y + 12, SW, (i + 1) * SH); ctx.fillStyle = on ? LC[i] : '#3A3F55'; ctx.fillRect(x, y, SW, (i + 1) * SH); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.strokeRect(x, y, SW, (i + 1) * SH);
    txt(String(i + 1), x + SW / 2, y + 62, 78, on ? WHITE : '#6B7190', { f: 'Russo', w: 400, stroke: on ? 9 : 0, sc: INK }); }
}
function walker(t, lvl, tIn) { // little person hops to step lvl
  const u = eo(seg(t, tIn, tIn + .45)), from = Math.max(0, lvl - 1), xi = lerp(from, lvl, u);
  const x = SX + xi * SW + SW / 2, y = SY - (lerp(from, lvl, u) + 1) * SH - 70 - Math.sin(u * Math.PI) * 80;
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-26, -20, 52, 75, 20); ctx.fill(); ctx.fillStyle = LC[lvl]; ctx.beginPath(); ctx.roundRect(-30, -24, 52, 75, 20); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(-4, -48, 26, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
}
function levelScene(t, i) {
  const a = T[i + 2]; bg(t, ...BG[i]);
  const kn = pop(t, a, 1e9, .4); if (kn) { sticker(200, 260, 230, 230, LC[i], { k: kn, r: 115, rot: -.05 }); txt(String(i + 1), 200, 275, 170, WHITE, { f: 'Russo', w: 400, k: kn, stroke: 12, sc: INK }); burst(200, 260, 170, WHITE, t, a); }
  const kt = pop(t, a + .25); if (kt) { sticker(640, 260, 560, 110, WHITE, { k: kt, rot: .03 }); txt(TAG[i], 640, 264, fit(TAG[i], 500, 54, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kt, rot: .03 }); }
  const kf = pop(t, a + .15, 1e9, .45); if (kf) face(240, 640, kf * 1.25 * (1 + .02 * Math.sin(t * 4)), MOOD[i], t);
  const kq = pop(t, a + .55); if (kq) { const L = QUOTE[i].split('|'); sticker(745, 640, 580, 250, PAPER, { k: kq, rot: -.03 }); L.forEach((l, j) => txt(l, 745, 590 + j * 92, fit(l, 520, 64, 'Montserrat', 900), INK, { k: kq, rot: -.03, w: 900 }));
    ctx.save(); ctx.fillStyle = PAPER; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(462, 650); ctx.lineTo(400, 700); ctx.lineTo(466, 690); ctx.fill(); ctx.restore(); }
  stairs(t, i); walker(t, i, a + .1);
}
function scene1(t) {
  const a = T[1]; bg(t, '#1B2140', '#0D1124');
  // boss bubble
  const kb = pop(t, a, 1e9, .4); if (kb) { sticker(540, 330, 900, 230, WHITE, { k: kb, rot: -.03 }); txt('НАЧАЛЬНИК:', 540, 270, 54, '#6B7190', { f: 'Russo', w: 400, k: kb, rot: -.03 }); txt('«ПЕРЕДЕЛАЙ!»', 540, 360, 110, RED, { f: 'Russo', w: 400, k: kb, rot: -.03, stroke: 0 }); }
  // crumpled papers flying
  for (let i = 0; i < 6; i++) { const s = a + .4 + i * .22, u = seg(t, s, s + 1.1); if (u <= 0 || u >= 1) continue; const dir = i % 2 ? 1 : -1, x = 540 + dir * eo(u) * (500 + 200 * hash(i)), y = 560 - 260 * Math.sin(u * Math.PI) * hash(i * 3 + 1) + 200 * u;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4 + i); ctx.fillStyle = PAPER; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); for (let j = 0; j < 9; j++) { const r = 40 + 14 * hash(i * 9 + j); ctx.lineTo(Math.cos(j * TAU / 9) * r, Math.sin(j * TAU / 9) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  const kf = pop(t, a + .3, 1e9, .45); if (kf) face(540, 800, kf * 1.3, t < a + 2.5 ? 'sad' : 'focus', t);
  const kq = pop(t, at(1, .35)); if (kq) { sticker(540, 1080, 920, 130, YEL, { k: kq, rot: .02 }); txt('ЧТО ТЫ ЧУВСТВУЕШЬ ПЕРВЫМ?', 540, 1085, fit('ЧТО ТЫ ЧУВСТВУЕШЬ ПЕРВЫМ?', 860, 64, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kq, rot: .02 }); }
  for (let i = 0; i < 5; i++) { const k = pop(t, at(1, .6) + i * .12) * (1 + .05 * Math.sin(t * 6 + i)); if (!k) continue; const x = 140 + i * 200; sticker(x, 1320, 170, 170, LC[i], { k, r: 85 }); txt(String(i + 1), x, 1332, 110, WHITE, { f: 'Russo', w: 400, k, stroke: 9, sc: INK }); }
  const kc = pop(t, at(1, .8)); if (kc) { sticker(540, 1500, 520, 100, INK, { k: kc, sc: '#0006' }); txt('ВЫБЕРИ 1–5', 540, 1503, 60, YEL, { f: 'Russo', w: 400, k: kc }); }
}
function scene7(t) {
  const a = T[7]; bg(t, '#1B2140', '#0D1124'); rays(540, 760, t, 'rgba(255,255,255,.05)');
  const k = pop(t, a); sticker(540, 300, 940, 210, YEL, { k, rot: -.03 }); txt('ТВОЙ УРОВЕНЬ?', 540, 260, 92, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('ЧЕСТНО — ОДНОЙ ЦИФРОЙ', 540, 345, fit('ЧЕСТНО — ОДНОЙ ЦИФРОЙ', 860, 58, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.03 });
  for (let i = 0; i < 5; i++) { const kk = pop(t, a + .3 + i * .12) * (1 + .05 * Math.sin(t * 6 + i)); if (!kk) continue; const x = 140 + i * 200; sticker(x, 600, 170, 170, LC[i], { k: kk, r: 85 }); txt(String(i + 1), x, 612, 110, WHITE, { f: 'Russo', w: 400, k: kk, stroke: 9, sc: INK }); }
  const kc = pop(t, a + .9); if (kc) { sticker(540, 820, 640, 120, INK, { k: kc, rot: .03, sc: '#0006' }); txt('ПИШИ ЦИФРУ ↓', 540, 824, 70, YEL, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  if (t < at(7, .5)) { const st = Math.min(4, Math.floor(seg(t, a + 1.2, a + 3.7) * 5)); stairs(t, st); walker(t, st, a + 1.2 + st * .5); }
  const kt = pop(t, at(7, .5), 1e9, .4); if (kt) { sticker(540, 1170, 900, 330, PAPER, { k: kt, rot: -.02 }); txt('КАК ПОДНЯТЬСЯ ВЫШЕ:', 540, 1065, 52, '#6B7190', { f: 'Russo', w: 400, k: kt, rot: -.02 });
    txt('«ЧТО ИМЕННО', 540, 1160, 84, TEAL, { f: 'Russo', w: 400, k: kt, rot: -.02 }); txt('ИСПРАВИТЬ?»', 540, 1255, 84, TEAL, { f: 'Russo', w: 400, k: kt, rot: -.02 }); burst(540, 1170, 500, YEL, t, at(7, .5)); }
  confetti(t, at(7, .5), LC, 60, 5);
}
const CAPS = [
  [T[1], 'Начальник говорит: «Переделай».'], [at(1, .35), 'Что ты чувствуешь первым?'], [at(1, .6), 'Выбери от 1 до 5 ↓'],
  [T[2], '1 — «Я ни на что не гожусь».|Обида на себя.'], [T[3], '2 — «Он ко мне придирается».|Виноват кто-то другой.'], [T[4], '3 — Молча переделываю,|но злюсь весь вечер.'],
  [T[5], '4 — Спрашиваю, что не так,|и спокойно исправляю.'], [T[6], '5 — Благодарю: критика бесплатно|показала, где мне расти.'],
  [T[7], 'Какой у тебя номер?|Напиши одну цифру ↓'], [at(7, .5), 'Чтобы подняться выше, начни|с вопроса: «Что именно исправить?»'],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [sx, sy] = shakeOf(t, [T[1], T[3]]); ctx.translate(sx, sy);
  if (t < T[2]) scene1(t); else if (t < T[7]) { let i = 0; for (let j = 0; j < 5; j++) if (t >= T[j + 2]) i = j; levelScene(t, i); } else scene7(t);
  captions(t, CAPS, { y: 1700 });
  wipe(t, T[2] - .45, [INK, YEL, CORAL]); wipe(t, T[7] - .45, [INK, TEAL, YEL]);
  const f = Math.max(1 - seg(t, 0, .2), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 1; i <= 7; i++) ev(0, 'voice', { id: String(i), at: T[i] });
ev(T[1], 'stamp'); for (let i = 0; i < 6; i++) ev(T[1] + .4 + i * .25, 'tick'); ev(at(1, .35), 'pop'); for (let i = 0; i < 5; i++) ev(at(1, .6) + i * .12, 'pop'); ev(at(1, .8), 'ding');
ev(T[2] - .45, 'wipe'); for (let i = 2; i <= 6; i++) { ev(T[i], 'pop'); ev(T[i] + .25, 'pop'); ev(T[i] + .55, 'pop'); }
ev(T[7] - .45, 'wipe'); ev(T[7], 'pop'); for (let i = 0; i < 5; i++) ev(T[7] + .3 + i * .12, 'pop'); ev(T[7] + .9, 'stamp'); ev(at(7, .5), 'correct');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
