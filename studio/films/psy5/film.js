// Ролик 5 — «Сколько здесь квадратов?» · голографический HUD
const W = 1080, H = 1920, DUR = 26.9;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = (t, s = 1.8) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const TAU = Math.PI * 2;
const HUE = [110, 226, 255], ACC = '#FF8A3D';
const hue = a => `rgba(${HUE[0]},${HUE[1]},${HUE[2]},${a})`, HOT = 'rgba(225,250,255,1)';
const G = { x: 240, y: 520, s: 600, n: 4 }; const CELL = G.s / G.n;

// fake perspective: the grid hovers and slowly yaws
let yaw = 0;
const proj = (x, y) => { const cx = 540, dx = x - cx; return [cx + dx * Math.cos(yaw), y + dx * Math.sin(yaw) * .22]; };
function line(a, b, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...proj(...a)); ctx.lineTo(...proj(...b)); ctx.stroke(); }
function sq(x, y, s, col, w, fill) {
  const p = [proj(x, y), proj(x + s, y), proj(x + s, y + s), proj(x, y + s)];
  ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(...q) : ctx.moveTo(...q)); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
}
function glowOn(c, b) { ctx.shadowColor = c; ctx.shadowBlur = b; }
function glowOff() { ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; }
function plate(x, y, w, h, k = 1) {     // dark text plate with corner ticks
  ctx.save(); ctx.globalAlpha *= k;
  ctx.fillStyle = 'rgba(4,10,16,.82)'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = hue(.35); ctx.lineWidth = 1.5; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = hue(.95); ctx.lineWidth = 3;
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const cx = x + sx * w / 2, cy = y + sy * h / 2; ctx.beginPath(); ctx.moveTo(cx - sx * 22, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy - sy * 22); ctx.stroke(); }
  ctx.restore();
}
const GLYPHS = '#%&@$*?<>/\\=+0123456789';
function rolling(str, t, t0, dur = .4) {     // a value rolls from garbage glyphs into the real one
  if (t < t0) return ''; const u = seg(t, t0, t0 + dur);
  return str.split('').map((ch, i) => (u * str.length > i + .3 || ch === ' ') ? ch : GLYPHS[Math.floor(hash(i * 7 + Math.floor(t * 30)) * GLYPHS.length)]).join('');
}
function txt(s, x, y, px, col, o = {}) {
  ctx.save(); ctx.font = `${o.w ?? 700} ${px}px Montserrat`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = (o.track ?? 2) + 'px';
  if (o.glow) glowOn(col, o.glow); ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
}
function brackets(x, y, s, col, k) {    // target box locking on: brackets close in from outside
  const m = lerp(40, 6, eo(k)), L = s * .22;
  ctx.strokeStyle = col; ctx.lineWidth = 4;
  for (const [ax, ay] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
    const cx = x + ax * s + (ax ? m : -m), cy = y + ay * s + (ay ? m : -m), sx = ax ? -1 : 1, sy = ay ? -1 : 1;
    ctx.beginPath(); ctx.moveTo(...proj(cx + sx * L, cy)); ctx.lineTo(...proj(cx, cy)); ctx.lineTo(...proj(cx, cy + sy * L)); ctx.stroke();
  }
}
// ---------- counting schedule ----------
const LOCKS = [];
{ let i = 0; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) LOCKS.push({ s: 1, r, c, t: 13.05 + (i++) * .095 }); }
{ let i = 0; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) LOCKS.push({ s: 2, r, c, t: 15.05 + (i++) * .2 }); }
{ let i = 0; for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) LOCKS.push({ s: 3, r, c, t: 17.45 + (i++) * .28 }); }
LOCKS.push({ s: 4, r: 0, c: 0, t: 19.15 });
const STAGE = [{ s: 1, t0: 13.0, t1: 14.95, n: 16 }, { s: 2, t0: 15.0, t1: 17.35, n: 9 }, { s: 3, t0: 17.4, t1: 19.05, n: 4 }, { s: 4, t0: 19.1, t1: 20.6, n: 1 }];

function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; glowOff();
  yaw = .22 * Math.sin(t * .45) * (1 - .7 * seg(t, 12.6, 13.0) + .7 * seg(t, 20.6, 21.2));
  // stage
  ctx.fillStyle = '#03070B'; ctx.fillRect(0, 0, W, H);
  const lift = ctx.createRadialGradient(540, 820, 50, 540, 820, 900); lift.addColorStop(0, hue(.10)); lift.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = lift; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = hue(.13); const off = (t * 6) % 48;
  for (let y = -48; y < H + 48; y += 48) for (let x = -48; x < W + 48; x += 48) ctx.fillRect(x + off * .5, y + off, 2, 2);
  // projector pad
  ctx.save(); ctx.translate(540, 1255); ctx.scale(1, .2);
  ctx.strokeStyle = hue(.55); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 380, 0, TAU); ctx.stroke();
  ctx.setLineDash([24, 18]); ctx.lineDashOffset = -t * 60; ctx.strokeStyle = hue(.4); ctx.beginPath(); ctx.arc(0, 0, 320, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU + t * .2; ctx.strokeStyle = hue(.25); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 395, Math.sin(a) * 395); ctx.lineTo(Math.cos(a) * 420, Math.sin(a) * 420); ctx.stroke(); }
  ctx.restore();
  // beam from the pad
  const bm = ctx.createLinearGradient(0, 1250, 0, 500); bm.addColorStop(0, hue(.10)); bm.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bm; ctx.beginPath(); ctx.moveTo(180, 1255); ctx.lineTo(900, 1255); ctx.lineTo(860, 500); ctx.lineTo(220, 500); ctx.closePath(); ctx.fill();
  // the grid: scanned in, then held
  const scan = eio(seg(t, .15, 1.3)), sy = G.y - 30 + (G.s + 60) * scan;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, sy); ctx.clip();
  glowOn(hue(.9), 18);
  for (let i = 0; i <= 4; i++) { line([G.x + i * CELL, G.y], [G.x + i * CELL, G.y + G.s], hue(.9), i % 4 ? 3 : 5); line([G.x, G.y + i * CELL], [G.x + G.s, G.y + i * CELL], hue(.9), i % 4 ? 3 : 5); }
  glowOff(); ctx.restore();
  if (scan > 0 && scan < 1) { glowOn(HOT, 30); line([G.x - 60, sy], [G.x + G.s + 60, sy], HOT, 4); glowOff(); }
  // countdown ring
  if (t >= 5.45 && t < 10.8) {
    const k = seg(t, 5.5, 10.5), left = Math.max(0, 5 - Math.floor((t - 5.5)));
    ctx.save(); glowOn(hue(.9), 14);
    for (let i = 0; i < 5; i++) { const a0 = -Math.PI / 2 + i * TAU / 5 + .05, a1 = a0 + TAU / 5 - .1, on = i >= Math.floor(k * 5);
      ctx.strokeStyle = on ? hue(.9) : hue(.15); ctx.lineWidth = 14; ctx.beginPath(); ctx.ellipse(540, 820, 470, 470, 0, a0, a1); ctx.stroke(); }
    ctx.restore();
    plate(540, 1310, 220, 130); txt(t < 10.5 ? String(left) : '0', 540, 1312, 96, left <= 2 ? ACC : hue(1), { glow: 16 });
  }
  // locks
  for (const L of LOCKS) {
    if (t < L.t) continue;
    const st = STAGE.find(s => s.s === L.s); const active = t < st.t1;
    const x = G.x + L.c * CELL, y = G.y + L.r * CELL, s = L.s * CELL;
    const k = seg(t, L.t, L.t + .18);
    if (active) {
      glowOn(L.s === 1 ? hue(.9) : HOT, 20);
      sq(x + 4, y + 4, s - 8, L.s === 1 ? hue(.85) : HOT, L.s === 1 ? 3 : 6, L.s === 1 ? hue(.10) : hue(.06));
      brackets(x, y, s, L.s === 1 ? hue(1) : HOT, k);
      glowOff();
    }
  }
  // headline plate: the question, then the running tally
  ctx.globalAlpha = 1;
  if (t < 12.9) {
    const k = back(seg(t, .3, .6));
    ctx.save(); ctx.translate(540, 330); ctx.scale(k, k); plate(0, 0, 940, 170); txt('СКОЛЬКО', 0, -34, 60, hue(1), { glow: 12, track: 6 }); txt('КВАДРАТОВ?', 0, 36, 72, hue(1), { glow: 12, track: 6 }); ctx.restore();
    if (t > 2.05) { const k2 = back(seg(t, 2.05, 2.3)); ctx.save(); ctx.translate(540, 455); ctx.scale(k2, k2); txt(rolling('ЭТО ЛОВУШКА', t, 2.05, .5), 0, 0, 40, ACC, { glow: 10, track: 8 }); ctx.restore(); }
  } else {
    const terms = [['16', 14.6], ['+ 9', 16.95], ['+ 4', 18.7], ['+ 1', 20.3]];
    plate(540, 330, 940, 150);
    let s = ''; for (const [v, t0] of terms) if (t >= t0) s += (s ? ' ' : '') + v;
    if (t >= 21.65) s += ' =';
    ctx.font = '700 76px Montserrat'; if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
    const lw = ctx.measureText(s).width; ctx.font = '700 92px Montserrat'; const rw = t >= 21.65 ? ctx.measureText('30').width + 28 : 0;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    const x0 = 540 - (lw + rw) / 2;
    txt(s, x0, 334, 76, hue(1), { glow: 12, track: 4, align: 'left' });
    if (t >= 21.65) txt(rolling('30', t, 21.65, .3), x0 + lw + 28, 334, 92, ACC, { glow: 22, track: 4, align: 'left' });
    // live stage readout
    const st = STAGE.slice().reverse().find(s => t >= s.t0);
    if (st && t < 20.6) {
      const n = LOCKS.filter(L => L.s === st.s && t >= L.t).length;
      plate(540, 1310, 520, 120); txt(`${st.s}×${st.s}:  ${n}`, 540, 1312, 72, n === st.n ? ACC : hue(1), { glow: 14, track: 4 });
    }
  }
  // the answer, locked
  if (t >= 21.65) {
    const k = back(seg(t, 21.65, 21.95));
    ctx.save(); ctx.translate(540, 820); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(3,7,11,.78)'; ctx.fillRect(-220, -170, 440, 340);
    glowOn(ACC, 30); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.strokeRect(-220, -170, 440, 340); glowOff();
    txt('30', 0, 10, 230, ACC, { glow: 34, track: 0, w: 800 });
    ctx.restore();
  }
  if (t >= 22.7) { const k = back(seg(t, 22.7, 23.0)); ctx.save(); ctx.translate(540, 1310); ctx.scale(k, k); plate(0, 0, 840, 130); txt(t < 24.35 ? 'А СКОЛЬКО У ТЕБЯ?' : 'ПИШИ В КОММЕНТАРИЯХ ↓', 0, 2, 50, hue(1), { glow: 12, track: 4 }); ctx.restore(); }
  // HUD furniture
  ctx.strokeStyle = hue(.6); ctx.lineWidth = 3;
  for (const [x, y, sx, sy] of [[60, 230, 1, 1], [1020, 230, -1, 1], [60, 1560, 1, -1], [1020, 1560, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x + sx * 60, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * 60); ctx.stroke(); }
  txt('SCAN // КВАДРАТЫ', 90, 210, 22, hue(.7), { align: 'left', w: 600, track: 4 });
  txt(t < 12.9 ? 'ОБЪЕКТ 4×4' : 'АНАЛИЗ…', 990, 210, 22, hue(.7), { align: 'right', w: 600, track: 4 });
  for (let i = 0; i < 18; i++) { ctx.fillStyle = hue(.35); ctx.fillRect(60 + i * 28, 1590, 2, i % 5 ? 10 : 20); }
  // captions
  captions(t);
  // vignette + scanline
  ctx.save(); const v = ctx.createRadialGradient(540, 860, 400, 540, 900, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.7)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.018)'; for (let y = (t * 40) % 6; y < H; y += 6) ctx.fillRect(0, y, W, 1); ctx.restore();
}
const CAPS = [
  [0.3, 'Сколько здесь квадратов?|Не торопись — это ловушка.'], [4.2, 'Даю пять секунд.'], [10.8, 'Если ответил шестнадцать —|ты посчитал только маленькие.'],
  [15.0, 'Квадратов два на два|здесь девять.'], [17.43, 'Три на три — четыре.|И один большой.'], [20.7, 'Итого — тридцать.'], [22.75, 'А сколько насчитал ты?|Пиши в комментариях.'],
];
function captions(t) {
  let k = -1; for (let i = 0; i < CAPS.length; i++) if (t >= CAPS[i][0]) k = i;
  if (k < 0 || t >= 26.2 || (t > 5.4 && t < 10.8)) return;
  const lines = CAPS[k][1].split('|'), a = eo(seg(t, CAPS[k][0], CAPS[k][0] + .15));
  ctx.save(); ctx.globalAlpha = a; ctx.font = '600 44px Montserrat'; ctx.textAlign = 'center';
  const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 70, h = 30 + lines.length * 56, y0 = 1500 - h / 2;
  ctx.fillStyle = 'rgba(4,10,16,.85)'; ctx.fillRect(540 - w / 2, y0, w, h); ctx.strokeStyle = hue(.3); ctx.lineWidth = 1.5; ctx.strokeRect(540 - w / 2, y0, w, h);
  ctx.fillStyle = '#E8FBFF'; lines.forEach((l, i) => ctx.fillText(l, 540, y0 + 54 + i * 56));
  ctx.restore();
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
[[0.3, '51'], [4.2, '52'], [10.8, '53'], [15.0, '54'], [20.7, '55']].forEach(([at, id]) => ev(0, 'voice', { id, at }));
ev(.15, 'scan'); ev(.3, 'beep'); ev(2.05, 'beep');
for (let i = 0; i < 5; i++) ev(5.5 + i, 'clock'); ev(10.5, 'beep');
LOCKS.forEach(L => ev(L.t, 'lock'));
[14.6, 16.95, 18.7, 20.3].forEach(x => ev(x, 'beep'));
ev(21.65, 'stamp'); ev(21.7, 'ding'); ev(22.7, 'beep'); ev(24.35, 'beep');
window.DUR = DUR; window.EV = EV; window.render = render;
window.TEXTS = t => { let k = -1; for (let i = 0; i < CAPS.length; i++) if (t >= CAPS[i][0]) k = i; return k < 0 || t >= 26.2 ? [] : [{ id: 'c' + k, text: CAPS[k][1].replace('|', ' '), x0: 60, y0: 1420, x1: 1020, y1: 1580 }]; };
Promise.all([document.fonts.load('700 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
