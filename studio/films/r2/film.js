// Reel: «Назови цвет, а не слово» (Stroop) · bright game-show
import { W, H, TAU, clamp, lerp, seg, eo, eio, back, elastic, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, check, cross, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const RED = '#E53935', BLU = '#1E63E9', GRN = '#17A34A', ORA = '#FF7A00', PUR = '#8E24AA', PINK = '#FF5C8A', YEL = '#FFD23F', WHITE = '#fff';
const LD = { 11: 9.23, 12: 1.09, 13: 6.58, 14: 8.31, 15: 10.2, 16: 2.89 };
const R1 = [['СИНИЙ', RED], ['ЗЕЛЁНЫЙ', PUR], ['КРАСНЫЙ', BLU], ['ОРАНЖЕВЫЙ', GRN], ['ФИОЛЕТОВЫЙ', ORA], ['КРАСНЫЙ', GRN], ['СИНИЙ', ORA], ['ЗЕЛЁНЫЙ', RED]];
const R2 = [['ОРАНЖЕВЫЙ', BLU], ['СИНИЙ', PUR], ['КРАСНЫЙ', ORA], ['ЗЕЛЁНЫЙ', BLU], ['ФИОЛЕТОВЫЙ', RED], ['СИНИЙ', GRN], ['КРАСНЫЙ', PUR], ['ОРАНЖЕВЫЙ', RED]];
const S1 = 1.25, S2 = .7;
const T = {}; T[11] = .25; T.r1 = T[11] + LD[11] + .15; T[12] = T.r1 + R1.length * S1 + .1; T.r2 = T[12] + LD[12] + .1; T[13] = T.r2 + R2.length * S2 + .35;
T[14] = T[13] + LD[13] + .25; T[15] = T[14] + LD[14] + .25; T[16] = T[15] + LD[15] + .25; const DUR = T[16] + LD[16] + 1.0;
const at = (i, f) => T[i] + LD[i] * f;

function bg(t, hot) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, hot ? '#FFE3E3' : '#F4EEFF'); g.addColorStop(1, hot ? '#FFC9C9' : '#E4F3FF'); ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  const cols = [RED, BLU, GRN, ORA, PUR]; const step = 90, off = (t * 20) % step;
  for (let y = -step; y < H + step; y += step) for (let x = -step; x < W + step; x += step) { const i = (x / step + y / step * 3) | 0; ctx.fillStyle = cols[((i % 5) + 5) % 5]; ctx.globalAlpha = .14; ctx.beginPath(); ctx.arc(x + off, y + off * .5, 9, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
}
function brain(x, y, s, t, col = PINK) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 9;
  ctx.beginPath(); for (let i = 0; i <= 96; i++) { const a = i / 96 * TAU, r = 170 + 16 * Math.abs(Math.sin(a * 4.5)); ctx.lineTo(Math.cos(a) * r * 1.22, Math.sin(a) * r * .88); } ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, -150); ctx.bezierCurveTo(-30, -60, 30, 20, 0, 150); ctx.stroke();
  for (const [a, b, c, d] of [[-150, -40, -80, -90], [-160, 40, -70, 70], [150, -40, 80, -90], [160, 40, 70, 70], [-60, -120, -110, -10], [60, -120, 110, -10]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, b - 40, c, d); ctx.stroke(); }
  // eyes
  ctx.fillStyle = WHITE; ctx.beginPath(); ctx.ellipse(-60, 20, 34, 40, 0, 0, TAU); ctx.ellipse(60, 20, 34, 40, 0, 0, TAU); ctx.fill(); ctx.stroke();
  const lx = Math.sin(t * 2) * 10; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-60 + lx, 26, 14, 0, TAU); ctx.arc(60 + lx, 26, 14, 0, TAU); ctx.fill();
  ctx.restore();
}
function scene11(t) {
  const a = T[11];
  const k = pop(t, a, at(11, .5));
  if (k) { brain(540, 900, k * (1 + .03 * Math.sin(t * 6)), t);
    sticker(540, 420, 940, 230, YEL, { k, rot: -.03 }); txt('КТО УПРАВЛЯЕТ', 540, 375, 76, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('ТВОИМ МОЗГОМ?', 540, 465, 76, INK, { f: 'Russo', w: 400, k, rot: -.03 }); }
  if (t >= at(11, .45)) {
    const kr = pop(t, at(11, .45));
    sticker(540, 430, 900, 150, INK, { k: kr, rot: .02, sc: '#0003' }); txt('НАЗЫВАЙ ЦВЕТ БУКВ', 540, 434, 64, WHITE, { f: 'Russo', w: 400, k: kr, rot: .02 });
    const ke = pop(t, at(11, .52)); if (ke) { sticker(540, 850, 860, 360, WHITE, { k: ke, r: 40 }); txt('СИНИЙ', 540, 850, 170, RED, { f: 'Russo', w: 400, k: ke }); }
    const kg = pop(t, at(11, .62)); if (kg) { sticker(330, 1180, 400, 120, GRN, { k: kg, rot: -.04 }); txt('«КРАСНЫЙ» ✓', 330, 1182, 50, WHITE, { k: kg, rot: -.04 }); }
    const kb = pop(t, at(11, .7)); if (kb) { sticker(760, 1190, 340, 110, '#9E9E9E', { k: kb, rot: .04 }); txt('«синий» ✗', 760, 1192, 48, WHITE, { k: kb, rot: .04 }); }
    if (t > at(11, .9)) { const kp = back(seg(t, at(11, .9), at(11, .9) + .25)); txt('ПОЕХАЛИ!', 540, 1450, 120, YEL, { f: 'Russo', w: 400, stroke: 16, shadow: 12, k: kp, rot: -.05 }); }
  }
}
function round(t, t0, list, S, n0, hot) {
  const i = Math.floor((t - t0) / S); if (i < 0 || i >= list.length) return;
  const u = (t - t0 - i * S) / S, [w, c] = list[i];
  // header + timer
  sticker(540, 330, 840, 130, hot ? RED : INK, { sc: '#0003' }); txt(hot ? 'БЫСТРЕЕ! НАЗЫВАЙ ЦВЕТ' : 'НАЗЫВАЙ ЦВЕТ', 540, 334, 58, WHITE, { f: 'Russo', w: 400 });
  ctx.fillStyle = '#0002'; ctx.beginPath(); ctx.roundRect(140, 470, 800, 26, 13); ctx.fill();
  ctx.fillStyle = hot ? RED : BLU; ctx.beginPath(); ctx.roundRect(140, 470, 800 * (1 - u), 26, 13); ctx.fill();
  const k = back(seg(u, 0, .22 * (1.25 / S) * S / 1.25 + .12), 2.4);
  const px = fit(w, 840, 200, 'Russo', 400);
  sticker(540, 930, 980, 520, WHITE, { k: .97 + .03 * k, r: 50 });
  txt(w, 540, 930, px, c, { f: 'Russo', w: 400, k, rot: (hash(i + n0) - .5) * .08 });
  sticker(540, 640, 170, 100, YEL, { k, rot: -.06 }); txt('#' + (n0 + i), 540, 643, 60, INK, { f: 'Russo', w: 400, k, rot: -.06 });
  // progress dots
  for (let j = 0; j < 16; j++) { const x = 540 + (j - 7.5) * 52, done = j < n0 - 1 + i, now = j === n0 - 1 + i; ctx.beginPath(); ctx.arc(x, 1330, now ? 17 : 13, 0, TAU); ctx.fillStyle = now ? (hot ? RED : BLU) : done ? INK : '#0002'; ctx.fill(); }
}
function scene13(t) {
  const a = T[13];
  const k = elastic(seg(t, a, a + .8));
  txt('СБИЛСЯ?', 540, 640, 190, PINK, { f: 'Russo', w: 400, stroke: 22, shadow: 16, k, rot: Math.sin(t * 9) * .04 });
  const k2 = pop(t, a + 1.0); if (k2) { sticker(540, 880, 640, 120, GRN, { k: k2, rot: .03 }); txt('ЭТО НОРМАЛЬНО', 540, 882, 58, WHITE, { k: k2, rot: .03 }); }
  const k3 = pop(t, at(13, .4)); if (k3) { sticker(540, 1170, 800, 290, WHITE, { k: k3, rot: -.03 }); txt('ЭФФЕКТ СТРУПА', 540, 1120, 76, INK, { f: 'Russo', w: 400, k: k3, rot: -.03 }); txt('1935', 540, 1220, 96, BLU, { f: 'Russo', w: 400, k: k3, rot: -.03 }); }
  burst(540, 640, 320, PINK, t, a + .1);
}
function rocket(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 7;
  ctx.fillStyle = ORA; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(-110 - i * 30 - Math.random() * 0, 0, 40 - i * 8, 22 - i * 5, 0, 0, TAU); ctx.globalAlpha = .8 - i * .2; ctx.fill(); } ctx.globalAlpha = 1;
  ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(-90, -40); ctx.lineTo(50, -40); ctx.quadraticCurveTo(120, 0, 50, 40); ctx.lineTo(-90, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-90, -40); ctx.lineTo(-120, -80); ctx.lineTo(-50, -40); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-90, 40); ctx.lineTo(-120, 80); ctx.lineTo(-50, 40); ctx.fill(); ctx.stroke();
  ctx.fillStyle = BLU; ctx.beginPath(); ctx.arc(20, 0, 18, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
function snail(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 7;
  ctx.fillStyle = '#9CCC65'; ctx.beginPath(); ctx.roundRect(-110, 10, 200, 46, 23); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(70, 20); ctx.lineTo(95, -40); ctx.moveTo(55, 20); ctx.lineTo(70, -45); ctx.stroke();
  ctx.fillStyle = PUR; ctx.beginPath(); ctx.arc(-20, -20, 62, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(-20, -20, 34, 0, TAU * .8); ctx.stroke(); ctx.restore(); }
function scene14(t) {
  const a = T[14];
  const k = pop(t, a);
  sticker(540, 380, 860, 140, INK, { k, sc: '#0003' }); txt('ЧТЕНИЕ = АВТОМАТ', 540, 384, 66, WHITE, { f: 'Russo', w: 400, k });
  // two lanes
  for (const [y, lab, col] of [[780, 'ЧТЕНИЕ', ORA], [1130, 'ЦВЕТ', PUR]]) {
    const kl = pop(t, a + .2); if (!kl) continue;
    sticker(540, y, 960, 230, WHITE, { k: kl, r: 40 }); txt(lab, 140, y - 80, 40, col, { align: 'left', k: kl });
    ctx.save(); ctx.setLineDash([24, 18]); ctx.strokeStyle = '#0003'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(120, y + 20); ctx.lineTo(960, y + 20); ctx.stroke(); ctx.restore();
    // finish line
    for (let j = 0; j < 6; j++) { ctx.fillStyle = j % 2 ? INK : WHITE; ctx.fillRect(930, y - 90 + j * 30, 24, 30); }
  }
  const go = a + 1.0;
  const xr = lerp(190, 840, eio(seg(t, go, go + 1.3))), xs = lerp(190, 470, seg(t, go, a + LD[14]));
  if (t > a + .3) { rocket(xr, 800, .9, t); snail(xs, 1140, .85, t); }
  if (t > go + 1.3) { const kw = back(seg(t, go + 1.3, go + 1.6)); sticker(800, 640, 260, 90, YEL, { k: kw, rot: .06 }); txt('ПЕРВЫЙ!', 800, 642, 46, INK, { k: kw, rot: .06 }); burst(860, 800, 120, ORA, t, go + 1.3); }
  const ke = pop(t, at(14, .62)); if (ke) { sticker(540, 1420, 700, 120, PUR, { k: ke, rot: -.03 }); txt('ЦВЕТ = УСИЛИЕ', 540, 1422, 64, WHITE, { f: 'Russo', w: 400, k: ke, rot: -.03 }); }
}
function scene15(t) {
  const a = T[15];
  const k = pop(t, a);
  brain(540, 690, .85 * k, t, PINK);
  // autopilot toggle
  const on = 1;
  const kt = pop(t, a + .4); if (kt) {
    ctx.save(); ctx.translate(540, 1080); ctx.scale(kt, kt);
    ctx.fillStyle = GRN; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-180, -60, 360, 120, 60); ctx.fill(); ctx.stroke();
    const kx = lerp(-120, 120, eo(seg(t, a + .7, a + 1.0))); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(kx, 0, 48, 0, TAU); ctx.fill(); ctx.stroke();
    txt('АВТОПИЛОТ', 0, -110, 58, INK, { f: 'Russo', w: 400 }); ctx.restore();
  }
  // two paths
  const kp = pop(t, at(15, .35));
  if (kp) {
    sticker(290, 1330, 420, 130, BLU, { k: kp, rot: -.04 }); txt('ПРИВЫЧНОЕ', 290, 1300, 44, WHITE, { k: kp, rot: -.04 }); txt('легко →', 290, 1355, 36, WHITE, { k: kp, rot: -.04, w: 700 });
    sticker(790, 1330, 420, 130, ORA, { k: kp, rot: .04 }); txt('НОВОЕ', 790, 1300, 44, WHITE, { k: kp, rot: .04 }); txt('с трудом ↗', 790, 1355, 36, WHITE, { k: kp, rot: .04, w: 700 });
  }
  const kn = pop(t, at(15, .72)); if (kn) { sticker(540, 400, 960, 220, YEL, { k: kn, rot: -.03 }); txt('ЭТО НЕ ЛЕНЬ —', 540, 355, 70, INK, { f: 'Russo', w: 400, k: kn, rot: -.03 }); txt('ЭТО АВТОПИЛОТ', 540, 445, 70, RED, { f: 'Russo', w: 400, k: kn, rot: -.03 }); burst(540, 400, 420, ORA, t, at(15, .72)); }
}
function scene16(t) {
  const a = T[16];
  const k = back(seg(t, a, a + .35));
  sticker(540, 470, 940, 240, PINK, { k, rot: -.03 }); txt('НА КАКОМ НОМЕРЕ', 540, 425, 74, WHITE, { f: 'Russo', w: 400, k, rot: -.03 }); txt('ТЫ СБИЛСЯ?', 540, 515, 74, WHITE, { f: 'Russo', w: 400, k, rot: -.03 });
  for (let j = 0; j < 16; j++) {
    const r = Math.floor(j / 4), c = j % 4, x = 255 + c * 190, y = 760 + r * 160, kj = pop(t, a + .2 + j * .04);
    const col = [RED, BLU, GRN, ORA, PUR][j % 5], wob = Math.sin(t * 5 + j) * .05;
    sticker(x, y, 150, 130, col, { k: kj, rot: wob, r: 28 }); txt(String(j + 1), x, y + 4, 70, WHITE, { f: 'Russo', w: 400, k: kj, rot: wob });
  }
  const kc = pop(t, a + 1.0); if (kc) { sticker(540, 1450, 720, 130, INK, { k: kc, rot: .03, sc: '#0003' }); txt('ПИШИ В КОММЕНТЫ ↓', 540, 1453, 64, YEL, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  confetti(t, a + .2, [RED, BLU, GRN, ORA, PUR, YEL], 80, 3);
}
const CAPS = [
  [T[11], 'Проверим, кто на самом деле|управляет твоим мозгом.'], [at(11, .45), 'Называй вслух ЦВЕТ букв,|а не само слово.'], [at(11, .85), 'Готов? Поехали!', T.r1],
  [T[13], 'Сбился? Это нормально.'], [at(13, .4), 'Это эффект Струпа,|его описали ещё в 1935 году.'],
  [T[14], 'Чтение для мозга — автомат.'], [at(14, .3), 'Он читает слово раньше,|чем ты успеешь его остановить.'], [at(14, .68), 'А чтобы назвать цвет,|нужно усилие.'],
  [T[15], 'Так же и в жизни: мозг всегда|выбирает привычный путь.'], [at(15, .45), 'Поэтому новое даётся с трудом.'], [at(15, .7), 'И это не лень —|это твой автопилот.'],
  [T[16], 'На каком номере ты сбился?', DUR],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const hot = t >= T[12] && t < T[13];
  const hits = [T[13] + .1, at(15, .72)];
  const beat = (t >= T.r1 && t < T[13]) ? (hot ? .5 : .25) * Math.max(0, 1 - (((t - (hot ? T.r2 : T.r1)) % (hot ? S2 : S1)) / .12)) : 0;
  const [sx, sy] = shakeOf(t, hits); ctx.translate(sx + Math.sin(t * 80) * 6 * beat, sy);
  bg(t, hot);
  if (t < T.r1) scene11(t);
  else if (t < T[12]) round(t, T.r1, R1, S1, 1, false);
  else if (t < T.r2) { const k = elastic(seg(t, T[12], T[12] + .6)); txt('БЫСТРЕЕ!', 540, 900, 200, RED, { f: 'Russo', w: 400, stroke: 22, shadow: 16, k, rot: -.06 }); }
  else if (t < T[13]) round(t, T.r2, R2, S2, 9, true);
  else if (t < T[14]) scene13(t);
  else if (t < T[15]) scene14(t);
  else if (t < T[16]) scene15(t);
  else scene16(t);
  captions(t, CAPS);
  for (const w of [T.r1, T[13], T[14], T[15], T[16]]) wipe(t, w - .45, [INK, YEL, PINK]);
  const f = Math.max(1 - seg(t, 0, .2), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (const id of [11, 12, 13, 14, 15, 16]) ev(0, 'voice', { id: String(id), at: T[id] });
ev(T[11], 'pop'); ev(at(11, .45), 'pop'); ev(at(11, .52), 'pop'); ev(at(11, .62), 'correct'); ev(at(11, .7), 'buzz');
for (let i = 0; i < R1.length; i++) { ev(T.r1 + i * S1, 'pop'); ev(T.r1 + i * S1 + .6, 'tick'); }
ev(T[12], 'alarm');
for (let i = 0; i < R2.length; i++) { ev(T.r2 + i * S2, 'pop'); ev(T.r2 + i * S2 + .35, 'tick'); }
ev(T[13] + .1, 'stamp'); ev(at(13, .4), 'ding'); ev(T[14] + 1.0, 'whoosh'); ev(T[14] + 1.0, 'send'); ev(T[14] + 2.3, 'ding');
ev(T[15] + .7, 'lock'); ev(at(15, .35), 'pop'); ev(at(15, .72), 'stamp'); ev(T[16], 'pop'); ev(T[16] + 1.0, 'correct');
for (const w of [T.r1, T[13], T[14], T[15], T[16]]) ev(w - .45, 'wipe');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
