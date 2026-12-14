// PastSpark · «Почему не спаслись Помпеи?» · Gur (paper puppet) · 1920x1080 · all art in code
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
for (const id of ORDER) { V(id); if (id === 103) P('m1', 1.8); if (id === 106) P('m2', 1.8); if (id === 110) P('m3', 1.8); if (id === 35) P('timelapse', 20.5); } P('end', 12);
let tt = .5; const VO = {}, PA = {};
for (const it of PLAN) { const d = it.k === 'vo' ? DURS[it.id] : it.d; it.t0 = tt; it.t1 = tt + d; if (it.k === 'vo') VO[it.id] = it; else PA[it.name] = it; tt += d + (it.k === 'vo' ? .6 : .3); }
const DUR = tt + .3;
const L = (i, f = 0) => VO[i].t0 + DURS[i] * f;
function lineAt(t) { let cur = PLAN[0]; for (const it of PLAN) if (t >= it.t0 - .2) cur = it; return cur; }
const CH = [[0, 'open'], [5, 'city'], [10, 'wake'], [19, 'pumice'], [25, 'pliny'], [31, 'surge'], [36, 'after'], [114, 'final']];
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
const CHS = ['city', 'wake', 'pumice', 'pliny', 'surge', 'after'];
function progress(t) { return; }
//   paper(100, 96, 160, 160, 'rgba(14,24,60,.85)', { seed: 3, line: false }); hourglass(100, 96, 62, n, t); if (t >= L(40, .85)) glitter(t, 100, 96, 260, L(40, .85)); }
function chapterActive(t) { for (const c of CHS) if (t > CHT[c] - .1 && t < CHT[c] + 2.9) return true; return false; }
const CHN = { city: ['ПОМПЕИ', 'ГОРОД У ГОРЫ'], wake: ['ГОРА', 'ПРОСЫПАЕТСЯ'], pumice: ['ДОЖДЬ', 'ИЗ КАМНЕЙ'], pliny: ['АДМИРАЛ', 'ПЛИНИЙ'], surge: ['УТРО', 'ВТОРОГО ДНЯ'], after: ['1700 ЛЕТ', 'ПОД ПЕПЛОМ'] };
function chapterCard(t) { for (const [c, [a, b]] of Object.entries(CHN)) { const t0 = CHT[c] - .1, k = pop(t, t0, t0 + 2.6, .4); if (!k) continue; paper(960, 150, Math.max(measure(a, 70), measure(b, 64)) + 120, 180, WHITE, { k, rot: -.02, seed: 9 }); txt(a, 960, 118, 70, INK, { k, rot: -.02 }); txt(b, 960, 190, 64, RED, { k, rot: -.02 }); } }
const GX = 1720, GY = 1175, GS = .44;
const G = (t, expr, o = {}) => gur(t, o.x ?? GX, o.y ?? (o.prop ? 1045 : GY), o.s ?? GS, { expr, ...o });
const u_ = (t, i) => seg(t, VO[i].t0, VO[i].t1);

// ---------- scenes ----------
// ---------- «3 ошибки» scenes (pompeii2, 14.12) ----------
const MIST = { 103: ['ОШИБКА №1', 'НЕ ПОВЕРИТЬ ЗНАКАМ', RED], 106: ['ОШИБКА №2', 'ОСТАТЬСЯ И ПЕРЕЖДАТЬ', ORNG], 110: ['ОШИБКА №3', 'УЙТИ СЛИШКОМ ПОЗДНО', '#8A2A5A'] };
function mistakeCard(t, id) { const [a, b, col] = MIST[id]; const t0 = VO[id].t0; sky2(t, 'ashnight'); volcano(960, 1000, .6, t, { burn: 1, glow: .6, noVines: true }); darken(.45);
  const k = pop(t, t0 - .1, 1e9, .45); paper(960, 470, 1250, 380, col, { k, rot: -.02, seed: id }); txt(a, 960, 380, 120, WHITE, { k, rot: -.02, stroke: 10 }); txt(b, 960, 540, fit(b, 1150, 92), GOLD, { k, rot: -.02, stroke: 8 });
  for (let i = 0; i < 3; i++) { const on = i < [103, 106, 110].indexOf(id) + 1; paper(760 + i * 200, 820, 150, 150, on ? col : 'rgba(255,255,255,.15)', { seed: i + 50, line: on }); txt(String(i + 1), 760 + i * 200, 826, 90, on ? WHITE : 'rgba(255,255,255,.5)', { stroke: on ? 6 : 0 }); }
  G(t, 'fear', { x: 1760, s: .38 }); }
function teaser(t) { sky2(t, 'ashday'); volcano(960, 1000, .7, t, { burn: .6, smoke: true }); darken(.3);
  [['№1', RED], ['№2', ORNG], ['№3', '#8A2A5A']].forEach(([s, col], i) => { const k = pop(t, L(100, .25 + i * .15)); paper(480 + i * 480, 560, 380, 300, col, { k, seed: 60 + i, rot: (i - 1) * .04 }); txt('ОШИБКА', 480 + i * 480, 500, 58, WHITE, { k, stroke: 6 }); txt(s, 480 + i * 480, 600, 110, GOLD, { k, stroke: 8 }); });
  title(t, VO[100].t0, VO[100].t1 + .3, 'ТРИ РОКОВЫЕ ОШИБКИ', null, 960, 170, GOLD); G(t, 'sly', { x: 1760, s: .38 }); }
function newScene(t, id) {
  const u = u_(t, id);
  if (id === 100) return teaser(t);
  if (MIST[id]) return mistakeCard(t, id);
  if (id === 101) { sky(t, 'noon'); ground(t, 860, '#C8A878'); town(t, 880, {}); for (let i = 0; i < 9; i++) amphora(260 + i * 160, 990, .32, t, 0); paperCard(960, 190, 620, 120, pop(t, L(101, .45)), GOLD, 'ГАРУМ', 'РЫБНЫЙ СОУС', { pa: 70, pb: 40 }); G(t, 'joy', { x: 1780, s: .38 }); return; }
  if (id === 102) { sky(t, 'day'); volcano(960, 900, 1, t, {}); ground(t, 900, '#C8A878'); paperCard(520, 200, 640, 120, pop(t, L(102, .1)), WHITE, 'ИЗВЕРЖЕНИЯ', 'НИКТО НЕ ПОМНИЛ', { pa: 56, pb: 44 }); paperCard(1400, 200, 640, 120, pop(t, L(102, .6)), GOLD, 'ВУЛКАНОЛОГОВ', 'ЕЩЁ НЕ БЫЛО', { pa: 56, pb: 44 }); G(t, 'neutral'); return; }
  if (id === 104) { const sh = 8 * Math.abs(Math.sin(t * 9)); ctx.save(); ctx.translate(sh * Math.sin(t * 60), 0); vista(t, { smoke: true }); ctx.restore(); scrollCard(1450, 280, pop(t, L(104, .1)), ['ПЛИНИЙ МЛАДШИЙ:', '«ТРЯСЛО МНОГО ДНЕЙ»'], { w: 640, h: 210 }); paperCard(460, 240, 520, 110, pop(t, L(104, .6)), WHITE, '«ДЕЛО ПРИВЫЧНОЕ»', null, { pa: 50 }); G(t, 'sly'); return; }
  if (id === 105) { sky(t, 'sunset' in PAL ? 'day' : 'day'); vista(t, { smoke: true, glow: .5 + .3 * Math.sin(t * 3), col: .08 }); darken(.15); title(t, VO[105].t0, VO[105].t1 + .3, 'ГОРА ПРЕДУПРЕЖДАЛА', null, 960, 180, GOLD); G(t, 'fear', { mark: '!' }); return; }
  if (id === 107) { sky2(t, 'ashday'); ground(t, 860, '#8E8476'); house(960, 880, 620, 420, t, { dmg: seg(u, .6, 1) }); pumiceLayer(880, lerp(30, 100, u), t); pumiceFall(t, 120, .9); paperCard(960, 170, 640, 110, pop(t, L(107, .55)), RED, 'ТОННЫ КАМНЯ', null, { ca: WHITE, pa: 60 }); return; }
  if (id === 108) { sky2(t, 'ashnight'); ground(t, 860, '#5A524A'); town(t, 880, { lit: true, dmg: .3 }); pumiceLayer(880, 90, t); pumiceFall(t, 120, .9); clockFace(220, 260, 90, (t - VO[108].t0) * 300 + 18 * 60, 1); paperCard(1400, 220, 560, 120, pop(t, L(108, .3)), GOLD, '≈ 32 ЧАСА', null, { pa: 70 }); return; }
  if (id === 109) { sky2(t, 'ashnight'); waterBand(t, 820, '#1A2A4A', '#0A1228'); galley(700, 860, .8, t); pumiceFall(t, 90, .8); paperCard(960, 200, 640, 110, pop(t, L(109, .1)), WHITE, 'ДАЖЕ АДМИРАЛ…', null, { pa: 56 }); G(t, 'fear'); return; }
  if (id === 111) { sky2(t, 'ashday'); ctx.fillStyle = '#8A827A'; ctx.fillRect(0, 380, W, 700); const k1 = pop(t, L(111, .15)), k2 = pop(t, L(111, .3)), k3 = pop(t, L(111, .45));
    for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(520 + i * 30, 760 - i * 8); ctx.scale(k1, k1); ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 46, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.translate(960, 760); ctx.scale(k2, k2); ctx.strokeStyle = GOLD; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.stroke(); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, -70, 22, 0, TAU); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(1380, 760); ctx.scale(k3, k3); ctx.strokeStyle = '#B8B0A2'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(-60, 0, 36, 0, TAU); ctx.moveTo(-24, 0); ctx.lineTo(90, 0); ctx.moveTo(60, 0); ctx.lineTo(60, 34); ctx.moveTo(85, 0); ctx.lineTo(85, 26); ctx.stroke(); ctx.restore();
    [['МОНЕТЫ', 600], ['УКРАШЕНИЯ', 960], ['КЛЮЧИ', 1380]].forEach(([s, x], i) => paperCard(x, 940, 300, 90, [k1, k2, k3][i], WHITE, s, null, { pa: 44, seed: 70 + i })); G(t, 'neutral', { x: 1780, s: .38 }); return; }
  if (id === 112) { sky2(t, 'ashnight'); ground(t, 860, '#5A524A'); town(t, 880, { dmg: .8 }); pumiceLayer(880, 110, t); pumiceFall(t, 100, .8); for (let i = 0; i < 4; i++) { const x = 300 + ((t * 60 + i * 260) % 1300); runner(x, 990, .8, t, { bag: true }); torch(x + 40, 1000, t); } paperCard(960, 190, 620, 110, pop(t, L(112, .7)), RED, 'СЛИШКОМ ПОЗДНО', null, { ca: WHITE, pa: 56 }); return; }
  if (id === 113) { sky2(t, 'ashday'); ctx.fillStyle = '#8A827A'; ctx.fillRect(0, 380, W, 700); castFigure(760, 860, 1.8, 1, '#F2EEE6'); castFigure(1300, 900, 1.2, 1, '#E8E2D6'); paperCard(960, 200, 760, 120, pop(t, L(113, .4)), WHITE, 'НЕ СТАТУИ', 'ФОРМЫ, ОСТАВЛЕННЫЕ ПЕПЛОМ', { pa: 60, pb: 36 }); return; }
  if (id >= 114 && id <= 117) { sky2(t, 'sunset'); volcano(960, 1080, .6, t, { smoke: true }); darken(.3); title(t, VO[114].t0, 1e9, 'ТРИ ОШИБКИ', null, 960, 150, RED);
    [[115, 'НЕ ПОВЕРИТЬ', 'ЗНАКАМ', RED], [116, 'ПЕРЕЖДАТЬ', 'ДОМА', ORNG], [117, 'УЙТИ', 'СЛИШКОМ ПОЗДНО', '#8A2A5A']].forEach(([vid, a, b, col], i) => { if (!VO[vid] || t < VO[vid].t0 - .1) return; paperCard(380 + i * 580, 560, 520, 280, pop(t, VO[vid].t0), col, (i + 1) + '. ' + a, b, { ca: WHITE, cb: GOLD, pa: 56, pb: 50, seed: 80 + i, rot: (i - 1) * .03 }); });
    G(t, id === 117 ? 'neutral' : 'sly', { x: 1780, s: .34 }); return; }
  if (id === 118) { sky(t, 'dawn'); ground(t, 880, '#C8A878'); for (let i = 0; i < 5; i++) person(400 + i * 260, 960, 1.1, t, { hat: 'none', col: ['#2F5A8A', '#8A3A2A', '#6A5A2A', '#3A6A4A', '#6A3A6A'][i], skin: '#D9A070' }); paperCard(960, 200, 760, 120, pop(t, L(118, .45)), WHITE, 'БЕРЕГЛИ · ЖДАЛИ · НАДЕЯЛИСЬ', null, { pa: 48 }); return; }
  if (id === 119) { sky(t, 'dawn'); ground(t, 880, '#C8A878'); clockFace(620, 560, 170, (t - VO[119].t0) * 200, pop(t, VO[119].t0)); amphora(1300, 640, .7, t, 0); txt('>', 960, 560, 200, GOLD, { stroke: 12, k: pop(t, L(119, .4)) }); title(t, L(119, .3), 1e9, 'ВРЕМЯ ДОРОЖЕ ВЕЩЕЙ', null, 960, 170, GOLD); G(t, 'joy'); return; }
  if (id === 120) { sky(t, 'dawn'); ground(t, 880, '#C8A878'); paperCard(760, 200, 1000, 140, pop(t, VO[120].t0), GOLD, 'КАКАЯ ОШИБКА СТРАШНЕЕ?', 'ПИШИ 1, 2 ИЛИ 3 ↓', { pa: 60, pb: 46 }); [['1', RED], ['2', ORNG], ['3', '#8A2A5A']].forEach(([s, col], i) => { const k = pop(t, L(120, .3 + i * .1)); paper(460 + i * 300, 560, 220, 220, col, { k, seed: 90 + i }); txt(s, 460 + i * 300, 566, 140, WHITE, { k, stroke: 8 }); }); G(t, 'sly', { x: 1620, s: .5 }); return; }
}

function SCENE(t) {
  const sc = sceneAt(t); const id = sc[0] === 'L' ? +sc.slice(1) : -1; ctx.save();
  if (sc === 'timelapse') timelapse(t); else if (sc === 'end') endCard(t); else if (id >= 100 || id === 120) newScene(t, id);
  else if (id <= 4) openScene(t, id); else if (id <= 9) cityScene(t, id); else if (id <= 12) wakeScene(t, id); else if (id <= 15) cloudScene(t, id);
  else if (id <= 18) mythScene(t, id); else if (id <= 24) pumiceScene(t, id); else if (id <= 30) plinyScene(t, id); else if (id <= 35) surgeScene(t, id);
  else if (id <= 39) afterScene(t, id); else if (id === 40) finalScene(t, id); else ctaScene(t, id);
  ctx.restore();
}
function vista(t, o = {}) { // sky + volcano + town
  const vs = o.vs ?? .75; sky2(t, o.p ?? 'day'); volcano(960, 860, vs, t, { smoke: o.smoke, burn: o.burn, glow: o.glow });
  if (o.col) column(960, 860 - 555 * vs, vs * .68, t, o.col, { bolt: o.bolt, drift: o.drift });
  ground(t, 860, o.gcol ?? '#C8A878'); town(t, 880, { dmg: o.dmg, lit: o.lit, shake: o.shake, crack: o.crack }); if (o.pum) pumiceLayer(880, o.pum, t); }
function openScene(t, id) {
  if (id === 0) { const u = u_(t, 0); ctx.save(); camera(t, 1.15, 1, VO[0].t0 - .5, VO[0].t1); vista(t, { smoke: true, col: lerp(.3, .75, u), bolt: true }); for (let i = 0; i < 5; i++) runner(300 + ((t * 60 + i * 300) % 1400), 1010, .7, t, { col: undefined }); ctx.restore();
    const k = pop(t, .3); paper(960, 975, 900, 170, RED, { k, rot: -.02, seed: 2 }); txt('ДО КОНЦА ГОРОДА', 960, 937, 64, WHITE, { k, stroke: 6 }); txt('< 24 ЧАСОВ', 960, 1010, 66, GOLD, { k, stroke: 6, rot: -.02 }); }
  if (id === 1) { sky(t, 'day'); volcano(760, 900, .95, t, { smoke: true }); ground(t, 960, '#C8A878'); G(t, t < L(1, .6) ? 'neutral' : 'sly', { x: 1450, s: .55 });
    paperCard(560, 200, 520, 120, pop(t, L(1, .35)), WHITE, 'ГОРЫ НЕ ВЗРЫВАЮТСЯ', null, { pa: 46 }); paperCard(560, 340, 300, 100, pop(t, L(1, .8)), GOLD, 'ОБЫЧНО…', null, { pa: 50 }); }
  if (id === 2) { vista(t, { col: .3, smoke: true }); darken(.35); const k = pop(t, VO[2].t0); paper(900, 300, 1200, 220, WHITE, { k, seed: 4 }); txt('ПОЧЕМУ НЕ СПАСЛИСЬ?', 900, 260, 84, INK, { k }); txt('У НИХ БЫЛИ ЧАСЫ', 900, 345, 60, RED, { k });
    clockFace(900, 650, 120, (t - VO[2].t0) * 400, pop(t, L(2, .5))); G(t, 'surprise', { mark: '?' }); }
  if (id === 3) { sky2(t, 'ashday'); volcano(960, 760, .9, t, { burn: .5 }); column(960, 760 - 500, .5, t, 1, { drift: true }); pumiceFall(t, 60, .7); ground(t, 900, '#9A8E7E'); town(t, 920, { dmg: .4 });
    const k = pop(t, VO[3].t0); clockFace(420, 300, 120, (t - VO[3].t0) * 2400, k); paperCard(1300, 220, 620, 140, pop(t, L(3, .3)), GOLD, '24 ЧАСА →', '20 СЕКУНД', { pa: 60, pb: 52 }); G(t, 'joy', { x: 1750 }); }
  if (id === 4) { sky(t, 'noon'); ground(t, 900, '#D8B888'); const k = pop(t, L(4, .25)); amphora(820, 560, 1.4 * k, t, 1); txt('СЧИТАЙ!', 820, 140, 90, GOLD, { stroke: 10, k: pop(t, L(4, .6)) }); paperCard(820, 900, 520, 90, pop(t, L(4, .7)), WHITE, 'ОБРАЗЕЦ — НЕ СЧИТАЕТСЯ', null, { pa: 36 }); G(t, 'sly', { prop: 'jug' }); }
}
function cityScene(t, id) {
  if (id === 5) { mapBay(t, { hi: 'pomp' }); const k = pop(t, L(5, .3)); paperCard(1500, 300, 460, 120, k, GOLD, '79 Г. Н. Э.', null, { pa: 60 }); paperCard(1500, 450, 460, 100, pop(t, L(5, .7)), WHITE, 'РИМСКАЯ ИМПЕРИЯ', null, { pa: 40 }); }
  if (id === 6) { const u = u_(t, 6); ctx.save(); camera(t, 1, 1.08, VO[6].t0, VO[6].t1); sky(t, 'noon'); ground(t, 840, '#9E9488');
    for (let i = 0; i < 6; i++) house(170 + i * 320, 840, 280, 330, t, { col: i % 2 ? WALL : WALL2, sign: ['VOTE', 'VINUM', 'PANIS', 'CIVES', 'LUDI', 'AVE'][i] });
    ctx.fillStyle = '#6E6A64'; ctx.fillRect(0, 880, W, 200); for (let i = 0; i < 3; i++) { ctx.fillStyle = '#B8B0A2'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(820 + i * 140, 960, 50, 22, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
    const cx = lerp(-200, 2100, u); ctx.save(); ctx.translate(cx, 990); ctx.fillStyle = '#8A5A34'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.fillRect(-90, -60, 180, 50); ctx.strokeRect(-90, -60, 180, 50); for (const wx of [-50, 50]) { ctx.save(); ctx.translate(wx, 0); ctx.rotate(t * 4); ctx.beginPath(); ctx.arc(0, 0, 28, 0, TAU); ctx.fillStyle = '#5A3A22'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(28, 0); ctx.stroke(); ctx.restore(); } ctx.restore();
    ctx.restore(); [['БАНИ', .1], ['ТЕАТР', .25], ['АМФИТЕАТР', .4]].forEach(([s, f], i) => paperCard(420 + i * 520, 170, 420, 100, pop(t, L(6, f), L(6, .62)), [WHITE, GOLD, '#BFE9FF'][i], s, null, { pa: 50, seed: i + 20 }));
    title(t, L(6, .65), VO[6].t1 + .2, 'НАДПИСИ НА СТЕНАХ', 'РЕКЛАМА · ВЫБОРЫ · ШУТКИ', 960, 170, GOLD); }
  if (id === 7) { ctx.save(); camera(t, 1.1, 1, VO[7].t0, VO[7].t1, 960, 500); sky(t, 'day'); volcano(960, 820, 1.25, t, {}); ground(t, 960, '#C8A878'); amphora(1270, 700, .2, t, 0); ctx.restore();
    paperCard(960, 160, 560, 110, pop(t, L(7, .1)), WHITE, 'ВЕЗУВИЙ', null, { pa: 66 }); paperCard(520, 1000, 640, 90, pop(t, L(7, .65)), GOLD, '«ПРОСТО ГОРА»', null, { pa: 46 }); G(t, 'neutral'); }
  if (id === 8) { const u = u_(t, 8); const sh = u > .3 && u < .8 ? 14 : 0; ctx.save(); if (sh) ctx.translate(sh * Math.sin(t * 60), sh * .5 * Math.cos(t * 47)); vista(t, { shake: 0, crack: clamp((u - .3) * 3) }); ctx.restore();
    paperCard(420, 220, 420, 130, pop(t, L(8, .2)), RED, '62 Г.', 'ЗЕМЛЕТРЯСЕНИЕ', { ca: WHITE, cb: GOLD, pa: 70, pb: 40 }); paperCard(1480, 220, 420, 100, pop(t, L(8, .55)), WHITE, '17 ЛЕТ ДО…', null, { pa: 48 }); G(t, 'fear'); }
  if (id === 9) { sky(t, 'day'); ground(t, 860, '#C8A878'); house(500, 880, 360, 380, t, { crack: 1 }); temple(1150, 880, 1.1, t, { broken: true });
    ctx.strokeStyle = '#8A5A34'; ctx.lineWidth = 8; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 120, 880); ctx.lineTo(960 + i * 120, 480); ctx.stroke(); } for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(930, 800 - j * 120); ctx.lineTo(1350, 800 - j * 120); ctx.stroke(); }
    for (let i = 0; i < 3; i++) { const x = 250 + ((t * 80 + i * 250) % 700); runner(x, 960, .8, t, { bag: true }); }
    for (let i = 0; i < 6; i++) { ctx.fillStyle = PUM; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.rect(1450 + (i % 3) * 70, 900 - Math.floor(i / 3) * 50, 66, 48); ctx.fill(); ctx.stroke(); } amphora(1690, 930, .17, t, 0);
    paperCard(960, 170, 760, 110, pop(t, L(9, .55)), GOLD, '«САМОЕ СТРАШНОЕ ПОЗАДИ»', null, { pa: 50 }); }
}
function wakeScene(t, id) {
  if (id === 10) { const u = u_(t, 10); ctx.save(); ctx.translate(10 * Math.sin(t * 50) * u, 6 * Math.cos(t * 41) * u); sky(t, 'day'); volcano(960, 880, 1.2, t, { glow: u, smoke: true }); ground(t, 960, '#C8A878'); ctx.restore(); G(t, 'surprise', { mark: '!' }); }
  if (id === 11) { const u = u_(t, 11); if (u < .45) { sky(t, 'noon'); const k = pop(t, VO[11].t0); paper(900, 520, 640, 560, WHITE, { k, seed: 12 }); paper(900, 300, 640, 120, RED, { k, seed: 13 }); txt('АВГУСТ', 900, 300, 80, WHITE, { k }); txt('24', 900, 560, 260, INK, { k }); stamp(t, L(11, .3), '?', RED, 1300, 400); G(t, 'neutral'); }
    else { wallGraffito(t, seg(u, .5, .85)); paperCard(700, 760, 700, 120, pop(t, L(11, .8)), GOLD, '≈ 17 ОКТЯБРЯ', 'НАЙДЕНО В 2018', { pa: 54, pb: 36 }); G(t, 'surprise'); } }
  if (id === 12) { sky2(t, 'sunset'); const k1 = pop(t, L(12, .05)), k2 = pop(t, L(12, .2)); paperCard(560, 450, 560, 300, k1, '#FFE08A', 'ЛЕТО?', '24 АВГУСТА', { pa: 90, pb: 46 }); paperCard(1260, 450, 560, 300, k2, '#FFB070', 'ОСЕНЬ?', 'ОКТЯБРЬ', { pa: 90, pb: 46 });
    if (t > L(12, .5)) stamp(t, L(12, .5), 'ИСТОЧНИКИ РАСХОДЯТСЯ', RED, 910, 760); G(t, 'sly', { x: 1760, s: .4 }); }
}
function cloudScene(t, id) {
  if (id === 13) { const u = u_(t, 13); ctx.save(); camera(t, 1, 1.12, VO[13].t0, VO[13].t1, 960, 300); vista(t, { col: lerp(.05, .8, u), vs: .7, p: 'day' }); ctx.restore(); clockFace(200, 330, 80, 13 * 60, pop(t, L(13, .05)), '13:00'); scrollCard(1520, 300, pop(t, L(13, .55)), ['ПЛИНИЙ МЛАДШИЙ:', '«ПОХОЖЕ НА СОСНУ»'], { w: 600, h: 200 }); }
  if (id === 14) { sky(t, 'day'); ground(t, 900, '#C8A878'); const k = pop(t, VO[14].t0); // pine tree vs column
    ctx.save(); ctx.translate(520, 900); ctx.scale(k, k); ctx.fillStyle = '#6A4A32'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.rect(-22, -460, 44, 460); ctx.fill(); ctx.stroke(); ctx.fillStyle = GRASS2; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-220 + i * 55, -480 - 40 * Math.sin(i / 8 * Math.PI), 90, 50, 0, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.restore();
    column(1320, 900, .75, t, clamp(seg(t, VO[14].t0, L(14, .5)) + .3)); txt('=', 920, 560, 160, GOLD, { stroke: 10, k: pop(t, L(14, .3)) }); paperCard(960, 160, 720, 110, pop(t, L(14, .6)), GOLD, '«ПЛИНИЕВСКОЕ»', null, { pa: 60 }); }
  if (id === 15) { const u = u_(t, 15); const P = mapBay(t, { col: 1, hi: 'pomp', burn: 1 }); arrowLine([[905, 260], [980, 470], [1040, 650]], seg(u, .05, .5), '#9A9A9A', 12); pumiceFall(t, Math.round(80 * seg(u, .5, .8)), .9); paperCard(1500, 300, 520, 110, pop(t, L(15, .2)), WHITE, 'ВЕТЕР → ПОМПЕИ', null, { pa: 44 }); paperCard(1500, 450, 520, 110, pop(t, L(15, .65)), PUM, 'ПЕМЗА', 'ЛЁГКИЙ КАМЕНЬ', { pa: 54, pb: 36 }); }
}
function mythScene(t, id) {
  if (id === 16) { sky2(t, 'ashday'); volcano(960, 900, 1, t, { lava: 1, burn: .7, glow: .6 }); darken(.3); paperCard(960, 200, 900, 130, pop(t, VO[16].t0), WHITE, 'ОКАМЕНЕЛИ ОТ ЛАВЫ?', null, { pa: 66 });
    if (t > PA.stamp1.t0) stamp(t, PA.stamp1.t0, 'МИФ', RED, 960, 560); G(t, t > PA.stamp1.t0 ? 'joy' : 'sly'); }
  if (id === 17) { const u = u_(t, 17); sky2(t, 'ashday'); ctx.fillStyle = '#8A827A'; ctx.fillRect(0, 380, W, 700); for (let r = 0; r < 8; r++) { ctx.fillStyle = r % 2 ? '#9A928A' : '#7E766E'; ctx.fillRect(0, 380 + r * 88, W, 44); }
    castFigure(900, 840, 1.6, 1, '#3A302A'); castFigure(900, 840, 1.6, clamp(1 - u * 2), '#C9A87A');
    paperCard(420, 250, 560, 100, pop(t, L(17, .1)), RED, 'ЛАВА НЕ ДОШЛА', null, { ca: WHITE, pa: 48 }); paperCard(1440, 250, 560, 100, pop(t, L(17, .4)), WHITE, 'ПЕПЕЛ + ГОРЯЧИЙ ГАЗ', null, { pa: 40 }); paperCard(900, 1000, 520, 90, pop(t, L(17, .78)), GOLD, 'ПУСТОТА В ПЕПЛЕ', null, { pa: 44 }); }
  if (id === 18) { const u = u_(t, 18); sky2(t, 'ashday'); ctx.fillStyle = '#8A827A'; ctx.fillRect(0, 380, W, 700); castFigure(900, 840, 1.6, 1, '#3A302A');
    const fill = seg(u, .2, .7); ctx.save(); ctx.beginPath(); ctx.rect(0, 840 - 260 * fill, W, 400); ctx.clip(); castFigure(900, 840, 1.6, 1, '#F2EEE6'); ctx.restore();
    ctx.save(); ctx.translate(1080, 360); ctx.rotate(.5); ctx.fillStyle = '#C8C0B0'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-60, -40); ctx.lineTo(60, -40); ctx.lineTo(50, 60); ctx.lineTo(-50, 60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    if (fill > 0 && fill < 1) { ctx.strokeStyle = '#F2EEE6'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(1050, 410); ctx.quadraticCurveTo(1000, 560, 990, 700); ctx.stroke(); }
    paperCard(420, 220, 460, 130, pop(t, L(18, .05)), GOLD, '1863', 'ДЖУЗЕППЕ ФИОРЕЛЛИ', { pa: 80, pb: 30 }); paperCard(1500, 220, 480, 110, pop(t, L(18, .7)), WHITE, 'ГИПСОВЫЙ СЛЕПОК', null, { pa: 44 }); G(t, 'surprise', { x: 1780, s: .38 }); }
}
function pumiceScene(t, id) {
  if (id === 19) { sky2(t, 'ashnight'); ground(t, 860, '#6A625A'); town(t, 880, { lit: true }); pumiceLayer(880, 40, t); torch(600, 960, t); torch(1300, 960, t); amphora(420, 1000, .17, t, 0); for (let i = 0; i < 3; i++) runner(700 + i * 160, 1020, .8, t); pumiceFall(t, 110, .9);
    paperCard(960, 170, 640, 110, pop(t, L(19, .45)), WHITE, 'ДНЁМ — КАК НОЧЬЮ', null, { pa: 52 }); }
  if (id === 20) { const u = u_(t, 20); sky2(t, 'ashday'); ground(t, 860, '#8E8476'); ctx.fillStyle = WALL2; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.rect(200, 400, 500, 480); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3A2A22'; ctx.beginPath(); ctx.roundRect(350, 560, 200, 320, [100, 100, 0, 0]); ctx.fill(); ctx.stroke(); txt('PORTA', 450, 470, 44, INK);
    for (let i = 0; i < 8; i++) { const x = 450 + ((t - VO[20].t0) * 160 + i * 190) % 1500; runner(x, 1010, .8, t, { bag: i % 2 === 0 }); } pumiceFall(t, 70, .8);
    paperCard(1400, 240, 640, 130, pop(t, L(20, .6)), GRN, 'УШЛИ СРАЗУ =', 'СКОРЕЕ ВСЕГО, СПАСЛИСЬ', { ca: WHITE, cb: WHITE, pa: 54, pb: 34 }); G(t, 'joy'); }
  if (id === 21) { ctx.fillStyle = '#6A3A2A'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#8A4A32'; ctx.fillRect(0, 0, W, 800); ctx.fillStyle = '#B5452E'; for (let x = 0; x < W; x += 320) ctx.fillRect(x + 20, 60, 280, 600); ctx.fillStyle = '#5A3A22'; ctx.fillRect(0, 800, W, 280);
    torch(1500, 820, t); for (let i = 0; i < 3; i++) person(500 + i * 170, 860, 1, t, { hat: 'none', col: ['#2F5A8A', '#8A3A2A', '#6A5A2A'][i], skin: '#D9A070' }); for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#C8A060', '#A88A5A', '#8A6A3A', '#C8683A'][i]; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(950 + i * 90, 760, 80, 100, 10); ctx.fill(); ctx.stroke(); }
    [['СПРЯТАТЬСЯ', .15], ['СБЕРЕЧЬ ВЕЩИ', .3], ['ПЕРЕЖДАТЬ', .45]].forEach(([s, f], i) => paperCard(400 + i * 560, 200, 480, 100, pop(t, L(21, f)), [WHITE, GOLD, WHITE][i], s, null, { pa: 46, seed: 40 + i })); G(t, t > L(21, .7) ? 'fear' : 'neutral', { mark: t > L(21, .7) ? '?' : undefined }); }
  if (id === 22) { const u = u_(t, 22); const hp = lerp(20, 115, eo(seg(u, 0, .7))); sky2(t, 'ashday'); ground(t, 860, '#8E8476'); town(t, 880, { dmg: seg(u, .55, .9) }); pumiceLayer(880, hp, t); pumiceFall(t, 100, .9);
    ctx.save(); ctx.translate(120, 880); ctx.fillStyle = WHITE; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.fillRect(-20, -150, 40, 150); ctx.strokeRect(-20, -150, 40, 150); for (let m = 0; m <= 3; m++) { ctx.beginPath(); ctx.moveTo(-20, -m * 45); ctx.lineTo(30, -m * 45); ctx.stroke(); txt(m + ' М', 80, -m * 45, 30, WHITE, { stroke: 5 }); } ctx.restore();
    paperCard(960, 170, 600, 110, pop(t, L(22, .3)), WHITE, '> 2 МЕТРОВ', null, { pa: 64 }); if (t > L(22, .6)) stamp(t, L(22, .6), 'КРЫШИ!', RED, 1300, 420); }
  if (id === 23 || id === 24) { sky2(t, 'ashday'); volcano(960, 980, .7, t, { burn: .8 }); column(960, 980 - 390, .5, t, 1, { drift: true }); darken(.35);
    const t0 = VO[23].t0, tAns = VO[24].t0; paperCard(960, 200, 1000, 120, pop(t, t0), WHITE, 'СКОЛЬКО ДЛИЛОСЬ ИЗВЕРЖЕНИЕ?', null, { pa: 52 });
    abc(t, L(23, .35), [['А', '1 ЧАС'], ['Б', '≈ СУТКИ'], ['В', 'НЕДЕЛЯ']], 1, tAns, 560); timerRing(t, PA.timer.t0, 5, 960, 860, 90);
    if (id === 24) { paperCard(960, 880, 700, 130, pop(t, L(24, .3)), GOLD, '≈ ' + counter(t, L(24, .3), 1.4, 0, 32) + ' ЧАСА', null, { pa: 70 }); G(t, 'joy'); } else G(t, 'sly'); }
}
function plinyScene(t, id) {
  if (id === 25) { sky(t, 'day'); waterBand(t, 720); for (let i = 0; i < 3; i++) galley(300 + i * 420, 760, .7, t); column(1600, 720, .55, t, 1, { drift: true }); person(1000, 720, 1.3, t, { hat: 'none', col: RED, skin: '#D9A070', point: true });
    paperCard(560, 200, 640, 120, pop(t, L(25, .2)), GOLD, 'ПЛИНИЙ СТАРШИЙ', 'АДМИРАЛ · УЧЁНЫЙ', { pa: 54, pb: 36 }); G(t, 'neutral', { x: 1780, s: .38 }); }
  if (id === 26) { const u = u_(t, 26); sky(t, 'day'); waterBand(t, 700); scrollCard(560, 300, pop(t, VO[26].t0, L(26, .5)), ['ЗАПИСКА:', '«ПОМОГИ НАМ!»'], { w: 560, h: 200 }); galley(lerp(300, 1500, seg(u, .45, 1)), 760, .9, t, { amph: true }); column(1700, 700, .45, t, 1, { drift: true }); paperCard(1300, 200, 520, 100, pop(t, L(26, .6)), WHITE, 'КОРАБЛИ — НА ПОМОЩЬ', null, { pa: 40 }); }
  if (id === 27) { const u = u_(t, 27); mapBay(t, { col: 1, burn: 1, hi: 'stab' }); arrowLine([[230, 640], [500, 700], [700, 640]], seg(u, 0, .3), WHITE); if (u > .3) txt('✕', 720, 600, 110, RED, { stroke: 8, k: pop(t, L(27, .3)) }); arrowLine([[700, 650], [900, 820], [1120, 880]], seg(u, .45, .7), GOLD);
    scrollCard(1500, 300, pop(t, L(27, .75)), ['«УДАЧА ЛЮБИТ', 'СМЕЛЫХ»'], { w: 560, h: 200 }); }
  if (id === 28) { const u = u_(t, 28); sky2(t, 'ashnight'); ground(t, 860, '#5A524A'); house(960, 880, 600, 380, t, { lit: true }); pumiceLayer(880, lerp(30, 120, eo(u)), t); pumiceFall(t, 120, .9); torch(400, 900, t);
    paperCard(960, 160, 680, 110, pop(t, L(28, .3)), WHITE, 'ИЗ ДОМА НЕ ВЫЙТИ', null, { pa: 52 }); G(t, 'fear'); }
  if (id === 29 || id === 30) { sky2(t, 'sunset'); waterBand(t, 820, '#3A4A8A', '#1A2A5A'); darken(.2); const t0 = VO[29].t0, tAns = VO[30].t0;
    paperCard(960, 190, 1000, 120, pop(t, t0), WHITE, 'ЧТО МОГЛО СПАСТИ?', null, { pa: 60 }); abc(t, L(29, .2), [['А', 'УЙТИ СРАЗУ'], ['Б', 'В ДОМЕ'], ['В', 'МОРЕМ']], 0, tAns, 560);
    if (id === 29) timerRing(t, PA.vote.t0, 3, 960, 860, 80); if (id === 30) { paperCard(960, 870, 760, 110, pop(t, L(30, .5)), GOLD, 'ДОРОГА + ВРЕМЯ', null, { pa: 56 }); G(t, 'joy'); } else G(t, 'sly'); }
}
function surgeScene(t, id) {
  if (id === 31) { const u = u_(t, 31); sky2(t, 'ashnight'); volcano(700, 900, 1, t, { burn: 1, glow: .8, noVines: true }); surge(lerp(200, 1500, eio(seg(u, .2, 1))), 900, .8, t, u); ground(t, 900, '#4A423A'); horse(lerp(900, 1900, seg(u, .5, 1)), 1000, .7, t);
    paperCard(1400, 200, 640, 130, pop(t, L(31, .15)), RED, 'ПИРОКЛАСТИЧЕСКИЙ', 'ПОТОК', { ca: WHITE, cb: GOLD, pa: 46, pb: 50 }); paperCard(1400, 380, 640, 100, pop(t, L(31, .7)), WHITE, 'БЫСТРЕЕ ЛОШАДИ', null, { pa: 48 }); }
  if (id === 32 || id === 33) { sky2(t, 'ashnight'); waterBand(t, 860, '#1A2A4A', '#0A1228'); ctx.fillStyle = '#C8A878'; ctx.fillRect(0, 300, W, 560); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(-10, 300, W + 20, 560);
    for (let i = 0; i < 6; i++) { const x = 180 + i * 300; ctx.fillStyle = '#2A1E18'; ctx.beginPath(); ctx.roundRect(x - 110, 520, 220, 340, [110, 110, 0, 0]); ctx.fill(); ctx.stroke(); for (let j = 0; j < 4; j++) { ctx.fillStyle = 'rgba(200,180,150,.55)'; ctx.beginPath(); ctx.arc(x - 60 + j * 40, 820, 16, 0, TAU); ctx.fill(); ctx.fillRect(x - 74 + j * 40, 832, 28, 28); } }
    paperCard(960, 190, 620, 110, pop(t, VO[32].t0), WHITE, 'ГЕРКУЛАНУМ', null, { pa: 60 });
    if (id === 33) { const k = pop(t, VO[33].t0); paperCard(560, 420, 460, 140, k, GOLD, '≈ ' + counter(t, VO[33].t0, 1.4, 0, 300), 'СКЕЛЕТОВ', { pa: 70, pb: 36 }); for (let i = 0; i < 3; i++) galley(1300 + i * 200, 900, .25, t); paperCard(1450, 420, 520, 100, pop(t, L(33, .6)), WHITE, 'КОРАБЛИ НЕ ПРИШЛИ', null, { pa: 38 }); }
    else G(t, 'fear', { x: 1780, s: .38 }); }
  if (id === 34) { const u = u_(t, 34); sky2(t, 'ashday'); volcano(960, 760, .9, t, { burn: 1, noVines: true }); ground(t, 860, '#7A7066'); town(t, 880, { dmg: 1 }); pumiceLayer(880, 115, t); surge(lerp(300, 2200, eio(seg(u, .2, .9))), 880, 1, t, u);
    clockFace(200, 300, 80, 7 * 60, pop(t, VO[34].t0), '7:00'); paperCard(1400, 200, 640, 110, pop(t, L(34, .6)), RED, 'КТО НЕ УШЁЛ…', null, { ca: WHITE, pa: 52 }); }
  if (id === 35) { vista(t, { p: 'day' }); darken(.35); title(t, VO[35].t0, VO[35].t1 + .3, 'А ТЕПЕРЬ —', 'ОБЕЩАННОЕ!', 900, 200, GOLD); G(t, 'surprise', { bounce: true, mark: '!' }); }
}
// --- timelapse: last day in 20 s
function timelapse(t) {
  const a = PA.timelapse.t0, u = seg(t, a, a + 19.2), hrs = 12 + u * 20; // 12:00 → 08:00
  const day = hrs < 14 ? 'day' : hrs < 18 ? 'ashday' : 'ashnight';
  const col = seg(hrs, 13, 15), pum = lerp(0, 115, seg(hrs, 14, 27)), dmg = seg(hrs, 19, 26), surgeU = seg(hrs, 30.6, 31.6);
  sky2(t, day); volcano(960, 860, .75, t, { burn: seg(hrs, 13, 20), glow: hrs > 18 ? .7 : 0, smoke: hrs < 13 }); column(960, 444, .55, t, col, { bolt: hrs > 17, drift: true });
  ground(t, 860, hrs < 14 ? '#C8A878' : '#6A625A'); town(t, 880, { dmg, lit: hrs > 18 && dmg < .9 }); pumiceLayer(880, pum, t); if (hrs > 14 && hrs < 31) pumiceFall(t, 90, .9);
  const left = Math.round(lerp(14, 2, seg(hrs, 13.5, 24))); for (let i = 0; i < left; i++) runner(300 + i * 100 + ((t * 120) % 100), 1010, .55, t, { flip: false });
  if (surgeU > 0) surge(lerp(200, 2400, eio(surgeU)), 900, 1.1, t, surgeU);
  const hh = Math.floor(hrs) % 24, mm = Math.floor((hrs % 1) * 60); clockFace(150, 160, 80, hh * 60 + mm, 1, String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0'));
  paper(1580, 110, 560, 100, WHITE, { seed: 80 }); txt('ПЕМЗА: ' + (pum / 45).toFixed(1).replace('.', ',') + ' М', 1580, 114, 46, INK); paper(1580, 225, 560, 90, GOLD, { seed: 81 }); txt('НА УЛИЦАХ: ' + left, 1580, 229, 42, INK);
  const f = Math.max(0, 1 - Math.abs(t - (a + 19.3)) / .4); if (f > 0) { ctx.fillStyle = `rgba(255,240,220,${f})`; ctx.fillRect(0, 0, W, H); }
  if (t > a + 19.5) { ctx.fillStyle = '#1A1614'; ctx.fillRect(0, 0, W, H); txt('ТИШИНА', 960, 540, 180, WHITE, { stroke: 12, k: pop(t, a + 19.5) }); }
}
function afterScene(t, id) {
  if (id === 36) { const u = u_(t, 36); sky(t, 'day'); ground(t, 860, '#9A8E7E'); ctx.fillStyle = '#A89C8A'; ctx.fillRect(0, 500, W, 580); for (let r = 0; r < 6; r++) { ctx.fillStyle = r % 2 ? '#B4A894' : '#968A78'; ctx.fillRect(0, 520 + r * 90, W, 40); } ctx.fillStyle = GRASS; ctx.fillRect(0, 470, W, 40); for (let i = 0; i < 14; i++) { ctx.fillStyle = GRASS2; ctx.beginPath(); ctx.arc(80 + i * 140, 470, 40, Math.PI, TAU); ctx.fill(); }
    paperCard(960, 230, 640, 150, pop(t, L(36, .1)), GOLD, counter(t, L(36, .4), 2.5, 79, 1748, v => String(Math.round(v))), 'ГОД', { pa: 110, pb: 40 }); }
  if (id === 37) { const u = u_(t, 37); sky(t, 'day'); ground(t, 860, '#C8A878'); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, lerp(0, W, eo(seg(u, .2, .9))), H); ctx.clip(); house(500, 880, 360, 360, t, { dmg: 1 }); temple(1200, 880, 1, t, { broken: true }); ctx.restore(); amphora(1600, 940, .17, t, 0);
    for (let i = 0; i < 3; i++) { const x = 300 + i * 500; person(x, 980, 1, t, { hat: 'top', col: '#3A3A5A', skin: '#E8B48A', point: true }); ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + 40, 870); ctx.lineTo(x + 70 + 20 * Math.sin(t * 5 + i), 990); ctx.stroke(); }
    paperCard(960, 180, 600, 120, pop(t, L(37, .05)), GOLD, '1748', 'РАСКОПКИ', { pa: 70, pb: 40 }); }
  if (id === 38) { sky(t, 'dawn'); ground(t, 860, '#C8A878'); paperCard(560, 420, 640, 220, pop(t, L(38, .05)), WHITE, counter(t, L(38, .05), 1.5, 0, 1000) + '+', 'НАЙДЕНЫ ОСТАНКИ', { pa: 110, pb: 40 }); paperCard(1360, 420, 640, 220, pop(t, L(38, .5)), '#E0E0E0', '≈ ' + counter(t, L(38, .5), 1.5, 0, 2000), 'ПОГИБЛИ (ОЦЕНКА)', { pa: 100, pb: 40 }); G(t, 'neutral', { x: 1780, s: .38 }); }
  if (id === 39) { const u = u_(t, 39); mapBay(t, { hi: 'nea' }); arrowLine([[1040, 690], [800, 560], [490, 420]], seg(u, .3, .7), GRN, 12); arrowLine([[1040, 690], [600, 620], [200, 560]], seg(u, .4, .8), GRN, 10);
    paperCard(1500, 260, 560, 130, pop(t, L(39, .05)), GRN, 'МНОГИЕ ВЫЖИЛИ!', null, { ca: WHITE, pa: 54 }); paperCard(1500, 420, 560, 110, pop(t, L(39, .4)), WHITE, 'СЕМЬИ В НЕАПОЛЕ', null, { pa: 44 }); G(t, 'joy', { x: 1780, s: .38 }); }
}
function finalScene(t, id) { sky2(t, 'sunset'); volcano(960, 1000, .7, t, { smoke: true }); darken(.25);
  const C = [['МАЛО КТО ЗНАЛ', 'ЧТО ЭТО ВУЛКАН'], ['ЖДАЛИ', 'И ЖАЛЕЛИ ВЕЩИ'], ['ПРЯТАЛИСЬ', 'ДОМА'], ['ВРЕМЯ', 'УХОДИЛО']];
  C.forEach(([a, b], i) => { const k = pop(t, L(40, .25 + i * .15)); paperCard(380 + (i % 2) * 760 + (i > 1 ? 0 : 0), i < 2 ? 380 : 640, 620, 200, k, [WHITE, '#FFF1C9', '#BFE9FF', GOLD][i], (i + 1) + '. ' + a, b, { pa: 48, pb: 42, seed: 90 + i, rot: (i % 2 - .5) * .04 }); });
  title(t, VO[40].t0, L(40, .24), 'НЕ ИЗ-ЗА ОДНОЙ ГОРЫ', null, 900, 150, RED); G(t, t > L(40, .85) ? 'joy' : 'neutral', { x: 1760, s: .4 }); }
function ctaScene(t, id) {
  sky(t, 'dawn'); ctx.save(); ctx.translate(1450, 700); ctx.rotate(t * .1); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1600, i * TAU / 16, (i + .45) * TAU / 16); ctx.fill(); } ctx.restore(); ground(t, 880, '#C8A878');
  if (id === 41) { const k = pop(t, VO[41].t0); paperCard(700, 200, 900, 150, k, GOLD, 'СКОЛЬКО АМФОР?', 'ПИШИ ЧИСЛО ↓', { pa: 64, pb: 50 }); amphora(1240, 230, .5 * k, t, 1);
    [['А', 'УЙТИ СРАЗУ'], ['Б', 'ПЕРЕЖДАТЬ']].forEach(([l, s], i) => paperCard(700, 450 + i * 150, 900, 120, pop(t, L(41, .4 + i * .1)), WHITE, l + ' — ' + s, null, { pa: 50, seed: 140 + i })); paperCard(700, 880, 900, 90, pop(t, L(41, .85)), '#BFE9FF', 'ОТВЕТ — В ЗАКРЕПЛЁННОМ', null, { pa: 40 }); G(t, 'sly', { x: 1620, s: .5 }); }
  if (id === 42) { const k = pop(t, VO[42].t0); paper(700, 420, 820, 220, RED, { k, seed: 103 }); txt('ПОДПИШИСЬ', 700, 390, 90, WHITE, { k, stroke: 8 }); txt('PastSpark', 700, 480, 64, GOLD, { k, stroke: 6 }); G(t, 'joy', { x: 1500, s: .55, bounce: true }); }
}
function endCard(t) { sky(t, 'dawn'); ctx.fillStyle = 'rgba(20,10,30,.35)'; ctx.fillRect(0, 0, W, H);
  [[520, 470], [1400, 470]].forEach(([x, y], i) => { ctx.save(); ctx.strokeStyle = WHITE; ctx.lineWidth = 6; ctx.setLineDash([20, 12]); ctx.strokeRect(x - 330, y - 186, 660, 372); ctx.restore(); txt(i ? 'ЕЩЁ ТАЙНА' : 'СМОТРИ ДАЛЬШЕ', x, y, 54, WHITE, { stroke: 6 }); });
  txt('PastSpark', 960, 140, 90, GOLD, { stroke: 10 }); gur(t, 960, 1180, .3, { expr: 'joy', talk: false }); const f = seg(t, DUR - 1, DUR); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); } }
// ---------- thumbnails ----------
function plate(s, x, y, col = GOLD, px = 150, rot = -.04) { const w = measure(s, px) + 120; paper(x, y, w, px * 1.45, col, { seed: 7, rot }); txt(s, x, y + 6, px, col === RED ? WHITE : INK, { rot, stroke: col === RED ? 8 : 0 }); }
function thumb(k) { const t = 2; if (k === 'D') { const g0 = ctx.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#12040A'); g0.addColorStop(.6, '#5A0E10'); g0.addColorStop(1, '#C8401A'); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    const gl = ctx.createRadialGradient(640, 520, 40, 640, 520, 700); gl.addColorStop(0, 'rgba(255,140,40,.85)'); gl.addColorStop(1, 'rgba(255,90,20,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    column(640, 470, .62, t, 1, { drift: true }); volcano(640, 1000, 1.0, t, { burn: 1, glow: 1, noVines: true, lava: 1 });
    for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(255,${120 + 100 * hash(i)},40,${.5 + .5 * hash(i * 3)})`; ctx.beginPath(); ctx.arc(hash(i * 7) * W, hash(i * 11) * 900, 2 + 6 * hash(i * 5), 0, TAU); ctx.fill(); }
    surge(1180, 1000, 1.25, t, .5); ground(t, 960, '#2A1610'); ctx.save(); ctx.globalAlpha = .95; town(t, 990, { lit: true }); ctx.restore(); ctx.fillStyle = 'rgba(40,10,5,.35)'; ctx.fillRect(0, 900, W, 200);
    gur(t, 1640, 1270, .86, { expr: 'fear', talk: false, mark: '!' });
    const w = measure('3 ОШИБКИ', 190) + 120; paper(560, 190, w, 260, GOLD, { seed: 7, rot: -.035 }); txt('3 ОШИБКИ', 560, 198, 190, INK, { rot: -.035 });
    paper(430, 380, 520, 120, RED, { seed: 9, rot: .02 }); txt('ПОМПЕИ · 79', 430, 386, 76, WHITE, { rot: .02, stroke: 8 });
    ctx.save(); ctx.translate(1000, 640); ctx.rotate(.5); ctx.fillStyle = WHITE; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-150, -28); ctx.lineTo(60, -28); ctx.lineTo(60, -75); ctx.lineTo(160, 0); ctx.lineTo(60, 75); ctx.lineTo(60, 28); ctx.lineTo(-150, 28); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore(); }

  if (k === 'A') { sky2(t, 'ashnight'); volcano(760, 1000, .9, t, { burn: .8, glow: 1, noVines: true }); column(760, 1000 - 500, .62, t, 1, { drift: true }); ground(t, 1000, '#4A423A'); town(t, 1030, { lit: true }); gur(t, 1640, 1250, .78, { expr: 'fear', talk: false }); plate('3 ОШИБКИ', 640, 170, GOLD, 140); }
  if (k === 'B') { sky2(t, 'ashday'); volcano(760, 1000, .9, t, { burn: .9, noVines: true }); column(760, 500, .62, t, 1, { drift: true }); ground(t, 960, '#7A7066'); town(t, 980, { dmg: .5 }); pumiceLayer(980, 90, t); pumiceFall(t, 140, 1); gur(t, 1680, 1250, .72, { expr: 'surprise', talk: false }); plate('ПЕРЕЖДАТЬ?', 640, 170, RED, 130); }
  if (k === 'C') { sky2(t, 'ashday'); volcano(960, 760, .9, t, { burn: 1, noVines: true }); ground(t, 860, '#7A7066'); town(t, 880, { dmg: .6 }); surge(1300, 880, 1.2, t, .5); gur(t, 1660, 1250, .75, { expr: 'fear', talk: false }); plate('СЛИШКОМ ПОЗДНО', 760, 170, GOLD, 110); }
}
// ---------- render ----------
function render(t) {
  t_ = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.lineCap = 'butt'; ctx.setLineDash([]);
  if (THUMB) { thumb(THUMB); return; }
  SCENE(t); chapterCard(t); progress(t);
  for (const c of CHS) tear(t, CHT[c] - .55); tear(t, PA.timelapse.t0 - .55); for (const m of [103, 106, 110, 114, 42]) tear(t, VO[m].t0 - .55); tear(t, PA.end.t0 - .55);
  const f = 1 - seg(t, 0, .2); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- events (sound) ----------
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (const id of ORDER) { ev(0, 'voice', { id: String(id), at: VO[id].t0 }); ev(VO[id].t0 + .15, 'pop'); }
for (const c of CHS) { ev(CHT[c] - .55, 'tear'); ev(CHT[c], 'chapter', { name: c }); }
for (const m of [103, 106, 110]) { ev(VO[m].t0 - .55, 'tear'); ev(VO[m].t0 - .05, 'boom'); ev(VO[m].t0 + .1, 'stamp'); }
ev(.05, 'boom'); ev(.3, 'stamp'); ev(VO[8].t0 + DURS[8] * .3, 'quake', { d: DURS[8] * .5 }); ev(VO[104].t0, 'quake', { d: DURS[104] }); for (let i = 0; i < 8; i++) ev(VO[9].t0 + .3 + i * .5, 'clank');
ev(VO[10].t0, 'rumble', { d: DURS[10] + 1 }); ev(VO[13].t0, 'boom'); ev(VO[13].t0 + .2, 'rumble', { d: DURS[13] }); ev(VO[15].t0 + DURS[15] * .5, 'patter', { d: DURS[15] * .5 });
ev(VO[19].t0, 'patter', { d: VO[22].t1 - VO[19].t0 }); ev(L(22, .6), 'crunch'); ev(VO[107].t0, 'patter', { d: DURS[107] }); ev(L(107, .7), 'crunch'); ev(VO[108].t0, 'patter', { d: DURS[108] });
ev(VO[25].t0, 'waves', { d: DURS[25] + DURS[26] }); ev(L(26, .45), 'horn'); ev(VO[28].t0, 'patter', { d: DURS[28] }); ev(VO[112].t0, 'patter', { d: DURS[112] });
ev(VO[31].t0, 'rumble', { d: DURS[31] + 1 }); ev(L(31, .5), 'gallop', { d: DURS[31] * .5 }); ev(L(34, .2), 'rumble', { d: DURS[34] }); ev(L(18, .2), 'pour', { d: DURS[18] * .5 }); ev(VO[35].t0, 'boom');
ev(PA.timelapse.t0, 'riser', { d: 19 }); for (let i = 0; i < 30; i++) ev(PA.timelapse.t0 + 19 * Math.pow(i / 30, .8), 'tick'); ev(PA.timelapse.t0 + 3, 'patter', { d: 14 }); ev(PA.timelapse.t0 + 17.4, 'rumble', { d: 2 }); ev(PA.timelapse.t0 + 19.3, 'boom'); ev(PA.timelapse.t1 - .4, 'silence', { until: PA.timelapse.t1 + .6 });
for (let i = 0; i < 6; i++) ev(L(37, .3) + i * .45, 'clank'); for (const id of [115, 116, 117]) ev(VO[id].t0, 'stamp'); ev(L(119, .4), 'correct'); ev(VO[42].t0, 'stamp');
window.DUR = DUR; window.EV = EV; window.render = render; window.CHAPTERS = Object.fromEntries(Object.entries(CHT)); window.PA = PA; window.VO = VO;
Promise.all([load('gur', '/films/gur/img/gur_key.png'), document.fonts.load('400 60px Russo'), document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { prepGur(); render(0); window.READY = true; });
window.THUMBF = k => { ctx.setTransform(1, 0, 0, 1, 0, 0); t_ = 2; thumb(k); };
