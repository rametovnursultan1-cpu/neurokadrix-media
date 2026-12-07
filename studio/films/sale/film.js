// Reel: «Скидка 50% + ещё 20% = ?» · answer 60% (not 70) · business/money trap, New Year sale
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, rays, boot, cross } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 1: 6.93, 2: 5.22, 3: 2.65, 4: 4.01, 5: 7.77, 6: 10.18, 7: 5.18 };
const CD = 4;
const T = { 1: .2 }; T[2] = T[1] + LD[1] + .2; T.cd = T[2] + LD[2] + .05; T[3] = T.cd + CD + .15; T[4] = T[3] + LD[3] + .15; T[5] = T[4] + LD[4] + .15; T[6] = T[5] + LD[5] + .2; T[7] = T[6] + LD[6] + .25;
const DUR = T[7] + LD[7] + 1.0;
const at = (i, f) => T[i] + LD[i] * f;
const GOLD = '#FFC93C', RED = '#E8394A', GRN = '#17A86B', MINT = '#4FF0B4', WHITE = '#fff', SKY = '#8FD3FF', PINK = '#FF5FA2', PURP = '#9B5CFF', BLUE = '#2F6BFF', ORNG = '#FF8A3D';
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
function bg(t, c1 = '#FF5FA2', c2 = '#B0145A') {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.save(); ctx.globalAlpha = .12; ctx.fillStyle = WHITE; ctx.font = '400 90px Russo'; ctx.textAlign = 'center';
  for (let r = 0; r < 11; r++) for (let c = 0; c < 5; c++) { const x = c * 260 + (r % 2) * 130 + ((t * 30) % 260) - 130, y = r * 190 + 60; ctx.save(); ctx.translate(x, y); ctx.rotate(-.25); ctx.fillText('%', 0, 0); ctx.restore(); }
  ctx.restore();
}
function jacket(x, y, s, t) {
  ctx.save(); ctx.translate(x, y + 6 * Math.sin(t * 2)); ctx.scale(s, s); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  const body = '#2F6BFF', dark = '#1F4FCC';
  // sleeves
  for (const sd of [-1, 1]) { ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(sd * 150, -170); ctx.quadraticCurveTo(sd * 260, -120, sd * 270, 160); ctx.lineTo(sd * 200, 175); ctx.lineTo(sd * 165, -40); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.roundRect(sd > 0 ? 196 : -274, 155, 78, 40, 14); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(-160, -180); ctx.lineTo(-60, -215); ctx.lineTo(60, -215); ctx.lineTo(160, -180); ctx.lineTo(175, 210); ctx.lineTo(-175, 210); ctx.closePath(); ctx.fill(); ctx.stroke();
  // puffer quilting
  ctx.lineWidth = 5; for (const yy of [-100, -20, 60, 140]) { ctx.beginPath(); ctx.moveTo(-168, yy); ctx.quadraticCurveTo(0, yy + 18, 168, yy); ctx.stroke(); }
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, -205); ctx.lineTo(0, 210); ctx.stroke();
  ctx.fillStyle = '#E9E2D0'; ctx.beginPath(); ctx.moveTo(-90, -215); ctx.quadraticCurveTo(0, -275, 90, -215); ctx.quadraticCurveTo(0, -170, -90, -215); ctx.fill(); ctx.stroke();
  ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(-10, -150, 20, 34, 6); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function tag(x, y, price, k, rot = .15, col = WHITE, strike = 0) {
  if (!k) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-170, -10); ctx.quadraticCurveTo(-230, -70, -260, -40); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(-160, -60 + 10); ctx.lineTo(170 + 10, -60 + 10); ctx.lineTo(170 + 10, 60 + 10); ctx.lineTo(-160, 60 + 10); ctx.lineTo(-210, 10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-170, -60); ctx.lineTo(170, -60); ctx.lineTo(170, 60); ctx.lineTo(-170, 60); ctx.lineTo(-220, 0); ctx.closePath(); ctx.fill(); ctx.lineWidth = 7; ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-180, 0, 10, 0, TAU); ctx.fill();
  txt(price, 10, 4, fit(price, 300, 70, 'Russo', 400), INK, { f: 'Russo', w: 400 });
  if (strike) { ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-140, 20); ctx.lineTo(lerp(-140, 160, strike), 20 - 40 * strike); ctx.stroke(); }
  ctx.restore();
}
function badge(x, y, s, col, k, rot) { if (!k) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot + .3 * Math.sin(0)); ctx.scale(k, k); ctx.fillStyle = INK; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i * TAU / 24, r = i % 2 ? 105 : 125; ctx.lineTo(Math.cos(a) * r + 8, Math.sin(a) * r + 10); } ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i * TAU / 24, r = i % 2 ? 105 : 125; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); txt(s, 0, 6, fit(s, 190, 84, 'Russo', 400), WHITE, { f: 'Russo', w: 400, stroke: 8 }); ctx.restore(); }
function ring(x, y, r, u, n, col) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(8, 10, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * .78, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke();
  txt(String(n), 0, 8, r * 1.1, INK, { f: 'Russo', w: 400 }); ctx.restore();
}
function head(t, a, s1, s2, col = GOLD, y = 300) { const k = pop(t, a); if (!k) return; sticker(540, y, 940, s2 ? 200 : 140, col, { k, rot: -.02 }); if (s2) { txt(s1, 540, y - 40, fit(s1, 860, 72, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: -.02 }); txt(s2, 540, y + 44, fit(s2, 860, 72, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.02 }); } else txt(s1, 540, y + 4, fit(s1, 860, 72, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: -.02 }); }
// price bar: 100k = 900px
const BX = 90, BW = 900, BY = 1330, BH = 130;
function bar(t, cut1, cut2, labels = true, ghosts = true) {
  ctx.save();
  sticker(540, BY, BW + 30, BH + 30, WHITE, { r: 30 });
  const w1 = BW * (1 - .5 * cut1), w2 = w1 - BW * .1 * cut2;
  ctx.fillStyle = GRN; ctx.beginPath(); ctx.roundRect(BX, BY - BH / 2, w2, BH, 18); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  if (cut1 > 0 && ghosts) { const off = 120 * cut1; ctx.globalAlpha = .9; ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(BX + BW / 2 + 6, BY - BH / 2 + off, BW / 2 - 6, BH, 18); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; if (labels) txt('−50 000', BX + BW * .75, BY + off + 4, 54, WHITE, { f: 'Russo', w: 400, stroke: 8 }); }
  if (cut2 > 0 && ghosts) { const off = 120 * cut2; ctx.fillStyle = ORNG; ctx.beginPath(); ctx.roundRect(BX + BW * .4 + 4, BY - BH / 2 + off, BW * .1 - 4, BH, 14); ctx.fill(); ctx.stroke(); if (labels) txt('−10 000', BX + BW * .45, BY + off + BH / 2 + 50, 46, WHITE, { f: 'Russo', w: 400, stroke: 8 }); }
  const val = 100000 - 50000 * cut1 - 10000 * cut2;
  txt(fmt(val) + ' ₸', BX + w2 / 2, BY + 4, fit(fmt(val) + ' ₸', w2 - 30, 62, 'Russo', 400), WHITE, { f: 'Russo', w: 400, stroke: 8 });
  ctx.restore();
}
function scene1(t) {
  const a = T[1]; bg(t);
  head(t, a, 'НОВОГОДНЯЯ', 'РАСПРОДАЖА', GOLD, 280);
  jacket(540, 900, 1.05 * pop(t, a + .2, 1e9, .5), t);
  badge(250, 640, 1, RED, pop(t, at(1, .25)), -.2);
  badge(830, 680, 1, PURP, pop(t, at(1, .52)), .2);
  ctx.save(); const kb = pop(t, at(1, .25)), kc = pop(t, at(1, .52));
  if (kb) { ctx.save(); ctx.translate(250, 640); ctx.rotate(-.2); ctx.scale(kb, kb); txt('−50%', 0, 6, 76, WHITE, { f: 'Russo', w: 400, stroke: 8 }); ctx.restore(); }
  if (kc) { ctx.save(); ctx.translate(830, 680); ctx.rotate(.2); ctx.scale(kc, kc); txt('−20%', 0, 6, 76, WHITE, { f: 'Russo', w: 400, stroke: 8 }); ctx.restore(); } ctx.restore();
  const kq = pop(t, at(1, .74)); if (kq) { sticker(540, 1400, 900, 170, INK, { k: kq * (1 + .03 * Math.sin(t * 7)), rot: .02, sc: '#0006' }); txt('ИТОГО СКИДКА = ?', 540, 1405, fit('ИТОГО СКИДКА = ?', 840, 84, 'Russo', 400), GOLD, { f: 'Russo', w: 400, k: kq, rot: .02 }); burst(540, 1400, 480, WHITE, t, at(1, .74)); }
}
function scene2(t) {
  const a = T[2]; bg(t, '#9B5CFF', '#4A1A9E');
  const k = pop(t, a); if (k) { sticker(540, 560, 520, 380, RED, { k: k * (1 + .03 * Math.sin(t * 6)), r: 70, rot: -.05 }); txt('70%?', 540, 580, 190, WHITE, { f: 'Russo', w: 400, k, rot: -.05, stroke: 12 }); }
  const kn = pop(t, at(2, .2)); if (kn) { sticker(540, 860, 620, 120, WHITE, { k: kn, rot: .03 }); txt('НЕ ТОРОПИСЬ!', 540, 864, 70, INK, { f: 'Russo', w: 400, k: kn, rot: .03 }); }
  const kc = pop(t, at(2, .45)); if (kc) { sticker(540, 300, 940, 200, GOLD, { k: kc, rot: -.02 }); txt('НАПИШИ СВОЁ ЧИСЛО', 540, 262, fit('НАПИШИ СВОЁ ЧИСЛО', 860, 70, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kc, rot: -.02 }); txt('В КОММЕНТАРИИ ↓', 540, 344, 66, RED, { f: 'Russo', w: 400, k: kc, rot: -.02 }); }
  if (t > T.cd) { const u = seg(t, T.cd, T[3] - .1), n = CD - Math.min(CD - 1, Math.floor(u * CD)); ring(540, 1200, 140, u, n, GOLD); }
}
function shop(t, c1, c2) { bg(t, c1, c2); jacket(380, 760, .95, t); }
function scene3(t) {
  const a = T[3]; shop(t, '#17A86B', '#0B5A39');
  tag(800, 620, '100 000 ₸', pop(t, a + .2), .15);
  head(t, a, 'ПРОВЕРЯЕМ', null, WHITE, 250);
  bar(t, 0, 0);
}
function scene4(t) {
  const a = T[4]; shop(t, '#17A86B', '#0B5A39');
  const c1 = eo(seg(t, at(4, .15), at(4, .45)));
  tag(800, 620, '100 000 ₸', 1, .15, WHITE, c1); tag(800, 820, '50 000 ₸', pop(t, at(4, .5)), -.08, GOLD);
  const kb = pop(t, a); if (kb) { sticker(540, 250, 500, 150, RED, { k: kb, rot: -.03 }); txt('−50%', 540, 256, 100, WHITE, { f: 'Russo', w: 400, k: kb, rot: -.03, stroke: 8 }); }
  bar(t, c1, 0);
}
function scene5(t) {
  const a = T[5]; shop(t, '#2F6BFF', '#132F8A');
  const c2 = eo(seg(t, at(5, .45), at(5, .7)));
  tag(800, 620, '50 000 ₸', 1, -.08, GOLD, c2); tag(800, 820, '40 000 ₸', pop(t, at(5, .78)), .1, MINT);
  const kb = pop(t, a); if (kb) { sticker(540, 250, 900, 150, ORNG, { k: kb, rot: -.03 }); txt('−20% ОТ 50 000', 540, 256, fit('−20% ОТ 50 000', 840, 84, 'Russo', 400), WHITE, { f: 'Russo', w: 400, k: kb, rot: -.03, stroke: 8 }); }
  bar(t, 1, c2);
}
function scene6(t) {
  const a = T[6]; bg(t, '#FFC93C', '#E08A00'); rays(540, 800, t, 'rgba(255,255,255,.18)');
  bar(t, 1, 1, false, false);
  const k40 = pop(t, a); if (k40) { sticker(540, 1120, 640, 120, WHITE, { k: k40, rot: .02 }); txt('ЗАПЛАТИЛ 40 ИЗ 100', 540, 1124, fit('ЗАПЛАТИЛ 40 ИЗ 100', 600, 60, 'Russo', 400), INK, { f: 'Russo', w: 400, k: k40, rot: .02 }); }
  const kb = pop(t, at(6, .18), 1e9, .45); if (kb) { sticker(540, 620, 700, 420, GRN, { k: kb * (1 + .03 * Math.sin(t * 8)), r: 80, rot: -.04 }); txt('60%', 540, 600, 230, WHITE, { f: 'Russo', w: 400, k: kb, rot: -.04, stroke: 12 }); txt('СКИДКА', 540, 740, 70, INK, { f: 'Russo', w: 400, k: kb, rot: -.04 }); burst(540, 620, 520, WHITE, t, at(6, .18), 18); }
  const kn = pop(t, at(6, .4)); if (kn) { sticker(870, 300, 280, 160, RED, { k: kn, rot: .12 }); txt('70%', 870, 306, 90, WHITE, { f: 'Russo', w: 400, k: kn, rot: .12, stroke: 8 }); ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(870 - 120 * kn, 340); ctx.lineTo(870 + 120 * kn, 272); ctx.stroke(); ctx.restore(); }
  const ks = pop(t, at(6, .62)); if (ks) { sticker(540, 1560, 900, 130, INK, { k: ks, rot: -.02, sc: '#0006' }); txt('«50 + 20» ЗВУЧИТ ЩЕДРЕЕ', 540, 1564, fit('«50 + 20» ЗВУЧИТ ЩЕДРЕЕ', 840, 62, 'Russo', 400), GOLD, { f: 'Russo', w: 400, k: ks, rot: -.02 }); }
  confetti(t, at(6, .18), [GOLD, RED, MINT, SKY, WHITE], 90, 3);
}
function scene7(t) {
  const a = T[7]; bg(t, '#FF5FA2', '#B0145A'); rays(540, 900, t, 'rgba(255,255,255,.06)');
  const k = pop(t, a); sticker(540, 360, 960, 230, GOLD, { k, rot: -.03 }); txt('А КАКОЕ ЧИСЛО', 540, 312, 84, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('НАПИСАЛ ТЫ?', 540, 408, 84, RED, { f: 'Russo', w: 400, k, rot: -.03 });
  [['70', RED], ['60', GRN], ['?', PURP]].forEach(([s, c], i) => { const kk = pop(t, a + .35 + i * .18) * (1 + .05 * Math.sin(t * 6 + i * 2)); const x = 230 + i * 310; sticker(x, 760, 240, 240, c, { k: kk, r: 120 }); txt(s, x, 770, 120, WHITE, { f: 'Russo', w: 400, k: kk, stroke: 10, sc: INK }); });
  const kc = pop(t, a + 1.0); if (kc) { sticker(540, 1060, 700, 140, INK, { k: kc, rot: .03, sc: '#0006' }); txt('ПИШИ ЧИСЛО ↓', 540, 1064, 76, GOLD, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  const kd = pop(t, a + 1.6); if (kd) { sticker(540, 1250, 860, 110, WHITE, { k: kd, rot: -.02 }); txt('ОТПРАВЬ ДРУГУ ПЕРЕД РАСПРОДАЖЕЙ', 540, 1254, fit('ОТПРАВЬ ДРУГУ ПЕРЕД РАСПРОДАЖЕЙ', 800, 52, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kd, rot: -.02 }); }
  jacket(540, 1520, .45 * pop(t, a + .2), t);
}
const CAPS = [
  [T[1], 'Новогодняя распродажа:'], [at(1, .25), 'скидка 50%…'], [at(1, .5), '…и ещё 20% на кассе.'], [at(1, .74), 'Какая скидка в итоге?'],
  [T[2], 'Семьдесят? Не торопись.'], [at(2, .42), 'Напиши своё число|в комментариях ↓'], [T.cd, 'Время пошло!', T[3]],
  [T[3], 'Проверяем на куртке|за 100 000 тенге.'],
  [T[4], 'Минус 50% —|остаётся 50 000.'],
  [T[5], 'А ещё 20% считают|уже от 50 000.'], [at(5, .45), 'Это минус 10 000.'], [at(5, .75), 'Итого — 40 000.'],
  [T[6], 'Ты заплатил 40 из 100.'], [at(6, .2), 'Скидка — 60%, а не 70!'], [at(6, .58), '«50 плюс 20» просто звучит|щедрее, чем есть.'],
  [T[7], 'А какое число написал ты?'], [at(7, .4), 'Пиши в комментариях и отправь|другу перед распродажей ↓'],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [sx, sy] = shakeOf(t, [at(1, .74), at(6, .18)]); ctx.translate(sx, sy);
  if (t < T[2]) scene1(t); else if (t < T[3]) scene2(t); else if (t < T[4]) scene3(t); else if (t < T[5]) scene4(t); else if (t < T[6]) scene5(t); else if (t < T[7]) scene6(t); else scene7(t);
  captions(t, CAPS, { y: 1730 });
  for (const w of [T[2], T[3], T[6], T[7]]) wipe(t, w - .45, [INK, GOLD, RED]);
  const f = Math.max(1 - seg(t, 0, .15), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 1; i <= 7; i++) ev(0, 'voice', { id: String(i), at: T[i] });
ev(T[1], 'pop'); ev(T[1] + .2, 'pop'); ev(at(1, .25), 'stamp'); ev(at(1, .52), 'stamp'); ev(at(1, .74), 'ding');
ev(T[2] - .45, 'wipe'); ev(T[2], 'buzz'); ev(at(2, .2), 'pop'); ev(at(2, .45), 'pop'); for (let i = 0; i < CD; i++) ev(T.cd + i, 'clock'); ev(T[3] - .15, 'beep');
ev(T[3] - .45, 'wipe'); ev(T[3], 'pop'); ev(T[3] + .2, 'pop');
ev(T[4], 'stamp'); ev(at(4, .15), 'slide'); ev(at(4, .5), 'pop');
ev(T[5], 'stamp'); ev(at(5, .45), 'slide'); ev(at(5, .78), 'pop');
ev(T[6] - .45, 'wipe'); ev(T[6], 'pop'); ev(at(6, .18), 'correct'); ev(at(6, .4), 'buzz'); ev(at(6, .62), 'pop');
ev(T[7] - .45, 'wipe'); ev(T[7], 'pop'); for (let i = 0; i < 3; i++) ev(T[7] + .35 + i * .18, 'pop'); ev(T[7] + 1.0, 'stamp'); ev(T[7] + 1.6, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
