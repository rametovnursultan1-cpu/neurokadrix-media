// PastSpark · «Почему утонул «Титаник»? Гур проверяет» · Gur (paper puppet) · 1920x1080 · all art in code
import { DURS, ENV, LINES } from './data.js';
const W = 1920, H = 1080, TAU = Math.PI * 2, FPS = 24;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = (t, s = 2.0) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const INK = '#14182B', WHITE = '#FFFDF4', GOLD = '#FFC93C', ORNG = '#FF8A3D', RED = '#E8394A', TEAL = '#1FB5B0', NAVY = '#14214A', GRN = '#2FA66B', SKIN = '#DFAA6E', PAPER = '#F4E6C4';
const ICE = '#EAF6FF', ICE2 = '#A9D2EE', SEA = '#1D4E89', SEA2 = '#123463', WATER = 'rgba(40,140,230,.78)', HULL = '#1B1B24', BUFF = '#E8A33A', DECK = '#F5EEDC', BLUEP = '#173A6B';
const THUMB = new URLSearchParams(location.search).get('thumb');

// ---------- timeline ----------
const PLAN = [];
const V = i => PLAN.push({ k: 'vo', id: i }), P = (name, d) => PLAN.push({ k: 'pause', name, d });
for (let i = 0; i <= 11; i++) V(i); P('stamp1', 1.6);
for (let i = 12; i <= 22; i++) V(i); P('timer', 5.6);
for (let i = 23; i <= 32; i++) V(i); P('pause', 4.6);
V(33); V(34); P('vote', 3.6);
for (let i = 35; i <= 39; i++) V(i); P('timelapse', 20.5);
for (let i = 40; i <= 45; i++) V(i); P('end', 10);
let tt = .5; const VO = {}, PA = {};
for (const it of PLAN) { const d = it.k === 'vo' ? DURS[it.id] : it.d; it.t0 = tt; it.t1 = tt + d; if (it.k === 'vo') VO[it.id] = it; else PA[it.name] = it; tt += d + (it.k === 'vo' ? .4 : .25); }
const DUR = tt + .3;
const L = (i, f = 0) => VO[i].t0 + DURS[i] * f;
function lineAt(t) { let cur = PLAN[0]; for (const it of PLAN) if (t >= it.t0 - .2) cur = it; return cur; }
const CH = [[0, 'open'], [5, 'voyage'], [9, 'unsink'], [14, 'warn'], [20, 'hit'], [25, 'flood'], [30, 'boats'], [36, 'rescue'], [39, 'final']];
const CHT = {}; for (const [a, n] of CH) CHT[n] = VO[a].t0;
function sceneAt(t) {
  if (t >= PA.timelapse.t0 - .1 && t < PA.timelapse.t1 + .2) return 'timelapse';
  if (t >= PA.end.t0 - .2) return 'end';
  const it = lineAt(t); const id = it.k === 'vo' ? it.id : PLAN[PLAN.indexOf(it) - 1].id; return 'L' + id;
}

// ---------- assets ----------
const IM = {}; const load = (k, s) => new Promise(r => { const i = new Image(); i.onload = () => { IM[k] = i; r(); }; i.onerror = () => r(); i.src = s; });
let HEAD;
function prepGur() { const c = document.createElement('canvas'); c.width = 896; c.height = 1200; const g = c.getContext('2d'); g.drawImage(IM.gur, 0, 0); HEAD = document.createElement('canvas'); HEAD.width = 896; HEAD.height = 680; const h = HEAD.getContext('2d'); h.drawImage(c, 0, 0, 896, 680, 0, 0, 896, 680); h.globalCompositeOperation = 'destination-in'; const gr = h.createLinearGradient(0, 560, 0, 670); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); h.fillStyle = gr; h.fillRect(0, 0, 896, 680); }

// ---------- text / stickers ----------
function txt(s, x, y, px, col, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); if (o.k !== undefined) ctx.scale(o.k, o.k);
  ctx.font = `${o.w ?? 400} ${px}px ${o.f ?? 'Russo'}`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle';
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke; ctx.strokeStyle = o.sc ?? INK; ctx.strokeText(s, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore();
}
function fit(s, maxW, px, f = 'Russo', w = 400) { ctx.font = `${w} ${px}px ${f}`; const m = ctx.measureText(s).width; return m > maxW ? px * maxW / m : px; }
function paper(x, y, w, h, fill, o = {}) { // torn-paper card
  const k = o.k ?? 1; if (!k) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k);
  const n = 28, pts = []; for (let i = 0; i < n; i++) { const u = i / n; pts.push([lerp(-w / 2, w / 2, u), -h / 2 + (hash(i + (o.seed || 0)) - .5) * 8]); }
  for (let i = 0; i < 10; i++) pts.push([w / 2 + (hash(i * 3 + (o.seed || 0)) - .5) * 8, lerp(-h / 2, h / 2, i / 10)]);
  for (let i = 0; i < n; i++) pts.push([lerp(w / 2, -w / 2, i / n), h / 2 + (hash(i * 7 + (o.seed || 0)) - .5) * 8]);
  for (let i = 0; i < 10; i++) pts.push([-w / 2 + (hash(i * 5 + (o.seed || 0)) - .5) * 8, lerp(h / 2, -h / 2, i / 10)]);
  ctx.fillStyle = 'rgba(30,15,5,.35)'; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a + 8, b + 10) : ctx.moveTo(a + 8, b + 10)); ctx.fill();
  ctx.fillStyle = fill; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fill();
  if (o.line !== false) { ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
function pop(t, t0, t1 = 1e9, d = .32) { if (t < t0 || t > t1 + .25) return 0; return back(seg(t, t0, t0 + d)) * (1 - eo(seg(t, t1, t1 + .22))); }
function title(t, t0, t1, a, b, x = 960, y = 150, col = GOLD) { // kinetic 2-line title
  const k = pop(t, t0, t1); if (!k) return; if (y < 300 && chapterActive(t)) y += 200;
  const ww = Math.min(1500, Math.max(measure(a, 76), b ? measure(b, 54) : 0) + 110);
  paper(x, y, ww, b ? 170 : 110, col, { k, rot: -.015, seed: Math.floor(t0) });
  txt(a, x, y - (b ? 32 : 2), 76, INK, { k, rot: -.015 }); if (b) txt(b, x, y + 46, 54, RED, { k, rot: -.015 });
}
function measure(s, px) { ctx.font = `400 ${px}px Russo`; return ctx.measureText(s).width; }
function counter(t, t0, d, from, to, fmt = v => Math.round(v).toLocaleString('ru-RU')) { return fmt(lerp(from, to, eo(seg(t, t0, t0 + d)))); }
// ---------- Gur puppet ----------
// expr: 'neutral' | 'surprise' | 'sly' | 'fear' | 'joy'
function envAt(t) { const it = lineAt(t); if (it.k !== 'vo' || t < it.t0 || t > it.t1) return 0; const e = ENV[it.id], f = Math.floor((t - it.t0) * FPS); return e[f] ?? 0; }
function gur(t, x, y, s, o = {}) {
  if (!IM.gur || !s) return;
  const ex = o.expr ?? 'neutral', talk = o.talk === false ? 0 : envAt(t);
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  const br = 1 + .012 * Math.sin(t * 2.4), bob = (o.bounce ? Math.abs(Math.sin(t * 7)) * -25 : 0) + talk * -3;
  ctx.rotate(o.lean ?? 0); ctx.translate(-448, -1200 + bob);
  ctx.save(); ctx.translate(448, 1200); ctx.scale(1, br); ctx.translate(-448, -1200); ctx.drawImage(IM.gur, 0, 0); ctx.restore();
  // head
  const tilt = (o.tilt ?? 0) + .035 * Math.sin(t * 1.3 + 1) + talk * .02 * Math.sin(t * 9);
  ctx.save(); ctx.translate(450, 640 - (br - 1) * 600); ctx.rotate(tilt); ctx.translate(-450, -640);
  ctx.drawImage(HEAD, 0, 0);
  face(t, ex, talk, o);
  ctx.restore();
  if (o.prop) prop(o.prop, t);
  ctx.restore();
  if (o.mark) mark(t, x + (o.flip ? -1 : 1) * 260 * s, y - 1080 * s, o.mark, s);
}
function face(t, ex, talk, o) {
  const blink = (t % 4.1) < .12 || ex === 'joy';
  const patch = (x, y, rx, ry, col = SKIN) => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); };
  // eyes
  if (blink) { for (const [x, yy] of [[377, 430], [512, 431]]) { patch(x, yy, 46, 28); ctx.strokeStyle = '#2A1810'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); if (ex === 'joy') ctx.arc(x, yy + 10, 26, Math.PI * 1.15, Math.PI * 1.85); else { ctx.moveTo(x - 30, yy + 2); ctx.quadraticCurveTo(x, yy + 12, x + 30, yy + 2); } ctx.stroke(); } }
  if (ex === 'surprise' || ex === 'fear') { ctx.fillStyle = '#2A1810'; for (const [x, yy] of [[377, 430], [512, 431]]) { if (blink) continue; ctx.strokeStyle = '#2A1810'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, yy, 40, 28, 0, 0, TAU); ctx.stroke(); } }
  // brows
  const browP = { neutral: null, surprise: [[-22, .0], [-22, .0]], sly: [[-4, -.18], [-24, .12]], fear: [[-14, .3], [-14, -.3]], joy: [[-12, -.05], [-12, .05]] }[ex];
  if (browP) { patch(375, 388, 62, 26); patch(521, 383, 60, 24); ctx.fillStyle = '#1E2A24';
    [[375, 388, -1], [521, 383, 1]].forEach(([x, yy, sd], i) => { const [dy, rot] = browP[i]; ctx.save(); ctx.translate(x, yy + dy); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-52, 8); ctx.quadraticCurveTo(0, -22, 52, 4); ctx.quadraticCurveTo(0, -6, -52, 8); ctx.closePath(); ctx.lineWidth = 16; ctx.strokeStyle = '#1E2A24'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.fill(); ctx.restore(); }); }
  // mouth
  const mo = clamp(talk * 1.1);
  const custom = ex !== 'neutral' || mo > .08;
  if (custom) { patch(455, 548, 86, 30, '#DCA86C');
    ctx.fillStyle = '#3A1408'; ctx.strokeStyle = '#2A1205'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    if (ex === 'surprise') { ctx.beginPath(); ctx.ellipse(455, 550, 22 + mo * 6, 26 + mo * 8, 0, 0, TAU); ctx.fill(); }
    else if (ex === 'fear') { ctx.beginPath(); ctx.moveTo(395, 552); for (let i = 0; i <= 8; i++) ctx.lineTo(395 + i * 15, 552 + (i % 2 ? -8 : 8) + mo * 10 * (i % 2)); ctx.stroke(); }
    else { const wdt = ex === 'joy' ? 70 : ex === 'sly' ? 55 : 60, cx = ex === 'sly' ? 470 : 455; ctx.beginPath(); ctx.moveTo(cx - wdt, 538 - (ex === 'sly' ? -6 : 0)); ctx.quadraticCurveTo(cx, 560 + mo * 34 + (ex === 'joy' ? 18 : 0), cx + wdt, 534 - (ex === 'sly' ? 10 : 0)); ctx.quadraticCurveTo(cx, 548 + (ex === 'joy' ? 8 : 0), cx - wdt, 538 - (ex === 'sly' ? -6 : 0)); ctx.fill();
      if (mo > .3 || ex === 'joy') { ctx.fillStyle = '#F4EFE6'; ctx.beginPath(); ctx.ellipse(cx, 546, wdt * .55, 5, 0, 0, TAU); ctx.fill(); } }
  }
  if (ex === 'fear') { for (let i = 0; i < 2; i++) { const u = ((t * .8 + i * .5) % 1); ctx.fillStyle = '#8FD3FF'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.save(); ctx.translate(600 + i * 25, 330 + u * 120); ctx.beginPath(); ctx.moveTo(0, -18); ctx.quadraticCurveTo(14, 4, 0, 10); ctx.quadraticCurveTo(-14, 4, 0, -18); ctx.fill(); ctx.stroke(); ctx.restore(); } }
}
function prop(k, t) { // in image coords near right cuff (~780,1110)
  ctx.save(); ctx.translate(800, 1040); ctx.rotate(-.4 + .08 * Math.sin(t * 3)); ctx.scale(1.6, 1.6); ctx.strokeStyle = INK; ctx.lineWidth = 5;
  if (k === 'chisel') { ctx.fillStyle = '#C8743A'; ctx.beginPath(); ctx.roundRect(-12, -150, 24, 150, 6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E39A55'; ctx.beginPath(); ctx.moveTo(-12, -150); ctx.lineTo(0, -185); ctx.lineTo(12, -150); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (k === 'jug') { ctx.fillStyle = '#C0623A'; ctx.beginPath(); ctx.ellipse(0, -70, 55, 65, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-22, -160, 44, 40, 8); ctx.fill(); ctx.stroke(); }
  if (k === 'bread') { ctx.fillStyle = '#D9984A'; ctx.beginPath(); ctx.ellipse(0, -60, 70, 45, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#8A5A2B'; ctx.beginPath(); ctx.moveTo(-30, -70); ctx.lineTo(30, -70); ctx.stroke(); }
  if (k === 'rope') { ctx.strokeStyle = '#C9A15A'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(120, -80, 300, -40); ctx.stroke(); }
  if (k === 'scroll') { ctx.fillStyle = '#F2DEA8'; ctx.beginPath(); ctx.roundRect(-40, -170, 80, 170, 12); ctx.fill(); ctx.stroke(); }
  if (k === 'log') { ctx.rotate(.9); ctx.fillStyle = '#8A5A3B'; ctx.beginPath(); ctx.roundRect(-40, -260, 80, 300, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C89A6A'; ctx.beginPath(); ctx.ellipse(0, -255, 38, 16, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#6A3F25'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, -255, 20, 8, 0, 0, TAU); ctx.stroke(); }
  if (k === 'ice') { ctx.fillStyle = '#EAF6FF'; ctx.beginPath(); ctx.moveTo(-50, -60); ctx.lineTo(-10, -120); ctx.lineTo(45, -95); ctx.lineTo(55, -30); ctx.lineTo(0, -5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#A9D2EE'; ctx.beginPath(); ctx.moveTo(-10, -120); ctx.lineTo(45, -95); ctx.lineTo(55, -30); ctx.lineTo(10, -60); ctx.closePath(); ctx.fill(); }
  if (k === 'telegram') { ctx.rotate(.4); ctx.fillStyle = '#FFF1C9'; ctx.beginPath(); ctx.rect(-70, -190, 140, 180); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-50, -150 + i * 28); ctx.lineTo(50 - (i % 2) * 30, -150 + i * 28); ctx.stroke(); } }
  if (k === 'flag') { ctx.fillStyle = '#6A4A2A'; ctx.fillRect(-6, -300, 12, 300); ctx.strokeRect(-6, -300, 12, 300); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(6, -300); ctx.quadraticCurveTo(90, -280 + 15 * Math.sin(t * 6), 170, -290); ctx.lineTo(170, -200); ctx.quadraticCurveTo(90, -190 + 15 * Math.sin(t * 6 + 1), 6, -210); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
function mark(t, x, y, k, s) { ctx.save(); ctx.translate(x, y); const b = 1 + .1 * Math.sin(t * 8); ctx.scale(b, b);
  if (k === '!' || k === '?') txt(k, 0, 0, 150 * s / .5, k === '!' ? RED : GOLD, { stroke: 10 }); if (k === 'stars') for (let i = 0; i < 4; i++) { const a = t * 3 + i * TAU / 4; star(Math.cos(a) * 80, Math.sin(a) * 25, 18, GOLD); } ctx.restore(); }
function star(x, y, r, col) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }

function tear(t, t0) { // paper tear transition
  const u = (t - t0) / .7; if (u < 0 || u > 1) return; const x = lerp(-300, W + 300, eio(u));
  ctx.save(); ctx.fillStyle = '#F4E6C4'; ctx.beginPath(); ctx.moveTo(x - 2400, -50); ctx.lineTo(x, -50); for (let y = -50; y <= H + 50; y += 40) ctx.lineTo(x + (hash(y + t0) - .5) * 70 + 60 * Math.sin(y / 120), y); ctx.lineTo(x - 2400, H + 50); ctx.closePath(); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = 'rgba(120,80,40,.15)'; for (let i = 0; i < 30; i++) ctx.fillRect(x - hash(i) * 2000, hash(i * 3) * H, 60, 3); ctx.restore();
}
function timerRing(t, t0, d, x, y, r = 80) { const u = seg(t, t0, t0 + d); if (u <= 0 || u >= 1) return; const n = Math.ceil(d - u * d);
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(6, 8, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.strokeStyle = ORNG; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * .76, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke(); txt(String(n), 0, 6, r * 1.05, INK); ctx.restore(); }
function abc(t, t0, opts, ans, tAns, y = 640) { opts.forEach(([l, s], i) => { const x = 560 + i * 400, k = pop(t, t0 + i * .2); if (!k) return; const right = t > tAns && i === ans, wrong = t > tAns && i !== ans; paper(x, y, 340, 200, right ? GRN : wrong ? '#B9A88A' : WHITE, { k: k * (right ? 1 + .05 * Math.sin(t * 8) : 1), seed: i + 4, rot: (i - 1) * .03 });
  txt(l, x, y - 52, 64, right ? WHITE : RED, { k, stroke: right ? 8 : 0 }); txt(s, x, y + 36, fit(s, 290, 58), right ? WHITE : INK, { k, stroke: right ? 6 : 0 }); }); }

function stamp(t, t0, word, col, x = 960, y = 520) { const u = seg(t, t0, t0 + .25); if (t < t0) return; const k = lerp(2.4, 1, eo(u)); const px = Math.min(110, 1300 / Math.max(4, word.length) * 1.4); const w = measure(word, px) + 110; ctx.save(); ctx.translate(x, y); ctx.rotate(-.12); ctx.scale(k, k); ctx.globalAlpha = clamp(u * 3); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.roundRect(-w / 2, -px * .85, w, px * 1.7, 24); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.stroke(); txt(word, 0, 6, px, col, { stroke: 6, sc: 'rgba(0,0,0,.35)' }); ctx.restore(); }
// ---------- world ----------
const PAL = {
  night: ['#040820', '#0C1840', '#1A2C62'], predawn: ['#0A1036', '#26346E', '#6E5E9E'], dusk: ['#1E1748', '#7A3A78', '#FF9460'],
  dawn: ['#34408E', '#F29AA2', '#FFD9A0'], day: ['#3FA6E8', '#9FDCFF', '#E6F6FF'], noon: ['#56BDF0', '#B8E8FF', '#F2FAFF'],
};
const SEAC = { night: ['#0A1638', '#081230'], predawn: ['#1A2660', '#101A48'], dusk: ['#3A2E6E', '#241E52'], dawn: ['#3E5AA8', '#2A4488'], day: ['#2A7FC9', '#1B5FA6'], noon: ['#2A8AD6', '#1D69B4'] };
function sky(t, p) {
  const c = PAL[p]; const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, c[0]); g.addColorStop(.65, c[1]); g.addColorStop(1, c[2]); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
  if (p === 'night' || p === 'predawn' || p === 'dusk') {
    const n = p === 'dusk' ? 60 : 240;
    ctx.save(); ctx.globalAlpha = p === 'night' ? .22 : .1; ctx.fillStyle = '#9FB6FF'; ctx.beginPath(); ctx.ellipse(1100, 260, 1100, 120, -.35, 0, TAU); ctx.fill(); ctx.restore();
    for (let i = 0; i < n; i++) { const x = hash(i) * W, y = hash(i * 3) * 680, tw = .5 + .5 * Math.sin(t * 2.5 + i * 1.7); ctx.fillStyle = `rgba(255,252,235,${(.3 + .7 * tw * hash(i * 9)) * (p === 'dusk' ? .6 : 1)})`; const r = .8 + 2.2 * hash(i * 5) ** 2; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); if (r > 2.4) star4(x, y, 9 * tw, 'rgba(255,255,240,.7)'); }
  } else if (p !== 'dawn') { ctx.save(); ctx.translate(1550, 160); ctx.rotate(t * .08); ctx.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1500, i * TAU / 16, (i + .45) * TAU / 16); ctx.fill(); } ctx.restore(); ctx.fillStyle = '#FFF6C0'; ctx.beginPath(); ctx.arc(1550, 160, 80, 0, TAU); ctx.fill(); }
  else { ctx.fillStyle = '#FFE7A8'; ctx.beginPath(); ctx.arc(1450, 700, 120, 0, TAU); ctx.fill(); }
  // drifting paper clouds
  if (p !== 'night') for (let i = 0; i < 4; i++) { const x = ((hash(i * 7) * W + t * (12 + 8 * i)) % (W + 500)) - 250, y = 120 + i * 90; ctx.fillStyle = p === 'dusk' ? 'rgba(255,170,150,.35)' : p === 'predawn' ? 'rgba(160,150,210,.3)' : 'rgba(255,255,255,.65)'; ctx.beginPath(); ctx.ellipse(x, y, 160, 34, 0, 0, TAU); ctx.ellipse(x + 90, y - 20, 90, 30, 0, 0, TAU); ctx.fill(); }
}
function star4(x, y, r, col) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(0, 0, r, 0); ctx.quadraticCurveTo(0, 0, 0, r); ctx.quadraticCurveTo(0, 0, -r, 0); ctx.quadraticCurveTo(0, 0, 0, -r); ctx.fill(); ctx.restore(); }
function sea(t, y0, p, o = {}) {
  const c = SEAC[p]; const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, c[0]); g.addColorStop(1, c[1]); ctx.fillStyle = g; ctx.fillRect(-200, y0, W + 400, H - y0 + 200);
  const amp = o.calm ? 2 : 6;
  for (let r = 0; r < 7; r++) { const y = y0 + 18 + r * r * 9, sp = 20 + r * 14; ctx.strokeStyle = `rgba(255,255,255,${.1 + r * .03})`; ctx.lineWidth = 2 + r * .5; ctx.beginPath(); for (let x = -50; x <= W + 50; x += 30) ctx.lineTo(x, y + amp * Math.sin(x / (60 + r * 20) + t * (1 + r * .2))); ctx.stroke();
    if (o.mirror) for (let i = 0; i < 14; i++) { const x = ((hash(i * 11 + r) * W + t * sp) % (W + 100)) - 50; ctx.fillStyle = `rgba(255,250,220,${.25 + .5 * hash(i + r * 5) * (.5 + .5 * Math.sin(t * 3 + i))})`; ctx.fillRect(x, y + 4, 10 + 14 * hash(i * 3), 2); } }
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-50, y0); ctx.lineTo(W + 50, y0); ctx.stroke();
}
function seaFront(t, y0, p, a = .55) { // translucent front water so hulls sit IN the sea
  const c = SEAC[p]; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = c[0]; ctx.beginPath(); ctx.moveTo(-100, H + 50); for (let x = -100; x <= W + 100; x += 30) ctx.lineTo(x, y0 + 4 * Math.sin(x / 50 + t * 2)); ctx.lineTo(W + 100, H + 50); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = -100; x <= W + 100; x += 30) ctx.lineTo(x, y0 + 4 * Math.sin(x / 50 + t * 2)); ctx.stroke();
}
function particles(t, kind = 'snow', n = 60) { for (let i = 0; i < n; i++) { const sp = 30 + 60 * hash(i * 3), x = ((hash(i) * W * 1.2 - t * sp * (kind === 'spray' ? 4 : 1)) % (W + 200) + W + 200) % (W + 200) - 100, y = (hash(i * 7) * H + t * sp * (kind === 'snow' ? 1 : .2)) % H; ctx.fillStyle = kind === 'snow' ? `rgba(235,245,255,${.3 + .5 * hash(i * 5)})` : kind === 'ember' ? `rgba(255,200,120,${.3 + .5 * hash(i * 5)})` : `rgba(200,230,255,${.25 + .4 * hash(i * 5)})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + 3 * hash(i * 11), 0, TAU); ctx.fill(); } }
// ---- the ship, side view (bow to +x). local length 1000, waterline y=0
function shipBody(t, o) {
  ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  // masts + rigging behind
  ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-420, -150); ctx.lineTo(-440, -430); ctx.moveTo(390, -150); ctx.lineTo(370, -440); ctx.stroke();
  ctx.strokeStyle = 'rgba(30,30,40,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(500, -110); ctx.lineTo(370, -440); ctx.lineTo(-440, -430); ctx.lineTo(-500, -100); ctx.stroke();
  // crow's nest
  ctx.fillStyle = '#3A2A1A'; ctx.fillRect(366, -330, 34, 22);
  // funnels (raked back)
  for (const fx of [-250, -110, 30, 170]) { ctx.save(); ctx.translate(fx, -180); ctx.rotate(-.08); ctx.fillStyle = BUFF; ctx.beginPath(); ctx.rect(-26, -150, 52, 150); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = '#111'; ctx.fillRect(-26, -150, 52, 26); ctx.restore();
    if (o.smoke && fx !== 170) for (let i = 0; i < 6; i++) { const u = ((t * .35 + i / 6) % 1); ctx.fillStyle = `rgba(${o.lights ? '90,90,110' : '70,60,60'},${.45 * (1 - u)})`; ctx.beginPath(); ctx.arc(fx - 20 - u * 260, -340 - u * 90, 18 + u * 50, 0, TAU); ctx.fill(); } }
  // superstructure
  ctx.fillStyle = DECK; ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.rect(-370, -150, 680, 58); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(-310, -182, 560, 32); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(250, -196, 70, 46); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.lights ? '#FFE08A' : '#5A6A80'; for (let x = -355; x < 300; x += 22) { ctx.fillRect(x, -134, 12, 10); ctx.fillRect(x + 6, -114, 12, 9); } for (let x = -300; x < 240; x += 26) ctx.fillRect(x, -173, 14, 10);
  // hull
  ctx.beginPath(); ctx.moveTo(-480, -92); ctx.lineTo(495, -112); ctx.lineTo(470, 44); ctx.lineTo(-440, 44); ctx.quadraticCurveTo(-505, 20, -508, -40); ctx.closePath();
  ctx.fillStyle = HULL; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = '#B3262E'; ctx.fillRect(-520, 4, 1040, 60); ctx.fillStyle = '#F1E7CF'; ctx.fillRect(-520, -96, 1040, 10); ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-480, -70); ctx.lineTo(490, -86); ctx.stroke();
  for (let r = 0; r < 2; r++) for (let x = -450; x < 460; x += 20) { const y = -56 + r * 24 - (x + 480) * .018; if (o.lights) { ctx.fillStyle = 'rgba(255,220,120,.35)'; ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.fill(); } ctx.fillStyle = o.lights ? '#FFE9A0' : '#8090A8'; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, TAU); ctx.fill(); }
  if (o.anchorMark) anchor(400, -40, .18, t, 1);
}
function ship(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.flip ? -s : s, s);
  if (o.split) { // two halves: stern part rotates up, bow part goes down
    const sp = o.split; ctx.save(); ctx.beginPath(); ctx.rect(-600, -600, 540, 800); ctx.clip(); ctx.translate(-60, 0); ctx.rotate(-sp * .5); ctx.translate(60, 0); shipBody(t, o); ctx.restore();
    ctx.save(); ctx.translate(0, sp * 260); ctx.beginPath(); ctx.rect(-60, -600, 700, 800); ctx.clip(); ctx.translate(-60, 0); ctx.rotate(sp * .35); ctx.translate(60, 0); shipBody(t, o); ctx.restore();
  } else if (o.half) { ctx.save(); ctx.beginPath(); if (o.half === 'bow') ctx.rect(-40 + 30 * Math.sin(1), -600, 700, 800); else ctx.rect(-700, -600, 640, 800); ctx.clip(); shipBody(t, o); ctx.restore(); ctx.strokeStyle = '#555'; ctx.lineWidth = 6; ctx.beginPath(); const xb = o.half === 'bow' ? -15 : -60; for (let i = 0; i < 12; i++) ctx.lineTo(xb + (i % 2 ? 18 : -10), -300 + i * 30); ctx.stroke(); } else shipBody(t, o);
  ctx.restore();
}
function iceberg(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = o.a ?? 1;
  if (o.under) { ctx.fillStyle = 'rgba(160,210,240,.22)'; ctx.beginPath(); ctx.moveTo(-300, 0); ctx.quadraticCurveTo(-420, 260, -120, 480); ctx.quadraticCurveTo(200, 560, 380, 300); ctx.quadraticCurveTo(420, 100, 320, 0); ctx.closePath(); ctx.fill(); }
  const P = [[-280, 0], [-240, -80], [-170, -110], [-130, -220], [-60, -290], [0, -250], [60, -340], [120, -230], [200, -170], [250, -80], [300, 0]];
  const dark = o.dark ?? 0; const c1 = mix(ICE, '#40608F', dark), c2 = mix(ICE2, '#24365E', dark);
  if (o.glow) { ctx.save(); ctx.shadowColor = 'rgba(170,220,255,.9)'; ctx.shadowBlur = 60 * o.glow; ctx.fillStyle = c1; ctx.beginPath(); P.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = c1; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath(); P.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(60, -340); ctx.lineTo(120, -230); ctx.lineTo(200, -170); ctx.lineTo(250, -80); ctx.lineTo(300, 0); ctx.lineTo(40, 0); ctx.lineTo(20, -150); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60, -290); ctx.lineTo(-90, -120); ctx.lineTo(-170, -110); ctx.closePath(); ctx.fill();
  if (!dark || dark < .7) for (let i = 0; i < 5; i++) { const a = .5 + .5 * Math.sin(t * 3 + i * 2); star4(-150 + i * 80, -260 + hash(i) * 160, 8 + 12 * a, 'rgba(255,255,255,.9)'); }
  ctx.restore();
}
function mix(a, b, f) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], f))).join(',')})`; }
function anchor(x, y, s, t, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(.08 * Math.sin(t * 2));
  if (glow) { ctx.fillStyle = `rgba(255,201,60,${.3 * glow})`; ctx.beginPath(); ctx.arc(0, 0, 170, 0, TAU); ctx.fill(); }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); ctx.arc(0, -120, 26, 0, TAU); ctx.moveTo(0, -94); ctx.lineTo(0, 110); ctx.moveTo(-70, -55); ctx.lineTo(70, -55); ctx.moveTo(-120, 30); ctx.quadraticCurveTo(-100, 120, 0, 120); ctx.quadraticCurveTo(100, 120, 120, 30); };
  ctx.strokeStyle = INK; ctx.lineWidth = 34; path(); ctx.stroke(); ctx.strokeStyle = GOLD; ctx.lineWidth = 20; path(); ctx.stroke();
  for (const sd of [-1, 1]) { ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(sd * 120, 0); ctx.lineTo(sd * 150, 45); ctx.lineTo(sd * 100, 40); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
// cross-section: 16 compartments, comp 0 = bow (right). lv[k] 0..1 water; o.rot used for world-level water
function compEdges(w) { const e = []; for (let k = 0; k <= 16; k++) e.push(w / 2 - 40 - k * (w - 80) / 16); return e; }
function hullPath(w, h) { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2 + 20, -h / 2 - 16); ctx.lineTo(w / 2 - 50, h / 2); ctx.lineTo(-w / 2 + 50, h / 2); ctx.quadraticCurveTo(-w / 2 - 10, h / 2 - 10, -w / 2, -h / 2); ctx.closePath(); }
function crossSection(cx, cy, w, h, t, lv, o = {}) {
  const e = compEdges(w), hb = o.hb ?? .62, rot = o.rot ?? 0;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  if (o.clip) { ctx.beginPath(); ctx.rect(o.clip[0], -h * 2, o.clip[1] - o.clip[0], h * 4); ctx.clip(); }
  // funnels + superstructure on top
  ctx.fillStyle = DECK; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.rect(-w * .34, -h / 2 - 50, w * .62, 50); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { const fx = -w * .26 + i * w * .14; ctx.fillStyle = BUFF; ctx.beginPath(); ctx.rect(fx - 18, -h / 2 - 150, 36, 100); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#111'; ctx.fillRect(fx - 18, -h / 2 - 150, 36, 18); }
  hullPath(w, h); ctx.fillStyle = '#E9EEF2'; ctx.fill();
  ctx.save(); hullPath(w, h); ctx.clip();
  // decks
  ctx.strokeStyle = 'rgba(40,60,90,.25)'; ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + i * h / 6); ctx.lineTo(w / 2, -h / 2 + i * h / 6); ctx.stroke(); }
  // boilers / engines doodles
  for (let k = 5; k < 11; k++) { const x0 = e[k + 1], x1 = e[k]; ctx.fillStyle = k < 9 ? '#C9B79A' : '#9AA6B4'; ctx.beginPath(); ctx.roundRect(x0 + 10, h / 2 - h * .34, x1 - x0 - 20, h * .3, 10); ctx.fill(); }
  // water per compartment
  for (let k = 0; k < 16; k++) { const v = clamp(lv[k] || 0); if (v <= 0) continue; const x0 = e[k + 1], x1 = e[k];
    ctx.save(); ctx.beginPath(); ctx.rect(x0, -h / 2 - 40, x1 - x0, h + 60); ctx.clip(); ctx.translate((x0 + x1) / 2, h / 2); ctx.rotate(-rot);
    const yl = -v * h * 1.05; ctx.fillStyle = 'rgba(30,120,220,.85)'; ctx.beginPath(); ctx.moveTo(-400, 600); for (let x = -400; x <= 400; x += 20) ctx.lineTo(x, yl + 4 * Math.sin(x / 18 + t * 6 + k)); ctx.lineTo(400, 600); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(200,240,255,.9)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = -400; x <= 400; x += 20) ctx.lineTo(x, yl + 4 * Math.sin(x / 18 + t * 6 + k)); ctx.stroke();
    for (let i = 0; i < 6; i++) { const bx = (hash(i + k * 7) - .5) * (x1 - x0), by = yl + 20 + ((t * 60 + i * 40) % Math.max(20, v * h)); if (by < 0) { ctx.fillStyle = 'rgba(220,245,255,.6)'; ctx.beginPath(); ctx.arc(bx, by, 4, 0, TAU); ctx.fill(); } }
    ctx.restore(); }
  ctx.restore();
  // bulkheads (stop short of the top)
  for (let k = 1; k < 16; k++) { const x = e[k], rv = o.reveal === undefined ? 1 : clamp(o.reveal * 16 - (k - 1)); if (rv <= 0) continue; const top = h / 2 - h * hb * rv;
    ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, h / 2); ctx.lineTo(x, top); ctx.stroke(); ctx.strokeStyle = '#7A8899'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, h / 2); ctx.lineTo(x, top); ctx.stroke();
    if (o.doors !== undefined) { const dh = 40 * clamp(o.doors); ctx.fillStyle = RED; ctx.fillRect(x - 7, h / 2 - 44, 14, dh); }
    if (o.gap && rv >= 1) { const a = .6 + .4 * Math.sin(t * 6); ctx.save(); ctx.strokeStyle = `rgba(232,57,74,${a})`; ctx.lineWidth = 5; ctx.setLineDash([10, 8]); ctx.strokeRect(x - 22, -h / 2 + 4, 44, top + h / 2 - 8); ctx.restore(); }
    // spill over the top
    const v = lv[k] || 0; if (v > hb && (lv[k - 1] ?? 0) < .97 && o.spill !== false) { ctx.save(); ctx.translate(x, top); ctx.rotate(-rot); ctx.strokeStyle = 'rgba(120,200,255,.9)'; ctx.lineWidth = 7; ctx.beginPath(); for (let i = 0; i < 6; i++) { ctx.moveTo(-2 + i * 3, 0); ctx.quadraticCurveTo(14 + i * 3, 8 + 4 * Math.sin(t * 9 + i), 18 + i * 2, 50 + 10 * hash(i + Math.floor(t * 8))); } ctx.stroke(); ctx.restore(); } }
  // slits on the bow
  if (o.slits) for (let i = 0; i < 6; i++) { const xa = e[0] - 30 - i * (e[0] - e[5]) / 6, xb = xa - (e[0] - e[5]) / 9; const r = clamp(o.slits * 6 - i); if (r <= 0) continue; ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(xa, h / 2 - 40 - i * 3); ctx.lineTo(lerp(xa, xb, r), h / 2 - 44 - i * 3); ctx.stroke(); if (o.jets) { ctx.strokeStyle = 'rgba(160,220,255,.9)'; ctx.lineWidth = 3; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(xa - 10 - j * 12, h / 2 - 42); ctx.quadraticCurveTo(xa - 20 - j * 12, h / 2 - 90 - 20 * Math.sin(t * 10 + j), xa - 40 - j * 12, h / 2 - 60); ctx.stroke(); } } }
  if (o.hi) for (const k of o.hi) { ctx.save(); ctx.globalAlpha = .55 + .35 * Math.sin(t * 5); ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.strokeRect(e[k + 1] + 6, -h / 2 + 8, e[k] - e[k + 1] - 12, h - 16); ctx.restore(); }
  if (o.nums) for (let k = 0; k < 16; k++) { const a = clamp(o.nums * 16 - k); if (a <= 0) continue; ctx.globalAlpha = a; txt(String(k + 1), (e[k] + e[k + 1]) / 2, -h / 2 + 34, 30, INK, { w: 900, f: 'Montserrat' }); ctx.globalAlpha = 1; }
  if (o.anchorIn !== undefined) { const k = o.anchorIn; anchor((e[k] + e[k + 1]) / 2, h / 2 - 50, .18, t, 1); }
  hullPath(w, h); ctx.lineWidth = 12; ctx.strokeStyle = HULL; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#B3262E'; ctx.beginPath(); ctx.moveTo(-w / 2 + 40, h / 2 - 6); ctx.lineTo(w / 2 - 54, h / 2 - 6); ctx.stroke();
  ctx.restore();
}
function blueprint(t) { ctx.fillStyle = BLUEP; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = 'rgba(255,255,255,.09)'; ctx.lineWidth = 2; for (let x = (t * 10) % 60; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } particles(t, 'snow', 30); }
// ---- map of the North Atlantic
const PX = (lon, lat) => [80 + (lon + 76) * 22, 80 + (57 - lat) * 46];
const LAND = [
  [[-10, 51.6], [-9.6, 53.4], [-10.1, 54.2], [-8.2, 55.2], [-6, 55.2], [-6, 53.6], [-6.3, 52.2], [-8.5, 51.6]],
  [[-5.7, 50.0], [-3.5, 50.3], [-1, 50.7], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.5, 54.5], [-1.7, 55.6], [-2.2, 56.9], [-1.8, 57.6], [-3.5, 58.6], [-5, 58.6], [-6.2, 57.5], [-5.6, 56.3], [-5, 55.2], [-3.2, 54.8], [-3, 53.4], [-4.6, 53.3], [-4.2, 52.3], [-5.2, 51.8], [-3.2, 51.4], [-4.3, 51.2]],
  [[-4.8, 48.4], [-3, 48.8], [-1.6, 48.7], [-1.9, 49.7], [-1.2, 49.4], [0.2, 49.5], [1.6, 50.9], [2.5, 51.1], [6, 51.5], [6, 45], [-1.5, 45], [-2.5, 47], [-4.5, 47.8]],
  [[-82, 58], [-61.5, 56.5], [-57, 52.2], [-60.5, 50], [-66.5, 50], [-64.5, 48.8], [-65, 47.5], [-61, 46], [-60, 45.6], [-62, 45], [-66, 44], [-66.5, 45], [-67, 44.6], [-70, 43.6], [-70.6, 42.6], [-70, 41.7], [-71.5, 41.4], [-74, 40.6], [-74, 39.5], [-75, 38.5], [-76, 36], [-82, 36]],
  [[-59.4, 47.6], [-56, 47.6], [-55.5, 46.8], [-53.5, 46.6], [-52.6, 47.6], [-53.1, 48.6], [-54, 49.5], [-55.5, 49.8], [-55.6, 51.6], [-56.8, 51.4], [-58.6, 49], [-59.3, 48.4]],
];
const PORTS = { soton: [-1.4, 50.9, 'САУТГЕМПТОН'], cher: [-1.62, 49.64, 'ШЕРБУР'], queen: [-8.3, 51.85, 'КВИНСТАУН'], ny: [-74, 40.7, 'НЬЮ-ЙОРК'], sink: [-49.95, 41.73, ''] };
const ROUTE = [[-1.4, 50.9], [-1.62, 49.64], [-8.3, 51.85], [-11, 51.2], [-30, 46.5], [-47, 42], [-49.95, 41.73]];
function mapNA(t, u, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#123E78'); g.addColorStop(1, '#0B2A57'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 2; for (let lo = -75; lo <= 5; lo += 10) { const [x] = PX(lo, 0); ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x, H + 200); ctx.stroke(); } for (let la = 35; la <= 60; la += 5) { const [, y] = PX(0, la); ctx.beginPath(); ctx.moveTo(-200, y); ctx.lineTo(W + 200, y); ctx.stroke(); }
  for (let i = 0; i < 26; i++) { const x = (hash(i) * W + t * 20) % W, y = hash(i * 3) * H; ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 20, y - 6, x + 40, y); ctx.stroke(); }
  LAND.forEach((poly, i) => { ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); poly.forEach(([lo, la], j) => { const [x, y] = PX(lo, la); j ? ctx.lineTo(x + 8, y + 10) : ctx.moveTo(x + 8, y + 10); }); ctx.fill(); ctx.fillStyle = ['#E8D9A8', '#F0DDAA', '#E3CF98', '#D9C48E', '#E8D9A8'][i]; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); poly.forEach(([lo, la], j) => { const [x, y] = PX(lo, la); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.fill(); ctx.stroke(); });
  if (o.ice) { const [ix, iy] = PX(-50, 42.2); for (let i = 0; i < 40; i++) { const a = hash(i) * TAU, r = 30 + 90 * hash(i * 3); ctx.fillStyle = `rgba(235,248,255,${.7 * o.ice})`; ctx.beginPath(); ctx.moveTo(ix + Math.cos(a) * r * 1.4, iy + Math.sin(a) * r * .8 - 6); ctx.lineTo(ix + Math.cos(a) * r * 1.4 + 7, iy + Math.sin(a) * r * .8 + 5); ctx.lineTo(ix + Math.cos(a) * r * 1.4 - 7, iy + Math.sin(a) * r * .8 + 5); ctx.fill(); } }
  // route
  const pts = ROUTE.map(([a, b]) => PX(a, b)); let tot = 0; const segL = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segL.push(d); tot += d; }
  let rem = tot * clamp(u); ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = GOLD; ctx.shadowBlur = 25; ctx.strokeStyle = GOLD; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(...pts[0]); let head = pts[0];
  for (let i = 1; i < pts.length && rem > 0; i++) { const f = Math.min(1, rem / segL[i - 1]); head = [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; ctx.lineTo(...head); rem -= segL[i - 1]; } ctx.stroke(); ctx.restore();
  if (u > 0 && u < 1) { ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(head[0], head[1], 12 + 3 * Math.sin(t * 8), 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); }
  if (o.planned) { const [sx, sy] = PX(-49.95, 41.73), [nx, ny] = PX(-74, 40.7); ctx.save(); ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(nx, ny); ctx.stroke(); ctx.restore(); }
  for (const k of o.ports ?? ['soton', 'cher', 'queen', 'ny']) { const [lo, la, name] = PORTS[k]; const [x, y] = PX(lo, la); ctx.fillStyle = RED; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); ctx.fill(); ctx.stroke(); const lx = k === 'cher' ? x - 20 : k === 'ny' ? x + 20 : x - 20, ly = k === 'cher' ? y + 44 : k === 'soton' ? y - 44 : k === 'queen' ? y - 95 : y + 50; txt(name, lx, ly, 32, WHITE, { stroke: 7, align: k === 'ny' ? 'left' : 'right' }); }
}
function lifeboat(x, y, s, t, n = 6, o = {}) {
  ctx.save(); ctx.translate(x, y + 3 * Math.sin(t * 2 + x)); ctx.rotate(.03 * Math.sin(t * 1.6 + x)); ctx.scale(s, s);
  for (let i = 0; i < n; i++) { const px = -80 + i * (160 / Math.max(1, 9)); ctx.fillStyle = ['#C98A5A', '#E0B080', '#8A5A3B'][i % 3]; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, -34, 11, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = ['#2F3A6A', '#6A2F3A', '#3A5A3A'][i % 3]; ctx.fillRect(px - 9, -24, 18, 18); }
  ctx.fillStyle = o.col ?? WHITE; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-120, -14); ctx.lineTo(120, -14); ctx.quadraticCurveTo(110, 30, 70, 32); ctx.lineTo(-70, 32); ctx.quadraticCurveTo(-110, 30, -120, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#8A5A3B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(110, 0); ctx.stroke();
  if (o.num) txt(String(o.num), 0, 14, 26, RED, { w: 900, f: 'Montserrat' });
  if (o.anchorMark) anchor(60, -70, .32, t, 1);
  ctx.restore();
}
function person(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); const ph = t * 6 + (o.ph || 0);
  ctx.lineCap = 'round'; const legA = Math.sin(ph) * .35 * (o.walk ? 1 : 0);
  ctx.strokeStyle = '#22243A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(Math.sin(legA) * 40 - 10, 0); ctx.moveTo(0, -60); ctx.lineTo(-Math.sin(legA) * 40 + 12, 0); ctx.stroke();
  ctx.fillStyle = o.col ?? '#2F3A6A'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-24, -130, 48, 80, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.skin ?? '#E8B48A'; ctx.beginPath(); ctx.arc(0, -150, 21, 0, TAU); ctx.fill(); ctx.stroke();
  if (o.hat === 'cap') { ctx.fillStyle = '#1A1A2A'; ctx.fillRect(-22, -176, 44, 14); ctx.fillRect(4, -166, 26, 6); } else if (o.hat === 'top') { ctx.fillStyle = '#111'; ctx.fillRect(-18, -200, 36, 34); ctx.fillRect(-28, -170, 56, 6); } else if (o.hat !== 'none') { ctx.fillStyle = '#5A3A22'; ctx.beginPath(); ctx.arc(0, -158, 21, Math.PI, TAU); ctx.fill(); }
  const ang = o.wave ? -1.2 + .5 * Math.sin(t * 8 + (o.ph || 0)) : o.point ? -.4 : .6 + .1 * Math.sin(ph);
  ctx.strokeStyle = o.col ?? '#2F3A6A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(14, -118); ctx.lineTo(14 + Math.cos(ang) * 50, -118 + Math.sin(ang) * 50); ctx.stroke();
  if (o.roll) { ctx.fillStyle = '#CFE3F5'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.save(); ctx.translate(14 + Math.cos(ang) * 50, -118 + Math.sin(ang) * 50); ctx.rotate(-.3); ctx.fillRect(-8, -40, 16, 60); ctx.strokeRect(-8, -40, 16, 60); ctx.restore(); }
  ctx.restore();
}
function paperCard(x, y, w, h, k, col, a, b, o = {}) { if (!k) return; paper(x, y, w, h, col, { k, rot: o.rot ?? 0, seed: o.seed ?? x }); if (a) txt(a, x, y - (b ? h * .18 : 0), fit(a, w - 60, o.pa ?? 56), o.ca ?? INK, { k, rot: o.rot ?? 0 }); if (b) txt(b, x, y + h * .2, fit(b, w - 60, o.pb ?? 44), o.cb ?? RED, { k, rot: o.rot ?? 0 }); }
function telegram(x, y, k, head, body, o = {}) {
  if (!k) return; const w = o.w ?? 640, h = o.h ?? 300; paper(x, y, w, h, '#FFF1C9', { k, rot: o.rot ?? -.02, seed: o.seed ?? 5 });
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.02); ctx.scale(k, k);
  ctx.fillStyle = '#C0392B'; ctx.fillRect(-w / 2 + 10, -h / 2 + 10, w - 20, 50); txt('МАРКОНИГРАММА', 0, -h / 2 + 36, 30, WHITE, { w: 900, f: 'Montserrat' });
  txt(head, 0, -h / 2 + 105, fit(head, w - 60, 52), INK); txt(body, 0, -h / 2 + 175, fit(body, w - 60, 40), '#5A3A10', { f: 'Montserrat', w: 800 });
  ctx.strokeStyle = 'rgba(120,90,40,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-w / 2 + 40, h / 2 - 70 + i * 20); ctx.lineTo(w / 2 - 40 - i * 60, h / 2 - 70 + i * 20); ctx.stroke(); }
  ctx.restore();
}
function clockFace(x, y, r, mins, k = 1, label) { // mins from 0:00
  if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(6, 8, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); ctx.lineTo(Math.cos(a) * r * .92, Math.sin(a) * r * .92); ctx.stroke(); }
  const ha = (mins / 720) * TAU - Math.PI / 2, ma = (mins / 60) * TAU - Math.PI / 2; ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ha) * r * .5, Math.sin(ha) * r * .5); ctx.stroke(); ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ma) * r * .78, Math.sin(ma) * r * .78); ctx.stroke();
  ctx.restore(); if (label !== undefined) { const s = label ?? hhmm(mins); paper(x, y + r + 46, Math.max(160, measure(s, 44) + 50), 70, GOLD, { k, seed: 33 }); txt(s, x, y + r + 49, 44, INK, { k }); }
}
const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); };
function gauge(x, y, r, v, max, k, unit) { if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(6, 8, r, Math.PI, TAU); ctx.lineTo(r + 6, 8); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i <= 10; i++) { const a = Math.PI + i * Math.PI / 10; ctx.strokeStyle = i >= 8 ? RED : INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78); ctx.lineTo(Math.cos(a) * r * .92, Math.sin(a) * r * .92); ctx.stroke(); }
  const a = Math.PI + clamp(v / max) * Math.PI + .02 * Math.sin(t_ * 30); ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.fill();
  txt(Math.round(v) + ' ' + unit, 0, 60, 54, INK); ctx.restore(); }
let t_ = 0;
function rocket(t, t0, x, y) { const u = t - t0; if (u < 0 || u > 3) return; const rise = eo(u / 1); const py = lerp(y, y - 380, rise); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, py); ctx.stroke(); if (u > 1) { const b = u - 1; for (let i = 0; i < 16; i++) { const a = i * TAU / 16, r = 120 * eo(b / 1.2); ctx.fillStyle = `rgba(255,255,240,${clamp(1 - b / 2)})`; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, py + Math.sin(a) * r + 40 * b * b, 6, 0, TAU); ctx.fill(); } } }
function waves(t, x, y, col = GOLD, n = 3) { for (let i = 0; i < n; i++) { const u = ((t * .8 + i / n) % 1); ctx.strokeStyle = col; ctx.globalAlpha = 1 - u; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, 30 + u * 160, -Math.PI * .85, -Math.PI * .15); ctx.stroke(); ctx.globalAlpha = 1; } }
function glitter(t, x, y, r, t0, n = 40) { const u = t - t0; if (u < 0 || u > 2.5) return; for (let i = 0; i < n; i++) { const a = hash(i) * TAU, v = r * (.3 + hash(i * 3)), px = x + Math.cos(a) * v * eo(u / 1.2), py = y + Math.sin(a) * v * eo(u / 1.2) + 120 * u * u; ctx.save(); ctx.translate(px, py); ctx.rotate(u * 6 + i); ctx.globalAlpha = clamp(1.4 - u * .6); ctx.fillStyle = [GOLD, WHITE, ORNG][i % 3]; ctx.fillRect(-7, -3, 14, 6); ctx.restore(); } }
function darken(a) { ctx.fillStyle = `rgba(4,8,30,${a})`; ctx.fillRect(0, 0, W, H); }

// ---------- HUD ----------
const CHS = ['voyage', 'unsink', 'warn', 'hit', 'flood', 'boats', 'rescue'];
function lifebuoy(x, y, r, n, t) { // 8 segments, n filled
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * .2);
  for (let i = 0; i < 8; i++) { const a0 = i * TAU / 8, a1 = (i + 1) * TAU / 8; const on = i < n; ctx.fillStyle = on ? (i % 2 ? WHITE : RED) : 'rgba(255,255,255,.15)'; ctx.beginPath(); ctx.arc(0, 0, r, a0, a1); ctx.arc(0, 0, r * .55, a1, a0, true); ctx.closePath(); ctx.fill(); ctx.strokeStyle = on ? INK : 'rgba(255,255,255,.45)'; ctx.lineWidth = 3; ctx.setLineDash(on ? [] : [6, 5]); ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore();
}
function progress(t) {
  const sc = sceneAt(t); if (sc === 'end' || sc === 'timelapse' || THUMB) return;
  let n = 0; for (const c of CHS) if (t >= CHT[c]) n++; if (t >= L(42, .85)) n = 8;
  ctx.save(); paper(100, 92, 150, 150, 'rgba(14,24,60,.85)', { seed: 3, line: false }); lifebuoy(100, 92, 58, n, t); ctx.restore();
  if (t >= L(42, .85)) glitter(t, 100, 92, 260, L(42, .85));
}
function chapterActive(t) { for (const c of CHS) if (t > CHT[c] - .1 && t < CHT[c] + 2.9) return true; return false; }
const CHN = { voyage: ['ГОРОД', 'НА ВОДЕ'], unsink: ['«НЕПОТОПЛЯЕМЫЙ»', '16 ОТСЕКОВ'], warn: ['ТЕЛЕГРАММЫ', 'О ЛЬДЕ'], hit: ['23:40', 'АЙСБЕРГ!'], flood: ['ПЯТЬ ОТСЕКОВ', 'ПРИГОВОР'], boats: ['ШЛЮПКИ', 'НА ПОЛОВИНУ'], rescue: ['КТО МОГ', 'ПОМОЧЬ?'] };
function chapterCard(t) { for (const [c, [a, b]] of Object.entries(CHN)) { const t0 = CHT[c] - .1, k = pop(t, t0, t0 + 2.6, .4); if (!k) continue; paper(960, 150, Math.max(measure(a, 70), measure(b, 64)) + 120, 180, WHITE, { k, rot: -.02, seed: 9 }); txt(a, 960, 118, 70, INK, { k, rot: -.02 }); txt(b, 960, 190, 64, RED, { k, rot: -.02 }); } }
function camera(t, z0 = 1, z1 = 1.06, a = 0, b = 1, cx = 960, cy = 540) { const z = lerp(z0, z1, eio(seg(t, a, b))); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
const GX = 1720, GY = 1175, GS = .44; // Gur's spot (bottom-right, standing below frame edge)
const G = (t, expr, o = {}) => gur(t, o.x ?? GX, o.y ?? (o.prop ? 1045 : GY), o.s ?? GS, { expr, ...o });

// ---------- scenes ----------
function SCENE(t) {
  const sc = sceneAt(t); const id = sc[0] === 'L' ? +sc.slice(1) : -1;
  ctx.save();
  if (sc === 'timelapse') timelapse(t);
  else if (sc === 'end') endCard(t);
  else if (id <= 4) openScene(t, id);
  else if (id <= 8) voyageScene(t, id);
  else if (id <= 13) unsinkScene(t, id);
  else if (id <= 19) warnScene(t, id);
  else if (id <= 24) hitScene(t, id);
  else if (id <= 29) floodScene(t, id);
  else if (id <= 35) boatsScene(t, id);
  else if (id <= 38) rescueScene(t, id);
  else if (id === 39) promiseScene(t);
  else if (id <= 43) finalScene(t, id);
  else ctaScene(t, id);
  ctx.restore();
}
// --- cold open: bow + iceberg under the stars
function openScene(t, id) {
  const T0 = VO[0].t0;
  ctx.save(); camera(t, 1.18, 1.0, 0, VO[2].t0, 1100, 700);
  sky(t, 'night'); sea(t, 720, 'night', { mirror: true, calm: true });
  // shooting star
  const ss = seg(t, .8, 1.8); if (ss > 0 && ss < 1) { ctx.strokeStyle = `rgba(255,255,255,${1 - ss})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(300 + ss * 700, 80 + ss * 200); ctx.lineTo(220 + ss * 700, 60 + ss * 200); ctx.stroke(); }
  iceberg(1180, 722, 1.05, t, { glow: .9, dark: .15, under: true });
  const sx = lerp(-80, 150, eo(seg(t, 0, VO[2].t1))); ship(sx, 728, 1.35, t, { lights: true, smoke: true });
  seaFront(t, 726, 'night', .5); particles(t, 'snow', 50);
  ctx.restore();
  if (id === 0) { title(t, L(0, .05), VO[0].t1 + .2, 'АТЛАНТИКА · 1912', 'ВПЕРЕДИ — ЛЁД', 960, 150, WHITE); }
  if (id === 1) { G(t, 'joy', { prop: 'log' }); const k = pop(t, L(1, .55)); paperCard(1330, 430, 420, 100, k, GOLD, 'А МОЙ — БРЕВНО!', null, { rot: .04, pa: 44 }); }
  if (id === 2) { const k = pop(t, L(2, .05)); paperCard(760, 170, 820, 130, k, WHITE, '«НЕПОТОПЛЯЕМЫЙ»?', null, { pa: 66 }); if (t > L(2, .5)) stamp(t, L(2, .5), 'ПРОВЕРИМ', RED, 760, 400); G(t, 'sly'); }
  if (id === 3) { const a = L(3, .1), b = L(3, .45); if (t > a && t < b + .7) { ctx.save(); darken(.6); const tl = seg(t, a, b), rw = seg(t, b, b + .7), p = t < b ? tl : 1 - rw; const lv = Array.from({ length: 16 }, (_, k) => clamp(p * 2.2 - k * .12)); crossSection(860, 560, 1300, 280, t, lv, { rot: .12 * p }); if (t > b) txt('◀◀', 860, 560, 200, WHITE, { stroke: 12 }); ctx.restore(); }
    title(t, L(3, .5), VO[3].t1 + .2, '2 Ч 40 МИН', 'ЗА 20 СЕКУНД', 960, 150, GOLD); G(t, 'surprise', { mark: t > L(3, .5) ? '!' : null }); }
  if (id === 4) { const k = pop(t, L(4, .2), L(4, .8), .5); const fly = eo(seg(t, L(4, .8), VO[4].t1 + .3)); if (k || fly) anchor(lerp(900, 1800, fly), lerp(470, 90, fly), lerp(1.2 * (k || 1), .3, fly), t, 1); glitter(t, 900, 470, 500, L(4, .2));
    title(t, L(4, .45), VO[4].t1, 'СЧИТАЙ', 'ЯКОРЯ', 900, 860, WHITE); G(t, 'sly', { x: 230, flip: true }); }
}
// --- voyage
function voyageScene(t, id) {
  if (id === 5) { ctx.save(); camera(t, 1, 1.07, VO[5].t0, VO[5].t1); sky(t, 'dawn'); sea(t, 760, 'dawn');
    // cranes + dock
    ctx.strokeStyle = '#2A2440'; ctx.lineWidth = 10; for (const cx of [140, 420]) { ctx.beginPath(); ctx.moveTo(cx, 760); ctx.lineTo(cx, 380); ctx.lineTo(cx + 220, 380); ctx.moveTo(cx, 430); ctx.lineTo(cx + 180, 380); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + 200, 380); ctx.lineTo(cx + 200, 520 + 20 * Math.sin(t)); ctx.stroke(); ctx.lineWidth = 10; }
    const sx = lerp(820, 1050, seg(t, VO[5].t0, VO[5].t1)); ship(sx, 770, 1.0, t, { smoke: true }); seaFront(t, 772, 'dawn', .45);
    ctx.fillStyle = '#5A4A6A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.rect(-20, 860, 760, 240); ctx.fill(); ctx.stroke(); for (let x = 0; x < 740; x += 60) { ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.moveTo(x, 860); ctx.lineTo(x, 1080); ctx.stroke(); }
    for (let i = 0; i < 9; i++) person(60 + i * 75, 960, .62, t, { wave: i % 2 === 0, ph: i * 1.3, col: ['#2F3A6A', '#6A2F3A', '#3A5A3A', '#5A4A2A'][i % 4], hat: i % 3 ? 'top' : 'brim' });
    for (let i = 0; i < 5; i++) { const gx = ((i * 330 + t * 90) % 2200) - 140, gy = 260 + 60 * Math.sin(i * 2 + t); ctx.strokeStyle = WHITE; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(gx - 24, gy); ctx.quadraticCurveTo(gx - 10, gy - 14 * Math.abs(Math.sin(t * 6 + i)), gx, gy); ctx.quadraticCurveTo(gx + 10, gy - 14 * Math.abs(Math.sin(t * 6 + i)), gx + 24, gy); ctx.stroke(); }
    ctx.restore(); title(t, L(5, .03), VO[5].t1, '10 АПРЕЛЯ 1912', 'САУТГЕМПТОН → НЬЮ-ЙОРК', 1150, 150, GOLD); }
  if (id === 6) { ctx.save(); camera(t, 1.06, 1, VO[6].t0, VO[6].t1); sky(t, 'day'); sea(t, 700, 'day');
    ship(900, 650, 1.32, t, { smoke: true }); seaFront(t, 652, 'day', .4); ctx.restore();
    const a = L(6, .02), x0 = 900 - 670, x1 = 900 + 670, rr = eo(seg(t, a, a + 1.2));
    ctx.strokeStyle = WHITE; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, 790); ctx.lineTo(lerp(x0, x1, rr), 790); ctx.stroke(); for (let i = 0; i <= 10; i++) { const x = lerp(x0, x1, i / 10); if (x <= lerp(x0, x1, rr)) { ctx.beginPath(); ctx.moveTo(x, 772); ctx.lineTo(x, 808); ctx.stroke(); } }
    paperCard(900, 860, 360, 100, pop(t, a + .3), GOLD, counter(t, a + .3, 1.4, 0, 269) + ' М', null, { pa: 64 });
    const kf = pop(t, L(6, .35)); if (kf) { const fw = (x1 - x0) / 2.56; for (let i = 0; i < 3; i++) { const fx = x0 + i * fw, ww = i === 2 ? fw * .56 : fw; ctx.save(); ctx.globalAlpha = clamp(kf * 3 - i); ctx.fillStyle = GRN; ctx.strokeStyle = WHITE; ctx.lineWidth = 4; ctx.fillRect(fx + 4, 940, ww - 8, 110); ctx.strokeRect(fx + 4, 940, ww - 8, 110); if (i < 2) { ctx.beginPath(); ctx.moveTo(fx + fw / 2, 940); ctx.lineTo(fx + fw / 2, 1050); ctx.stroke(); ctx.beginPath(); ctx.arc(fx + fw / 2, 995, 30, 0, TAU); ctx.stroke(); } ctx.restore(); } txt('⚽ × 2,5', x1 - 120, 995, 54, WHITE, { stroke: 8, k: kf }); }
    title(t, L(6, .62), VO[6].t1 + .2, '52 000+ ТОНН', 'ВОДОИЗМЕЩЕНИЕ', 960, 150, WHITE); }
  if (id === 7) { ctx.save(); camera(t, 1, 1.08, VO[7].t0, VO[7].t1, 700, 600); sky(t, 'day'); sea(t, 760, 'day'); ship(700, 730, 1.15, t, { smoke: true, anchorMark: true }); seaFront(t, 732, 'day', .4); ctx.restore();
    [['🍽', 'РЕСТОРАНЫ', .25, 330], ['🏊', 'БАССЕЙН', .42, 700], ['🏋', 'СПОРТЗАЛ', .58, 1070]].forEach(([e, s, f, x]) => { const k = pop(t, L(7, f)); if (!k) return; paper(x, 250, 320, 170, WHITE, { k, seed: x }); txt(e, x, 220, 70, INK, { k, f: 'sans-serif' }); txt(s, x, 300, 40, INK, { k }); });
    paperCard(700, 950, 620, 110, pop(t, L(7, .02)), GOLD, '≈ ' + counter(t, L(7, .02), 2, 0, 2200) + ' ЧЕЛОВЕК', null, { pa: 58 });
    G(t, 'surprise', { mark: t > L(7, .75) ? '!' : null }); }
  if (id === 8) { ctx.save(); camera(t, 1.25, 1.0, VO[8].t0, VO[8].t1, 1500, 380); const u = seg(t, VO[8].t0 + .3, VO[8].t1 - .2); mapNA(t, u * .62, { ports: t > L(8, .5) ? ['soton', 'cher', 'queen', 'ny'] : ['soton', 'cher', 'queen'] }); ctx.restore();
    title(t, L(8, .6), VO[8].t1 + .2, '11 АПРЕЛЯ', 'В ОТКРЫТЫЙ ОКЕАН', 760, 150, WHITE); G(t, 'joy'); }
}
// --- unsinkable
function unsinkScene(t, id) {
  ctx.save(); camera(t, 1, id === 13 ? 1.32 : 1.04, VO[id].t0, VO[id].t1, id === 13 ? 1250 : 900, id === 13 ? 420 : 520); blueprint(t);
  let lv = new Array(16).fill(0), o = { nums: 1 };
  if (id === 9) { o.reveal = eo(seg(t, VO[9].t0 + .2, L(9, .55))); o.nums = seg(t, L(9, .3), L(9, .6)); o.doors = seg(t, L(9, .72), L(9, .9)); }
  if (id === 10) { const a = L(10, .05), b = L(10, .5); lv[0] = .7 * eo(seg(t, a, a + 1.5)); if (t > b) for (let k = 1; k < 4; k++) lv[k] = .7 * eo(seg(t, b + k * .4, b + k * .4 + 1.5)); o.hi = t > b ? [0, 1, 2, 3] : [0]; o.doors = 1; }
  if (id >= 11 && id <= 12) { o.doors = 1; }
  if (id === 13) { o.gap = true; o.doors = 1; }
  if (id !== 12) crossSection(900, 520, 1400, 330, t, lv, o);
  ctx.restore();
  if (id === 9) { title(t, L(9, .28), VO[9].t1, '16 ОТСЕКОВ', 'И ПЕРЕБОРКИ', 900, 860, WHITE); G(t, 'neutral'); }
  if (id === 10) { const k1 = pop(t, L(10, .15)); paperCard(560, 840, 420, 110, k1, GRN, '1 ОТСЕК — ОК ✓', null, { ca: WHITE, pa: 50 }); const k2 = pop(t, L(10, .6)); paperCard(1060, 840, 460, 110, k2, GRN, '4 ОТСЕКА — ОК ✓', null, { ca: WHITE, pa: 50 }); G(t, 'joy'); }
  if (id === 11) { darken(.45); const k = pop(t, VO[11].t0); paperCard(900, 170, 1100, 140, k, GOLD, 'МИФ ИЛИ ПРАВДА?', '«НЕПОТОПЛЯЕМЫЙ»', { pa: 70, pb: 54 }); if (t > PA.stamp1.t0) stamp(t, PA.stamp1.t0, 'ПРАВДА*', GRN, 900, 600); timerRing(t, PA.stamp1.t0 - 1.2, 1.2, 900, 860, 70); G(t, 'sly', { mark: '?' }); }
  if (id === 12) { const k = pop(t, VO[12].t0, 1e9, .45); paper(860, 540, 1000, 640, '#F6EEDA', { k, seed: 12, rot: -.02 }); ctx.save(); ctx.translate(860, 540); ctx.rotate(-.02); ctx.scale(k, k);
    txt('СУДОСТРОИТЕЛЬНЫЙ ЖУРНАЛ', 0, -250, 46, INK, { f: 'Montserrat', w: 900 }); txt('1911', 0, -190, 56, RED); ctx.fillStyle = INK; ctx.fillRect(-420, -150, 840, 6);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(40,30,20,.25)'; ctx.fillRect(-420, -110 + i * 34, 840 - (i % 2) * 120, 12); }
    const fl = seg(t, L(12, .62), L(12, .85)); ctx.save(); ctx.globalAlpha = 1 - fl; txt('«ПРАКТИЧЕСКИ', -10 - fl * 200, 60 - fl * 300, 68, '#5A3A10', { rot: -fl }); ctx.restore(); txt('НЕПОТОПЛЯЕМЫЙ»', 0, 150 - 50 * eo(fl), 76 + 26 * eo(fl), fl > .5 ? RED : '#5A3A10');
    ctx.restore(); G(t, t > L(12, .62) ? 'surprise' : 'neutral', { mark: t > L(12, .7) ? '!' : null }); }
  if (id === 13) { const k = pop(t, L(13, .2)); paperCard(760, 860, 860, 120, k, RED, 'ПЕРЕБОРКИ НЕ ДО ВЕРХА!', null, { ca: WHITE, pa: 56 }); G(t, 'fear', { mark: t > L(13, .55) ? '!' : null }); }
}
// --- warnings
function radioRoom(t, pal = 'day') { ctx.fillStyle = '#6A4A32'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#7C5A3E'; for (let x = 0; x < W; x += 120) { ctx.fillRect(x + 4, 0, 112, 860); } ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 3; for (let x = 0; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 860); ctx.stroke(); }
  // porthole with sea/sky
  ctx.save(); ctx.beginPath(); ctx.arc(1460, 280, 130, 0, TAU); ctx.clip(); ctx.translate(1460 - 960, 280 - 540); ctx.scale(1, 1); sky(t, pal); sea(t, 600, pal); ctx.restore(); ctx.strokeStyle = '#C9A15A'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(1460, 280, 136, 0, TAU); ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  // desk + set
  ctx.fillStyle = '#4A3020'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(-10, 860, W + 20, 230); ctx.strokeRect(-10, 860, W + 20, 230);
  ctx.fillStyle = '#2A2A36'; ctx.beginPath(); ctx.roundRect(120, 640, 360, 220, 12); ctx.fill(); ctx.stroke(); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#C9A15A'; ctx.beginPath(); ctx.arc(180 + i * 80, 720, 22, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.fillStyle = (Math.floor(t * 4) % 2) ? '#FF5A5A' : '#5A2A2A'; ctx.beginPath(); ctx.arc(440, 680, 12, 0, TAU); ctx.fill();
  // key
  const tap = Math.sin(t * 22) > .4 ? 6 : 0; ctx.fillStyle = '#C9A15A'; ctx.fillRect(560, 840, 160, 20); ctx.fillStyle = '#222'; ctx.save(); ctx.translate(600, 834 + tap); ctx.rotate(-.05); ctx.fillRect(0, -10, 110, 12); ctx.beginPath(); ctx.arc(110, -10, 16, 0, TAU); ctx.fill(); ctx.restore();
  for (let i = 0; i < 8; i++) { const a = hash(i + Math.floor(t * 10)) * TAU; ctx.strokeStyle = '#BFE9FF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(300, 600); ctx.lineTo(300 + Math.cos(a) * 30, 600 + Math.sin(a) * 30 - 10); ctx.stroke(); } waves(t, 300, 600, '#BFE9FF');
}
function warnScene(t, id) {
  if (id === 14) { ctx.save(); camera(t, 1, 1.08, VO[14].t0, VO[14].t1, 760, 600); sky(t, 'day'); sea(t, 720, 'day', { calm: true, mirror: true }); ship(760, 726, 1.0, t, { smoke: true }); seaFront(t, 728, 'day', .35); waves(t, 760 + 370, 726 - 440, '#FFFFFF'); ctx.restore(); title(t, L(14, .02), VO[14].t1, '14 АПРЕЛЯ', 'ВОСКРЕСЕНЬЕ', 860, 150, WHITE); G(t, 'neutral'); return; }
  if (id === 19) { ctx.save(); camera(t, 1, 1.1, VO[19].t0, VO[19].t1, 900, 650); sky(t, 'night'); sea(t, 700, 'night', { mirror: true, calm: true }); for (let i = 0; i < 3; i++) iceberg(1200 + i * 260, 702, .35 + .1 * i, t, { dark: .85, a: .6 }); const sx = 400 + 200 * seg(t, VO[19].t0, VO[19].t1); ship(sx, 706, .8, t, { lights: true, smoke: true }); for (let i = 0; i < 10; i++) { ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 3; const y = 640 + i * 14, x = ((t * 900 + i * 170) % 900); ctx.beginPath(); ctx.moveTo(sx - 420 - x, y); ctx.lineTo(sx - 300 - x, y); ctx.stroke(); } seaFront(t, 708, 'night', .5); ctx.restore();
    title(t, L(19, .02), L(19, .7), 'НЕ СБАВЛЯТЬ ХОД', 'ГЛАВНОЕ РЕШЕНИЕ', 900, 160, GOLD); title(t, L(19, .72), VO[19].t1 + .3, 'И ТОГДА…', null, 900, 160, WHITE); G(t, 'fear', { mark: '?' }); return; }
  ctx.save(); camera(t, 1.04, 1, VO[id].t0, VO[id].t1); radioRoom(t, id <= 16 ? 'day' : 'dusk'); ctx.restore();
  if (id === 15) { clockFace(1460, 560, 70, 540, pop(t, VO[15].t0), '9:00'); telegram(760, 380, pop(t, L(15, .1)), '«КАРОНИЯ» · 9:00', 'ВПЕРЕДИ ЛЁД'); if (t > L(15, .6)) stamp(t, L(15, .6), 'КАПИТАН ВИДЕЛ', GRN, 760, 640); G(t, 'neutral', { prop: 'telegram' }); }
  if (id === 16) { const into = eo(seg(t, L(16, .62), L(16, .8))); const m = lerp(13 * 60 + 42, 19 * 60 + 15, eo(seg(t, L(16, .75), VO[16].t1))); clockFace(1460, 560, 70, m, 1, t > L(16, .75) ? 'ДО ' + hhmm(m) : '13:42');
    if (into < 1) telegram(lerp(760, 820, into), lerp(380, 720, into), pop(t, L(16, .05)) * (1 - into * .7), '«БАЛТИК» · 13:42', 'АЙСБЕРГИ И ЛЕДЯНЫЕ ПОЛЯ');
    const kp = pop(t, L(16, .45)); if (kp) { ctx.save(); ctx.translate(820, 760); ctx.scale(kp, kp); ctx.fillStyle = '#1E2030'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-170, -60, 340, 200, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2C2F46'; ctx.beginPath(); ctx.roundRect(-150, -60, 300, 40, 8); ctx.fill(); ctx.stroke(); ctx.restore(); paperCard(820, 980, 420, 80, kp, WHITE, 'КАРМАН ИСМЕЯ', null, { pa: 40 }); }
    anchor(1000, 830, .16, t, 0); G(t, 'sly'); }
  if (id === 17) { clockFace(1460, 560, 70, 21 * 60 + 40, pop(t, VO[17].t0), '21:40'); telegram(720, 360, pop(t, L(17, .2)), '«МЕСАБА» · 21:40', 'ТЯЖЁЛЫЙ ЛЁД · МНОГО АЙСБЕРГОВ', { w: 760 });
    if (t > L(17, .75)) stamp(t, L(17, .75), 'НЕ ДОШЛА ✗', RED, 720, 640); G(t, t > L(17, .75) ? 'fear' : 'surprise', { mark: t > L(17, .78) ? '!' : null }); }
  if (id === 18) { const n = Math.floor(lerp(0, 22, seg(t, VO[18].t0, L(18, .5)))); for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(380 + (hash(i) - .5) * 40, 820 - i * 14); ctx.rotate((hash(i * 3) - .5) * .3); ctx.fillStyle = '#FFF1C9'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.fillRect(-120, -16, 240, 30); ctx.strokeRect(-120, -16, 240, 30); ctx.restore(); }
    paperCard(380, 400, 400, 100, pop(t, L(18, .15)), WHITE, 'ЛИЧНЫЕ ТЕЛЕГРАММЫ', null, { pa: 40 });
    const kg = pop(t, L(18, .45)); gauge(980, 560, 210, lerp(0, 22, eo(seg(t, L(18, .5), L(18, .75)))), 25, kg, 'УЗЛОВ'); paperCard(980, 760, 420, 90, pop(t, L(18, .8)), GOLD, '≈ 40 КМ/Ч', null, { pa: 54 }); G(t, 'surprise'); }
}
// --- collision
function nightSea(t, cam = 1, y0 = 700) { sky(t, 'night'); sea(t, y0, 'night', { mirror: true, calm: true }); }
function hitScene(t, id) {
  if (id === 20) { ctx.save(); camera(t, 1, 1.1, VO[20].t0, VO[20].t1, 1200, 680); nightSea(t); iceberg(1350, 702, .7, t, { dark: .9, a: .55 }); ship(lerp(300, 520, seg(t, VO[20].t0, VO[20].t1)), 706, .7, t, { lights: true, smoke: true }); seaFront(t, 708, 'night', .5); particles(t, 'snow', 40); ctx.restore();
    clockFace(1480, 420, 80, 23 * 60 + 40, pop(t, VO[20].t0), '23:40'); title(t, L(20, .2), VO[20].t1, 'НОЧЬ БЕЗ ЛУНЫ', 'МОРЕ — КАК ЗЕРКАЛО', 1000, 150, WHITE); G(t, 'neutral'); }
  if (id === 21) { ctx.save(); camera(t, 1.05, 1.0, VO[21].t0, VO[21].t1); nightSea(t, 1, 780); const ib = eo(seg(t, L(21, .45), VO[21].t1)); iceberg(1350, 782, lerp(.5, 1.05, ib), t, { dark: lerp(.85, .3, ib), glow: ib }); seaFront(t, 784, 'night', .45);
    // mast + crow's nest (lookout stands inside the nest)
    ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(520, 1100); ctx.lineTo(520, 120); ctx.stroke(); person(520, 520, 1.15, t, { col: '#24304A', hat: 'cap', point: t > L(21, .5) });
    ctx.fillStyle = '#5A3A22'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(400, 430, 240, 140, 10); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(400, 450 + i * 25); ctx.lineTo(640, 450 + i * 25); ctx.stroke(); }
    const ring = (t > L(21, .12) && t < L(21, .4)) ? Math.sin(t * 30) * .5 : 0; ctx.save(); ctx.translate(700, 380); ctx.rotate(ring); ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-40, 70); ctx.quadraticCurveTo(-40, 0, 0, 0); ctx.quadraticCurveTo(40, 0, 40, 70); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(520, 380); ctx.lineTo(700, 380); ctx.stroke();
    if (ring) for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(255,220,120,.8)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(700, 420, 70 + i * 26 + (t * 80) % 26, -1, 1); ctx.stroke(); }
    ctx.restore(); const kb = pop(t, L(21, .55)); if (kb) { paper(1100, 230, 820, 150, WHITE, { k: kb, seed: 21 }); txt('«АЙСБЕРГ ПРЯМО ПО КУРСУ!»', 1100, 234, fit('«АЙСБЕРГ ПРЯМО ПО КУРСУ!»', 760, 60), RED, { k: kb }); }
    paperCard(300, 1000, 440, 80, pop(t, L(21, .05)), WHITE, 'ФРЕДЕРИК ФЛИТ', null, { pa: 40 }); }
  if (id === 22 || id === 23) { ctx.save(); nightSea(t, 1, 780); iceberg(1500, 782, .9, t, { dark: .3, glow: .6 }); ship(250, 786, .8, t, { lights: true }); seaFront(t, 788, 'night', .5); ctx.restore(); darken(.45);
    const tq = VO[22].t0; paperCard(960, 160, 1200, 130, pop(t, tq), GOLD, 'УГАДАЙ ЗА 5 СЕКУНД:', 'СКОЛЬКО ВРЕМЕНИ ДО УДАРА?', { pa: 54, pb: 46 });
    abc(t, tq + .5, [['А', '3 МИНУТЫ'], ['Б', '≈ 37 СЕКУНД'], ['В', '10 СЕКУНД']], 1, PA.timer.t1 - .1, 520);
    timerRing(t, PA.timer.t0, 5, 960, 820, 90);
    if (id === 23) { const k = pop(t, L(23, .35)); paperCard(960, 830, 900, 120, k, WHITE, 'ОЦЕНКА РАССЛЕДОВАНИЯ 1912', 'ВОЗМОЖНО, ЕЩЁ МЕНЬШЕ', { pa: 44, pb: 40 }); }
    G(t, id === 23 ? 'sly' : 'surprise', { mark: id === 22 ? '?' : null }); }
  if (id === 24) { // top-down: ship turns to port, ice scrapes the starboard side
    ctx.fillStyle = '#0A1638'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { const y = (hash(i) * H + t * 60) % H; ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hash(i * 3) * W, y); ctx.lineTo(hash(i * 3) * W + 40, y); ctx.stroke(); }
    const u = seg(t, VO[24].t0, VO[24].t1); const turn = -.35 * eo(seg(u, .15, .7)); const sy = lerp(900, 420, u);
    ctx.save(); ctx.translate(1080, 330); ctx.fillStyle = ICE; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = i * TAU / 14, r = 110 + 40 * hash(i); ctx.lineTo(Math.cos(a) * r * 1.3, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = ICE2; ctx.beginPath(); ctx.ellipse(30, 10, 70, 50, .3, 0, TAU); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(900, sy); ctx.rotate(turn); ctx.fillStyle = HULL; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -330); ctx.quadraticCurveTo(70, -200, 70, 0); ctx.lineTo(60, 300); ctx.quadraticCurveTo(0, 340, -60, 300); ctx.lineTo(-70, 0); ctx.quadraticCurveTo(-70, -200, 0, -330); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = DECK; ctx.fillRect(-48, -200, 96, 420); for (let i = 0; i < 4; i++) { ctx.fillStyle = BUFF; ctx.beginPath(); ctx.ellipse(0, -130 + i * 90, 22, 30, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-70 - i * 12, 300 + i * 40); ctx.lineTo(-90 - i * 20, 340 + i * 60); ctx.moveTo(70 + i * 12, 300 + i * 40); ctx.lineTo(90 + i * 20, 340 + i * 60); ctx.stroke(); } ctx.restore();
    if (u > .45) { for (let i = 0; i < 24; i++) { const a = hash(i + Math.floor(t * 12)) * TAU, r = 30 + 60 * hash(i * 3); ctx.fillStyle = i % 3 ? ICE : WHITE; ctx.fillRect(990 + Math.cos(a) * r, 440 + Math.sin(a) * r, 8, 8); } }
    ctx.save(); ctx.translate(900, sy); ctx.rotate(turn); ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.setLineDash([20, 12]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.arc(-260, -200, 240, -.3, -1.2, true); ctx.stroke(); ctx.restore();
    paperCard(560, 170, 620, 110, pop(t, L(24, .05)), WHITE, 'РЕЗКО ОТВОРАЧИВАТЬ!', null, { pa: 50 }); paperCard(1380, 520, 420, 100, pop(t, L(24, .62)), RED, 'ПРАВЫЙ БОРТ', null, { ca: WHITE, pa: 48 }); }
}
// --- flooding
function floodScene(t, id) {
  if (id === 25) { ctx.save(); camera(t, 1, 1.07, VO[25].t0, VO[25].t1); sky(t, 'night'); ctx.fillStyle = '#B98A5A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-50, 1100); ctx.lineTo(-50, 760); ctx.lineTo(1970, 700); ctx.lineTo(1970, 1100); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(60,30,10,.3)'; ctx.lineWidth = 3; for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-50, 760 + i * 45); ctx.lineTo(1970, 700 + i * 50); ctx.stroke(); }
    ctx.strokeStyle = WHITE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, 640); ctx.lineTo(1970, 590); ctx.stroke(); for (let x = 0; x < 1970; x += 90) { ctx.beginPath(); ctx.moveTo(x, 640 - x * .026); ctx.lineTo(x, 760 - x * .031); ctx.stroke(); }
    for (let i = 0; i < 3; i++) { const lx = 300 + i * 600; ctx.fillStyle = 'rgba(255,220,130,.25)'; ctx.beginPath(); ctx.arc(lx, 460, 60, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFE9A0'; ctx.beginPath(); ctx.arc(lx, 460, 18, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 14; i++) { const x = 120 + hash(i) * 1200, y = 830 + hash(i * 3) * 200; ctx.save(); ctx.translate(x, y); ctx.rotate(hash(i * 7) * 3); ctx.fillStyle = ICE; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(0, -22); ctx.lineTo(24, -4); ctx.lineTo(10, 16); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    for (let i = 0; i < 3; i++) person(520 + i * 260, 860 - i * 6, .9, t, { col: ['#2F3A6A', '#6A2F3A', '#3A5A3A'][i], hat: i === 1 ? 'top' : 'brim', ph: i * 2, point: i === 0 }); ctx.restore();
    title(t, L(25, .05), VO[25].t1, 'УДАР', 'ПОЧТИ НЕ ЗАМЕТИЛИ', 960, 150, WHITE); G(t, 'joy', { prop: 'ice' }); }
  if (id === 26) { ctx.save(); camera(t, 1.15, 1, VO[26].t0, VO[26].t1); ctx.fillStyle = '#14141C'; ctx.fillRect(0, 0, W, H); for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) { const x = c * 220 + (r % 2) * 110 - 60, y = r * 190 - 20; ctx.fillStyle = '#23232E'; ctx.strokeStyle = '#3A3A4A'; ctx.lineWidth = 4; ctx.fillRect(x, y, 214, 184); ctx.strokeRect(x, y, 214, 184); ctx.fillStyle = '#4A4A5A'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(x + 14 + i * 37, y + 12, 6, 0, TAU); ctx.fill(); } }
    const op = eo(seg(t, L(26, .2), L(26, .55))); for (let i = 0; i < 6; i++) { const x = 160 + i * 230, y = 520 + i * 18; ctx.strokeStyle = '#000'; ctx.lineWidth = 6 + 10 * op; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 140 * op, y + 6); ctx.stroke(); if (op > .3) for (let j = 0; j < 5; j++) { ctx.strokeStyle = 'rgba(140,210,255,.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + 20 + j * 25, y); ctx.quadraticCurveTo(x + 30 + j * 25, y - 80 - 30 * Math.sin(t * 12 + j), x + 50 + j * 25 + 40, y - 30 + 20 * Math.sin(t * 9 + j)); ctx.stroke(); } }
    ctx.restore(); const kq = pop(t, L(26, .68)); if (kq) { ctx.save(); ctx.translate(1350, 800); ctx.scale(kq, kq); ctx.fillStyle = 'rgba(255,201,60,.3)'; ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.fillRect(-110, -110, 220, 220); ctx.strokeRect(-110, -110, 220, 220); ctx.restore(); txt('≈ 1 М²', 1350, 800, 64, WHITE, { stroke: 8, k: kq }); }
    title(t, L(26, .02), L(26, .6), 'НЕ ДЫРА —', 'УЗКИЕ ЩЕЛИ', 960, 150, WHITE); G(t, 'fear', { x: 1780 }); }
  if (id === 27) { ctx.save(); camera(t, 1, 1.05, VO[27].t0, VO[27].t1, 1200, 520); blueprint(t); const lv = Array.from({ length: 16 }, (_, k) => k < 5 ? .75 * eo(seg(t, L(27, .1) + k * .3, L(27, .6) + k * .3)) : 0); crossSection(900, 500, 1400, 330, t, lv, { slits: seg(t, VO[27].t0, L(27, .3)), jets: true, hi: t > L(27, .35) ? [0, 1, 2, 3, 4] : null, nums: 1, anchorIn: 10, spill: false }); ctx.restore();
    const k = pop(t, L(27, .7)); paperCard(700, 860, 640, 140, k, RED, '5 ОТСЕКОВ > 4', null, { ca: WHITE, pa: 76 }); G(t, 'fear', { mark: t > L(27, .72) ? '!' : null }); }
  if (id === 28) { ctx.save(); camera(t, 1.05, 1, VO[28].t0, VO[28].t1); ctx.fillStyle = '#3A2C40'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#2A2030'; ctx.fillRect(0, 880, W, 200); ctx.fillStyle = '#5A4030'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(320, 640, 820, 40); ctx.strokeRect(320, 640, 820, 40); ctx.fillRect(360, 680, 30, 200); ctx.fillRect(1070, 680, 30, 200);
    paper(730, 600, 700, 120, '#CFE3F5', { seed: 28 }); crossSection(730, 600, 600, 70, t, Array.from({ length: 16 }, (_, k) => k < 6 ? .8 : 0), { spill: false }); ctx.restore();
    person(230, 900, 1.7, t, { col: '#2A2A3A', hat: 'none', roll: true, point: true }); person(1260, 900, 1.7, t, { col: '#1A1A2A', hat: 'cap', flip: true });
    paperCard(260, 500, 400, 80, pop(t, L(28, .02)), WHITE, 'ТОМАС ЭНДРЮС', null, { pa: 40 }); paperCard(1230, 500, 400, 80, pop(t, L(28, .1)), WHITE, 'КАПИТАН СМИТ', null, { pa: 40 });
    const kc = pop(t, L(28, .45)); clockFace(740, 250, 80, lerp(0, 90, eo(seg(t, L(28, .5), L(28, .9)))), kc, '1–1,5 Ч?'); G(t, 'fear', { x: 1760 }); }
  if (id === 29) { ctx.save(); camera(t, 1, 1.06, VO[29].t0, VO[29].t1); blueprint(t);
    // ice-cube tray tilting
    const tilt = .18 * eo(seg(t, L(29, .2), L(29, .5))); ctx.save(); ctx.translate(620, 340); ctx.rotate(tilt); ctx.fillStyle = '#DDEFFF'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(-380, -60, 760, 120); ctx.strokeRect(-380, -60, 760, 120);
    for (let i = 0; i < 6; i++) { const x0 = 380 - (i + 1) * 126, lvv = clamp((t - L(29, .2) - i * .55) / .6); ctx.save(); ctx.beginPath(); ctx.rect(x0 + 6, -54, 114, 110); ctx.clip(); ctx.rotate(-tilt); ctx.fillStyle = 'rgba(30,120,220,.85)'; ctx.fillRect(-1000, 56 - 120 * lvv + (x0 + 60) * Math.sin(tilt) * 0, 2000, 400); ctx.restore(); if (i) { ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0 + 126, 60); ctx.lineTo(x0 + 126, -24); ctx.stroke(); } } ctx.restore();
    paperCard(620, 140, 640, 100, pop(t, L(29, .62)), GOLD, 'КАК ФОРМОЧКА ДЛЯ ЛЬДА', null, { pa: 46 });
    const lv = Array.from({ length: 16 }, (_, k) => k < 5 ? .85 : clamp((t - L(29, .2) - (k - 5) * .9) / 1.2) * .7); crossSection(860, 800, 1200, 240, t, lv, { rot: .05 }); ctx.restore(); G(t, 'fear', { x: 1790, s: .38 }); }
}
// --- lifeboats
function boatsScene(t, id) {
  if (id === 30) { ctx.save(); camera(t, 1, 1.08, VO[30].t0, VO[30].t1, 760, 700); sky(t, 'night'); sea(t, 800, 'night', { calm: true });
    ship(800, 720, 1.25, t, { lights: true, rot: .035 }); const dl = eo(seg(t, L(30, .1), L(30, .7))); const by = lerp(560, 800, dl); ctx.strokeStyle = '#C9A15A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(300, 540); ctx.lineTo(300, by - 40); ctx.moveTo(500, 548); ctx.lineTo(500, by - 40); ctx.stroke(); lifeboat(400, by, 1.15, t, 4, { num: 7 }); seaFront(t, 803, 'night', .5); ctx.restore();
    clockFace(1250, 330, 70, 45, pop(t, VO[30].t0), '0:45'); paperCard(1150, 880, 560, 110, pop(t, L(30, .35)), WHITE, '65 МЕСТ · < 30 ЛЮДЕЙ', null, { pa: 46 }); G(t, 'surprise', { mark: t > L(30, .7) ? '?' : null }); }
  if (id === 31) { sky(t, 'night'); darken(.3); for (let i = 0; i < 20; i++) { const k = pop(t, VO[31].t0 + .1 + i * .06); if (!k) continue; const r = Math.floor(i / 10), c = i % 10; lifeboat(190 + c * 140, 420 + r * 170, .55 * k, t, 0, { anchorMark: i === 13, col: '#F4E6C4' }); }
    paperCard(780, 170, 640, 120, pop(t, L(31, .15)), GOLD, counter(t, L(31, .15), 1.5, 0, 1178) + ' МЕСТ', null, { pa: 70 });
    paperCard(500, 830, 560, 120, pop(t, L(31, .45)), WHITE, 'ПРАВИЛА 1912: 16', null, { pa: 48 }); paperCard(1120, 830, 560, 120, pop(t, L(31, .7)), GRN, '«ТИТАНИК»: 20 ✓', null, { ca: WHITE, pa: 48 }); G(t, 'sly'); }
  if (id === 32 || id === 33) { sky(t, 'night'); darken(.35); const seated = 59, show = Math.floor(lerp(0, 110, eo(seg(t, VO[32].t0 + .3, L(32, .5)))));
    for (let i = 0; i < show; i++) { const r = Math.floor(i / 22), c = i % 22, x = 200 + c * 58, y = 380 + r * 92; const sea_ = i < seated; const red = !sea_ && (id === 33); ctx.fillStyle = red ? RED : sea_ && t > L(32, .45) ? GRN : WHITE; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y - 22, 13, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(x - 15, y - 6, 30, 34, 8); ctx.fill(); ctx.stroke(); }
    paperCard(830, 880, 760, 100, pop(t, L(32, .5)), WHITE, '● = 20 ЧЕЛОВЕК · ЗЕЛЁНЫЕ — В ШЛЮПКАХ', null, { pa: 34 });
    if (id === 32) { paperCard(830, 170, 1000, 140, pop(t, VO[32].t0), GOLD, 'ПАУЗА-ЧЕЛЛЕНДЖ!', '2 200 − 1 178 = ?', { pa: 60, pb: 56 }); timerRing(t, PA.pause.t0, 4, 1520, 880, 80); G(t, 'sly', { mark: '?' }); }
    else { paperCard(830, 170, 1000, 140, pop(t, VO[33].t0), RED, '≈ 1 000', 'БЕЗ МЕСТА', { ca: WHITE, cb: WHITE, pa: 70 }); G(t, 'fear'); } }
  if (id === 34 || id === 35) { sky(t, 'night'); sea(t, 800, 'night', { calm: true }); for (let i = 0; i < 4; i++) lifeboat(260 + i * 380, 805, .8, t, [3, 5, 2, 4][i]); seaFront(t, 808, 'night', .5); darken(.35);
    const tq = VO[34].t0; paperCard(900, 160, 1100, 130, pop(t, tq), GOLD, 'ГОЛОСОВАНИЕ: СКОЛЬКО СПАСЛОСЬ?', 'ПИШИ БУКВУ ↓', { pa: 50, pb: 44 });
    abc(t, tq + .5, [['А', 'КАЖДЫЙ 10-Й'], ['Б', 'ПРИМЕРНО ⅓'], ['В', 'ПОЛОВИНА']], 1, id === 35 ? VO[35].t0 : 1e9, 470);
    if (id === 34) timerRing(t, PA.vote.t0, 3, 960, 730, 70);
    if (id === 35) { paperCard(620, 740, 520, 110, pop(t, L(35, .05)), GRN, '≈ 700 СПАСЛИСЬ', null, { ca: WHITE, pa: 50 }); paperCard(1200, 740, 520, 110, pop(t, L(35, .5)), RED, '1 500+ ПОГИБЛИ', null, { ca: WHITE, pa: 50 }); }
    G(t, id === 35 ? 'fear' : 'neutral', { x: 1780, s: .38 }); }
}
// --- rescue
function rescueScene(t, id) {
  if (id === 36) { ctx.save(); const [sx, sy] = PX(-49.95, 41.73); camera(t, 4.2, 4.6, VO[36].t0, VO[36].t1, sx, sy); mapNA(t, 1, { ports: [], ice: 1 }); ctx.restore();
    const cx = 960, cy = 540, z = lerp(4.2, 4.6, eio(seg(t, VO[36].t0, VO[36].t1))); const P2 = (lo, la) => { const [x, y] = PX(lo, la); return [cx + (x - sx) * z, cy + (y - sy) * z]; };
    const [tx, ty] = P2(-49.95, 41.73), [cx2, cy2] = P2(-49.05, 41.2); waves(t, tx, ty, RED, 3); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(tx, ty, 14, 0, TAU); ctx.fill();
    const mv = eo(seg(t, L(36, .4), VO[36].t1)); const px = lerp(cx2, tx + 30, mv * .8), py = lerp(cy2, ty + 20, mv * .8); ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(cx2, cy2); ctx.lineTo(tx, ty); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(px, py, 16, 0, TAU); ctx.fill(); ctx.stroke();
    paperCard(tx - 260, ty - 120, 360, 90, pop(t, VO[36].t0), WHITE, 'CQD · SOS', null, { pa: 50 }); paperCard(cx2 + 40, cy2 + 120, 420, 90, pop(t, L(36, .3)), GOLD, '«КАРПАТИЯ» · 58 МИЛЬ', null, { pa: 38 }); paperCard(600, 900, 460, 90, pop(t, L(36, .7)), RED, 'БОЛЬШЕ 3 ЧАСОВ', null, { ca: WHITE, pa: 44 }); G(t, 'neutral'); }
  if (id === 37) { ctx.save(); camera(t, 1, 1.08, VO[37].t0, VO[37].t1, 600, 650); nightSea(t, 1, 720); ship(1560, 722, .32, t, { lights: true, rot: .06 }); ship(480, 726, .7, t, { lights: true, flip: true }); seaFront(t, 728, 'night', .5);
    for (let i = 0; i < 8; i++) rocket(t, L(37, .55) + i * .7, 1560 + (hash(i) - .5) * 60, 640); ctx.restore();
    const kz = pop(t, L(37, .15)); if (kz) { paper(560, 260, 520, 240, '#3A2C40', { k: kz, seed: 37 }); ctx.save(); ctx.translate(560, 260); ctx.scale(kz, kz); ctx.fillStyle = '#2A2A36'; ctx.fillRect(-200, 10, 150, 80); ctx.fillStyle = '#555'; ctx.beginPath(); ctx.arc(-120, 50, 10, 0, TAU); ctx.fill(); ctx.fillStyle = '#C9A15A'; ctx.fillRect(-20, 30, 200, 60); ctx.fillStyle = '#E8B48A'; ctx.beginPath(); ctx.arc(10, 20, 26, 0, TAU); ctx.fill(); txt('Z', 80 + 10 * Math.sin(t * 2), -40 - (t * 30 % 40), 54, WHITE); txt('z', 130, -80 - (t * 30 % 40), 40, WHITE); txt('РАЦИЯ ВЫКЛ.', 0, -90, 36, GOLD); ctx.restore(); }
    paperCard(480, 960, 520, 90, pop(t, L(37, .05)), WHITE, '«КАЛИФОРНИАН»', null, { pa: 44 }); paperCard(1400, 330, 460, 90, pop(t, L(37, .6)), WHITE, 'БЕЛЫЕ РАКЕТЫ', null, { pa: 44 }); }
  if (id === 38) { sky(t, 'night'); darken(.3); const a = L(38, .12), b = L(38, .45);
    const bar = (y, f, col, lab, t0) => { const k = pop(t, t0); if (!k) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = INK; ctx.fillRect(206, y - 34, 1200 * f * eo(seg(t, t0, t0 + 1)), 76); ctx.fillStyle = col; ctx.fillRect(200, y - 40, 1200 * f * eo(seg(t, t0, t0 + 1)), 76); ctx.restore(); txt(lab, 230, y, 44, WHITE, { align: 'left', stroke: 6 }); };
    txt('РАССТОЯНИЕ ОТ «ТИТАНИКА»:', 200, 360, 44, WHITE, { stroke: 6, align: 'left' });
    bar(480, 10 / 20, ORNG, '1912: 8–10 МИЛЬ', a); bar(660, 18 / 20, TEAL, '1992: ≈ 18 МИЛЬ', b);
    if (t > VO[38].t0) stamp(t, VO[38].t0, 'ИСТОЧНИКИ РАСХОДЯТСЯ', GOLD, 820, 190); paperCard(820, 870, 760, 100, pop(t, L(38, .75)), WHITE, 'ВСЕХ БЫ НЕ СПАС', null, { pa: 46 }); G(t, 'sly', { mark: '?' }); }
}
function promiseScene(t) { sky(t, 'night'); sea(t, 760, 'night', { calm: true }); crossSection(860, 560, 1300, 300, t, new Array(16).fill(0), { nums: 1 }); darken(.25);
  title(t, VO[39].t0, VO[39].t1 + .3, 'А ТЕПЕРЬ —', 'ОБЕЩАННОЕ!', 860, 160, GOLD); G(t, 'surprise', { bounce: true, mark: '!' }); }
// --- timelapse: 2 h 40 min in 20 s (cross-section)
function sinkModel(m) { // m minutes after 23:40
  const lv = []; for (let k = 0; k < 16; k++) { let v = 0; if (k < 5) v = .92 * eo(seg(m, k * 4, 45 + k * 10)); else v = .95 * seg(m, 55 + (k - 5) * 11, 85 + (k - 5) * 11); lv.push(v); }
  const rot = lerp(0, .09, seg(m, 0, 125)) + lerp(0, .45, eio(seg(m, 125, 150))); const dy = lerp(0, 90, seg(m, 0, 130)) + lerp(0, 200, seg(m, 130, 150)) + lerp(0, 900, eio(seg(m, 150, 160)));
  return { lv, rot, dy, split: eo(seg(m, 148, 156)) };
}
function timelapse(t) {
  const a = PA.timelapse.t0, u = seg(t, a, a + 19.2), m = u * 160;
  sky(t, 'night'); const S = sinkModel(m); const seaY = 640;
  ctx.fillStyle = SEAC.night[1]; ctx.fillRect(0, seaY, W, H - seaY);
  const cx = 900, cy = 520 + S.dy, w = 1400, h = 320;
  if (S.split > 0) { crossSection(cx, cy, w, h, t, S.lv, { rot: S.rot - S.split * .2, clip: [-w, -60] }); ctx.save(); ctx.translate(0, S.split * 220); crossSection(cx, cy, w, h, t, S.lv, { rot: S.rot + S.split * .3, clip: [-60, w] }); ctx.restore(); }
  else crossSection(cx, cy, w, h, t, S.lv, { rot: S.rot });
  // sea in front (translucent so we still see inside)
  ctx.save(); ctx.globalAlpha = .45; ctx.fillStyle = '#0D2C66'; ctx.fillRect(0, seaY, W, H - seaY); ctx.restore(); ctx.strokeStyle = 'rgba(220,240,255,.9)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, seaY + 4 * Math.sin(x / 40 + t * 3)); ctx.stroke();
  // lifeboats rowing away (from 0:45)
  const nb = Math.floor(lerp(0, 18, seg(m, 65, 145))); for (let i = 0; i < nb; i++) { const age = m - (65 + i * 4.4); lifeboat(200 + ((i * 97) % 1500) - age * 1.2 * (i % 2 ? 1 : -.5), seaY + 6, .35, t, 3); }
  particles(t, 'snow', 40);
  // HUD
  clockFace(140, 150, 80, 23 * 60 + 40 + m, 1, hhmm(23 * 60 + 40 + m)); paper(1560, 110, 640, 110, WHITE, { seed: 80 }); txt('ЗАТОПЛЕНО ОТСЕКОВ: ' + S.lv.filter(v => v > .3).length, 1560, 114, 46, INK);
  paper(1560, 230, 640, 90, GOLD, { seed: 81 }); txt('ШЛЮПОК НА ВОДЕ: ' + nb, 1560, 234, 42, INK);
  const f = Math.max(0, 1 - Math.abs(t - (a + 19.3)) / .4); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); }
  if (t > a + 19.5) { txt('2:20', 960, 540, 220, WHITE, { stroke: 14, k: pop(t, a + 19.5) }); }
}
// --- final
function finalScene(t, id) {
  if (id === 40) { ctx.save(); camera(t, 1.08, 1, VO[40].t0, VO[40].t1); nightSea(t, 1, 700); const u = seg(t, VO[40].t0, VO[40].t1); const sp = eo(seg(u, .3, .6));
    ship(900, 700 + lerp(80, 520, eio(seg(u, .55, 1))), 1.1, t, { lights: u < .35, rot: lerp(.25, .7, eo(seg(u, 0, .3))) * (1 - sp * .4), split: sp });
    seaFront(t, 704, 'night', .8); for (let i = 0; i < 30; i++) { const by = 1080 - ((t * 120 + i * 40) % 380); ctx.strokeStyle = 'rgba(200,235,255,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(700 + hash(i) * 500, by, 4 + 6 * hash(i * 3), 0, TAU); ctx.stroke(); } particles(t, 'snow', 50); ctx.restore();
    clockFace(250, 230, 80, 140, pop(t, VO[40].t0), '2:20'); paperCard(1500, 230, 460, 100, pop(t, L(40, .7)), '#BFE9FF', 'ВОДА ≈ 0 °C', null, { pa: 54 }); }
  if (id === 41) { ctx.save(); camera(t, 1, 1.06, VO[41].t0, VO[41].t1); sky(t, 'dawn'); sea(t, 760, 'dawn'); iceberg(1350, 762, .5, t, { under: true }); ship(560, 770, .55, t, { smoke: true, anchorMark: false }); anchor(560 + 220 * .55, 770 - 22, .14, t, 1); seaFront(t, 772, 'dawn', .4); ctx.restore();
    [['ШЛЮПКИ', 'ДЛЯ ВСЕХ', .18, 330], ['РАДИО', '24/7', .38, 820], ['ЛЕДОВЫЙ', 'ПАТРУЛЬ', .55, 1310]].forEach(([a, b, f, x], i) => paperCard(x, 330, 440, 170, pop(t, L(41, f)), [WHITE, GOLD, '#BFE9FF'][i], a, b, { pa: 56, pb: 50, seed: x }));
    title(t, L(41, .75), VO[41].t1 + .2, 'РАБОТАЕТ', '100+ ЛЕТ', 960, 150, GOLD); G(t, 'joy'); }
  if (id === 42) { sky(t, 'predawn'); sea(t, 780, 'predawn', { calm: true }); darken(.2); const C = [['СКОРОСТЬ', 'СРЕДИ ЛЬДА'], ['ТЕЛЕГРАММА', 'НЕ ДОШЛА'], ['НОЧЬ', 'БЕЗ ЛУНЫ'], ['ПЕРЕБОРКИ', 'БЕЗ ВЕРХА'], ['ШЛЮПКИ', 'НА ПОЛОВИНУ']];
    C.forEach(([a, b], i) => { const k = pop(t, L(42, .15 + i * .14)); const x = 330 + (i % 3) * 520 + (i > 2 ? 260 : 0), y = i < 3 ? 400 : 680; paperCard(x, y, 480, 200, k, [WHITE, '#FFF1C9', '#BFE9FF', WHITE, GOLD][i], (i + 1) + '. ' + a, b, { pa: 48, pb: 42, seed: 90 + i, rot: (i % 2 - .5) * .04 }); });
    title(t, VO[42].t0, L(42, .14), 'НЕ ОДНА ОШИБКА', null, 900, 150, RED); G(t, t > L(42, .85) ? 'joy' : 'neutral', { x: 1760, s: .4 }); }
  if (id === 43) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0C2A5A'); g.addColorStop(1, '#02060F'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(160,210,255,.05)'; ctx.beginPath(); ctx.moveTo(300 + i * 280 + 60 * Math.sin(t * .5 + i), 0); ctx.lineTo(420 + i * 280, 0); ctx.lineTo(200 + i * 300, H); ctx.lineTo(100 + i * 300, H); ctx.fill(); }
    ctx.save(); camera(t, 1, 1.12, VO[43].t0, VO[43].t1, 900, 850); ctx.fillStyle = '#2A2A30'; ctx.beginPath(); ctx.moveTo(0, 940); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 930 + 20 * Math.sin(x / 130)); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    ctx.save(); ctx.translate(560, 900); ctx.rotate(.08); ctx.globalAlpha = .9; ship(0, 0, .75, t, { half: 'bow' }); ctx.restore(); ctx.save(); ctx.translate(1250, 950); ctx.rotate(-.18); ship(0, 0, .75, t, { half: 'stern' }); ctx.restore(); ctx.fillStyle = '#2A2A30'; ctx.fillRect(0, 985, W, 200);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(220,240,255,.4)'; ctx.beginPath(); ctx.arc((hash(i) * W + t * 10) % W, (hash(i * 3) * H - t * 20 + H * 10) % H, 2, 0, TAU); ctx.fill(); } ctx.restore();
    paperCard(400, 200, 420, 110, pop(t, L(43, .05)), GOLD, '1985', null, { pa: 70 }); paperCard(1400, 200, 520, 110, pop(t, L(43, .3)), WHITE, '≈ ' + counter(t, L(43, .3), 1.6, 0, 3800) + ' М', null, { pa: 60 }); paperCard(960, 420, 560, 90, pop(t, L(43, .7)), RED, 'ДВЕ ЧАСТИ', null, { ca: WHITE, pa: 50 }); }
}
function ctaScene(t, id) {
  sky(t, 'dawn'); sea(t, 780, 'dawn'); ctx.save(); ctx.translate(1450, 700); ctx.rotate(t * .1); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1600, i * TAU / 16, (i + .45) * TAU / 16); ctx.fill(); } ctx.restore();
  if (id === 44) { const k = pop(t, VO[44].t0); paperCard(700, 200, 900, 150, k, GOLD, 'СКОЛЬКО ЯКОРЕЙ?', 'ПИШИ ЧИСЛО ↓', { pa: 64, pb: 50 }); anchor(1240, 200, .4 * k, t, 1);
    [['А', 'СБАВИТЬ ХОД'], ['Б', 'ТЕЛЕГРАММА «МЕСАБЫ»'], ['В', 'РАЦИЯ «КАЛИФОРНИАНА»']].forEach(([l, s], i) => { const kk = pop(t, L(44, .35 + i * .1)); paperCard(700, 430 + i * 140, 900, 110, kk, WHITE, l + ' — ' + s, null, { pa: 46, seed: 140 + i }); });
    paperCard(700, 900, 900, 90, pop(t, L(44, .85)), '#BFE9FF', 'ОТВЕТ ПРО ЯКОРЯ — В ЗАКРЕПЛЁННОМ', null, { pa: 40 }); G(t, 'sly', { x: 1620, s: .5 }); }
  if (id === 45) { const k = pop(t, VO[45].t0); paper(700, 420, 820, 220, RED, { k, seed: 103 }); txt('ПОДПИШИСЬ', 700, 390, 90, WHITE, { k, stroke: 8 }); txt('PastSpark', 700, 480, 64, GOLD, { k, stroke: 6 }); G(t, 'joy', { x: 1500, s: .55, bounce: true }); }
}
function endCard(t) {
  sky(t, 'dawn'); sea(t, 780, 'dawn'); ctx.fillStyle = 'rgba(20,10,30,.35)'; ctx.fillRect(0, 0, W, H);
  [[520, 470], [1400, 470]].forEach(([x, y], i) => { ctx.save(); ctx.strokeStyle = WHITE; ctx.lineWidth = 6; ctx.setLineDash([20, 12]); ctx.strokeRect(x - 330, y - 186, 660, 372); ctx.restore(); txt(i ? 'ЕЩЁ ТАЙНА' : 'СМОТРИ ДАЛЬШЕ', x, y, 54, WHITE, { stroke: 6 }); });
  txt('PastSpark', 960, 140, 90, GOLD, { stroke: 10 }); gur(t, 960, 1180, .3, { expr: 'joy', talk: false });
  const f = seg(t, DUR - 1, DUR); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- thumbnails ----------
function plate(s, x, y, col = GOLD, px = 150, rot = -.04) { const w = measure(s, px) + 120; paper(x, y, w, px * 1.45, col, { seed: 7, rot }); txt(s, x, y + 6, px, col === RED ? WHITE : INK, { rot, stroke: col === RED ? 8 : 0 }); }
function thumb(k) {
  const t = 2;
  if (k === 'A') { sky(t, 'night'); sea(t, 720, 'night', { mirror: true, calm: true }); iceberg(1080, 722, 1.3, t, { glow: 1, dark: .1, under: true }); ship(150, 728, 1.5, t, { lights: true, smoke: true }); seaFront(t, 726, 'night', .5); gur(t, 1640, 1250, .78, { expr: 'fear', talk: false }); plate('37 СЕКУНД', 640, 170, GOLD, 130); }
  if (k === 'B') { blueprint(t); const lv = Array.from({ length: 16 }, (_, k) => k < 5 ? .85 : k < 7 ? .5 : 0); crossSection(820, 560, 1500, 380, t, lv, { slits: 1, jets: true, hi: [0, 1, 2, 3, 4], rot: .06 }); gur(t, 1680, 1250, .72, { expr: 'surprise', talk: false }); plate('5 ИЗ 16', 600, 170, RED, 150); }
  if (k === 'C') { sky(t, 'night'); sea(t, 700, 'night', { calm: true }); ship(760, 640, 1.3, t, { lights: true, rot: .12 }); seaFront(t, 703, 'night', .55); for (let i = 0; i < 3; i++) lifeboat(300 + i * 420, 760, 1.2, t, [2, 3, 1][i]); gur(t, 1660, 1250, .75, { expr: 'surprise', talk: false }); plate('ШЛЮПОК — НА ПОЛОВИНУ', 760, 170, GOLD, 96); }
}
// ---------- render ----------
function render(t) {
  t_ = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.lineCap = 'butt'; ctx.setLineDash([]);
  if (THUMB) { thumb(THUMB); return; }
  SCENE(t);
  chapterCard(t); progress(t);
  for (const c of CHS) tear(t, CHT[c] - .55);
  tear(t, PA.timelapse.t0 - .55); tear(t, VO[40].t0 - .55); tear(t, VO[44].t0 - .55); tear(t, PA.end.t0 - .55);
  const f = 1 - seg(t, 0, .2); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- events (sound) ----------
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 0; i < LINES.length; i++) ev(0, 'voice', { id: String(i), at: VO[i].t0 });
for (const c of CHS) { ev(CHT[c] - .55, 'tear'); ev(CHT[c] - .1, 'pop'); ev(CHT[c], 'chapter', { name: c }); }
ev(CHT.final, 'chapter', { name: 'final' }); ev(PA.timelapse.t0, 'chapter', { name: 'timelapse' });
[PA.timelapse.t0, VO[40].t0, VO[44].t0, PA.end.t0].forEach(x => ev(x - .55, 'tear'));
ev(.1, 'boom'); ev(.9, 'whoosh'); ev(L(0, .05), 'pop'); ev(L(1, .55), 'pop'); ev(L(2, .05), 'pop'); ev(L(2, .5), 'stamp'); ev(L(3, .1), 'whoosh'); ev(L(3, .45), 'rewind'); ev(L(3, .5), 'pop'); ev(L(4, .2), 'ding');
ev(L(5, .03), 'horn'); ev(L(6, .02), 'slide'); ev(L(6, .3), 'pop'); ev(L(6, .35), 'pop'); ev(L(6, .62), 'stamp'); [.02, .25, .42, .58].forEach(f => ev(L(7, f), 'pop')); ev(L(8, .3), 'whoosh'); ev(L(8, .6), 'pop');
ev(L(9, .2), 'slide'); for (let i = 0; i < 6; i++) ev(L(9, .72) + i * .1, 'clank'); ev(L(10, .05), 'splash'); ev(L(10, .15), 'correct'); ev(L(10, .55), 'splash'); ev(L(10, .6), 'correct');
ev(VO[11].t0, 'pop'); for (let i = 0; i < 2; i++) ev(PA.stamp1.t0 - 1.2 + i * .6, 'clock'); ev(PA.stamp1.t0, 'stamp'); ev(VO[12].t0, 'paper'); ev(L(12, .62), 'whoosh'); ev(L(13, .2), 'buzz');
ev(L(14, .02), 'pop'); for (let i = 0; i < 12; i++) ev(L(14, .5) + i * .12, 'morse'); ev(L(15, .1), 'paper'); ev(L(15, .6), 'stamp'); for (let i = 0; i < 8; i++) ev(VO[15].t0 + i * .12, 'morse');
ev(L(16, .05), 'paper'); ev(L(16, .62), 'whoosh'); ev(L(16, .75), 'rewind'); for (let i = 0; i < 8; i++) ev(VO[16].t0 + i * .12, 'morse');
for (let i = 0; i < 8; i++) ev(VO[17].t0 + i * .12, 'morse'); ev(L(17, .2), 'paper'); ev(L(17, .75), 'stamp'); ev(L(17, .76), 'buzz');
for (let i = 0; i < 20; i++) ev(VO[18].t0 + i * .13, 'paper2'); ev(L(18, .5), 'slide'); ev(L(18, .8), 'pop'); ev(L(19, .02), 'boom'); ev(L(19, .72), 'pop');
ev(L(20, .2), 'pop'); for (let i = 0; i < 3; i++) ev(L(21, .12) + i * .35, 'bell'); ev(L(21, .5), 'ring'); ev(L(21, .55), 'pop');
ev(VO[22].t0, 'pop'); for (let i = 0; i < 3; i++) ev(VO[22].t0 + .5 + i * .2, 'pop'); for (let i = 0; i < 5; i++) ev(PA.timer.t0 + i, 'clock'); ev(PA.timer.t1 - .1, 'correct'); ev(L(23, .35), 'pop');
ev(L(24, .05), 'pop'); ev(L(24, .4), 'crunch'); ev(L(24, .62), 'pop');
ev(L(25, .05), 'pop'); ev(L(26, .2), 'crunch'); ev(L(26, .35), 'splash'); ev(L(26, .68), 'pop'); ev(VO[27].t0, 'splash'); ev(L(27, .7), 'stamp'); ev(L(28, .45), 'pop'); for (let i = 0; i < 8; i++) ev(L(28, .5) + i * .3, 'tick'); ev(L(29, .2), 'splash'); ev(L(29, .62), 'pop');
ev(VO[30].t0, 'pop'); ev(L(30, .1), 'rope'); ev(L(30, .7), 'splash'); ev(L(30, .35), 'pop'); for (let i = 0; i < 20; i++) ev(VO[31].t0 + .1 + i * .06, 'tick'); ev(L(31, .15), 'pop'); ev(L(31, .45), 'pop'); ev(L(31, .7), 'correct');
ev(VO[32].t0, 'stamp'); for (let i = 0; i < 4; i++) ev(PA.pause.t0 + i, 'clock'); ev(VO[33].t0, 'buzz'); ev(VO[34].t0, 'pop'); for (let i = 0; i < 3; i++) ev(VO[34].t0 + .5 + i * .2, 'pop'); for (let i = 0; i < 3; i++) ev(PA.vote.t0 + i, 'clock'); ev(VO[35].t0, 'correct'); ev(L(35, .5), 'pop');
ev(VO[36].t0, 'pop'); for (let i = 0; i < 12; i++) ev(VO[36].t0 + .2 + i * .12, 'morse'); ev(L(36, .3), 'pop'); ev(L(36, .7), 'pop'); ev(L(37, .15), 'pop'); for (let i = 0; i < 8; i++) ev(L(37, .55) + i * .7 + 1, 'pop');
ev(L(38, .05), 'stamp'); ev(L(38, .2), 'slide'); ev(L(38, .5), 'slide'); ev(L(38, .75), 'pop'); ev(VO[39].t0, 'boom');
ev(PA.timelapse.t0, 'riser', { d: 19 }); for (let i = 0; i < 30; i++) ev(PA.timelapse.t0 + 19 * Math.pow(i / 30, .8), 'tick'); ev(PA.timelapse.t0 + 17.2, 'crunch'); ev(PA.timelapse.t0 + 19.3, 'boom'); ev(PA.timelapse.t1 - .3, 'silence', { until: PA.timelapse.t1 + .2 });
ev(L(40, .35), 'crunch'); ev(L(40, .6), 'splash'); ev(L(40, .7), 'pop'); [.18, .38, .55].forEach(f => ev(L(41, f), 'pop')); ev(L(41, .75), 'correct'); for (let i = 0; i < 5; i++) ev(L(42, .15 + i * .14), 'pop'); ev(L(42, .85), 'correct');
ev(L(43, .05), 'pop'); ev(L(43, .3), 'slide'); ev(L(43, .7), 'pop'); ev(VO[44].t0, 'pop'); for (let i = 0; i < 3; i++) ev(L(44, .35 + i * .1), 'pop'); ev(L(44, .85), 'pop'); ev(VO[45].t0, 'stamp');
window.DUR = DUR; window.EV = EV; window.render = render; window.CHAPTERS = Object.fromEntries(Object.entries(CHT)); window.PA = PA; window.VO = VO;
Promise.all([load('gur', '/films/gur/img/gur_key.png'), document.fonts.load('400 60px Russo'), document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { prepGur(); render(0); window.READY = true; });
