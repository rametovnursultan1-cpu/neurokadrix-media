// Reel: «Тест на память: какой предмет пропал?» · 9 festive items → shuffle → bell missing · working memory ≈ 4 (Cowan 2001)
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, rays, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 1: 5.38, 2: .68, 3: 3.64, 4: 2.61, 5: 3.24, 6: 9.64, 7: 6.33 };
const MEM = 5, CD = 4;
const T = { 1: .2 }; T[2] = T[1] + LD[1] + .15; T[3] = T[2] + MEM + .2; T[4] = T[3] + LD[3] + .1; T.cd = T[4] + LD[4] + .05; T[5] = T.cd + CD + .15; T[6] = T[5] + LD[5] + .2; T[7] = T[6] + LD[6] + .25;
const DUR = T[7] + LD[7] + 1.0;
const at = (i, f) => T[i] + LD[i] * f;
const GOLD = '#FFC93C', RED = '#E8394A', GRN = '#17A86B', MINT = '#4FF0B4', WHITE = '#fff', SKY = '#8FD3FF', PINK = '#FF5FA2', PURP = '#9B5CFF', BLUE = '#2F6BFF', ORNG = '#FF8A3D', BROWN = '#8A5A3B';
const NAMES = ['ёлка', 'снеговик', 'колокольчик', 'звезда', 'носок', 'шар', 'подарок', 'свеча', 'варежка'];
const BELL = 2;
const GX = [195, 540, 885], GY = [720, 1035, 1350], CW = 315, CH = 295;
const slot = i => [GX[i % 3], GY[Math.floor(i / 3)]];
// after shuffle: slot -> item (4 = missing "?")
const SHUF = [7, 0, 5, 8, null, 3, 4, 6, 1];
const CARDC = ['#FFE9EC', '#E6F6FF', '#FFF5D6', '#EAF9EF', '#F3EAFF', '#FFEFE2', '#E6F6FF', '#FFF5D6', '#FFE9EC'];
function P(f) { ctx.beginPath(); f(); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); }
function item(n, x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(.06 * Math.sin(t * 3 + n));
  if (n === 0) { ctx.fillStyle = GRN; for (const [w, yy] of [[120, 20], [95, -25], [65, -65]]) P(() => { ctx.moveTo(-w / 2 - 10, yy + 35); ctx.lineTo(0, yy - 40); ctx.lineTo(w / 2 + 10, yy + 35); ctx.closePath(); }); ctx.fillStyle = BROWN; P(() => ctx.rect(-14, 55, 28, 24)); ctx.fillStyle = GOLD; P(() => star5(0, -108, 18)); [[-25, 30, RED], [28, 10, SKY], [-10, -20, GOLD]].forEach(([a, b, c]) => { ctx.fillStyle = c; P(() => ctx.arc(a, b, 8, 0, TAU)); }); }
  if (n === 1) { ctx.fillStyle = WHITE; P(() => ctx.arc(0, 38, 48, 0, TAU)); P(() => ctx.arc(0, -30, 34, 0, TAU)); ctx.fillStyle = INK; [[-11, -36], [11, -36], [0, 25], [0, 45]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 5, 0, TAU); ctx.fill(); }); ctx.fillStyle = ORNG; P(() => { ctx.moveTo(0, -27); ctx.lineTo(30, -22); ctx.lineTo(0, -18); }); ctx.fillStyle = RED; P(() => ctx.roundRect(-36, -8, 72, 16, 8)); ctx.fillStyle = INK; ctx.fillRect(-26, -82, 52, 22); ctx.fillRect(-36, -62, 72, 8); }
  if (n === 2) { ctx.fillStyle = GOLD; P(() => { ctx.moveTo(-55, 40); ctx.quadraticCurveTo(-50, -60, 0, -62); ctx.quadraticCurveTo(50, -60, 55, 40); ctx.closePath(); }); P(() => ctx.roundRect(-65, 34, 130, 18, 9)); ctx.fillStyle = ORNG; P(() => ctx.arc(0, 62, 14, 0, TAU)); ctx.fillStyle = RED; P(() => { ctx.ellipse(-20, -70, 22, 12, -.4, 0, TAU); }); P(() => { ctx.ellipse(20, -70, 22, 12, .4, 0, TAU); }); }
  if (n === 3) { ctx.fillStyle = GOLD; P(() => star5(0, 0, 75)); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(-15, -15, 10, 0, TAU); ctx.fill(); }
  if (n === 4) { ctx.fillStyle = RED; P(() => { ctx.moveTo(-30, -60); ctx.lineTo(25, -60); ctx.lineTo(25, 20); ctx.quadraticCurveTo(60, 25, 55, 55); ctx.quadraticCurveTo(50, 80, -5, 70); ctx.quadraticCurveTo(-35, 65, -30, 30); ctx.closePath(); }); ctx.fillStyle = WHITE; P(() => ctx.roundRect(-40, -80, 75, 30, 12)); }
  if (n === 5) { ctx.fillStyle = BLUE; P(() => ctx.arc(0, 10, 62, 0, TAU)); ctx.fillStyle = GOLD; P(() => ctx.rect(-14, -66, 28, 18)); ctx.strokeStyle = WHITE; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-58, 0); ctx.quadraticCurveTo(0, 30, 58, 0); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(-22, -14, 12, 0, TAU); ctx.fill(); }
  if (n === 6) { ctx.fillStyle = PURP; P(() => ctx.rect(-60, -30, 120, 95)); ctx.fillStyle = '#B98BFF'; P(() => ctx.rect(-68, -50, 136, 26)); ctx.fillStyle = GOLD; P(() => ctx.rect(-10, -50, 20, 115)); P(() => ctx.ellipse(-22, -64, 22, 13, .3, 0, TAU)); P(() => ctx.ellipse(22, -64, 22, 13, -.3, 0, TAU)); }
  if (n === 7) { ctx.fillStyle = '#FFF1E0'; P(() => ctx.roundRect(-24, -30, 48, 100, 8)); const fl = 1 + .1 * Math.sin(t * 14 + n); ctx.fillStyle = ORNG; P(() => { ctx.ellipse(0, -55, 14 * fl, 26 * fl, 0, 0, TAU); }); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.ellipse(0, -50, 6, 12, 0, 0, TAU); ctx.fill(); ctx.fillStyle = GRN; P(() => ctx.ellipse(0, 72, 60, 14, 0, 0, TAU)); }
  if (n === 8) { ctx.fillStyle = MINT; P(() => { ctx.moveTo(-40, 60); ctx.lineTo(-45, -20); ctx.quadraticCurveTo(-45, -70, 5, -70); ctx.quadraticCurveTo(45, -70, 45, -20); ctx.lineTo(40, 60); ctx.closePath(); }); P(() => ctx.ellipse(-48, -5, 18, 30, -.5, 0, TAU)); ctx.fillStyle = WHITE; P(() => ctx.roundRect(-48, 45, 96, 30, 12)); ctx.fillStyle = PINK; [[-10, -25], [15, -5]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a, b, 8, 0, TAU); ctx.fill(); }); }
  ctx.restore();
}
function star5(x, y, r) { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; i ? ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); }
function card(x, y, face, k, flip, t, bg) { // flip: 1 = face up, 0 = edge, -1 = back
  if (!k) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k * Math.max(.02, Math.abs(flip)), k);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-CW / 2 + 9, -CH / 2 + 12, CW, CH, 30); ctx.fill();
  if (flip > 0) { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-CW / 2, -CH / 2, CW, CH, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); if (face === '?') txt('?', 0, 10, 170, PINK, { f: 'Russo', w: 400, stroke: 10 }); else if (face !== null) item(face, 0, 5, 1.12, t); }
  else { ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-CW / 2, -CH / 2, CW, CH, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.roundRect(-CW / 2 + 18, -CH / 2 + 18, CW - 36, CH - 36, 18); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = GOLD; ctx.beginPath(); star5(0, 0, 50); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
function bg(t, c1 = '#0F3D3A', c2 = '#06201E') {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  for (let i = 0; i < 80; i++) { const sp = 50 + 80 * hash(i * 7), x = (hash(i) * W + 30 * Math.sin(t * .7 + i)) % W, y = (hash(i * 13) * H + t * sp) % H; ctx.fillStyle = `rgba(255,255,255,${.25 + .35 * hash(i * 9)})`; ctx.beginPath(); ctx.arc(x, y, 2 + 5 * hash(i * 2), 0, TAU); ctx.fill(); }
}
function ring(x, y, r, u, n, col) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(8, 10, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * .78, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke();
  txt(String(n), 0, 7, r * 1.05, INK, { f: 'Russo', w: 400 }); ctx.restore();
}
function head(t, a, s1, s2, col = GOLD, y = 300) { const k = pop(t, a); if (!k) return; sticker(540, y, 940, s2 ? 200 : 140, col, { k, rot: -.02 }); if (s2) { txt(s1, 540, y - 40, fit(s1, 860, 72, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: -.02 }); txt(s2, 540, y + 44, fit(s2, 860, 66, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.02 }); } else txt(s1, 540, y + 4, fit(s1, 860, 72, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: -.02 }); }
function grid(t, faceOf, k0, flipOf, pos) { for (let i = 0; i < 9; i++) { const [x, y] = pos ? pos(i) : slot(i); card(x, y, faceOf(i), k0(i), flipOf(i), t, CARDC[i]); } }
function scene1(t) {
  const a = T[1]; bg(t);
  head(t, a, 'ТЕСТ НА ПАМЯТЬ', '9 ПРЕДМЕТОВ · 5 СЕКУНД');
  grid(t, i => i, i => pop(t, a + .6 + i * .12), () => 1);
  const kb = pop(t, at(1, .55)); if (kb) { sticker(540, 1580, 640, 120, PINK, { k: kb, rot: .03 }); txt('ЗАПОМНИ ВСЕ!', 540, 1584, 66, WHITE, { f: 'Russo', w: 400, k: kb, rot: .03 }); }
}
function scene2(t) {
  const a = T[2]; bg(t, '#123F5A', '#07202E');
  grid(t, i => i, () => 1, () => 1);
  const u = seg(t, a, a + MEM), n = MEM - Math.min(MEM - 1, Math.floor(u * MEM)); ring(540, 330, 115, u, n, PINK);
  txt('ЗАПОМИНАЙ!', 540, 1580, 80, GOLD, { f: 'Russo', w: 400, stroke: 12, k: 1 + .04 * Math.sin(t * 8) });
}
// scene3: flip to backs (0-.6), shuffle move (.6-1.6), flip open (1.8-2.4)
function scene3(t) {
  const a = T[3]; bg(t, '#3B1450', '#170825');
  const fl1 = 1 - 2 * eo(seg(t, a, a + .5)), fl2 = -1 + 2 * eo(seg(t, a + 2.0, a + 2.5));
  const flip = t < a + 1.9 ? fl1 : fl2;
  // card at original slot i moves to new slot j where SHUF[j] === i; bell (2) flies out
  const target = i => { const j = SHUF.indexOf(i); return j >= 0 ? j : -1; };
  const mv = eio(seg(t, a + .6, a + 1.7));
  for (let i = 0; i < 9; i++) {
    let [x, y] = slot(i); const j = target(i);
    if (j >= 0) { const [x2, y2] = slot(j); const arc = Math.sin(mv * Math.PI) * (i % 2 ? 120 : -120); x = lerp(x, x2, mv) + arc * .4; y = lerp(y, y2, mv) + arc; }
    else { x = lerp(x, 1400, mv); y = lerp(y, 200, mv); }
    card(x, y, flip > 0 ? (j >= 0 ? i : null) : null, 1, flip, t, CARDC[j >= 0 ? j : 0]);
  }
  // the "?" card appears in the centre slot
  const kq = pop(t, a + 2.0); if (kq) card(...slot(4), '?', kq, 1, t, '#FFFFFF');
  head(t, a + .1, 'ПЕРЕМЕШАЛ…', null, WHITE, 300);
  const kh = pop(t, at(3, .62)); if (kh) { sticker(540, 1590, 760, 130, GOLD, { k: kh, rot: -.03 }); txt('КАКОГО НЕТ?', 540, 1594, 76, INK, { f: 'Russo', w: 400, k: kh, rot: -.03 }); burst(540, 1590, 400, WHITE, t, at(3, .62)); }
}
function shuffled(t) { for (let j = 0; j < 9; j++) { const [x, y] = slot(j); if (SHUF[j] === null) card(x, y, '?', 1, 1, t, '#FFFFFF'); else card(x, y, SHUF[j], 1, 1, t, CARDC[j]); } }
function scene4(t) {
  const a = T[4]; bg(t, '#3B1450', '#170825'); shuffled(t);
  head(t, a, 'ПИШИ ОТВЕТ', 'В КОММЕНТАРИИ ↓', WHITE, 300);
  if (t > T.cd) { const u = seg(t, T.cd, T[5] - .1), n = CD - Math.min(CD - 1, Math.floor(u * CD)); ring(540, 1590, 105, u, n, GOLD); }
}
function scene5(t) {
  const a = T[5]; bg(t, '#5A3A0A', '#2A1A04'); rays(540, 1035, t, 'rgba(255,201,60,.12)');
  for (let j = 0; j < 9; j++) { if (j === 4) continue; const [x, y] = slot(j); ctx.globalAlpha = .45; card(x, y, SHUF[j], 1, 1, t, CARDC[j]); ctx.globalAlpha = 1; }
  const u = eo(seg(t, a, a + .55)); const kk = 1 + .25 * (1 - u) + .04 * Math.sin(t * 8);
  card(lerp(1400, 540, u), lerp(200, 1035, u), BELL, kk, 1, t, '#FFF5D6'); burst(540, 1035, 260, WHITE, t, a + .5);
  const k = pop(t, a + .4); if (k) { sticker(540, 330, 900, 170, GOLD, { k, rot: -.03 }); txt('КОЛОКОЛЬЧИК!', 540, 336, fit('КОЛОКОЛЬЧИК!', 840, 96, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.03, stroke: 8, sc: INK }); }
  confetti(t, a + .5, [GOLD, RED, MINT, SKY, WHITE], 80, 5);
}
function brain(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#FF9CC0'; ctx.beginPath();
  for (let i = 0; i <= 96; i++) { const a = i / 96 * TAU, r = 1 + .08 * Math.sin(a * 9) + .04 * Math.sin(a * 17); ctx.lineTo(Math.cos(a) * 160 * r, Math.sin(a) * 120 * r); } ctx.closePath(); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -115); ctx.bezierCurveTo(-25, -50, 25, 0, 0, 110); ctx.stroke();
  for (const [a, b, c, d] of [[-120, -30, -60, 10], [-90, 50, -30, 30], [60, -60, 120, -20], [50, 40, 110, 60]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, b - 40, c, d); ctx.stroke(); }
  ctx.restore(); }
function scene6(t) {
  const a = T[6]; bg(t, '#1B1F4D', '#0B0D26');
  brain(540, 650, 1.5 + .03 * Math.sin(t * 4));
  // 7 slots, 4 fill, 3 crossed
  const sx = i => 540 + (i - 3) * 132, Y = 1060;
  for (let i = 0; i < 7; i++) { const k = pop(t, at(6, .18) + i * .08); if (!k) continue; const filled = i < 4 && t > at(6, .3) + i * .25;
    sticker(sx(i), Y, 112, 112, filled ? MINT : 'rgba(255,255,255,.25)', { k, r: 24 }); if (filled) item([0, 3, 5, 6][i], sx(i), Y + 4, .5 * k, t);
    if (i >= 4 && t > at(6, .62)) { const kc = eo(seg(t, at(6, .62) + (i - 4) * .12, at(6, .62) + (i - 4) * .12 + .2)); ctx.save(); ctx.globalAlpha = kc; ctx.strokeStyle = RED; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx(i) - 40, Y - 40); ctx.lineTo(sx(i) + 40, Y + 40); ctx.moveTo(sx(i) + 40, Y - 40); ctx.lineTo(sx(i) - 40, Y + 40); ctx.stroke(); ctx.restore(); } }
  const k4 = pop(t, at(6, .45)); if (k4) { sticker(540, 1300, 620, 170, GOLD, { k: k4, rot: -.03 }); txt('≈ 4, А НЕ 7', 540, 1306, 100, INK, { f: 'Russo', w: 400, k: k4, rot: -.03 }); }
  const ks = pop(t, at(6, .7)); if (ks) { sticker(540, 1500, 700, 90, WHITE, { k: ks, rot: .02 }); txt('Н. Коуэн, 2001', 540, 1504, 48, INK, { f: 'Russo', w: 400, k: ks, rot: .02 }); }
  head(t, a, 'ПОЧЕМУ ТАК ТРУДНО?', null, PINK, 260);
}
function scene7(t) {
  const a = T[7]; bg(t, '#0F3D3A', '#06201E'); rays(540, 900, t, 'rgba(255,255,255,.05)');
  const k = pop(t, a); sticker(540, 330, 960, 230, GOLD, { k, rot: -.03 }); txt('КАКОЙ ПРОПАЛ?', 540, 284, 86, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('И СКОЛЬКО ЗАПОМНИЛ?', 540, 378, fit('И СКОЛЬКО ЗАПОМНИЛ?', 880, 72, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.03 });
  [3, 5, 8].forEach((n, i) => { const kk = pop(t, a + .35 + i * .18) * (1 + .05 * Math.sin(t * 6 + i * 2)); const x = 230 + i * 310; card(x, 720, n, kk * .8, 1, t, CARDC[i * 3]); });
  const kc = pop(t, a + 1.0); if (kc) { sticker(540, 1010, 820, 140, INK, { k: kc, rot: .03, sc: '#0006' }); txt('ПИШИ: ПРЕДМЕТ + ЧИСЛО ↓', 540, 1014, fit('ПИШИ: ПРЕДМЕТ + ЧИСЛО ↓', 760, 64, 'Russo', 400), GOLD, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  const kd = pop(t, a + 1.6); if (kd) { sticker(540, 1190, 760, 110, WHITE, { k: kd, rot: -.02 }); txt('ОТПРАВЬ ДРУГУ — ПРОВЕРЬ ЕГО', 540, 1194, fit('ОТПРАВЬ ДРУГУ — ПРОВЕРЬ ЕГО', 700, 52, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kd, rot: -.02 }); }
  item(2, 540, 1400, 1.1 + .05 * Math.sin(t * 6), t);
}
const CAPS = [
  [T[1], 'Тест на память.'], [at(1, .3), 'У тебя пять секунд —|запомни все девять предметов!'],
  [T[2], 'Запоминай!', T[3]],
  [T[3], 'А теперь я их перемешал.'], [at(3, .55), 'И один пропал. Какой?'],
  [T[4], 'Пиши ответ в комментариях,|пока не увидел разгадку!'],
  [T[5], 'Пропал колокольчик!'], [at(5, .55), 'Нашёл с первого раза?'],
  [T[6], 'Почему это так трудно?'], [at(6, .2), 'Мозг удерживает в памяти|всего около четырёх предметов сразу.'], [at(6, .68), 'А не семь, как думали раньше.'],
  [T[7], 'Напиши, какой предмет пропал,|и сколько ты запомнил.'], [at(7, .6), 'Отправь другу —|пусть тоже проверит память.'],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [sx, sy] = shakeOf(t, [T[5] + .5]); ctx.translate(sx, sy);
  if (t < T[2]) scene1(t); else if (t < T[3]) scene2(t); else if (t < T[4]) scene3(t); else if (t < T[5]) scene4(t); else if (t < T[6]) scene5(t); else if (t < T[7]) scene6(t); else scene7(t);
  if (!(t >= T[2] && t < T[3])) captions(t, CAPS, { y: 1740 });
  for (const w of [T[5], T[6], T[7]]) wipe(t, w - .45, [INK, GOLD, RED]);
  const f = Math.max(1 - seg(t, 0, .15), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 1; i <= 7; i++) ev(0, 'voice', { id: String(i), at: T[i] });
ev(T[1], 'pop'); for (let i = 0; i < 9; i++) ev(T[1] + .6 + i * .12, 'pop'); ev(at(1, .55), 'stamp');
for (let i = 0; i < MEM; i++) ev(T[2] + i, 'clock'); ev(T[3] - .1, 'beep');
ev(T[3], 'slide'); ev(T[3] + .6, 'slide'); ev(T[3] + 2.0, 'pop'); ev(at(3, .62), 'ding');
ev(T[4], 'pop'); for (let i = 0; i < CD; i++) ev(T.cd + i, 'clock'); ev(T[5] - .15, 'beep');
ev(T[5] - .45, 'wipe'); ev(T[5] + .4, 'correct');
ev(T[6] - .45, 'wipe'); ev(T[6], 'pop'); for (let i = 0; i < 4; i++) ev(at(6, .3) + i * .25, 'tick'); ev(at(6, .45), 'stamp'); for (let i = 0; i < 3; i++) ev(at(6, .62) + i * .12, 'buzz');
ev(T[7] - .45, 'wipe'); ev(T[7], 'pop'); for (let i = 0; i < 3; i++) ev(T[7] + .35 + i * .18, 'pop'); ev(T[7] + 1.0, 'stamp'); ev(T[7] + 1.6, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
