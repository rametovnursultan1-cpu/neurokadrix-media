// Reel: «Купил за 70, продал за 80…» · classic trading riddle (answer 20 000 ₸) · notebook-ledger style
import { W, H, TAU, clamp, lerp, seg, eo, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, rays, check, cross, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const D = { 1: 9.29, 2: 6.51, 3: 5.47, 4: 7.50, 5: 6.49, 6: 7.28, 7: 6.43 };
const CD = 3;
const T = { 1: .2 }; T[2] = T[1] + D[1] + .2; T.cd = T[2] + D[2] + .05; T[3] = T.cd + CD + .15; T[4] = T[3] + D[3] + .2; T[5] = T[4] + D[4] + .15; T[6] = T[5] + D[5] + .2; T[7] = T[6] + D[6] + .2;
const DUR = T[7] + D[7] + 1.0;
const at = (i, f) => T[i] + D[i] * f;
const GRN = '#1DB954', RED = '#EF3E4A', BLU = '#2F6BFF', YEL = '#FFD23F', WHITE = '#fff', PAPER = '#FBFAF4', LINE = '#B9CCF2', PUR = '#7C4DFF', ORG = '#FF8A3D';
function paper(t, tint = PAPER) {
  ctx.fillStyle = tint; ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.strokeStyle = LINE; ctx.lineWidth = 2; const o = (t * 12) % 54;
  for (let x = -54; x < W + 54; x += 54) { ctx.beginPath(); ctx.moveTo(x + o, 0); ctx.lineTo(x + o, H); ctx.stroke(); }
  for (let y = -54; y < H + 54; y += 54) { ctx.beginPath(); ctx.moveTo(0, y + o); ctx.lineTo(W, y + o); ctx.stroke(); }
  ctx.strokeStyle = '#F08A8A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(90, 0); ctx.lineTo(90, H); ctx.stroke();
}
function phone(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-70 + 10, -125 + 12, 140, 250, 26); ctx.fill();
  ctx.fillStyle = '#2B2F45'; ctx.beginPath(); ctx.roundRect(-70, -125, 140, 250, 26); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  const g = ctx.createLinearGradient(0, -105, 0, 105); g.addColorStop(0, '#6FA8FF'); g.addColorStop(1, PUR); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-56, -105, 112, 205, 16); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-20, -100, 40, 10, 5); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(-56, -40); ctx.lineTo(30, -105); ctx.lineTo(56, -105); ctx.lineTo(-56, 0); ctx.fill();
  ctx.restore();
}
function coin(x, y, r, t) { ctx.save(); ctx.translate(x, y); ctx.scale(Math.cos(t * 5), 1); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(4, 5, r, 0, TAU); ctx.fill(); ctx.fillStyle = YEL; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); txt('₸', 0, 3, r * 1.2, INK, { f: 'Russo', w: 400 }); ctx.restore(); }
function ring(x, y, r, u, n, col) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(8, 10, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * .78, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke();
  txt(String(n), 0, 8, r * 1.1, INK, { f: 'Russo', w: 400 }); ctx.restore();
}
const STEPS = [['КУПИЛ', '70 000', RED], ['ПРОДАЛ', '80 000', GRN], ['КУПИЛ', '90 000', RED], ['ПРОДАЛ', '100 000', GRN]];
function stepCard(i, x, y, k, small = false) {
  if (!k) return; const [a, b, c] = STEPS[i], w = small === 2 ? 340 : small ? 430 : 470, h = small ? 150 : 200;
  sticker(x, y, w, h, WHITE, { k, rot: (i % 2 ? .025 : -.025) });
  txt(a, x, y - (small ? 34 : 42), small ? 40 : 46, c, { f: 'Russo', w: 400, k, rot: (i % 2 ? .025 : -.025) });
  txt(b + ' ₸', x, y + (small ? 24 : 30), fit(b + ' ₸', w - 60, small ? 64 : 76, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: (i % 2 ? .025 : -.025) });
}
const POS = [[285, 600], [795, 600], [285, 1000], [795, 1000]];
function steps(t, t0s, small) { STEPS.forEach((_, i) => stepCard(i, POS[i][0], POS[i][1], t0s ? pop(t, t0s[i]) : 1, small)); }
function scene1(t) {
  const a = T[1]; paper(t);
  const kt = pop(t, a); if (kt) { sticker(540, 240, 900, 150, YEL, { k: kt, rot: -.03 }); txt('СКОЛЬКО ЗАРАБОТАЛ?', 540, 246, fit('СКОЛЬКО ЗАРАБОТАЛ?', 830, 76, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kt, rot: -.03 }); }
  const ts = [a + .3, at(1, .22), at(1, .5), at(1, .72)]; steps(t, ts);
  // phone travels between cards
  let i = 0; for (let j = 0; j < 4; j++) if (t >= ts[j]) i = j; const u = eo(seg(t, ts[i], ts[i] + .5)), p0 = POS[Math.max(0, i - 1)], p1 = POS[i];
  phone(lerp(p0[0], p1[0], u) + 150, lerp(p0[1], p1[1], u) - 120 - Math.sin(u * Math.PI) * 60, .55, Math.sin(t * 3) * .1);
  const kq = pop(t, at(1, .88), 1e9, .4); if (kq) { sticker(540, 1330, 760, 220, PUR, { k: kq * (1 + .03 * Math.sin(t * 7)), rot: .03 }); txt('ПРИБЫЛЬ = ?', 540, 1340, 104, WHITE, { f: 'Russo', w: 400, k: kq, rot: .03, stroke: 10, sc: INK }); burst(540, 1330, 460, YEL, t, at(1, .88)); }
  for (let j = 0; j < 4; j++) if (t > ts[j] + .1 && j > 0) { const [x0, y0] = POS[j - 1], [x1, y1] = POS[j], u2 = eo(seg(t, ts[j] - .1, ts[j] + .3)); ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.beginPath(); const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; ctx.moveTo(mx - (x1 - x0) * .12 * u2, my - (y1 - y0) * .12 * u2); ctx.lineTo(mx + (x1 - x0) * .12 * u2, my + (y1 - y0) * .12 * u2); ctx.stroke(); ctx.restore(); }
}
function scene2(t) {
  const a = T[2]; paper(t, '#F4F0FF');
  steps(t, null, true);
  [['10?', ORG], ['20?', BLU], ['0?', RED]].forEach(([s, c], i) => { const k = pop(t, a + i * .9) * (1 + .05 * Math.sin(t * 6 + i)); const x = 230 + i * 310; if (!k) return; sticker(x, 1290, 240, 240, c, { k, r: 120 }); txt(s, x, 1302, 110, WHITE, { f: 'Russo', w: 400, k, stroke: 10, sc: INK }); });
  const kc = pop(t, at(2, .5)); if (kc && t < T.cd) { sticker(540, 1500, 680, 120, INK, { k: kc, rot: .02, sc: '#0006' }); txt('ПИШИ ЧИСЛО ↓', 540, 1504, 70, YEL, { f: 'Russo', w: 400, k: kc, rot: .02 }); }
  if (t > T.cd) { const u = seg(t, T.cd, T[3] - .1), n = CD - Math.min(CD - 1, Math.floor(u * CD)); ring(540, 1500, 95, u, n, PUR); }
  const kt = pop(t, a); if (kt) { sticker(540, 240, 700, 130, WHITE, { k: kt, rot: .02 }); txt('ТВОЙ ОТВЕТ?', 540, 246, 80, INK, { f: 'Russo', w: 400, k: kt, rot: .02 }); }
}
function scene3(t) {
  const a = T[3]; paper(t, '#FFF1F1');
  const k = pop(t, a); sticker(540, 260, 760, 150, WHITE, { k, rot: -.03 }); txt('МНОГИЕ ГОВОРЯТ:', 540, 266, fit('МНОГИЕ ГОВОРЯТ:', 680, 70, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: -.03 });
  const kn = pop(t, a + .4, 1e9, .45); if (kn) { sticker(540, 620, 520, 300, ORG, { k: kn, r: 70, rot: .03 }); txt('10 000', 540, 632, 130, WHITE, { f: 'Russo', w: 400, k: kn, rot: .03, stroke: 10, sc: INK }); }
  const kr = pop(t, at(3, .4)); if (kr) { stepCard(1, 300, 1000, kr, true); stepCard(2, 780, 1000, kr, true); txt('→', 540, 1000, 90, INK, { f: 'Russo', w: 400, k: kr }); sticker(540, 1220, 760, 130, RED, { k: kr, rot: -.02 }); txt('«ПЕРЕПЛАТИЛ 10 000»', 540, 1225, fit('«ПЕРЕПЛАТИЛ 10 000»', 700, 60, 'Russo', 400), WHITE, { f: 'Russo', w: 400, k: kr, rot: -.02 }); }
  const kx = pop(t, at(3, .85)); if (kx) { cross(780, 520, 3.5 * kx, RED, 18); }
}
function ledger(t, a, rows, total, col, title) {
  const k = pop(t, a); sticker(540, 260, 760, 150, col, { k, rot: .02 }); txt(title, 540, 266, 84, WHITE, { f: 'Russo', w: 400, k, rot: .02, stroke: 9, sc: INK });
  sticker(540, 830, 820, 760, WHITE, { r: 40 });
  rows.forEach(([lab, val, tt], i) => { const kk = pop(t, tt); if (!kk) return; const y = 560 + i * 170; phone(200, y, .36 * kk, -.15); txt(lab, 265, y, 46, '#6B7190', { f: 'Russo', w: 400, align: 'left', k: kk }); txt(val, 890, y, 70, col, { f: 'Russo', w: 400, align: 'right', k: kk }); });
  const [lab, val, tt] = total, kt = pop(t, tt); if (kt) { ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(200, 900); ctx.lineTo(200 + 680 * eo(seg(t, tt, tt + .3)), 900); ctx.stroke(); txt(val, 880, 1000, 104, col, { f: 'Russo', w: 400, align: 'right', k: kt }); txt(lab, 200, 1000, 52, INK, { f: 'Russo', w: 400, align: 'left', k: kt }); burst(700, 1000, 240, col, t, tt); }
}
function scene4(t) { paper(t); ledger(t, T[4], [['КУПИЛ', '−70 000', at(4, .12)], ['КУПИЛ', '−90 000', at(4, .3)]], ['ИТОГО', '−160 000', at(4, .55)], RED, 'ПОТРАТИЛ'); for (let i = 0; i < 5; i++) { const s = at(4, .3) + i * .25, u = seg(t, s, s + 1); if (u > 0 && u < 1) coin(540 + (i - 2) * 120, lerp(1230, 1550, u), 34, t + i); } }
function scene5(t) {
  paper(t, '#F0FFF5'); const tt = at(5, .72);
  if (t < tt) ledger(t, T[5], [['ПРОДАЛ', '+80 000', at(5, .1)], ['ПРОДАЛ', '+100 000', at(5, .28)]], ['ИТОГО', '+180 000', at(5, .46)], GRN, 'ПОЛУЧИЛ');
  else { rays(540, 820, t, 'rgba(29,185,84,.10)'); const k = pop(t, tt, 1e9, .4); sticker(540, 520, 860, 160, WHITE, { k }); txt('180 000 − 160 000', 540, 526, fit('180 000 − 160 000', 800, 76, 'Russo', 400), INK, { f: 'Russo', w: 400, k });
    const kb = pop(t, tt + .4, 1e9, .45); if (kb) { sticker(540, 880, 760, 300, GRN, { k: kb * (1 + .03 * Math.sin(t * 8)), r: 70, rot: -.03 }); txt('+20 000 ₸', 540, 894, fit('+20 000 ₸', 680, 150, 'Russo', 400), WHITE, { f: 'Russo', w: 400, k: kb, rot: -.03, stroke: 12, sc: INK }); burst(540, 880, 480, YEL, t, tt + .4, 18); }
    for (let i = 0; i < 7; i++) { const s = tt + .4 + i * .12, u = seg(t, s, s + 1.4); if (u > 0 && u < 1) coin(150 + i * 130, lerp(-60, 1500, eo(u)), 36, t + i); } }
  if (t >= tt) confetti(t, tt + .4, [GRN, YEL, BLU, WHITE], 70, 2);
}
function scene6(t) {
  const a = T[6]; paper(t, '#EEF4FF');
  const k = pop(t, a); sticker(540, 240, 840, 140, WHITE, { k, rot: -.02 }); txt('ДВЕ СДЕЛКИ', 540, 246, 84, INK, { f: 'Russo', w: 400, k, rot: -.02 });
  [[0, 1, 520], [2, 3, 860]].forEach(([i0, i1, y], j) => { const kk = pop(t, a + .4 + j * .8); if (!kk) return; stepCard(i0, 230, y, kk, 2); stepCard(i1, 610, y, kk, 2); const kp = pop(t, a + .8 + j * .8); if (kp) { sticker(935, y, 200, 130, GRN, { k: kp, r: 40 }); txt('+10', 935, y + 6, 70, WHITE, { f: 'Russo', w: 400, k: kp, stroke: 8, sc: INK }); } });
  const ke = pop(t, at(6, .3)); if (ke) { sticker(540, 1100, 560, 150, GRN, { k: ke, rot: .03 }); txt('= 20 000', 540, 1106, 92, WHITE, { f: 'Russo', w: 400, k: ke, rot: .03, stroke: 9, sc: INK }); }
  const ks = pop(t, at(6, .55), 1e9, .3); if (ks) { sticker(540, 1340, 900, 190, RED, { k: ks, rot: -.04 }); txt('«ПЕРЕПЛАТИЛ» —', 540, 1300, fit('«ПЕРЕПЛАТИЛ» —', 820, 64, 'Russo', 400), WHITE, { f: 'Russo', w: 400, k: ks, rot: -.04 }); txt('ЧУВСТВО, НЕ УБЫТОК', 540, 1378, fit('ЧУВСТВО, НЕ УБЫТОК', 820, 64, 'Russo', 400), YEL, { f: 'Russo', w: 400, k: ks, rot: -.04 }); }
}
function scene7(t) {
  const a = T[7]; paper(t, '#F4F0FF'); rays(540, 900, t, 'rgba(124,77,255,.07)');
  const k = pop(t, a); sticker(540, 330, 940, 220, YEL, { k, rot: -.03 }); txt('А ТЫ СНАЧАЛА', 540, 285, 84, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('ЧТО ОТВЕТИЛ?', 540, 375, 84, PUR, { f: 'Russo', w: 400, k, rot: -.03 });
  [['10', ORG], ['20', GRN], ['0', RED]].forEach(([s, c], i) => { const kk = pop(t, a + .3 + i * .15) * (1 + .05 * Math.sin(t * 6 + i * 2)); const x = 230 + i * 310; if (!kk) return; sticker(x, 700, 250, 250, c, { k: kk, r: 125 }); txt(s, x, 712, 120, WHITE, { f: 'Russo', w: 400, k: kk, stroke: 10, sc: INK }); });
  const kc = pop(t, a + .8); if (kc) { sticker(540, 1000, 680, 130, INK, { k: kc, rot: .03, sc: '#0006' }); txt('ПИШИ ЧИСЛО ↓', 540, 1004, 72, YEL, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  const kd = pop(t, a + 1.4); if (kd) { phone(540, 1270, .8 * kd, Math.sin(t * 3) * .12); coin(380, 1250 + 10 * Math.sin(t * 4), 40, t); coin(700, 1290 + 10 * Math.sin(t * 4 + 1), 40, t + 1); }
  confetti(t, a + .3, [GRN, YEL, PUR, WHITE], 60, 9);
}
const CAPS = [
  [T[1], 'Купил телефон за 70 000,|продал за 80 000.'], [at(1, .5), 'Выкупил за 90 000|и продал за 100 000.'], [at(1, .85), 'Сколько ты заработал?'],
  [T[2], '10? 20? Или 0?'], [at(2, .45), 'Напиши своё число|в комментариях ↓'], [T.cd, 'Думай…', T[3]],
  [T[3], 'Многие отвечают: 10 000.'], [at(3, .4), '«На втором круге|я переплатил 10 000».'],
  [T[4], 'Но посчитай деньги.'], [at(4, .3), 'Потратил: 70 + 90 =|160 000.'],
  [T[5], 'Получил: 80 + 100 =|180 000.'], [at(5, .72), 'Разница — 20 000 прибыли.'],
  [T[6], 'Две отдельные сделки —|каждая принесла по 10 000.'], [at(6, .55), '«Переплатил» — это чувство,|а не убыток.'],
  [T[7], 'В бизнесе считай деньги,|а не эмоции.'], [at(7, .45), 'А ты сначала что ответил?|Пиши число ↓'],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [sx, sy] = shakeOf(t, [at(3, .85), at(5, .72) + .4, at(6, .55)]); ctx.translate(sx, sy);
  if (t < T[2]) scene1(t); else if (t < T[3]) scene2(t); else if (t < T[4]) scene3(t); else if (t < T[5]) scene4(t); else if (t < T[6]) scene5(t); else if (t < T[7]) scene6(t); else scene7(t);
  captions(t, CAPS, { y: 1690 });
  for (const w of [T[2], T[3], T[4], T[5], T[6], T[7]]) wipe(t, w - .45, [INK, YEL, PUR]);
  const f = Math.max(1 - seg(t, 0, .2), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 1; i <= 7; i++) ev(0, 'voice', { id: String(i), at: T[i] });
ev(T[1], 'pop'); [T[1] + .3, at(1, .22), at(1, .5), at(1, .72)].forEach(x => ev(x, 'pop')); ev(at(1, .88), 'stamp');
ev(T[2] - .45, 'wipe'); for (let i = 0; i < 3; i++) ev(T[2] + i * .9, 'pop'); ev(at(2, .5), 'pop'); for (let i = 0; i < CD; i++) ev(T.cd + i, 'clock'); ev(T[3] - .15, 'beep');
ev(T[3] - .45, 'wipe'); ev(T[3], 'pop'); ev(T[3] + .4, 'pop'); ev(at(3, .4), 'pop'); ev(at(3, .85), 'buzz');
ev(T[4] - .45, 'wipe'); ev(T[4], 'pop'); ev(at(4, .3), 'tick'); ev(at(4, .45), 'tick'); ev(at(4, .65), 'stamp');
ev(T[5] - .45, 'wipe'); ev(T[5], 'pop'); ev(at(5, .1), 'tick'); ev(at(5, .28), 'tick'); ev(at(5, .46), 'stamp'); ev(at(5, .72), 'pop'); ev(at(5, .72) + .4, 'correct');
ev(T[6] - .45, 'wipe'); ev(T[6], 'pop'); ev(T[6] + .4, 'pop'); ev(T[6] + .8, 'ding'); ev(T[6] + 1.2, 'pop'); ev(T[6] + 1.6, 'ding'); ev(at(6, .3), 'pop'); ev(at(6, .55), 'stamp');
ev(T[7] - .45, 'wipe'); ev(T[7], 'pop'); for (let i = 0; i < 3; i++) ev(T[7] + .3 + i * .15, 'pop'); ev(T[7] + .8, 'stamp'); ev(T[7] + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
