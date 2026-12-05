// Reel: «Задача для Гарварда» · Cognitive Reflection Test (Frederick 2005), bat-and-ball localized to tenge · chalkboard style
import { W, H, TAU, clamp, lerp, seg, eo, eio, back, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, rays, check, cross, person, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 1: 5.01, 2: 10.33, 3: 2.84, 4: 8.79, 5: 8.55, 6: 9.44, 7: 8.64 };
const CD = 3; // thinking countdown after line 3
const T = { 1: .25 }; T[2] = T[1] + LD[1] + .25; T[3] = T[2] + LD[2] + .25; T.cd = T[3] + LD[3] + .1; T[4] = T.cd + CD + .2; T[5] = T[4] + LD[4] + .25; T[6] = T[5] + LD[5] + .25; T[7] = T[6] + LD[6] + .25;
const DUR = T[7] + LD[7] + 1.0;
const at = (i, f) => T[i] + LD[i] * f;
const YEL = '#FFD23F', PINK = '#FF4D8D', MINT = '#12D6A6', BLU = '#3D5AFE', RED = '#F0443A', WHITE = '#fff', ORG = '#FF8A3D', BRN = '#6B3A1E', CHALK = '#F4F1E6';

function board(t, c1 = '#1F4D3A', c2 = '#123326') {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.fillStyle = 'rgba(255,255,255,.035)'; for (let i = 0; i < 220; i++) { ctx.fillRect(hash(i) * W, hash(i * 7) * H, 2 + 60 * hash(i * 3), 2); }
  // chalk smudges
  ctx.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(hash(i * 5) * W, hash(i * 11) * H, 220, 60, hash(i) * 3, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = 34; ctx.strokeRect(0, 0, W, H); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(17, 17, W - 34, H - 34);
}
function chalk(s, x, y, px, col = CHALK, o = {}) { txt(s, x, y, px, col, { f: o.f ?? 'Russo', w: 400, ...o }); }
function choco(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-170 + 10, -95 + 12, 340, 190, 18); ctx.fill();
  ctx.fillStyle = BRN; ctx.beginPath(); ctx.roundRect(-170, -95, 340, 190, 18); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = '#4A2512'; ctx.lineWidth = 5; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-170 + i * 85, -95); ctx.lineTo(-170 + i * 85, 95); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(170, 0); ctx.stroke();
  ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-10, -95); ctx.lineTo(170, -95); ctx.lineTo(170, 95); ctx.lineTo(40, 95); ctx.closePath(); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = YEL; ctx.font = '400 40px Russo'; ctx.textAlign = 'center'; ctx.save(); ctx.translate(100, 0); ctx.rotate(-1.1); ctx.fillText('ШОКО', 0, 14); ctx.restore();
  ctx.restore();
}
function gum(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-70 + 8, -110 + 10, 140, 220, 22); ctx.fill();
  ctx.fillStyle = PINK; ctx.beginPath(); ctx.roundRect(-70, -110, 140, 220, 22); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = WHITE; ctx.beginPath(); ctx.roundRect(-50, -40, 100, 80, 14); ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = PINK; ctx.beginPath(); ctx.arc(0, 0, 24, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(-7, -7, 7, 0, TAU); ctx.fill();
  ctx.restore();
}
function ring(x, y, r, u, n, col) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(8, 10, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * .78, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke();
  txt(String(n), 0, 8, r * 1.1, INK, { f: 'Russo', w: 400 }); ctx.restore();
}
function crest(x, y, s) { // graduation cap
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = INK;
  ctx.fillStyle = '#2B2F55'; ctx.beginPath(); ctx.moveTo(-110, 10); ctx.lineTo(-110, 90); ctx.quadraticCurveTo(0, 140, 110, 90); ctx.lineTo(110, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(10, -110 + 12); ctx.lineTo(230, -20 + 12); ctx.lineTo(10, 70 + 12); ctx.lineTo(-210, -20 + 12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3D4480'; ctx.beginPath(); ctx.moveTo(0, -110); ctx.lineTo(220, -20); ctx.lineTo(0, 70); ctx.lineTo(-220, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = YEL; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(150, 20); ctx.lineTo(150, 130); ctx.stroke();
  ctx.fillStyle = YEL; ctx.beginPath(); ctx.roundRect(135, 120, 30, 60, 8); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, -20, 14, 0, TAU); ctx.fill();
  ctx.restore();
}
function scene1(t) {
  const a = T[1];
  board(t);
  const kc = pop(t, a + .1, 1e9, .5); if (kc) crest(540, 700 + Math.sin(t * 2) * 8, kc * 1.5);
  const k = pop(t, a); sticker(540, 290, 920, 220, YEL, { k, rot: -.03 }); txt('ЗАДАЧА, НА КОТОРОЙ', 540, 245, fit('ЗАДАЧА, НА КОТОРОЙ', 820, 70, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('ОШИБАЕТСЯ ГАРВАРД', 540, 335, fit('ОШИБАЕТСЯ ГАРВАРД', 840, 74, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.03 });
  const kp = pop(t, a + 1.4); if (kp) { sticker(540, 1050, 640, 150, RED, { k: kp, rot: .03 }); txt('≈ 50% ОШИБКА', 540, 1055, 80, WHITE, { f: 'Russo', w: 400, k: kp, rot: .03 }); burst(540, 1050, 380, YEL, t, a + 1.4); }
  const kt = pop(t, at(1, .62)); if (kt) { const u = seg(t, at(1, .62), T[2]); ring(540, 1340, 120 * kt, u, 5, PINK); txt('СЕКУНД', 540, 1500, 50, CHALK, { f: 'Russo', w: 400, k: kt }); }
}
function problem(t, a, o = {}) { // shared equation layout
  const kc = o.static ? 1 : pop(t, a + .2, 1e9, .45), kg = o.static ? 1 : pop(t, a + .6, 1e9, .45);
  if (kc) choco(290, 560, kc, -.06); if (kg) gum(760, 560, kg, .08);
  const kp = o.static ? 1 : pop(t, a + .9); if (kp) { chalk('+', 535, 560, 120, CHALK, { k: kp }); }
  const ke = o.static ? 1 : pop(t, a + 1.4); if (ke) { sticker(540, 830, 700, 140, WHITE, { k: ke, rot: -.02 }); txt('ВМЕСТЕ = 1100 тг', 540, 834, fit('ВМЕСТЕ = 1100 тг', 640, 70, 'Russo', 400), INK, { f: 'Russo', w: 400, k: ke, rot: -.02 }); }
  const kd = o.static ? 1 : pop(t, at(2, .45)); if (kd) { sticker(540, 1020, 900, 140, YEL, { k: kd, rot: .02 }); txt('ШОКО ДОРОЖЕ НА 1000 тг', 540, 1024, fit('ШОКО ДОРОЖЕ НА 1000 тг', 840, 64, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kd, rot: .02 }); }
}
function scene2(t) {
  const a = T[2];
  board(t);
  problem(t, a);
  const kq = pop(t, at(2, .78)); if (kq) { sticker(540, 1270, 760, 190, PINK, { k: kq * (1 + .04 * Math.sin(t * 7)), rot: -.03 }); gum(300, 1270, .55 * kq, -.1); txt('= ? тг', 640, 1276, 110, WHITE, { f: 'Russo', w: 400, k: kq, rot: -.03 }); burst(540, 1270, 420, YEL, t, at(2, .78)); }
}
function scene3(t) {
  const a = T[3];
  board(t, '#2A2350', '#16122B');
  problem(t, a, { static: true });
  sticker(540, 1270, 760, 190, PINK, { rot: -.03 }); gum(300, 1270, .55, -.1); txt('= ? тг', 640, 1276, 110, WHITE, { f: 'Russo', w: 400, rot: -.03 });
  const kk = pop(t, a); if (kk) { sticker(540, 200, 860, 130, WHITE, { k: kk, rot: .02 }); txt('ЗАПОМНИ СВОЙ ОТВЕТ', 540, 204, fit('ЗАПОМНИ СВОЙ ОТВЕТ', 800, 62, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kk, rot: .02 }); }
  if (t > T.cd) { const u = seg(t, T.cd, T[4] - .1), n = CD - Math.min(CD - 1, Math.floor(u * CD)); ring(540, 1490, 105, u, n, YEL); }
}
function sumLine(y, a, b, res, ok, k) {
  if (!k) return;
  sticker(540, y, 940, 150, ok ? '#E9FFF7' : '#FFECEC', { k, rot: 0 });
  txt(`${a} + ${b} = ${res}`, 500, y + 4, fit(`${a} + ${b} = ${res}`, 700, 76, 'Russo', 400), INK, { f: 'Russo', w: 400, k });
  ctx.save(); ctx.translate(540 + 380 * k, y); if (ok) check(0, 0, 2 * k, MINT); else cross(0, 0, 1.6 * k, RED); ctx.restore();
}
function scene4(t) {
  const a = T[4];
  board(t, '#4A1E24', '#24101A');
  const k = pop(t, a); sticker(540, 260, 820, 150, WHITE, { k, rot: -.03 }); txt('БОЛЬШИНСТВО:', 540, 264, 72, INK, { f: 'Russo', w: 400, k, rot: -.03 });
  const kn = pop(t, a + .5, 1e9, .45); if (kn) { gum(300, 560, kn * .9, -.08); txt('= 100 тг', 680, 570, 120, CHALK, { f: 'Russo', w: 400, k: kn }); }
  const ks = pop(t, at(4, .35)); if (ks) { sticker(540, 820, 900, 130, WHITE, { k: ks }); txt('ШОКО = 100 + 1000 = 1100', 540, 824, fit('ШОКО = 100 + 1000 = 1100', 820, 60, 'Russo', 400), INK, { f: 'Russo', w: 400, k: ks }); }
  sumLine(1040, 1100, 100, 1200, false, pop(t, at(4, .55)));
  const kx = pop(t, at(4, .78)); if (kx) { sticker(540, 1290, 640, 150, RED, { k: kx, rot: .04 }); txt('НЕ СХОДИТСЯ!', 540, 1294, 84, WHITE, { f: 'Russo', w: 400, k: kx, rot: .04 }); }
  if (t > at(4, .58)) { ctx.save(); ctx.globalAlpha = .9; ctx.strokeStyle = RED; ctx.lineWidth = 16; ctx.lineCap = 'round'; const u = eo(seg(t, at(4, .58), at(4, .68))); ctx.beginPath(); ctx.moveTo(500, 500); ctx.lineTo(lerp(500, 880, u), lerp(500, 640, u)); ctx.stroke(); ctx.restore(); }
}
function scene5(t) {
  const a = T[5];
  board(t);
  rays(540, 600, t, 'rgba(255,255,255,.05)');
  const k = pop(t, a); sticker(540, 260, 820, 150, MINT, { k, rot: .03 }); txt('ПРАВИЛЬНО:', 540, 264, 76, WHITE, { f: 'Russo', w: 400, k, rot: .03 });
  const kn = pop(t, a + .4, 1e9, .45); if (kn) { gum(300, 560, kn * .9, -.08); txt('= 50 тг', 680, 570, 130, YEL, { f: 'Russo', w: 400, k: kn }); burst(680, 570, 300, YEL, t, a + .4); }
  const ks = pop(t, at(5, .4)); if (ks) { sticker(540, 820, 900, 130, WHITE, { k: ks }); txt('ШОКО = 50 + 1000 = 1050', 540, 824, fit('ШОКО = 50 + 1000 = 1050', 820, 60, 'Russo', 400), INK, { f: 'Russo', w: 400, k: ks }); }
  sumLine(1040, 1050, 50, 1100, true, pop(t, at(5, .7)));
  confetti(t, at(5, .7), [MINT, BLU, PINK, YEL, WHITE], 80, 4);
}
function scene6(t) {
  const a = T[6];
  board(t, '#1E2A5A', '#121836');
  const k = pop(t, a); sticker(540, 250, 880, 200, WHITE, { k, rot: -.02 }); txt('ШЕЙН ФРЕДЕРИК', 540, 220, 72, INK, { f: 'Russo', w: 400, k, rot: -.02 }); txt('психолог · 2005', 540, 290, 44, '#5B6280', { k, rot: -.02, w: 800 });
  // 10 students, ~half wrong
  const kp = pop(t, at(6, .3));
  if (kp) for (let i = 0; i < 10; i++) { const r = Math.floor(i / 5), c = i % 5, x = 180 + c * 180, y = 620 + r * 260, wrong = [0, 2, 3, 6, 9].includes(i), kk = pop(t, at(6, .3) + i * .06);
    const col = t > at(6, .5) ? (wrong ? RED : MINT) : '#C7CBE0'; person(x, y + Math.sin(t * 4 + i) * 5, 3.2 * kk, col);
    if (t > at(6, .5) && wrong) cross(x + 55, y - 95, .9 * kk, RED, 12); }
  const kh = pop(t, at(6, .5)); if (kh) { sticker(540, 1220, 860, 140, RED, { k: kh, rot: .03 }); txt('ГАРВАРД · ПРИНСТОН ≈ 50%', 540, 1224, fit('ГАРВАРД · ПРИНСТОН ≈ 50%', 800, 60, 'Russo', 400), WHITE, { f: 'Russo', w: 400, k: kh, rot: .03 }); }
  const kb = pop(t, at(6, .75)); if (kb) { sticker(540, 1420, 700, 120, YEL, { k: kb, rot: -.03 }); txt('БЫСТРО ≠ ВЕРНО', 540, 1424, 70, INK, { f: 'Russo', w: 400, k: kb, rot: -.03 }); }
}
function scene7(t) {
  const a = T[7];
  board(t);
  rays(540, 900, t, 'rgba(255,255,255,.06)');
  const kb = pop(t, a); sticker(540, 330, 900, 150, WHITE, { k: kb, rot: .02 }); txt('В БИЗНЕСЕ ТАК ЖЕ', 540, 334, fit('В БИЗНЕСЕ ТАК ЖЕ', 820, 72, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kb, rot: .02 });
  const k = pop(t, at(7, .12)); sticker(540, 650, 940, 220, YEL, { k, rot: -.03 }); txt('А ТЫ СКОЛЬКО', 540, 605, 84, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('ОТВЕТИЛ СНАЧАЛА?', 540, 695, fit('ОТВЕТИЛ СНАЧАЛА?', 860, 80, 'Russo', 400), PINK, { f: 'Russo', w: 400, k, rot: -.03 });
  [['100', RED], ['50', MINT], ['?', BLU]].forEach(([s, c], i) => { const kk = pop(t, at(7, .2) + i * .15) * (1 + .05 * Math.sin(t * 6 + i * 2)); const x = 230 + i * 310; sticker(x, 1000, 250, 250, c, { k: kk, r: 125 }); txt(s, x, 1010, s.length > 2 ? 100 : 130, WHITE, { f: 'Russo', w: 400, k: kk }); });
  const kc = pop(t, at(7, .45)); if (kc) { sticker(540, 1320, 640, 130, INK, { k: kc, rot: .03, sc: '#0004' }); txt('ПИШИ ЧЕСТНО ↓', 540, 1323, 66, YEL, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  confetti(t, at(7, .2), [MINT, BLU, PINK, YEL, WHITE], 70, 8);
}
const CAPS = [
  [T[1], 'Задача, на которой ошибается|половина студентов Гарварда'], [at(1, .6), 'У тебя 5 секунд.'],
  [T[2], 'Шоколадка и жвачка вместе|стоят 1100 тенге.'], [at(2, .45), 'Шоколадка дороже жвачки|на 1000.'], [at(2, .75), 'Сколько стоит жвачка?'],
  [T[3], 'Запомни свой ответ|и напиши его в комментариях ↓'], [T.cd, 'Думай…', T[4]],
  [T[4], 'Большинство отвечает:|100 тенге.'], [at(4, .35), 'Но тогда шоколадка — 1100,|а вместе — 1200.'], [at(4, .8), 'Не сходится!'],
  [T[5], 'Правильный ответ —|50 тенге.'], [at(5, .45), 'Жвачка 50, шоколадка 1050.|Вместе — ровно 1100.'],
  [T[6], 'Это задача психолога|Шейна Фредерика.'], [at(6, .3), 'Около половины студентов Гарварда|и Принстона ответили неверно.'], [at(6, .7), 'Мозг выдаёт быстрый ответ —|и мы ему верим.'],
  [T[7], 'В бизнесе так же: быстрый ответ|редко самый верный.'], [at(7, .5), 'А ты сколько ответил сначала?|Пиши честно ↓'],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [sx, sy] = shakeOf(t, [at(4, .55), at(4, .78), T[5] + .4]); ctx.translate(sx, sy);
  if (t < T[2]) scene1(t); else if (t < T[3]) scene2(t); else if (t < T[4]) scene3(t); else if (t < T[5]) scene4(t); else if (t < T[6]) scene5(t); else if (t < T[7]) scene6(t); else scene7(t);
  captions(t, CAPS);
  for (const w of [T[2], T[4], T[5], T[6], T[7]]) wipe(t, w - .45, [INK, CHALK, YEL]);
  const f = Math.max(1 - seg(t, 0, .2), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 1; i <= 7; i++) ev(0, 'voice', { id: String(i), at: T[i] });
ev(T[1], 'pop'); ev(T[1] + .1, 'pop'); ev(T[1] + 1.4, 'stamp'); ev(at(1, .62), 'pop');
ev(T[2] - .45, 'wipe'); ev(T[2] + .2, 'pop'); ev(T[2] + .6, 'pop'); ev(T[2] + 1.4, 'pop'); ev(at(2, .45), 'pop'); ev(at(2, .78), 'stamp');
ev(T[3], 'pop'); for (let i = 0; i < CD; i++) ev(T.cd + i, 'clock'); ev(T[4] - .15, 'beep');
ev(T[4] - .45, 'wipe'); ev(T[4], 'pop'); ev(T[4] + .5, 'pop'); ev(at(4, .35), 'pop'); ev(at(4, .55), 'buzz'); ev(at(4, .78), 'stamp');
ev(T[5] - .45, 'wipe'); ev(T[5], 'pop'); ev(T[5] + .4, 'ding'); ev(at(5, .4), 'pop'); ev(at(5, .7), 'correct');
ev(T[6] - .45, 'wipe'); ev(T[6], 'pop'); for (let i = 0; i < 10; i++) ev(at(6, .3) + i * .06, 'tick'); ev(at(6, .5), 'stamp'); ev(at(6, .75), 'pop');
ev(T[7] - .45, 'wipe'); ev(T[7], 'pop'); ev(at(7, .12), 'pop'); for (let i = 0; i < 3; i++) ev(at(7, .2) + i * .15, 'pop'); ev(at(7, .45), 'correct');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
