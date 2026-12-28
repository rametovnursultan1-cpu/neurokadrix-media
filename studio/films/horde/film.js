// PastSpark · «Один день воина Золотой Орды» (horde) — header from aral/head.js · · «Куда исчезло Аральское море? 3 роковых решения» · Gur (paper puppet) · 1920x1080 · all art in code. Facts/sources: aral/plan.md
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
for (const id of ORDER) { V(id); if (id === 52) P('timelapse', 24); } P('end', 9);
let tt = .5; const VO = {}, PA = {};
for (const it of PLAN) { const d = it.k === 'vo' ? DURS[it.id] : it.d; it.t0 = tt; it.t1 = tt + d; if (it.k === 'vo') VO[it.id] = it; else PA[it.name] = it; tt += d + (it.k === 'vo' ? .8 : .3); }
const DUR = tt + .3;
const L = (i, f = 0) => VO[i].t0 + DURS[i] * f;
function lineAt(t) { let cur = PLAN[0]; for (const it of PLAN) if (t >= it.t0 - .2) cur = it; return cur; }
const CH = [[0, 'open'], [6, 'c1'], [15, 'c2'], [21, 'c3'], [24, 'c4'], [32, 'c5'], [39, 'c6'], [43, 'c7'], [49, 'c8'], [52, 'c9']];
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
const CHS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'];
function progress(t) { return; }
//   paper(100, 96, 160, 160, 'rgba(14,24,60,.85)', { seed: 3, line: false }); hourglass(100, 96, 62, n, t); if (t >= L(40, .85)) glitter(t, 100, 96, 260, L(40, .85)); }
function chapterActive(t) { for (const c of CHS) if (t > CHT[c] - .1 && t < CHT[c] + 2.9) return true; return false; }
const CHN = { c1: ['ГЛАВА 1', 'ГОРОД НА КОЛЁСАХ'], c2: ['СЕКРЕТ №1', 'КОНИ'], c3: ['МИФ', 'МЯСО ПОД СЕДЛОМ'], c4: ['СЕКРЕТ №2', 'ЛУК'], c5: ['СЕКРЕТ №3', 'ДЕСЯТОК'], c6: ['ВЕЧЕР', 'ГОНЕЦ ЯМА'], c7: ['СТОЛИЦА', 'САРАЙ НА ВОЛГЕ'], c8: ['НОЧЬ', 'В СТЕПИ'], c9: ['ВЕСЬ ДЕНЬ', 'ЗА 20 СЕКУНД'] };
function chapterCard(t) { for (const [c, [a, b]] of Object.entries(CHN)) { const t0 = CHT[c] - .1, k = pop(t, t0, t0 + 2.6, .4); if (!k) continue; paper(960, 150, Math.max(measure(a, 70), measure(b, 64)) + 120, 180, WHITE, { k, rot: -.02, seed: 9 }); txt(a, 960, 118, 70, INK, { k, rot: -.02 }); txt(b, 960, 190, 64, RED, { k, rot: -.02 }); } }
const GX = 1720, GY = 1175, GS = .44;
const G = (t, expr, o = {}) => gur(t, o.x ?? GX, o.y ?? (o.prop ? 1045 : GY), o.s ?? GS, { expr, ...o });
const u_ = (t, i) => seg(t, VO[i].t0, VO[i].t1);



// ---------- Golden Horde scenes (28.12) ----------
// Facts: Carpini (Ystoria Mongalorum, via Kerr/Pritchett ch. 15–16: units 10/100/1000/10 000; deserters put to death; captured comrades not rescued → death;
// 2 bows or 1 good, 3 quivers, axe, ropes, file for arrowheads; a horse not ridden again for 3–4 days; «more by stratagem than by force»);
// Ibn Battuta 1332–33 (Fordham sourcebook; ORIAS Berkeley: wagons with felt tents drawn by horses/oxen/camels; qumizz; a Turk owns thousands of horses, cheap;
// Ozbeg's camp «a vast city on the move» with mosques; New Sarai of boundless size; women unveiled, khatuns beside the khan); Wikipedia «Golden Horde» (1242, Batu,
// Sarai Batu → Sarai Berke, Dasht-i-Qipchaq incl. Kazakhstan steppe, Ozbeg 1313 Islam, mostly Turkic/Kipchak, end 1502); Yam: stations 32–64 km, 200–300 km/day,
// kept in Russia (yamshchik); worldhistory.org: ≈30 light + 30 heavy arrows, composite bow, horse blood; AMNH: children ride from ≈3; Joinville ≈1309 raw meat under saddle — myth (thetakeout).
const GRASS_A = '#C9B26A', GRASS_B = '#9A8648', FELT = '#F2E8D4', FELT2 = '#D9CBB0', RUSTR = '#B8432E', KIP = '#3A6AA8';
const Lp = (f) => L(cur_, f); let cur_ = 0;
function steppe(t, p = 'day', hy = 700, o = {}) { sky(t, p); const dark = p === 'night' || p === 'predawn' ? .55 : p === 'dusk' ? .3 : 0;
  ctx.fillStyle = mix('#8A9A7A', '#1A2030', dark); ctx.beginPath(); ctx.moveTo(-100, hy); for (let x = -100; x <= W + 100; x += 60) ctx.lineTo(x, hy - 40 - 30 * Math.sin(x / 260 + 1) - 20 * Math.sin(x / 90)); ctx.lineTo(W + 100, hy + 10); ctx.lineTo(-100, hy + 10); ctx.fill();
  const g = ctx.createLinearGradient(0, hy, 0, H); g.addColorStop(0, mix(GRASS_A, '#2A2A30', dark)); g.addColorStop(1, mix(GRASS_B, '#14141A', dark)); ctx.fillStyle = g; ctx.fillRect(-200, hy, W + 400, H - hy + 200);
  ctx.strokeStyle = mix('#7A6A38', '#101014', dark); ctx.lineWidth = 3; for (let i = 0; i < 70; i++) { const x = hash(i) * W, y = hy + 20 + hash(i * 3) ** 1.5 * (H - hy), h = 10 + 25 * (y - hy) / (H - hy), sw = Math.sin(t * 1.5 + i) * 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sw - 6, y - h); ctx.moveTo(x, y); ctx.lineTo(x + sw + 6, y - h * .8); ctx.stroke(); } }
function yurt(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = o.col ?? FELT; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.rect(-120, -110, 240, 110); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,90,50,.45)'; ctx.lineWidth = 3; for (let i = -120; i < 120; i += 24) { ctx.beginPath(); ctx.moveTo(i, -110); ctx.lineTo(i + 24, 0); ctx.moveTo(i + 24, -110); ctx.lineTo(i, 0); ctx.stroke(); }
  ctx.fillStyle = o.col ?? FELT; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-130, -105); ctx.quadraticCurveTo(-90, -210, 0, -220); ctx.quadraticCurveTo(90, -210, 130, -105); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = RUSTR; ctx.fillRect(-124, -112, 248, 12); ctx.fillRect(-30, -80, 60, 80); ctx.strokeRect(-30, -80, 60, 80); ctx.fillStyle = '#8A5A2A'; ctx.beginPath(); ctx.ellipse(0, -218, 26, 8, 0, 0, TAU); ctx.fill();
  if (o.smoke) for (let i = 0; i < 6; i++) { const u = ((o.smoke * .4 + i / 6) % 1); ctx.fillStyle = `rgba(230,230,230,${.5 * (1 - u)})`; ctx.beginPath(); ctx.arc(10 * Math.sin(u * 6 + i), -230 - u * 160, 14 + u * 30, 0, TAU); ctx.fill(); }
  ctx.restore(); }
function wheel(x, y, r, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = '#4A2E18'; ctx.lineWidth = r * .14; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); ctx.lineWidth = r * .08; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(i * TAU / 6) * r, Math.sin(i * TAU / 6) * r); ctx.stroke(); } ctx.fillStyle = '#4A2E18'; ctx.beginPath(); ctx.arc(0, 0, r * .18, 0, TAU); ctx.fill(); ctx.restore(); }
function ox(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const ph = t * 5 + (o.ph ?? 0); ctx.fillStyle = o.camel ? '#C89A5A' : '#6A4A32'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  for (let i = 0; i < 4; i++) { const a = Math.sin(ph + i * 1.6) * .3; ctx.save(); ctx.translate(-60 + i * 40, -60); ctx.rotate(a); ctx.fillRect(-9, 0, 18, 62); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(0, -90, 90, 42, 0, 0, TAU); ctx.fill(); ctx.stroke(); if (o.camel) { ctx.beginPath(); ctx.ellipse(-20, -135, 34, 30, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(70, -100); ctx.lineTo(120, -180); ctx.lineTo(150, -175); ctx.lineTo(95, -90); ctx.fill(); ctx.stroke(); }
  else { ctx.beginPath(); ctx.ellipse(100, -95, 36, 26, .2, 0, TAU); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#E8DCC0'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(95, -118); ctx.quadraticCurveTo(110, -150, 130, -140); ctx.stroke(); } ctx.restore(); }
function cart(x, y, s, t, o = {}) { const a = (o.roll ?? t) * 1.6; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#4A2E18'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(130, -60); ctx.lineTo(300, -50); ctx.stroke();
  ctx.fillStyle = '#7A5230'; ctx.fillRect(-170, -95, 330, 30); yurt(0, -95, .95, { smoke: o.smoke ? t : 0, col: o.col }); wheel(-110, -50, 52, a); wheel(100, -50, 52, a); ctx.restore(); if (o.pull !== false) ox(x + 380 * s, y, s * .95, t, { camel: o.camel, ph: x }); }
function hrs(x, y, s, t, o = {}) { // horse: o.gallop (phase), o.col, o.dir, o.graze
  ctx.save(); ctx.translate(x, y); ctx.scale((o.dir ?? 1) * s, s); const g = o.gallop !== undefined, ph = g ? o.gallop : t * 2; const col = o.col ?? '#8A5A32', dk = o.dark ?? '#4A2E18';
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round'; const bob = g ? Math.sin(ph * 2) * 6 : 0;
  for (let i = 0; i < 4; i++) { const a = g ? Math.sin(ph + (i < 2 ? 0 : Math.PI) + i * .5) * .7 : 0; ctx.save(); ctx.translate(i < 2 ? -70 + i * 18 : 60 + (i - 2) * 18, -95 + bob); ctx.rotate(a); ctx.strokeStyle = i % 2 ? dk : col; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 95); ctx.stroke(); ctx.fillStyle = INK; ctx.fillRect(-9, 88, 18, 10); ctx.restore(); }
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -110 + bob, 100, 42, 0, 0, TAU); ctx.fill(); ctx.stroke();
  const hd = o.graze ? .9 : 0; ctx.save(); ctx.translate(80, -130 + bob); ctx.rotate(.55 + hd + (g ? Math.sin(ph * 2) * .08 : 0)); ctx.beginPath(); ctx.roundRect(-14, -90, 40, 100, 14); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(18, -100, 46, 22, .5, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(14, -108, 5, 0, TAU); ctx.fill();
  ctx.fillStyle = dk; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(-16, -80 + i * 18, 12, 9, 0, 0, TAU); ctx.fill(); } ctx.restore();
  ctx.strokeStyle = dk; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-96, -118 + bob); ctx.quadraticCurveTo(-140, -100 + (g ? Math.sin(ph) * 20 : 10), -130, -40); ctx.stroke();
  if (o.saddle !== false) { ctx.fillStyle = RUSTR; ctx.beginPath(); ctx.roundRect(-40, -158 + bob, 80, 30, 10); ctx.fill(); ctx.stroke(); }
  ctx.restore(); return -150 * s + bob * s; }
function cap(x, y, r, col = '#B8432E', fur = '#6A4A2A') { ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - r * 1.05, y - r * .25); ctx.quadraticCurveTo(x, y - r * 2.6, x + r * 1.05, y - r * .25); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = fur; ctx.beginPath(); ctx.roundRect(x - r * 1.15, y - r * .55, r * 2.3, r * .5, r * .2); ctx.fill(); }
function warrior(x, y, s, t, o = {}) { // standing figure in a robe (deel) with a fur-trimmed cap; o.bow, o.col
  person(x, y, s, t, { hat: 'none', col: o.col ?? KIP, skin: o.skin ?? '#D9A070', walk: o.walk, wave: o.wave, point: o.point, flip: o.flip, ph: o.ph });
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); ctx.fillStyle = o.col ?? KIP; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-26, -130); ctx.lineTo(26, -130); ctx.lineTo(34, -40); ctx.lineTo(-34, -40); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = GOLD; ctx.fillRect(-30, -80, 60, 8); ctx.restore();
  cap(x, y - 160 * s, 22 * s, o.cap ?? '#B8432E'); if (o.bow) bowShape(x + (o.flip ? -40 : 40) * s, y - 110 * s, s * .9, o.draw ?? 0, o.flip); }
function rider(x, y, s, t, o = {}) { const top = hrs(x, y, s, t, { ...o, col: o.horse ?? '#8A5A32' }); const d = o.dir ?? 1; const rx = x - 5 * s * d, ry = y + top + 18 * s;
  ctx.save(); ctx.translate(rx, ry); ctx.scale(d * s, s); ctx.fillStyle = o.col ?? KIP; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-24, -100, 48, 90, 12); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#22243A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(28, 30); ctx.stroke();
  ctx.fillStyle = '#D9A070'; ctx.strokeStyle = INK; ctx.lineWidth = 4; const hx = o.back ? -8 : 6; ctx.beginPath(); ctx.arc(hx, -120, 21, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); cap(rx + hx * s * d, ry - 128 * s, 21 * s, o.cap ?? '#B8432E');
  if (o.bow) { const bx = rx + (o.back ? -70 : 70) * s * d, by = ry - 80 * s; bowShape(bx, by, s, o.draw ?? .6, (o.back ? -1 : 1) * d < 0); ctx.strokeStyle = o.col ?? KIP; ctx.lineWidth = 12 * s; ctx.beginPath(); ctx.moveTo(rx, ry - 85 * s); ctx.lineTo(bx, by); ctx.stroke(); }
  return [rx, ry]; }
function bowShape(x, y, s, draw = 0, flip = false) { ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s); ctx.strokeStyle = '#5A3418'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-10, -80); ctx.quadraticCurveTo(-30, -60, 0, -40); ctx.quadraticCurveTo(22, 0, 0, 40); ctx.quadraticCurveTo(-30, 60, -10, 80); ctx.stroke();
  ctx.strokeStyle = '#E8DCC0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, -80); ctx.lineTo(-10 - 60 * draw, 0); ctx.lineTo(-10, 80); ctx.stroke(); if (draw > .1) { ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-10 - 60 * draw, 0); ctx.lineTo(60, 0); ctx.stroke(); ctx.fillStyle = '#C8D0DA'; ctx.beginPath(); ctx.moveTo(60, -7); ctx.lineTo(78, 0); ctx.lineTo(60, 7); ctx.fill(); } ctx.restore(); }
function arrow(x, y, a, len = 90) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(0, 0); ctx.stroke(); ctx.fillStyle = '#C8D0DA'; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(20, 0); ctx.lineTo(0, 8); ctx.fill(); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(-len - 14, -10); ctx.lineTo(-len + 10, 0); ctx.lineTo(-len - 14, 10); ctx.fill(); ctx.restore(); }
function figure(x, y, s, t, kind, o = {}) { // historical witnesses
  const look = { ibn: ['#2A7A5A', '#FFFFFF'], carpini: ['#6A4A2A', null], joinville: ['#3A4A9A', null], khan: ['#B8202A', GOLD] }[kind];
  person(x, y, s, t, { hat: 'none', col: look[0], skin: '#D9A070', point: o.point, wave: o.wave, flip: o.flip, walk: o.walk });
  if (kind === 'ibn') { ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y - 168 * s, 26 * s, 16 * s, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3A2A1A'; ctx.beginPath(); ctx.arc(x, y - 138 * s, 12 * s, 0, Math.PI); ctx.fill(); }
  if (kind === 'carpini') { ctx.fillStyle = '#6A4A2A'; ctx.beginPath(); ctx.arc(x, y - 156 * s, 24 * s, Math.PI * .9, Math.PI * 2.1); ctx.fill(); }
  if (kind === 'joinville') { ctx.fillStyle = '#E8C060'; ctx.beginPath(); ctx.arc(x, y - 160 * s, 22 * s, Math.PI, TAU); ctx.fill(); }
  if (kind === 'khan') { ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 22 * s, y - 166 * s); ctx.lineTo(x - 16 * s, y - 196 * s); ctx.lineTo(x, y - 184 * s); ctx.lineTo(x + 16 * s, y - 196 * s); ctx.lineTo(x + 22 * s, y - 166 * s); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2A1A10'; ctx.beginPath(); ctx.arc(x, y - 136 * s, 13 * s, 0, Math.PI); ctx.fill(); } }
function book(x, y, s, k, lines, col = '#F4E6C4') { if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#6A3A1E'; ctx.fillRect(-260, -170, 520, 340); ctx.fillStyle = col; ctx.fillRect(-245, -158, 240, 316); ctx.fillRect(5, -158, 240, 316); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(-245, -158, 490, 316);
  lines.forEach((l, i) => txt(l, i < 3 ? -125 : 125, -100 + (i % 3) * 90, 34, INK, { f: 'Montserrat', w: 800 })); ctx.restore(); }
function mapHorde(t, o = {}) { const k = o.k ?? 1; ctx.fillStyle = '#D9C9A0'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = 'rgba(120,90,50,.25)'; ctx.lineWidth = 2; for (let i = 0; i < 20; i++) { ctx.beginPath(); ctx.moveTo(0, i * 60); ctx.lineTo(W, i * 60 + 30); ctx.stroke(); }
  ctx.fillStyle = '#5A9AC8'; ctx.beginPath(); ctx.ellipse(470, 700, 230, 110, -.2, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(880, 760, 90, 190, .15, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(1320, 760, 60, 40, 0, 0, TAU); ctx.fill(); txt('ЧЁРНОЕ МОРЕ', 470, 700, 30, WHITE, { f: 'Montserrat', w: 800 }); txt('КАСПИЙ', 880, 760, 28, WHITE, { f: 'Montserrat', w: 800 }); txt('АРАЛ', 1320, 760, 22, WHITE, { f: 'Montserrat', w: 800 });
  if (k > 0) { ctx.save(); ctx.globalAlpha = .55 * k; ctx.fillStyle = GOLD; ctx.beginPath(); const P = [[180, 560], [330, 430], [620, 300], [980, 240], [1350, 230], [1700, 300], [1760, 520], [1560, 660], [1300, 860], [1050, 900], [900, 980], [760, 820], [650, 610], [380, 600]]; P.forEach(([a, b], i) => { const cx = 960, cy = 600, kk = eo(k); const px = cx + (a - cx) * kk, py = cy + (b - cy) * kk; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = '#B8862A'; ctx.lineWidth = 6; ctx.setLineDash([16, 10]); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  const river = (pts, name, nx, ny) => { ctx.strokeStyle = '#3A7AB8'; ctx.lineWidth = 7; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); txt(name, nx, ny, 30, '#1A4A7A', { f: 'Montserrat', w: 800 }); };
  river([[840, 600], [800, 480], [760, 360], [700, 250]], 'ВОЛГА', 700, 320); river([[1700, 520], [1650, 400], [1640, 260], [1600, 160]], 'ИРТЫШ', 1700, 230); river([[120, 520], [200, 600], [250, 640]], 'ДУНАЙ', 150, 480);
  if (o.sarai) { const sk = pop(t, o.sarai); if (sk) { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(830, 560, 16 * sk, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); paperCard(830, 500, 200, 64, sk, WHITE, 'САРАЙ', null, { pa: 38 }); } }
  if (o.kz) { const kk = pop(t, o.kz); if (kk) { paperCard(1350, 520, 420, 120, kk, WHITE, 'ДЕШТ-И-КЫПЧАК', 'СТЕПИ КАЗАХСТАНА', { pa: 40, pb: 30 }); } } }
function interior(t, z = 1) { ctx.save(); camera(t, z, z * 1.04, VO[cur_].t0, VO[cur_].t1); const g = ctx.createRadialGradient(960, 600, 100, 960, 600, 1100); g.addColorStop(0, '#8A5A32'); g.addColorStop(1, '#2A1A10'); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
  ctx.strokeStyle = '#C89A5A'; ctx.lineWidth = 8; for (let i = 0; i < 18; i++) { const a = Math.PI + i / 17 * Math.PI; ctx.beginPath(); ctx.moveTo(960 + Math.cos(a) * 140, 160 + Math.sin(a) * 40); ctx.lineTo(960 + Math.cos(a) * 1200, 560 + Math.sin(a) * 120); ctx.stroke(); }
  ctx.fillStyle = '#FFF6D0'; ctx.beginPath(); ctx.ellipse(960, 150, 130, 42, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8A5A2A'; ctx.lineWidth = 10; ctx.stroke(); ctx.beginPath(); ctx.moveTo(840, 150); ctx.lineTo(1080, 150); ctx.moveTo(960, 110); ctx.lineTo(960, 190); ctx.stroke();
  ctx.strokeStyle = 'rgba(200,150,90,.7)'; ctx.lineWidth = 5; for (let i = -10; i < 10; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 110, 560); ctx.lineTo(960 + (i + 1) * 110, 860); ctx.moveTo(960 + (i + 1) * 110, 560); ctx.lineTo(960 + i * 110, 860); ctx.stroke(); }
  ctx.fillStyle = '#7A2A1E'; ctx.fillRect(-100, 860, W + 200, 300); ctx.fillStyle = '#C8902A'; for (let i = 0; i < 12; i++) ctx.fillRect(i * 170, 900, 80, 14);
  // hearth + smoke up to the shanyrak
  ctx.fillStyle = '#3A2A1A'; ctx.beginPath(); ctx.ellipse(960, 930, 120, 30, 0, 0, TAU); ctx.fill(); for (let i = 0; i < 10; i++) { const v = (t * 1.5 + i / 10) % 1; ctx.fillStyle = `rgba(255,${130 + 90 * v | 0},40,${1 - v})`; ctx.beginPath(); ctx.arc(960 + (hash(i) - .5) * 90 * (1 - v), 920 - v * 140, 34 * (1 - v) + 6, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 8; i++) { const v = (t * .25 + i / 8) % 1; ctx.fillStyle = `rgba(220,220,220,${.35 * (1 - v)})`; ctx.beginPath(); ctx.arc(960 + 30 * Math.sin(v * 7 + i), lerp(780, 160, v), 30 + 50 * v, 0, TAU); ctx.fill(); } ctx.restore(); }
function camp(t, p, o = {}) { steppe(t, p, o.hy ?? 700); const n = o.n ?? 7, sp = o.speed ?? 30; for (let i = 0; i < n; i++) { const x = ((i * 330 + (o.move ? t * sp : 0)) % 2600) - 400, y = (o.hy ?? 700) + 70 + (i % 3) * 70, s = .45 + (i % 3) * .12; cart(x, y, s, t, { roll: o.move ? t : 0, camel: i % 3 === 1, smoke: i % 2 === 0, pull: o.pull ?? true }); } }
function herd(t, n = 14, y0 = 760, o = {}) { for (let i = 0; i < n; i++) { const x = 100 + hash(i * 3) * 1700 + (o.run ? t * 260 % 2400 - 400 : 0), y = y0 + hash(i * 7) * 220, s = .35 + .25 * (y - y0) / 220; hrs(o.run ? (x % 2400) - 300 : x, y, s, t + i, { col: ['#8A5A32', '#C8A070', '#3A2A20', '#E8DCC8', '#6A3A22'][i % 5], dark: '#2A1A10', graze: !o.run && i % 2 === 0, gallop: o.run ? t * 9 + i : undefined, saddle: false, dir: o.run ? 1 : (i % 2 ? 1 : -1) }); } }
function sarai(t, o = {}) { sky(t, o.p ?? 'day'); ctx.fillStyle = '#4A8AC0'; ctx.fillRect(-100, 820, W + 200, 300); for (let i = 0; i < 14; i++) { ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 3; const x = (hash(i) * W + t * 30) % W; ctx.beginPath(); ctx.moveTo(x, 860 + i * 15); ctx.lineTo(x + 70, 860 + i * 15); ctx.stroke(); }
  ctx.fillStyle = '#D9B47A'; ctx.fillRect(-100, 640, W + 200, 190); for (let i = 0; i < 22; i++) { const x = 40 + i * 88, h = 90 + 90 * hash(i * 5); ctx.fillStyle = ['#E8C890', '#D8B070', '#F0D8A8'][i % 3]; ctx.fillRect(x, 700 - h, 80, h + 40); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(x, 700 - h, 80, h + 40); if (i % 4 === 1) { ctx.fillStyle = '#3A8AA8'; ctx.beginPath(); ctx.arc(x + 40, 700 - h, 40, Math.PI, 0); ctx.fill(); ctx.stroke(); } if (i % 6 === 3) { ctx.fillStyle = '#E8D0A0'; ctx.fillRect(x + 30, 700 - h - 170, 20, 170); ctx.strokeRect(x + 30, 700 - h - 170, 20, 170); ctx.fillStyle = '#3A8AA8'; ctx.beginPath(); ctx.arc(x + 40, 700 - h - 170, 14, Math.PI, 0); ctx.fill(); } }
  for (let i = 0; i < 16; i++) { const v = ((t * .08 + i / 16) % 1); person(lerp(-60, W + 60, v), 800 + (i % 3) * 14, .55, t, { walk: true, col: ['#B8432E', KIP, '#2A7A5A', '#C8902A'][i % 4], hat: 'none', flip: i % 2 === 1, ph: i }); } }
function stars(t, n = 160) { for (let i = 0; i < n; i++) { const x = hash(i) * W, y = hash(i * 3) * 650, tw = .5 + .5 * Math.sin(t * 2.5 + i * 1.7); ctx.fillStyle = `rgba(255,252,235,${.3 + .7 * tw * hash(i * 9)})`; ctx.beginPath(); ctx.arc(x, y, .8 + 2.4 * hash(i * 5) ** 2, 0, TAU); ctx.fill(); } }
function fire(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const g = ctx.createRadialGradient(0, -40, 10, 0, -40, 320); g.addColorStop(0, 'rgba(255,170,70,.55)'); g.addColorStop(1, 'rgba(255,170,70,0)'); ctx.fillStyle = g; ctx.fillRect(-340, -360, 680, 680); ctx.fillStyle = '#4A2E18'; for (const a of [-.4, .4]) { ctx.save(); ctx.rotate(a); ctx.fillRect(-80, -12, 160, 24); ctx.restore(); }
  for (let i = 0; i < 12; i++) { const v = (t * 1.7 + i / 12) % 1; ctx.fillStyle = `rgba(255,${120 + 100 * v | 0},40,${1 - v})`; ctx.beginPath(); ctx.arc((hash(i) - .5) * 100 * (1 - v), -v * 180, 44 * (1 - v) + 6, 0, TAU); ctx.fill(); } ctx.restore(); }
function paiza(x, y, s, k = 1, t = 0) { if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(.06 * Math.sin(t * 2)); ctx.fillStyle = GOLD; ctx.strokeStyle = '#8A6A1A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-90, -220, 180, 440, 70); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF0A0'; ctx.beginPath(); ctx.arc(0, -180, 22, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#8A6A1A'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let c = 0; c < 3; c++) { ctx.beginPath(); ctx.moveTo(-40 + c * 40, -120); for (let i = 0; i < 6; i++) ctx.lineTo(-40 + c * 40 + (i % 2 ? 14 : -10), -110 + i * 52); ctx.stroke(); } ctx.restore(); }
function ladder(t, u) { // 10 → 100 → 1000 → 10000 grid
  const lv = u < .25 ? 0 : u < .5 ? 1 : u < .75 ? 2 : 3, n = [10, 100, 1000, 10000][lv], names = ['АРБАН', 'СОТНЯ', 'ТЫСЯЧА', 'ТУМЕН'];
  const cols = lv === 0 ? 10 : lv === 1 ? 20 : lv === 2 ? 50 : 125, rows = Math.ceil(n / cols), cell = Math.min(1500 / cols, 520 / rows), r = cell * .36;
  for (let i = 0; i < n; i++) { const cx = 960 - cols * cell / 2 + (i % cols + .5) * cell, cy = 520 - rows * cell / 2 + (Math.floor(i / cols) + .5) * cell; if (lv < 3) { ctx.fillStyle = i < 10 && lv === 0 ? KIP : '#2A4A7A'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); if (lv === 0) { ctx.fillStyle = '#D9A070'; ctx.beginPath(); ctx.arc(cx, cy - r * 1.6, r * .6, 0, TAU); ctx.fill(); cap(cx, cy - r * 1.9, r * .6); } } else { ctx.fillStyle = '#2A4A7A'; ctx.fillRect(cx - cell / 2, cy - cell / 2, cell * .8, cell * .8); } }
  plateB(names[lv] + ' = ' + n.toLocaleString('ru-RU'), 960, 900, lv === 3 ? RED : GOLD, 80); }
function plateB(s, x, y, col = GOLD, px = 90, rot = -.03) { const w = measure(s, px) + 110; paper(x, y, w, px * 1.5, col, { seed: 7, rot }); txt(s, x, y + 5, px, col === RED ? WHITE : INK, { rot, stroke: col === RED ? 7 : 0 }); }
function meat(x, y, s, k = 1) { if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#C8484A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 80, 40, .1, 0, TAU); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#F2D0C8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, -10); ctx.quadraticCurveTo(0, 10, 50, -12); ctx.stroke(); ctx.restore(); }
function bagKumis(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#7A4A2A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(-110, -150, -30, -220); ctx.lineTo(30, -220); ctx.quadraticCurveTo(110, -150, 80, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5A3418'; ctx.fillRect(-14, -270, 28, 60);
  ctx.strokeStyle = '#C89A5A'; ctx.lineWidth = 10; const ch = Math.sin(t * 8) * 30; ctx.beginPath(); ctx.moveTo(0, -200 + ch); ctx.lineTo(0, -420 + ch); ctx.stroke(); ctx.restore(); }
function bowl(x, y, s, fill = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#C89A5A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F6F0E2'; ctx.beginPath(); ctx.ellipse(0, 2, 64 * fill, 12, 0, 0, TAU); ctx.fill(); ctx.restore(); }
function sunArc(t, u) { const a = Math.PI * (1 - u), x = 960 + Math.cos(a) * 900, y = 760 - Math.sin(a) * 620; ctx.fillStyle = u < .15 || u > .85 ? '#FFB060' : '#FFF2B0'; ctx.beginPath(); ctx.arc(x, y, 70, 0, TAU); ctx.fill(); }
function skyMix(t, u) { // u 0 dawn → .5 noon → .8 dusk → 1 night
  const keys = [[0, PAL.dawn], [.45, PAL.noon], [.75, PAL.dusk], [.9, PAL.night]]; let i = 0; while (i < keys.length - 2 && u > keys[i + 1][0]) i++; const [a0, c0] = keys[i], [a1, c1] = keys[i + 1], f = clamp((u - a0) / (a1 - a0));
  const g = ctx.createLinearGradient(0, 0, 0, 760); for (let k = 0; k < 3; k++) g.addColorStop([0, .65, 1][k], mix(c0[k], c1[k], f)); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400); if (u > .8) { ctx.save(); ctx.globalAlpha = seg(u, .8, .95); stars(t, 140); ctx.restore(); } }

function S(t, id) { cur_ = id; const u = u_(t, id);
  switch (id) {
    case 0: { ctx.save(); camera(t, 1.15, 1.0, VO[0].t0 - .5, VO[0].t1 + .6); camp(t, 'dawn', { move: true, n: 9, speed: 40 }); ctx.restore(); title(t, VO[0].t0 + .4, VO[0].t1 + .5, 'ГОРОД, КОТОРЫЙ ЕДЕТ', 'ЗОЛОТАЯ ОРДА · 1333', 960, 150); return; }
    case 1: { ctx.save(); camera(t, 1.0, 1.25, VO[1].t0, VO[1].t1 + .6, 760, 760); steppe(t, 'dawn'); cart(520, 880, 1.0, t, { roll: t, smoke: true }); cart(1350, 820, .55, t, { roll: t, camel: true }); ctx.restore(); ['КОНИ', 'ВОЛЫ', 'ВЕРБЛЮДЫ'].forEach((s, i) => paperCard(420 + i * 540, 170, 380, 100, pop(t, Lp(.55 + i * .1)), [GOLD, WHITE, GOLD][i], s, null, { pa: 54, rot: (i - 1) * .03 })); return; }
    case 2: { steppe(t, 'dawn'); cart(lerp(300, 700, u), 860, .9, t, { roll: t, smoke: true }); G(t, u > .5 ? 'surprise' : 'neutral', { x: 1560 }); paperCard(560, 200, 600, 120, pop(t, Lp(.55)), WHITE, 'ДОМ ЕДЕТ ЗА ТРАВОЙ', null, { pa: 50 }); return; }
    case 3: { steppe(t, 'dawn'); sunArc(t, .08); warrior(760, 960, 2.2, t, { bow: true }); G(t, 'joy', { x: 1560 }); title(t, VO[3].t0 + .2, VO[3].t1 + .5, 'ОДИН ДЕНЬ', 'ОТ РАССВЕТА ДО НОЧИ', 760, 150); return; }
    case 4: { steppe(t, 'day'); ['КОНИ', 'ЛУК', 'ДЕСЯТОК'].forEach((s, i) => { const x = 360 + i * 520, k = pop(t, Lp(.3 + i * .15)); stamp(t, Lp(.3 + i * .15), String(i + 1), RED, x, 330); paperCard(x, 560, 400, 110, k, WHITE, '?', null, { pa: 80 }); }); G(t, 'sly'); return; }
    case 5: { skyMix(t, u); sunArc(t, clamp(u / .85)); steppeGroundOnly(t, u); clockFace(1640, 300, 110, lerp(360, 1320, u), 1, null); paperCard(640, 180, 640, 120, pop(t, Lp(.2)), GOLD, 'В КОНЦЕ: 20 СЕКУНД', 'ВЕСЬ ДЕНЬ', { pa: 54, pb: 44 }); return; }
    case 6: { mapHorde(t, { k: seg(t, Lp(.3), Lp(.9)) }); figure(1700, 1040, 1.6, t, 'khan', { point: true, flip: true }); title(t, VO[6].t0 + .1, VO[6].t1 + .5, 'УЛУС ДЖУЧИ', 'ОСНОВАЛ ХАН БАТЫЙ · 1242', 760, 120); return; }
    case 7: { ctx.save(); camera(t, 1, 1.12, VO[7].t0, VO[7].t1, 1300, 520); mapHorde(t, { k: 1, kz: Lp(.55) }); ctx.restore(); paperCard(300, 140, 460, 100, pop(t, Lp(.15)), WHITE, 'ДУНАЙ → ИРТЫШ', null, { pa: 48 }); return; }
    case 8: { steppe(t, 'day'); figure(800, 1000, 3, t, 'khan', { wave: true }); paperCard(1400, 300, 560, 140, pop(t, Lp(.1)), GOLD, 'ХАН УЗБЕК', '1313: ИСЛАМ — ГОСРЕЛИГИЯ', { pa: 60, pb: 36 }); G(t, 'neutral'); return; }
    case 9: { sarai(t); paperCard(960, 200, 760, 140, pop(t, Lp(.2)), WHITE, 'ТЮРКИ · КЫПЧАКИ', 'БОЛЬШИНСТВО ЖИТЕЛЕЙ ОРДЫ', { pa: 60, pb: 38 }); return; }
    case 10: { steppe(t, 'day'); figure(620, 1000, 2.6, t, 'ibn', { point: true }); book(1250, 560, 1, pop(t, Lp(.35)), ['ПОВОЗКИ', 'ЮРТЫ', 'КУМЫС', 'ХАН', 'САРАЙ', 'КОНИ']); paperCard(1250, 180, 520, 110, pop(t, Lp(.6)), GOLD, 'ИБН БАТТУТА · 1333', null, { pa: 46 }); return; }
    case 11: { ctx.save(); camera(t, 1.2, 1.0, VO[11].t0, VO[11].t1 + .5); camp(t, 'day', { move: true, n: 10, speed: 22 }); for (let i = 0; i < 3; i++) { const x = 300 + i * 600; ctx.fillStyle = '#E8D8B0'; ctx.fillRect(x, 520, 26, 200); ctx.fillStyle = '#3A8AA8'; ctx.beginPath(); ctx.arc(x + 13, 520, 20, Math.PI, 0); ctx.fill(); } ctx.restore(); title(t, VO[11].t0 + .3, VO[11].t1 + .5, '«ГОРОД В ПУТИ»', 'МЕЧЕТИ · БАЗАРЫ · ОЧАГИ', 960, 150); return; }
    case 12: { steppe(t, 'dawn'); warrior(900, 1000, 3.0, t, {}); paperCard(900, 240, 460, 130, pop(t, Lp(.2)), GOLD, 'ЕСЕН', 'СОБИРАТЕЛЬНЫЙ ОБРАЗ', { pa: 80, pb: 36 }); G(t, 'sly'); return; }
    case 13: { interior(t, 1); warrior(lerp(700, 760, u), 1060, 2.2, t, { col: KIP }); ['ВОЙЛОК', 'РЕШЁТКА', 'ОЧАГ', 'ДЫМОХОД'].forEach((s, i) => paperCard([300, 1620, 1250, 960][i], [420, 640, 960, 300][i], 260, 80, pop(t, Lp(.25 + i * .15)), WHITE, s, null, { pa: 40 })); return; }
    case 14: { interior(t, 1.1); bagKumis(560, 1000, 1.2, t); bowl(1160, 900, 1.6, 1); if (u > .6) G(t, 'fear', { x: 1560 }); else warrior(1200, 1060, 2, t, { point: true }); paperCard(900, 160, 680, 120, pop(t, Lp(.15)), GOLD, 'КУМЫС', 'КОБЫЛЬЕ МОЛОКО', { pa: 70, pb: 40 }); if (u > .6) stamp(t, Lp(.75), 'НЕ ПОНРАВИЛСЯ', RED, 900, 420); return; }
    case 15: { steppe(t, 'day'); herd(t, 16, 760); warrior(420, 1040, 2.2, t, { walk: true }); G(t, 'surprise'); return; }
    case 16: { steppe(t, 'day'); herd(t, 22, 740); bigNum(counter(t, Lp(.2), 2.4, 1, 1000) + '+', 960, 300, 170, GOLD, pop(t, Lp(.15))); paperCard(960, 480, 560, 90, pop(t, Lp(.6)), WHITE, 'ПОЧТИ ДАРОМ', null, { pa: 46 }); return; }
    case 17: { steppe(t, 'day'); figure(520, 1000, 2.6, t, 'carpini', { point: true }); hrs(1200, 980, 1.6, t, { graze: true }); [1, 2, 3, 4].forEach((d, i) => paperCard(1000 + i * 180, 300, 150, 110, pop(t, Lp(.55 + i * .08)), i < 3 ? WHITE : GOLD, 'ДЕНЬ ' + d, null, { pa: 30 })); paperCard(520, 180, 520, 100, pop(t, Lp(.05)), GOLD, 'ПЛАНО КАРПИНИ · 1246', null, { pa: 40 }); return; }
    case 18: { steppe(t, 'day'); const sw = u > .4; rider(lerp(300, 1500, u), 1000, 2.2, t, { gallop: t * 10, col: KIP }); hrs(lerp(50, 1250, u), 1010, 1.5, t, { gallop: t * 10 + 1, col: '#C8A070', saddle: false }); hrs(lerp(-150, 1050, u), 1050, 1.4, t, { gallop: t * 10 + 2, col: '#3A2A20', saddle: false }); if (sw) paperCard(960, 200, 640, 110, pop(t, Lp(.45)), GOLD, 'УСТАЛ → СВЕЖИЙ КОНЬ', null, { pa: 48 }); return; }
    case 19: { steppe(t, 'day'); hrs(760, 1000, 1.7, t, { col: '#C8A070' }); person(750, 770, 1.4, t, { hat: 'none', col: '#C8902A', skin: '#D9A070', wave: true }); paperCard(1350, 300, 420, 140, pop(t, Lp(.25)), GOLD, 'С 3 ЛЕТ', 'В СЕДЛЕ', { pa: 70, pb: 44 }); G(t, 'joy'); return; }
    case 20: { steppe(t, 'day'); ['МОЛОКО', 'СЫР', 'МЯСО'].forEach((s, i) => paperCard(420 + i * 380, 300, 320, 100, pop(t, Lp(.15 + i * .1)), WHITE, s, null, { pa: 48 })); hrs(1500, 980, 1.3, t, { graze: true }); if (u > .55) paperCard(800, 560, 640, 110, pop(t, Lp(.6)), RED, 'В КРАЙНЕМ СЛУЧАЕ — КРОВЬ', null, { pa: 44, ca: WHITE }); return; }
    case 21: { steppe(t, 'dusk'); darken(.3); plateB('МИФ?', 960, 460, RED, 180); G(t, 'sly'); return; }
    case 22: { steppe(t, 'day'); hrs(800, 980, 1.8, t, {}); meat(800, lerp(400, 680, eo(seg(t, Lp(.2), Lp(.45)))), 1.2, pop(t, Lp(.15))); paperCard(1400, 260, 520, 120, pop(t, Lp(.5)), WHITE, 'МЯСО ПОД СЕДЛОМ?', null, { pa: 46 }); G(t, 'surprise'); return; }
    case 23: { ctx.fillStyle = '#E8DCC0'; ctx.fillRect(0, 0, W, H); figure(500, 1000, 2.6, t, 'joinville', { point: true }); book(1200, 520, 1, pop(t, Lp(.15)), ['«СЫРОЕ', 'МЯСО', 'ПОД СЕДЛОМ»', '1309', 'ФРАНЦИЯ', '']); stamp(t, Lp(.55), 'НЕ БЫЛ В СТЕПИ', RED, 1200, 860); stamp(t, Lp(.85), 'МИФ', RED, 600, 300); return; }
    case 24: { steppe(t, 'noon'); sunArc(t, .5); warrior(800, 1040, 2.6, t, { bow: true, draw: .5 + .5 * Math.sin(t * 2) }); G(t, 'neutral'); return; }
    case 25: { ctx.fillStyle = '#E8DCC0'; ctx.fillRect(0, 0, W, H); const s = 2.4; ctx.save(); ctx.translate(960, 560); ctx.scale(s, s); const lay = [['ДЕРЕВО', '#8A5A2A'], ['РОГ', '#E8DCC0'], ['СУХОЖИЛИЯ', '#C8A070']]; ctx.restore(); bowShape(700, 560, 3.2, .2 + .6 * seg(t, Lp(.6), Lp(.9))); lay.forEach(([n, c], i) => paperCard(1350, 330 + i * 160, 420, 110, pop(t, Lp(.15 + i * .12)), c === '#E8DCC0' ? WHITE : GOLD, n, null, { pa: 50 })); return; }
    case 26: { steppe(t, 'noon'); figure(400, 1000, 2.4, t, 'carpini', { point: true }); const items = ['2 ЛУКА', '3 КОЛЧАНА', 'ТОПОР']; items.forEach((s, i) => { const k = pop(t, Lp(.25 + i * .18)); paperCard(900 + i * 330, 640, 300, 100, k, WHITE, s, null, { pa: 44 }); if (k) { if (i === 0) { bowShape(860, 420, 1.3, 0); bowShape(940, 420, 1.3, 0); } if (i === 1) for (let q = 0; q < 3; q++) { rr2(1190 + q * 40, 360, 34, 160, '#8A4A2A'); } if (i === 2) { ctx.strokeStyle = '#5A3418'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(1560, 520); ctx.lineTo(1560, 340); ctx.stroke(); ctx.fillStyle = '#A8B0BA'; ctx.beginPath(); ctx.moveTo(1560, 350); ctx.lineTo(1620, 330); ctx.lineTo(1620, 420); ctx.lineTo(1560, 400); ctx.fill(); } } }); return; }
    case 27: { ctx.fillStyle = '#2A2A3A'; ctx.fillRect(0, 0, W, H); const n = Math.round(lerp(0, 60, eo(seg(t, Lp(.5), Lp(.95))))); for (let i = 0; i < 60; i++) { if (i >= n) break; const x = 260 + (i % 30) * 48, y = i < 30 ? 380 : 700; arrow(x, y, -Math.PI / 2, i < 30 ? 120 : 160); } txt('ЛЁГКИЕ ≈30', 960, 200, 56, GOLD, { stroke: 6 }); txt('ТЯЖЁЛЫЕ ≈30', 960, 900, 56, GOLD, { stroke: 6 }); bigNum(String(n), 1760, 540, 120, WHITE, pop(t, Lp(.5))); return; }
    case 28: { ctx.fillStyle = '#3A2A1E'; ctx.fillRect(0, 0, W, H); arrow(1200, 540, 0, 500); const sw = Math.sin(t * 9) * 60; ctx.fillStyle = '#9AA0AA'; ctx.save(); ctx.translate(1240 + sw, 520); ctx.rotate(-.2); ctx.fillRect(-120, -16, 240, 32); ctx.fillStyle = '#5A3418'; ctx.fillRect(-220, -14, 100, 28); ctx.restore(); for (let i = 0; i < 8; i++) { const v = (t * 3 + i / 8) % 1; ctx.fillStyle = `rgba(255,220,120,${1 - v})`; ctx.beginPath(); ctx.arc(1220 + (hash(i) - .5) * 200 * v, 520 - 140 * v + 200 * v * v, 5, 0, TAU); ctx.fill(); } paperCard(600, 300, 520, 120, pop(t, Lp(.2)), GOLD, 'НАПИЛЬНИК', 'ОБЯЗАТЕЛЕН', { pa: 60, pb: 40 }); return; }
    case 29: { ctx.save(); camera(t, 1, 1.15, VO[29].t0, VO[29].t1, 900, 700); steppe(t, 'noon'); const [rx, ry] = rider(lerp(1500, 700, u), 1010, 2.4, t, { gallop: t * 10, dir: -1, back: true, bow: true, draw: .8 }); const f = seg(t, Lp(.6), Lp(.9)); if (f > 0) arrow(lerp(rx + 120, rx + 900, f), ry - 140, 0, 100); ctx.restore(); return; }
    case 30: { steppe(t, 'noon'); const k = u < .5 ? 0 : eo(seg(u, .5, .8)); for (let i = 0; i < 5; i++) rider(lerp(1300, 200, seg(u, 0, .5)) + i * 90 + k * 700 * 0, 900 + (i % 2) * 60, .8, t, { gallop: t * 10 + i, dir: u < .55 ? -1 : 1, col: KIP }); for (let i = 0; i < 6; i++) rider(lerp(1900, 900, seg(u, 0, .6)) + i * 140, 880 + (i % 3) * 50, .75, t, { gallop: t * 10 + i * 2, dir: -1, col: '#7A7A8A', cap: '#5A5A6A' }); if (u > .55) { for (let s = -1; s <= 1; s += 2) for (let i = 0; i < 3; i++) rider(960 + s * lerp(1100, 560, k) + s * i * 60, 820 + i * 100, .7, t, { gallop: t * 10 + i, dir: -s, col: KIP }); stamp(t, Lp(.75), 'ЛОВУШКА!', RED, 960, 300); } else paperCard(960, 220, 560, 110, pop(t, Lp(.1)), WHITE, 'ЛОЖНОЕ ОТСТУПЛЕНИЕ', null, { pa: 46 }); return; }
    case 31: { ctx.fillStyle = '#E8DCC0'; ctx.fillRect(0, 0, W, H); figure(420, 1000, 2.6, t, 'carpini', {}); plateB('ХИТРОСТЬ > СИЛА', 1180, 480, GOLD, 100); return; }
    case 32: { steppe(t, 'day'); for (let i = 0; i < 10; i++) warrior(380 + i * 130, 980, 1.1, t, { col: i === 4 ? RED : KIP, bow: true, draw: 0 }); paperCard(960, 240, 560, 120, pop(t, Lp(.5)), GOLD, '1 ИЗ 10', null, { pa: 80 }); return; }
    case 33: { ctx.fillStyle = '#E8DCC0'; ctx.fillRect(0, 0, W, H); ladder(t, u); return; }
    case 34: { steppe(t, 'day'); const chain = [['ХАН', 300], ['ТУМЕН', 650], ['ТЫСЯЧА', 1000], ['СОТНЯ', 1330], ['ДЕСЯТОК', 1640]]; chain.forEach(([s, x], i) => { const k = pop(t, Lp(.1 + i * .14)); paperCard(x, 520, 270, 90, k, i ? WHITE : GOLD, s, null, { pa: 40 }); if (k && i) { ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(chain[i - 1][1] + 140, 520); ctx.lineTo(x - 140, 520); ctx.stroke(); } }); const v = seg(t, Lp(.1), Lp(.85)); paiza(lerp(300, 1640, v), 380, .25, 1, t); return; }
    case 35: { ctx.fillStyle = '#3A1A1A'; ctx.fillRect(0, 0, W, H); figure(420, 1000, 2.4, t, 'carpini', { point: true }); book(1220, 480, 1, pop(t, Lp(.15)), ['БЕЖАЛ', 'БЕЗ', 'ПРИКАЗА', '=', 'КАЗНЬ', '']); return; }
    case 36: { ctx.fillStyle = '#3A1A1A'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) warrior(300 + i * 120, 960, 1.0, t, { col: KIP, flip: true }); warrior(1500, 960, 1.0, t, { col: KIP }); warrior(1640, 960, 1.0, t, { col: KIP }); ctx.strokeStyle = '#C8A070'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1460, 880); ctx.lineTo(1700, 880); ctx.stroke(); paperCard(1570, 600, 300, 80, pop(t, Lp(.1)), WHITE, 'ПЛЕН', null, { pa: 40 }); stamp(t, Lp(.7), 'НЕ ОТБИЛИ = СМЕРТЬ', RED, 760, 400); return; }
    case 37: { steppe(t, 'day'); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * .2; warrior(960 + Math.cos(a) * 360, 980 + Math.sin(a) * 90, 1.1, t, { col: KIP }); } paperCard(960, 240, 640, 120, pop(t, Lp(.4)), GOLD, '1 ЗА 9 · 9 ЗА 1', null, { pa: 60 }); return; }
    case 38: { steppe(t, 'day'); const r = lerp(900, 350, eo(u)); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; rider(960 + Math.cos(a) * r, 900 + Math.sin(a) * r * .28, .5, t, { gallop: t * 9 + i, dir: Math.cos(a) > 0 ? -1 : 1 }); } for (let i = 0; i < 6; i++) { ctx.fillStyle = '#C89A5A'; ctx.beginPath(); ctx.ellipse(960 + (hash(i) - .5) * r, 900 + (hash(i * 3) - .5) * r * .2, 30, 18, 0, 0, TAU); ctx.fill(); } figure(1700, 1040, 1.5, t, 'khan', { flip: true }); paperCard(960, 200, 600, 110, pop(t, Lp(.6)), GOLD, 'ОБЛАВА = УЧЕНИЯ', null, { pa: 48 }); return; }
    case 39: { steppe(t, 'dusk'); camp(t, 'dusk', { n: 6 }); rider(lerp(-200, 850, eo(seg(t, VO[39].t0, Lp(.5)))), 1000, 2.0, t, { gallop: t * 11, col: '#C8902A' }); paiza(1500, 460, .9, pop(t, Lp(.5)), t); return; }
    case 40: { steppe(t, 'dusk'); const n = 6; ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.beginPath(); ctx.moveTo(100, 860); ctx.lineTo(1820, 860); ctx.stroke(); ctx.setLineDash([]); for (let i = 0; i < n; i++) { const x = 160 + i * 320, k = pop(t, Lp(.2 + i * .08)); if (k) yurt(x, 860, .55 * k, {}); } paperCard(960, 220, 640, 120, pop(t, Lp(.1)), GOLD, 'ЯМ', 'СТАНЦИЯ: 30–60 КМ', { pa: 70, pb: 40 }); return; }
    case 41: { steppe(t, 'dusk'); const v = (u * 3) % 1; rider(lerp(-250, 2150, v), 1000, 2.0, t, { gallop: t * 12, col: '#C8902A' }); bigNum(counter(t, VO[41].t0, DURS[41] * .9, 0, 250) + ' КМ', 960, 280, 140, GOLD, 1); paperCard(960, 450, 420, 90, 1, WHITE, 'ЗА ДЕНЬ: 200–300', null, { pa: 40 }); return; }
    case 42: { ctx.fillStyle = '#F2E6CC'; ctx.fillRect(0, 0, W, H); plateB('ЯМ → ЯМЩИК', 960, 460, GOLD, 140); hrs(960, 980, 1.2, t, { gallop: t * 10 }); return; }
    case 43: { mapHorde(t, { k: 1, sarai: Lp(.4) }); ctx.save(); ctx.globalAlpha = .9; rider(lerp(1500, 900, u), 620, .4, t, { gallop: t * 12, dir: -1, col: '#C8902A' }); ctx.restore(); return; }
    case 44: { mapHorde(t, { k: 1 }); const a = pop(t, Lp(.1)), b = pop(t, Lp(.55)); if (a) { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(840, 600, 16, 0, TAU); ctx.fill(); paperCard(840, 650, 300, 60, a, WHITE, 'САРАЙ-БАТУ', null, { pa: 30 }); } if (b) { ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(800, 470, 16, 0, TAU); ctx.fill(); paperCard(800, 410, 300, 60, b, GOLD, 'НОВЫЙ САРАЙ', null, { pa: 30 }); arrowLine([[840, 590], [800, 480]], seg(t, Lp(.5), Lp(.8)), RED, 8); } return; }
    case 45: { ctx.save(); camera(t, 1, 1.15, VO[45].t0, VO[45].t1); sarai(t); ctx.restore(); figure(1700, 1050, 1.5, t, 'ibn', { flip: true, point: true }); paperCard(800, 180, 640, 120, pop(t, Lp(.3)), WHITE, '«ГОРОД ОГРОМЕН»', null, { pa: 54 }); return; }
    case 46: { sarai(t); const N = ['МОНГОЛЫ', 'КЫПЧАКИ', 'АЛАНЫ', 'ЧЕРКЕСЫ', 'РУССКИЕ', 'ГРЕКИ']; N.forEach((s, i) => paperCard(240 + i * 290, 260 + (i % 2) * 120, 270, 80, pop(t, Lp(.15 + i * .1)), [GOLD, WHITE][i % 2], s, null, { pa: 36 })); return; }
    case 47: { sarai(t); person(760, 1000, 2.2, t, { hat: 'none', col: '#C84A7A', skin: '#D9A070' }); person(1060, 1000, 2.2, t, { hat: 'none', col: '#2A7A5A', skin: '#D9A070' }); paperCard(960, 220, 560, 110, pop(t, Lp(.4)), WHITE, 'БЕЗ ПОКРЫВАЛ', null, { pa: 54 }); return; }
    case 48: { ctx.fillStyle = '#6A1A2A'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = GOLD; ctx.fillRect(560, 300, 800, 30); figure(960, 900, 2.2, t, 'khan', {}); for (let i = 0; i < 4; i++) person(i < 2 ? 600 + i * 150 : 1170 + (i - 2) * 150, 900, 1.9, t, { hat: 'none', col: ['#C84A7A', '#2A7A5A', '#C8902A', '#3A6AA8'][i], skin: '#D9A070' }); paperCard(960, 180, 640, 110, pop(t, Lp(.55)), GOLD, 'СВОИ ЗЕМЛИ И ДОХОДЫ', null, { pa: 46 }); return; }
    case 49: { steppe(t, 'night'); stars(t); yurt(1400, 860, .9, { smoke: t }); fire(700, 960, 1.2, t); warrior(900, 1000, 1.8, t, { col: KIP }); hrs(300, 980, 1.1, t, { graze: true, col: '#3A2A20' }); return; }
    case 50: { steppe(t, 'night'); stars(t); camp(t, 'night', { n: 6 }); stars(t); paperCard(960, 220, 600, 110, pop(t, Lp(.4)), WHITE, 'ЗАВТРА — ДАЛЬШЕ', null, { pa: 50 }); return; }
    case 51: { steppe(t, 'dusk'); ['КОНИ', 'ЛУК', 'ДЕСЯТОК'].forEach((s, i) => { const x = 360 + i * 600, k = pop(t, Lp(.15 + i * .25)); stamp(t, Lp(.15 + i * .25), String(i + 1), RED, x, 330); paperCard(x, 560, 460, 120, k, i === 1 ? GOLD : WHITE, s, null, { pa: 70 }); }); G(t, 'joy'); return; }
    case 52: { steppe(t, 'dawn'); clockFace(960, 500, 200, 360, pop(t, Lp(.1)), null); G(t, 'surprise'); return; }
    case 53: { mapHorde(t, { k: 1 - .6 * seg(u, .4, 1) }); bigNum('1242 → 1502', 960, 300, 130, GOLD, pop(t, Lp(.2))); return; }
    case 54: { camp(t, 'dusk', { move: true, n: 8, speed: 30 }); ['ГОРОДА', 'МОНЕТЫ', 'СЛОВА'].forEach((s, i) => paperCard(480 + i * 480, 220, 380, 100, pop(t, Lp(.15 + i * .12)), WHITE, s, null, { pa: 50 })); return; }
    case 55: { steppe(t, 'dawn'); G(t, 'joy', { x: 960, s: .55, y: 1200 }); return; }
  } }
function rr2(x, y, w, h, col) { ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 10); ctx.fill(); ctx.stroke(); for (let i = 0; i < 4; i++) arrow(x - 10 + i * 7, y + 6, -Math.PI / 2, 40); }
function steppeGroundOnly(t, u) { const hy = 760, dark = u > .85 ? .55 : u > .7 ? .3 : 0; const g = ctx.createLinearGradient(0, hy, 0, H); g.addColorStop(0, mix(GRASS_A, '#2A2A30', dark)); g.addColorStop(1, mix(GRASS_B, '#14141A', dark)); ctx.fillStyle = g; ctx.fillRect(-200, hy, W + 400, H - hy + 200); }
function timelapse(t) { const a = PA.timelapse.t0, u = seg(t, a + .3, a + 23); skyMix(t, u); sunArc(t, clamp(u / .85)); if (u > .85) { ctx.fillStyle = '#FFF6D0'; ctx.beginPath(); ctx.arc(1500, 220, 60, 0, TAU); ctx.fill(); } steppeGroundOnly(t, u);
  const ph = u * 6; // events across the day
  for (let i = 0; i < 6; i++) { const x = ((i * 340 + u * 900) % 2400) - 300; cart(x, 860 + (i % 2) * 60, .45, t * 4, { roll: t * 4, smoke: true, camel: i % 3 === 1 }); }
  if (u > .2 && u < .45) herd(t * 3, 10, 760, { run: true }); if (u > .45 && u < .62) { const v = seg(u, .45, .62); rider(lerp(200, 1700, v), 980, 1.1, t, { gallop: t * 14, bow: true, back: true, draw: .8 }); }
  if (u > .62 && u < .78) rider(lerp(-200, 2100, seg(u, .62, .78)), 980, 1.1, t, { gallop: t * 16, col: '#C8902A' }); if (u > .8) fire(700, 1000, 1, t);
  const mins = lerp(5 * 60, 23 * 60, u); paper(1640, 140, 340, 120, WHITE, { seed: 80 }); txt(hhmm(mins), 1640, 148, 80, INK);
  const lbl = u < .2 ? 'РАССВЕТ · КУМЫС' : u < .45 ? 'ТАБУН' : u < .62 ? 'ПОЛДЕНЬ · ЛУК' : u < .8 ? 'ВЕЧЕР · ГОНЕЦ' : 'НОЧЬ · КОСТЁР'; paper(380, 140, 560, 100, GOLD, { seed: 81 }); txt(lbl, 380, 146, 46, INK); }
function endCard(t) { steppe(t, 'dusk'); ctx.fillStyle = 'rgba(20,10,30,.35)'; ctx.fillRect(0, 0, W, H);
  [[520, 470], [1400, 470]].forEach(([x, y], i) => { ctx.save(); ctx.strokeStyle = WHITE; ctx.lineWidth = 6; ctx.setLineDash([20, 12]); ctx.strokeRect(x - 330, y - 186, 660, 372); ctx.restore(); txt(i ? 'ЕЩЁ ИСТОРИЯ' : 'СМОТРИ ДАЛЬШЕ', x, y, 54, WHITE, { stroke: 6 }); });
  txt('PastSpark', 960, 140, 90, GOLD, { stroke: 10 }); gur(t, 960, 1180, .3, { expr: 'joy', talk: false }); const f = seg(t, DUR - 1, DUR); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); } }
function SCENE(t) { const sc = sceneAt(t); ctx.save(); if (sc === 'timelapse') timelapse(t); else if (sc === 'end') endCard(t); else S(t, +sc.slice(1)); ctx.restore(); }
// ---------- thumbnails ----------
function thumb(k) { const t = 2;
  if (k === 'A') { camp(t, 'dusk', { n: 7 }); rider(620, 1000, 1.9, t, { gallop: 1, bow: true, draw: .8, col: KIP }); plateB('ОДИН ДЕНЬ', 1380, 300, GOLD, 120, -.05); plateB('ВОИНА ОРДЫ', 1380, 520, RED, 110, .03); return; }
  if (k === 'B') { steppe(t, 'noon'); rider(700, 1000, 2.0, t, { gallop: 1, dir: -1, back: true, bow: true, draw: .9 }); plateB('3 СЕКРЕТА', 1420, 330, RED, 130, -.04); plateB('СТЕПНОЙ АРМИИ', 1420, 560, GOLD, 90, .03); return; }
  if (k === 'C') { mapHorde(t, { k: 1, sarai: -1 }); gur(t, 1600, 1250, .55, { expr: 'surprise', talk: false }); plateB('ЗОЛОТАЯ ОРДА', 760, 300, GOLD, 120, -.04); plateB('ИЗНУТРИ', 760, 520, RED, 120, .03); return; } }
// ---------- render ----------
function render(t) {
  t_ = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.lineCap = 'butt'; ctx.setLineDash([]);
  if (THUMB) { thumb(THUMB); return; }
  SCENE(t); chapterCard(t);
  for (const c of CHS) tear(t, CHT[c] - .55); tear(t, PA.end.t0 - .55);
  const f = 1 - seg(t, 0, .15); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (const id of ORDER) { ev(0, 'voice', { id: String(id), at: VO[id].t0 }); ev(VO[id].t0 + .15, 'pop'); }
for (const c of CHS) { ev(CHT[c] - .55, 'tear'); ev(CHT[c], 'chapter', { name: c }); }
ev(.05, 'boom'); ev(VO[0].t0, 'gallop', { d: DURS[0] + 1 }); ev(VO[18].t0, 'gallop', { d: DURS[18] }); ev(VO[29].t0, 'gallop', { d: DURS[29] }); ev(VO[30].t0, 'gallop', { d: DURS[30] }); ev(VO[39].t0, 'gallop', { d: DURS[39] * .6 }); ev(VO[41].t0, 'gallop', { d: DURS[41] }); ev(VO[38].t0, 'gallop', { d: DURS[38] });
for (const [i, f] of [[4, .3], [4, .45], [4, .6], [14, .75], [23, .55], [23, .85], [30, .75], [36, .7], [51, .15], [51, .4], [51, .65]]) ev(L(i, f), 'stamp');
for (let i = 0; i < 10; i++) ev(L(16, .2) + i * .24, 'tick'); ev(L(29, .6), 'whoosh'); ev(L(27, .5), 'patter'); ev(L(28, .1), 'crunch');
ev(PA.timelapse.t0, 'riser', { d: 23 }); for (let i = 0; i < 24; i++) ev(PA.timelapse.t0 + .3 + 22.7 * i / 23, 'tick'); ev(PA.timelapse.t0 + 23, 'bell');
window.DUR = DUR; window.EV = EV; window.render = render; window.CHAPTERS = Object.fromEntries(Object.entries(CHT)); window.PA = PA; window.VO = VO;
Promise.all([load('gur', '/films/gur/img/gur_key.png'), document.fonts.load('400 60px Russo'), document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { prepGur(); render(0); window.READY = true; });
window.THUMBF = k => { ctx.setTransform(1, 0, 0, 1, 0, 0); t_ = 2; thumb(k); };
