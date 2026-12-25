// PastSpark · «Куда исчезло Аральское море? 3 роковых решения» · Gur (paper puppet) · 1920x1080 · all art in code. Facts/sources: aral/plan.md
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
for (const id of ORDER) { V(id); if (id === 65) P('timelapse', 20); } P('end', 10);
let tt = .5; const VO = {}, PA = {};
for (const it of PLAN) { const d = it.k === 'vo' ? DURS[it.id] : it.d; it.t0 = tt; it.t1 = tt + d; if (it.k === 'vo') VO[it.id] = it; else PA[it.name] = it; tt += d + (it.k === 'vo' ? .6 : .3); }
const DUR = tt + .3;
const L = (i, f = 0) => VO[i].t0 + DURS[i] * f;
function lineAt(t) { let cur = PLAN[0]; for (const it of PLAN) if (t >= it.t0 - .2) cur = it; return cur; }
const CH = [[0, 'open'], [5, 'c1'], [14, 'c2'], [22, 'c3'], [31, 'c4'], [44, 'c5'], [51, 'c6'], [57, 'c7'], [65, 'c8']];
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
const CHS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'];
function progress(t) { return; }
//   paper(100, 96, 160, 160, 'rgba(14,24,60,.85)', { seed: 3, line: false }); hourglass(100, 96, 62, n, t); if (t >= L(40, .85)) glitter(t, 100, 96, 260, L(40, .85)); }
function chapterActive(t) { for (const c of CHS) if (t > CHT[c] - .1 && t < CHT[c] + 2.9) return true; return false; }
const CHN = { c1: ['ГЛАВА 1', 'МОРЕ, КОТОРОЕ КОРМИЛО'], c2: ['ОШИБКА №1', '«ОШИБКА ПРИРОДЫ»'], c3: ['ОШИБКА №2', 'КАНАЛ В ПЕСКАХ'], c4: ['ОШИБКА №3', 'НЕ ОСТАНОВИТЬСЯ'], c5: ['ОСТРОВ', 'С ТАЙНОЙ'], c6: ['МОРЕ', 'УЖЕ ИСЧЕЗАЛО'], c7: ['МОРЕ', 'ВОЗВРАЩАЕТСЯ'], c8: ['60 ЛЕТ', 'ЗА 20 СЕКУНД'] };
function chapterCard(t) { for (const [c, [a, b]] of Object.entries(CHN)) { const t0 = CHT[c] - .1, k = pop(t, t0, t0 + 2.6, .4); if (!k) continue; paper(960, 150, Math.max(measure(a, 70), measure(b, 64)) + 120, 180, WHITE, { k, rot: -.02, seed: 9 }); txt(a, 960, 118, 70, INK, { k, rot: -.02 }); txt(b, 960, 190, 64, RED, { k, rot: -.02 }); } }
const GX = 1720, GY = 1175, GS = .44;
const G = (t, expr, o = {}) => gur(t, o.x ?? GX, o.y ?? (o.prop ? 1045 : GY), o.s ?? GS, { expr, ...o });
const u_ = (t, i) => seg(t, VO[i].t0, VO[i].t1);


// ---------- Aral scenes (25.12) ----------
const SAND = '#D8B878', SAND2 = '#C49A5A', RUST = '#A8481E', SEAW = '#2A7FC9', SEAD = '#1B5FA6', SALT = '#F2F0E8', COTTON = '#FFFFFF', SOV = '#C8201E';
function cam(t, id, z = 1.05) { camera(t, 1, z, VO[id].t0, VO[id].t1 + .5); }
function check(x, y, s, col = GRN, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = col; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-15, 45); ctx.lineTo(70, -60); ctx.stroke(); ctx.restore(); }
function scientist(x, y, s, t, o = {}) { person(x, y, s, t, { hat: 'none', col: '#F4F4F4', skin: o.skin ?? '#E8B48A', point: o.point, wave: o.wave, flip: o.flip }); ctx.fillStyle = INK; ctx.fillRect(x - 14 * s, y - 158 * s, 28 * s, 6 * s); }
function plate(s, x, y, col = GOLD, px = 150, rot = -.04) { const w = measure(s, px) + 120; paper(x, y, w, px * 1.45, col, { seed: 7, rot }); txt(s, x, y + 6, px, col === RED ? WHITE : INK, { rot, stroke: col === RED ? 8 : 0 }); }
// desert with dunes (3 parallax layers)
function desert(t, p = 'noon', y0 = 760, o = {}) { sky2(t, p); if (o.sun !== false) { const sx = o.sx ?? 1500, sy = o.sy ?? 230; ctx.fillStyle = 'rgba(255,230,150,.35)'; ctx.beginPath(); ctx.arc(sx, sy, 150, 0, TAU); ctx.fill(); ctx.fillStyle = p === 'dusk' || p === 'sunset' ? '#FFB070' : '#FFF2B0'; ctx.beginPath(); ctx.arc(sx, sy, 90, 0, TAU); ctx.fill(); }
  const cols = o.cols ?? ['#E8C88A', '#D8B070', SAND2]; for (let l = 0; l < 3; l++) { ctx.fillStyle = cols[l]; ctx.beginPath(); ctx.moveTo(-100, H); const yb = y0 + l * 70, dx = (t * (4 + l * 6)) % 600; for (let x = -100; x <= W + 100; x += 40) ctx.lineTo(x, yb - 40 * Math.sin((x + dx + l * 200) / (260 - l * 40)) - 20 * Math.sin((x + l * 90) / 90)); ctx.lineTo(W + 100, H); ctx.closePath(); ctx.fill(); } }
// rusty fishing ship; tilt, sunk (0..1 into sand), rust (0..1), water: draw on water
function ship(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y + (o.water ? Math.sin(t * 1.5 + x) * 6 : 0)); ctx.scale(o.flip ? -s : s, s); ctx.rotate(o.tilt ?? 0); const r = o.rust ?? 0;
  const hull = r > .5 ? RUST : '#3A5A7A'; ctx.fillStyle = hull; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-260, -120); ctx.lineTo(240, -120); ctx.lineTo(300, -170); ctx.lineTo(260, -40); ctx.quadraticCurveTo(0, 30, -230, -30); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = r > .5 ? '#7A3A1A' : '#F2E8D0'; ctx.fillRect(-250, -128, 490, 12); rr2(-120, -240, 170, 120, r > .5 ? '#8A4A28' : '#F2F0E8'); rr2(-90, -300, 80, 60, r > .5 ? '#6A3A20' : '#E8E0C8');
  ctx.fillStyle = INK; for (let i = 0; i < 3; i++) ctx.fillRect(-100 + i * 50, -210, 30, 30); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(120, -120); ctx.lineTo(120, -330); ctx.lineTo(220, -180); ctx.stroke();
  if (r > 0) { ctx.fillStyle = `rgba(120,50,20,${.6 * r})`; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.ellipse(-220 + hash(i) * 460, -100 + hash(i * 3) * 60, 14 + 20 * hash(i * 5), 8 + 10 * hash(i * 7), 0, 0, TAU); ctx.fill(); } }
  ctx.restore(); if (o.sunk) { ctx.fillStyle = o.sandCol ?? SAND2; ctx.beginPath(); ctx.ellipse(x, y + 10 * s, 330 * s, 60 * s * o.sunk, 0, 0, TAU); ctx.fill(); } }
function rr2(x, y, w, h, fill) { ctx.fillStyle = fill; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill(); ctx.stroke(); }
// ---------- the map ----------
// blobs per keyframe year: [cx, cy, rx, ry]
const KY = [1960, 1970, 1980, 1989, 2000, 2005, 2010, 2014, 2025];
const BL = {
  N: [[820, 330, 190, 130], [815, 325, 180, 122], [805, 318, 160, 108], [795, 305, 132, 90], [790, 300, 118, 80], [790, 300, 115, 78], [795, 305, 132, 90], [795, 305, 134, 91], [796, 306, 136, 92]],
  W: [[760, 650, 150, 270], [752, 655, 140, 255], [738, 665, 125, 230], [722, 680, 104, 200], [700, 690, 80, 170], [692, 695, 70, 160], [688, 700, 62, 150], [686, 702, 58, 146], [684, 704, 56, 142]],
  E: [[985, 625, 240, 270], [975, 632, 222, 250], [955, 650, 190, 215], [925, 672, 150, 175], [890, 700, 105, 130], [865, 712, 80, 100], [840, 725, 50, 70], [820, 735, 0, 0], [818, 738, 16, 22]] };
function blobAt(k, yr) { const a = BL[k]; if (yr <= KY[0]) return a[0]; for (let i = 1; i < KY.length; i++) if (yr <= KY[i]) { const f = (yr - KY[i - 1]) / (KY[i] - KY[i - 1]); return a[i - 1].map((v, j) => lerp(v, a[i][j], f)); } return a[a.length - 1]; }
function blobPath(b, seed) { const [cx, cy, rx, ry] = b; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, w = 1 + .07 * Math.sin(a * 3 + seed) + .05 * Math.sin(a * 5 + seed * 2); ctx.lineTo(cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w); } ctx.closePath(); }
function aralMap(t, o = {}) { const yr = o.yr ?? 1960, mx = o.x ?? 0, my = o.y ?? 0, s = o.s ?? 1; ctx.save(); ctx.translate(mx, my); ctx.translate(900, 560); ctx.scale(s, s); ctx.translate(-900, -560);
  ctx.fillStyle = '#E2C890'; ctx.fillRect(-600, -600, 3200, 2400); ctx.fillStyle = 'rgba(160,120,60,.18)'; for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.ellipse(hash(i) * 2000, hash(i * 3) * 1100, 40 + 80 * hash(i * 5), 12, hash(i * 7), 0, TAU); ctx.fill(); }
  if (o.border !== false) { ctx.strokeStyle = 'rgba(120,60,40,.55)'; ctx.setLineDash([18, 12]); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(300, 470); ctx.bezierCurveTo(600, 520, 900, 470, 1100, 520); ctx.lineTo(1600, 480); ctx.stroke(); ctx.setLineDash([]); txt('КАЗАХСТАН', 1350, 380, 44, 'rgba(90,50,30,.75)'); txt('УЗБЕКИСТАН', 1360, 640, 44, 'rgba(90,50,30,.75)'); }
  if (o.ghost) { ctx.strokeStyle = 'rgba(30,80,160,.55)'; ctx.setLineDash([14, 10]); ctx.lineWidth = 5; for (const k of ['N', 'W', 'E']) { blobPath(blobAt(k, 1960), k.charCodeAt(0)); ctx.stroke(); } ctx.setLineDash([]); }
  // rivers
  const rv = o.rivers ?? 1, cut = o.cut ?? 0; if (rv > 0) { const N = blobAt('N', yr), E = blobAt('E', yr), Wb = blobAt('W', yr); const sx = N[0] + N[2] * .8, sy = N[1] + N[3] * .1; const ex = Math.max(E[2] > 5 ? E[0] : Wb[0] + 40, 800), ey = (E[2] > 5 ? E[1] + E[3] * .85 : Wb[1] + Wb[3] * .9);
    const river = (pts, w, flow) => { ctx.strokeStyle = '#3A8AD8'; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); ctx.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = w * .35; ctx.setLineDash([20, 30]); ctx.lineDashOffset = -t * 60 * flow; ctx.stroke(); ctx.setLineDash([]); };
    ctx.globalAlpha = rv; river([1850, 200, 1500, 140, 1300, 330, sx, sy], 16 * (1 - cut * .7), 1 - cut * .8); river([1800, 1080, 1500, 980, 1150, 1040, ex, ey], 18 * (1 - cut * .75), 1 - cut * .8); ctx.globalAlpha = 1;
    if (o.rlabels) { txt('СЫРДАРЬЯ', 1500, 210, 40, '#1B5FA6', { stroke: 6, sc: '#E2C890' }); txt('АМУДАРЬЯ', 1500, 1000, 40, '#1B5FA6', { stroke: 6, sc: '#E2C890' }); } }
  // water
  for (const k of ['N', 'W', 'E']) { const b = blobAt(k, yr); if (b[2] < 2) continue; ctx.fillStyle = o.salt ? mix(SEAW, '#9AB8B0', o.salt) : SEAW; blobPath(b, k.charCodeAt(0)); ctx.fill(); }
  for (const k of ['N', 'W', 'E']) { const b = blobAt(k, yr); if (b[2] < 2) continue; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { const u = (t * .3 + i / 4) % 1; ctx.beginPath(); ctx.ellipse(b[0], b[1], b[2] * (.3 + .5 * u), b[3] * (.3 + .5 * u), 0, 0, TAU); ctx.globalAlpha = .5 * (1 - u); ctx.stroke(); ctx.globalAlpha = 1; } }
  if (o.towns !== false) { for (const [n, x, y] of [['Аральск', 760, 160], ['Муйнак', 830, 960]]) { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(x, y, 12, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); txt(n, x + 20, y - 30, 38, INK, { align: 'left', stroke: 6, sc: '#E2C890' }); } }
  if (o.island) { const k = o.island; ctx.fillStyle = '#C8A870'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(800, 640, 40 * k, 30 * k, .3, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.restore(); }
// balance: tilt -1..1 (+ = right side heavier/down), inflow label left, sun right
function scales(x, y, s, t, tilt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#8A6A3A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-80, 260); ctx.lineTo(80, 260); ctx.lineTo(20, -10); ctx.lineTo(-20, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  const a = tilt * .35; ctx.save(); ctx.rotate(a); ctx.fillStyle = '#B8904A'; ctx.fillRect(-380, -22, 760, 24); ctx.strokeRect(-380, -22, 760, 24); ctx.restore(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(0, -10, 22, 0, TAU); ctx.fill(); ctx.stroke();
  for (const sd of [-1, 1]) { const px = sd * 360 * Math.cos(a), py = sd * 360 * Math.sin(a); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 110, py + 170); ctx.moveTo(px, py); ctx.lineTo(px + 110, py + 170); ctx.stroke(); ctx.fillStyle = '#C8A060'; ctx.beginPath(); ctx.ellipse(px, py + 175, 130, 30, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
    if (sd < 0) { const lv = o.water ?? 1; if (lv > .02) { ctx.fillStyle = SEAW; ctx.beginPath(); ctx.ellipse(px, py + 165, 110 * Math.sqrt(lv), 50 * lv, 0, 0, TAU); ctx.fill(); } txt(o.l ?? 'РЕКИ', px, py + 260, 44, WHITE, { stroke: 8 }); }
    else { ctx.fillStyle = '#FFD24A'; ctx.beginPath(); ctx.arc(px, py + 110, 60, 0, TAU); ctx.fill(); ctx.stroke(); for (let i = 0; i < 10; i++) { const an = i / 10 * TAU + t; ctx.beginPath(); ctx.moveTo(px + Math.cos(an) * 72, py + 110 + Math.sin(an) * 72); ctx.lineTo(px + Math.cos(an) * 96, py + 110 + Math.sin(an) * 96); ctx.stroke(); } txt(o.r ?? 'СОЛНЦЕ', px, py + 260, 44, WHITE, { stroke: 8 }); } }
  ctx.restore(); }
function cotton(x, y, s, k = 1, t = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, 260); ctx.stroke(); ctx.fillStyle = '#7A4A2A'; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; ctx.beginPath(); ctx.moveTo(0, 40); ctx.quadraticCurveTo(Math.cos(a) * 140, 40 + Math.sin(a) * 140, Math.cos(a + .6) * 70, 40 + Math.sin(a + .6) * 70); ctx.fill(); }
  ctx.fillStyle = COTTON; ctx.strokeStyle = '#C8C0B0'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ctx.beginPath(); ctx.arc(Math.cos(a) * 50, -10 + Math.sin(a) * 45, 58, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.arc(0, -10, 62, 0, TAU); ctx.fill(); ctx.restore(); }
function field(t, y0, k = 1, o = {}) { for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) { const x = 60 + i * 140 + (r % 2) * 70, y = y0 + r * 70, kk = clamp(k * 14 - i * .6 - r * .3); if (kk <= 0) continue; ctx.fillStyle = '#3A7A3A'; ctx.beginPath(); ctx.arc(x, y, 28 * kk, 0, TAU); ctx.fill(); if (o.bolls) { ctx.fillStyle = COTTON; ctx.beginPath(); ctx.arc(x + 6, y - 16, 12 * kk, 0, TAU); ctx.fill(); } } }
function excavator(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); const a = Math.sin(t * 2 + x) * .25; ctx.fillStyle = '#E8B030'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(-160, -150, 240, 100); ctx.strokeRect(-160, -150, 240, 100); ctx.fillStyle = '#9AC8E8'; ctx.fillRect(-40, -140, 90, 60); ctx.strokeRect(-40, -140, 90, 60);
  ctx.fillStyle = '#2A2A2A'; ctx.beginPath(); ctx.roundRect(-190, -50, 300, 50, 25); ctx.fill(); ctx.fillStyle = '#5A5A5A'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-160 + i * 60, -25, 16, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.translate(80, -120); ctx.rotate(-.6 + a); ctx.fillStyle = '#E8B030'; ctx.fillRect(0, -16, 220, 32); ctx.strokeRect(0, -16, 220, 32); ctx.translate(220, 0); ctx.rotate(1.4 - a * 2); ctx.fillRect(0, -12, 160, 24); ctx.strokeRect(0, -12, 160, 24); ctx.translate(160, 0); ctx.fillStyle = '#7A7A7A'; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(60, -10); ctx.lineTo(40, 40); ctx.lineTo(-10, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); ctx.restore(); }
function fish(x, y, s, col = '#9AB0C0', k = 1, dead = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k * (dead ? -1 : 1)); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 0, 70, 30, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(110, -30); ctx.lineTo(110, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-40, -6, 6, 0, TAU); ctx.fill(); ctx.restore(); }
function can(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#C8CCD4'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-50, -70, 100, 140, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = SOV; ctx.fillRect(-50, -30, 100, 60); fish(0, 0, .45, '#F2E8D0'); ctx.restore(); }
function factory(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#8A7A6A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(-260, -220, 520, 220); ctx.strokeRect(-260, -220, 520, 220); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-260 + i * 130, -220); ctx.lineTo(-195 + i * 130, -280); ctx.lineTo(-130 + i * 130, -220); ctx.fillStyle = '#7A6A5A'; ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#5A4A3A'; ctx.fillRect(160, -420, 50, 200); ctx.strokeRect(160, -420, 50, 200); if (o.smoke !== false) for (let i = 0; i < 6; i++) { const u = (t * .3 + i / 6) % 1; ctx.fillStyle = `rgba(220,220,220,${.5 * (1 - u)})`; ctx.beginPath(); ctx.arc(185 + u * 120, -440 - u * 200, 26 + u * 50, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#FFD87A'; for (let i = 0; i < 5; i++) ctx.fillRect(-230 + i * 95, -160, 50, 60); txt(o.label ?? 'КОНСЕРВНЫЙ ЗАВОД', 0, -40, 34, WHITE, { stroke: 6 }); ctx.restore(); }
function kmBar(t, x, y, w, v, max, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); paper(0, 0, w + 80, 170, WHITE, { seed: 31 }); ctx.fillStyle = '#DDE6EE'; ctx.fillRect(-w / 2, -10, w, 40); const f = clamp(v / max); ctx.fillStyle = SAND2; ctx.fillRect(-w / 2, -10, w * f, 40); ctx.fillStyle = SEAW; ctx.fillRect(-w / 2 + w * f, -10, w * (1 - f), 40); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(-w / 2, -10, w, 40);
  txt('ПОРТ', -w / 2, -45, 34, INK); txt(Math.round(v) + ' КМ ДО ВОДЫ', 0, 65, 48, RED); ctx.restore(); }
function boat(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + x) * 5); ctx.scale(s, s); ctx.fillStyle = o.col ?? '#A85A2A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-120, -40); ctx.lineTo(120, -40); ctx.quadraticCurveTo(100, 20, 0, 20); ctx.quadraticCurveTo(-100, 20, -120, -40); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, -200); ctx.stroke(); ctx.fillStyle = '#F2E8D0'; ctx.beginPath(); ctx.moveTo(6, -190); ctx.lineTo(100, -60); ctx.lineTo(6, -60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function gull(x, y, s, t, ph = 0) { const f = Math.sin(t * 8 + ph) * .5; ctx.strokeStyle = WHITE; ctx.lineWidth = 6 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 40 * s, y - 20 * s * f); ctx.quadraticCurveTo(x - 20 * s, y - 25 * s, x, y); ctx.quadraticCurveTo(x + 20 * s, y - 25 * s, x + 40 * s, y - 20 * s * f); ctx.stroke(); }
function seaBand(t, y0, col1 = SEAW, col2 = SEAD) { const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, col1); g.addColorStop(1, col2); ctx.fillStyle = g; ctx.fillRect(-100, y0, W + 200, H - y0 + 100); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 4; for (let r = 0; r < 6; r++) { ctx.beginPath(); for (let x = -50; x < W + 50; x += 20) ctx.lineTo(x, y0 + 30 + r * 50 + 6 * Math.sin(x / 60 + t * 2 + r)); ctx.stroke(); } }
function biohazardSign(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(120, 90); ctx.lineTo(-120, 90); ctx.closePath(); ctx.fill(); ctx.stroke(); txt('!', 0, 20, 130, INK); ctx.restore(); }
function suit(x, y, s, t, o = {}) { person(x, y, s, t, { hat: 'none', col: '#E8E060', skin: '#E8E060', point: o.point, walk: o.walk, flip: o.flip }); ctx.fillStyle = '#5A8AB0'; ctx.beginPath(); ctx.ellipse(x + 4 * s, y - 152 * s, 13 * s, 9 * s, 0, 0, TAU); ctx.fill(); }
function mausoleum(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * k); ctx.fillStyle = '#C8A070'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(-90, -140, 180, 140); ctx.strokeRect(-90, -140, 180, 140); ctx.beginPath(); ctx.arc(0, -140, 90, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5A4030'; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-30, -70); ctx.arc(0, -70, 30, Math.PI, 0); ctx.lineTo(30, 0); ctx.fill(); ctx.restore(); }
function dam(x, y, w, k, t) { ctx.fillStyle = '#8A8478'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * k, y); ctx.lineTo(x + w * k - 20, y - 70); ctx.lineTo(x + 20, y - 70); ctx.closePath(); ctx.fill(); ctx.stroke(); for (let i = 0; i < w * k / 60; i++) { ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.moveTo(x + 30 + i * 60, y - 60); ctx.lineTo(x + 30 + i * 60, y - 5); ctx.stroke(); } }
const curve = (x0, y0, x1, y1, bend = 0, n = 40) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return [lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * bend]; });
function newsPaper(x, y, k, head, rot) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); paper(0, 0, 420, 300, '#F2EAD6', { seed: x }); txt('ПРАВДА', 0, -110, 40, SOV); ctx.fillStyle = INK; ctx.fillRect(-180, -84, 360, 4); txt(head, 0, -40, fit(head, 360, 40), INK); ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 5; i++) ctx.fillRect(-170, 0 + i * 26, i % 2 ? 260 : 340, 10); ctx.restore(); }
function pot(x, y, s, t, lv, salt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(255,${120 + 60 * hash(i)},40,.8)`; ctx.beginPath(); ctx.ellipse(-120 + i * 40, 150, 22, 50 + 15 * Math.sin(t * 12 + i), 0, 0, TAU); ctx.fill(); } ctx.fillStyle = '#5A5A6A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-200, -140, 400, 260, 30); ctx.fill(); ctx.stroke();
  const top = -120 + 220 * (1 - lv); ctx.fillStyle = mix(SEAW, '#B8C8C0', salt); ctx.fillRect(-180, top, 360, 220 - (top + 120) + 120 - 20); ctx.fillStyle = SALT; ctx.fillRect(-180, top - 10, 360, 14 * salt + 2); for (let i = 0; i < 8; i++) { const u = (t * .7 + i / 8) % 1; ctx.fillStyle = `rgba(255,255,255,${.5 * (1 - u)})`; ctx.beginPath(); ctx.arc(-150 + i * 42, -150 - u * 200, 20 + 30 * u, 0, TAU); ctx.fill(); } ctx.restore(); }
function S(t, id) { const u = u_(t, id), Lp = f => L(id, f);
  switch (id) {
    case 0: { desert(t, 'sunset', 800, { sx: 1450, sy: 420 }); ctx.save(); camera(t, 1.12, 1.0, 0, VO[0].t1); ship(560, 900, 1.3, t, { tilt: -.12, rust: 1, sunk: .6 }); ship(1300, 860, .8, t, { tilt: .08, rust: 1, flip: true, sunk: .5 }); ship(1700, 820, .45, t, { tilt: -.05, rust: 1, sunk: .4 }); ctx.restore(); particles(t, 'dust', 40);
      title(t, VO[0].t0 - .3, VO[0].t1, 'КОРАБЛИ', 'ПОСРЕДИ ПУСТЫНИ', 960, 150); paperCard(1500, 640, 520, 110, pop(t, Lp(.55)), WHITE, 'ДО ВОДЫ — ДЕСЯТКИ КМ', null, { pa: 44 }); return; }
    case 1: { const back2 = Math.abs(Math.sin(u * Math.PI)); desert(t, 'dusk', 800); if (back2 > .02) { ctx.save(); ctx.globalAlpha = back2; seaBand(t, 760 - 100 * back2); ctx.restore(); } ship(800, 900 - 60 * back2, 1.3, t, { tilt: lerp(-.12, 0, back2), rust: 1 - back2, sunk: .6 * (1 - back2), water: back2 > .5 }); paperCard(1450, 260, 560, 120, pop(t, Lp(.6)), GOLD, 'ПРОСТО МОРЕ УШЛО', null, { pa: 52 }); return; }
    case 2: { desert(t, 'sunset', 820); ship(600, 960, 1.4, t, { tilt: -.12, rust: 1, sunk: .6 }); const gx = lerp(980, 1380, eo(seg(u, 0, .25))); gur(t, gx, 1180, .55, { expr: u > .55 ? 'fear' : 'surprise', mark: u > .55 ? '?' : '!' }); paperCard(420, 200, 560, 120, pop(t, Lp(.3)), WHITE, 'ЛУЖИ — ДА', 'МОРЕ — НЕТ!', { pa: 52, pb: 44 }); return; }
    case 3: { sky(t, 'dusk'); ground(t, 860, SAND2); ship(960, 900, .9, t, { tilt: -.08, rust: 1, sunk: .5 }); for (let i = 0; i < 3; i++) stamp(t, Lp(.2 + i * .15), String(i + 1), RED, 560 + i * 400, 420); paperCard(960, 160, 900, 120, pop(t, Lp(.05)), GOLD, '3 РЕШЕНИЯ, КОТОРЫЕ УБИЛИ МОРЕ', null, { pa: 50 }); return; }
    case 4: { ctx.save(); camera(t, 1, 1.05, VO[4].t0, VO[4].t1); aralMap(t, { yr: 1960 + 50 * (.5 + .5 * Math.sin(t * 1.4)) * seg(u, .1, .9), ghost: true }); ctx.restore(); paperCard(1500, 200, 560, 130, pop(t, Lp(.1)), GOLD, 'В ФИНАЛЕ', '60 ЛЕТ ЗА 20 СЕКУНД', { pa: 56, pb: 40 }); G(t, 'sly'); return; }
    case 5: { ctx.save(); camera(t, 1.15, 1, VO[5].t0, VO[5].t1); aralMap(t, { yr: 1960 }); ctx.restore(); const lk = ['КАСПИЙ', 'ВЕРХНЕЕ', 'ВИКТОРИЯ', 'АРАЛ']; paper(1600, 600, 460, 420, WHITE, { seed: 5, k: pop(t, Lp(.5)) }); lk.forEach((s, i) => { const k = pop(t, Lp(.5 + i * .08)); if (k) txt((i + 1) + '. ' + s, 1600, 450 + i * 95, i === 3 ? 56 : 44, i === 3 ? RED : INK, { k }); }); title(t, VO[5].t0, VO[5].t1, '1960', 'ГРАНИЦА КАЗАХСТАНА И УЗБЕКИСТАНА', 960, 150); return; }
    case 6: { aralMap(t, { yr: 1960 }); paperCard(1550, 300, 560, 160, pop(t, Lp(.05)), GOLD, counter(t, Lp(.05), 2.5, 0, 60000) + '+ КМ²', 'БОЛЬШЕ 60 ТЫСЯЧ', { pa: 66, pb: 40 }); stamp(t, Lp(.7), 'МОРЕ!', SEAD, 1550, 620); return; }
    case 7: { desert(t, 'noon', 760, { sx: 960, sy: 200 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .3; ctx.strokeStyle = 'rgba(255,220,100,.6)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(960 + Math.cos(a) * 130, 200 + Math.sin(a) * 130); ctx.lineTo(960 + Math.cos(a) * 190, 200 + Math.sin(a) * 190); ctx.stroke(); } gur(t, 960, 1180, .6, { expr: 'surprise', mark: '?' }); paperCard(380, 260, 460, 120, pop(t, Lp(.2)), WHITE, 'ДОЖДЕЙ ПОЧТИ НЕТ', null, { pa: 44 }); return; }
    case 8: { sky(t, 'day'); ctx.fillStyle = '#7A8AA0'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(1000 + i * 160, 600); ctx.lineTo(1080 + i * 160, 250 + 60 * hash(i)); ctx.lineTo(1160 + i * 160, 600); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(1050 + i * 160, 340 + 60 * hash(i)); ctx.lineTo(1080 + i * 160, 250 + 60 * hash(i)); ctx.lineTo(1110 + i * 160, 340 + 60 * hash(i)); ctx.fill(); ctx.fillStyle = '#7A8AA0'; } ground(t, 600, SAND);
      const p = eo(seg(u, .2, .9)); arrowLine(curve(1150, 600, 300, 760, -80), p, '#3A8AD8', 22); arrowLine(curve(1500, 600, 360, 980, 40), p, '#3A8AD8', 22); ctx.fillStyle = SEAW; ctx.beginPath(); ctx.ellipse(200, 880, 260, 180, 0, 0, TAU); ctx.fill(); txt('АРАЛ', 200, 880, 50, WHITE, { stroke: 6 }); paperCard(800, 640, 420, 90, pop(t, Lp(.15)), WHITE, 'СЫРДАРЬЯ', null, { pa: 44 }); paperCard(900, 900, 420, 90, pop(t, Lp(.25)), WHITE, 'АМУДАРЬЯ', null, { pa: 44 }); paperCard(1400, 160, 520, 100, pop(t, Lp(.6)), GOLD, 'СНЕГ И ЛЕДНИКИ', null, { pa: 46 }); return; }
    case 9: { sky(t, 'day'); ground(t, 900, SAND); scales(960, 420, 1, t, .04 * Math.sin(t * 2)); paperCard(560, 180, 560, 120, pop(t, Lp(.15)), GOLD, '≈ 55 КМ³ В ГОД', null, { pa: 56 }); paperCard(1360, 180, 560, 120, pop(t, Lp(.65)), WHITE, 'СТОЛЬКО ЖЕ — ИСПАРЕНИЕ', null, { pa: 42 }); return; }
    case 10: { sky(t, 'day'); ground(t, 900, SAND); const tl = u > .6 ? eo(seg(u, .6, .8)) : 0; scales(960, 420, 1, t, .15 * Math.sin(t * 3) * (1 - tl) + tl, { water: 1 - tl }); title(t, VO[10].t0, VO[10].t1, 'ЗАПОМНИТЕ', 'ЭТИ ВЕСЫ', 960, 150); G(t, 'sly', { x: 1720 }); return; }
    case 11: { sky(t, 'day'); seaBand(t, 700); ctx.fillStyle = '#8A6A4A'; ctx.fillRect(0, 640, 520, 80); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(0, 640, 520, 80); for (let i = 0; i < 3; i++) ship(700 + i * 420, 770, .55, t, { water: true }); for (let i = 0; i < 6; i++) gull(300 + i * 260 + 40 * Math.sin(t + i), 200 + 60 * hash(i) + 20 * Math.sin(t * 2 + i), 1, t, i); person(120, 640, 1.1, t, { hat: 'cap', col: '#2F5A8A' }); person(260, 640, 1.1, t, { hat: 'cap', col: '#5A2F2F', wave: true });
      paperCard(560, 180, 640, 120, pop(t, Lp(.15)), WHITE, 'АРАЛЬСК · МУЙНАК', null, { pa: 54 }); paperCard(1400, 180, 560, 130, pop(t, Lp(.65)), GOLD, 'ДЕСЯТКИ ТЫСЯЧ', 'РАБОЧИХ МЕСТ', { pa: 54, pb: 40 }); return; }
    case 12: { sky(t, 'noon'); ground(t, 820, '#8A8070'); ctx.fillStyle = '#5A5A5A'; ctx.fillRect(0, 700, W, 40); for (let i = 0; i < 9; i++) { const x = ((i * 240 + t * 160) % (W + 240)) - 120; can(x, 640, .9); } ['ЛЕЩ', 'САЗАН', 'ОСЁТР'].forEach((s, i) => { fish(400 + i * 560, 360, 1.3, ['#C8B070', '#A89060', '#8A9AA8'][i], pop(t, Lp(.05 + i * .1))); paperCard(400 + i * 560, 200, 300, 90, pop(t, Lp(.05 + i * .1)), WHITE, s, null, { pa: 48 }); }); paperCard(960, 960, 760, 100, pop(t, Lp(.7)), GOLD, '«ТАК БУДЕТ ВСЕГДА»', null, { pa: 50 }); return; }
    case 13: { aralMap(t, { yr: 1960 }); darken(.35 * eo(u)); const hx = lerp(1700, 1000, eo(seg(u, .1, .6))); ctx.save(); ctx.translate(hx, 300 + 300 * eo(seg(u, .1, .6))); ctx.rotate(-.7); ctx.fillStyle = SOV; ctx.fillRect(-12, -200, 24, 240); ctx.fillStyle = '#F2D8A0'; ctx.beginPath(); ctx.moveTo(-12, 40); ctx.lineTo(0, 80); ctx.lineTo(12, 40); ctx.fill(); ctx.restore(); if (u > .6) { ctx.strokeStyle = SOV; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(700, 350); ctx.lineTo(1150, 850); ctx.moveTo(1150, 350); ctx.lineTo(700, 850); ctx.globalAlpha = eo(seg(u, .6, .8)); ctx.stroke(); ctx.globalAlpha = 1; } stamp(t, Lp(.7), 'ЛИШНЕЕ', RED, 1500, 260); return; }
    case 14: { sky(t, 'noon'); ground(t, 900, '#B89A6A'); field(t, 920, 1, { bolls: true }); cotton(960, 460, 1.5, pop(t, Lp(.1)), t); paperCard(1500, 300, 400, 110, pop(t, Lp(.65)), WHITE, 'ХЛОПОК', null, { pa: 60 }); G(t, 'surprise'); return; }
    case 15: { sky(t, 'noon'); ground(t, 900, '#B89A6A'); cotton(320, 520, .9, 1, t); ['ТКАНЬ', 'ВАТА', 'ПОРОХ'].forEach((s, i) => { const k = pop(t, Lp(.1 + i * .12)); const x = 860 + i * 330; if (!k) return; ctx.save(); ctx.translate(x, 560); ctx.scale(k, k); if (i === 0) { ctx.fillStyle = '#5A8AC8'; ctx.fillRect(-90, -110, 180, 220); for (let j = 0; j < 6; j++) { ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-90, -110 + j * 40, 180, 12); } } else if (i === 1) { for (let j = 0; j < 5; j++) { ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(-50 + j * 25, -10 + 20 * Math.sin(j), 50, 0, TAU); ctx.fill(); } } else { ctx.fillStyle = '#6A4A2A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 80, 110, 0, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore(); paperCard(x, 760, 260, 80, k, WHITE, s, null, { pa: 44 }); });
      paperCard(960, 180, 900, 120, pop(t, Lp(.55)), SOV, 'ВЕСЬ ХЛОПОК — СВОЙ', null, { pa: 56, ca: WHITE }); return; }
    case 16: { desert(t, 'noon', 780); field(t, 960, .3); G(t, 'fear', { x: 960, s: .58, prop: 'jug' }); paperCard(420, 220, 460, 110, pop(t, Lp(.05)), GOLD, 'СОЛНЦЕ — ЕСТЬ', null, { pa: 50 }); paperCard(1500, 220, 460, 110, pop(t, Lp(.3)), WHITE, 'ВОДЫ — НЕТ', null, { pa: 50 }); paperCard(1500, 420, 520, 100, pop(t, Lp(.7)), RED, 'ВЗЯТЬ У РЕК', null, { pa: 46, ca: WHITE }); return; }
    case 17: { sky(t, 'day'); ground(t, 700, SAND2); const p = eo(seg(u, .15, .8)); ctx.fillStyle = '#9A7A4A'; ctx.fillRect(0, 780, W, 120); ctx.fillStyle = SEAW; ctx.fillRect(0, 800, W * p, 80); for (let i = 0; i < 16; i++) { const x = 60 + i * 120, y = 760 + (i % 2) * 180; person(x, y, .9, t, { hat: 'cap', col: ['#5A2F2F', '#2F5A8A', '#5A5A2F'][i % 3], ph: i, point: true }); }
      title(t, VO[17].t0, VO[17].t0 + 4, '1939', 'БОЛЬШОЙ ФЕРГАНСКИЙ КАНАЛ', 960, 150); scrollCard(960, 400, pop(t, Lp(.5)), ['«ОБУЗДАТЬ СЫРДАРЬЮ', 'И АМУДАРЬЮ»', '— УСМАН ЮСУПОВ'], { w: 760, h: 240 }); return; }
    case 18: { sky(t, 'day'); ground(t, 800, SAND); ctx.strokeStyle = '#3A8AD8'; ctx.lineWidth = 60; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(100, 650); ctx.bezierCurveTo(600, 550, 1100, 750, 1600, 650); ctx.stroke(); ctx.strokeStyle = '#7A4A2A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(300, 560); ctx.lineTo(300, 730); ctx.moveTo(300, 600); ctx.lineTo(160, 420); ctx.stroke(); txt('УЗДА', 160, 380, 44, INK, { k: pop(t, Lp(.1)) });
      if (u > .5) { boat(1700, 660, .6, t); person(1780, 820, 1, t, { hat: 'cap', col: '#2F5A8A', wave: true }); person(1640, 820, .8, t, { hat: 'none', col: '#C8402A' }); } paperCard(1400, 260, 620, 110, pop(t, Lp(.55)), GOLD, 'А В КОНЦЕ — ЛЮДИ', null, { pa: 50 }); return; }
    case 19: { aralMap(t, { yr: 1960 }); paper(1500, 700, 520, 300, WHITE, { seed: 19, k: pop(t, Lp(.2)) }); scientist(1500, 820, 1.2, t, { point: true }); stamp(t, Lp(.45), '«ОШИБКА ПРИРОДЫ»', RED, 960, 240); return; }
    case 20: { aralMap(t, { yr: 1960 }); darken(.4); const f = seg(u, .45, 1); const s = 'КРАСИВО УМЕРЕТЬ'; [...s].forEach((c, i) => { const fall = clamp(f * 2 - i * .08); txt(c, 520 + i * 62, 520 + fall * fall * 500, 80, GOLD, { stroke: 8, rot: fall * (hash(i) - .5) * 2 }); }); paperCard(960, 200, 700, 110, pop(t, Lp(.05)), WHITE, 'ЗВУЧАЛА И ТАКАЯ МЫСЛЬ', null, { pa: 46 }); G(t, 'fear'); return; }
    case 21: { sky(t, 'dusk'); ground(t, 880, SAND2); stamp(t, Lp(.1), '1', RED, 760, 420); paperCard(1250, 420, 640, 160, pop(t, Lp(.25)), WHITE, 'МОРЕ', 'ПОСЧИТАЛИ БЕСПОЛЕЗНЫМ', { pa: 70, pb: 40 }); const d = eo(seg(u, .65, .8)); ctx.save(); ctx.translate(960, 600 + 250 * d); ctx.rotate(.2); ctx.fillStyle = '#7A7A7A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(50, 0); ctx.lineTo(0, 90); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8A5A3A'; ctx.fillRect(-10, -260, 20, 260); ctx.restore(); return; }
    case 22: { desert(t, 'noon', 700); for (let i = 0; i < 4; i++) excavator(lerp(-300, 400, eo(seg(u, 0, .8))) + i * 380, 900 + (i % 2) * 40, .9, t); title(t, VO[22].t0, VO[22].t1, '1954', 'КАРАКУМЫ', 960, 150); return; }
    case 23: { aralMap(t, { yr: 1965, s: .75, x: -250, y: -50, towns: false }); const p = eo(seg(u, .1, .85)); arrowLine([[1080, 940], [1150, 1000], [1300, 1020], [1500, 1000], [1700, 1040], [1900, 1060]].map(([x, y]) => [x * .75 + 225 - 250, y * .75 + 140 - 50]), p, '#2AA0F0', 14); paperCard(1500, 300, 620, 160, pop(t, Lp(.3)), GOLD, counter(t, Lp(.3), 3, 0, 1300) + '+ КМ', 'КАРАКУМСКИЙ КАНАЛ', { pa: 70, pb: 40 }); return; }
    case 24: { sky(t, 'day'); ground(t, 500, SAND); const st = [Lp(.18), Lp(.45), Lp(.75)]; ctx.strokeStyle = '#3A8AD8'; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(0, 700); ctx.lineTo(W, 700); ctx.stroke(); if (t > st[0]) { ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(400, 700); ctx.lineTo(lerp(400, 1100, eo(seg(t, st[0], st[1]))), lerp(700, 950, eo(seg(t, st[0], st[1])))); ctx.stroke(); } if (t > st[2]) field(t, 920, seg(t, st[2], st[2] + 1.5), { bolls: true });
      ['ОТВЕСТИ РУКАВ', 'В ПЕСКИ', 'ПОЛЯ'].forEach((s, i) => paperCard(400 + i * 560, 260, 460, 110, pop(t, st[i]), i === 2 ? GOLD : WHITE, (i + 1) + '. ' + s, null, { pa: 46 })); return; }
    case 25: { desert(t, 'noon', 760); const pour = seg(u, .45, .95); G(t, 'surprise', { x: 760, s: .58, prop: 'jug', lean: -.3 * pour }); for (let i = 0; i < 14; i++) { const f = (t * 1.5 + i / 14) % 1; if (pour <= 0) break; ctx.fillStyle = '#4AA0F0'; ctx.beginPath(); ctx.arc(1020 + f * 40, 560 + f * 300, 10 * (1 - f * .6), 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(90,60,30,.5)'; ctx.beginPath(); ctx.ellipse(1060, 880, 90 * pour, 20 * pour, 0, 0, TAU); ctx.fill(); paperCard(1450, 240, 520, 120, pop(t, Lp(.6)), WHITE, 'ПЕСОК ПЬЁТ', null, { pa: 60 }); return; }
    case 26: { desert(t, 'noon', 760); ctx.strokeStyle = '#3A8AD8'; ctx.lineWidth = 50; ctx.beginPath(); ctx.moveTo(-50, 900); ctx.lineTo(W + 50, 900); ctx.stroke(); for (let i = 0; i < 14; i++) { const f = (t * .6 + i / 14) % 1, x = 100 + i * 130; ctx.fillStyle = `rgba(74,160,240,${1 - f})`; ctx.beginPath(); ctx.arc(x, 930 + f * 120, 8, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${.5 * (1 - f)})`; ctx.beginPath(); ctx.arc(x + 40, 880 - f * 240, 14 + 20 * f, 0, TAU); ctx.fill(); }
      paperCard(560, 300, 520, 110, pop(t, Lp(.05)), WHITE, '↓ В ЗЕМЛЮ', null, { pa: 50 }); paperCard(1360, 300, 520, 110, pop(t, Lp(.3)), WHITE, '↑ В ВОЗДУХ', null, { pa: 50 }); paperCard(960, 520, 640, 100, pop(t, Lp(.7)), GOLD, 'ДО ХЛОПКА — НЕ ВСЁ', null, { pa: 48 }); return; }
    case 27: { sky(t, 'day'); ground(t, 800, '#9AB060'); field(t, 830, 1, { bolls: true }); ['РЕКОРД!', 'ПЛАН ВЫПОЛНЕН', 'ПУСТЫНЯ ЦВЕТЁТ'].forEach((s, i) => newsPaper(450 + i * 500, 420 + (i % 2) * 60, pop(t, Lp(.2 + i * .2)), s, (i - 1) * .08)); return; }
    case 28: { sky(t, 'day'); ground(t, 900, SAND); const w = 1 - .5 * eo(u); scales(960, 420, 1, t, -.0 + .5 * eo(u), { water: w }); for (let i = 0; i < 3; i++) { const f = seg(u, .2 + i * .2, .4 + i * .2); if (f > 0 && f < 1) { ctx.fillStyle = '#8A5A3A'; ctx.fillRect(560 - 40 + f * -300, 520 - f * 200, 80, 70); } } paperCard(560, 180, 560, 110, pop(t, Lp(.4)), WHITE, 'ВЕДРО ЗА ВЕДРОМ', null, { pa: 48 }); return; }
    case 29: { sky(t, 'day'); ground(t, 900, SAND); const hit = eo(seg(u, .6, .75)); scales(960, 420, 1, t, .5 + .5 * hit, { water: .3 * (1 - hit) }); if (hit > .9) { const [sx2, sy2] = [Math.sin(t * 80) * 10 * (1 - seg(u, .75, .9)), 0]; ctx.translate(sx2, sy2); } stamp(t, Lp(.75), '60-е', RED, 1500, 240); return; }
    case 30: { sky(t, 'dawn'); ground(t, 820, SAND); const edge = lerp(1100, 1500, eo(u)); seaBand(t, 820); ctx.fillStyle = SAND; ctx.fillRect(-100, 800, edge + 100, 400); boat(700, 840, .7, t); person(460, 900, 1.3, t, { hat: 'cap', col: '#2F5A8A', walk: u < .6 }); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(90,60,30,.4)'; ctx.beginPath(); ctx.ellipse(300 + i * 40, 920 + (i % 2) * 10, 10, 5, 0, 0, TAU); ctx.fill(); }
      ctx.strokeStyle = SOV; ctx.setLineDash([16, 10]); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1100, 780); ctx.lineTo(1100, 1000); ctx.stroke(); ctx.setLineDash([]); paperCard(1500, 260, 560, 110, pop(t, Lp(.6)), WHITE, 'ЧУТЬ ДАЛЬШЕ, ЧЕМ ВЧЕРА', null, { pa: 42 }); return; }
    case 31: { aralMap(t, { yr: 1970 }); kmBar(t, 1450, 880, 600, counter(t, Lp(.4), 1.6, 0, 10, v => v) * 1, 40, pop(t, Lp(.3))); title(t, VO[31].t0, VO[31].t1, 'МУЙНАК', '1970', 960, 150); return; }
    case 32: { desert(t, 'day', 820); const wx = lerp(1300, 1700, eo(u)); seaBand(t, 860); ctx.fillStyle = SAND; ctx.fillRect(-100, 840, wx + 100, 400); ctx.fillStyle = '#5A8AC8'; ctx.fillRect(200, 860, wx - 200, 40); excavator(wx - 180, 900, .7, t); paperCard(700, 300, 640, 120, pop(t, Lp(.2)), GOLD, 'КАНАЛ ВДОГОНКУ', null, { pa: 56 }); return; }
    case 33: { aralMap(t, { yr: 1980 }); kmBar(t, 1450, 880, 600, Number(counter(t, Lp(.1), 1.6, 10, 40, v => Math.round(v))), 40, 1); scrollCard(1450, 380, pop(t, Lp(.55)), ['«МЫ НЕ УСПЕВАЛИ»', '— НАЧАЛЬНИК ПОРТА'], { w: 640, h: 200 }); title(t, VO[33].t0, VO[33].t0 + 2.5, '1980', null, 500, 150); return; }
    case 34: { desert(t, 'dusk', 800); for (let i = 0; i < 4; i++) { const f = eo(seg(u, i * .18, i * .18 + .25)); ship(300 + i * 440, 880 - i * 20, .6 - i * .05, t, { tilt: (i % 2 ? .1 : -.12) * f, rust: f, sunk: .5 * f, water: f < .1 }); } return; }
    case 35: { sky(t, 'night'); ground(t, 900, '#3A3A4A'); pot(960, 600, 1.2, t, 1 - .5 * u, u); paperCard(400, 240, 520, 120, pop(t, Lp(.1)), WHITE, 'ВОДЫ МЕНЬШЕ', null, { pa: 50 }); paperCard(1500, 240, 520, 120, pop(t, Lp(.35)), GOLD, 'СОЛЬ — ВСЯ', null, { pa: 50 }); return; }
    case 36: { sky(t, 'day'); seaBand(t, 300, mix(SEAW, '#9AB8B0', u), mix(SEAD, '#7A9890', u)); for (let i = 0; i < 6; i++) { const f = seg(u, .1 + i * .1, .25 + i * .1); fish(300 + i * 260, 600 + 80 * Math.sin(t * 2 + i) + f * -300, 1, '#9AB0C0', 1 - f, f > 0); } paperCard(960, 160, 760, 120, pop(t, Lp(.05)), WHITE, 'ВСЁ СОЛЁНЕЕ', 'НАЧАЛО 80-Х: ПРОМЫСЕЛ УМИРАЕТ', { pa: 54, pb: 36 }); return; }
    case 37: { desert(t, 'day', 820); factory(960, 880, 1.3, t); paperCard(960, 160, 700, 120, pop(t, Lp(.1)), RED, 'ЗАКРЫВАТЬ НЕЛЬЗЯ', null, { pa: 54, ca: WHITE }); for (let i = 0; i < 6; i++) person(300 + i * 60, 1000, .9, t, { hat: 'cap', col: '#2F5A8A', ph: i }); G(t, 'sly'); return; }
    case 38: { ctx.fillStyle = '#E2C890'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#2A6AB0'; ctx.fillRect(0, 0, W, 160); txt('МУРМАНСК', 500, 220, 50, INK); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(500, 170, 14, 0, TAU); ctx.fill(); ctx.fillStyle = SAND2; ctx.beginPath(); ctx.arc(1300, 900, 16, 0, TAU); ctx.fill(); txt('МУЙНАК', 1300, 960, 50, INK);
      const p = eo(seg(u, .1, .8)), pts = curve(500, 170, 1300, 900, 120, 60); ctx.strokeStyle = '#5A4A3A'; ctx.setLineDash([24, 12]); ctx.lineWidth = 8; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); const q = pts[Math.min(59, Math.floor(p * 59))]; ctx.fillStyle = '#3A5A3A'; ctx.strokeStyle = INK; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(q[0] - 40 - i * 90, q[1] - 30 - i * 30 * 0, 80, 50, 8); ctx.fill(); ctx.stroke(); }
      paperCard(1500, 360, 560, 150, pop(t, Lp(.35)), GOLD, '≈ 3 000 КМ', 'РЫБА ПОЕЗДОМ', { pa: 66, pb: 40 }); return; }
    case 39: { sky(t, 'dusk'); ground(t, 880, '#7A6A5A'); ctx.fillStyle = '#5A3A2A'; ctx.fillRect(1100, 380, 260, 500); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(1100, 380, 260, 500); scientist(900, 980, 1.6, t, { point: true }); paper(560, 520, 360, 260, WHITE, { seed: 39, k: pop(t, Lp(.4)) }); if (pop(t, Lp(.4))) { ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); for (let i = 0; i < 10; i++) ctx.lineTo(420 + i * 30, 440 + i * i * 2); ctx.stroke(); } paperCard(960, 160, 700, 120, pop(t, Lp(.6)), GOLD, 'КОНЕЦ 1950-Х', 'ДЕЛЬТА СОХНЕТ', { pa: 54, pb: 40 }); return; }
    case 40: { sky(t, 'night'); ground(t, 900, '#3A3A4A'); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(960, 560); ctx.lineTo(960 + Math.cos(i / 10 * TAU) * 400, 560 + Math.sin(i / 10 * TAU) * 300); ctx.stroke(); } rr2(900, 600, 120, 220, '#5A5A6A'); ctx.save(); ctx.translate(960, 600); ctx.rotate(-.4); ctx.fillStyle = '#7A7A7A'; ctx.fillRect(-8, -180, 16, 180); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, -180, 34, 0, TAU); ctx.fill(); ctx.restore(); txt('СТОП', 960, 380, 70, RED, { stroke: 8 });
      paperCard(420, 220, 460, 120, pop(t, Lp(.1)), GOLD, 'ПЛАН И ВАЛЮТА', null, { pa: 48 }); paperCard(1500, 220, 520, 120, pop(t, Lp(.7)), WHITE, 'НИКТО НЕ РЕШИЛСЯ', null, { pa: 46 }); return; }
    case 41: { ctx.fillStyle = '#E2C890'; ctx.fillRect(0, 0, W, H); txt('СИБИРЬ', 960, 140, 60, '#2A5A3A'); txt('СРЕДНЯЯ АЗИЯ', 960, 980, 60, '#8A5A2A'); const p = eo(seg(u, .2, .9)); ctx.save(); ctx.translate(960, 200); ctx.fillStyle = SOV; ctx.strokeStyle = INK; ctx.lineWidth = 8; const L2 = 640 * p; ctx.fillRect(-60, 0, 120, L2); ctx.strokeRect(-60, 0, 120, L2); ctx.beginPath(); ctx.moveTo(-130, L2); ctx.lineTo(130, L2); ctx.lineTo(0, L2 + 140); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); paperCard(1500, 520, 560, 140, pop(t, Lp(.55)), GOLD, 'ТЫСЯЧИ КМ', 'ПОВЕРНУТЬ РЕКИ', { pa: 60, pb: 40 }); return; }
    case 42: { sky(t, 'day'); ground(t, 880, '#8A7A6A'); for (let i = 0; i < 5; i++) person(260 + i * 140, 980, 1.2, t, { hat: i % 2 ? 'none' : 'top', col: ['#2F3A6A', '#5A2F2F', '#3A5A3A'][i % 3], wave: true, ph: i }); const d = eo(seg(u, .2, .55)); rr2(1300, 640, 400, 240, '#7A5A3A'); ctx.save(); ctx.translate(1500, lerp(300, 700, d)); paper(0, 0, 360, 240, '#CFE3F5', { seed: 42 }); ctx.strokeStyle = SOV; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -100); ctx.lineTo(0, 100); ctx.stroke(); ctx.restore(); rr2(1300, 640, 400, 60, '#8A6A4A'); paperCard(960, 200, 700, 110, pop(t, Lp(.5)), WHITE, 'ПРОЕКТ ОТЛОЖИЛИ', null, { pa: 50 }); return; }
    case 43: { sky(t, 'dusk'); ground(t, 880, SAND2); stamp(t, Lp(.05), '3', RED, 960, 320); for (let i = 0; i < 6; i++) { const x = 300 + i * 260; person(x, 980, 1.3, t, { hat: 'cap', col: ['#2F3A6A', '#5A2F2F', '#3A5A3A'][i % 3], point: true, flip: i % 2 === 1 }); } paperCard(960, 620, 820, 120, pop(t, Lp(.6)), WHITE, 'ПУСТЬ РЕШИТ КТО-ТО ДРУГОЙ', null, { pa: 48 }); return; }
    case 44: { sky(t, 'predawn'); seaBand(t, 500, '#2A4A7A', '#14284A'); ctx.fillStyle = '#5A6A5A'; ctx.beginPath(); ctx.ellipse(960, 620, 360, 90, 0, Math.PI, TAU); ctx.fill(); for (let i = 0; i < 8; i++) { ctx.fillStyle = `rgba(220,230,240,${.25 + .1 * Math.sin(t + i)})`; ctx.beginPath(); ctx.ellipse((i * 280 + t * 30) % (W + 400) - 200, 520 + 40 * hash(i), 260, 50, 0, 0, TAU); ctx.fill(); } stamp(t, Lp(.35), 'СЕКРЕТНО', RED, 960, 300); paperCard(960, 880, 640, 110, pop(t, Lp(.7)), WHITE, 'ОСТРОВ ВОЗРОЖДЕНИЯ', null, { pa: 48 }); return; }
    case 45: { sky(t, 'night'); seaBand(t, 700, '#1A2A4A', '#0A1428'); ctx.fillStyle = '#3A4A3A'; ctx.beginPath(); ctx.ellipse(960, 720, 520, 120, 0, Math.PI, TAU); ctx.fill(); ctx.fillStyle = '#1A1A22'; for (let i = 0; i < 5; i++) ctx.fillRect(640 + i * 130, 600, 100, 110); ctx.strokeStyle = '#1A1A22'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1300, 700); ctx.lineTo(1300, 460); ctx.moveTo(1260, 500); ctx.lineTo(1340, 500); ctx.stroke(); title(t, VO[45].t0, VO[45].t1, 'С 1948 ГОДА', 'СЕКРЕТНАЯ ЛАБОРАТОРИЯ', 960, 180); return; }
    case 46: { sky(t, 'day'); seaBand(t, 400); ctx.fillStyle = '#7A8A6A'; ctx.beginPath(); ctx.ellipse(960, 720, 300, 120, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = WHITE; ctx.lineWidth = 12; for (let i = 0; i < 3; i++) { const r = 360 + i * 70 + 10 * Math.sin(t * 2 + i); ctx.beginPath(); ctx.ellipse(960, 720, r, r * .4, 0, 0, TAU); ctx.globalAlpha = .6 - i * .15; ctx.stroke(); } ctx.globalAlpha = 1; paperCard(960, 200, 700, 120, pop(t, Lp(.5)), GOLD, 'МОРЕ = СТЕНА', null, { pa: 60 }); return; }
    case 47: { ctx.save(); camera(t, 1.25, 1.35, VO[47].t0, VO[47].t1, 820, 640); const yr = lerp(1960, 2001, eo(seg(u, .1, .8))); aralMap(t, { yr, island: lerp(1, 2.4, eo(seg(u, .1, .8))), towns: false, border: false }); ctx.restore(); paperCard(1500, 860, 460, 120, pop(t, Lp(.05)), WHITE, String(Math.round(lerp(1960, 2001, eo(seg(u, .1, .8))))), null, { pa: 72 }); stamp(t, Lp(.8), 'СОЕДИНИЛСЯ!', RED, 1450, 260); return; }
    case 48: { desert(t, 'ashday', 800, { sun: false }); ctx.fillStyle = '#4A4A4A'; for (let i = 0; i < 4; i++) { ctx.fillRect(300 + i * 240, 700, 180, 120); ctx.fillStyle = '#2A2A2A'; ctx.fillRect(330 + i * 240, 740, 40, 50); ctx.fillStyle = '#4A4A4A'; } biohazardSign(1500, 640, 1.2, pop(t, Lp(.5))); paperCard(700, 240, 620, 120, pop(t, Lp(.05)), WHITE, 'БРОШЕНО В 1992', null, { pa: 52 }); return; }
    case 49: { desert(t, 'day', 820); for (let i = 0; i < 3; i++) suit(500 + i * 260, 980, 1.3, t, { point: i === 1 }); for (let i = 0; i < 10; i++) { const k = pop(t, Lp(.25 + i * .06)); const x = 1250 + (i % 5) * 120, y = 420 + Math.floor(i / 5) * 150; paper(x, y, 100, 100, WHITE, { seed: i, k }); check(x, y, .5, GRN, k); } title(t, VO[49].t0, VO[49].t1, '2002', '10 ЗАХОРОНЕНИЙ ОБЕЗВРЕЖЕНЫ', 960, 150); return; }
    case 50: { desert(t, 'dusk', 820); G(t, 'fear', { x: 960, s: .6 }); for (let i = 0; i < 4; i++) { const f = (t * .8 + i / 4) % 1; ctx.fillStyle = `rgba(120,190,255,${1 - f})`; ctx.beginPath(); ctx.ellipse(1120, 560 + f * 160, 10, 16, 0, 0, TAU); ctx.fill(); } paperCard(960, 200, 860, 120, pop(t, Lp(.3)), WHITE, 'УХОДИТ ВСЁ, ЧТО ОНО ПРЯТАЛО', null, { pa: 46 }); return; }
    case 51: { desert(t, 'day', 760); const b = eo(seg(u, .3, .9)); ctx.fillStyle = '#C8A070'; ctx.fillRect(700, 760 - 120 * b, 520, 120 * b); ctx.save(); ctx.translate(lerp(1300, 760, (Math.sin(t * 4) + 1) / 2), 700 - 120 * b); ctx.rotate(.4); ctx.fillStyle = '#8A5A3A'; ctx.fillRect(-8, -200, 16, 200); ctx.fillStyle = '#E8C060'; ctx.fillRect(-30, 0, 60, 60); ctx.restore(); paperCard(960, 200, 640, 120, pop(t, Lp(.05)), GOLD, '2001 · СУХОЕ ДНО', null, { pa: 52 }); return; }
    case 52: { desert(t, 'day', 800); for (let i = 0; i < 3; i++) mausoleum(500 + i * 450, 880, 1.2 - i * .1, eo(seg(u, .1 + i * .15, .4 + i * .15))); title(t, VO[52].t0, VO[52].t1, 'КЕРДЕРИ', 'ОКОЛО XIV ВЕКА', 960, 150); return; }
    case 53: { sky(t, 'day'); ground(t, 860, '#9AB060'); mausoleum(600, 880, 1.1, 1); field(t, 900, .8); const lv = eo(seg(u, .55, .95)); ctx.fillStyle = 'rgba(42,127,201,.82)'; ctx.fillRect(0, 880 - 820 * lv, W, 820 * lv + 200); paperCard(1500, 240, 560, 150, pop(t, Lp(.6)), WHITE, '1960', counter(t, Lp(.6), 2, 0, 19) + ' М ВОДЫ', { pa: 60, pb: 52 }); return; }
    case 54: { aralMap(t, { yr: 1960 + 40 * (.5 - .5 * Math.cos(u * TAU)), towns: false }); paperCard(1500, 260, 560, 130, pop(t, Lp(.1)), GOLD, 'УХОДИЛО', 'И ВОЗВРАЩАЛОСЬ', { pa: 56, pb: 46 }); return; }
    case 55: { sky(t, 'day'); ground(t, 900, SAND); [['ТОГДА', 'ВЕКА', 1400], ['XX ВЕК', 'ОДНА ЖИЗНЬ', 260]].forEach(([a, b, w], i) => { const y = 440 + i * 260; paperCard(300, y, 300, 100, pop(t, Lp(.2 + i * .3)), WHITE, a, null, { pa: 44 }); const k = eo(seg(t, Lp(.2 + i * .3), Lp(.5 + i * .3))); ctx.fillStyle = i ? RED : SEAW; ctx.fillRect(500, y - 30, w * k, 60); txt(b, 520 + w * k, y, 44, INK, { align: 'left' }); }); return; }
    case 56: { desert(t, 'dawn', 800); const g = eo(seg(u, .3, .9)); ctx.fillStyle = SEAW; ctx.beginPath(); ctx.ellipse(960, 900, 400 * g, 80 * g, 0, 0, TAU); ctx.fill(); G(t, 'joy', { x: 1500, bounce: u > .6 }); paperCard(700, 240, 700, 140, pop(t, Lp(.4)), GOLD, 'МОРЕ УМЕЕТ ВОЗВРАЩАТЬСЯ', 'ЕСЛИ ВЕРНУТЬ РЕКУ', { pa: 50, pb: 40 }); return; }
    case 57: { aralMap(t, { yr: lerp(1980, 1989, eo(seg(u, .1, .6))) }); paperCard(380, 260, 460, 120, pop(t, Lp(.35)), GOLD, 'СЕВЕРНОЕ', 'КАЗАХСТАН', { pa: 52, pb: 40 }); paperCard(380, 860, 460, 120, pop(t, Lp(.65)), WHITE, 'ЮЖНОЕ', 'УЗБЕКИСТАН', { pa: 52, pb: 40 }); return; }
    case 58: { ctx.save(); camera(t, 1.5, 1.6, VO[58].t0, VO[58].t1, 820, 420); aralMap(t, { yr: 1995, towns: false }); for (let i = 0; i < 8; i++) { const f = (t * .5 + i / 8) % 1; ctx.fillStyle = `rgba(42,127,201,${1 - f})`; ctx.beginPath(); ctx.arc(770 - 10 * f, 400 + f * 220, 10, 0, TAU); ctx.fill(); } ctx.restore(); paperCard(1500, 240, 560, 120, pop(t, Lp(.5)), WHITE, 'ВОДА УТЕКАЛА НА ЮГ', null, { pa: 44 }); return; }
    case 59: { desert(t, 'day', 820); G(t, 'sly', { x: 960, s: .58, prop: 'jug' }); paperCard(960, 200, 800, 120, pop(t, Lp(.35)), GOLD, 'СПАСТИ ТО, ЧТО МОЖНО', null, { pa: 54 }); return; }
    case 60: { sky(t, 'day'); seaBand(t, 600); ctx.fillStyle = SAND; ctx.fillRect(1000, 580, 1000, 600); dam(300, 760, 700, eo(seg(u, .3, .9)), t); paperCard(960, 200, 760, 150, pop(t, Lp(.35)), GOLD, '2005 · КОКАРАЛЬСКАЯ ПЛОТИНА', counter(t, Lp(.6), 1.5, 0, 13) + ' КМ', { pa: 44, pb: 56 }); return; }
    case 61: { sky(t, 'day'); const lv = eo(seg(u, .2, .9)); seaBand(t, 700 - 160 * lv); dam(300, 760, 700, 1, t); ctx.fillStyle = WHITE; ctx.fillRect(1600, 300, 30, 500); for (let i = 0; i < 6; i++) { ctx.fillStyle = INK; ctx.fillRect(1600, 320 + i * 80, 50, 6); } paperCard(600, 220, 640, 120, pop(t, Lp(.5)), GOLD, 'ЧЕРЕЗ ГОД — ВЫШЕ', null, { pa: 52 }); return; }
    case 62: { sky(t, 'dawn'); seaBand(t, 600); boat(800, 640, 1, t); person(760, 600, .8, t, { hat: 'cap', col: '#2F5A8A' }); person(860, 600, .5, t, { hat: 'none', col: '#C8402A', wave: true }); for (let i = 0; i < 5; i++) fish(1200 + i * 140, 880 + 30 * Math.sin(t * 2 + i), .7, '#C8B070', pop(t, Lp(.2 + i * .05))); paperCard(960, 200, 820, 130, pop(t, Lp(.05)), WHITE, 'СОЛИ МЕНЬШЕ · РЫБА ВЕРНУЛАСЬ', null, { pa: 44 }); return; }
    case 63: { aralMap(t, { yr: 2025 }); kmBar(t, 1450, 880, 600, Number(counter(t, Lp(.4), 2, 70, 17, v => Math.round(v))), 70, 1); paperCard(1450, 300, 560, 120, pop(t, Lp(.05)), WHITE, 'АРАЛЬСК', 'ВОДА ВСЁ БЛИЖЕ', { pa: 54, pb: 40 }); return; }
    case 64: { aralMap(t, { yr: lerp(2005, 2014, eo(seg(u, .2, .7))), ghost: true }); stamp(t, Lp(.7), 'АРАЛКУМ', RED, 1450, 760); title(t, VO[64].t0, VO[64].t1, '2014', 'ВОСТОЧНАЯ ЧАСТЬ ВЫСОХЛА', 960, 150); return; }
    case 65: { aralMap(t, { yr: 1960 }); darken(.3); bigNum('1960 → 2025', 960, 560, 140, GOLD, pop(t, Lp(.3))); G(t, 'joy'); return; }
    case 66: { sky(t, 'dusk'); ground(t, 880, SAND2); ['БЕСПОЛЕЗНОЕ', 'ЗАБРАТЬ РЕКИ', 'НЕ ОСТАНОВИТЬСЯ'].forEach((s, i) => { const k = pop(t, Lp(.3 + i * .18)); stamp(t, Lp(.3 + i * .18), String(i + 1), RED, 420 + i * 540, 420); paperCard(420 + i * 540, 640, 460, 100, k, WHITE, s, null, { pa: 40 }); }); paperCard(960, 160, 820, 120, pop(t, Lp(.05)), GOLD, 'НЕ ЗАСУХА · НЕ РОК', null, { pa: 54 }); return; }
    case 67: { sky(t, 'dawn'); seaBand(t, 580); ctx.fillStyle = SAND; ctx.fillRect(1000, 560, 1000, 600); dam(300, 760, 700, 1, t); ctx.fillStyle = 'rgba(255,220,150,.5)'; ctx.beginPath(); ctx.arc(1600, 300, 140, 0, TAU); ctx.fill(); for (let i = 0; i < 4; i++) person(400 + i * 140, 690, .9, t, { hat: 'cap', col: '#2F5A8A', wave: i === 2, ph: i }); paperCard(960, 200, 820, 130, pop(t, Lp(.05)), GOLD, 'ОДНА ПЛОТИНА', 'И ЛЮДИ, КОТОРЫЕ НЕ ЖДАЛИ', { pa: 56, pb: 40 }); return; }
    case 68: { desert(t, 'sunset', 800, { sx: 1450, sy: 420 }); const w = eo(seg(u, .6, 1)); if (w > 0) { ctx.save(); ctx.globalAlpha = w * .9; seaBand(t, 980 - 60 * w); ctx.restore(); } ship(800, 920, 1.3, t, { tilt: -.12 * (1 - w * .5), rust: 1, sunk: .6 }); paperCard(1450, 260, 600, 120, pop(t, Lp(.05)), WHITE, 'ПОДНЯТЬ ВОДУ ЕЩЁ ВЫШЕ', null, { pa: 44 }); return; }
    case 69: { ctaScene0(t); return; }
  } }
function ctaScene0(t) { sky(t, 'dawn'); ctx.save(); ctx.translate(1450, 700); ctx.rotate(t * .1); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1600, i * TAU / 16, (i + .45) * TAU / 16); ctx.fill(); } ctx.restore(); ground(t, 880, SAND);
  paperCard(720, 260, 1000, 170, pop(t, VO[69].t0), GOLD, 'ВЕРНЁТСЯ ЛИ МОРЕ К АРАЛЬСКУ?', 'ДА ИЛИ НЕТ ↓', { pa: 54, pb: 52 }); const k = pop(t, L(69, .6)); paper(720, 620, 820, 200, RED, { k, seed: 103 }); txt('ПОДПИШИСЬ', 720, 590, 80, WHITE, { k, stroke: 8 }); txt('PastSpark', 720, 670, 60, GOLD, { k, stroke: 6 }); G(t, 'joy', { x: 1500, s: .55, bounce: true }); }
function timelapse(t) { const a = PA.timelapse.t0, u = seg(t, a + .3, a + 19), yr = Math.round(lerp(1960, 2025, u)); aralMap(t, { yr, ghost: true, cut: seg(yr, 1960, 1990) * .9 * (1 - seg(yr, 2005, 2010) * .5) });
  paper(1600, 200, 420, 150, WHITE, { seed: 80 }); txt(String(yr), 1600, 210, 100, INK); const ev = yr >= 2014 ? '2014: ВОСТОК ВЫСОХ' : yr >= 2005 ? '2005: ПЛОТИНА' : yr >= 1989 ? '1989: РАСКОЛ' : yr >= 1970 ? 'КАНАЛЫ ЗАБИРАЮТ ВОДУ' : 'ПОЧТИ ПОЛНОЕ МОРЕ'; paperCard(1600, 400, 520, 110, 1, yr >= 2005 && yr < 2014 ? GOLD : WHITE, ev, null, { pa: 40, seed: 81 });
  const area = Math.round(66 * (.4 + .6 * (1 - seg(yr, 1960, 2014)) ) * (yr > 2014 ? .38 / .4 : 1)); }
function endCard(t) { sky(t, 'dawn'); ctx.fillStyle = 'rgba(20,10,30,.35)'; ctx.fillRect(0, 0, W, H);
  [[520, 470], [1400, 470]].forEach(([x, y], i) => { ctx.save(); ctx.strokeStyle = WHITE; ctx.lineWidth = 6; ctx.setLineDash([20, 12]); ctx.strokeRect(x - 330, y - 186, 660, 372); ctx.restore(); txt(i ? 'ЕЩЁ ТАЙНА' : 'СМОТРИ ДАЛЬШЕ', x, y, 54, WHITE, { stroke: 6 }); });
  txt('PastSpark', 960, 140, 90, GOLD, { stroke: 10 }); gur(t, 960, 1180, .3, { expr: 'joy', talk: false }); const f = seg(t, DUR - 1, DUR); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); } }
function SCENE(t) { const sc = sceneAt(t); ctx.save(); if (sc === 'timelapse') timelapse(t); else if (sc === 'end') endCard(t); else S(t, +sc.slice(1)); ctx.restore(); }
// ---------- thumbnails ----------
function thumb(k) { const t = 2;
  if (k === 'A') { desert(t, 'sunset', 780, { sx: 1500, sy: 380 }); ship(620, 900, 1.6, t, { tilt: -.12, rust: 1, sunk: .6 }); plate('КУДА УШЛО', 1380, 330, GOLD, 130, -.05); plate('МОРЕ?', 1380, 590, RED, 170, .03); return; }
  if (k === 'B') { aralMap(t, { yr: 2014, ghost: true, towns: false, border: false, x: -380 }); plate('1960', 1420, 330, GOLD, 150, -.04); plate('→ 2014', 1420, 600, RED, 140, .03); return; }
  if (k === 'C') { desert(t, 'dusk', 800); ship(560, 920, 1.3, t, { tilt: -.12, rust: 1, sunk: .6 }); gur(t, 1600, 1250, .55, { expr: 'fear', talk: false }); plate('3 ОШИБКИ', 960, 260, RED, 150, -.04); return; } }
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
ev(.05, 'boom'); ev(VO[1].t0, 'waves', { d: DURS[1] }); ev(VO[11].t0, 'waves', { d: DURS[11] }); ev(VO[62].t0, 'waves', { d: DURS[62] }); ev(VO[61].t0, 'waves', { d: DURS[61] });
for (const [i, f] of [[3, .2], [3, .35], [3, .5], [6, .7], [13, .7], [19, .45], [21, .1], [29, .75], [43, .05], [44, .35], [47, .8], [64, .7], [66, .3], [66, .48], [66, .66]]) ev(L(i, f), 'stamp');
ev(L(25, .45), 'pour', { d: 2 }); ev(L(29, .6), 'crunch'); ev(VO[22].t0, 'rumble', { d: DURS[22] }); ev(VO[32].t0, 'rumble', { d: DURS[32] }); ev(L(21, .65), 'crunch'); for (let i = 0; i < 10; i++) ev(L(49, .25 + i * .06), 'tick'); ev(L(60, .3), 'rumble', { d: DURS[60] * .6 });
ev(PA.timelapse.t0, 'riser', { d: 19 }); for (let i = 0; i < 20; i++) ev(PA.timelapse.t0 + .3 + 18.7 * i / 19, 'tick'); ev(PA.timelapse.t0 + 19, 'bell');
window.DUR = DUR; window.EV = EV; window.render = render; window.CHAPTERS = Object.fromEntries(Object.entries(CHT)); window.PA = PA; window.VO = VO;
Promise.all([load('gur', '/films/gur/img/gur_key.png'), document.fonts.load('400 60px Russo'), document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { prepGur(); render(0); window.READY = true; });
window.THUMBF = k => { ctx.setTransform(1, 0, 0, 1, 0, 0); t_ = 2; thumb(k); };
