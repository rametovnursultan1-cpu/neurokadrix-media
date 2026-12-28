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

