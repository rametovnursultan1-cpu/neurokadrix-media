// PastSpark · «Как на самом деле построили пирамиды?» · Gur (paper puppet) · 1920x1080 · all art in code
import { DURS, ENV, LINES } from './data.js';
const W = 1920, H = 1080, TAU = Math.PI * 2, FPS = 24;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = (t, s = 2.0) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const INK = '#2B1A10', SAND = '#F2C46B', SAND2 = '#E0A54A', SAND3 = '#C98A35', STONE = '#E8D3A2', STONE2 = '#CDB37C', WHITE = '#FFFDF4', GOLD = '#FFC93C', ORNG = '#FF8A3D', RED = '#E8394A', TEAL = '#1FB5B0', NILE = '#22B8D8', NAVY = '#14214A', GRN = '#2FA66B', PINK = '#FF6FA0', PURP = '#8E5CFF', SKIN = '#DFAA6E';
const THUMB = window.THUMB || null;

// ---------- timeline ----------
const PLAN = [];
const V = i => PLAN.push({ k: 'vo', id: i }), P = (name, d) => PLAN.push({ k: 'pause', name, d });
for (let i = 0; i <= 7; i++) V(i); P('timer', 5.6); V(8);
for (let i = 9; i <= 17; i++) V(i); P('pause', 4.6); V(18);
for (let i = 19; i <= 27; i++) V(i); P('vote', 3.6); V(28); P('stamp1', 1.4);
for (let i = 29; i <= 35; i++) V(i); P('stamp2', 1.4); V(36); P('timelapse', 20.5);
for (let i = 37; i <= 40; i++) V(i); P('end', 12);
let tt = .6; const VO = {}, PA = {};
for (const it of PLAN) { const d = it.k === 'vo' ? DURS[it.id] : it.d; it.t0 = tt; it.t1 = tt + d; if (it.k === 'vo') VO[it.id] = it; else PA[it.name] = it; tt += d + (it.k === 'vo' ? .42 : .25); }
const DUR = tt + .3;
const L = (i, f = 0) => VO[i].t0 + DURS[i] * f; // time inside line i
function lineAt(t) { let cur = PLAN[0]; for (const it of PLAN) if (t >= it.t0 - .2) cur = it; return cur; }
// chapter by line id
const CH = [[0, 'open'], [5, 'size'], [9, 'quarry'], [14, 'nile'], [19, 'sand'], [23, 'ramps'], [28, 'workers'], [33, 'night'], [37, 'final']];
function chapterOfLine(i) { let c = 'open'; for (const [a, n] of CH) if (i >= a) c = n; return c; }
const CHT = {}; for (const [a, n] of CH) CHT[n] = VO[a].t0;
// scene key for time
function sceneAt(t) {
  if (t >= PA.timelapse.t0 - .1 && t < PA.timelapse.t1 + .2) return 'timelapse';
  if (t >= PA.end.t0 - .2) return 'end';
  const it = lineAt(t); let id = it.k === 'vo' ? it.id : PLAN[PLAN.indexOf(it) - 1].id; return 'L' + id;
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

// ---------- world ----------
const PAL = {
  noon: ['#5CC8F2', '#BDEBFF', '#FFF1B8'], dawn: ['#FF8FB1', '#FFC58A', '#FFE7B0'], sunset: ['#3B1E6E', '#E8394A', '#FF9A3D'], night: ['#060B2A', '#14214A', '#2A3A7A'], day: ['#4FB8F0', '#A9E3FF', '#FFE9A8'],
};
function sky(t, p, o = {}) {
  const c = PAL[p]; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c[0]); g.addColorStop(.6, c[1]); g.addColorStop(1, c[2]); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
  if (p === 'night') { for (let i = 0; i < 160; i++) { const a = o.rot ? t * .03 : 0, cx = 960, cy = 1300, x0 = hash(i) * 2400 - 240, y0 = hash(i * 3) * 900; const dx = x0 - cx, dy = y0 - cy, r = Math.hypot(dx, dy), an = Math.atan2(dy, dx) + a; const x = cx + Math.cos(an) * r, y = cy + Math.sin(an) * r; const tw = .5 + .5 * Math.sin(t * 3 + i); ctx.fillStyle = `rgba(255,255,230,${.4 + .6 * tw * hash(i * 9)})`; ctx.beginPath(); ctx.arc(x, y, 1 + 2.5 * hash(i * 5), 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#FFF6D0'; ctx.beginPath(); ctx.arc(1600, 170, 60, 0, TAU); ctx.fill(); ctx.fillStyle = c[0]; ctx.beginPath(); ctx.arc(1625, 155, 52, 0, TAU); ctx.fill(); }
  else { const sx = o.sun?.[0] ?? (p === 'sunset' ? 1500 : p === 'dawn' ? 300 : 1550), sy = o.sun?.[1] ?? (p === 'sunset' ? 640 : p === 'dawn' ? 560 : 170);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * .1); ctx.fillStyle = p === 'noon' ? 'rgba(255,255,255,.22)' : 'rgba(255,230,150,.25)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1400, i * TAU / 16, (i + .45) * TAU / 16); ctx.fill(); } ctx.restore();
    ctx.fillStyle = p === 'sunset' ? '#FFD36B' : '#FFF4B0'; ctx.beginPath(); ctx.arc(sx, sy, 95, 0, TAU); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke(); }
}
function dunes(t, p, cam = 0) {
  const sets = { noon: [SAND, SAND2, SAND3], day: [SAND, SAND2, SAND3], dawn: ['#F5B98A', '#E99A6A', '#C9744E'], sunset: ['#E0743D', '#B8522E', '#7D3220'], night: ['#2E3C7A', '#22306A', '#151F4E'] }[p];
  [[760, .25, 60, 0], [860, .5, 45, 1], [960, 1, 30, 2]].forEach(([y, par, amp, i]) => {
    ctx.fillStyle = sets[i]; ctx.beginPath(); ctx.moveTo(-100, H + 100); const off = cam * par;
    for (let x = -100; x <= W + 100; x += 40) ctx.lineTo(x, y + amp * Math.sin((x + off) / (260 + i * 90) + i) + amp * .4 * Math.sin((x + off) / 97 + i * 2));
    ctx.lineTo(W + 100, H + 100); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(43,26,16,.35)'; ctx.stroke();
  });
}
function sandParticles(t, col = 'rgba(255,240,200,', n = 70) { for (let i = 0; i < n; i++) { const sp = 120 + 200 * hash(i * 3), x = ((hash(i) * W * 1.2 + t * sp) % (W + 200)) - 100, y = 300 + hash(i * 7) * 800 + 20 * Math.sin(t * 2 + i); ctx.fillStyle = col + (.25 + .4 * hash(i * 5)) + ')'; ctx.fillRect(x, y, 3 + 4 * hash(i * 11), 2 + 2 * hash(i)); } }
function fireflies(t) { for (let i = 0; i < 40; i++) { const x = hash(i) * W + 40 * Math.sin(t * .7 + i), y = 500 + hash(i * 3) * 500 + 30 * Math.cos(t * .9 + i * 2), a = .5 + .5 * Math.sin(t * 4 + i * 3); ctx.fillStyle = `rgba(255,230,120,${a})`; ctx.beginPath(); ctx.arc(x, y, 4, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,230,120,${a * .2})`; ctx.beginPath(); ctx.arc(x, y, 14, 0, TAU); ctx.fill(); } }
function glitter(t, x, y, r, t0, n = 40) { const u = t - t0; if (u < 0 || u > 2.5) return; for (let i = 0; i < n; i++) { const a = hash(i) * TAU, v = r * (.3 + hash(i * 3)), px = x + Math.cos(a) * v * eo(u / 1.2), py = y + Math.sin(a) * v * eo(u / 1.2) + 120 * u * u; ctx.save(); ctx.translate(px, py); ctx.rotate(u * 6 + i); ctx.globalAlpha = clamp(1.4 - u * .6); ctx.fillStyle = [GOLD, WHITE, ORNG][i % 3]; ctx.fillRect(-7, -3, 14, 6); ctx.restore(); } }
// pyramid of block rows; prog 0..1 rows built; white casing 0..1
function pyramid(x, by, w, h, prog = 1, white = 0, o = {}) {
  const rows = o.rows ?? 14, rh = h / rows; const lit = o.lit ?? 1;
  for (let r = 0; r < rows; r++) {
    const f = clamp(prog * rows - r); if (f <= 0) break;
    const y = by - (r + 1) * rh, w0 = w * (1 - r / rows), w1 = w * (1 - (r + 1) / rows);
    ctx.save(); ctx.globalAlpha = f;
    // left (lit) and right (shade) halves
    ctx.fillStyle = shadeHex(o.col ?? STONE, lit); ctx.beginPath(); ctx.moveTo(x - w0 / 2, y + rh); ctx.lineTo(x + (o.split ?? .12) * w0, y + rh); ctx.lineTo(x + (o.split ?? .12) * w1, y); ctx.lineTo(x - w1 / 2, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = shadeHex(o.col ?? STONE, lit * .78); ctx.beginPath(); ctx.moveTo(x + (o.split ?? .12) * w0, y + rh); ctx.lineTo(x + w0 / 2, y + rh); ctx.lineTo(x + w1 / 2, y); ctx.lineTo(x + (o.split ?? .12) * w1, y); ctx.closePath(); ctx.fill();
    if (!white) { ctx.strokeStyle = 'rgba(43,26,16,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w0 / 2, y + rh); ctx.lineTo(x + w0 / 2, y + rh); ctx.stroke(); const nb = Math.max(2, Math.round(w0 / (rh * 1.6))); for (let b = 1; b < nb; b++) { const bx = x - w0 / 2 + b * w0 / nb + (r % 2) * w0 / nb / 2; if (bx < x + w0 / 2 - 4) { ctx.beginPath(); ctx.moveTo(bx, y + rh); ctx.lineTo(bx, y + rh * .2); ctx.stroke(); } } }
    ctx.restore();
  }
  if (white > 0) { ctx.save(); ctx.globalAlpha = white; ctx.fillStyle = '#FFFBEA'; ctx.beginPath(); ctx.moveTo(x - w / 2, by); ctx.lineTo(x + (o.split ?? .12) * w, by); ctx.lineTo(x, by - h); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#E9E0C4'; ctx.beginPath(); ctx.moveTo(x + (o.split ?? .12) * w, by); ctx.lineTo(x + w / 2, by); ctx.lineTo(x, by - h); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.lineWidth = 5; ctx.strokeStyle = INK; const top = by - h * clamp(prog); const wt = w * (1 - clamp(prog));
  ctx.beginPath(); ctx.moveTo(x - w / 2, by); ctx.lineTo(x - wt / 2, top); if (wt > 1) ctx.lineTo(x + wt / 2, top); ctx.lineTo(x + w / 2, by); ctx.stroke();
}
function shadeHex(hex, f) { const n = parseInt(hex.slice(1), 16); return `rgb(${Math.min(255, (n >> 16) * f) | 0},${Math.min(255, ((n >> 8) & 255) * f) | 0},${Math.min(255, (n & 255) * f) | 0})`; }
function block(x, y, w, h, col = STONE, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(43,26,16,.3)'; ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h); ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = shadeHex(col, .82); ctx.fillRect(-w / 2, h / 4, w, h / 4); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = 'rgba(43,26,16,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-w / 2 + 10, -h / 6); ctx.lineTo(w / 4, -h / 6 + 6); ctx.stroke(); ctx.restore(); }
function sled(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#8A5A3B'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-170, 20); ctx.lineTo(170, 20); ctx.quadraticCurveTo(215, 20, 220, -10); ctx.lineTo(200, -10); ctx.quadraticCurveTo(190, 5, 170, 5); ctx.lineTo(-170, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); block(0, -70, 280, 140, o.col ?? STONE); ctx.restore(); }
function person(x, y, s, t, o = {}) { // simple paper worker, pulling pose when o.pull
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); const ph = t * 6 + (o.ph || 0), lean = o.pull ? .35 : 0;
  ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 7;
  const legA = Math.sin(ph) * .4 * (o.walk ? 1 : 0);
  ctx.strokeStyle = '#8B5A2B'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(Math.sin(legA) * 40 - 10, 0); ctx.moveTo(0, -60); ctx.lineTo(-Math.sin(legA) * 40 + 15, 0); ctx.stroke();
  ctx.save(); ctx.rotate(lean); ctx.fillStyle = o.col ?? WHITE; ctx.beginPath(); ctx.roundRect(-20, -115, 40, 60, 10); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#A0673A'; ctx.beginPath(); ctx.roundRect(-18, -150, 36, 55, 14); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -165, 20, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1E1410'; ctx.beginPath(); ctx.arc(0, -172, 20, Math.PI, TAU); ctx.fill();
  ctx.strokeStyle = '#A0673A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -140); ctx.lineTo(o.pull ? 55 : 30, o.pull ? -150 : -100 + 10 * Math.sin(ph)); ctx.stroke();
  ctx.restore(); ctx.restore();
}
function boat(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y + 6 * Math.sin(t * 2 + x * .01)); ctx.scale(s, s); ctx.rotate(.03 * Math.sin(t * 1.7)); ctx.strokeStyle = INK; ctx.lineWidth = 6;
  ctx.fillStyle = '#B07A3E'; ctx.beginPath(); ctx.moveTo(-240, -40); ctx.quadraticCurveTo(-180, 40, 0, 40); ctx.quadraticCurveTo(180, 40, 250, -50); ctx.lineTo(-240, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, -330); ctx.stroke();
  ctx.fillStyle = o.sail ?? '#FFF3D6'; ctx.beginPath(); ctx.moveTo(-10, -320); ctx.quadraticCurveTo(-160 + 15 * Math.sin(t * 2), -190, -150, -60); ctx.lineTo(-10, -60); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (o.block !== false) block(110, -80, 150, 80);
  ctx.restore(); }
function water(t, y0, col = NILE) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-100, H + 50); for (let x = -100; x <= W + 100; x += 30) ctx.lineTo(x, y0 + 8 * Math.sin(x / 70 + t * 2)); ctx.lineTo(W + 100, H + 50); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 4; for (let i = 0; i < 18; i++) { const x = ((hash(i) * W + t * 80) % (W + 200)) - 100, y = y0 + 40 + hash(i * 3) * (H - y0); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 30, y - 10, x + 60, y); ctx.stroke(); } }
function eye(x, y, s, t, glow = 0) { // Wadjet eye (generic)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow) { ctx.fillStyle = `rgba(255,201,60,${.35 * glow})`; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = '#1A3A8A'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 14;
  ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -60, 90, 0); ctx.quadraticCurveTo(0, 50, -90, 0); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1A3A8A'; ctx.beginPath(); ctx.arc(0, -4, 26, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-100, -50); ctx.quadraticCurveTo(0, -105, 105, -45); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(90, 0); ctx.lineTo(140, 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, 40); ctx.lineTo(-25, 110); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(30, 35); ctx.quadraticCurveTo(60, 120, 10, 125); ctx.quadraticCurveTo(-15, 120, 5, 100); ctx.stroke();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -60, 90, 0); ctx.stroke();
  ctx.restore();
}
function hut(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#8A6A4A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-110, -150, 0, -170); ctx.quadraticCurveTo(110, -150, 120, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#F4EAD0'; ctx.lineWidth = 12; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(0, 10, 60 + i * 22, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); } ctx.fillStyle = '#2B1A10'; ctx.beginPath(); ctx.ellipse(0, -10, 30, 45, 0, Math.PI, TAU); ctx.fill(); ctx.restore(); }
function scroll(x, y, w, h, u, t, o = {}) { // papyrus unrolling
  const ww = w * eo(u); if (ww < 4) return; ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#F2DEA8'; ctx.fillRect(-ww / 2, -h / 2, ww, h); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(-ww / 2, -h / 2, ww, h);
  ctx.strokeStyle = 'rgba(150,110,50,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-ww / 2, -h / 2 + i * h / 12); ctx.lineTo(ww / 2, -h / 2 + i * h / 12); ctx.stroke(); }
  // glyph rows revealed
  ctx.save(); ctx.beginPath(); ctx.rect(-ww / 2, -h / 2, ww, h); ctx.clip();
  for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) { const gx = -w / 2 + 60 + c * (w - 120) / 11, gy = -h / 2 + 60 + r * (h - 120) / 4, a = clamp((o.reveal ?? 1) * 70 - (r * 12 + c)); if (a <= 0) continue; ctx.globalAlpha = a; glyph(gx, gy, (r * 12 + c) % 7, o.gold ? '#B8860B' : '#3A2410'); }
  ctx.restore();
  for (const sd of [-1, 1]) { ctx.fillStyle = '#D9BE7E'; ctx.beginPath(); ctx.roundRect(sd * ww / 2 - 22, -h / 2 - 20, 44, h + 40, 20); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
function glyph(x, y, k, col) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round';
  if (k === 0) { ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 4, 0, TAU); ctx.fill(); }
  if (k === 1) { ctx.beginPath(); ctx.moveTo(-18, 10); for (let i = 0; i < 5; i++) ctx.lineTo(-18 + i * 9 + 4.5, i % 2 ? 10 : -6); ctx.stroke(); }
  if (k === 2) { ctx.beginPath(); ctx.moveTo(-16, 16); ctx.lineTo(0, -16); ctx.lineTo(16, 16); ctx.closePath(); ctx.stroke(); }
  if (k === 3) { ctx.beginPath(); ctx.ellipse(0, 0, 16, 9, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-6, 9); ctx.lineTo(-10, 20); ctx.stroke(); }
  if (k === 4) { ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 18); ctx.moveTo(-10, -8); ctx.lineTo(10, -8); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -14, 6, 0, TAU); ctx.stroke(); }
  if (k === 5) { ctx.beginPath(); ctx.moveTo(-16, 0); ctx.quadraticCurveTo(0, -20, 16, 0); ctx.quadraticCurveTo(0, 10, -16, 0); ctx.stroke(); }
  if (k === 6) { ctx.fillRect(-14, -4, 28, 8); ctx.fillRect(-4, -16, 8, 32); }
  ctx.restore(); }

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
  ctx.restore();
}
function mark(t, x, y, k, s) { ctx.save(); ctx.translate(x, y); const b = 1 + .1 * Math.sin(t * 8); ctx.scale(b, b);
  if (k === '!' || k === '?') txt(k, 0, 0, 150 * s / .5, k === '!' ? RED : GOLD, { stroke: 10 }); if (k === 'stars') for (let i = 0; i < 4; i++) { const a = t * 3 + i * TAU / 4; star(Math.cos(a) * 80, Math.sin(a) * 25, 18, GOLD); } ctx.restore(); }
function star(x, y, r, col) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }

// ---------- HUD ----------
function progressPyr(t) { // corner pyramid grows by chapter, top placed in timelapse
  const order = ['open', 'size', 'quarry', 'nile', 'sand', 'ramps', 'workers', 'night']; let n = 0; for (const c of order) if (t >= CHT[c]) n++;
  const done = t >= PA.timelapse.t0 + 17; const p = done ? 1 : Math.min(.875, n / 8);
  const sc = sceneAt(t); if (sc === 'end' || sc === 'timelapse') return;
  ctx.save(); ctx.globalAlpha = .95; paper(110, 80, 170, 120, 'rgba(255,250,235,.92)', { seed: 3 });
  pyramid(110, 120, 130, 80, p, 0, { rows: 8 }); ctx.restore();
}
function chapterActive(t) { for (const c of ['size', 'quarry', 'nile', 'sand', 'ramps', 'workers', 'night']) if (t > CHT[c] - .1 && t < CHT[c] + 2.9) return true; return false; }
function chapterCard(t) { // big chapter title for 2.6s at chapter start
  const names = { size: ['ГОРА ИЗ', '2 300 000 БЛОКОВ'], quarry: ['КАК ВЫРЕЗАЛИ', 'КАМЕНЬ'], nile: ['ДОРОГА ПО НИЛУ', 'ДНЕВНИК МЕРЕРА'], sand: ['СЕКРЕТ', 'МОКРОГО ПЕСКА'], ramps: ['КАК ПОДНИМАЛИ', 'БЛОКИ НАВЕРХ'], workers: ['КТО СТРОИЛ:', 'РАБЫ ИЛИ НЕТ?'], night: ['ТОЧНОСТЬ', 'И БЕЛАЯ ПИРАМИДА'] };
  for (const [c, [a, b]] of Object.entries(names)) { const t0 = CHT[c] - .1, k = pop(t, t0, t0 + 2.6, .4); if (!k) continue; paper(960, 150, Math.max(measure(a, 70), measure(b, 64)) + 120, 180, WHITE, { k, rot: -.02, seed: 9 }); txt(a, 960, 118, 70, INK, { k, rot: -.02 }); txt(b, 960, 190, 64, RED, { k, rot: -.02 }); }
}
function tear(t, t0) { // paper tear transition
  const u = (t - t0) / .7; if (u < 0 || u > 1) return; const x = lerp(-300, W + 300, eio(u));
  ctx.save(); ctx.fillStyle = '#F4E6C4'; ctx.beginPath(); ctx.moveTo(x - 2400, -50); ctx.lineTo(x, -50); for (let y = -50; y <= H + 50; y += 40) ctx.lineTo(x + (hash(y + t0) - .5) * 70 + 60 * Math.sin(y / 120), y); ctx.lineTo(x - 2400, H + 50); ctx.closePath(); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = 'rgba(120,80,40,.15)'; for (let i = 0; i < 30; i++) ctx.fillRect(x - hash(i) * 2000, hash(i * 3) * H, 60, 3); ctx.restore();
}
function timerRing(t, t0, d, x, y, r = 80) { const u = seg(t, t0, t0 + d); if (u <= 0 || u >= 1) return; const n = Math.ceil(d - u * d);
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(6, 8, r, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.strokeStyle = ORNG; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r * .76, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke(); txt(String(n), 0, 6, r * 1.05, INK); ctx.restore(); }
function stamp(t, t0, word, col, x = 960, y = 520) { const u = seg(t, t0, t0 + .25); if (t < t0) return; const k = lerp(2.4, 1, eo(u)); ctx.save(); ctx.translate(x, y); ctx.rotate(-.18); ctx.scale(k, k); ctx.globalAlpha = clamp(u * 3); ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.beginPath(); ctx.roundRect(-260, -95, 520, 190, 24); ctx.stroke(); txt(word, 0, 6, 120, col); ctx.restore(); }
function abc(t, t0, opts, ans, tAns, y = 640) { opts.forEach(([l, s], i) => { const x = 560 + i * 400, k = pop(t, t0 + i * .2); if (!k) return; const right = t > tAns && i === ans, wrong = t > tAns && i !== ans; paper(x, y, 340, 200, right ? GRN : wrong ? '#B9A88A' : WHITE, { k: k * (right ? 1 + .05 * Math.sin(t * 8) : 1), seed: i + 4, rot: (i - 1) * .03 });
  txt(l, x, y - 52, 64, right ? WHITE : RED, { k, stroke: right ? 8 : 0 }); txt(s, x, y + 36, fit(s, 290, 58), right ? WHITE : INK, { k, stroke: right ? 6 : 0 }); }); }

// ---------- scenes ----------
let CAM = { x: 0, z: 1 };
function camera(t, z0 = 1, z1 = 1.06, a = 0, b = 1, cx = 960, cy = 540) { const z = lerp(z0, z1, eio(seg(t, a, b))); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function SCENE(t) {
  const sc = sceneAt(t); const id = sc[0] === 'L' ? +sc.slice(1) : -1; const it = id >= 0 ? VO[id] : null;
  const u = it ? seg(t, it.t0, it.t1) : 0;
  ctx.save();
  if (id >= 0 && id <= 4) openScene(t, id);
  else if (id >= 5 && id <= 8) sizeScene(t, id);
  else if (id >= 9 && id <= 13) quarryScene(t, id);
  else if (id >= 14 && id <= 18) nileScene(t, id);
  else if (id >= 19 && id <= 23) sandScene(t, id);
  else if (id >= 24 && id <= 27) rampScene(t, id);
  else if (id >= 28 && id <= 32) workerScene(t, id);
  else if (id >= 33 && id <= 36) nightScene(t, id);
  else if (sc === 'timelapse') timelapse(t);
  else if (id >= 37 && id <= 38) finalScene(t, id);
  else if (id >= 39) ctaScene(t, id);
  else endCard(t);
  ctx.restore();
}
// --- cold open
function openScene(t, id) {
  const T0 = VO[0].t0;
  ctx.save(); camera(t, 1.25, 1.0, T0, VO[1].t0 + 1, 960, 700);
  sky(t, 'noon'); dunes(t, 'noon', t * 20);
  pyramid(960, 960, 1500, 880, 1, 1 - .0 * t, { rows: 22 });
  // glints
  for (let i = 0; i < 6; i++) { const a = .5 + .5 * Math.sin(t * 3 + i * 2); star(700 + i * 90, 300 + i * 100, 10 + 10 * a, WHITE); }
  sandParticles(t);
  ctx.restore();
  // tiny Gur
  if (id === 0) gur(t, 520, 1080, .17, { expr: id === 2 ? 'sly' : 'surprise', tilt: -.12, mark: id === 0 ? '!' : null });
  const k0 = pop(t, L(0, .1)); if (k0 && id === 0) { title(t, L(0, .1), VO[0].t1 + .2, counter(t, L(0, .1), 2.6, 0, 2300000), 'БЛОКОВ', 960, 150); }
  if (id === 1) { const k = pop(t, L(1, .45)); if (k) { ctx.save(); ctx.translate(300, 1010); ctx.scale(k, k); hut(0, 0, .55); ctx.restore(); paper(300, 830, 300, 80, WHITE, { k, seed: 2 }); txt('МОЙ ДОМ', 300, 834, 44, INK, { k }); } gur(t, 1600, 1150, .55, { expr: 'joy' }); }
  if (id === 2) { [['ПРИШЕЛЬЦЫ?', 420, 260, .1, L(2, .0)], ['ВЕЛИКАНЫ?', 1450, 300, -.1, L(2, .2)]].forEach(([s, x, y, r, a]) => { const k = pop(t, a); if (!k) return; paper(x, y, measure(s, 70) + 80, 120, WHITE, { k, rot: r, seed: x }); txt(s, x, y + 4, 70, INK, { k, rot: r }); if (t > L(2, .55)) { ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x - 160, y + 30); ctx.lineTo(lerp(x - 160, x + 170, eo(seg(t, L(2, .55), L(2, .7)))), y - 30); ctx.stroke(); ctx.restore(); } });
    ufo(t, 960 + 300 * Math.sin(t), 420 - 60 * eo(seg(t, L(2, .55), L(2, .9))) * 8); gur(t, 1600, 1150, .55, { expr: 'sly' }); }
  if (id === 3) { // teaser timelapse 1.5s then rewind
    const a = L(3, .25), b = L(3, .55); if (t > a && t < b + .6) { ctx.save(); const tl = seg(t, a, b), rw = seg(t, b, b + .6); const p = t < b ? tl : 1 - rw; ctx.fillStyle = `rgba(20,33,74,${.6 * Math.abs(Math.sin(t * 12))})`; ctx.fillRect(0, 0, W, H); sky(t, tl * 4 % 1 > .5 ? 'night' : 'day'); dunes(t, 'day'); pyramid(960, 960, 1100, 640, p, 0, { rows: 18 }); if (t > b) txt('◀◀', 960, 540, 200, WHITE, { stroke: 12 }); ctx.restore(); }
    title(t, L(3, .6), VO[3].t1, '20 ЛЕТ', 'ЗА 20 СЕКУНД', 960, 150, GOLD); gur(t, 1650, 1150, .5, { expr: 'surprise' }); }
  if (id === 4) { const k = pop(t, L(4, .25), L(4, .85), .5); const fly = eo(seg(t, L(4, .85), VO[4].t1 + .3)); eye(lerp(960, 1800, fly), lerp(480, 80, fly), lerp(1.6 * k, .4, fly) || .4 * (fly > 0), t, 1); glitter(t, 960, 480, 500, L(4, .25));
    title(t, L(4, .5), VO[4].t1, 'СЧИТАЙ', 'ГЛАЗ УАДЖЕТ', 960, 870, WHITE); gur(t, 260, 1150, .5, { expr: 'sly' }); }
}
function ufo(t, x, y) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#9AA6B8'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 110, 30, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#BDF3FF'; ctx.beginPath(); ctx.ellipse(0, -20, 50, 35, 0, Math.PI, TAU); ctx.fill(); ctx.stroke(); for (let i = 0; i < 5; i++) { ctx.fillStyle = (Math.floor(t * 6) + i) % 2 ? GOLD : RED; ctx.beginPath(); ctx.arc(-80 + i * 40, 6, 7, 0, TAU); ctx.fill(); } ctx.restore(); }
// --- size
function sizeScene(t, id) {
  const T0 = VO[5].t0; ctx.save(); camera(t, 1, 1.08, T0, VO[8].t1); sky(t, 'noon'); dunes(t, 'noon', t * 25);
  const grow = eo(seg(t, T0 + .3, T0 + 4)); pyramid(1000, 980, 1180, 720, id >= 7 ? 1 : grow, 0, { rows: 20 });
  sandParticles(t); ctx.restore();
  if (id === 5) { title(t, L(5, .05), VO[5].t1, 'ХЕОПС · ХУФУ', '≈ 4 500 ЛЕТ', 960, 150); gur(t, 1650, 1150, .5, { expr: 'surprise' }); }
  if (id === 6) {
    // height ruler + comparisons
    const a = L(6, .0); ctx.save(); ctx.strokeStyle = WHITE; ctx.lineWidth = 8; const hh = 720 * eo(seg(t, a, a + 1)); ctx.beginPath(); ctx.moveTo(300, 980); ctx.lineTo(300, 980 - hh); ctx.stroke(); for (let i = 0; i <= 10; i++) { const y = 980 - i * 72; if (980 - y <= hh) { ctx.beginPath(); ctx.moveTo(285, y); ctx.lineTo(315, y); ctx.stroke(); } } ctx.restore();
    if (t > a + .6) { paper(300, 220, 260, 100, GOLD, { k: pop(t, a + .6), seed: 6 }); txt(counter(t, a + .6, 1.4, 0, 146) + ' М', 300, 224, 60, INK, { k: pop(t, a + .6) }); }
    // 50-floor tower
    const kt = pop(t, L(6, .12)); if (kt) { ctx.save(); ctx.translate(560, 980); ctx.scale(1, kt); ctx.fillStyle = '#7FA8D8'; ctx.fillRect(-55, -700, 110, 700); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(-55, -700, 110, 700); ctx.fillStyle = '#FFF4B0'; for (let r = 0; r < 25; r++) for (let c = 0; c < 3; c++) if (hash(r * 3 + c) > .4) ctx.fillRect(-45 + c * 32, -690 + r * 27.5, 22, 14); ctx.restore(); }
    // base: football fields
    const kf = pop(t, L(6, .38), L(6, .72)); if (kf) { paper(1000, 1015, 820, 90, GRN, { k: kf, seed: 7 }); txt('ОСНОВАНИЕ 230 М ≈ 7 ПОЛЕЙ ⚽', 1000, 1019, 46, WHITE, { k: kf, stroke: 6 }); }
    title(t, L(6, .74), VO[6].t1 + .2, '≈ 4 000 ЛЕТ', 'НИКТО НЕ СТРОИЛ ВЫШЕ', 1000, 150, GOLD);
    gur(t, 1700, 1150, .45, { expr: 'surprise', mark: t > L(6, .74) ? '!' : null });
  }
  if (id === 7 || id === 8) {
    const tq = VO[7].t0; ctx.fillStyle = 'rgba(20,33,74,.45)'; ctx.fillRect(0, 0, W, H);
    paper(960, 170, 1100, 130, GOLD, { k: pop(t, tq), seed: 8 }); txt('УГАДАЙ ЗА 5 СЕКУНД: ВЕС БЛОКА?', 960, 174, fit('УГАДАЙ ЗА 5 СЕКУНД: ВЕС БЛОКА?', 1000, 58), INK, { k: pop(t, tq) });
    abc(t, tq + .5, [['А', '500 КГ'], ['Б', '2,5 ТОННЫ'], ['В', '10 ТОНН']], 1, PA.timer.t1 - .1, 520);
    timerRing(t, PA.timer.t0, 5, 960, 830, 90);
    if (id === 8) { // block on scale
      const a = VO[8].t0; const drop = eo(seg(t, a + .2, a + .6)); ctx.save(); ctx.translate(560, 0); ctx.fillStyle = '#6A6A6A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-160, 930, 320, 60, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 960, 24, 0, TAU); ctx.fill(); ctx.stroke(); ctx.strokeStyle = RED; ctx.beginPath(); ctx.moveTo(0, 960); const ang = -Math.PI / 2 + drop * 2.6 + .1 * Math.sin(t * 20) * drop; ctx.lineTo(Math.cos(ang) * 20, 960 + Math.sin(ang) * 20); ctx.stroke(); ctx.restore(); block(560, lerp(400, 860, drop), 260, 140);
      paper(1050, 860, 520, 110, WHITE, { k: pop(t, L(8, .2)), seed: 10 }); txt('= 2 АВТОМОБИЛЯ 🚗🚗', 1050, 864, 50, INK, { k: pop(t, L(8, .2)) });
      paper(1050, 990, 620, 100, RED, { k: pop(t, L(8, .45)), seed: 11 }); txt('ГРАНИТ ДО 80 ТОНН', 1050, 994, 54, WHITE, { k: pop(t, L(8, .45)), stroke: 6 });
      gur(t, 1700, 1180, .4, { expr: drop > .9 && t < L(8, .4) ? 'fear' : 'surprise', bounce: t > a + .6 && t < a + 1.4, mark: t > L(8, .7) ? '?' : null }); }
    else gur(t, 1720, 1180, .4, { expr: 'sly' });
  }
}
// --- quarry
function quarryScene(t, id) {
  const T0 = VO[9].t0; ctx.save(); camera(t, 1.05, 1, T0, VO[13].t0, 960, 600);
  sky(t, 'dawn'); dunes(t, 'dawn', t * 15);
  // quarry wall
  ctx.fillStyle = '#E8C99A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, 1100); ctx.lineTo(-50, 330); ctx.lineTo(500, 300); ctx.lineTo(820, 380); ctx.lineTo(1150, 340); ctx.lineTo(1250, 1100); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 9; i++) { ctx.fillStyle = ['#E8C99A', '#DDB27A', '#F0D6A8', '#D6A86E'][i % 4]; ctx.beginPath(); ctx.moveTo(-50, 400 + i * 78); for (let x = -50; x <= 1210; x += 60) ctx.lineTo(x, 400 + i * 78 + 8 * Math.sin(x / 90 + i)); ctx.lineTo(1210, 478 + i * 78); ctx.lineTo(-50, 478 + i * 78); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#B98A55'; ctx.strokeStyle = INK; ctx.lineWidth = 5; [[60, 330, 220, 120], [300, 320, 180, 160], [880, 380, 200, 110]].forEach(([x, y, w, h]) => { ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); });
  ctx.strokeStyle = 'rgba(90,60,30,.5)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-50, 400 + i * 78); ctx.lineTo(1200, 400 + i * 78 + 6 * Math.sin(i)); ctx.stroke(); }
  ctx.restore();
  // block being cut: groove depth
  const bx = 600, by = 760, bw = 560, bh = 300;
  const g = seg(t, L(10, .1), VO[10].t1), wedge = seg(t, L(11, .05), L(11, .45)), split = eo(seg(t, L(11, .55), L(11, .85)));
  if (id <= 11) { ctx.save(); ctx.strokeStyle = '#5A3A1A'; ctx.lineWidth = 6 + 10 * g; ctx.setLineDash([]); const per = 2 * (bw + bh), len = per * (id === 9 ? 0 : id === 10 ? g : 1); ctx.beginPath(); ctx.rect(bx - bw / 2, by - bh / 2, bw, bh); ctx.setLineDash([len, per]); ctx.stroke(); ctx.restore(); }
  if (id === 11) { for (let i = 0; i < 4; i++) { const x = bx - bw / 2 + 60 + i * 100; ctx.fillStyle = '#9A6A3A'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 18, by - bh / 2 - 60 + wedge * 50); ctx.lineTo(x + 18, by - bh / 2 - 60 + wedge * 50); ctx.lineTo(x, by - bh / 2 + 10 + wedge * 50); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    if (split > 0) block(bx + split * 80, by + split * 30, bw, bh, '#F0DDB0', split * .05); }
  if (id >= 12) block(bx + 80, by + 30, bw, bh, id === 12 ? '#D98E8E' : '#F0DDB0', .05);
  // chisel strikes & sparks
  if (id === 10 || id === 12) { const ph = (t * (id === 12 ? 1.6 : 2.4)) % 1; const hx = id === 10 ? bx - bw / 2 + (g * 2 * (bw + bh)) % bw : bx + 80; const hy = id === 10 ? by - bh / 2 : by - bh / 2 - 10;
    if (id === 10) { ctx.save(); ctx.translate(hx, hy - 20); ctx.rotate(-.3); ctx.scale(1.8, 1.8); ctx.fillStyle = '#C8743A'; ctx.fillRect(-8, -110, 16, 110); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(-8, -110, 16, 110); ctx.fillStyle = '#7A7A7A'; ctx.beginPath(); ctx.ellipse(0, -140 - 40 * Math.max(0, Math.sin(ph * TAU)), 40, 28, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
    else { ctx.fillStyle = '#3A3F48'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(hx, hy - 60 - 120 * Math.max(0, Math.sin(ph * TAU)), 55, 0, TAU); ctx.fill(); ctx.stroke(); }
    if (ph < .25) for (let i = 0; i < 22; i++) { const a = -Math.PI / 2 + (hash(i + Math.floor(t * 2.4)) - .5) * 2.4, r = 30 + ph * 500 * hash(i * 3); ctx.fillStyle = i % 2 ? GOLD : ORNG; ctx.fillRect(hx + Math.cos(a) * r, hy + Math.sin(a) * r, 6, 6); } }
  // dust
  for (let i = 0; i < 30; i++) { const x = 300 + hash(i) * 700 + 30 * Math.sin(t + i), y = 500 + hash(i * 3) * 500 - (t * 30 % 200); ctx.fillStyle = 'rgba(255,240,220,.35)'; ctx.beginPath(); ctx.arc(x, y, 6 + 10 * hash(i * 7), 0, TAU); ctx.fill(); }
  // step cards
  const steps = [[10, '1', 'КАНАВКИ'], [11, '2', 'КЛИНЬЯ'], [11, '3', 'РЫЧАГИ']];
  steps.forEach(([lid, n, s], i) => { const t0 = i === 2 ? L(11, .5) : VO[lid].t0 + .1; if (t < t0 || id > 11) return; const k = pop(t, t0); paper(1500, 260 + i * 150, 520, 120, i === 0 ? GOLD : i === 1 ? '#8FD3FF' : '#FFB3C8', { k, seed: 20 + i, rot: .02 * (i - 1) }); txt(n, 1290, 264 + i * 150, 70, RED, { k }); txt(s, 1540, 264 + i * 150, 62, INK, { k }); });
  if (id === 9) { title(t, L(9, .05), VO[9].t1, 'РАССВЕТ', 'ОТРЯД МЕРЕРА', 1450, 180, WHITE); }
  if (id === 12) { title(t, L(12, .05), VO[12].t1, 'ГРАНИТ', 'ШАРЫ ИЗ ДОЛЕРИТА', 1450, 180, WHITE); const ke = pop(t, L(12, .35)); if (ke) eye(230, 470, .45 * ke, t, 1); }
  if (id === 13) { // map
    const a = VO[13].t0; ctx.fillStyle = 'rgba(255,240,210,.92)'; ctx.fillRect(0, 0, W, H); egyptMap(t, a);
    title(t, L(13, .05), VO[13].t1, 'ОТКУДА КАМЕНЬ?', null, 960, 110, GOLD); }
  const ex = { 9: 'sly', 10: 'neutral', 11: 'joy', 12: 'fear', 13: 'surprise' }[id];
  if (id !== 13) gur(t, 1580, 1180, .45, { expr: ex, prop: id === 10 || id === 9 ? 'chisel' : null, mark: id === 12 && t > L(12, .6) ? 'stars' : null });
  else gur(t, 1700, 1180, .4, { expr: ex, mark: t > L(13, .85) ? '?' : null });
}
function egyptMap(t, a) {
  ctx.save(); ctx.translate(0, 0);
  // land
  ctx.fillStyle = '#F2C46B'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(500, 200); ctx.lineTo(1300, 200); ctx.lineTo(1250, 1000); ctx.lineTo(560, 1000); ctx.closePath(); ctx.fill(); ctx.stroke();
  // Nile
  const pts = [[900, 980], [880, 850], [910, 720], [870, 600], [890, 480], [860, 360], [880, 260], [830, 200]]; ctx.strokeStyle = NILE; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  ctx.fillStyle = NILE; ctx.beginPath(); ctx.moveTo(830, 210); ctx.lineTo(700, 140); ctx.lineTo(980, 140); ctx.closePath(); ctx.fill();
  // Red sea
  ctx.fillStyle = '#4FB8F0'; ctx.beginPath(); ctx.moveTo(1150, 300); ctx.lineTo(1300, 260); ctx.lineTo(1300, 900); ctx.lineTo(1230, 900); ctx.closePath(); ctx.fill();
  const dots = [['ГИЗА', 862, 300, GOLD], ['ТУРА', 885, 330, '#FFFFFF'], ['АСУАН · 800 КМ', 900, 960, RED], ['ВАДИ-ЭЛЬ-ДЖАРФ', 1170, 380, PURP]];
  dots.forEach(([s, x, y, c], i) => { const k = pop(t, a + .3 + i * .5); if (!k) return; ctx.fillStyle = c; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 16 * k, 0, TAU); ctx.fill(); ctx.stroke(); const lx = i === 3 ? x + 30 : i === 1 ? x + 30 : x - 30; txt(s, lx, y + (i === 1 ? 26 : 0), 36, INK, { align: i === 3 || i === 1 ? 'left' : 'right', k }); });
  // glowing route Aswan -> Giza
  const u = eo(seg(t, a + 1.8, a + 4.5)); ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.setLineDash([20, 14]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); const n = Math.floor(u * (pts.length - 1) * 10); for (let j = 0; j <= n; j++) { const f = j / 10, i0 = Math.floor(f), fr = f - i0, p0 = pts[i0], p1 = pts[Math.min(pts.length - 1, i0 + 1)]; const x = lerp(p0[0], p1[0], fr) + 30, y = lerp(p0[1], p1[1], fr); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}
// --- Nile / Merer
function nileScene(t, id) {
  if (id === 14 || id === 15) { const a = VO[14].t0; ctx.save(); camera(t, 1, 1.07, a, VO[15].t1); sky(t, 'noon'); dunes(t, 'noon', t * 10); ctx.fillStyle = '#C98A35'; ctx.beginPath(); ctx.arc(400, 900, 260, Math.PI, TAU); ctx.fill(); ctx.fillStyle = '#2B1A10'; ctx.beginPath(); ctx.ellipse(400, 900, 120, 150, 0, Math.PI, TAU); ctx.fill(); ctx.restore();
    const ur = seg(t, L(14, .3), L(14, .9)); scroll(960, 560, 1200, 520, ur, t, { reveal: id === 15 ? seg(t, VO[15].t0, L(15, .6)) + .05 : seg(t, L(14, .5), VO[14].t1) * .4, gold: true });
    if (id === 14) title(t, L(14, .02), VO[14].t1, '2013', 'САМЫЕ ДРЕВНИЕ ПАПИРУСЫ', 960, 140, GOLD);
    if (id === 15) { title(t, L(15, .02), L(15, .5), 'ЖУРНАЛ МЕРЕРА', '27-Й ГОД ХУФУ', 960, 140, GOLD); const kb = pop(t, L(15, .55)); if (kb) { paper(960, 940, 700, 100, WHITE, { k: kb, seed: 30 }); txt('ТУРА → ЛОДКИ → ГИЗА', 960, 944, 56, INK, { k: kb }); } }
    gur(t, 1720, 1180, .4, { expr: id === 14 ? 'surprise' : 'neutral', prop: id === 15 ? 'scroll' : null }); return; }
  if (id === 16) { const a = VO[16].t0; ctx.save(); camera(t, 1.08, 1, a, VO[16].t1); sky(t, 'noon'); dunes(t, 'noon', t * 40); ctx.fillStyle = '#3FA34D'; ctx.fillRect(-100, 640, W + 200, 40); water(t, 670); [[300, 1.0], [1300, .8]].forEach(([x0, s], i) => boat(((x0 + t * 90 * (i ? .7 : 1)) % (W + 600)) - 300, 900 - i * 80, s, t, {}));
    const bx = ((300 + t * 90) % (W + 600)) - 300; ctx.restore();
    const ke = pop(t, L(16, .3)); if (ke) eye(bx - 70 * 1.0, 900 - 190, .25 * ke, t, 1);
    title(t, L(16, .05), VO[16].t1, 'ГЛАВНАЯ ДОРОГА', '— ВОДА', 960, 140, GOLD);
    gur(t, bx + 110, 820, .16, { expr: 'joy', talk: true }); return; }
  // pause challenge
  const a = VO[17].t0; sky(t, 'day'); dunes(t, 'day'); ctx.fillStyle = 'rgba(20,33,74,.55)'; ctx.fillRect(0, 0, W, H);
  paper(960, 160, 900, 130, GOLD, { k: pop(t, a), seed: 31 }); txt('ЗАДАЧКА! ПАУЗА ⏸', 960, 164, 76, INK, { k: pop(t, a) });
  [['20 ЛЕТ', .1], ['2 300 000 БЛОКОВ', .25], ['10 ЧАСОВ В ДЕНЬ', .4]].forEach(([s, f], i) => { const k = pop(t, L(17, f)); paper(960, 340 + i * 120, 760, 100, WHITE, { k, seed: 32 + i, rot: (i - 1) * .02 }); txt(s, 960, 344 + i * 120, 60, INK, { k }); });
  const kq = pop(t, L(17, .55)); if (kq) { paper(960, 720, 900, 110, PINK, { k: kq, seed: 35 }); txt('КАК ЧАСТО СТАВИЛИ БЛОК?', 960, 724, 56, WHITE, { k: kq, stroke: 6 }); }
  timerRing(t, PA.pause.t0, 4.4, 960, 900, 90);
  if (id === 18) { const b = VO[18].t0; ctx.fillStyle = 'rgba(255,201,60,.95)'; const k = pop(t, b, L(18, .55), .45); if (k) { paper(960, 560, 1100, 360, GOLD, { k, seed: 36 }); txt('≈ КАЖДЫЕ', 960, 470, 90, INK, { k }); txt(counter(t, b + .2, 1.2, 10, 2) + ' МИНУТЫ', 960, 600, 130, RED, { k, stroke: 8 }); glitter(t, 960, 560, 600, b + .3); }
    if (t > L(18, .55)) { sky(t, 'noon'); dunes(t, 'noon', t * 30); sled(960, 900, .9, t); title(t, L(18, .58), VO[18].t1, 'ОТ РЕКИ ДО СТРОЙКИ', 'ПУСТЫНЯ', 960, 160, WHITE); sandParticles(t); } }
  gur(t, 1720, 1180, .4, { expr: id === 18 ? 'sly' : 'neutral', mark: id === 17 ? '?' : null });
}
// --- wet sand
function sandScene(t, id) {
  if (id === 19) { const a = VO[19].t0; sky(t, 'noon'); dunes(t, 'noon'); const pull = Math.min(1, (t - a) / 3) ; // sled not moving, sand heap
    sled(700, 940, 1.4, t); ctx.fillStyle = SAND2; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(1030, 965, 40 + 70 * pull, 24 + 40 * pull, 0, Math.PI, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#C9A15A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(1000, 830); ctx.quadraticCurveTo(1150, 860, 1330, 800); ctx.stroke();
    const fell = t > L(19, .55); gur(t, 1450, 1180 + (fell ? 60 : 0), .4, { expr: fell ? 'fear' : 'sly', lean: fell ? .12 : -.05 + .03 * Math.sin(t * 10), mark: fell ? 'stars' : null });
    title(t, L(19, .05), VO[19].t1, 'СУХОЙ ПЕСОК', null, 760, 160, WHITE); sandParticles(t); return; }
  if (id === 20) { // tomb painting comes alive
    const a = VO[20].t0; ctx.fillStyle = '#E9CF96'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgba(160,110,50,.18)'; for (let i = 0; i < 200; i++) ctx.fillRect(hash(i) * W, hash(i * 3) * H, 30 * hash(i * 7), 3);
    ctx.save(); ctx.strokeStyle = '#7A3A1A'; ctx.lineWidth = 12; ctx.strokeRect(80, 80, W - 160, H - 160); ctx.restore();
    const mv = (t - a) * 20; ctx.save(); ctx.translate(-mv * .3, 0);
    // statue on sled (silhouette)
    ctx.fillStyle = '#8A4A2A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(560, 380, 200, 420, 30); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(660, 340, 70, 0, TAU); ctx.fill(); ctx.stroke(); sled(660, 860, .8, t, { col: '#B9824E' });
    // rows of pullers
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) person(950 + i * 120 + r * 30, 760 + r * 90, .75, t, { pull: true, walk: true, col: '#F4EAD0', ph: i + r });
    // water pourer
    const px = 830, py = 880; person(px, py, .9, t, { col: '#F4EAD0' }); ctx.fillStyle = '#C0623A'; ctx.beginPath(); ctx.ellipse(px + 40, py - 140, 28, 34, -.8, 0, TAU); ctx.fill(); ctx.stroke();
    if (t > L(20, .45)) for (let i = 0; i < 16; i++) { const u = ((t * 1.5 + i / 16) % 1); ctx.fillStyle = 'rgba(60,170,230,.9)'; ctx.beginPath(); ctx.arc(px + 60 + u * 40, py - 120 + u * 120, 6, 0, TAU); ctx.fill(); }
    ctx.restore();
    title(t, L(20, .05), L(20, .5), 'ГРОБНИЦА', 'ДЖЕХУТИХОТЕПА', 960, 160, WHITE);
    const kw = pop(t, L(20, .5)); if (kw) { paper(1100, 160, 560, 110, '#8FD3FF', { k: kw, seed: 40 }); txt('ЛЬЮТ ВОДУ!', 1100, 164, 64, INK, { k: kw }); ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(px - mv * .3 + 70, py - 60, 110, 0, TAU * eo(seg(t, L(20, .55), L(20, .7)))); ctx.stroke(); ctx.restore(); }
    gur(t, 1760, 1180, .32, { expr: 'surprise' }); return; }
  if (id === 21 || id === 22) { // lab
    const a = VO[21].t0; ctx.fillStyle = '#EAF6FF'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = 'rgba(40,90,160,.15)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // tray of sand: dry vs wet
    const wet = id === 22 ? eo(seg(t, VO[22].t0, L(22, .3))) : 0;
    ctx.fillStyle = wet ? '#C89A50' : SAND; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(120, 760, 1100, 160, 20); ctx.fill(); ctx.stroke();
    const sx = 420 + (id === 22 ? 500 * eo(seg(t, L(22, .3), L(22, .6))) : 30 * Math.sin(t * 2)); sled(sx, 760, .6, t);
    if (id === 21) { ctx.fillStyle = SAND2; ctx.beginPath(); ctx.ellipse(sx + 140, 765, 70, 40, 0, Math.PI, TAU); ctx.fill(); ctx.stroke(); }
    // gauge
    const val = id === 22 ? lerp(100, 50, eo(seg(t, L(22, .2), L(22, .55)))) + (t > L(22, .65) ? 45 * eo(seg(t, L(22, .65), L(22, .8))) : 0) : 100;
    ctx.save(); ctx.translate(1550, 520); ctx.fillStyle = WHITE; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 210, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.stroke();
    ['#2FA66B', GOLD, RED].forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = 28; ctx.beginPath(); ctx.arc(0, 0, 170, Math.PI + i * Math.PI / 3, Math.PI + (i + 1) * Math.PI / 3); ctx.stroke(); });
    const an = Math.PI + Math.PI * val / 110; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 150, Math.sin(an) * 150); ctx.stroke(); txt('СИЛА ТЯГИ', 0, 60, 46, INK); txt(Math.round(val) + '%', 0, -60, 64, RED); ctx.restore();
    // people counter
    const ppl = Math.round(val / 5); paper(1550, 700, 440, 100, WHITE, { seed: 41 }); txt('ЛЮДЕЙ: ' + ppl, 1550, 704, 56, INK);
    if (id === 21) { title(t, L(21, .05), VO[21].t1, '2014 · АМСТЕРДАМ', 'ОПЫТ В ЛАБОРАТОРИИ', 760, 160, GOLD); ctx.fillStyle = '#8FD3FF'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(300, 600); ctx.lineTo(340, 480); ctx.lineTo(380, 480); ctx.lineTo(420, 600); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    if (id === 22) { title(t, L(22, .05), L(22, .62), 'МОКРЫЙ ПЕСОК', '≈ ВДВОЕ ЛЕГЧЕ!', 760, 160, GOLD); title(t, L(22, .65), VO[22].t1, 'ПЕРЕЛИЛ ВОДЫ?', 'СНОВА ТЯЖЕЛО', 760, 160, '#FFB3C8');
      gur(t, 1600, 1180, .3, { expr: t < L(22, .62) ? 'joy' : 'fear', prop: 'jug' }); const ke = pop(t, L(22, .3)); if (ke) eye(1180, 430, .3 * ke, t, 1);
      for (let i = 0; i < 10 * wet; i++) { const u = (t * 2 + i / 10) % 1; ctx.fillStyle = 'rgba(40,150,230,.8)'; ctx.beginPath(); ctx.arc(980 + u * 30, 620 + u * 140, 7, 0, TAU); ctx.fill(); } }
    else gur(t, 1600, 1180, .3, { expr: 'sly' });
    return; }
  // 23: question
  sky(t, 'sunset'); dunes(t, 'sunset', t * 20); pyramid(960, 980, 1000, 600, .55, 0, { rows: 18, lit: .9 }); block(960, 940, 120, 60);
  ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = WHITE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(960, 900); ctx.lineTo(960, 380 + 40 * Math.sin(t * 3)); ctx.stroke(); ctx.restore(); txt('?', 960, 330, 160, GOLD, { stroke: 12, k: 1 + .1 * Math.sin(t * 6) });
  title(t, L(23, .3), VO[23].t1, 'НА ВЫСОТУ', '50 ЭТАЖЕЙ?', 960, 150, WHITE); gur(t, 1700, 1180, .4, { expr: 'surprise', mark: '?' });
}
// --- ramps
function rampPanel(x, y, w, h, kind, t, u, hi) {
  ctx.save(); ctx.translate(x, y); paper(0, 0, w, h, hi ? '#FFE7B0' : '#FFF5E0', { seed: kind.charCodeAt(0) }); ctx.beginPath(); ctx.rect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20); ctx.clip();
  const by = h / 2 - 50, pw = w * .55, ph = h * .55; pyramid(0, by, pw, ph, .9, 0, { rows: 10 });
  ctx.strokeStyle = GOLD; ctx.fillStyle = 'rgba(201,138,53,.85)'; ctx.lineWidth = 6;
  if (kind === 'А') { ctx.beginPath(); ctx.moveTo(-w / 2, by); ctx.lineTo(-pw * .05, by - ph * .85 * u); ctx.lineTo(-pw * .05, by); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.stroke(); }
  if (kind === 'Б') { ctx.strokeStyle = '#C98A35'; ctx.lineWidth = 16; ctx.beginPath(); const n = Math.floor(u * 5) + 1; for (let i = 0; i <= n; i++) { const yy = by - i * ph * .85 / 5, half = pw / 2 * (1 - i / 5 * .85) * .8; ctx.lineTo(i % 2 ? half : -half, yy); } ctx.stroke(); }
  if (kind === 'В') { ctx.strokeStyle = '#FFB000'; ctx.lineWidth = 12; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.beginPath(); for (let i = 0; i <= 80 * u; i++) { const f = i / 80, yy = by - f * ph * .85, half = pw / 2 * (1 - f * .85), side = Math.floor(f * 8) % 4, frac = (f * 8) % 1; const xx = side === 0 ? lerp(-half, half, frac) : side === 1 ? half * (1 - frac * .5) : side === 2 ? lerp(half, -half, frac) : -half * (1 - frac * .5); ctx.lineTo(xx, yy); } ctx.stroke(); ctx.shadowBlur = 0; }
  // moving block on ramp
  ctx.restore(); txt(kind, x - w / 2 + 50, y - h / 2 + 50, 70, RED, { stroke: 6, sc: WHITE });
}
function rampScene(t, id) {
  if (id === 24 || id === 27) { sky(t, 'sunset'); dunes(t, 'sunset', t * 15); const a = VO[24].t0;
    const show = id === 27 ? [1, 1, 1] : [L(24, .2), L(24, .45), L(24, .7)].map(x => seg(t, x, x + 1.4));
    ['А', 'Б', 'В'].forEach((k, i) => { const kk = id === 27 ? 1 : pop(t, [L(24, .18), L(24, .43), L(24, .68)][i]); if (!kk) return; ctx.save(); ctx.translate(360 + i * 600, 560); ctx.scale(kk, kk); rampPanel(0, 0, 540, 560, k, t, show[i], id === 27 && Math.floor(t * 2) % 3 === i); ctx.restore(); });
    if (id === 24) title(t, L(24, .02), L(24, .17), 'ТРИ ВЕРСИИ', null, 960, 140, WHITE);
    if (id === 27) { paper(960, 140, 1100, 130, GOLD, { k: pop(t, VO[27].t0), seed: 50 }); txt('ТВОЯ ВЕРСИЯ? ПИШИ БУКВУ ↓', 960, 144, fit('ТВОЯ ВЕРСИЯ? ПИШИ БУКВУ ↓', 1020, 62), INK, { k: pop(t, VO[27].t0) }); timerRing(t, PA.vote.t0, 3.4, 960, 960, 70); }
    sandParticles(t, 'rgba(255,210,160,', 40); return; }
  // Hatnub steep ramp with posts & ropes
  sky(t, 'sunset'); dunes(t, 'sunset', t * 10);
  ctx.save(); ctx.fillStyle = '#D9B98A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(200, 1000); ctx.lineTo(1300, 1000); ctx.lineTo(1300, 300); ctx.lineTo(1100, 300); ctx.closePath(); ctx.fill(); ctx.stroke();
  // ramp with stairs
  ctx.fillStyle = '#C49A62'; ctx.beginPath(); ctx.moveTo(300, 1000); ctx.lineTo(1150, 330); ctx.lineTo(1230, 330); ctx.lineTo(420, 1000); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 18; i++) { const f = i / 18, x = lerp(300, 1150, f), y = lerp(1000, 330, f); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 40, y); ctx.lineTo(x - 10, y); ctx.lineTo(x - 10, y - 37); ctx.stroke(); }
  // posts
  const posts = [0.2, 0.42, 0.64, 0.86].map(f => [lerp(280, 1130, f) - 70, lerp(1000, 330, f)]);
  const kp = id === 26 ? 1 : seg(t, L(25, .7), L(25, .9));
  posts.forEach(([x, y], i) => { const k = clamp(kp * 4 - i); if (k <= 0) return; ctx.fillStyle = '#8A5A3B'; ctx.fillRect(x - 12, y - 120 * k, 24, 120 * k); ctx.strokeRect(x - 12, y - 120 * k, 24, 120 * k); });
  // block moving up with rope
  const up = id === 26 ? eio(seg(t, VO[26].t0 + .3, L(26, .7))) : 0; const bx = lerp(420, 1080, up), byy = lerp(940, 380, up);
  if (id === 26) { ctx.strokeStyle = '#C9A15A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(bx + 60, byy - 40); posts.forEach(([x, y]) => { if (x > bx) ctx.lineTo(x, y - 110); }); ctx.lineTo(1290, 290); ctx.stroke(); for (let i = 0; i < 4; i++) person(1140 + i * 45, 300, .42, t, { pull: true, walk: true, ph: i, col: '#F4EAD0' }); }
  ctx.save(); ctx.translate(bx, byy); ctx.rotate(-.67); block(0, -40, 160, 80); ctx.restore();
  ctx.restore();
  const ke = pop(t, L(26, .2)); if (ke && id === 26) eye(posts[1][0], posts[1][1] - 170, .25 * ke, t, 1);
  if (id === 25) { title(t, L(25, .02), VO[25].t1, '2018 · ХАТНУБ', 'КРУТАЯ РАМПА + СТОЛБЫ', 960, 140, GOLD); }
  if (id === 26) { title(t, L(26, .4), VO[26].t1, 'ЭТО КАМЕНОЛОМНЯ,', 'НЕ ПИРАМИДА', 760, 140, WHITE); }
  gur(t, 1700, 1180, .38, { expr: id === 25 ? 'surprise' : 'joy', prop: id === 26 ? 'rope' : null, bounce: id === 26 && t > L(26, .7) });
}
// --- workers
function workerScene(t, id) {
  if (id === 28) { // movie whip frame
    const a = VO[28].t0; ctx.fillStyle = '#2A0F0F'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#5A1A1A'; ctx.fillRect(160, 120, W - 320, H - 240); ctx.strokeStyle = RED; ctx.lineWidth = 14; ctx.strokeRect(160, 120, W - 320, H - 240);
    for (let i = 0; i < 8; i++) person(500 + i * 120, 860, .9, t, { pull: true, col: '#C9B48A', ph: i }); ctx.save(); ctx.translate(1450, 860); person(0, 0, 1.2, t, { col: '#333' }); ctx.strokeStyle = '#2B1A10'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-30, -150); ctx.quadraticCurveTo(-200, -300 + 80 * Math.sin(t * 8), -320, -120); ctx.stroke(); ctx.restore();
    txt('🎬 КАК В КИНО', 400, 200, 54, WHITE);
    paper(960, 960, 760, 110, GOLD, { k: pop(t, L(28, .6)), seed: 60 }); txt('МИФ ИЛИ ПРАВДА?', 960, 964, 64, INK, { k: pop(t, L(28, .6)) });
    if (t > PA.stamp1.t0) stamp(t, PA.stamp1.t0, 'МИФ', RED, 960, 500);
    gur(t, 1760, 1180, .32, { expr: 'fear' }); return; }
  // village
  const a = VO[29].t0; sky(t, 'day'); dunes(t, 'day', t * 8); pyramid(1500, 700, 600, 360, 1, 0, { rows: 12, lit: .95 });
  ctx.save(); ctx.translate(0, 0);
  for (let i = 0; i < 7; i++) { const x = 140 + i * 190, y = 900 - (i % 2) * 40, k = id === 29 ? pop(t, L(29, .2) + i * .1) : 1; if (!k) continue; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#E2B97A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(-80, -110, 160, 110); ctx.strokeRect(-80, -110, 160, 110); ctx.fillStyle = '#5A3A1A'; ctx.fillRect(-20, -60, 40, 60); if (i % 3 === 0) { ctx.fillStyle = '#B04A2A'; ctx.beginPath(); ctx.arc(50, -110, 30, Math.PI, TAU); ctx.fill(); ctx.stroke(); for (let j = 0; j < 5; j++) { const u = (t * .5 + j / 5) % 1; ctx.fillStyle = `rgba(230,230,230,${.6 * (1 - u)})`; ctx.beginPath(); ctx.arc(50 + 20 * Math.sin(u * 6 + j), -140 - u * 160, 14 + u * 30, 0, TAU); ctx.fill(); } } ctx.restore(); }
  ctx.restore();
  if (id === 29) { title(t, L(29, .05), VO[29].t1, 'ПОСЁЛОК СТРОИТЕЛЕЙ', 'ПЕКАРНИ · ПИВОВАРНИ', 960, 140, WHITE); for (let i = 0; i < 4; i++) person(300 + i * 300 + ((t * 40) % 300), 1000, .7, t, { walk: true, col: '#F4EAD0', ph: i }); }
  if (id === 30) { ctx.fillStyle = 'rgba(60,40,20,.55)'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 5; i++) { const k = pop(t, VO[30].t0 + i * .15); if (!k) continue; ctx.save(); ctx.translate(260 + i * 260, 820); ctx.scale(k, k); ctx.fillStyle = '#C9A77A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-70, -130); ctx.lineTo(70, -130); ctx.lineTo(90, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    title(t, L(30, .02), L(30, .5), 'ГРОБНИЦЫ', 'САМИХ РАБОЧИХ', 960, 140, WHITE);
    const kb = pop(t, L(30, .55)); if (kb) { paper(960, 500, 720, 300, WHITE, { k: kb, seed: 61 }); ctx.save(); ctx.translate(960, 480); ctx.scale(kb, kb); ctx.fillStyle = '#F4EAD0'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-240, -22, 480, 44, 20); ctx.fill(); ctx.stroke(); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 250, -20, 30, 0, TAU); ctx.arc(sd * 250, 20, 30, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.strokeStyle = '#B0302A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-20, -30); ctx.lineTo(10, 0); ctx.lineTo(-10, 30); ctx.stroke(); ctx.restore(); txt('СРОСШИЙСЯ ПЕРЕЛОМ = ЛЕЧИЛИ', 960, 590, 44, GRN, { k: kb }); } }
  if (id === 31) { const k = pop(t, VO[31].t0); paper(960, 380, 900, 200, GOLD, { k, seed: 62 }); txt(counter(t, VO[31].t0, 1.6, 0, 20000) + ' – ' + counter(t, VO[31].t0, 1.8, 0, 30000), 960, 360, 90, INK, { k }); txt('СТРОИТЕЛЕЙ', 960, 440, 54, RED, { k });
    [['🍞', 'ХЛЕБ'], ['🍺', 'ПИВО'], ['🍖', 'МЯСО']].forEach(([e, s], i) => { const kk = pop(t, L(31, .55) + i * .2); if (!kk) return; paper(560 + i * 400, 700, 300, 200, WHITE, { k: kk, seed: 63 + i }); txt(e, 560 + i * 400, 670, 80, INK, { k: kk, f: 'sans-serif' }); txt(s, 560 + i * 400, 760, 50, INK, { k: kk }); });
    for (let i = 0; i < 6; i++) person(200 + i * 280 + ((t * 30) % 280), 1010, .6, t, { walk: true, col: '#F4EAD0', ph: i }); }
  if (id === 32) { ctx.fillStyle = 'rgba(40,25,10,.4)'; ctx.fillRect(0, 0, W, H); block(860, 560, 900, 420, '#E9D3A2'); const u = seg(t, L(32, .3), L(32, .65)); ctx.save(); ctx.beginPath(); ctx.rect(410, 350, 900 * u, 420); ctx.clip(); txt('«ДРУЗЬЯ ХУФУ»', 860, 560, 100, '#B0302A'); ctx.strokeStyle = '#B0302A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(480, 640); ctx.lineTo(1240, 640); ctx.stroke(); ctx.restore();
    paper(860, 190, 700, 110, WHITE, { k: pop(t, VO[32].t0), seed: 66 }); txt('НАДПИСИ ОТРЯДОВ', 860, 194, 60, INK, { k: pop(t, VO[32].t0) });
    gur(t, 1600, 1180, .45, { expr: t > L(32, .75) ? 'joy' : 'sly', prop: 'bread' }); return; }
  gur(t, 1720, 1180, .38, { expr: id === 30 ? 'surprise' : 'joy', prop: id === 31 ? 'bread' : null });
}
// --- night precision
function nightScene(t, id) {
  sky(t, 'night', { rot: true }); dunes(t, 'night'); fireflies(t);
  const white = id === 36 ? eo(seg(t, VO[36].t0, L(36, .2))) : 0;
  pyramid(960, 960, 1000, 600, 1, white, { rows: 18, lit: id === 36 ? 1 : .55 });
  if (id === 33 || id === 34) { // compass lines
    const u = eo(seg(t, L(33, .3), L(33, .6))); ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.setLineDash([24, 14]); ctx.lineDashOffset = -t * 50; ctx.globalAlpha = .9; ctx.beginPath(); ctx.moveTo(960, 960 - 700 * u); ctx.lineTo(960, 960); ctx.moveTo(960 - 650 * u, 900); ctx.lineTo(960 + 650 * u, 900); ctx.stroke(); ctx.restore();
    [['С', 960, 300], ['Ю', 960, 1040], ['З', 310, 900], ['В', 1610, 900]].forEach(([s, x, y], i) => { const k = pop(t, L(33, .35) + i * .1); if (k) { paper(x, y, 90, 90, GOLD, { k, seed: 70 + i }); txt(s, x, y + 4, 54, INK, { k }); } });
    if (id === 33) title(t, L(33, .62), VO[33].t1, 'ОШИБКА', '< 0,1°', 960, 130, WHITE);
    if (id === 34) { title(t, L(34, .02), L(34, .4), 'БЕЗ КОМПАСА', 'БЕЗ ЛАЗЕРА', 960, 130, WHITE); const k = pop(t, L(34, .45)); if (k) { paper(1500, 330, 560, 200, '#BFE9FF', { k, seed: 75 }); ctx.save(); ctx.translate(1500, 330); ctx.scale(k, k); ctx.fillStyle = NILE; ctx.fillRect(-220, 0, 440, 40); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(-220, -20, 440, 60); ctx.restore(); txt('ВОДА = РОВНО', 1500, 280, 44, INK, { k }); }
      const ke = pop(t, L(34, .7)); if (ke) eye(420, 300, .35 * ke, t, 1); }
  }
  if (id === 35) { ctx.fillStyle = 'rgba(6,11,42,.5)'; ctx.fillRect(0, 0, W, H); paper(960, 150, 1100, 130, GOLD, { k: pop(t, VO[35].t0), seed: 76 }); txt('МИФ ИЛИ ПРАВДА: БЕЛАЯ?', 960, 154, fit('МИФ ИЛИ ПРАВДА: БЕЛАЯ?', 1020, 64), INK, { k: pop(t, VO[35].t0) }); if (t > PA.stamp2.t0) stamp(t, PA.stamp2.t0, 'ПРАВДА', GRN, 960, 520); }
  if (id === 36) { // flash
    const f = Math.max(0, 1 - (t - VO[36].t0) / .6); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); }
    for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * .25 + .05 * Math.sin(t); ctx.strokeStyle = `rgba(255,240,180,${.35 * white})`; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(960, 400); ctx.lineTo(960 + Math.cos(a) * 1200, 400 + Math.sin(a) * 1200); ctx.stroke(); }
    title(t, L(36, .1), L(36, .75), 'ОБЛИЦОВКА', 'БЕЛЫЙ ИЗВЕСТНЯК', 960, 130, WHITE); title(t, L(36, .8), VO[36].t1 + .4, 'А ТЕПЕРЬ —', 'ОБЕЩАННОЕ!', 960, 130, GOLD); }
  gur(t, 1790, 1180, .34, { expr: id === 36 ? 'surprise' : id === 35 ? 'sly' : 'neutral', mark: id === 36 && t > L(36, .3) ? '!' : null });
}
// --- timelapse 20s
function timelapse(t) {
  const a = PA.timelapse.t0, u = seg(t, a, a + 19); const cyc = Math.pow(u, 1.4) * 26; const day = .5 + .5 * Math.cos(cyc * TAU);
  sky(t, day > .5 ? 'day' : 'night'); ctx.fillStyle = `rgba(6,11,42,${(1 - day) * .6})`; ctx.fillRect(0, 0, W, H);
  // sun/moon arcs
  const sa = (cyc % 1) * Math.PI; ctx.fillStyle = day > .5 ? '#FFF4B0' : '#FFF6D0'; ctx.beginPath(); ctx.arc(960 - Math.cos(sa) * 900, 900 - Math.sin(sa) * 700, 60, 0, TAU); ctx.fill();
  dunes(t, day > .5 ? 'day' : 'night'); water(t, 1010, day > .5 ? NILE : '#1A4A8A');
  for (let i = 0; i < 4; i++) boat(((i * 500 + t * 600) % (W + 600)) - 300, 1040, .35, t, {});
  const prog = eio(u); pyramid(960, 960, 1100, 660, prog, u > .97 ? eo(seg(t, a + 18.4, a + 19.4)) : 0, { rows: 22 });
  // ramp growing and shrinking
  const rh = prog * 660 * (u < .9 ? 1 : 1 - seg(u, .9, .97)); if (rh > 4) { ctx.fillStyle = 'rgba(201,138,53,.9)'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(300, 960); ctx.lineTo(960 - 550 * (1 - prog) - 30, 960 - rh); ctx.lineTo(960 - 550 * (1 - prog) + 10, 960); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  for (let i = 0; i < 8; i++) { const f = ((t * 1.5 + i / 8) % 1); if (rh > 4) block(lerp(300, 960 - 550 * (1 - prog) - 30, f), lerp(960, 960 - rh, f) - 14, 36, 24); }
  // capstone from corner
  const cu = eo(seg(t, a + 16, a + 18)); if (cu > 0) { ctx.save(); const x = lerp(110, 960, cu), y = lerp(60, 960 - 660 + 20, cu); ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y - 40); ctx.lineTo(x + 40, y + 10); ctx.lineTo(x - 40, y + 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); glitter(t, 960, 300, 700, a + 18); }
  paper(330, 120, 460, 120, WHITE, { seed: 80 }); txt('ГОД ' + Math.max(1, Math.ceil(u * 20)), 330, 124, 70, INK);
  paper(1500, 120, 620, 120, GOLD, { seed: 81 }); txt(Math.round(2300000 * prog).toLocaleString('ru-RU'), 1500, 124, 70, INK);
  const f = Math.max(0, 1 - Math.abs(t - (a + 18.6)) / .4); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, W, H); }
}
// --- final
function finalScene(t, id) {
  sky(t, 'dawn'); dunes(t, 'dawn'); pyramid(960, 960, 1100, 660, 1, 1, { rows: 22, lit: 1 }); ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(960, 300); ctx.lineTo(1000, 340); ctx.lineTo(920, 340); ctx.closePath(); ctx.fill(); ctx.stroke();
  sandParticles(t, 'rgba(255,230,200,', 40);
  if (id === 37) { const words = [['🚫👽', 'НЕ ПРИШЕЛЬЦЫ', .02], ['⚒', 'МЕДЬ И КАМЕНЬ', .2], ['⛵', 'ЛОДКИ ПО НИЛУ', .4], ['💧', 'МОКРЫЙ ПЕСОК', .6], ['🪢', 'РАМПЫ И ВЕРЁВКИ', .78]];
    words.forEach(([e, s], i) => { const k = pop(t, L(37, words[i][2])); if (!k) return; const row = i < 3 ? 0 : 1, col = row ? i - 3 : i, x = row ? 700 + col * 520 : 440 + col * 520, y = row ? 330 : 170; paper(x, y, 480, 110, [WHITE, GOLD, '#8FD3FF', '#BFE9FF', '#FFB3C8'][i], { k, seed: 90 + i, rot: (i % 2 - .5) * .04 }); txt(s, x, y + 4, fit(s, 420, 52), INK, { k }); }); }
  if (id === 38) { title(t, L(38, .02), L(38, .55), 'ДЕСЯТКИ ТЫСЯЧ', 'ЛЮДЕЙ · 20 ЛЕТ', 960, 140, WHITE); for (let i = 0; i < 10; i++) person(150 + i * 170, 1010, .6, t, { col: '#F4EAD0', ph: i, walk: true }); const k = pop(t, L(38, .6)); if (k) { ctx.save(); ctx.translate(400, 1000); ctx.scale(k, k); hut(0, 0, .5); ctx.restore(); txt('VS', 640, 860, 90, RED, { stroke: 8, k }); } }
  gur(t, 1650, 1180, .42, { expr: id === 38 ? 'joy' : 'neutral' });
}
function ctaScene(t, id) {
  sky(t, 'noon'); dunes(t, 'noon', t * 20); rays(t);
  if (id === 39) { paper(700, 260, 900, 170, GOLD, { k: pop(t, VO[39].t0), seed: 100 }); txt('СКОЛЬКО ГЛАЗ УАДЖЕТ?', 700, 230, 60, INK, { k: pop(t, VO[39].t0) }); txt('ПИШИ ЧИСЛО ↓', 700, 300, 52, RED, { k: pop(t, VO[39].t0) }); txt('?', 700, 470, 200, GOLD, { stroke: 12, k: pop(t, VO[39].t0) * (1 + .08 * Math.sin(t * 6)) });
    const k2 = pop(t, L(39, .4)); paper(700, 700, 900, 150, WHITE, { k: k2, seed: 101 }); txt('РАМПА: А, Б ИЛИ В?', 700, 704, 64, INK, { k: k2 }); const k3 = pop(t, L(39, .7)); paper(700, 880, 900, 100, '#BFE9FF', { k: k3, seed: 102 }); txt('ОТВЕТ — В ЗАКРЕПЛЁННОМ', 700, 884, 50, INK, { k: k3 }); }
  if (id === 40) { const k = pop(t, VO[40].t0); paper(700, 400, 820, 220, RED, { k, seed: 103 }); txt('ПОДПИШИСЬ', 700, 370, 90, WHITE, { k, stroke: 8 }); txt('PastSpark', 700, 460, 64, GOLD, { k, stroke: 6 }); }
  gur(t, 1500, 1180, .55, { expr: id === 40 ? 'joy' : 'sly', bounce: id === 40 });
}
function rays(t) { ctx.save(); ctx.translate(1500, 600); ctx.rotate(t * .1); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1600, i * TAU / 16, (i + .45) * TAU / 16); ctx.fill(); } ctx.restore(); }
function endCard(t) {
  const a = PA.end.t0; sky(t, 'sunset'); dunes(t, 'sunset', t * 10); ctx.fillStyle = 'rgba(20,10,30,.35)'; ctx.fillRect(0, 0, W, H);
  // placeholders for YouTube end-screen elements (videos + subscribe)
  [[520, 470], [1400, 470]].forEach(([x, y], i) => { ctx.save(); ctx.strokeStyle = WHITE; ctx.lineWidth = 6; ctx.setLineDash([20, 12]); ctx.strokeRect(x - 330, y - 186, 660, 372); ctx.restore(); txt(i ? 'ЕЩЁ ТАЙНА' : 'СМОТРИ ДАЛЬШЕ', x, y, 54, WHITE, { stroke: 6 }); });
  txt('PastSpark', 960, 140, 90, GOLD, { stroke: 10 });
  gur(t, 960, 1180, .3, { expr: 'joy', talk: false });
  const f = seg(t, DUR - 1, DUR); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- Wadjet count bookkeeping (5 appearances: lines 12,16,22,26,34) ----------
// ---------- thumbnails ----------
function thumb(k) {
  const t = 3;
  if (k === 'A') { sky(t, 'sunset'); dunes(t, 'sunset'); pyramid(620, 1000, 1100, 700, 1, 0, { rows: 18, lit: .95 }); gur(t, 1400, 1250, .95, { expr: 'surprise', talk: false }); paper(560, 200, 640, 220, GOLD, { seed: 1, rot: -.04 }); txt('КАК?!', 560, 210, 180, RED, { stroke: 12, rot: -.04 }); }
  if (k === 'B') { sky(t, 'noon'); dunes(t, 'noon'); ctx.fillStyle = '#C89A50'; ctx.fillRect(0, 820, W, 260); sled(820, 760, 1.6, t); for (let i = 0; i < 5; i++) person(1350 + i * 110, 800, 1, t, { pull: true, col: '#F4EAD0', ph: i }); ctx.strokeStyle = '#C9A15A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(1180, 700); ctx.lineTo(1900, 620); ctx.stroke(); for (let i = 0; i < 20; i++) { ctx.fillStyle = 'rgba(40,150,230,.9)'; ctx.beginPath(); ctx.arc(1190 + hash(i) * 60, 640 + i * 10, 9, 0, TAU); ctx.fill(); } paper(760, 220, 1100, 230, '#BFE9FF', { seed: 2, rot: .03 }); txt('СЕКРЕТ — ВОДА', 760, 230, 130, INK, { stroke: 0, rot: .03 }); }
  if (k === 'C') { sky(t, 'night'); dunes(t, 'night'); ctx.save(); pyramid(760, 1000, 1100, 720, 1, 0, { rows: 18, lit: .6 }); ctx.strokeStyle = '#FFB000'; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.lineWidth = 18; ctx.beginPath(); for (let i = 0; i <= 80; i++) { const f = i / 80, yy = 1000 - f * 640, half = 550 * (1 - f * .89), side = Math.floor(f * 8) % 4, fr = (f * 8) % 1; const xx = 760 + (side === 0 ? lerp(-half, half, fr) : side === 1 ? half * (1 - fr * .5) : side === 2 ? lerp(half, -half, fr) : -half * (1 - fr * .5)); ctx.lineTo(xx, yy); } ctx.stroke(); ctx.restore(); gur(t, 1550, 1250, .85, { expr: 'sly', talk: false }); paper(760, 160, 1100, 200, RED, { seed: 3, rot: -.03 }); txt('НЕ ПРИШЕЛЬЦЫ', 760, 170, 120, WHITE, { stroke: 10, rot: -.03 }); }
}
// ---------- render ----------
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.lineCap = 'butt'; ctx.setLineDash([]);
  if (THUMB) { thumb(THUMB); return; }
  SCENE(t);
  chapterCard(t); progressPyr(t);
  for (const c of ['size', 'quarry', 'nile', 'sand', 'ramps', 'workers', 'night']) tear(t, CHT[c] - .55);
  tear(t, PA.timelapse.t0 - .55); tear(t, VO[37].t0 - .55); tear(t, VO[39].t0 - .55); tear(t, PA.end.t0 - .55);
  const f = 1 - seg(t, 0, .25); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- events (sound) ----------
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 0; i <= 40; i++) ev(0, 'voice', { id: String(i), at: VO[i].t0 });
for (const c of ['size', 'quarry', 'nile', 'sand', 'ramps', 'workers', 'night']) { ev(CHT[c] - .55, 'tear'); ev(CHT[c] - .1, 'pop'); }
[PA.timelapse.t0, VO[37].t0, VO[39].t0, PA.end.t0].forEach(x => ev(x - .55, 'tear'));
ev(.2, 'boom'); ev(L(0, .1), 'pop'); ev(L(1, .45), 'pop'); ev(L(2, 0), 'pop'); ev(L(2, .2), 'pop'); ev(L(2, .55), 'strike'); ev(L(3, .25), 'whoosh'); ev(L(3, .55), 'rewind'); ev(L(4, .25), 'ding');
ev(L(6, .12), 'slide'); ev(L(6, .38), 'pop'); ev(L(6, .74), 'stamp');
ev(VO[7].t0, 'pop'); for (let i = 0; i < 3; i++) ev(VO[7].t0 + .5 + i * .2, 'pop'); for (let i = 0; i < 5; i++) ev(PA.timer.t0 + i, 'clock'); ev(PA.timer.t1 - .1, 'correct');
ev(VO[8].t0 + .6, 'boom'); ev(L(8, .2), 'pop'); ev(L(8, .45), 'pop');
for (let k = 0; k < 18; k++) { const x = VO[10].t0 + .3 + k / 2.4; if (x < VO[10].t1) ev(x, 'chisel'); } ev(L(11, .05), 'chisel'); ev(L(11, .3), 'chisel'); ev(L(11, .6), 'crack');
for (let k = 0; k < 10; k++) { const x = VO[12].t0 + .3 + k / 1.6; if (x < VO[12].t1) ev(x, 'boom'); } ev(L(12, .35), 'ding');
for (let i = 0; i < 4; i++) ev(VO[13].t0 + .3 + i * .5, 'pop'); ev(VO[13].t0 + 1.8, 'slide');
ev(L(14, .3), 'paper'); ev(VO[16].t0, 'splash'); ev(L(16, .3), 'ding');
ev(VO[17].t0, 'stamp'); for (let i = 0; i < 4; i++) ev(PA.pause.t0 + i, 'clock'); ev(VO[18].t0, 'correct');
ev(L(19, .55), 'boom'); ev(L(20, .45), 'splash'); ev(L(20, .55), 'strike'); ev(L(21, .05), 'pop'); ev(L(22, .2), 'slide'); ev(L(22, .3), 'ding'); ev(L(22, .65), 'buzz');
ev(VO[23].t0, 'silence', { until: VO[23].t0 + .5 });
[.18, .43, .68].forEach(f => ev(L(24, f), 'pop')); ev(L(25, .7), 'pop'); ev(VO[26].t0 + .3, 'rope'); ev(L(26, .2), 'ding'); for (let i = 0; i < 3; i++) ev(PA.vote.t0 + i, 'clock');
ev(L(28, .6), 'pop'); ev(PA.stamp1.t0, 'stamp'); ev(PA.stamp1.t0 - .5, 'silence', { until: PA.stamp1.t0 });
ev(L(30, .55), 'pop'); ev(VO[31].t0, 'pop'); for (let i = 0; i < 3; i++) ev(L(31, .55) + i * .2, 'pop'); ev(L(32, .3), 'strike');
ev(L(33, .3), 'slide'); for (let i = 0; i < 4; i++) ev(L(33, .35) + i * .1, 'pop'); ev(L(34, .7), 'ding'); ev(PA.stamp2.t0, 'stamp'); ev(PA.stamp2.t0 - .5, 'silence', { until: PA.stamp2.t0 }); ev(VO[36].t0, 'boom'); ev(VO[36].t0, 'ding');
ev(PA.timelapse.t0, 'riser', { d: 18.5 }); for (let i = 0; i < 26; i++) ev(PA.timelapse.t0 + 19 * Math.pow(i / 26, 1 / 1.4), 'tick'); ev(PA.timelapse.t0 + 18.6, 'boom'); ev(PA.timelapse.t0 + 18.6, 'correct'); ev(PA.timelapse.t1 - .3, 'silence', { until: PA.timelapse.t1 + .2 });
for (let i = 0; i < 5; i++) ev(L(37, [.02, .2, .4, .6, .78][i]), 'pop'); ev(L(38, .6), 'pop'); ev(VO[39].t0, 'pop'); ev(L(39, .4), 'pop'); ev(L(39, .7), 'pop'); ev(VO[40].t0, 'stamp');
window.DUR = DUR; window.EV = EV; window.render = render; window.CHAPTERS = Object.fromEntries(Object.entries(CHT)); window.PA = PA; window.VO = VO;
Promise.all([load('gur', '/films/gur/img/gur_key.png'), document.fonts.load('400 60px Russo'), document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { prepGur(); render(0); window.READY = true; });
