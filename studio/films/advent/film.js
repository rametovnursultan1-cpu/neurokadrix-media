// Reel: «Адвент-календарь: сколько прямоугольников?» · 2×4 grid → 30 · festive night style (December trend)
import { W, H, TAU, clamp, lerp, seg, eo, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, rays, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 1: 5.15, 2: 8.30, 3: 4.27, 4: 8.94, 5: 7.28, 6: 3.67, 7: 4.50 };
const CD = 4;
const T = { 1: .25 }; T[2] = T[1] + LD[1] + .25; T[3] = T[2] + LD[2] + .25; T.cd = T[3] + LD[3] + .1; T[4] = T.cd + CD + .2; T[5] = T[4] + LD[4] + .2; T[6] = T[5] + LD[5] + .25; T[7] = T[6] + LD[6] + .3;
const DUR = T[7] + LD[7] + 1.2;
const at = (i, f) => T[i] + LD[i] * f;
const GOLD = '#FFC93C', RED = '#E8394A', GRN = '#17A86B', MINT = '#4FF0B4', WHITE = '#fff', SKY = '#8FD3FF', PINK = '#FF5FA2', CREAM = '#FFF4DC';
// calendar geometry: 4 cols × 2 rows
const GX = 110, GY = 590, CW = 215, CH = 225, COLS = 4, ROWS = 2;
const DOORC = ['#E8394A', '#17A86B', '#2F6BFF', '#FF8A3D', '#17A86B', '#9B5CFF', '#E8394A', '#2F6BFF'];
const NUMS = [7, 3, 12, 1, 9, 5, 15, 2];

function bg(t, c1 = '#0E1B3D', c2 = '#071026') {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  // stars
  for (let i = 0; i < 60; i++) { const tw = .4 + .6 * Math.abs(Math.sin(t * 2 + i)); ctx.fillStyle = `rgba(255,255,255,${.5 * tw})`; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 3) * 520, 2 + 2 * hash(i * 5), 0, TAU); ctx.fill(); }
  // snowy hills
  ctx.fillStyle = '#DCEBFF'; ctx.beginPath(); ctx.moveTo(-40, 1560); for (let x = -40; x <= W + 40; x += 40) ctx.lineTo(x, 1520 + 40 * Math.sin(x / 170) + 20 * Math.sin(x / 61)); ctx.lineTo(W + 40, H + 40); ctx.lineTo(-40, H + 40); ctx.fill();
  ctx.fillStyle = '#B9D3F5'; ctx.beginPath(); ctx.moveTo(-40, 1640); for (let x = -40; x <= W + 40; x += 40) ctx.lineTo(x, 1610 + 30 * Math.sin(x / 120 + 2)); ctx.lineTo(W + 40, H + 40); ctx.lineTo(-40, H + 40); ctx.fill();
}
function snow(t) {
  for (let i = 0; i < 90; i++) { const sp = 60 + 90 * hash(i * 7), x = (hash(i) * W + 40 * Math.sin(t * .8 + i)) % W, y = (hash(i * 13) * H + t * sp) % H, r = 3 + 6 * hash(i * 2);
    ctx.fillStyle = `rgba(255,255,255,${.55 + .4 * hash(i * 9)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
}
function rectOf(c0, r0, w, h) { return [GX + c0 * CW, GY + r0 * CH, w * CW, h * CH]; }
function calendar(t, k = 1, o = {}) {
  if (!k) return;
  ctx.save(); ctx.translate(540, GY + CH); ctx.scale(k, k); ctx.translate(-540, -(GY + CH));
  const [x, y, w, h] = rectOf(0, 0, 4, 2), p = 34;
  // board
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(x - p + 12, y - p + 16, w + 2 * p, h + 2 * p, 30); ctx.fill();
  ctx.fillStyle = '#7A1E2C'; ctx.beginPath(); ctx.roundRect(x - p, y - p, w + 2 * p, h + 2 * p, 30); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.beginPath(); ctx.roundRect(x - p + 14, y - p + 14, w + 2 * p - 28, h + 2 * p - 28, 22); ctx.stroke(); ctx.setLineDash([]);
  // doors
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const i = r * COLS + c, [dx, dy] = rectOf(c, r, 1, 1), m = 10, open = o.open && o.open[i] ? o.open[i] : 0;
    ctx.fillStyle = CREAM; ctx.beginPath(); ctx.roundRect(dx + m, dy + m, CW - 2 * m, CH - 2 * m, 14); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    if (open) { ctx.save(); ctx.translate(dx + CW / 2 + 30, dy + CH / 2); ctx.rotate(t * 1.5 + i); ctx.fillStyle = GOLD; ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? 22 : 52; ctx.lineTo(Math.cos(j * TAU / 10) * rr * open, Math.sin(j * TAU / 10) * rr * open); } ctx.closePath(); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.translate(dx + m, dy + m); ctx.scale(1 - .7 * open, 1);
    ctx.fillStyle = DOORC[i]; ctx.beginPath(); ctx.roundRect(0, 0, CW - 2 * m, CH - 2 * m, 14); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.roundRect(12, 12, CW - 2 * m - 24, 26, 10); ctx.fill();
    txt(String(NUMS[i]), (CW - 2 * m) / 2, (CH - 2 * m) / 2 + 6, 82, WHITE, { f: 'Russo', w: 400, stroke: 10, sc: INK });
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(CW - 2 * m - 26, (CH - 2 * m) / 2, 9, 0, TAU); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  }
  // bow + garland
  ctx.fillStyle = RED; ctx.strokeStyle = INK; ctx.lineWidth = 6;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(540, y - p); ctx.quadraticCurveTo(540 + s * 120, y - p - 110, 540 + s * 110, y - p + 10); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(540, y - p - 6, 24, 0, TAU); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 14; i++) { const lx = x - p + 20 + i * (w + 2 * p - 40) / 13, ly = y + h + p + 4 + 14 * Math.sin(i * .9), on = (Math.floor(t * 3) + i) % 3 === 0;
    ctx.fillStyle = [GOLD, RED, MINT, SKY][i % 4]; ctx.globalAlpha = on ? 1 : .5; ctx.beginPath(); ctx.ellipse(lx, ly + 16, 11, 16, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = 4; ctx.stroke(); }
  ctx.restore();
}
function hl(c0, r0, w, h, col, k = 1, label) { // highlight a sub-rectangle
  if (k <= 0) return;
  const [x, y, ww, hh] = rectOf(c0, r0, w, h), g = 6 * (1 - k);
  ctx.save(); ctx.globalAlpha = .38 * Math.min(1, k); ctx.fillStyle = col; ctx.fillRect(x + g, y + g, ww - 2 * g, hh - 2 * g); ctx.globalAlpha = 1;
  ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.strokeRect(x + 4 + g, y + 4 + g, ww - 8 - 2 * g, hh - 8 - 2 * g);
  ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.strokeRect(x + 4 + g, y + 4 + g, ww - 8 - 2 * g, hh - 8 - 2 * g);
  if (label) { sticker(x + ww / 2, y + hh / 2, 150, 90, col, { k }); txt(label, x + ww / 2, y + hh / 2 + 4, 56, INK, { f: 'Russo', w: 400, k }); }
  ctx.restore();
}
function ring(x, y, r, u, n, col) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(8, 10, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * .78, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke();
  txt(String(n), 0, 8, r * 1.1, INK, { f: 'Russo', w: 400 }); ctx.restore();
}
// counting schedule: groups of rectangles (w,h) with time windows
const GROUPS = [
  { w: 1, h: 1, s: at(4, .12), e: at(4, .36), col: GOLD }, { w: 2, h: 1, s: at(4, .40), e: at(4, .62), col: MINT },
  { w: 3, h: 1, s: at(4, .64), e: at(4, .80), col: SKY }, { w: 4, h: 1, s: at(4, .83), e: at(4, .97), col: PINK },
  { w: 1, h: 2, s: at(5, .22), e: at(5, .44), col: GOLD }, { w: 2, h: 2, s: at(5, .47), e: at(5, .64), col: MINT },
  { w: 3, h: 2, s: at(5, .67), e: at(5, .80), col: SKY }, { w: 4, h: 2, s: at(5, .83), e: at(5, .95), col: PINK },
];
const RECTS = [];
for (const g of GROUPS) { const list = []; for (let r = 0; r + g.h <= ROWS; r++) for (let c = 0; c + g.w <= COLS; c++) list.push([c, r]); list.forEach(([c, r], i) => RECTS.push({ c, r, w: g.w, h: g.h, col: g.col, t: lerp(g.s, g.e, i / list.length), g })); }
RECTS.forEach((R, i) => { R.n = i + 1; R.end = i + 1 < RECTS.length ? RECTS[i + 1].t : 1e9; });
function counted(t) { let n = 0; for (const R of RECTS) if (t >= R.t) n = R.n; return n; }
function tally(t, y = 1190) { // 30 slots filling up
  const n = counted(t);
  sticker(540, y, 960, 230, 'rgba(255,255,255,.95)', { rot: 0 });
  for (let i = 0; i < 30; i++) { const r = Math.floor(i / 15), c = i % 15, x = 128 + c * 59, yy = y - 50 + r * 62, R = RECTS[i], k = t >= R.t ? clamp(eo(seg(t, R.t, R.t + .2)) * 1.0) : 0;
    ctx.fillStyle = '#E4E7F2'; ctx.beginPath(); ctx.roundRect(x - 22, yy - 22, 44, 44, 8); ctx.fill();
    if (k) { ctx.save(); ctx.translate(x, yy); ctx.scale(k, k); ctx.fillStyle = R.col; ctx.beginPath(); ctx.roundRect(-22, -22, 44, 44, 8); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); } }
  const kk = 1 + .15 * Math.max(0, 1 - (t - (RECTS[n - 1]?.t ?? -9)) / .2);
  sticker(540, y + 150, 300, 110, INK, { k: kk, sc: '#0006' }); txt(`${n}`, 540, y + 156, 84, GOLD, { f: 'Russo', w: 400, k: kk });
}
function title(t, a, s1, s2, col = GOLD, y = 280) {
  const k = pop(t, a); if (!k) return; sticker(540, y, 940, 210, col, { k, rot: -.025 });
  txt(s1, 540, y - 42, fit(s1, 860, 72, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: -.025 }); txt(s2, 540, y + 46, fit(s2, 860, 76, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.025 });
}
function scene1(t) {
  const a = T[1]; bg(t); snow(t);
  calendar(t, pop(t, a, 1e9, .5));
  title(t, a + .15, 'СКОЛЬКО ТУТ', 'ПРЯМОУГОЛЬНИКОВ?');
  const kp = pop(t, a + 2.3); if (kp) { sticker(540, 1170, 620, 150, RED, { k: kp, rot: .05 }); txt('8 — ЛОВУШКА!', 540, 1175, 78, WHITE, { f: 'Russo', w: 400, k: kp, rot: .05 }); burst(540, 1170, 360, GOLD, t, a + 2.3); }
  const kh = pop(t, a + 3.3); if (kh) { sticker(540, 1390, 560, 110, WHITE, { k: kh, rot: -.03 }); txt('ПОСЧИТАЙ ВСЕ ▭', 540, 1394, 58, INK, { f: 'Russo', w: 400, k: kh, rot: -.03 }); }
}
function scene2(t) {
  const a = T[2]; bg(t, '#13244F', '#0A1530'); snow(t);
  calendar(t);
  const ex = [[at(2, .05), [1, 0, 1, 1], GOLD, 'ОКНО'], [at(2, .22), [0, 1, 2, 1], MINT, 'ПОЛОСКА'], [at(2, .40), [1, 0, 2, 2], SKY, 'БЛОК'], [at(2, .55), [0, 0, 4, 2], PINK, 'РАМКА']];
  ex.forEach(([s, r, col, lab], i) => { const e = i < 3 ? ex[i + 1][0] : at(2, .74); const k = pop(t, s, e - .2, .25); hl(...r, col, k); if (k) { sticker(540, 1200, 520, 120, col, { k, rot: i % 2 ? .03 : -.03 }); txt(lab, 540, 1205, 66, INK, { f: 'Russo', w: 400, k, rot: i % 2 ? .03 : -.03 }); } });
  const kq = pop(t, at(2, .72)); hl(1, 0, 1, 1, GOLD, kq); hl(1, 0, 2, 2, GRN, kq); if (kq) { sticker(540, 1250, 900, 170, GOLD, { k: kq * (1 + .03 * Math.sin(t * 7)), rot: -.03 }); txt("КВАДРАТ — ТОЖЕ", 540, 1215, 64, INK, { f: 'Russo', w: 400, k: kq, rot: -.03 }); txt('ПРЯМОУГОЛЬНИК ✓', 540, 1288, fit("ПРЯМОУГОЛЬНИК ✓", 820, 64, 'Russo', 400), GRN, { f: 'Russo', w: 400, k: kq, rot: -.03 }); burst(540, 1220, 440, WHITE, t, at(2, .72)); }
  const kt = pop(t, a); if (kt) { sticker(540, 250, 760, 120, WHITE, { k: kt, rot: .02 }); txt('СЧИТАЙ ВСЁ:', 540, 254, 70, INK, { f: 'Russo', w: 400, k: kt, rot: .02 }); }
}
function scene3(t) {
  const a = T[3]; bg(t, '#2A1450', '#120A2B'); snow(t);
  calendar(t);
  const kk = pop(t, a); if (kk) { sticker(540, 260, 900, 200, WHITE, { k: kk, rot: .02 }); txt('ЗАПОМНИ ЧИСЛО', 540, 222, 74, INK, { f: 'Russo', w: 400, k: kk, rot: .02 }); txt('И ПИШИ В КОММЕНТЫ ↓', 540, 304, fit('И ПИШИ В КОММЕНТЫ ↓', 820, 60, 'Russo', 400), RED, { f: 'Russo', w: 400, k: kk, rot: .02 }); }
  if (t > T.cd) { const u = seg(t, T.cd, T[4] - .1), n = CD - Math.min(CD - 1, Math.floor(u * CD)); ring(540, 1290, 130, u, n, GOLD); }
  else { const kq = pop(t, a + .6); if (kq) { sticker(540, 1260, 380, 200, GOLD, { k: kq * (1 + .05 * Math.sin(t * 6)), r: 60 }); txt('?', 540, 1272, 150, INK, { f: 'Russo', w: 400, k: kq }); } }
}
function countScene(t, a, c1, c2) {
  bg(t, c1, c2); snow(t);
  calendar(t);
  for (const R of RECTS) { if (t >= R.t && t < R.end + .05) hl(R.c, R.r, R.w, R.h, R.col, eo(seg(t, R.t, R.t + .15)), null); }
  // group label
  let G = null; for (const g of GROUPS) if (t >= g.s - .1) G = g;
  if (G) { const nIn = RECTS.filter(R => R.g === G && t >= R.t).length, k = pop(t, G.s - .1);
    sticker(540, 250, 760, 150, G.col, { k, rot: -.02 }); txt(`${G.w}×${G.h}:  ${nIn}`, 540, 256, 92, INK, { f: 'Russo', w: 400, k, rot: -.02 }); }
  tally(t, 1260);
}
function scene4(t) { countScene(t, T[4], '#0E3B2E', '#06211A'); }
function scene5(t) { countScene(t, T[5], '#3B0E1E', '#210611'); }
function scene6(t) {
  const a = T[6]; bg(t, '#0E1B3D', '#071026'); rays(540, 760, t, 'rgba(255,201,60,.10)'); snow(t);
  calendar(t, 1, { open: Array.from({ length: 8 }, (_, i) => eo(seg(t, a + .3 + i * .08, a + .6 + i * .08))) });
  const k = pop(t, a + .1); if (k) { sticker(540, 280, 780, 190, WHITE, { k, rot: .02 }); txt('20 + 10 =', 540, 284, 110, INK, { f: 'Russo', w: 400, k, rot: .02 }); }
  const kb = pop(t, at(6, .35), 1e9, .45); if (kb) { sticker(540, 1220, 560, 300, GOLD, { k: kb * (1 + .04 * Math.sin(t * 8)), r: 70, rot: -.04 }); txt('30', 540, 1240, 230, RED, { f: 'Russo', w: 400, k: kb, rot: -.04, stroke: 12, sc: INK }); burst(540, 1220, 480, WHITE, t, at(6, .35), 18); }
  confetti(t, at(6, .35), [GOLD, RED, MINT, SKY, WHITE], 90, 3);
}
function scene7(t) {
  const a = T[7]; bg(t, '#13244F', '#0A1530'); rays(540, 900, t, 'rgba(255,255,255,.05)'); snow(t);
  const k = pop(t, a); sticker(540, 360, 960, 230, GOLD, { k, rot: -.03 }); txt('А ТЫ СКОЛЬКО', 540, 312, 88, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('НАСЧИТАЛ СРАЗУ?', 540, 408, fit('НАСЧИТАЛ СРАЗУ?', 880, 84, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.03 });
  [['8', RED], ['18', SKY], ['30', MINT]].forEach(([s, c], i) => { const kk = pop(t, a + .35 + i * .18) * (1 + .05 * Math.sin(t * 6 + i * 2)); const x = 230 + i * 310; sticker(x, 760, 250, 250, c, { k: kk, r: 125 }); txt(s, x, 770, 130, WHITE, { f: 'Russo', w: 400, k: kk, stroke: 10, sc: INK }); });
  const kc = pop(t, a + 1.0); if (kc) { sticker(540, 1080, 700, 140, INK, { k: kc, rot: .03, sc: '#0006' }); txt('ПИШИ ЧИСЛО ↓', 540, 1084, 76, GOLD, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  const kd = pop(t, a + 1.6); if (kd) { sticker(540, 1300, 760, 110, WHITE, { k: kd, rot: -.02 }); txt('ОТПРАВЬ ДРУГУ — ПРОВЕРЬ ЕГО', 540, 1304, fit('ОТПРАВЬ ДРУГУ — ПРОВЕРЬ ЕГО', 700, 52, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kd, rot: -.02 }); }
  confetti(t, a + .35, [GOLD, RED, MINT, SKY, WHITE], 60, 8);
}
const CAPS = [
  [T[1], 'Сколько прямоугольников|в этом календаре?'], [at(1, .55), 'Восемь — это ловушка.'],
  [T[2], 'Считай всё: окошки, полоски,|большие блоки'], [at(2, .55), '…и всю рамку целиком.'], [at(2, .72), 'Квадрат — тоже прямоугольник.'],
  [T[3], 'Запомни своё число|и напиши в комментариях ↓'], [T.cd, 'Время пошло!', T[4]],
  [T[4], 'Проверяем.'], [at(4, .12), 'Маленьких окошек — 8'], [at(4, .40), 'Полосок из двух — 6'], [at(4, .64), 'Из трёх — 4'], [at(4, .83), 'Из четырёх — 2'],
  [T[5], 'Теперь высокие, в два этажа:'], [at(5, .22), 'Четыре узких'], [at(5, .47), 'Три пошире'], [at(5, .67), 'Две ещё шире'], [at(5, .83), 'И вся рамка'],
  [T[6], '20 + 10 =|30 прямоугольников!'],
  [T[7], 'А сколько насчитал ты|с первого раза?'], [at(7, .5), 'Пиши число в комментариях ↓'],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [sx, sy] = shakeOf(t, [T[1] + 2.3, at(6, .35)]); ctx.translate(sx, sy);
  if (t < T[2]) scene1(t); else if (t < T[3]) scene2(t); else if (t < T[4]) scene3(t); else if (t < T[5]) scene4(t); else if (t < T[6]) scene5(t); else if (t < T[7]) scene6(t); else scene7(t);
  captions(t, CAPS, { y: 1700 });
  for (const w of [T[2], T[4], T[6], T[7]]) wipe(t, w - .45, [INK, GOLD, RED]);
  const f = Math.max(1 - seg(t, 0, .2), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 1; i <= 7; i++) ev(0, 'voice', { id: String(i), at: T[i] });
ev(T[1], 'pop'); ev(T[1] + .15, 'pop'); ev(T[1] + 2.3, 'stamp'); ev(T[1] + 3.3, 'pop');
ev(T[2] - .45, 'wipe'); ev(T[2], 'pop'); [.05, .22, .40, .55].forEach(f => ev(at(2, f), 'pop')); ev(at(2, .72), 'ding');
ev(T[3], 'pop'); ev(T[3] + .6, 'pop'); for (let i = 0; i < CD; i++) ev(T.cd + i, 'clock'); ev(T[4] - .15, 'beep');
ev(T[4] - .45, 'wipe'); for (const R of RECTS) ev(R.t, 'tick');
ev(T[6] - .45, 'wipe'); ev(T[6] + .1, 'pop'); ev(at(6, .35), 'correct');
ev(T[7] - .45, 'wipe'); ev(T[7], 'pop'); for (let i = 0; i < 3; i++) ev(T[7] + .35 + i * .18, 'pop'); ev(T[7] + 1.0, 'stamp'); ev(T[7] + 1.6, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
