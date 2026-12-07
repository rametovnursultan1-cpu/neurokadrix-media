// Reel: «Сколько подарков в куче?» · 3-layer gift pyramid 9+4+1 = 14 · warm festive style (Christmas list / gifts trend)
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, rays, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 1: 7.26, 2: 7.35, 3: 4.86, 4: 4.56, 5: 3.23, 6: 8.38, 7: 6.47 };
const CD = 4;
const T = { 1: .2 }; T[2] = T[1] + LD[1] + .2; T[3] = T[2] + LD[2] + .2; T.cd = T[3] + LD[3] + .05; T[4] = T.cd + CD + .15; T[5] = T[4] + LD[4] + .15; T[6] = T[5] + LD[5] + .15; T[7] = T[6] + LD[6] + .25;
const DUR = T[7] + LD[7] + 1.0;
const at = (i, f) => T[i] + LD[i] * f;
const GOLD = '#FFC93C', RED = '#E8394A', GRN = '#17A86B', MINT = '#4FF0B4', WHITE = '#fff', SKY = '#8FD3FF', PINK = '#FF5FA2', PURP = '#9B5CFF', BLUE = '#2F6BFF', ORNG = '#FF8A3D';
const BOXC = [RED, GRN, BLUE, GOLD, PURP, PINK, ORNG, '#14B8C4', RED, GRN, BLUE, GOLD, PINK, PURP];
const RIBC = [GOLD, RED, GOLD, RED, GOLD, WHITE, WHITE, GOLD, WHITE, GOLD, WHITE, RED, GOLD, GOLD];
// cubes: [ci, cj, k]
const CUBES = [];
for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) CUBES.push({ ci: i, cj: j, k: 0 });
for (const i of [-.5, .5]) for (const j of [-.5, .5]) CUBES.push({ ci: i, cj: j, k: 1 });
CUBES.push({ ci: 0, cj: 0, k: 2 });
CUBES.forEach((c, n) => { c.n = n; c.col = BOXC[n]; c.rib = RIBC[n]; c.key = c.ci + c.cj + c.k * 1.01; });
const ORDER = [...CUBES].sort((a, b) => a.key - b.key);
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; r = Math.round(r * f); g = Math.round(g * f); b = Math.round(b * f); return `rgb(${Math.min(255, r)},${Math.min(255, g)},${Math.min(255, b)})`; }
function poly(pts, fill) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.stroke(); }
function line(a, b, col, w) { ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'butt'; ctx.stroke(); }
function cube(x, y, s, c, o = {}) {
  const hx = s * .866, hy = s * .5, top = [[x, y - hy - s], [x + hx, y - s], [x, y + hy - s], [x - hx, y - s]];
  const L = [[x - hx, y - s], [x, y + hy - s], [x, y + hy], [x - hx, y]], R = [[x, y + hy - s], [x + hx, y - s], [x + hx, y], [x, y + hy]];
  poly(L, shade(c.col, .78)); poly(R, shade(c.col, .58)); poly(top, c.col);
  const rw = s * .16, rc = c.rib;
  // ribbons: on sides vertical mid stripe, on top two crossing bands
  line([x - hx / 2, y - s + hy / 2], [x - hx / 2, y + hy / 2], rc, rw); line([x + hx / 2, y - s + hy / 2], [x + hx / 2, y + hy / 2], shade(rc === WHITE ? '#DDDDDD' : rc, .85), rw);
  line([x - hx / 2, y - s - hy / 2], [x + hx / 2, y - s + hy / 2], rc, rw * .9); line([x + hx / 2, y - s - hy / 2], [x - hx / 2, y - s + hy / 2], rc, rw * .9);
  if (o.bow) { ctx.save(); ctx.translate(x, y - s - 8); ctx.fillStyle = rc; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * s * .2, -s * .1, s * .22, s * .13, sd * -.5, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, -s * .05, s * .09, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (o.glow) { ctx.save(); ctx.globalAlpha = o.glow * .55; ctx.fillStyle = WHITE; ctx.beginPath(); top.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = o.glow; ctx.lineWidth = 12; ctx.strokeStyle = WHITE; ctx.beginPath(); [[x, y - hy - s], [x + hx, y - s], [x + hx, y], [x, y + hy], [x - hx, y], [x - hx, y - s]].forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.stroke(); ctx.restore(); }
}
// layer explode offsets
function layerOff(t, k) {
  const up2 = eio(seg(t, T[4] + .2, T[4] + 1.0)), up1 = eio(seg(t, T[5], T[5] + .7));
  if (k === 2) return -up2 * 230 - up1 * 230; if (k === 1) return -up1 * 230; return 0;
}
function stack(t, cx, cy, s, k0 = 1, o = {}) {
  if (!k0) return;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k0, k0); ctx.translate(-cx, -cy);
  for (const c of ORDER) {
    const x = cx + (c.ci - c.cj) * s * .866, y = cy + (c.ci + c.cj) * s * .5 - c.k * s + (o.explode ? layerOff(t, c.k) : 0) + (o.bob ? 5 * Math.sin(t * 2.5 + c.n) * (c.k + 1) * .3 : 0);
    const glow = o.hiddenGlow && c.k === 0 && c.ci === 0 && c.cj === 0 ? o.hiddenGlow : 0;
    cube(x, y, s, c, { bow: c.k === 2, glow });
  }
  ctx.restore();
}
function room(t, c1 = '#5A0F2E', c2 = '#22061A') {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  // bokeh lights
  for (let i = 0; i < 34; i++) { const tw = .45 + .55 * Math.abs(Math.sin(t * 1.6 + i * 1.7)); ctx.fillStyle = [GOLD, PINK, MINT, SKY][i % 4]; ctx.globalAlpha = .16 * tw; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 3) * H * .8, 20 + 40 * hash(i * 5), 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
  // garland at top
  ctx.strokeStyle = '#1D5B3A'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-20, 40); ctx.quadraticCurveTo(540, 190, 1100, 40); ctx.stroke();
  for (let i = 0; i < 13; i++) { const u = i / 12, x = lerp(-20, 1100, u), y = (1 - u) * (1 - u) * 40 + 2 * u * (1 - u) * 190 + u * u * 40 + 18, on = (Math.floor(t * 3) + i) % 3 !== 0;
    ctx.fillStyle = [GOLD, RED, MINT, SKY][i % 4]; ctx.globalAlpha = on ? 1 : .4; ctx.beginPath(); ctx.ellipse(x, y, 13, 19, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  // floor
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-40, 1480, W + 80, 500);
  ctx.fillStyle = 'rgba(255,201,60,.10)'; ctx.beginPath(); ctx.ellipse(540, 1470, 470, 70, 0, 0, TAU); ctx.fill();
}
function sparkles(t) { for (let i = 0; i < 26; i++) { const u = (t * .25 + hash(i * 7)) % 1, x = hash(i) * W, y = 1500 - u * 1300, a = Math.sin(u * Math.PI); ctx.fillStyle = `rgba(255,230,150,${.7 * a})`; ctx.save(); ctx.translate(x, y); ctx.rotate(t + i); ctx.fillRect(-4, -4, 8, 8); ctx.restore(); } }
function ring(x, y, r, u, n, col) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(8, 10, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * .78, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke();
  txt(String(n), 0, 8, r * 1.1, INK, { f: 'Russo', w: 400 }); ctx.restore();
}
const S0 = 165, CX = 540, CY = 1200;
function title(t, a, s1, s2, col = GOLD, y = 330) {
  const k = pop(t, a); if (!k) return; sticker(540, y, 940, 210, col, { k, rot: -.025 });
  txt(s1, 540, y - 42, fit(s1, 860, 74, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: -.025 }); txt(s2, 540, y + 46, fit(s2, 860, 80, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.025 });
}
function scene1(t) {
  const a = T[1]; room(t); sparkles(t);
  stack(t, CX, CY, S0, pop(t, a, 1e9, .55), { bob: true });
  title(t, a + .1, 'СКОЛЬКО ТУТ', 'ПОДАРКОВ?');
  [['6?', SKY, 170, 690, -.12, at(1, .30)], ['10?', PINK, 910, 690, .1, at(1, .42)]].forEach(([s, c, x, y, r, t0]) => { const k = pop(t, t0) * (1 + .04 * Math.sin(t * 7)); if (k) { sticker(x, y, 200, 130, c, { k, rot: r }); txt(s, x, y + 5, 80, INK, { f: 'Russo', w: 400, k, rot: r }); } });
  const kl = pop(t, at(1, .72)); if (kl) { sticker(540, 1600, 600, 130, RED, { k: kl, rot: .04 }); txt('ЭТО ЛОВУШКА!', 540, 1605, 70, WHITE, { f: 'Russo', w: 400, k: kl, rot: .04 }); burst(540, 1600, 330, GOLD, t, at(1, .72)); }
}
function scene2(t) {
  const a = T[2]; room(t, '#4A1240', '#1C0620'); sparkles(t);
  stack(t, CX, CY, S0, 1);
  const kt = pop(t, a); if (kt) { sticker(540, 330, 900, 150, WHITE, { k: kt, rot: .02 }); txt('ПОДАРКИ НЕ ВИСЯТ', 540, 334, fit('ПОДАРКИ НЕ ВИСЯТ', 820, 72, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kt, rot: .02 }); }
  // arrows showing support
  const ka = seg(t, at(2, .2), at(2, .35));
  if (ka > 0) { ctx.save(); ctx.globalAlpha = ka; ctx.strokeStyle = GOLD; ctx.lineWidth = 12; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -t * 60;
    const yT = CY - 2 * S0 - 10; for (const dx of [-.5, .5]) { ctx.beginPath(); ctx.moveTo(CX, yT); ctx.lineTo(CX + dx * S0 * 1.6, yT + S0 * 1.05); ctx.stroke(); }
    ctx.restore(); }
  const kh = pop(t, at(2, .5)); if (kh) { sticker(540, 600, 820, 140, GOLD, { k: kh * (1 + .03 * Math.sin(t * 7)), rot: -.03 }); txt('СЧИТАЙ НЕВИДИМЫХ!', 540, 605, fit('СЧИТАЙ НЕВИДИМЫХ!', 760, 66, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kh, rot: -.03 }); burst(540, 600, 420, WHITE, t, at(2, .5)); }
  const kq = pop(t, at(2, .62)); if (kq) { sticker(170, 1560, 150, 150, PINK, { k: kq, r: 75, rot: .1 }); txt('?', 170, 1570, 110, WHITE, { f: 'Russo', w: 400, k: kq, stroke: 8 }); sticker(910, 1560, 150, 150, SKY, { k: kq, r: 75, rot: -.1 }); txt('?', 910, 1570, 110, WHITE, { f: 'Russo', w: 400, k: kq, stroke: 8 }); }
}
function scene3(t) {
  const a = T[3]; room(t, '#2A1450', '#120A2B'); sparkles(t);
  stack(t, CX, CY + 40, S0 * .9, 1, { bob: true });
  const kk = pop(t, a); if (kk) { sticker(540, 330, 900, 200, WHITE, { k: kk, rot: .02 }); txt('ЗАПОМНИ ЧИСЛО', 540, 292, 74, INK, { f: 'Russo', w: 400, k: kk, rot: .02 }); txt('И ПИШИ В КОММЕНТЫ ↓', 540, 374, fit('И ПИШИ В КОММЕНТЫ ↓', 820, 60, 'Russo', 400), RED, { f: 'Russo', w: 400, k: kk, rot: .02 }); }
  if (t > T.cd) { const u = seg(t, T.cd, T[4] - .1), n = CD - Math.min(CD - 1, Math.floor(u * CD)); ring(540, 600, 120, u, n, GOLD); }
}
function countSticker(t, t0, y, n, col, lab) { const k = pop(t, t0); if (!k) return; sticker(965, y, 170, 140, col, { k, rot: .06 }); txt(String(n), 965, y + 6, 96, INK, { f: 'Russo', w: 400, k, rot: .06 }); if (lab) { txt(lab, 965, y + 92, 34, WHITE, { f: 'Russo', w: 400, k }); } }
function reveal(t, c1, c2) {
  room(t, c1, c2); sparkles(t);
  const s = 118, cy = 1340;
  const hg = t > T[6] ? .6 + .4 * Math.sin(t * 9) : 0;
  stack(t, CX - 50, cy, s, 1, { explode: true, hiddenGlow: hg * eo(seg(t, at(6, .12), at(6, .2))) });
  countSticker(t, T[4] + .9, cy - 2 * s - 460 - 20, 1, GOLD, 'ВЕРХ');
  countSticker(t, T[5] + .7, cy - s - 230 - 20, 4, MINT, '2 × 2');
  countSticker(t, at(6, .05), cy - 20, 9, PINK, '3 × 3');
  if (hg) { const k = pop(t, at(6, .2)); if (k) { sticker(150, cy - 280, 220, 110, WHITE, { k, rot: -.08 }); txt('ВОТ ОН!', 150, cy - 276, 48, RED, { f: 'Russo', w: 400, k, rot: -.08 });
    ctx.save(); ctx.globalAlpha = k > 1 ? 1 : k; ctx.strokeStyle = WHITE; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(190, cy - 220); ctx.quadraticCurveTo(300, cy - 150, CX - 70, cy - s - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(CX - 70, cy - s - 4); ctx.lineTo(CX - 110, cy - s - 30); ctx.moveTo(CX - 70, cy - s - 4); ctx.lineTo(CX - 112, cy - s + 14); ctx.stroke(); ctx.restore(); } }
}
function scene4(t) { reveal(t, '#0E3B2E', '#06211A'); }
function scene5(t) { reveal(t, '#0E2A4D', '#061226'); }
function scene6(t) {
  reveal(t, '#3B0E1E', '#210611');
  const kb = pop(t, at(6, .55), 1e9, .45); if (kb) { sticker(540, 300, 960, 230, GOLD, { k: kb * (1 + .03 * Math.sin(t * 8)), r: 60, rot: -.03 }); txt('1 + 4 + 9 = 14', 540, 312, fit('1 + 4 + 9 = 14', 900, 140, 'Russo', 400), RED, { f: 'Russo', w: 400, k: kb, rot: -.03, stroke: 10, sc: INK }); burst(540, 300, 520, WHITE, t, at(6, .55), 18); }
  confetti(t, at(6, .55), [GOLD, RED, MINT, SKY, WHITE], 90, 3);
}
function scene7(t) {
  const a = T[7]; room(t, '#5A0F2E', '#22061A'); rays(540, 900, t, 'rgba(255,255,255,.05)'); sparkles(t);
  stack(t, 540, 1420, 82, pop(t, a + .1), { bob: true });
  const k = pop(t, a); sticker(540, 360, 960, 230, GOLD, { k, rot: -.03 }); txt('А ТЫ СКОЛЬКО', 540, 312, 88, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('НАСЧИТАЛ СРАЗУ?', 540, 408, fit('НАСЧИТАЛ СРАЗУ?', 880, 84, 'Russo', 400), RED, { f: 'Russo', w: 400, k, rot: -.03 });
  [['6', SKY], ['10', PINK], ['14', MINT]].forEach(([s, c], i) => { const kk = pop(t, a + .35 + i * .18) * (1 + .05 * Math.sin(t * 6 + i * 2)); const x = 230 + i * 310; sticker(x, 720, 230, 230, c, { k: kk, r: 115 }); txt(s, x, 730, 120, WHITE, { f: 'Russo', w: 400, k: kk, stroke: 10, sc: INK }); });
  const kc = pop(t, a + 1.0); if (kc) { sticker(540, 1000, 700, 140, INK, { k: kc, rot: .03, sc: '#0006' }); txt('ПИШИ ЧИСЛО ↓', 540, 1004, 76, GOLD, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  const kd = pop(t, a + 1.6); if (kd) { sticker(540, 1170, 760, 110, WHITE, { k: kd, rot: -.02 }); txt('ОТПРАВЬ ДРУГУ — ПРОВЕРЬ ЕГО', 540, 1174, fit('ОТПРАВЬ ДРУГУ — ПРОВЕРЬ ЕГО', 700, 52, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kd, rot: -.02 }); }
}
const CAPS = [
  [T[1], 'Сколько подарков в этой куче?'], [at(1, .30), 'Шесть? Десять?'], [at(1, .62), 'Не торопись — тут ловушка.'],
  [T[2], 'Подарки не висят в воздухе.'], [at(2, .30), 'Каждый верхний стоит на нижних.'], [at(2, .62), 'Считай и тех, кого не видно!'],
  [T[3], 'Запомни своё число|и напиши в комментариях ↓'], [T.cd, 'Время пошло!', T[4]],
  [T[4], 'Разбираем кучу по слоям.'], [at(4, .65), 'Наверху — один.'],
  [T[5], 'Под ним — квадрат 2 × 2.|Ещё четыре.'],
  [T[6], 'А в самом низу — 3 × 3. Девять!'], [at(6, .5), '1 + 4 + 9 = 14 подарков!'],
  [T[7], 'А сколько насчитал ты|с первого раза?'], [at(7, .45), 'Пиши число в комментариях ↓'],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [sx, sy] = shakeOf(t, [at(1, .72), at(6, .55)]); ctx.translate(sx, sy);
  if (t < T[2]) scene1(t); else if (t < T[3]) scene2(t); else if (t < T[4]) scene3(t); else if (t < T[5]) scene4(t); else if (t < T[6]) scene5(t); else if (t < T[7]) scene6(t); else scene7(t);
  captions(t, CAPS, { y: 1720 });
  for (const w of [T[2], T[4], T[7]]) wipe(t, w - .45, [INK, GOLD, RED]);
  const f = Math.max(1 - seg(t, 0, .15), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 1; i <= 7; i++) ev(0, 'voice', { id: String(i), at: T[i] });
ev(T[1], 'pop'); ev(T[1] + .1, 'pop'); ev(at(1, .30), 'pop'); ev(at(1, .42), 'pop'); ev(at(1, .72), 'stamp');
ev(T[2] - .45, 'wipe'); ev(T[2], 'pop'); ev(at(2, .2), 'slide'); ev(at(2, .5), 'ding'); ev(at(2, .62), 'pop');
ev(T[3], 'pop'); for (let i = 0; i < CD; i++) ev(T.cd + i, 'clock'); ev(T[4] - .15, 'beep');
ev(T[4] - .45, 'wipe'); ev(T[4] + .2, 'slide'); ev(T[4] + .9, 'pop'); ev(T[5], 'slide'); ev(T[5] + .7, 'pop'); ev(at(6, .05), 'pop'); ev(at(6, .2), 'ding'); ev(at(6, .55), 'correct');
ev(T[7] - .45, 'wipe'); ev(T[7], 'pop'); for (let i = 0; i < 3; i++) ev(T[7] + .35 + i * .18, 'pop'); ev(T[7] + 1.0, 'stamp'); ev(T[7] + 1.6, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
