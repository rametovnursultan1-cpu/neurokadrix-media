// PastSpark · «Римский бетон: почему он стоит 2000 лет?» · Gur (paper puppet) · 1920x1080 · all art in code. Facts/sources: concrete/plan.md
import { ORDER, DURS, ENV, LINES } from './data.js';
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
for (const id of ORDER) { V(id); if (id === 75) P('timelapse', 14); } P('end', 10);
let tt = .5; const VO = {}, PA = {};
for (const it of PLAN) { const d = it.k === 'vo' ? DURS[it.id] : it.d; it.t0 = tt; it.t1 = tt + d; if (it.k === 'vo') VO[it.id] = it; else PA[it.name] = it; tt += d + (it.k === 'vo' ? .6 : .3); }
const DUR = tt + .3;
const L = (i, f = 0) => VO[i].t0 + DURS[i] * f;
function lineAt(t) { let cur = PLAN[0]; for (const it of PLAN) if (t >= it.t0 - .2) cur = it; return cur; }
const CH = [[0, 'open'], [11, 's1'], [21, 'pan'], [30, 's2'], [42, 's3'], [53, 'rust'], [63, 'lost'], [68, 'pomp'], [74, 'final']];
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
function mix(a, b, f) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], f))).join(',')})`; }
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
function clockFace(x, y, r, mins, k = 1, label) { // mins from 0:00
  if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(6, 8, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); ctx.lineTo(Math.cos(a) * r * .92, Math.sin(a) * r * .92); ctx.stroke(); }
  const ha = (mins / 720) * TAU - Math.PI / 2, ma = (mins / 60) * TAU - Math.PI / 2; ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ha) * r * .5, Math.sin(ha) * r * .5); ctx.stroke(); ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ma) * r * .78, Math.sin(ma) * r * .78); ctx.stroke();
  ctx.restore(); if (label !== undefined) { const s = label ?? hhmm(mins); paper(x, y + r + 46, Math.max(160, measure(s, 44) + 50), 70, GOLD, { k, seed: 33 }); txt(s, x, y + r + 49, 44, INK, { k }); }
}
const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); };
let t_ = 0;
function waves(t, x, y, col = GOLD, n = 3) { for (let i = 0; i < n; i++) { const u = ((t * .8 + i / n) % 1); ctx.strokeStyle = col; ctx.globalAlpha = 1 - u; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, 30 + u * 160, -Math.PI * .85, -Math.PI * .15); ctx.stroke(); ctx.globalAlpha = 1; } }
function glitter(t, x, y, r, t0, n = 40) { const u = t - t0; if (u < 0 || u > 2.5) return; for (let i = 0; i < n; i++) { const a = hash(i) * TAU, v = r * (.3 + hash(i * 3)), px = x + Math.cos(a) * v * eo(u / 1.2), py = y + Math.sin(a) * v * eo(u / 1.2) + 120 * u * u; ctx.save(); ctx.translate(px, py); ctx.rotate(u * 6 + i); ctx.globalAlpha = clamp(1.4 - u * .6); ctx.fillStyle = [GOLD, WHITE, ORNG][i % 3]; ctx.fillRect(-7, -3, 14, 6); ctx.restore(); } }
function darken(a) { ctx.fillStyle = `rgba(4,8,30,${a})`; ctx.fillRect(0, 0, W, H); }
function camera(t, z0 = 1, z1 = 1.06, a = 0, b = 1, cx = 960, cy = 540) { const z = lerp(z0, z1, eio(seg(t, a, b))); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
// ================= POMPEII world =================
const ASH = '#8E8A86', ASH2 = '#5E5A58', PUM = '#C9C2B4', ROOF = '#C2553A', WALL = '#F1D9A8', WALL2 = '#E2BE82', GRASS = '#5FAE4E', GRASS2 = '#3F8A3A', LAVA = '#FF6A2A';
const PAL2 = { ...PAL, ashday: ['#5C5650', '#7E766C', '#A49A8A'], ashnight: ['#140E10', '#2A1C1C', '#4A2A22'], sunset: ['#2A1E4A', '#B8506A', '#FFB070'] };
function sky2(t, p) { if (PAL[p]) return sky(t, p); const c = PAL2[p]; const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, c[0]); g.addColorStop(.65, c[1]); g.addColorStop(1, c[2]); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); }
// eruption column: e 0..1 growth, umbrella 'pine'
function column(x, y, s, t, e, o = {}) {
  if (e <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const hgt = 720 * eo(seg(e, 0, .6)), um = eo(seg(e, .35, 1));
  // stem
  for (let i = 0; i < 26; i++) { const u = i / 26; if (u * 720 > hgt) break; const r = 40 + u * 70 + 12 * Math.sin(t * 3 + i); const wob = 14 * Math.sin(t * 1.5 + i * .7);
    ctx.fillStyle = `rgb(${90 - u * 30},${84 - u * 30},${80 - u * 28})`; ctx.beginPath(); ctx.arc(wob, -u * 720, r, 0, TAU); ctx.fill(); }
  // umbrella (pine crown)
  if (um > 0) for (let i = 0; i < 34; i++) { const a = (i / 34) * Math.PI, rx = (180 + 520 * um) * Math.cos(a) * (o.drift ? 1 + .25 * (i % 3) : 1), ry = -720 - 60 * Math.sin(a) * um - 30 * hash(i);
    const dx = o.drift ? Math.max(0, rx) * .5 * um : 0; ctx.fillStyle = `rgba(${70 + 30 * hash(i)},${64 + 25 * hash(i)},${60 + 20 * hash(i)},.95)`; ctx.beginPath(); ctx.arc(rx + dx + 10 * Math.sin(t + i), ry, (70 + 50 * hash(i * 3)) * (.4 + .6 * um), 0, TAU); ctx.fill(); }
  // lightning inside the cloud
  if (o.bolt && (t * 1.7) % 1 < .08) { ctx.strokeStyle = '#FFF2A8'; ctx.lineWidth = 6; ctx.beginPath(); let px = -100 + 200 * hash(Math.floor(t * 1.7)), py = -760; ctx.moveTo(px, py); for (let i = 0; i < 6; i++) { px += (hash(i + Math.floor(t)) - .5) * 80; py += 50; ctx.lineTo(px, py); } ctx.stroke(); }
  ctx.restore();
}
function volcano(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const burn = o.burn ?? 0;
  if (o.glow) { const g = ctx.createRadialGradient(0, -520, 20, 0, -520, 400); g.addColorStop(0, `rgba(255,120,40,${.6 * o.glow})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(-500, -900, 1000, 800); }
  ctx.fillStyle = mix(GRASS2, '#4A403A', burn); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-760, 0); ctx.quadraticCurveTo(-420, -260, -150, -520); ctx.lineTo(-60, -555); ctx.lineTo(60, -550); ctx.lineTo(150, -515); ctx.quadraticCurveTo(430, -250, 760, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = mix(GRASS, '#6A5E54', burn); ctx.beginPath(); ctx.moveTo(-760, 0); ctx.quadraticCurveTo(-420, -260, -150, -520); ctx.lineTo(-40, -540); ctx.quadraticCurveTo(-200, -260, -260, 0); ctx.closePath(); ctx.fill();
  // vineyards: rows of dots on the lower slopes
  if (!o.noVines) for (let r = 0; r < 5; r++) for (let i = 0; i < 16; i++) { const u = i / 15, yy = -40 - r * 46, xx = lerp(-600 + r * 95, 600 - r * 95, u); ctx.fillStyle = mix('#2E7A32', '#55504A', burn); ctx.beginPath(); ctx.arc(xx, yy, 11, 0, TAU); ctx.fill(); if ((i + r) % 4 === 0 && burn < .3) { ctx.fillStyle = '#7A3A8A'; ctx.beginPath(); ctx.arc(xx + 6, yy + 6, 5, 0, TAU); ctx.fill(); } }
  if (o.smoke) for (let i = 0; i < 6; i++) { const u = (t * .25 + i / 6) % 1; ctx.fillStyle = `rgba(200,200,200,${.35 * (1 - u)})`; ctx.beginPath(); ctx.arc(20 * Math.sin(i), -560 - u * 220, 20 + u * 60, 0, TAU); ctx.fill(); }
  if (o.lava) { ctx.strokeStyle = LAVA; ctx.lineWidth = 10; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 40, -545); ctx.quadraticCurveTo(sx * 140, -380, sx * 200 + 20 * Math.sin(t), -260 * o.lava - 200); ctx.stroke(); } }
  ctx.restore();
}
function house(x, y, w, h, t, o = {}) { // Roman house, base at y
  const dmg = o.dmg ?? 0; ctx.save(); ctx.translate(x, y); if (o.shake) ctx.translate(o.shake * Math.sin(t * 50 + x), 0);
  ctx.fillStyle = o.col ?? WALL; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(-w / 2, -h * .25, w, h * .25);
  // door + windows
  ctx.fillStyle = '#5A3A22'; ctx.beginPath(); ctx.roundRect(-w * .12, -h * .55, w * .24, h * .55, [w * .12, w * .12, 0, 0]); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.lit ? '#FFD27A' : '#3A2A22'; for (const sx of [-.33, .33]) { ctx.fillRect(sx * w - 14, -h * .78, 28, 22); ctx.strokeRect(sx * w - 14, -h * .78, 28, 22); }
  // roof (collapses with dmg)
  ctx.save(); ctx.translate(0, -h); ctx.rotate(dmg * (hash(x) - .5) * .9); ctx.translate(0, dmg * h * .45);
  if (dmg < 1) { ctx.fillStyle = ROOF; ctx.beginPath(); ctx.moveTo(-w / 2 - 18, 0); ctx.lineTo(0, -h * .32); ctx.lineTo(w / 2 + 18, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(80,20,10,.4)'; ctx.lineWidth = 2; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-w / 2 + i * w / 6, 0); ctx.lineTo(0, -h * .32); ctx.stroke(); } }
  ctx.restore();
  if (o.crack) { ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(w * .2, -h); for (let i = 1; i <= 5; i++) ctx.lineTo(w * .2 + (i % 2 ? 14 : -10), -h + i * h * .14 * o.crack); ctx.stroke(); }
  if (o.sign) { ctx.fillStyle = '#B23A2A'; ctx.font = '700 22px Montserrat'; ctx.textAlign = 'center'; ctx.fillText(o.sign, 0, -h * .9); }
  ctx.restore();
}
function temple(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.shake) ctx.translate(o.shake * Math.sin(t * 47), 0); ctx.fillStyle = '#F4ECDA'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.rect(-200, -30, 400, 30); ctx.fill(); ctx.stroke(); for (let i = 0; i < 6; i++) { const cx = -170 + i * 68; ctx.beginPath(); ctx.rect(cx - 14, -250, 28, 220); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.rect(-210, -282, 420, 32); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-220, -282); ctx.lineTo(0, -370); ctx.lineTo(220, -282); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (o.broken) { ctx.fillStyle = PUM; ctx.beginPath(); ctx.moveTo(60, -282); ctx.lineTo(220, -282); ctx.lineTo(160, -250); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function town(t, y0, o = {}) { // skyline of the city
  const lay = [[110, 150, 170], [300, 190, 210], [520, 150, 160], [1130, 170, 190], [1330, 210, 230], [1560, 160, 180], [1780, 200, 200]];
  lay.forEach(([x, w, h], i) => house(x, y0, w, h, t, { dmg: o.dmg ? clamp(o.dmg * 1.6 - hash(i) * .6) : 0, lit: o.lit, shake: o.shake, col: i % 2 ? WALL : WALL2, crack: o.crack }));
  temple(830, y0, .95, t, { shake: o.shake, broken: o.crack });
}
function ground(t, y0, col = '#B89A6A') { ctx.fillStyle = col; ctx.fillRect(-200, y0, W + 400, H - y0 + 200); ctx.strokeStyle = 'rgba(60,40,20,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-50, y0); ctx.lineTo(W + 50, y0); ctx.stroke(); }
function pumiceLayer(y0, hpx, t) { if (hpx <= 0) return; ctx.fillStyle = PUM; ctx.beginPath(); ctx.moveTo(-50, H + 50); for (let x = -50; x <= W + 50; x += 40) ctx.lineTo(x, y0 - hpx + 6 * Math.sin(x / 70) + 3 * hash(x)); ctx.lineTo(W + 50, H + 50); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8E8676'; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 120; i++) { const x = hash(i) * W, yy = y0 - hpx * hash(i * 3) + 10; if (yy > y0 + 10) continue; ctx.fillStyle = 'rgba(120,112,100,.5)'; ctx.beginPath(); ctx.arc(x, yy, 3 + 4 * hash(i * 7), 0, TAU); ctx.fill(); } }
function pumiceFall(t, n = 90, a = 1) { for (let i = 0; i < n; i++) { const sp = 260 + 260 * hash(i * 3), x = (hash(i) * W * 1.1 + t * 40) % (W + 100) - 50, y = (hash(i * 7) * H + t * sp) % (H + 40) - 20; ctx.fillStyle = `rgba(${150 + 60 * hash(i)},${145 + 55 * hash(i)},${135 + 50 * hash(i)},${a * (.55 + .4 * hash(i * 5))})`; ctx.beginPath(); ctx.ellipse(x, y, 4 + 6 * hash(i * 11), 3 + 5 * hash(i * 13), hash(i) * 3, 0, TAU); ctx.fill(); } }
function ashHaze(a) { ctx.fillStyle = `rgba(70,62,56,${a})`; ctx.fillRect(0, 0, W, H); }
function amphora(x, y, s, t, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(.06 * Math.sin(t * 2));
  if (glow) { ctx.fillStyle = `rgba(255,201,60,${.28 * glow})`; ctx.beginPath(); ctx.arc(0, -10, 190, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#C8683A'; ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-30, -150); ctx.lineTo(30, -150); ctx.lineTo(26, -110); ctx.quadraticCurveTo(110, -70, 80, 40); ctx.quadraticCurveTo(50, 130, 0, 170); ctx.quadraticCurveTo(-50, 130, -80, 40); ctx.quadraticCurveTo(-110, -70, -26, -110); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 12; ctx.strokeStyle = INK; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 26, -135); ctx.quadraticCurveTo(sd * 95, -150, sd * 62, -70); ctx.stroke(); }
  ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-82, -10); ctx.quadraticCurveTo(0, 10, 82, -10); ctx.stroke(); ctx.restore();
}
function galley(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y + 4 * Math.sin(t * 2 + x)); ctx.rotate(.02 * Math.sin(t * 1.5 + x)); ctx.scale(o.flip ? -s : s, s);
  ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 6; for (let i = 0; i < 9; i++) { const a = .5 + .35 * Math.sin(t * 4 + i * .3); ctx.beginPath(); ctx.moveTo(-180 + i * 42, -6); ctx.lineTo(-200 + i * 42 - Math.cos(a) * 40, 60 * Math.sin(a) + 20); ctx.stroke(); }
  ctx.fillStyle = '#8A5A34'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-250, -40); ctx.lineTo(240, -40); ctx.quadraticCurveTo(300, -60, 310, -110); ctx.quadraticCurveTo(290, 10, 200, 20); ctx.lineTo(-200, 20); ctx.quadraticCurveTo(-260, 10, -280, -80); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = RED; ctx.fillRect(-240, -32, 470, 10); ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, -280); ctx.stroke();
  ctx.fillStyle = '#F2E2C0'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-110, -260); ctx.quadraticCurveTo(0, -240 + 12 * Math.sin(t * 2), 110, -260); ctx.lineTo(100, -90); ctx.quadraticCurveTo(0, -110, -100, -90); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (o.amph) amphora(160, -70, .22, t, 1);
  ctx.restore();
}
function waterBand(t, y0, col1 = '#2C7FC8', col2 = '#1A5A9A') { const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, col1); g.addColorStop(1, col2); ctx.fillStyle = g; ctx.fillRect(-200, y0, W + 400, H - y0 + 200); for (let r = 0; r < 5; r++) { ctx.strokeStyle = `rgba(255,255,255,${.15 + r * .04})`; ctx.lineWidth = 3; ctx.beginPath(); for (let x = -50; x <= W + 50; x += 30) ctx.lineTo(x, y0 + 16 + r * r * 10 + 5 * Math.sin(x / 70 + t * (1 + r * .3))); ctx.stroke(); } }
function surge(x, y, s, t, u) { // rolling pyroclastic cloud, front at x
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 40; i++) { const px = -hash(i) * 900, py = -hash(i * 3) * 320 * (1 - px / -1800), r = 70 + 90 * hash(i * 5); const roll = t * 2 + i;
    const g = ctx.createRadialGradient(px, py, 5, px, py, r); g.addColorStop(0, `rgba(${200 + 40 * hash(i)},${110 + 40 * hash(i)},60,.95)`); g.addColorStop(.6, 'rgba(90,70,60,.95)'); g.addColorStop(1, 'rgba(60,50,46,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px + 12 * Math.cos(roll), py + 8 * Math.sin(roll), r, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function mapBay(t, o = {}) { // simple Bay of Naples
  ctx.fillStyle = '#1F6DB8'; ctx.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 26; i++) { const x = (hash(i) * W + t * 15) % W, y = hash(i * 3) * H; ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 20, y - 6, x + 40, y); ctx.stroke(); }
  const LANDP = [[-50, -50], [W + 50, -50], [W + 50, 1130], [1500, 1130], [1380, 980], [1160, 900], [1080, 800], [1010, 640], [820, 520], [640, 470], [500, 420], [360, 470], [260, 560], [130, 600], [-50, 560]];
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); LANDP.forEach(([a, b], i) => i ? ctx.lineTo(a + 8, b + 10) : ctx.moveTo(a + 8, b + 10)); ctx.fill();
  ctx.fillStyle = '#E8D9A8'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); LANDP.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fill(); ctx.stroke();
  // Vesuvius
  ctx.fillStyle = o.burn ? '#6A5E54' : GRASS2; ctx.beginPath(); ctx.moveTo(800, 420); ctx.lineTo(880, 300); ctx.lineTo(930, 300); ctx.lineTo(1010, 420); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (o.col) column(905, 300, .32, t, o.col, { drift: true });
  const pts = { pomp: [1040, 690, 'ПОМПЕИ'], herc: [640, 485, 'ГЕРКУЛАНУМ'], mis: [150, 590, 'МИЗЕН'], stab: [1150, 860, 'СТАБИИ'], nea: [470, 395, 'НЕАПОЛЬ'] };
  for (const [k, [x, y, n]] of Object.entries(pts)) { if (o.only && !o.only.includes(k)) continue; const hi = o.hi === k; ctx.fillStyle = hi ? RED : INK; ctx.beginPath(); ctx.arc(x, y, hi ? 16 + 4 * Math.sin(t * 6) : 11, 0, TAU); ctx.fill(); paper(x + (k === 'mis' ? 60 : 0), y - 56, measure(n, 38) + 40, 60, hi ? GOLD : WHITE, { seed: x, line: true }); txt(n, x + (k === 'mis' ? 60 : 0), y - 53, 38, INK); }
  return pts;
}
function arrowLine(pts, u, col = GOLD, w = 9) { let tot = 0; const L2 = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L2.push(d); tot += d; }
  let rem = tot * clamp(u); ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash([22, 14]); ctx.beginPath(); ctx.moveTo(...pts[0]); let hx = pts[0][0], hy = pts[0][1], ang = 0;
  for (let i = 1; i < pts.length && rem > 0; i++) { const f = Math.min(1, rem / L2[i - 1]); hx = lerp(pts[i - 1][0], pts[i][0], f); hy = lerp(pts[i - 1][1], pts[i][1], f); ang = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]); ctx.lineTo(hx, hy); rem -= L2[i - 1]; }
  ctx.stroke(); ctx.setLineDash([]); if (u > 0) { ctx.translate(hx, hy); ctx.rotate(ang); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(-16, -20); ctx.lineTo(-16, 20); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function torch(x, y, t) { ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 70); ctx.stroke(); const g = ctx.createRadialGradient(x, y - 85, 4, x, y - 85, 140); g.addColorStop(0, 'rgba(255,200,90,.55)'); g.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - 140, y - 225, 280, 280);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = [ORNG, GOLD, '#FFF2B0'][i]; ctx.beginPath(); ctx.ellipse(x + 3 * Math.sin(t * 12 + i), y - 85 - i * 4, 16 - i * 4, 28 - i * 7, 0, 0, TAU); ctx.fill(); } }
function runner(x, y, s, t, o = {}) { person(x, y, s, t, { walk: true, hat: 'none', col: o.col ?? ['#8A3A2A', '#2F5A8A', '#6A5A2A', '#3A6A4A'][Math.abs(Math.round(x)) % 4], skin: '#D9A070', flip: o.flip, ph: x * .01, wave: o.wave }); if (o.bag) { ctx.fillStyle = '#A88A5A'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x + (o.flip ? 30 : -30) * s, y - 110 * s, 22 * s, 28 * s, 0, 0, TAU); ctx.fill(); ctx.stroke(); } }
function scrollCard(x, y, k, lines, o = {}) { if (!k) return; const w = o.w ?? 620, h = o.h ?? 260; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -.02); ctx.scale(k, k); ctx.fillStyle = '#F3DFA8'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.fill(); ctx.stroke();
  for (const sd of [-1, 1]) { ctx.fillStyle = '#C8A060'; ctx.beginPath(); ctx.roundRect(-w / 2 - 22, sd * h / 2 - 22, w + 44, 44, 22); ctx.fill(); ctx.stroke(); }
  lines.forEach((s, i) => txt(s, 0, -h / 2 + 70 + i * 64, fit(s, w - 70, o.px ?? 46), i === 0 ? INK : '#7A3A10', { f: i === 0 ? 'Russo' : 'Montserrat', w: 800 })); ctx.restore(); }
function wallGraffito(t, k) { // plaster wall with charcoal inscription
  ctx.fillStyle = '#E9D3A6'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(150,110,60,${.05 + .08 * hash(i)})`; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 3) * H, 30 + 80 * hash(i * 5), 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#B5452E'; ctx.fillRect(0, 860, W, 220); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 860); ctx.lineTo(W, 860); ctx.stroke();
  const s = 'XVI K NOV', n = Math.floor(s.length * clamp(k)); ctx.save(); ctx.translate(700, 500); ctx.rotate(-.04); ctx.font = '400 150px Russo'; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(30,24,20,.85)'; ctx.fillText(s.slice(0, n), -420, 0); ctx.restore(); }
function hourglass(x, y, r, n, t) { // progress: mosaic 3x3, n tiles set
  ctx.save(); ctx.translate(x, y); const sz = r * 2 / 3, cols = [ORNG, GOLD, RED, TEAL, WHITE, GOLD, RED, ORNG, TEAL];
  for (let i = 0; i < 9; i++) { const cx = -r + (i % 3) * sz, cy = -r + Math.floor(i / 3) * sz; ctx.fillStyle = i < n ? cols[i] : 'rgba(255,255,255,.12)'; ctx.fillRect(cx + 3, cy + 3, sz - 6, sz - 6); ctx.strokeStyle = i < n ? INK : 'rgba(255,255,255,.4)'; ctx.lineWidth = 3; ctx.setLineDash(i < n ? [] : [5, 4]); ctx.strokeRect(cx + 3, cy + 3, sz - 6, sz - 6); ctx.setLineDash([]); }
  if (n >= 9) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, r * .34, 0, TAU); ctx.fill(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(0, 0, r * .26, 0, TAU); ctx.fill(); }
  ctx.restore(); }
function castFigure(x, y, s, k, col = '#ECE6DA') { // crouching silhouette (plaster cast), respectful and simple
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = k; ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(-120, -60, 46, 42, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-80, -70); ctx.quadraticCurveTo(40, -150, 160, -70); ctx.quadraticCurveTo(200, -20, 150, 0); ctx.lineTo(-90, 0); ctx.quadraticCurveTo(-110, -30, -80, -70); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; ctx.restore(); }
function horse(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const ph = t * 10; ctx.fillStyle = '#6A4A32'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, -110, 110, 45, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(80, -130); ctx.lineTo(150, -210); ctx.lineTo(185, -195); ctx.lineTo(120, -105); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 14; ctx.strokeStyle = '#5A3A22'; for (let i = 0; i < 4; i++) { const a = Math.sin(ph + i * 1.6) * .5; const bx = -70 + i * 46; ctx.beginPath(); ctx.moveTo(bx, -80); ctx.lineTo(bx + Math.sin(a) * 50, -10); ctx.stroke(); } ctx.restore(); }
function bigNum(s, x, y, px, col = GOLD, k = 1) { txt(s, x, y, px, col, { stroke: 12, k }); }

// ---------- HUD ----------
const CHS = ['s1', 'pan', 's2', 's3', 'rust', 'lost', 'pomp', 'final'];
function progress(t) { return; }
//   paper(100, 96, 160, 160, 'rgba(14,24,60,.85)', { seed: 3, line: false }); hourglass(100, 96, 62, n, t); if (t >= L(40, .85)) glitter(t, 100, 96, 260, L(40, .85)); }
function chapterActive(t) { for (const c of CHS) if (t > CHT[c] - .1 && t < CHT[c] + 2.9) return true; return false; }
const CHN = { s1: ['СЕКРЕТ №1', 'ВУЛКАНИЧЕСКИЙ ПЕПЕЛ'], pan: ['ПАНТЕОН', 'КУПОЛ БЕЗ ЖЕЛЕЗА'], s2: ['СЕКРЕТ №2', 'ГОРЯЧИЙ ЗАМЕС'], s3: ['СЕКРЕТ №3', 'МОРСКАЯ ВОДА'], rust: ['А НАШ БЕТОН?', 'ВРАГ ВНУТРИ'], lost: ['РЕЦЕПТ', 'ПОТЕРЯН?'], pomp: ['ПОМПЕИ', 'КАПСУЛА ВРЕМЕНИ'], final: ['ОБЕЩАННОЕ', 'ТРЕЩИНА ЛЕЧИТ СЕБЯ'] };
function chapterCard(t) { for (const [c, [a, b]] of Object.entries(CHN)) { const t0 = CHT[c] - .1, k = pop(t, t0, t0 + 2.6, .4); if (!k) continue; paper(960, 150, Math.max(measure(a, 70), measure(b, 64)) + 120, 180, WHITE, { k, rot: -.02, seed: 9 }); txt(a, 960, 118, 70, INK, { k, rot: -.02 }); txt(b, 960, 190, 64, RED, { k, rot: -.02 }); } }
const GX = 1720, GY = 1175, GS = .44;
const G = (t, expr, o = {}) => gur(t, o.x ?? GX, o.y ?? (o.prop ? 1045 : GY), o.s ?? GS, { expr, ...o });
const u_ = (t, i) => seg(t, VO[i].t0, VO[i].t1);


// ---------- concrete scenes (16.12) ----------
const CONC = '#BDB5A8', CONC2 = '#8E877C', LIMEW = '#FFFDF0', RUST = '#B4501E', STEEL = '#5A6270', SEA1 = '#2A7FC9', CALC = '#EAF7FF';
const SC = { day: 'day', noon: 'noon', dawn: 'dawn', dusk: 'dusk', night: 'night' };
function bg(t, p = 'day', g = '#C8A878', y = 880) { sky2(t, p); ground(t, y, g); }
function cam(t, id, z = 1.05) { camera(t, 1, z, VO[id].t0, VO[id].t1 + .5); }
// Pantheon facade + dome, base at y
function pantheon(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 5;
  // drum + dome
  ctx.fillStyle = '#D9C9A8'; ctx.fillRect(-300, -420, 600, 420); ctx.strokeRect(-300, -420, 600, 420);
  ctx.fillStyle = '#E8DCC0'; ctx.beginPath(); ctx.arc(0, -420, 300, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(60,40,20,.25)'; ctx.lineWidth = 3; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.arc(0, -420, 300, Math.PI + i * .12, TAU - i * .12); ctx.stroke(); }
  ctx.fillStyle = INK; ctx.fillRect(-36, -722, 72, 10);
  // portico
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillStyle = '#F4ECDA'; ctx.beginPath(); ctx.moveTo(-380, -360); ctx.lineTo(0, -520); ctx.lineTo(380, -360); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillRect(-380, -360, 760, 40); ctx.strokeRect(-380, -360, 760, 40);
  for (let i = 0; i < 8; i++) { const cx = -340 + i * 97; ctx.fillStyle = '#F4ECDA'; ctx.fillRect(cx - 22, -320, 44, 300); ctx.strokeRect(cx - 22, -320, 44, 300); ctx.fillStyle = 'rgba(120,90,60,.25)'; ctx.fillRect(cx - 8, -310, 6, 280); }
  ctx.fillStyle = '#E0D4B8'; ctx.fillRect(-400, -20, 800, 20); ctx.strokeRect(-400, -20, 800, 20);
  if (o.cross) { ctx.strokeStyle = GOLD; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -830); ctx.lineTo(0, -730); ctx.moveTo(-34, -800); ctx.lineTo(34, -800); ctx.stroke(); }
  ctx.restore(); }
// cross-section of the dome: layers = show material gradient, dims = show 43 m arrows, thick = wall thickness labels
function domeCut(x, y, R, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.lineWidth = 5; ctx.strokeStyle = INK;
  ctx.fillStyle = '#F2E6CC'; ctx.beginPath(); ctx.arc(0, -R, R, Math.PI, TAU); ctx.fill(); ctx.fillRect(-R, -R, 2 * R, R); // interior
  const th0 = R * .16, th1 = R * .035; // wall thickness bottom/top (≈6.4 m vs 1.2 m of 43 m)
  const L = o.layers ?? 0; const cols = ['#7A6A5A', '#9A8A76', '#B8A68C', '#D8C8A6', '#EFE2C4'];
  for (let i = 0; i < 5; i++) { const a0 = Math.PI + i * Math.PI / 10, a1 = Math.PI + (i + 1) * Math.PI / 10; const b0 = TAU - (i + 1) * Math.PI / 10, b1 = TAU - i * Math.PI / 10;
    for (const [s0, s1] of [[a0, a1], [b0, b1]]) { const f = (i + .5) / 5, th = lerp(th0, th1, f); ctx.fillStyle = L > 0 ? mix('#C9BFAE', cols[i], clamp(L)) : '#C9BFAE'; ctx.beginPath(); ctx.arc(0, -R, R + th, s0, s1); ctx.arc(0, -R, R, s1, s0, true); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
  ctx.fillStyle = '#C9BFAE'; ctx.fillRect(-R - th0, -R, th0, R); ctx.fillRect(R, -R, th0, R); ctx.strokeRect(-R - th0, -R, th0, R); ctx.strokeRect(R, -R, th0, R);
  // oculus gap
  ctx.fillStyle = o.sky ?? '#9FDCFF'; ctx.fillRect(-R * .1, -2 * R - th1 - 4, R * .2, th1 + 8);
  if (o.sphere) { ctx.setLineDash([14, 10]); ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -R, R * clamp(o.sphere), 0, TAU); ctx.stroke(); ctx.setLineDash([]); }
  if (o.beam) { const a = .25 * Math.sin(t * .4); ctx.fillStyle = 'rgba(255,240,180,.35)'; ctx.beginPath(); ctx.moveTo(-R * .1, -2 * R); ctx.lineTo(R * .1, -2 * R); ctx.lineTo(R * .1 + R * 1.6 * Math.sin(a + .3), 0); ctx.lineTo(-R * .1 + R * 1.6 * Math.sin(a + .3) - 60, 0); ctx.closePath(); ctx.fill(); }
  if (o.rain) for (let i = 0; i < 30; i++) { const yy = -2 * R + ((t * 500 + hash(i) * 2 * R) % (2 * R)); ctx.strokeStyle = 'rgba(120,170,230,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-R * .08 + hash(i * 3) * R * .16, yy); ctx.lineTo(-R * .08 + hash(i * 3) * R * .16 - 4, yy + 20); ctx.stroke(); }
  ctx.restore(); }
function dimArrow(x1, y1, x2, y2, label, k = 1, col = RED) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); const a = Math.atan2(y2 - y1, x2 - x1);
  for (const [px, py, aa] of [[x1, y1, a + Math.PI], [x2, y2, a]]) { ctx.save(); ctx.translate(px, py); ctx.rotate(aa); ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-22, -16); ctx.lineTo(-22, 16); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore(); paperCard((x1 + x2) / 2, (y1 + y2) / 2, measure(label, 54) + 60, 84, k, WHITE, label, null, { pa: 54, seed: x1 }); }
// micro view of concrete: o.clast, crack (0..1 opening), water (0..1 how far down), heal (0..1), cryst (0..1), dissolve (0..1 clast shrink), hot (0..1 glow)
const CRK = [[0, -1.05], [-.08, -.7], [.06, -.42], [-.04, -.12], [.05, .2], [-.06, .5], [.04, .78], [-.02, 1.05]];
function micro(cx, cy, r, t, o = {}) { ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(10, 14, r + 18, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
  ctx.fillStyle = o.bg ?? '#B3AB9E'; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  for (let i = 0; i < 46; i++) { const a = hash(i) * TAU, d = Math.sqrt(hash(i * 3)) * r, px = Math.cos(a) * d, py = Math.sin(a) * d, rr = r * (.05 + .07 * hash(i * 5)); if (Math.abs(px) < r * .14) continue; ctx.fillStyle = ['#7E766A', '#948A7A', '#6A6256', '#A89E8C'][i % 4]; ctx.beginPath(); for (let k = 0; k < 7; k++) { const aa = k * TAU / 7, q = rr * (.7 + .4 * hash(i * 7 + k)); ctx.lineTo(px + Math.cos(aa) * q, py + Math.sin(aa) * q); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2; ctx.stroke(); }
  // pores for seawater crystals
  if (o.cryst !== undefined) for (let i = 0; i < 9; i++) { const px = (hash(i * 13) - .5) * r * 1.5, py = (hash(i * 17) - .5) * r * 1.5; ctx.fillStyle = o.sea ? 'rgba(40,120,200,.7)' : '#5A544C'; ctx.beginPath(); ctx.arc(px, py, r * .07, 0, TAU); ctx.fill();
    const n = Math.round(10 * clamp(o.cryst)); for (let k = 0; k < n; k++) { const aa = k * TAU / 10 + i; ctx.strokeStyle = k % 2 ? '#F4F0FF' : '#BFE9FF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(aa) * r * .16, py + Math.sin(aa) * r * .16); ctx.stroke(); } }
  // ash particles (dissolving in seawater)
  if (o.ash !== undefined) for (let i = 0; i < 18; i++) { const px = (hash(i * 19) - .5) * r * 1.6, py = (hash(i * 23) - .5) * r * 1.6, k = 1 - clamp(o.ash * 1.3 - hash(i) * .3); if (k <= 0) continue; ctx.fillStyle = '#3A3436'; ctx.beginPath(); ctx.arc(px, py, r * .035 * k, 0, TAU); ctx.fill(); }
  // lime clasts
  if (o.clast !== false) { const cl = [[0, -.1, .17], [-.55, .4, .1], [.5, -.5, .09], [.45, .55, .08]]; cl.forEach(([a, b, s], i) => { const sh = i === 0 ? 1 - .55 * clamp(o.dissolve ?? 0) : 1; ctx.fillStyle = LIMEW; ctx.strokeStyle = '#D8D2C0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(a * r, b * r, s * r * sh, s * r * .8 * sh, .4, 0, TAU); ctx.fill(); ctx.stroke();
    if (o.hot) { ctx.fillStyle = `rgba(255,140,40,${.6 * o.hot * (.7 + .3 * Math.sin(t * 8 + i))})`; ctx.beginPath(); ctx.ellipse(a * r, b * r, s * r * 1.4, s * r * 1.2, .4, 0, TAU); ctx.fill(); } }); }
  // crack
  const cw = r * .07 * clamp(o.crack ?? 0) * (1 - .95 * clamp(o.heal ?? 0));
  if ((o.crack ?? 0) > 0) { const pts = CRK.map(([a, b]) => [a * r, b * r]); ctx.fillStyle = '#2A2420'; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a - cw, b) : ctx.moveTo(a - cw, b)); for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i][0] + cw, pts[i][1]); ctx.closePath(); ctx.fill();
    const wf = clamp(o.water ?? 0); if (wf > 0 && cw > 1) { ctx.save(); ctx.beginPath(); ctx.rect(-r, -r, 2 * r, 2 * r * wf); ctx.clip(); ctx.fillStyle = 'rgba(70,160,240,.9)'; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a - cw * .7, b) : ctx.moveTo(a - cw * .7, b)); for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i][0] + cw * .7, pts[i][1]); ctx.closePath(); ctx.fill(); ctx.restore(); }
    const hl = clamp(o.heal ?? 0); if (hl > 0) { for (let i = 0; i < 40; i++) { const f = hash(i * 3), seg2 = Math.min(pts.length - 2, Math.floor(f * (pts.length - 1))), u2 = f * (pts.length - 1) - seg2; const px = lerp(pts[seg2][0], pts[seg2 + 1][0], u2), py = lerp(pts[seg2][1], pts[seg2 + 1][1], u2); const k = clamp(hl * 1.5 - Math.abs(py / r) * .5); if (k <= 0) continue; ctx.fillStyle = i % 2 ? CALC : '#FFFFFF'; ctx.save(); ctx.translate(px, py); ctx.rotate(i); ctx.beginPath(); ctx.moveTo(0, -12 * k); ctx.lineTo(9 * k, 0); ctx.lineTo(0, 12 * k); ctx.lineTo(-9 * k, 0); ctx.closePath(); ctx.fill(); ctx.restore(); } } }
  ctx.restore();
  ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, r - 22, Math.PI * 1.1, Math.PI * 1.4); ctx.stroke();
  ctx.restore(); }
function block(x, y, w, h, t, o = {}) { // modern concrete block cross-section with rebar; rust (0..1), cracks (0..1), fall (0..1)
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = CONC; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(90,80,70,.35)'; ctx.beginPath(); ctx.arc((hash(i) - .5) * w * .9, (hash(i * 3) - .5) * h * .9, 4 + 8 * hash(i * 5), 0, TAU); ctx.fill(); }
  const rr = o.rust ?? 0, bars = o.bars ?? 3; for (let i = 0; i < bars; i++) { const bx = -w / 2 + w * (i + 1) / (bars + 1), by = h * .22, R = 22 * (1 + 1.0 * rr); if (rr > 0) { ctx.fillStyle = RUST; ctx.beginPath(); ctx.arc(bx, by, R, 0, TAU); ctx.fill(); } ctx.fillStyle = STEEL; ctx.beginPath(); ctx.arc(bx, by, 22 * (1 - .3 * rr), 0, TAU); ctx.fill(); ctx.stroke();
    const c = clamp(o.cracks ?? 0); if (c > 0) { ctx.strokeStyle = '#2A2420'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx, by + R); ctx.lineTo(bx + 20, by + R + (h / 2 - by - R) * c); ctx.moveTo(bx - R, by); ctx.lineTo(bx - R - 60 * c, by - 50 * c); ctx.stroke(); ctx.strokeStyle = INK; } }
  if (o.drops) for (let i = 0; i < 14; i++) { const u = ((t * .5 + hash(i)) % 1); ctx.fillStyle = i % 3 ? 'rgba(70,160,240,.9)' : '#FFFFFF'; ctx.beginPath(); ctx.arc((hash(i * 7) - .5) * w * .9, h / 2 - u * h * .35, 8, 0, TAU); ctx.fill(); }
  const fl = clamp(o.fall ?? 0); if (fl > 0) for (let i = 0; i < 5; i++) { const px = -w / 2 + w * (i + .5) / 5, py = h / 2 + fl * fl * 300 * (1 + hash(i)); ctx.fillStyle = CONC2; ctx.save(); ctx.translate(px, py); ctx.rotate(fl * 3 * (hash(i) - .5)); ctx.fillRect(-30, -18, 60, 36); ctx.strokeRect(-30, -18, 60, 36); ctx.restore(); }
  ctx.restore(); }
function pier(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = o.modern ? '#A8A49C' : '#9C907C'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-220, -320); ctx.lineTo(220, -320); ctx.lineTo(260, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 24; i++) { ctx.fillStyle = 'rgba(60,50,40,.3)'; ctx.beginPath(); ctx.arc((hash(i) - .5) * 400, -hash(i * 3) * 300, 6 + 10 * hash(i * 5), 0, TAU); ctx.fill(); }
  if (o.modern) { const c = o.decay ?? 1; ctx.fillStyle = '#4A4038'; ctx.beginPath(); ctx.moveTo(-120, -320); ctx.lineTo(-40, -320 + 140 * c); ctx.lineTo(60, -320); ctx.fill(); ctx.strokeStyle = RUST; ctx.lineWidth = 12; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-100 + i * 70, -320 + 40); ctx.lineTo(-90 + i * 70 + 20 * c, -320 - 60 * c); ctx.stroke(); } ctx.strokeStyle = 'rgba(180,80,30,.6)'; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-180 + i * 110, -260); ctx.lineTo(-180 + i * 110, -100); ctx.stroke(); } }
  if (o.glow) { ctx.strokeStyle = `rgba(255,220,120,${.5 + .3 * Math.sin(t * 4)})`; ctx.lineWidth = 14; ctx.strokeRect(-240, -330, 480, 330); }
  ctx.restore(); }
function bucket(x, y, s, col, label, k = 1, o = {}) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#8A5A3A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-90, -140); ctx.lineTo(90, -140); ctx.lineTo(70, 0); ctx.lineTo(-70, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -140, 90, 26, 0, 0, TAU); ctx.fill(); ctx.stroke();
  if (o.lumps) for (let i = 0; i < 7; i++) { ctx.fillStyle = LIMEW; ctx.beginPath(); ctx.arc(-60 + i * 20, -150 - 14 * hash(i), 16, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.restore(); if (label) paperCard(x, y + 70 * s, measure(label, 40) + 50, 70, k, WHITE, label, null, { pa: 40, seed: x }); }
function steam(t, x, y, n = 8, a = 1, spread = 120) { for (let i = 0; i < n; i++) { const u = ((t * .6 + hash(i)) % 1); ctx.fillStyle = `rgba(255,255,255,${a * .5 * (1 - u)})`; ctx.beginPath(); ctx.arc(x + (hash(i * 3) - .5) * spread + 30 * Math.sin(t * 2 + i), y - u * 260, 20 + u * 50, 0, TAU); ctx.fill(); } }
function trough(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#7A4E2E'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-300, -120); ctx.lineTo(300, -120); ctx.lineTo(260, 0); ctx.lineTo(-260, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.col ?? '#A89E8E'; ctx.beginPath(); ctx.ellipse(0, -120, 290, 30, 0, 0, TAU); ctx.fill(); ctx.stroke();
  if (o.lumps) for (let i = 0; i < 9; i++) { ctx.fillStyle = LIMEW; ctx.beginPath(); ctx.arc(-220 + i * 55, -126 + 6 * Math.sin(t * 3 + i), 14, 0, TAU); ctx.fill(); }
  ctx.restore(); if (o.steam) steam(t, x, y - 140 * s, 10, o.steam, 400 * s); }
function sackP(x, y, s, label, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#C8B08A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(-100, -120, -50, -170); ctx.lineTo(50, -170); ctx.quadraticCurveTo(100, -120, 80, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6A5A4A'; ctx.fillRect(-52, -182, 104, 22); if (label) { txt(label, 0, -80, fit(label, 150, 38), INK); } ctx.restore(); }
function bars(x, y, items, k, maxH = 420) { // items [label, value(0..1), col]
  items.forEach(([lab, v, col], i) => { const bx = x + i * 260, h = maxH * v * eo(clamp(k * 1.4 - i * .3)); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(bx - 80, y - h, 160, h); ctx.strokeRect(bx - 80, y - h, 160, h); paperCard(bx, y + 60, measure(lab, 40) + 50, 70, clamp(k * 3), WHITE, lab, null, { pa: 40, seed: bx }); }); }
function hbar(x, y, w, k, col, label, val) { ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x, y - 40, w, 80); ctx.fillStyle = col; ctx.fillRect(x, y - 40, w * eo(k), 80); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(x, y - 40, w, 80); txt(label, x - 30, y + 4, 46, WHITE, { align: 'right', stroke: 8 }); if (val) txt(val, x + w * eo(k) - 20, y + 4, 44, INK, { align: 'right' }); }
function scientist(x, y, s, t, o = {}) { person(x, y, s, t, { hat: 'none', col: '#F4F4F4', skin: o.skin ?? '#E8B48A', point: o.point, wave: o.wave, flip: o.flip }); ctx.fillStyle = INK; ctx.fillRect(x - 14 * s, y - 158 * s, 28 * s, 6 * s); }
function labRoom(t) { sky(t, 'noon'); ctx.fillStyle = '#E4EEF2'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#C8D6DC'; ctx.fillRect(0, 760, W, 320); ctx.fillStyle = '#9AB0BA'; ctx.fillRect(0, 740, W, 24); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#BFE3F2'; ctx.fillRect(140 + i * 440, 120, 300, 260); ctx.strokeStyle = '#8AA4B0'; ctx.lineWidth = 8; ctx.strokeRect(140 + i * 440, 120, 300, 260); } }
function microscope(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#3A4A5A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(-90, -20, 180, 20); ctx.strokeRect(-90, -20, 180, 20); ctx.save(); ctx.rotate(-.35); ctx.fillRect(-20, -240, 40, 220); ctx.strokeRect(-20, -240, 40, 220); ctx.fillRect(-30, -270, 60, 40); ctx.restore(); ctx.fillRect(-60, -110, 120, 14); ctx.restore(); }
function arch(x, y, s, t, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#D8C4A0'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-260, -260); ctx.arc(0, -260, 260, Math.PI, TAU); ctx.lineTo(260, 0); ctx.lineTo(150, 0); ctx.lineTo(150, -260); ctx.arc(0, -260, 150, 0, Math.PI, true); ctx.lineTo(-150, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 150, -260 + Math.sin(a) * 150); ctx.lineTo(Math.cos(a) * 260, -260 + Math.sin(a) * 260); ctx.stroke(); }
  if (k > 0) for (let i = 0; i < 7; i++) { const a = Math.PI + (i + .5) * Math.PI / 7, r = 205, px = Math.cos(a) * r, py = -260 + Math.sin(a) * r, ta = a + Math.PI / 2; const p = .5 + .5 * Math.sin(t * 5 - i); ctx.save(); ctx.translate(px, py); ctx.rotate(ta); ctx.fillStyle = RED; ctx.globalAlpha = k; ctx.beginPath(); ctx.moveTo(30 + 10 * p, 0); ctx.lineTo(-10, -18); ctx.lineTo(-10, 18); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore(); }
function mapMed(t, u = 0, o = {}) { ctx.fillStyle = '#1F6DB8'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { const x = (hash(i) * W + t * 15) % W, y = hash(i * 3) * H; ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 20, y - 6, x + 40, y); ctx.stroke(); }
  const land = (pts) => { ctx.fillStyle = '#E8D9A8'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fill(); ctx.stroke(); };
  land([[-50, -50], [W + 50, -50], [W + 50, 420], [1500, 380], [1300, 330], [1100, 380], [960, 300], [820, 330], [700, 250], [560, 300], [430, 200], [300, 260], [-50, 240]]); // north coast
  land([[560, 300], [640, 420], [720, 560], [800, 640], [760, 680], [690, 600], [600, 470], [520, 360]]); // Italy boot (simplified)
  land([[-50, 820], [500, 780], [900, 860], [1300, 900], [1600, 840], [1700, 700], [1760, 520], [W + 50, 480], [W + 50, H + 50], [-50, H + 50]]); // Africa + Levant
  const P1 = [640, 520], P2 = [1720, 640]; const k1 = o.k ?? 1;
  ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(...P1, 16, 0, TAU); ctx.fill(); paperCard(P1[0] - 40, P1[1] - 70, 330, 64, k1, GOLD, 'ПОЦЦУОЛИ', null, { pa: 38, seed: 3 });
  ctx.beginPath(); ctx.arc(...P2, 16, 0, TAU); ctx.fill(); paperCard(P2[0] - 120, P2[1] - 70, 330, 64, k1, WHITE, 'КЕСАРИЯ', null, { pa: 38, seed: 4 });
  if (u > 0) { arrowLine([[680, 560], [900, 720], [1300, 760], [1680, 660]], u, GOLD, 10); for (let i = 0; i < 4; i++) { const f = ((t * .08 + i / 4) % 1) * clamp(u * 1.5); const px = lerp(700, 1660, f), py = 640 + 140 * Math.sin(f * Math.PI); galley(px, py, .22, t, {}); } } }
function harbour(t, k = 1) { sky(t, 'day'); waterBand(t, 620, SEA1, '#1B5FA6'); ctx.fillStyle = '#9C907C'; ctx.strokeStyle = INK; ctx.lineWidth = 5; const n = Math.round(7 * clamp(k)); for (let i = 0; i < n; i++) { const x = 200 + i * 200, y = 820 - Math.sin(i / 6 * Math.PI) * 160; ctx.fillRect(x - 90, y - 60, 180, 110); ctx.strokeRect(x - 90, y - 60, 180, 110); }
  ctx.fillStyle = '#E8D9A8'; ctx.fillRect(0, 920, W, 200); ctx.strokeRect(-10, 920, W + 20, 200); house(160, 940, 200, 150, t, {}); temple(520, 940, .6, t, {}); }
function factory(t, k = 1) { sky(t, 'dusk'); ground(t, 900, '#6A6A6A'); ctx.fillStyle = '#5A5A62'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(500, 560, 900, 340); ctx.strokeRect(500, 560, 900, 340); for (let i = 0; i < 3; i++) { ctx.fillRect(620 + i * 260, 260, 80, 300); ctx.strokeRect(620 + i * 260, 260, 80, 300); for (let j = 0; j < 9; j++) { const u = ((t * .4 + j / 9) % 1); ctx.fillStyle = `rgba(90,90,100,${.7 * (1 - u)})`; ctx.beginPath(); ctx.arc(660 + i * 260 + u * 160 + 20 * Math.sin(t + j), 250 - u * 280, 30 + u * 70, 0, TAU); ctx.fill(); } ctx.fillStyle = '#5A5A62'; } }
function castle(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#A8A090'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(-300, -300, 600, 300); ctx.strokeRect(-300, -300, 600, 300); for (const tx of [-340, 260]) { ctx.fillRect(tx, -440, 80, 440); ctx.strokeRect(tx, -440, 80, 440); for (let i = 0; i < 3; i++) { ctx.fillRect(tx + i * 30 - 4, -470, 20, 30); ctx.strokeRect(tx + i * 30 - 4, -470, 20, 30); } } for (let i = 0; i < 10; i++) { ctx.fillRect(-290 + i * 60, -330, 30, 30); ctx.strokeRect(-290 + i * 60, -330, 30, 30); }
  ctx.strokeStyle = 'rgba(60,50,40,.35)'; ctx.lineWidth = 3; for (let r = 0; r < 8; r++) { ctx.beginPath(); ctx.moveTo(-300, -r * 38); ctx.lineTo(300, -r * 38); ctx.stroke(); } ctx.fillStyle = '#3A2A1A'; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-60, -110); ctx.arc(0, -110, 60, Math.PI, TAU); ctx.lineTo(60, 0); ctx.fill(); ctx.restore(); }
function capsule(x, y, w, h, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = 'rgba(190,230,255,.9)'; ctx.lineWidth = 14; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.stroke(); ctx.fillStyle = 'rgba(190,230,255,.15)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-w / 2 + 80, -h / 2 + 40); ctx.lineTo(-w / 2 + 300, -h / 2 + 40); ctx.stroke(); ctx.restore(); }
function piles(x, y, t) { for (let i = 0; i < 3; i++) { const px = x + i * 230, col = ['#8E8A86', '#E8E2D2', '#B8A27A'][i]; ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px - 100, y); ctx.quadraticCurveTo(px, y - 170, px + 100, y); ctx.closePath(); ctx.fill(); ctx.stroke(); if (i === 1) for (let j = 0; j < 8; j++) { ctx.fillStyle = LIMEW; ctx.beginPath(); ctx.arc(px - 60 + j * 17, y - 30 - 50 * hash(j), 12, 0, TAU); ctx.fill(); ctx.stroke(); } } }
function hammer(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); ctx.fillStyle = '#8A5A3A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(-10, -20, 20, 220); ctx.strokeRect(-10, -20, 20, 220); ctx.fillStyle = '#6A6A7A'; ctx.fillRect(-60, -60, 120, 60); ctx.strokeRect(-60, -60, 120, 60); ctx.restore(); }
function thermo(x, y, h, v, k = 1, label) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = WHITE; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-30, -h, 60, h, 30); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 30, 52, 0, TAU); ctx.fillStyle = RED; ctx.fill(); ctx.stroke(); ctx.fillStyle = RED; ctx.fillRect(-14, -h * clamp(v) + 10, 28, h * clamp(v) + 10); ctx.restore(); if (label) paperCard(x, y + 130, measure(label, 40) + 50, 70, k, GOLD, label, null, { pa: 40, seed: x }); }
function check(x, y, s, col = GRN, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = col; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-15, 45); ctx.lineTo(70, -60); ctx.stroke(); ctx.restore(); }
function cross(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = RED; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-55, -55); ctx.lineTo(55, 55); ctx.moveTo(55, -55); ctx.lineTo(-55, 55); ctx.stroke(); ctx.restore(); }
function cave(t) { const g = ctx.createRadialGradient(960, 600, 100, 960, 600, 1100); g.addColorStop(0, '#6A4A32'); g.addColorStop(1, '#1A100A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#2A1A10'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 300); ctx.quadraticCurveTo(1500, 80, 960, 120); ctx.quadraticCurveTo(400, 80, 0, 320); ctx.closePath(); ctx.fill(); torch(300, 900, t); torch(1620, 900, t); ground(t, 960, '#4A3424'); }
function quote(x, y, k, a, b, o = {}) { scrollCard(x, y, k, b ? [a, b] : [a], { w: o.w ?? 900, h: o.h ?? 220 }); }
const GOAT = (t, e, o) => G(t, e, o);
function S(t, id) { const u = u_(t, id), Lp = f => L(id, f);
  switch (id) {
    case 0: { sky(t, 'day'); ground(t, 900, '#C8A878'); cam(t, 0, 1.08); pantheon(960, 900, 1, t); title(t, VO[0].t0 - .3, VO[0].t1, '1 900 ЛЕТ', 'И ВСЁ ЕЩЁ СТОИТ', 960, 150); const k = pop(t, Lp(.35)); if (k) { ctx.save(); ctx.translate(1560, 560); ctx.scale(k, k); ctx.strokeStyle = STEEL; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(120, 0); ctx.stroke(); ctx.restore(); cross(1560, 560, 1.4, k); paperCard(1560, 700, 400, 80, k, WHITE, 'НИ ОДНОГО ПРУТА', null, { pa: 40 }); } return; }
    case 1: { sky(t, 'dusk'); waterBand(t, 700, '#2A5AA8', '#142E68'); cam(t, 1); pier(700, 800, 1.2, t, { glow: u > .6 }); pier(1300, 820, .8, t, { glow: u > .6 }); for (let i = 0; i < 3; i++) { const w = (t * .8 + i / 3) % 1; ctx.fillStyle = `rgba(255,255,255,${.7 * (1 - w)})`; ctx.beginPath(); ctx.ellipse(700 + 240, 720, 60 + w * 120, 30 + w * 70, 0, Math.PI, TAU); ctx.fill(); }
      paperCard(420, 180, 560, 140, pop(t, Lp(.05)), GOLD, counter(t, Lp(.1), 2.2, 0, 2000) + ' ЛЕТ', 'ВОЛНЫ БЬЮТ', { pa: 72, pb: 40 }); paperCard(1400, 200, 560, 120, pop(t, Lp(.65)), WHITE, '«ТОЛЬКО КРЕПНУТ»', null, { pa: 50 }); return; }
    case 2: { sky(t, 'day'); waterBand(t, 700, SEA1, '#1B5FA6'); pier(900, 820, 1.4, t, { modern: true, decay: u }); for (let i = 0; i < 4; i++) { const f = seg(u, .3 + i * .1, .7 + i * .1); if (f > 0 && f < 1) { ctx.fillStyle = CONC2; ctx.fillRect(700 + i * 90, 450 + f * f * 400, 40, 30); } }
      paperCard(960, 160, 760, 130, pop(t, Lp(.05)), RED, 'СОВРЕМЕННЫЙ ПРИЧАЛ', 'НЕСКОЛЬКО ДЕСЯТКОВ ЛЕТ', { ca: WHITE, cb: GOLD, pa: 56, pb: 40 }); G(t, 'fear'); return; }
    case 3: { sky(t, 'dawn'); ground(t, 880, '#C8A878'); person(500, 980, 1.6, t, { hat: 'none', col: '#C8402A', skin: '#D9A070' }); txt('VS', 960, 640, 140, RED, { stroke: 12, k: pop(t, Lp(.2)) }); scientist(1400, 980, 1.6, t, {}); ctx.fillStyle = '#2A3A4A'; ctx.fillRect(1460, 820, 160, 100); ctx.fillStyle = '#8AD0FF'; ctx.fillRect(1470, 830, 140, 80);
      paperCard(500, 300, 420, 90, pop(t, Lp(.05)), WHITE, 'САНДАЛИИ', null, { pa: 44 }); paperCard(1400, 300, 420, 90, pop(t, Lp(.25)), WHITE, 'КОМПЬЮТЕРЫ', null, { pa: 44 }); title(t, Lp(.6), 1e9, '3 СЕКРЕТА', 'РИМСКОГО БЕТОНА', 960, 150); return; }
    case 4: { sky(t, 'night'); darken(.2); const lp = (t * .25) % 1; micro(700, 560, 360, t, { crack: 1, water: lp * 2, heal: seg(lp, .4, .9) }); paperCard(1400, 330, 640, 160, pop(t, Lp(.05)), GOLD, 'В ФИНАЛЕ', 'ТРЕЩИНА ЛЕЧИТ СЕБЯ', { pa: 64, pb: 44 }); paperCard(1400, 560, 520, 110, pop(t, Lp(.55)), WHITE, '2 НЕДЕЛИ → 20 СЕК', null, { pa: 46 }); G(t, 'sly', { x: 1640, s: .36 }); return; }
    case 5: { cave(t); gur(t, 960, 1180, .62, { expr: 'joy' }); paperCard(400, 220, 520, 120, pop(t, Lp(.55)), GOLD, 'ПЕЩЕРА', '0 ГВОЗДЕЙ', { pa: 60, pb: 44 }); return; }
    case 6: { sky(t, 'noon'); ground(t, 880, '#C8A878'); const h = 420 * eo(u); ctx.fillStyle = '#8A5A3A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(560, 880 - 460, 30, 460); ctx.fillRect(1010, 880 - 460, 30, 460); ctx.fillStyle = CONC; ctx.fillRect(590, 880 - h, 420, h); ctx.strokeRect(590, 880 - h, 420, h);
      const p = 1100 + 60 * Math.sin(t * 2); person(p, 980, 1.3, t, { hat: 'none', col: '#2F5A8A', skin: '#D9A070', point: true }); ctx.save(); ctx.translate(p - 60, 700); ctx.rotate(-.8); ctx.fillStyle = '#7A5A3A'; ctx.fillRect(-40, -50, 80, 100); ctx.strokeRect(-40, -50, 80, 100); ctx.restore(); ctx.fillStyle = CONC; ctx.beginPath(); ctx.moveTo(1010, 690); ctx.quadraticCurveTo(900, 640 + 40 * Math.sin(t * 6), 820, 880 - h); ctx.lineTo(860, 880 - h); ctx.quadraticCurveTo(930, 680, 1030, 700); ctx.fill();
      paperCard(800, 200, 600, 120, pop(t, Lp(.1)), GOLD, 'ЖИДКИЙ КАМЕНЬ', null, { pa: 60 }); G(t, 'surprise'); return; }
    case 7: { sky(t, 'day'); ground(t, 900, '#C8A878'); const it = [['СТЕНЫ', () => { ctx.fillStyle = CONC; ctx.fillRect(-120, -160, 240, 160); ctx.strokeRect(-120, -160, 240, 160); }], ['МОСТЫ', () => arch(0, 0, .45, t, 0)], ['КУПОЛА', () => pantheon(0, 0, .32, t)], ['ПОРТЫ', () => pier(0, 0, .45, t)]];
      it.forEach(([lab, fn], i) => { const k = pop(t, Lp(.2 + i * .12)); if (!k) return; ctx.save(); ctx.translate(300 + i * 440, 860); ctx.scale(k, k); ctx.strokeStyle = INK; ctx.lineWidth = 5; fn(); ctx.restore(); paperCard(300 + i * 440, 960, 300, 80, k, WHITE, lab, null, { pa: 44, seed: i }); }); title(t, Lp(.0), 1e9, 'РИМСКИЙ БЕТОН', null, 960, 170); return; }
    case 8: { sky(t, 'dawn'); bars(700, 880, [['РИМСКИЙ', .45, '#C8B48A'], ['НАШ', .95, '#8A9AAA']], seg(t, Lp(.3), Lp(.8)), 560); paperCard(1400, 300, 620, 130, pop(t, Lp(.05)), WHITE, 'ЧЕСТНО:', 'НЕ ПРОЧНЕЕ НАШЕГО', { pa: 56, pb: 44 }); paperCard(1400, 480, 420, 90, pop(t, Lp(.6)), GOLD, 'НА СЖАТИЕ', null, { pa: 46 }); G(t, 'neutral', { x: 1700 }); return; }
    case 9: { sky(t, 'day'); waterBand(t, 760, SEA1, '#1B5FA6'); hbar(560, 380, 1100, seg(t, Lp(.25), Lp(.5)) * .12, RED, 'НАШ В МОРЕ', 'ДЕСЯТИЛЕТИЯ'); hbar(560, 560, 1100, seg(t, Lp(.6), Lp(.95)), '#4FB06A', 'РИМСКИЙ', 'ВЕКА'); title(t, Lp(0), 1e9, 'ЗАТО ДОЛГОВЕЧНЕЕ', null, 960, 160, GRN); return; }
    case 10: { sky2(t, 'sunset'); volcano(960, 1000, .7, t, { smoke: true }); darken(.25); ['?', '?', '?'].forEach((s, i) => { const k = pop(t, Lp(.1 + i * .1)); paper(560 + i * 400, 560, 300, 300, i === 0 && u > .5 ? GOLD : WHITE, { k, seed: 30 + i }); txt(i === 0 && u > .5 ? '1' : s, 560 + i * 400, 570, 180, INK, { k }); }); title(t, Lp(0), 1e9, 'ТРИ СЕКРЕТА', null, 960, 160); return; }
    case 11: { mapBay(t, { only: ['nea', 'mis'] }); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(300, 520, 18 + 5 * Math.sin(t * 6), 0, TAU); ctx.fill(); paperCard(330, 445, 330, 70, pop(t, Lp(.3)), GOLD, 'ПОЦЦУОЛИ', null, { pa: 40 }); paperCard(1400, 300, 560, 130, pop(t, Lp(.6)), WHITE, 'РИМЛЯНЕ:', 'ПУТЕОЛЫ', { pa: 50, pb: 60 }); return; }
    case 12: { sky2(t, 'sunset'); volcano(520, 900, .55, t, { smoke: true }); ground(t, 900, '#6A625A'); pumiceLayer(900, 40, t); const k1 = pop(t, Lp(.45)), k2 = pop(t, Lp(.55)), k3 = pop(t, Lp(.75)); sackP(1000, 860, 1, 'ПЕПЕЛ', k1); txt('+', 1170, 760, 120, GOLD, { stroke: 10, k: k2 }); bucket(1340, 860, 1, LIMEW, 'ИЗВЕСТЬ', k2); txt('=', 1510, 760, 120, GOLD, { stroke: 10, k: k3 }); if (k3) { ctx.save(); ctx.translate(1700, 800); ctx.scale(k3, k3); ctx.fillStyle = CONC2; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(-90, -90, 180, 150); ctx.strokeRect(-90, -90, 180, 150); ctx.restore(); paperCard(1700, 960, 220, 70, k3, GOLD, 'КАМЕНЬ', null, { pa: 40 }); } return; }
    case 13: { sky(t, 'dawn'); ground(t, 900, '#C8A878'); sackP(700, 880, 1.8, 'PULVIS', 1); const k = pop(t, Lp(.55)); paperCard(1300, 400, 720, 160, pop(t, Lp(.05)), WHITE, 'ПУТЕОЛАНСКИЙ', 'ПОРОШОК', { pa: 62, pb: 54 }); paperCard(1300, 640, 600, 130, k, GOLD, '→ ПУЦЦОЛАНА', null, { pa: 70 }); return; }
    case 14: { sky(t, 'day'); ground(t, 880, '#C8A878'); house(1550, 900, 420, 320, t, {}); person(600, 980, 1.6, t, { hat: 'none', col: '#E8E0CC', skin: '#D9A070', roll: true }); scrollCard(1100, 360, pop(t, Lp(.4)), ['ВИТРУВИЙ', '«ДЕСЯТЬ КНИГ ОБ АРХИТЕКТУРЕ»'], { w: 840, h: 220 }); paperCard(600, 180, 440, 90, pop(t, Lp(.05)), GOLD, '≈ 25 Г. ДО Н. Э.', null, { pa: 44 }); return; }
    case 15: { if (u < .5) { mapBay(t, { only: ['nea'] }); [[200, 560, 'БАЙИ'], [905, 300, 'ВЕЗУВИЙ']].forEach(([x, y, n], i) => { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(x, y, 14, 0, TAU); ctx.fill(); paperCard(x + 40, y - 60, measure(n, 38) + 50, 64, pop(t, Lp(.05 + i * .2)), GOLD, n, null, { pa: 38, seed: i }); }); }
      else { sky(t, 'day'); waterBand(t, 650, SEA1, '#1B5FA6'); const h = eo(seg(u, .5, 1)); pier(960, 900, 1.1 * (.3 + .7 * h), t, {}); quote(960, 200, pop(t, Lp(.55)), 'ВИТРУВИЙ: «ПИРСЫ В МОРЕ', 'ТВЕРДЕЮТ ПОД ВОДОЙ»'); } return; }
    case 17: { sky(t, 'night'); darken(.1); const els = [['Ca', GOLD], ['Si', '#8AD0FF'], ['Al', '#C8C8D8']]; const j = eo(seg(u, .3, .8)); els.forEach(([s, col], i) => { const x = lerp(400 + i * 560, 760 + i * 200, j), y = 520; paper(x, y, 200, 200, col, { seed: i }); txt(s, x, y + 6, 100, INK); }); if (j >= 1) { ctx.strokeStyle = GOLD; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(760, 520); ctx.lineTo(1160, 520); ctx.stroke(); }
      for (let i = 0; i < 6; i++) { const w = ((t * .7 + i / 6) % 1); ctx.fillStyle = '#4AA0F0'; ctx.beginPath(); ctx.arc(700 + i * 100, 820 - Math.abs(Math.sin(w * Math.PI)) * 160, 18, 0, TAU); ctx.fill(); } paperCard(960, 180, 720, 120, pop(t, Lp(.7)), GRN, 'КЛЕЙ, КОТОРЫЙ НЕ БОИТСЯ ВОДЫ', null, { ca: WHITE, pa: 46 }); return; }
    case 18: { sky(t, 'dawn'); ground(t, 880, '#C8A878'); person(560, 980, 1.6, t, { hat: 'none', col: '#7A2A3A', skin: '#D9A070', roll: true }); for (let i = 0; i < 6; i++) { ctx.fillStyle = ['#C8402A', '#2F5A8A', '#6A5A2A'][i % 3]; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.fillRect(950 + i * 90, 600, 80, 280); ctx.strokeRect(950 + i * 90, 600, 80, 280); }
      paperCard(1220, 260, 760, 150, pop(t, Lp(.1)), GOLD, 'ПЛИНИЙ СТАРШИЙ', '«ЕСТЕСТВЕННАЯ ИСТОРИЯ»', { pa: 60, pb: 40 }); return; }
    case 19: { sky(t, 'dusk'); waterBand(t, 700, '#2A5AA8', '#142E68'); pier(960, 820, 1.1, t, { glow: true }); quote(960, 300, pop(t, Lp(.05)), '«ЕДИНАЯ КАМЕННАЯ МАССА…', '…С КАЖДЫМ ДНЁМ КРЕПЧЕ»', { w: 1100, h: 240 }); return; }
    case 20: { sky(t, 'day'); ground(t, 900, '#C8A878'); pantheon(1000, 900, .7 * eo(seg(u, .5, 1)) + .01, t); stamp(t, Lp(.05), 'РЕКЛАМА?', RED, 700, 420); G(t, 'sly'); return; }
    case 21: { sky(t, 'noon'); ground(t, 900, '#C8A878'); town(t, 920, {}); cam(t, 21, 1.1); pantheon(960, 900, .9, t); paperCard(960, 170, 640, 130, pop(t, Lp(.25)), GOLD, 'АДРИАН', '≈ 125 Г. Н. Э.', { pa: 60, pb: 46 }); return; }
    case 22: { sky(t, 'noon'); ctx.fillStyle = '#24304A'; ctx.fillRect(0, 0, W, H); domeCut(960, 1000, 420, t, { sphere: seg(u, .55, 1), beam: true }); dimArrow(540, 1030, 1380, 1030, 'БОЛЬШЕ 43 М', pop(t, Lp(.05))); dimArrow(1450, 1000, 1450, 160, '43 М', pop(t, Lp(.5))); return; }
    case 23: { sky(t, 'dawn'); pantheon(700, 1000, .8, t); paper(1350, 420, 640, 360, GOLD, { k: pop(t, Lp(.05)), seed: 5 }); txt('№1', 1350, 330, 150, RED, { stroke: 10, k: pop(t, Lp(.05)) }); txt('КУПОЛ БЕЗ АРМАТУРЫ', 1350, 470, 44, INK, { k: pop(t, Lp(.05)) }); paperCard(1350, 720, 560, 120, pop(t, Lp(.55)), WHITE, counter(t, Lp(.55), 1.6, 0, 1000) + '+ ЛЕТ', 'НИКТО НЕ ПЕРЕПЛЮНУЛ', { pa: 56, pb: 38 }); G(t, 'surprise', { x: 1780, s: .32 }); return; }
    case 24: { ctx.fillStyle = '#24304A'; ctx.fillRect(0, 0, W, H); domeCut(960, 1020, 420, t, { sky: '#9FDCFF' }); const k1 = pop(t, Lp(.35)), k2 = pop(t, Lp(.7)); dimArrow(470, 960, 540, 960, '6+ М', k1); dimArrow(940, 150, 940, 100, '≈ 1 М', k2); title(t, Lp(0), Lp(.3), 'КАК УДЕРЖАТЬ?', null, 960, 300); return; }
    case 25: { ctx.fillStyle = '#24304A'; ctx.fillRect(0, 0, W, H); domeCut(960, 1020, 420, t, { layers: seg(u, .15, .6) }); paperCard(300, 900, 340, 80, pop(t, Lp(.3)), '#9A8A76', 'ТЯЖЁЛЫЙ КАМЕНЬ', null, { ca: WHITE, pa: 34 }); paperCard(1620, 300, 340, 80, pop(t, Lp(.75)), '#EFE2C4', 'ТУФ И ПЕМЗА', null, { pa: 36 }); arrowLine([[300, 840], [460, 520], [800, 300]], seg(u, .4, .8), GOLD, 10); paperCard(960, 140, 600, 90, pop(t, Lp(.5)), GOLD, 'ВЫШЕ — ЛЕГЧЕ', null, { pa: 48 }); return; }
    case 27: { ctx.fillStyle = '#3A3026'; ctx.fillRect(0, 0, W, H); domeCut(960, 1080, 470, t, { beam: true, rain: u > .65, sky: u > .65 ? '#7A8A9A' : '#BFE9FF' }); paperCard(960, 120, 420, 90, pop(t, Lp(.1)), GOLD, 'ОКУЛЮС', null, { pa: 50 }); paperCard(1600, 500, 360, 80, pop(t, Lp(.7)), '#BFE9FF', '…И ДОЖДЬ', null, { pa: 40 }); G(t, 'sly', { x: 1760, s: .34 }); return; }
    case 28: { sky(t, 'day'); ground(t, 900, '#C8A878'); pantheon(600, 900, .75, t, { cross: true }); paperCard(600, 170, 560, 110, pop(t, Lp(.05)), WHITE, 'ЦЕРКОВЬ С VII ВЕКА', null, { pa: 44 }); const k = pop(t, Lp(.6)); if (k) micro(1360, 560, 280 * k, t, {}); paperCard(1360, 180, 420, 90, k, GOLD, 'СТРАННАЯ ВЕЩЬ', null, { pa: 44 }); return; }
    case 29: { sky(t, 'night'); micro(760, 560, 400, t, {}); for (let i = 0; i < 4; i++) { const k = pop(t, Lp(.05 + i * .06)); const [a, b] = [[0, -.1], [-.55, .4], [.5, -.5], [.45, .55]][i]; ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.globalAlpha = k > 0 ? 1 : 0; ctx.beginPath(); ctx.arc(760 + a * 400, 560 + b * 400, 60, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; } stamp(t, Lp(.3), 'БРАК?', RED, 1450, 380); paperCard(1450, 700, 400, 110, pop(t, Lp(.75)), GOLD, '2023', null, { pa: 70 }); return; }
    case 30: { labRoom(t); scientist(500, 980, 1.6, t, {}); scientist(800, 980, 1.5, t, { flip: true, skin: '#C8906A' }); microscope(1200, 900, 1.2); paperCard(960, 160, 820, 130, pop(t, Lp(.05)), RED, 'СЕКРЕТ №2', 'MIT · КОМАНДА АДМИРА МАСИЧА', { ca: WHITE, cb: GOLD, pa: 56, pb: 40 }); G(t, 'neutral'); return; }
    case 31: { labRoom(t); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(0, 0, W, H); const k = eo(seg(u, 0, .3)); ctx.save(); ctx.translate(760, 560); ctx.scale(k, k); ctx.fillStyle = '#B3AB9E'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-260, -120); ctx.lineTo(180, -200); ctx.lineTo(280, 60); ctx.lineTo(60, 200); ctx.lineTo(-240, 140); ctx.closePath(); ctx.fill(); ctx.stroke(); [[-80, -30, 34], [100, 40, 22], [-150, 80, 18]].forEach(([a, b, r]) => { ctx.fillStyle = LIMEW; ctx.beginPath(); ctx.arc(a, b, r, 0, TAU); ctx.fill(); ctx.stroke(); }); ctx.restore();
      ctx.fillStyle = '#F2C14E'; ctx.fillRect(480, 820, 560, 50); ctx.strokeRect(480, 820, 560, 50); for (let i = 0; i <= 10; i++) { ctx.fillStyle = INK; ctx.fillRect(480 + i * 56, 820, 4, i % 5 ? 20 : 34); } paperCard(1450, 300, 560, 110, pop(t, Lp(.05)), WHITE, 'ПРИВЕРНУМ, ИТАЛИЯ', null, { pa: 44 }); paperCard(1450, 470, 420, 90, pop(t, Lp(.4)), GOLD, '≈ 2 СМ', null, { pa: 54 }); paperCard(1450, 620, 560, 90, pop(t, Lp(.75)), LIMEW, 'БЕЛЫЕ КОМОЧКИ · ММ', null, { pa: 40 }); return; }
    case 32: { sky(t, 'day'); ground(t, 880, '#C8A878'); trough(800, 940, 1, t, { lumps: true }); const p = 800; person(p + 380, 980, 1.4, t, { hat: 'none', col: '#2F5A8A', skin: '#D9A070' }); ctx.save(); ctx.translate(p + 330, 780); ctx.rotate(-.5 + .1 * Math.sin(t * 1.5)); ctx.fillStyle = '#7A5A3A'; ctx.fillRect(-8, 0, 16, 220); ctx.restore(); paperCard(800, 300, 640, 120, pop(t, Lp(.05)), WHITE, 'КАЛЬЦИЙ = ИЗВЕСТЬ', null, { pa: 50 }); stamp(t, Lp(.55), 'ПЛОХО ПЕРЕМЕШАЛИ?', RED, 900, 520); return; }
    case 33: { sky(t, 'night'); micro(700, 560, 380, t, { hot: seg(u, .2, .7) }); thermo(1400, 760, 520, seg(u, .15, .7), pop(t, Lp(.1)), 'ОЧЕНЬ ГОРЯЧО'); G(t, 'surprise', { x: 1760, s: .34 }); return; }
    case 34: { sky(t, 'dawn'); ground(t, 900, '#C8A878'); bucket(560, 860, 1.3, '#F4F0E6', 'ГАШЁНАЯ', pop(t, Lp(.25))); bucket(1160, 860, 1.3, LIMEW, 'НЕГАШЁНАЯ', pop(t, Lp(.5)), { lumps: true }); paperCard(1160, 330, 420, 90, pop(t, Lp(.8)), GOLD, '«КИПЕЛКА»', null, { pa: 54 }); title(t, Lp(0), Lp(.2), 'ОТКУДА ЖАР?', null, 960, 160); G(t, 'sly'); return; }
    case 35: { sky(t, 'dusk'); ground(t, 900, '#8A6A4A'); if (u < .45) { ctx.fillStyle = '#6A4A3A'; ctx.fillRect(760, 560, 400, 340); ctx.strokeRect(760, 560, 400, 340); ctx.fillStyle = '#FF8A3D'; ctx.beginPath(); ctx.arc(960, 800, 90 + 10 * Math.sin(t * 9), Math.PI, TAU); ctx.fill(); paperCard(960, 200, 640, 110, 1, WHITE, 'ОБОЖЖЁННЫЙ ИЗВЕСТНЯК', null, { pa: 46 }); }
      else { bucket(960, 900, 1.6, LIMEW, '', 1, { lumps: true }); const w = seg(u, .5, .65); ctx.fillStyle = '#4AA0F0'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc(1200 - w * 260 + i * 8, 400 + w * 220 + i * 12, 14, 0, TAU); ctx.fill(); } steam(t, 960, 620, 14, seg(u, .6, .7), 300); title(t, Lp(.62), 1e9, 'ПШШШ!', null, 960, 170, RED); thermo(1550, 760, 420, seg(u, .6, 1), 1, ''); } return; }
    case 36: { sky(t, 'day'); ground(t, 880, '#C8A878'); trough(900, 940, 1.1, t, { lumps: true, steam: 1, col: '#C8BFB0' }); person(400, 980, 1.4, t, { hat: 'none', col: '#C8402A', skin: '#D9A070', point: true }); person(1400, 980, 1.4, t, { hat: 'none', col: '#2F8A5A', skin: '#D9A070', flip: true, wave: true });
      title(t, Lp(0), 1e9, 'ГОРЯЧЕЕ СМЕШИВАНИЕ', null, 960, 150); paperCard(500, 420, 420, 90, pop(t, Lp(.45)), GRN, 'БЫСТРЕЕ СХВАТЫВАЕТСЯ', null, { ca: WHITE, pa: 36 }); paperCard(1420, 420, 420, 90, pop(t, Lp(.75)), LIMEW, 'КОМОЧКИ — ЗАПАС', null, { pa: 40 }); return; }
    case 37: { sky(t, 'night'); micro(800, 560, 420, t, { crack: eo(seg(u, .1, .4)), water: seg(u, .5, 1) * .55 }); paperCard(1550, 300, 420, 110, pop(t, Lp(.05)), WHITE, 'ПРОШЛИ ГОДЫ', null, { pa: 46 }); paperCard(1550, 480, 420, 90, pop(t, Lp(.5)), '#8AD0FF', 'ВОДА', null, { pa: 50 }); return; }
    case 38: { sky(t, 'night'); micro(800, 560, 420, t, { crack: 1, water: .55 + u * .45, dissolve: u, heal: seg(u, .3, 1) * .8 }); paperCard(1550, 300, 460, 110, pop(t, Lp(.05)), LIMEW, 'КАЛЬЦИЙ', 'РАСТВОРЯЕТСЯ', { pa: 44, pb: 36 }); paperCard(1550, 500, 460, 110, pop(t, Lp(.55)), '#BFE9FF', 'CaCO3', 'НОВЫЙ КАМЕНЬ', { pa: 60, pb: 36 }); return; }
    case 39: { labRoom(t); for (let i = 0; i < 3; i++) { const x = 560 + i * 400; ctx.fillStyle = CONC; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(x - 90, 560, 180, 260); ctx.strokeRect(x - 90, 560, 180, 260); if (u > .5) { ctx.strokeStyle = '#2A2420'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - 10, 560); ctx.lineTo(x + 15, 680); ctx.lineTo(x - 5, 820); ctx.stroke(); } if (u > .75) { ctx.strokeStyle = '#4AA0F0'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x, 420); ctx.lineTo(x, 560); ctx.stroke(); } }
      paperCard(960, 170, 760, 110, pop(t, Lp(.05)), GOLD, 'ОПЫТ: РИМСКИЙ РЕЦЕПТ', null, { pa: 50 }); return; }
    case 40: { labRoom(t); const d = Math.round(14 * seg(u, .1, .6)); micro(560, 560, 300, t, { crack: 1, water: 1, heal: seg(u, .1, .6) }); micro(1360, 560, 300, t, { crack: 1, water: 1, clast: false }); paperCard(560, 940, 420, 90, pop(t, Lp(.1)), GRN, 'С НЕГАШЁНОЙ', null, { ca: WHITE, pa: 40 }); paperCard(1360, 940, 420, 90, pop(t, Lp(.6)), '#B9A88A', 'БЕЗ НЕЁ', null, { pa: 40 });
      paperCard(960, 120, 360, 90, 1, WHITE, 'ДЕНЬ ' + d, null, { pa: 54 }); if (u > .6) check(560, 560, 1.4, GRN, pop(t, Lp(.6))); if (u > .8) cross(1360, 560, 1.2, pop(t, Lp(.8))); return; }
    case 41: { cave(t); gur(t, 760, 1180, .55, { expr: u < .6 ? 'joy' : 'sly' }); paperCard(1400, 300, 640, 130, pop(t, Lp(.15)), GOLD, 'КАМЕНЬ', 'ЛЕЧИТ САМ СЕБЯ', { pa: 60, pb: 46 }); const k = pop(t, Lp(.8)); if (k) { ctx.save(); ctx.translate(1400, 680); ctx.scale(k, k); ctx.fillStyle = WHITE; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-70, -110, 140, 220, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8A8A9A'; ctx.fillRect(-70, -140, 140, 40); ctx.strokeRect(-70, -140, 140, 40); txt('SAL', 0, 10, 50, INK); ctx.restore(); } return; }
    case 42: { sky(t, 'day'); waterBand(t, 600, SEA1, '#1B5FA6'); cam(t, 42); paperCard(560, 360, 560, 140, pop(t, Lp(.25)), RED, 'НАШЕМУ БЕТОНУ', 'ВРАГ', { ca: WHITE, cb: GOLD, pa: 48, pb: 70 }); paperCard(1360, 360, 560, 140, pop(t, Lp(.65)), GRN, 'РИМСКОМУ', 'СОЮЗНИК', { ca: WHITE, cb: GOLD, pa: 48, pb: 70 }); return; }
    case 43: { sky(t, 'dawn'); waterBand(t, 700, SEA1, '#1B5FA6'); pier(1300, 820, 1, t, {}); scientist(600, 1000, 1.6, t, { point: true, skin: '#F0C8A8' }); ctx.fillStyle = CONC2; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(700, 720, 40, 160); ctx.strokeRect(700, 720, 40, 160);
      paperCard(700, 200, 720, 130, pop(t, Lp(.05)), WHITE, 'МАРИ ДЖЕКСОН', 'УНИВЕРСИТЕТ ЮТЫ', { pa: 56, pb: 42 }); paperCard(1300, 300, 300, 90, pop(t, Lp(.6)), GOLD, '2017', null, { pa: 60 }); return; }
    case 44: { sky(t, 'night'); micro(800, 560, 420, t, { cryst: 0, sea: true, ash: u, clast: false, bg: '#A69E92' }); paperCard(1560, 300, 460, 110, pop(t, Lp(.05)), '#8AD0FF', 'МОРСКАЯ ВОДА', null, { pa: 46 }); paperCard(1560, 480, 460, 110, pop(t, Lp(.5)), '#5A5458', 'ПЕПЕЛ РАСТВОРЯЕТСЯ', null, { ca: WHITE, pa: 34 }); return; }
    case 45: { sky(t, 'night'); micro(800, 560, 420, t, { cryst: seg(u, .05, .8), sea: true, ash: 1, clast: false, bg: '#A69E92' }); paperCard(1560, 300, 480, 130, pop(t, Lp(.2)), '#BFE9FF', 'ТОБЕРМОРИТ', '+ ФИЛЛИПСИТ', { pa: 50, pb: 40 }); paperCard(1560, 500, 460, 90, pop(t, Lp(.7)), GRN, 'УКРЕПЛЯЮТ', null, { ca: WHITE, pa: 46 }); return; }
    case 46: { labRoom(t); thermo(500, 760, 400, .25, pop(t, Lp(.2)), '20°'); cross(800, 560, 1.2, pop(t, Lp(.45))); paperCard(800, 300, 440, 90, pop(t, Lp(.35)), WHITE, 'В ЛАБОРАТОРИИ', null, { pa: 42 }); const k = pop(t, Lp(.7)); paperCard(1400, 300, 440, 90, k, GOLD, 'В РИМСКОМ ПИРСЕ', null, { pa: 42 }); if (k) { pier(1400, 900, .8, t, { glow: true }); check(1400, 560, 1.3, GRN, k); } return; }
    case 47: { sky(t, 'dusk'); waterBand(t, 760, '#2A5AA8', '#142E68'); quote(700, 320, pop(t, Lp(.05)), '«С КАЖДЫМ ДНЁМ', 'ВСЁ КРЕПЧЕ»', { w: 800 }); check(1200, 320, 1.2, GRN, pop(t, Lp(.3))); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 16; const g = seg(u, .45, 1); ctx.beginPath(); for (let i = 0; i <= 40 * g; i++) { const x = 500 + i * 22, y = 680 - i * i * .1; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); paperCard(1500, 600, 420, 90, pop(t, Lp(.6)), WHITE, 'СО ВРЕМЕНЕМ', null, { pa: 46 }); return; }
    case 48: { mapMed(t, 0, { k: pop(t, Lp(.3)) }); paperCard(1300, 160, 640, 130, pop(t, Lp(.45)), GOLD, 'ЦАРЬ ИРОД', 'КЕСАРИЯ ПРИМОРСКАЯ', { pa: 56, pb: 40 }); return; }
    case 49: { harbour(t, seg(u, 0, .9)); galley(1500, 600, .6, t, {}); paperCard(1300, 180, 620, 130, pop(t, Lp(.05)), WHITE, 'СЕБАСТОС', 'В ЧЕСТЬ АВГУСТА', { pa: 60, pb: 40 }); paperCard(400, 180, 420, 110, pop(t, Lp(.55)), GOLD, '≈ 10 ЛЕТ', null, { pa: 56 }); return; }
    case 50: { mapMed(t, seg(u, .05, .6)); paperCard(1000, 950, 820, 120, pop(t, Lp(.5)), GOLD, '≈ ' + counter(t, Lp(.5), 2, 0, 24000) + ' М³ ПЕПЛА', null, { pa: 58 }); return; }
    case 52: { sky(t, 'dawn'); block(800, 560, 700, 440, t, { bars: 3 }); G(t, 'sly', { mark: '?' }); title(t, Lp(.5), 1e9, 'ОТВЕТ — ВНУТРИ', null, 800, 170); return; }
    case 53: { sky(t, 'day'); ground(t, 880, '#C8A878'); sackP(600, 880, 2, 'PORTLAND', 1); paperCard(1300, 300, 640, 130, pop(t, Lp(.25)), GOLD, '1824', 'ДЖОЗЕФ АСПДИН', { pa: 70, pb: 44 }); paperCard(1300, 540, 640, 100, pop(t, Lp(.7)), WHITE, 'КАМЕНЬ С О. ПОРТЛЕНД', null, { pa: 42 }); return; }
    case 55: { factory(t); paperCard(960, 200, 600, 150, pop(t, Lp(.15)), RED, 'ДО 8%', 'ВЫБРОСОВ В МИРЕ', { ca: WHITE, cb: GOLD, pa: 90, pb: 40 }); return; }
    case 56: { sky(t, 'day'); ground(t, 920, '#9A9A9A'); ctx.strokeStyle = STEEL; ctx.lineWidth = 12; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(500 + i * 180, 920); ctx.lineTo(500 + i * 180, 920 - 600 * eo(seg(u, 0, .5))); ctx.stroke(); } for (let j = 0; j < 6; j++) { const y = 900 - j * 100; if (y < 920 - 600 * eo(seg(u, 0, .5))) continue; ctx.beginPath(); ctx.moveTo(500, y); ctx.lineTo(1400, y); ctx.stroke(); }
      paperCard(960, 170, 640, 120, pop(t, Lp(.05)), WHITE, 'СТАЛЬНАЯ АРМАТУРА', 'XIX ВЕК', { pa: 54, pb: 40 }); paperCard(1650, 500, 360, 110, pop(t, Lp(.5)), GOLD, 'ИЗГИБ', 'РАСТЯЖЕНИЕ', { pa: 40, pb: 40 }); return; }
    case 57: { sky(t, 'noon'); ground(t, 900, '#C8A878'); arch(960, 900, 1.3, t, pop(t, Lp(.4))); paperCard(960, 140, 620, 110, pop(t, Lp(.5)), GOLD, 'РАБОТАЕТ НА СЖАТИЕ', null, { pa: 48 }); return; }
    case 58: { sky(t, 'dusk'); waterBand(t, 900, '#2A5AA8', '#142E68'); block(960, 560, 760, 480, t, { drops: true, rust: seg(u, .6, 1) * .3 }); paperCard(400, 200, 380, 100, pop(t, Lp(.1)), '#8AD0FF', 'ВОДА + СОЛЬ', null, { pa: 40 }); return; }
    case 59: { sky(t, 'dusk'); block(800, 560, 700, 480, t, { rust: seg(u, .1, .8), bars: 2 }); paperCard(1550, 360, 440, 150, pop(t, Lp(.5)), RUST, 'ДО ×4', 'РАЗБУХАЕТ', { ca: WHITE, cb: GOLD, pa: 90, pb: 40 }); return; }
    case 60: { sky(t, 'dusk'); const sh = u < .5 ? 4 * Math.sin(t * 50) : 0; ctx.save(); ctx.translate(sh, 0); block(960, 500, 760, 480, t, { rust: 1, cracks: seg(u, .1, .5), fall: seg(u, .45, 1), bars: 3 }); ctx.restore(); title(t, Lp(.5), 1e9, 'И ВНУТРЬ — ЕЩЁ ВОДА', null, 960, 160, RED); return; }
    case 61: { sky(t, 'dawn'); hbar(620, 420, 1100, seg(t, Lp(.05), Lp(.4)) * .1, RED, 'СЛУЖАТ', '50–100 ЛЕТ'); hbar(620, 640, 1100, seg(t, Lp(.55), Lp(.95)), '#8AA4B0', 'ЖДАЛИ', '1 000 ЛЕТ'); return; }
    case 62: { sky(t, 'night'); darken(.2); for (let i = 0; i < 5; i++) txt('?', 300 + i * 300, 400 + 120 * Math.sin(t * 2 + i), 160, [GOLD, WHITE, RED][i % 3], { stroke: 10 }); G(t, 'sly', { x: 1500, s: .5 }); title(t, Lp(.7), 1e9, 'ДЕТЕКТИВ', null, 760, 170, GOLD); return; }
    case 63: { sky(t, 'night'); scrollCard(960, 460, 1, ['РЕЦЕПТ', '???'], { w: 700, h: 300 }); stamp(t, Lp(.2), 'ПОТЕРЯН?', RED, 960, 460); paperCard(960, 860, 760, 110, pop(t, Lp(.55)), WHITE, 'ИСТОЧНИКИ РАСХОДЯТСЯ', null, { pa: 48 }); return; }
    case 64: { mapMed(t, 0, { k: 0 }); darken(.15); for (let i = 0; i < 4; i++) arrowLine([[640 - 40 + i * 30, 400], [640 - 160 + i * 60, 150 - i * 10]], seg(u, .5 + i * .05, .9), GOLD, 10); for (let i = 0; i < 6; i++) { const f = ((t * .5 + i / 6) % 1); ctx.globalAlpha = 1 - f; ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(1500 + 40 * Math.sin(i), 300 + f * 400, 30, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
      paperCard(1450, 200, 520, 100, pop(t, Lp(.1)), WHITE, 'МЕНЬШЕ ДЕНЕГ', null, { pa: 46 }); paperCard(560, 900, 600, 100, pop(t, Lp(.6)), GOLD, 'НА СЕВЕР — БЕЗ ПЕПЛА', null, { pa: 40 }); return; }
    case 65: { sky(t, 'day'); ground(t, 900, '#7AA060'); castle(960, 900, 1.1); paperCard(960, 160, 720, 120, pop(t, Lp(.1)), WHITE, 'СРЕДНЕВЕКОВЬЕ', 'ОБЫЧНЫЙ ИЗВЕСТКОВЫЙ РАСТВОР', { pa: 54, pb: 34 }); return; }
    case 67: { sky(t, 'dawn'); ground(t, 900, '#C8A878'); scrollCard(560, 460, pop(t, Lp(.05)), ['ВИТРУВИЙ:', 'ИЗВЕСТЬ + ВОДА → ПОТОМ…'], { w: 700, h: 240 }); const k = pop(t, Lp(.55)); if (k) micro(1380, 500, 260 * k, t, { hot: .6 }); title(t, Lp(.75), 1e9, 'КНИГА ИЛИ КАМНИ?', null, 960, 900, GOLD); return; }
    case 68: { vista(t, { p: 'ashday', smoke: true, col: seg(u, .2, .8), burn: .6 }); paperCard(400, 160, 420, 110, pop(t, Lp(.1)), RED, '79 Г. Н. Э.', null, { ca: WHITE, pa: 56 }); return; }
    case 69: { sky2(t, 'ashday'); ground(t, 880, '#8E8476'); house(560, 900, 420, 300, t, { dmg: .3 }); piles(1050, 900, t); paperCard(960, 160, 720, 120, pop(t, Lp(.55)), GOLD, '2025 · КОМАНДА МАСИЧА', null, { pa: 46 }); return; }
    case 70: { sky2(t, 'ashday'); ground(t, 880, '#8E8476'); piles(560, 900, t); cam(t, 70, 1.15); paperCard(1400, 300, 620, 160, pop(t, Lp(.1)), WHITE, 'СУХАЯ СМЕСЬ', '+ НЕГАШЁНАЯ ИЗВЕСТЬ', { pa: 56, pb: 40 }); paperCard(1400, 560, 560, 100, pop(t, Lp(.7)), GRN, 'ГОРЯЧИЙ ЗАМЕС!', null, { ca: WHITE, pa: 48 }); return; }
    case 71: { sky2(t, 'ashday'); ground(t, 880, '#8E8476'); house(800, 880, 400, 280, t, { dmg: .3 }); piles(1000, 880, t); capsule(960, 720, 1500, 520, pop(t, Lp(.05)), t); paperCard(960, 140, 620, 110, pop(t, Lp(.1)), GOLD, 'КАПСУЛА ВРЕМЕНИ', null, { pa: 50 }); paperCard(400, 980, 600, 90, pop(t, Lp(.6)), WHITE, 'ВИТРУВИЙ: «ТЕПЛО»', null, { pa: 40 }); return; }
    case 72: { sky2(t, 'ashnight'); waterBand(t, 760, '#1A2A4A', '#0A1228'); volcano(1500, 800, .45, t, { burn: 1, glow: .7 }); galley(500 + 300 * u, 800, .8, t, {}); pumiceFall(t, 70, .7); paperCard(600, 180, 760, 130, pop(t, Lp(.15)), WHITE, 'ПЛИНИЙ СТАРШИЙ', 'ФЛОТ В МИЗЕНЕ', { pa: 56, pb: 40 }); return; }
    case 73: { sky2(t, 'sunset'); volcano(960, 1000, .7, t, { smoke: true }); darken(.35); quote(960, 420, pop(t, Lp(.05)), '«С КАЖДЫМ ДНЁМ КРЕПЧЕ»', '— ПЛИНИЙ СТАРШИЙ'); title(t, Lp(.55), 1e9, 'ИРОНИЯ ИСТОРИИ', null, 960, 150, GOLD); return; }
    case 74: { sky(t, 'night'); const hit = seg(u, .7, .78); micro(960, 560, 440, t, { crack: eo(seg(u, .72, .9)) }); hammer(1500 - 200 * hit, 300 + 80 * hit, 1.2, -.6 + 1.1 * hit); paperCard(400, 160, 460, 110, pop(t, Lp(.2)), LIMEW, 'БЕЛЫЙ КОМОЧЕК', null, { pa: 44 }); return; }
    case 75: { sky(t, 'night'); micro(960, 560, 440, t, { crack: 1, water: seg(u, .1, .5) * .4 }); paperCard(1600, 300, 400, 110, pop(t, Lp(.05)), '#8AD0FF', 'ВОДА', null, { pa: 56 }); return; }
    case 76: { sky(t, 'night'); micro(960, 560, 440, t, { crack: 1, water: 1, dissolve: 1, heal: 1 }); stamp(t, Lp(.6), 'ЗАЛЕЧИЛ!', GRN, 1500, 300); check(1550, 700, 1.4, GRN, pop(t, Lp(.6))); return; }
    case 78: { sky(t, 'dawn'); ground(t, 900, '#C8A878'); town(t, 920, {}); gur(t, 960, 1180, .5, { expr: 'joy' }); paperCard(960, 160, 760, 120, pop(t, Lp(.15)), GOLD, 'ДОМ НА ТЫСЯЧИ ЛЕТ?', null, { pa: 54 }); return; }
    case 79: { ctaScene0(t); return; }
  } }
function ctaScene0(t) { sky(t, 'dawn'); ctx.save(); ctx.translate(1450, 700); ctx.rotate(t * .1); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1600, i * TAU / 16, (i + .45) * TAU / 16); ctx.fill(); } ctx.restore(); ground(t, 880, '#C8A878');
  paperCard(720, 260, 1000, 170, pop(t, VO[79].t0), GOLD, 'СКОЛЬКО ЛЕТ ВАШЕМУ ДОМУ?', 'ПИШИ ЧИСЛО ↓', { pa: 62, pb: 52 }); const k = pop(t, L(79, .6)); paper(720, 620, 820, 200, RED, { k, seed: 103 }); txt('ПОДПИШИСЬ', 720, 590, 80, WHITE, { k, stroke: 8 }); txt('PastSpark', 720, 670, 60, GOLD, { k, stroke: 6 }); G(t, 'joy', { x: 1500, s: .55, bounce: true }); }
function openHook(t) { } // (scene 0 is the hook)
function timelapse(t) { const a = PA.timelapse.t0, u = seg(t, a, a + 13.4), day = Math.min(14, Math.floor(u * 14.99)); sky(t, 'night');
  micro(860, 560, 450, t, { crack: 1, water: .4 + .6 * seg(u, 0, .2), dissolve: seg(u, .1, .8), heal: seg(u, .15, .95) });
  paper(1600, 200, 420, 140, WHITE, { seed: 80 }); txt('ДЕНЬ ' + day, 1600, 210, 80, INK); paper(1600, 400, 420, 110, GOLD, { seed: 81 }); txt('ЩЕЛЬ: ' + Math.round(100 * (1 - .95 * seg(u, .15, .95))) + '%', 1600, 406, 52, INK);
  const flow = 1 - seg(u, .5, .95); paper(1600, 580, 420, 110, '#8AD0FF', { seed: 82 }); txt('ВОДА: ' + (flow > .02 ? 'ТЕЧЁТ' : 'СТОП'), 1600, 586, 46, INK); for (let i = 0; i < 12; i++) { const f = ((t * 1.2 + i / 12) % 1); if (f > flow) continue; ctx.fillStyle = '#4AA0F0'; ctx.beginPath(); ctx.arc(860 + 20 * Math.sin(i), 1040 + f * 60, 10, 0, TAU); ctx.fill(); }
  if (u >= 1) { ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(0, 0, W, H); } }
function endCard(t) { sky(t, 'dawn'); ctx.fillStyle = 'rgba(20,10,30,.35)'; ctx.fillRect(0, 0, W, H);
  [[520, 470], [1400, 470]].forEach(([x, y], i) => { ctx.save(); ctx.strokeStyle = WHITE; ctx.lineWidth = 6; ctx.setLineDash([20, 12]); ctx.strokeRect(x - 330, y - 186, 660, 372); ctx.restore(); txt(i ? 'ЕЩЁ ТАЙНА' : 'СМОТРИ ДАЛЬШЕ', x, y, 54, WHITE, { stroke: 6 }); });
  txt('PastSpark', 960, 140, 90, GOLD, { stroke: 10 }); gur(t, 960, 1180, .3, { expr: 'joy', talk: false }); const f = seg(t, DUR - 1, DUR); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); } }
function vista(t, o = {}) { const vs = o.vs ?? .75; sky2(t, o.p ?? 'day'); volcano(960, 860, vs, t, { smoke: o.smoke, burn: o.burn, glow: o.glow }); if (o.col) column(960, 860 - 555 * vs, vs * .68, t, o.col, { drift: true }); ground(t, 860, o.gcol ?? '#C8A878'); town(t, 880, {}); }
function SCENE(t) { const sc = sceneAt(t); ctx.save(); if (sc === 'timelapse') timelapse(t); else if (sc === 'end') endCard(t); else S(t, +sc.slice(1)); ctx.restore();
  // Gur cameo when a scene has none: small guide in the corner on chapter starts handled by chapterCard
}
// ---------- thumbnails ----------
function plate(s, x, y, col = GOLD, px = 150, rot = -.04) { const w = measure(s, px) + 120; paper(x, y, w, px * 1.45, col, { seed: 7, rot }); txt(s, x, y + 6, px, col === RED ? WHITE : INK, { rot, stroke: col === RED ? 8 : 0 }); }
function thumb(k) { const t = 2;
  if (k === 'A') { sky(t, 'night'); micro(620, 560, 470, t, { crack: 1, water: 1, heal: .55, dissolve: .5 }); plate('ЛЕЧИТ', 1380, 330, GOLD, 170, -.05); plate('САМ СЕБЯ', 1380, 600, RED, 140, .03); gur(t, 1650, 1300, .45, { expr: 'surprise', talk: false }); return; }
  if (k === 'B') { sky(t, 'dusk'); waterBand(t, 650, '#2A5AA8', '#142E68'); pier(620, 900, 1.6, t, { glow: true }); plate('2 000 ЛЕТ', 1350, 300, GOLD, 150, -.04); plate('В МОРЕ', 1350, 560, RED, 140, .03); return; }
  if (k === 'C') { sky(t, 'noon'); ground(t, 900, '#C8A878'); pantheon(640, 960, 1.05, t); plate('БЕЗ ЖЕЛЕЗА', 1380, 300, RED, 120, -.04); plate('1 900 ЛЕТ', 1380, 560, GOLD, 140, .03); return; } }
// ---------- render ----------
function render(t) {
  t_ = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.lineCap = 'butt'; ctx.setLineDash([]);
  if (THUMB) { thumb(THUMB); return; }
  SCENE(t); chapterCard(t);
  for (const c of CHS) tear(t, CHT[c] - .55); tear(t, PA.timelapse.t0 - .55); tear(t, PA.end.t0 - .55);
  const f = 1 - seg(t, 0, .15); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (const id of ORDER) { ev(0, 'voice', { id: String(id), at: VO[id].t0 }); ev(VO[id].t0 + .15, 'pop'); }
for (const c of CHS) { ev(CHT[c] - .55, 'tear'); ev(CHT[c], 'chapter', { name: c }); }
ev(.05, 'boom'); ev(VO[1].t0, 'waves', { d: DURS[1] }); ev(VO[19].t0, 'waves', { d: DURS[19] }); ev(VO[42].t0, 'waves', { d: DURS[42] }); ev(L(20, .05), 'stamp'); ev(L(29, .3), 'stamp'); ev(L(32, .55), 'stamp'); ev(L(63, .2), 'stamp');
ev(L(35, .6), 'pour', { d: 1.2 }); ev(VO[36].t0, 'pour', { d: 1.5 }); for (let i = 0; i < 14; i++) ev(VO[40].t0 + DURS[40] * (.1 + .5 * i / 14), 'tick'); ev(L(40, .6), 'bell');
ev(L(60, .1), 'quake', { d: DURS[60] * .4 }); ev(L(60, .45), 'crunch'); ev(VO[68].t0, 'rumble', { d: DURS[68] }); ev(VO[72].t0, 'rumble', { d: DURS[72] }); ev(L(74, .74), 'boom'); ev(L(74, .74), 'crunch');
ev(PA.timelapse.t0, 'riser', { d: 13 }); for (let i = 0; i < 15; i++) ev(PA.timelapse.t0 + 13.4 * i / 14, 'tick'); ev(PA.timelapse.t0 + 13.4, 'bell'); ev(L(76, .6), 'stamp');
window.DUR = DUR; window.EV = EV; window.render = render; window.CHAPTERS = Object.fromEntries(Object.entries(CHT)); window.PA = PA; window.VO = VO;
Promise.all([load('gur', '/films/gur/img/gur_key.png'), document.fonts.load('400 60px Russo'), document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { prepGur(); render(0); window.READY = true; });
window.THUMBF = k => { ctx.setTransform(1, 0, 0, 1, 0, 0); t_ = 2; thumb(k); };
