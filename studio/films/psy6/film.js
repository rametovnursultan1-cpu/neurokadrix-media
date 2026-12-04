// Ролик 6 — «Сколько треугольников?» · яркий конфетный поп
const W = 1080, H = 1920, DUR = 33.6;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const back = (t, s = 2.2) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const TAU = Math.PI * 2;
const YEL = '#FFD43B', CYA = '#33E1FF', LIM = '#9BFF4A', COR = '#FF5D8F', INK = '#1B0B3A';
const SIZECOL = [null, YEL, CYA, LIM, COR];

// ---------- geometry: apex, 3 cevians, one mid line ----------
const A = [540, 600], BY = 1300, BX = [150, 345, 540, 735, 930], LV = [0.5, 1];   // levels as fraction apex→base
const at = (i, f) => [lerp(A[0], BX[i], f), lerp(A[1], BY, f)];
const TRI = [];   // schedule of highlighted triangles
{
  const plan = [[17.45, .34], [18.95, .42], [20.35, .5], [21.45, .9]];
  for (let w = 1; w <= 4; w++) for (let i = 0; i + w <= 4; i++) TRI.push({ lv: 0, i, j: i + w, w, t: plan[w - 1][0] + i * plan[w - 1][1] });
  let k = 0;
  for (let w = 1; w <= 4; w++) for (let i = 0; i + w <= 4; i++) TRI.push({ lv: 1, i, j: i + w, w, t: 25.25 + (k++) * .215 });
}
TRI.forEach((T, n) => { const nx = TRI[n + 1]; T.end = T.lv === 0 ? (nx && nx.lv === 0 ? nx.t : 22.8) : (nx ? nx.t : 27.5); });

function poly(pts) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.closePath(); }
function txt(s, x, y, px, col, o = {}) {
  ctx.save(); ctx.font = `${o.w ?? 900} ${px}px ${o.f ?? 'Montserrat'}`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle';
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke; ctx.strokeStyle = o.sc ?? INK; ctx.strokeText(s, x, y); }
  if (o.shadow) { ctx.fillStyle = o.sc ?? INK; ctx.fillText(s, x + o.shadow, y + o.shadow); }
  ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
}
function pill(x, y, w, h, fill, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 12, w, h, h / 2.6); ctx.fill();
  ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2.6); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
}
// confetti field
const CONF = Array.from({ length: 46 }, (_, i) => ({ x: hash(i) * W, y: hash(i + 50) * H, s: 10 + hash(i + 9) * 22, c: [YEL, CYA, LIM, COR, '#fff'][i % 5], r: hash(i + 3) * TAU, v: 20 + hash(i + 7) * 40, k: i % 3 }));

function bg(t, pulse) {
  const g = ctx.createLinearGradient(0, 0, W * .4, H);
  g.addColorStop(0, '#6A1BFF'); g.addColorStop(.55, '#C21BC9'); g.addColorStop(1, '#FF4F7B');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // rotating sunburst
  ctx.save(); ctx.translate(540, 950); ctx.rotate(t * .06);
  for (let i = 0; i < 24; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.045)' : 'rgba(255,255,255,0)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1500, i * TAU / 24, (i + 1) * TAU / 24); ctx.fill(); }
  ctx.restore();
  // pulse ring on beats
  if (pulse > 0) { ctx.strokeStyle = `rgba(255,255,255,${.35 * (1 - pulse)})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(540, 950, 300 + pulse * 700, 0, TAU); ctx.stroke(); }
  for (const c of CONF) {
    const y = ((c.y + t * c.v) % (H + 80)) - 40, x = c.x + Math.sin(t * .8 + c.r) * 18;
    ctx.save(); ctx.translate(x, y); ctx.rotate(c.r + t * .9); ctx.fillStyle = c.c; ctx.globalAlpha = .55;
    if (c.k === 0) ctx.fillRect(-c.s / 2, -c.s / 4, c.s, c.s / 2);
    else if (c.k === 1) { ctx.beginPath(); ctx.arc(0, 0, c.s / 3, 0, TAU); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(0, -c.s / 2); ctx.lineTo(c.s / 2, c.s / 2); ctx.lineTo(-c.s / 2, c.s / 2); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
}
function figure(t, wob) {
  // the drawn-on figure: sides, cevians, mid line; chunky ink outline + white core
  const d = seg(t, .25, 1.6);
  const lines = [];
  for (let i = 0; i < 5; i++) lines.push([A, [BX[i], BY], i * .12]);
  lines.push([[BX[0], BY], [BX[4], BY], .55]);
  lines.push([at(0, .5), at(4, .5), .7]);
  // inner tint so the figure reads as a card
  ctx.save(); poly([A, [BX[0], BY], [BX[4], BY]]); ctx.fillStyle = `rgba(27,11,58,${.28 * eo(seg(d, .7, 1))})`; ctx.fill(); ctx.restore();
  for (const pass of [[INK, 22], ['#fff', 10]]) {
    ctx.strokeStyle = pass[0]; ctx.lineWidth = pass[1]; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [p, q, o] of lines) {
      const k = eo(seg(d, o * .8, o * .8 + .45)); if (k <= 0) continue;
      ctx.beginPath(); ctx.moveTo(p[0] + wob, p[1]); ctx.lineTo(lerp(p[0], q[0], k) + wob, lerp(p[1], q[1], k)); ctx.stroke();
    }
  }
}
function hilite(T, t) {
  const f = LV[T.lv], u = t - T.t, live = t < T.end;
  if (!live) return;
  const k = .9 + .1 * back(seg(u, 0, .2)), c = SIZECOL[T.w];
  const p = [A, at(T.i, f), at(T.j, f)], cx = (p[0][0] + p[1][0] + p[2][0]) / 3, cy = (p[0][1] + p[1][1] + p[2][1]) / 3;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy);
  poly(p); ctx.fillStyle = c; ctx.globalAlpha = .92; ctx.fill(); ctx.globalAlpha = 1;
  ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
  ctx.restore();
}
function sparkle(x, y, t0, t, col) {
  const u = seg(t, t0, t0 + .5); if (u <= 0 || u >= 1) return;
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = 40 + eo(u) * 150; ctx.fillStyle = [YEL, CYA, LIM, COR][i % 4]; ctx.globalAlpha = 1 - u;
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, 12 * (1 - u) + 3, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
}
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const beats = [.3, 7.0, 8, 9, 10, 11, 17.45, 18.95, 20.35, 21.45, 22.9, 27.65, 28.9];
  let pulse = 0; for (const b of beats) if (t >= b && t < b + .6) pulse = (t - b) / .6;
  // camera punch-in on reveal moments
  const punch = 1 + .04 * Math.max(0, 1 - Math.abs(t - 28.95) * 3) + .025 * Math.max(0, 1 - Math.abs(t - 22.9) * 4);
  bg(t, pulse);
  ctx.save(); ctx.translate(540, 950); ctx.scale(punch, punch); ctx.translate(-540, -950);
  const wob = 0;
  figure(t, wob);
  for (const T of TRI) if (t >= T.t) hilite(T, t);
  // mid-line drop cue
  if (t > 24.3 && t < 25.3) { const k = eo(seg(t, 24.3, 25.0)); ctx.strokeStyle = YEL; ctx.lineWidth = 12; ctx.setLineDash([30, 22]); const y = lerp(at(0, .5)[1], BY, k);
    ctx.beginPath(); ctx.moveTo(lerp(at(0, .5)[0], BX[0], k), y); ctx.lineTo(lerp(at(4, .5)[0], BX[4], k), y); ctx.stroke(); ctx.setLineDash([]); }
  // countdown
  if (t >= 7.0 && t < 12.0) {
    const n = 5 - Math.floor(t - 7.0), u = (t - 7.0) % 1, k = back(seg(u, 0, .25));
    ctx.save(); ctx.translate(540, 1500); ctx.scale(k, k);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(10, 12, 120, 0, TAU); ctx.fill();
    ctx.fillStyle = n <= 2 ? COR : YEL; ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 96, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke();
    txt(String(n), 0, 6, 130, INK, { f: 'Russo', w: 400 });
    ctx.restore();
  }
  // running count badge under the figure
  if (t >= 17.45 && t < 28.85) {
    const done = TRI.filter(T => t >= T.t + .05).length;
    const k = back(seg(t, 17.45, 17.7));
    pill(540, 1480, 380, 150, done === 10 || done === 20 ? LIM : '#fff', k);
    ctx.save(); ctx.translate(540, 1480); ctx.scale(k, k); txt(String(done), 0, 6, 110, INK, { f: 'Russo', w: 400 }); ctx.restore();
  }
  ctx.restore();
  // headline
  if (t < 16.9) {
    const k = back(seg(t, .3, .6));
    ctx.save(); ctx.translate(540, 300); ctx.scale(k, k); ctx.rotate(-.03);
    pill(0, 0, 940, 230, YEL);
    txt('СКОЛЬКО', 0, -48, 76, INK, { f: 'Russo', w: 400 }); txt('ТРЕУГОЛЬНИКОВ?', 0, 42, 76, INK, { f: 'Russo', w: 400 });
    ctx.restore();
    if (t > 2.6) { const k2 = back(seg(t, 2.6, 2.9)); ctx.save(); ctx.translate(540, 470); ctx.scale(k2, k2); ctx.rotate(.04); pill(0, 0, 560, 90, COR); txt('9 ИЗ 10 ОШИБАЮТСЯ', 0, 4, 40, '#fff', { w: 900 }); ctx.restore(); }
  } else {
    // equation plate
    const k = back(seg(t, 16.9, 17.2));
    ctx.save(); ctx.translate(540, 320); ctx.scale(k, k);
    pill(0, 0, 900, 190, '#fff');
    let s = ''; if (t >= 22.9) s = '10'; if (t >= 27.65) s = '10 + 10'; if (t >= 28.9) s = '10 + 10 =';
    if (t < 22.9) txt('СЧИТАЕМ ВМЕСТЕ', 0, 6, 62, INK, { f: 'Russo', w: 400 });
    else {
      ctx.font = '400 96px Russo'; const lw = ctx.measureText(s).width, rw = t >= 28.9 ? ctx.measureText('20').width + 30 : 0, x0 = -(lw + rw) / 2;
      txt(s, x0, 8, 96, INK, { f: 'Russo', w: 400, align: 'left' });
      if (t >= 28.9) txt('20', x0 + lw + 30, 8, 96, COR, { f: 'Russo', w: 400, align: 'left', stroke: 0 });
    }
    ctx.restore();
  }
  sparkle(540, 1480, 22.9, t); sparkle(540, 1480, 27.65, t); sparkle(540, 320, 28.9, t);
  // final answer stamp
  if (t >= 28.9) {
    const k = back(seg(t, 28.9, 29.25), 3);
    ctx.save(); ctx.translate(540, 1500); ctx.rotate(-.06); ctx.scale(k, k);
    pill(0, 0, 420, 250, LIM); txt('20', 0, 10, 190, INK, { f: 'Russo', w: 400 });
    ctx.restore();
  }
  if (t >= 30.0) {
    const k = back(seg(t, 30.0, 30.3));
    ctx.save(); ctx.translate(540, 1745); ctx.scale(k, k); ctx.rotate(.02);
    pill(0, 0, 900, 120, CYA); txt(t < 31.6 ? 'А СКОЛЬКО У ТЕБЯ?' : 'ПИШИ В КОММЕНТАРИЯХ ↓', 0, 4, 50, INK, { w: 900 });
    ctx.restore();
  }
  captions(t);
}
const CAPS = [
  [0.3, 'Сколько здесь треугольников?|9 из 10 отвечают неправильно.'], [5.7, 'Даю пять секунд.'], [12.2, 'Насчитал 4 или 8?|Ты попал в ловушку.'],
  [17.0, 'Сверху: 4 маленьких, 3 из двух,|2 из трёх и 1 большой — 10.'], [24.5, 'Опусти их до самого низа —|ещё 10!'], [28.3, 'Итого — 20.'],
];
function captions(t) {
  if (t >= 7.0 && t < 12.0) return; if (t >= 30.0) return;
  let k = -1; for (let i = 0; i < CAPS.length; i++) if (t >= CAPS[i][0]) k = i;
  if (k < 0) return;
  const lines = CAPS[k][1].split('|'), a = eo(seg(t, CAPS[k][0], CAPS[k][0] + .15));
  ctx.save(); ctx.globalAlpha = a; ctx.font = '800 44px Montserrat'; ctx.textAlign = 'center';
  const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 70, h = 34 + lines.length * 58, y0 = 1700 - h / 2;
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(540 - w / 2, y0, w, h, 26); ctx.fill();
  ctx.fillStyle = '#fff'; lines.forEach((l, i) => ctx.fillText(l, 540, y0 + 58 + i * 58));
  ctx.restore();
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
[[0.3, '61'], [5.7, '62'], [12.2, '63'], [17.0, '64'], [24.5, '65'], [28.3, '66']].forEach(([at, id]) => ev(0, 'voice', { id, at }));
ev(.3, 'pop'); ev(.6, 'scan'); ev(2.6, 'pop');
for (let i = 0; i < 5; i++) ev(7.0 + i, 'clock'); ev(12.0, 'beep');
ev(16.9, 'whoosh'); TRI.forEach(T => ev(T.t, 'pop'));
ev(22.9, 'ding'); ev(24.3, 'slide'); ev(27.65, 'ding'); ev(28.9, 'stamp'); ev(29.0, 'ding'); ev(30.0, 'pop'); ev(31.6, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render;
window.TEXTS = t => { let k = -1; for (let i = 0; i < CAPS.length; i++) if (t >= CAPS[i][0]) k = i; return k < 0 || t >= 30 || (t >= 7 && t < 12) ? [] : [{ id: 'c' + k, text: CAPS[k][1].replace('|', ' '), x0: 60, y0: 1600, x1: 1020, y1: 1800 }]; };
Promise.all([document.fonts.load('900 60px Montserrat'), document.fonts.load('400 60px Russo')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
