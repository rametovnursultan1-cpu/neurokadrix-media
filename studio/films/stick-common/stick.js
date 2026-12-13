// Glowing stickman kit for wordless vertical reels (1080x1920) · poses, labels, rain-city / room / gym / stadium sets
export const W = 1080, H = 1920, TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
export const eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
export let ctx; export function init(c) { ctx = c; }
export const C = { white: '#F6F4EE', red: '#FF3B4E', orange: '#FFB03B', mint: '#5CF2B8', sky: '#7CC8FF', gold: '#FFD25C', ink: '#0B0D14' };
// ---------- poses (angles: 0 = limb pointing down, + = forward) ----------
const P0 = { lean: 0, head: 0, aF: .15, eF: .2, aB: -.15, eB: .2, hF: .05, kF: 0, hB: -.05, kB: 0, y: 0, rot: 0 };
export const POSE = {
  stand: t => ({ ...P0, aF: .12 + .03 * Math.sin(t * 2), aB: -.12 - .03 * Math.sin(t * 2) }),
  run: (ph, k = 1) => { const s = Math.sin(ph), c = Math.cos(ph); return { ...P0, lean: .28 * k, head: -.1, aF: -1.0 * s * k, eF: 1.6, aB: 1.0 * s * k, eB: 1.6, hF: .9 * s * k + .1, kF: 1.3 * Math.max(0, -c) * k + .15, hB: -.9 * s * k + .1, kB: 1.3 * Math.max(0, c) * k + .15, y: -.12 * Math.abs(c) * k }; },
  walk: ph => { const s = Math.sin(ph); return { ...P0, lean: .05, aF: -.4 * s, eF: .3, aB: .4 * s, eB: .3, hF: .45 * s, kF: .3 * Math.max(0, -Math.cos(ph)), hB: -.45 * s, kB: .3 * Math.max(0, Math.cos(ph)), y: -.03 * Math.abs(Math.cos(ph)) }; },
  sit: () => ({ ...P0, lean: -.05, aF: .5, eF: 1.0, aB: .4, eB: 1.1, hF: 1.57, kF: 1.57, hB: 1.5, kB: 1.5, y: .62 }),
  phone: t => ({ ...P0, lean: .25, head: .45, aF: .7, eF: 1.9, aB: .6, eB: 2.0, hF: 1.57, kF: 1.57, hB: 1.5, kB: 1.5, y: .62 }),
  sleep: t => ({ ...P0, rot: -1.57, aF: .2, eF: .3, aB: 0, eB: .2, hF: .1, kF: .2, hB: -.05, kB: .1, y: 0, breathe: .02 * Math.sin(t * 2) }),
  slump: t => ({ ...P0, lean: .9, head: .5, aF: .9, eF: .1, aB: .8, eB: .1, hF: .55, kF: .9, hB: .35, kB: .7, y: .25 + .02 * Math.sin(t * 4) }),
  cheer: t => ({ ...P0, lean: -.05, head: -.25, aF: 2.8 + .2 * Math.sin(t * 9), eF: .1, aB: -2.8 - .2 * Math.sin(t * 9 + 1), eB: -.1, hF: .12, hB: -.12, y: -.1 * Math.abs(Math.sin(t * 6)) }),
  squat: u => ({ ...P0, lean: .35 * u, aF: 2.0, eF: 2.3, aB: 1.9, eB: 2.4, hF: 1.2 * u + .05, kF: 2.0 * u, hB: 1.1 * u - .05, kB: 1.9 * u, y: .55 * u }), // barbell on shoulders
  bench: u => ({ ...P0, rot: -1.57, aF: 3.14 - .9 * u, eF: 1.6 * u, aB: 3.14 - .9 * u, eB: 1.6 * u, hF: 1.4, kF: 1.5, hB: 1.3, kB: 1.4, y: 0 }),
  push: ph => { const s = Math.sin(ph); return { ...P0, lean: .85, head: -.3, aF: 1.45, eF: .3, aB: 1.35, eB: .35, hF: .5 + .3 * s, kF: .6, hB: -.5 - .3 * s, kB: .25, y: .08 }; },
  climb: ph => { const s = Math.sin(ph); return { ...P0, lean: .15, head: -.4, aF: 2.6 + .5 * s, eF: .6, aB: 2.4 - .5 * s, eB: .7, hF: .9 + .5 * s, kF: 1.4, hB: .3 - .5 * s, kB: 1.0, y: 0 }; },
  sitDesk: t => ({ ...P0, lean: .35, head: .3, aF: 1.3, eF: .9 + .2 * Math.sin(t * 6), aB: 1.2, eB: 1.0, hF: 1.57, kF: 1.57, hB: 1.5, kB: 1.5, y: .62 }),
  sad: t => ({ ...P0, lean: .2, head: .6, aF: .05, eF: 0, aB: -.05, eB: 0, hF: .03, hB: -.03, y: 0 }),
  give: u => ({ ...P0, lean: .1, aF: 1.4 * u + .1, eF: .2, aB: -.15, eB: .2 }),
};
export function mix(a, b, u) { const o = {}; for (const k in a) o[k] = lerp(a[k], b[k] ?? a[k], u); return o; }
// ---------- figure ----------
// x,y = ground point under hips; s = torso length px; dir = 1 faces right, -1 left
export function figure(x, y, s, p, o = {}) {
  const col = o.col ?? C.white, glow = o.glow ?? col, T = s, HR = s * .3, UA = s * .55, FA = s * .5, TH = s * .62, SH = s * .62;
  ctx.save(); ctx.translate(x, y); if (o.k !== undefined) ctx.scale(o.k, o.k); ctx.scale(o.dir ?? 1, 1);
  ctx.globalAlpha = o.alpha ?? 1;
  const hipY = -(TH + SH) + (p.y ?? 0) * s;
  ctx.translate(0, hipY); ctx.rotate(p.rot || 0);
  const v = (a, L) => [Math.sin(a) * L, Math.cos(a) * L];
  const lean = p.lean || 0, N = [Math.sin(lean) * T, -Math.cos(lean) * T * (1 + (p.breathe || 0))];
  const seg2 = (P, a1, L1, a2, L2) => { const [dx, dy] = v(a1, L1), E = [P[0] + dx, P[1] + dy], [ex, ey] = v(a2, L2); return [P, E, [E[0] + ex, E[1] + ey]]; };
  const legF = seg2([0, 0], p.hF, TH, p.hF - p.kF, SH), legB = seg2([0, 0], p.hB, TH, p.hB - p.kB, SH);
  const S = [N[0] * .92, N[1] * .92];
  const armF = seg2(S, p.aF + lean * .3, UA, p.aF + lean * .3 + p.eF, FA), armB = seg2(S, p.aB + lean * .3, UA, p.aB + lean * .3 + p.eB, FA);
  const line = (pts, w, c) => { ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  const lw = s * (o.thin ?? .15);
  ctx.shadowColor = glow; ctx.shadowBlur = o.blur ?? s * .45;
  const back = o.backCol ?? (col === C.white ? '#C9C6BE' : col);
  line(legB, lw, back); line(armB, lw, back);
  line([[0, 0], N], lw * 1.05, col); line(legF, lw, col); line(armF, lw, col);
  // head
  const hc = [N[0] + Math.sin(lean + (p.head || 0) * .5) * HR * 1.15, N[1] - Math.cos(lean + (p.head || 0) * .5) * HR * 1.15];
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(hc[0], hc[1], HR, 0, TAU); ctx.fill();
  ctx.shadowBlur = 0;
  if (o.eye !== false) { ctx.fillStyle = 'rgba(11,13,20,.55)'; ctx.beginPath(); ctx.arc(hc[0] + HR * .45, hc[1] - HR * .05 + (p.head || 0) * HR * .3, HR * .1, 0, TAU); ctx.fill(); }
  if (o.sweat) { ctx.fillStyle = C.sky; const u = (o.time ?? 0) % 1; ctx.beginPath(); ctx.arc(hc[0] - HR * .9, hc[1] + u * HR * 2, HR * .14, 0, TAU); ctx.fill(); }
  ctx.restore();
  // return world positions (head top, hands) for props / labels
  const d = o.dir ?? 1, kk = o.k ?? 1, tf = ([a, b]) => { const r = p.rot || 0, ca = Math.cos(r), sa = Math.sin(r); return [x + d * kk * (a * ca - b * sa), y + kk * (hipY + a * sa + b * ca)]; };
  return { head: tf([hc[0], hc[1] - HR]), handF: tf(armF[2]), handB: tf(armB[2]), hip: tf([0, 0]), neck: tf(N) };
}
// label above a figure: small dark tag with coloured dot, optional value line
export function tag(x, y, text, col, k = 1, val = null) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = '800 30px Montserrat'; if ('letterSpacing' in ctx) ctx.letterSpacing = '2px';
  const w = ctx.measureText(text).width + 64; ctx.fillStyle = 'rgba(8,9,14,.88)'; ctx.beginPath(); ctx.roundRect(-w / 2, -26, w, 52, 8); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-w / 2 + 24, 0, 7, 0, TAU); ctx.fill(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = col === C.white ? '#fff' : col; ctx.fillText(text, -w / 2 + 40, 2);
  if (val) { ctx.font = '900 46px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.fillText(val, 0, 62); }
  ctx.restore();
}
export function caption(text, y, k = 1, col = '#fff', px = 64) { // clean centered english line
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(540, y); ctx.scale(lerp(.9, 1, clamp(k)), lerp(.9, 1, clamp(k))); ctx.font = `900 ${px}px Montserrat`; if ('letterSpacing' in ctx) ctx.letterSpacing = '3px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let s = px; while (ctx.measureText(text).width > 960 && s > 20) { s -= 2; ctx.font = `900 ${s}px Montserrat`; }
  ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 18; ctx.fillStyle = col; ctx.fillText(text, 0, 0); ctx.restore();
}
export function chip(x, y, text, k = 1, col = C.white, px = 34) { // e.g. "DAY 47", "05:00"
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = `800 ${px}px Montserrat`; if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
  const w = ctx.measureText(text).width + 48; ctx.fillStyle = 'rgba(8,9,14,.85)'; ctx.beginPath(); ctx.roundRect(-w / 2, -px * .9, w, px * 1.8, 10); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2); ctx.restore();
}
export const fade = (t, a, b, d = .35) => clamp(Math.min(seg(t, a, a + d), 1 - seg(t, b - d, b)));
// ---------- sets ----------
export function nightSky(t, c1 = '#0A0F1E', c2 = '#141B2E') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120); }
export function city(t, y0 = 1250, cam = 0, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha;
  for (let layer = 0; layer < 2; layer++) { const par = layer ? .5 : .25; ctx.fillStyle = layer ? '#1A2033' : '#121828';
    for (let i = -2; i < 16; i++) { const bw = 90 + 80 * hash(i * 3 + layer), bh = 260 + 520 * hash(i * 7 + layer * 5), bx = ((i * 120 - cam * par) % 1900 + 1900) % 1900 - 300; ctx.fillRect(bx, y0 - bh - layer * 40, bw, bh + 600);
      if (layer) for (let r = 0; r < bh / 50; r++) for (let c = 0; c < bw / 34; c++) if (hash(i * 31 + r * 7 + c) > .78) { ctx.fillStyle = `rgba(255,214,140,${.25 + .35 * hash(r + c + i)})`; ctx.fillRect(bx + 10 + c * 34, y0 - bh - 40 + 20 + r * 50, 14, 20); ctx.fillStyle = '#1A2033'; } } }
  ctx.restore();
}
export function rain(t, n = 140, alpha = .35, wind = -.18) { ctx.save(); ctx.strokeStyle = `rgba(180,200,255,${alpha})`; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < n; i++) { const sp = 1600 + 900 * hash(i * 3), x = (hash(i) * (W + 300) + t * sp * wind) % (W + 300), y = (hash(i * 7) * H + t * sp) % H; const xx = (x + W + 300) % (W + 300) - 150; ctx.moveTo(xx, y); ctx.lineTo(xx + wind * 60, y + 60); } ctx.stroke(); ctx.restore(); }
export function road(t, y0, cam = 0) { const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, '#2A2E3A'); g.addColorStop(1, '#14161E'); ctx.fillStyle = g; ctx.fillRect(-60, y0, W + 120, H - y0 + 60);
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(-60, y0, W + 120, 6);
  ctx.fillStyle = 'rgba(255,214,140,.5)'; for (let i = -1; i < 8; i++) { const x = ((i * 220 - cam) % 1540 + 1540) % 1540 - 230; ctx.fillRect(x, y0 + 140, 120, 10); }
  // puddle reflections
  ctx.fillStyle = 'rgba(160,190,255,.06)'; for (let i = 0; i < 6; i++) { const x = ((i * 260 - cam * .9) % 1560 + 1560) % 1560 - 240; ctx.beginPath(); ctx.ellipse(x, y0 + 260 + (i % 2) * 120, 110, 16, 0, 0, TAU); ctx.fill(); } }
export function lamp(x, y, t, h = 520, on = 1) { ctx.save(); ctx.strokeStyle = '#2B3142'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.lineTo(x + 70, y - h); ctx.stroke();
  if (on) { const g = ctx.createRadialGradient(x + 70, y - h + 20, 10, x + 70, y - h + 300, 420); g.addColorStop(0, `rgba(255,200,120,${.35 * on})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + 40, y - h + 10); ctx.lineTo(x - 250, y); ctx.lineTo(x + 390, y); ctx.lineTo(x + 100, y - h + 10); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.ellipse(x + 70, y - h + 14, 26, 10, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
export function room(t, o = {}) { // dark bedroom / study
  ctx.fillStyle = '#16141C'; ctx.fillRect(-60, -60, W + 120, H + 120); ctx.fillStyle = '#1E1B26'; ctx.fillRect(-60, 1350, W + 120, 700);
  // window with moon/city
  const wx = o.wx ?? 640, wy = o.wy ?? 520; ctx.fillStyle = o.dawn ? '#3A4E7A' : '#0E1630'; ctx.fillRect(wx, wy, 330, 420); ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, 330, 420); ctx.clip(); ctx.translate(wx, wy); ctx.scale(.35, .35); city(t, 1200, 0, .9); ctx.restore();
  ctx.fillStyle = o.dawn ? '#FFD9A0' : '#F2F0E0'; ctx.beginPath(); ctx.arc(wx + 250, wy + 90, 34, 0, TAU); ctx.fill(); ctx.strokeStyle = '#2C2836'; ctx.lineWidth = 16; ctx.strokeRect(wx, wy, 330, 420); ctx.beginPath(); ctx.moveTo(wx + 165, wy); ctx.lineTo(wx + 165, wy + 420); ctx.moveTo(wx, wy + 210); ctx.lineTo(wx + 330, wy + 210); ctx.stroke();
  // shelf with books
  ctx.fillStyle = '#2C2836'; ctx.fillRect(80, 520, 380, 16); ctx.fillRect(80, 720, 380, 16); for (let i = 0; i < 10; i++) { ctx.fillStyle = ['#5A3A3A', '#3A4A5A', '#4A5A3A', '#5A4A2A'][i % 4]; ctx.fillRect(96 + i * 34, 420 + (i % 3) * 14, 28, 100 - (i % 3) * 14); ctx.fillRect(96 + i * 34, 620 + (i % 2) * 10, 28, 100 - (i % 2) * 10); }
}
export function deskLamp(x, y, on = 1) { ctx.save(); ctx.fillStyle = '#3A3644'; ctx.fillRect(x - 6, y - 170, 12, 170); ctx.beginPath(); ctx.moveTo(x - 70, y - 160); ctx.lineTo(x + 70, y - 160); ctx.lineTo(x + 40, y - 210); ctx.lineTo(x - 40, y - 210); ctx.closePath(); ctx.fill();
  if (on) { const g = ctx.createRadialGradient(x, y - 150, 10, x, y + 60, 420); g.addColorStop(0, `rgba(255,205,120,${.55 * on})`); g.addColorStop(1, 'rgba(255,205,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 70, y - 158); ctx.lineTo(x - 380, y + 300); ctx.lineTo(x + 380, y + 300); ctx.lineTo(x + 70, y - 158); ctx.closePath(); ctx.fill(); } ctx.restore(); }
export function spotlight(x, y0, y1, w, a = .25, col = '255,240,210') { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 60, y0); ctx.lineTo(x + 60, y0); ctx.lineTo(x + w, y1); ctx.lineTo(x - w, y1); ctx.closePath(); ctx.fill(); ctx.fillStyle = `rgba(${col},${a * .5})`; ctx.beginPath(); ctx.ellipse(x, y1, w, w * .12, 0, 0, TAU); ctx.fill(); }
export function stadium(t, o = {}) { // dusk stadium with track lanes (perspective)
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#1B1430'); g.addColorStop(1, '#5A2E3A'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, 1000);
  // stands with crowd dots
  ctx.fillStyle = '#2A2233'; ctx.beginPath(); ctx.moveTo(-60, 560); ctx.lineTo(W + 60, 480); ctx.lineTo(W + 60, 900); ctx.lineTo(-60, 900); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 900; i++) { const x = hash(i) * (W + 120) - 60, yTop = 560 - (x + 60) / (W + 120) * 80, y = yTop + hash(i * 3) * (900 - yTop - 10); ctx.fillStyle = `rgba(${200 + 55 * hash(i * 5) | 0},${170 + 60 * hash(i * 7) | 0},${170 + 60 * hash(i * 9) | 0},${.25 + .3 * hash(i * 11)})`; ctx.fillRect(x, y + (o.cheer ? -6 * Math.abs(Math.sin(t * 8 + i)) : 0), 5, 6); }
  // floodlights
  for (const [x, y] of [[180, 300], [880, 260]]) { ctx.fillStyle = '#FFFBEA'; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) ctx.fillRect(x + c * 16 - 30, y + r * 16 - 20, 12, 12); const gg = ctx.createRadialGradient(x, y, 5, x, y, 260); gg.addColorStop(0, 'rgba(255,250,220,.35)'); gg.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, 260, 0, TAU); ctx.fill(); }
  // grass + track
  ctx.fillStyle = '#1F5A36'; ctx.fillRect(-60, 900, W + 120, 1100);
  ctx.fillStyle = '#8A3A2E'; ctx.beginPath(); ctx.moveTo(-60, 960); ctx.lineTo(W + 60, 960); ctx.lineTo(W + 60, 1980); ctx.lineTo(-60, 1980); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 5; for (let i = 0; i < 7; i++) { const y = 960 + i * i * 22 + i * 60; ctx.beginPath(); ctx.moveTo(-60, y); ctx.lineTo(W + 60, y); ctx.stroke(); }
}
export function finishLine(x, y0, y1) { for (let i = 0; (y0 + i * 24) < y1; i++) for (let j = 0; j < 2; j++) { ctx.fillStyle = (i + j) % 2 ? '#111' : '#fff'; ctx.fillRect(x + j * 24, y0 + i * 24, 24, 24); } }
export function gym(t) { ctx.fillStyle = '#121216'; ctx.fillRect(-60, -60, W + 120, H + 120); ctx.fillStyle = '#1C1C22'; ctx.fillRect(-60, 1420, W + 120, 600);
  ctx.fillStyle = '#23232B'; ctx.fillRect(60, 380, 960, 420); ctx.strokeStyle = '#2E2E38'; ctx.lineWidth = 8; ctx.strokeRect(60, 380, 960, 420); // mirror
  for (let i = 0; i < 5; i++) { ctx.fillStyle = '#2A2A33'; ctx.beginPath(); ctx.arc(140 + i * 200, 1320, 60 - i * 6, 0, TAU); ctx.fill(); } // plates rack
}
export function barbell(x, y, w, plates = 2, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = '#C9CCD6'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.stroke();
  for (const sd of [-1, 1]) for (let i = 0; i < plates; i++) { ctx.fillStyle = i % 2 ? '#3A3A44' : '#24242C'; ctx.strokeStyle = '#555'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(sd * (w / 2 - 30 - i * 26) - 11, -62 + i * 4, 22, 124 - i * 8, 6); ctx.fill(); ctx.stroke(); } ctx.restore(); }
export function vignette(a = .55) { const g = ctx.createRadialGradient(540, 960, 400, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
export function grain(t, a = .05) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 260; i++) { ctx.fillStyle = hash(i + Math.floor(t * 24) * 13) > .5 ? '#fff' : '#000'; ctx.fillRect(hash(i * 3 + Math.floor(t * 24)) * W, hash(i * 7 + Math.floor(t * 24)) * H, 3, 3); } ctx.restore(); }
export function boot(render) { Promise.all([document.fonts.load('900 60px Montserrat'), document.fonts.load('800 30px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; }); }
// ---------- props added 2026-12-08: car, snow, balloon, umbrella, mountain, pullup bar ----------
export function car(x, y, s = 1, o = {}) { // side view, x = centre, y = ground; o.col outline glow, o.body fill, o.hazard (t), o.dull 0..1
  const col = o.col ?? C.gold, dull = o.dull ?? 0; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir ?? 1), s);
  ctx.beginPath(); ctx.moveTo(-210, -40); ctx.lineTo(-200, -95); ctx.lineTo(-120, -105); ctx.lineTo(-70, -165); ctx.lineTo(70, -165); ctx.lineTo(130, -105); ctx.lineTo(200, -95); ctx.lineTo(215, -40); ctx.closePath();
  ctx.fillStyle = o.body ?? '#1B2030'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.globalAlpha = 1 - .6 * dull; ctx.shadowColor = col; ctx.shadowBlur = 26 * (1 - dull); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  ctx.fillStyle = `rgba(150,190,255,${.35 - .2 * dull})`; ctx.beginPath(); ctx.moveTo(-100, -105); ctx.lineTo(-62, -150); ctx.lineTo(-5, -150); ctx.lineTo(-5, -105); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(10, -105); ctx.lineTo(10, -150); ctx.lineTo(62, -150); ctx.lineTo(108, -105); ctx.closePath(); ctx.fill();
  if (dull > 0) { ctx.strokeStyle = `rgba(0,0,0,${.6 * dull})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-150, -80); ctx.lineTo(-110, -60); ctx.lineTo(-80, -75); ctx.moveTo(60, -60); ctx.lineTo(100, -50); ctx.stroke(); }
  for (const wx of [-125, 125]) { ctx.fillStyle = '#0A0B10'; ctx.beginPath(); ctx.arc(wx, -38, 40, 0, TAU); ctx.fill(); ctx.strokeStyle = '#555B6E'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(wx, -38, 22, 0, TAU); ctx.stroke(); }
  const blink = o.hazard !== undefined ? (Math.sin(o.hazard * 9) > 0 ? 1 : 0) : 0;
  ctx.fillStyle = blink ? '#FFB03B' : '#FFF3D0'; ctx.shadowColor = blink ? '#FFB03B' : '#FFF3D0'; ctx.shadowBlur = blink ? 40 : 18; ctx.beginPath(); ctx.ellipse(200, -78, 12, 9, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = blink ? '#FFB03B' : '#FF3B4E'; ctx.shadowColor = ctx.fillStyle; ctx.beginPath(); ctx.ellipse(-203, -78, 9, 9, 0, 0, TAU); ctx.fill(); ctx.restore(); }
export function snow(t, n = 120, alpha = .8, wind = .08) { ctx.save(); ctx.fillStyle = `rgba(240,246,255,${alpha})`; for (let i = 0; i < n; i++) { const sp = 90 + 140 * hash(i * 5), r = 2 + 5 * hash(i * 9), x = (hash(i) * (W + 200) + t * sp * wind * 6 + Math.sin(t * 1.3 + i) * 20) % (W + 200) - 100, y = (hash(i * 7) * H + t * sp) % H; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } ctx.restore(); }
export function balloon(x, y, col, t, s = 1) { const bob = Math.sin(t * 2 + x) * 10; ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 60); ctx.quadraticCurveTo(14, 120, 0, 200); ctx.stroke(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.beginPath(); ctx.ellipse(0, 0, 46, 58, 0, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-16, -22, 10, 16, -.4, 0, TAU); ctx.fill(); ctx.restore(); }
export function umbrella(x, y, r, col = C.sky) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#C9CCD6'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, r * 1.1); ctx.arc(-14, r * 1.1, 14, 0, Math.PI); ctx.stroke();
  ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(-r, 0); for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(-r + (i + .5) * r / 2, -18, -r + (i + 1) * r / 2, 0); ctx.arc(0, 0, r, 0, Math.PI, true); ctx.closePath(); ctx.fill(); ctx.restore(); }
export function pullBar(x, y, w = 360, h = 520) { ctx.save(); ctx.strokeStyle = '#8A93A8'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - w / 2, y + h); ctx.lineTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke(); ctx.fillStyle = 'rgba(240,246,255,.9)'; ctx.fillRect(x - w / 2 - 12, y - 14, w + 24, 8); ctx.restore(); }
POSE.hang = u => ({ ...P0, lean: -.05, head: -.2, aF: 2.95 - .9 * u, eF: 1.9 * u, aB: 2.9 - .9 * u, eB: 1.9 * u, hF: .35, kF: 1.1, hB: .25, kB: 1.0, y: 0 });
POSE.box = t => ({ ...P0, lean: .05, aF: 1.25, eF: 1.1, aB: 1.15, eB: 1.2 });
POSE.selfie = t => ({ ...P0, lean: -.08, head: -.2, aF: 2.3, eF: .4, aB: -.2, eB: .3 });
// ---------- props added 2026-12-09: sofa, bed, tv, hudBar, xmasTree, jar, book, bookStack, phoneGlow ----------
export function sofa(x, y, col = '#3A2F3F') { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - 200, y - 110, 400, 110, 20); ctx.fill(); ctx.fillStyle = '#4A3C50'; ctx.beginPath(); ctx.roundRect(x - 230, y - 170, 60, 170, 18); ctx.roundRect(x + 170, y - 170, 60, 170, 18); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - 200, y - 250, 400, 150, 20); ctx.fill(); ctx.fillStyle = '#2A2230'; ctx.fillRect(x - 190, y, 20, 24); ctx.fillRect(x + 170, y, 20, 24); ctx.restore(); }
export function bed(x, y, w = 520) { ctx.save(); ctx.fillStyle = '#2A2634'; ctx.fillRect(x - w / 2, y, w, 70); ctx.fillRect(x - w / 2, y - 170, 34, 300); ctx.fillStyle = '#3A3550'; ctx.fillRect(x - w / 2 + 30, y - 30, w - 30, 40); ctx.fillStyle = '#CFCAE0'; ctx.beginPath(); ctx.roundRect(x - w / 2 + 40, y - 66, 120, 42, 16); ctx.fill(); ctx.restore(); }
export function tv(x, y, w, h, t, glow = '#4F8CFF', k = 1) { // x,y = centre of screen
  ctx.save(); const g = ctx.createRadialGradient(x, y, 20, x, y, w * 1.6); g.addColorStop(0, `rgba(80,140,255,${.28 * k})`); g.addColorStop(1, 'rgba(80,140,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - w * 1.8, y - w * 1.8, w * 3.6, w * 3.6);
  ctx.fillStyle = '#05060A'; ctx.fillRect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28); ctx.fillStyle = '#2B3142'; ctx.fillRect(x - 10, y + h / 2 + 14, 20, 60); ctx.fillRect(x - 90, y + h / 2 + 70, 180, 12);
  if (k > 0) { const sg = ctx.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2); sg.addColorStop(0, '#1B2C6A'); sg.addColorStop(1, '#3E1E6E'); ctx.globalAlpha = k; ctx.fillStyle = sg; ctx.fillRect(x - w / 2, y - h / 2, w, h);
    // abstract game: hills + tiny hero + flashes
    ctx.fillStyle = '#2E4FA8'; ctx.beginPath(); ctx.moveTo(x - w / 2, y + h / 2); for (let i = 0; i <= 20; i++) ctx.lineTo(x - w / 2 + i * w / 20, y + h * .15 + Math.sin(i * .9 + t * 2) * h * .08); ctx.lineTo(x + w / 2, y + h / 2); ctx.fill();
    for (let i = 0; i < 6; i++) { const u = (t * .7 + i / 6) % 1; ctx.fillStyle = `rgba(255,${180 + 70 * hash(i)},80,${1 - u})`; ctx.beginPath(); ctx.arc(x - w / 2 + w * hash(i * 3 + Math.floor(t * .7 + i / 6)), y - h * .2 + u * h * .3, 6 + 10 * u, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1; }
  ctx.restore(); }
export function hudBar(x, y, w, label, v, col, k = 1, max = 99) { // label + bar + value (game-like)
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(x, y); ctx.font = '800 26px Montserrat'; if ('letterSpacing' in ctx) ctx.letterSpacing = '2px'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillText(label, 0, 0);
  ctx.textAlign = 'right'; ctx.fillStyle = col; ctx.fillText(String(Math.round(v)), w, 0);
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(0, 22, w, 14); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.fillRect(0, 22, w * clamp(v / max), 14); ctx.restore(); }
export function xmasTree(x, y, h, t, k = 1) { // glowing tree, y = base
  ctx.save(); const g = ctx.createRadialGradient(x, y - h * .45, 20, x, y - h * .45, h * 1.1); g.addColorStop(0, `rgba(255,200,110,${.22 * k})`); g.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = g; ctx.fillRect(x - h * 1.2, y - h * 1.6, h * 2.4, h * 2.2);
  ctx.fillStyle = '#0F2A1E'; for (let i = 0; i < 4; i++) { const ty = y - h * (.25 + i * .22), bw = h * (.42 - i * .09); ctx.beginPath(); ctx.moveTo(x, ty - h * .3); ctx.lineTo(x + bw, ty); ctx.lineTo(x - bw, ty); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#3A2418'; ctx.fillRect(x - h * .04, y - h * .25, h * .08, h * .25);
  for (let i = 0; i < 70; i++) { const u = hash(i * 3), yy = y - h * .28 - u * h * .66, half = h * .42 * (1 - (u * .66) / .8) * .95, xx = x + (hash(i * 7) * 2 - 1) * Math.max(10, half); const on = .5 + .5 * Math.sin(t * 4 + i * 1.7); const col = ['#FFD25C', '#FF3B4E', '#7CC8FF', '#5CF2B8', '#FFFFFF'][i % 5]; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16 * on * k; ctx.globalAlpha = (.35 + .65 * on) * k; ctx.beginPath(); ctx.arc(xx, yy, 6, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = k; ctx.fillStyle = '#FFD25C'; ctx.shadowColor = '#FFD25C'; ctx.shadowBlur = 40; ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 14 : 34, a = i * Math.PI / 5 - Math.PI / 2; ctx.lineTo(x + Math.cos(a) * r, y - h * .96 + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
export function jar(x, y, fill, col = '#5CF2B8', label = '') { // y = bottom, fill 0..1
  ctx.save(); ctx.translate(x, y); const w = 200, h = 260; ctx.fillStyle = 'rgba(92,242,184,.07)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, 30); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, 30); ctx.clip(); const fh = h * clamp(fill); ctx.fillStyle = col; ctx.globalAlpha = .55; ctx.fillRect(-w / 2, -fh, w, fh); ctx.globalAlpha = 1; ctx.fillStyle = '#FFD25C'; for (let i = 0; i < Math.floor(fill * 22); i++) { ctx.beginPath(); ctx.ellipse(-70 + (i % 5) * 35 + (Math.floor(i / 5) % 2) * 15, -14 - Math.floor(i / 5) * (h / 5) * .95, 16, 7, 0, 0, TAU); ctx.fill(); } ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, 30); ctx.stroke(); ctx.fillStyle = '#3A4258'; ctx.shadowBlur = 0; ctx.fillRect(-w / 2 + 14, -h - 30, w - 28, 30);
  if (label) { ctx.font = '800 26px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(label, 0, -h / 2); } ctx.restore(); }
export function book(x, y, w, h, col, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(-w / 2 + 6, -h / 2 + 4, w - 10, 3); ctx.fillRect(-w / 2 + 6, h / 2 - 7, w - 10, 3); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-w / 2, -h / 2, 8, h); ctx.restore(); }
export const BOOKC = ['#FF6B5A', '#5CF2B8', '#7CC8FF', '#FFD25C', '#C08CFF', '#FF9F43', '#F6F4EE'];
export function bookStack(x, y, n, bw = 190, bh = 26) { for (let i = 0; i < n; i++) book(x + (hash(i * 5) - .5) * 26, y - bh / 2 - i * bh, bw - 30 * hash(i * 3), bh - 2, BOOKC[i % BOOKC.length], (hash(i * 9) - .5) * .05); }
export function phoneGlow(x, y, k = 1, col = '#9FD4FF') { if (k <= 0) return; ctx.save(); const g = ctx.createRadialGradient(x, y, 4, x, y, 240); g.addColorStop(0, `rgba(120,190,255,${.35 * k})`); g.addColorStop(1, 'rgba(120,190,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - 240, y - 240, 480, 480); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 24; ctx.fillRect(x - 12, y - 20, 24, 40); ctx.restore(); }
POSE.read = t => ({ ...P0, lean: .15, head: .35, aF: 1.5, eF: 1.0, aB: 1.4, eB: 1.1, hF: 1.57, kF: 1.57, hB: 1.5, kB: 1.5, y: .62 }); // seated, book in front at chest
POSE.lieScroll = t => ({ ...P0, rot: -1.45, head: -.5, aF: 2.6, eF: 1.3 + .08 * Math.sin(t * 5), aB: 1.6, eB: .8, hF: .1, kF: .25, hB: -.05, kB: .1, y: 0 }); // lying on back, phone above face
POSE.game = t => ({ ...P0, lean: .2, head: .15, aF: 1.1, eF: 1.5 + .1 * Math.sin(t * 14), aB: 1.0, eB: 1.6 + .1 * Math.sin(t * 13 + 1), hF: 1.57, kF: 1.57, hB: 1.5, kB: 1.5, y: .62 }); // seated with controller
POSE.standRead = t => ({ ...P0, head: .45, aF: 1.3, eF: 1.3, aB: 1.2, eB: 1.4 });
// ---------- props added 2026-12-10: cafe, office, cup, thermos, payBox, chartLine; poses drink, carry, sip ----------
export function cup(x, y, s = 1, col = '#FFB03B', k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#F2EFE6'; ctx.beginPath(); ctx.moveTo(-22, -34); ctx.lineTo(22, -34); ctx.lineTo(16, 30); ctx.lineTo(-16, 30); ctx.closePath(); ctx.fill(); ctx.fillStyle = col; ctx.fillRect(-20, -10, 40, 18); ctx.fillStyle = '#3A2A22'; ctx.beginPath(); ctx.roundRect(-26, -44, 52, 12, 4); ctx.fill(); ctx.restore(); }
export function thermos(x, y, s = 1, col = '#5CF2B8') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#2B3346'; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); ctx.roundRect(-18, -50, 36, 90, 10); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = col; ctx.fillRect(-20, -60, 40, 14); ctx.restore(); }
export function steam(x, y, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${.35 * k})`; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j < 12; j++) { const yy = y - j * 7, xx = x + (i - 1) * 12 + Math.sin(t * 4 + j * .6 + i) * 6; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.restore(); }
export function cafe(t, o = {}) { // night street cafe front with neon sign, counter inside
  ctx.fillStyle = '#0C0D14'; ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.fillStyle = '#141623'; ctx.fillRect(60, 520, 960, 1140); ctx.fillStyle = 'rgba(255,190,120,.09)'; ctx.fillRect(110, 760, 860, 880); // window glow
  ctx.strokeStyle = '#262A3C'; ctx.lineWidth = 12; ctx.strokeRect(110, 760, 860, 880);
  const fl = o.flicker === false ? 1 : (Math.sin(t * 23) > -.92 ? 1 : .4); ctx.save(); ctx.font = '900 92px Montserrat'; if ('letterSpacing' in ctx) ctx.letterSpacing = '10px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = `rgba(255,150,90,${fl})`; ctx.shadowColor = '#FF8A4A'; ctx.shadowBlur = 40 * fl; ctx.fillText('COFFEE', 540, 640); ctx.restore();
  ctx.fillStyle = '#2A2230'; ctx.fillRect(110, 1380, 860, 40); ctx.fillStyle = '#1E1924'; ctx.fillRect(110, 1420, 860, 220); // counter
  for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(255,214,140,.18)'; ctx.beginPath(); ctx.arc(250 + i * 190, 800, 22, 0, TAU); ctx.fill(); } // pendant lights
  const g = ctx.createLinearGradient(0, 1660, 0, H); g.addColorStop(0, '#20232F'); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, 1660, W + 120, 400);
}
export function office(t, o = {}) { // open-plan office at night, monitors glowing
  ctx.fillStyle = '#0D1018'; ctx.fillRect(-60, -60, W + 120, H + 120);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = '#121A2C'; ctx.fillRect(60 + i * 330, 480, 300, 520); ctx.save(); ctx.beginPath(); ctx.rect(60 + i * 330, 480, 300, 520); ctx.clip(); ctx.translate(60 + i * 330, 480); ctx.scale(.4, .4); city(t, 1300, i * 700, .8); ctx.restore(); ctx.strokeStyle = '#1E2436'; ctx.lineWidth = 10; ctx.strokeRect(60 + i * 330, 480, 300, 520); }
  ctx.fillStyle = '#171B26'; ctx.fillRect(-60, 1400, W + 120, 700);
  const g = ctx.createLinearGradient(0, 1660, 0, H); g.addColorStop(0, '#1C202C'); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, 1660, W + 120, 400);
}
export function desk(x, y, glow = '#7CC8FF') { ctx.save(); ctx.fillStyle = '#2B3142'; ctx.fillRect(x - 170, y - 300, 340, 20); ctx.fillRect(x - 160, y - 280, 16, 280); ctx.fillRect(x + 144, y - 280, 16, 280); ctx.fillStyle = '#05060A'; ctx.fillRect(x - 80, y - 440, 160, 110); ctx.fillStyle = glow; ctx.globalAlpha = .55; ctx.fillRect(x - 70, y - 430, 140, 90); ctx.globalAlpha = 1; ctx.fillStyle = '#2B3142'; ctx.fillRect(x - 8, y - 330, 16, 30); ctx.restore(); }
export function chartLine(x0, y0, w, h, f, n, col, prog = 1, lw = 9) { // f(i) in 0..1, i = 0..n
  const m = Math.round(n * clamp(prog)); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = 0; i <= m; i++) { const x = x0 + i / n * w, y = y0 - f(i) * h; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
export function qcard(text, y, k = 1, col = '#FFD25C', px = 46) { // question banner: dark plate + gold text (hook / final question)
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(540, y); ctx.scale(lerp(.92, 1, clamp(k)), lerp(.92, 1, clamp(k))); ctx.font = `900 ${px}px Montserrat`; if ('letterSpacing' in ctx) ctx.letterSpacing = '2px';
  let s = px; while (ctx.measureText(text).width > 900 && s > 22) { s -= 2; ctx.font = `900 ${s}px Montserrat`; }
  const w = ctx.measureText(text).width + 70; ctx.fillStyle = 'rgba(8,9,14,.9)'; ctx.beginPath(); ctx.roundRect(-w / 2, -s * 1.05, w, s * 2.1, 18); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.stroke(); ctx.shadowBlur = 0;
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3); ctx.restore(); }
POSE.drink = t => ({ ...P0, head: -.25, aF: 2.3, eF: 2.2, aB: -.15, eB: .2 }); // standing, cup at mouth (front hand)
POSE.holdCup = t => ({ ...P0, aF: .9, eF: 1.3, aB: -.12, eB: .2 }); // cup at chest
POSE.carry = t => ({ ...P0, lean: .12, head: .3, aF: 1.2, eF: .5, aB: 1.1, eB: .55 }); // carrying a box in front
// ---------- props added 2026-12-13: firework (moved from wrapped), bubble, calendarPage, guitar, candles, mat, stickyNote ----------
export function firework(x, y, t0, t, col) { const u = (t - t0); if (u < 0 || u > 1.6) return; ctx.save(); const r = eo(u / 1.2) * 170, a = 1 - clamp((u - .6) / 1); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 20; for (let i = 0; i < 26; i++) { const an = i / 26 * TAU; ctx.beginPath(); ctx.arc(x + Math.cos(an) * r, y + Math.sin(an) * r + u * u * 40, 5, 0, TAU); ctx.fill(); } ctx.restore(); }
export function bubble(x, y, text, k = 1, col = '#fff', px = 36, tail = -1) { // speech bubble, x,y = centre; tail -1 = tail to lower-left, 1 = lower-right
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(eo(k), eo(k)); ctx.font = `900 ${px}px Montserrat`; if ('letterSpacing' in ctx) ctx.letterSpacing = '2px';
  const w = ctx.measureText(text).width + 56, h = px * 1.9; ctx.fillStyle = '#F6F4EE'; ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(tail * w * .18, h / 2 - 4); ctx.lineTo(tail * w * .32, h / 2 + 30); ctx.lineTo(tail * w * .02, h / 2 - 4); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#0B0D14'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3); ctx.restore(); }
export function calendarPage(x, y, top, big, col = C.red, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#F2EFE6'; ctx.beginPath(); ctx.roundRect(-90, -100, 180, 200, 12); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-90, -100, 180, 54, [12, 12, 0, 0]); ctx.fill();
  ctx.font = '900 30px Montserrat'; let z = 30; while (ctx.measureText(top).width > 160 && z > 14) { z -= 2; ctx.font = `900 ${z}px Montserrat`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(top, 0, -72); ctx.font = '900 30px Montserrat'; ctx.fillStyle = '#0B0D14'; ctx.font = '900 76px Montserrat'; ctx.fillText(big, 0, 22); ctx.restore(); }
export function guitar(x, y, s = 1, rot = -.5, col = '#FF9F43') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.beginPath(); ctx.ellipse(0, 40, 52, 46, 0, 0, TAU); ctx.ellipse(0, -18, 40, 36, 0, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = '#1A1210'; ctx.beginPath(); ctx.arc(0, 10, 15, 0, TAU); ctx.fill();
  ctx.fillStyle = '#5A3A22'; ctx.fillRect(-7, -190, 14, 170); ctx.fillRect(-12, -220, 24, 34); ctx.restore(); }
export function candles(x0, y0, w, h, vals, prog = 1, lo = 0, hi = 1) { // vals: closes; draws candles up to prog
  const n = vals.length, m = Math.max(1, Math.round(n * clamp(prog))), cw = w / n; ctx.save();
  for (let i = 0; i < m; i++) { const o = i ? vals[i - 1] : vals[0], c = vals[i], up = c >= o, Y = v => y0 - (v - lo) / (hi - lo) * h, col = up ? '#5CF2B8' : '#FF3B4E';
    const hiV = Math.max(o, c) + (hi - lo) * .03 * hash(i), loV = Math.min(o, c) - (hi - lo) * .03 * hash(i * 3); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + i * cw + cw / 2, Y(hiV)); ctx.lineTo(x0 + i * cw + cw / 2, Y(loV)); ctx.stroke();
    ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.fillRect(x0 + i * cw + cw * .18, Math.min(Y(o), Y(c)), cw * .64, Math.max(4, Math.abs(Y(o) - Y(c)))); }
  ctx.restore(); }
export function mat(x, y, w = 360, col = '#5A3A8A') { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 6, w, 16, 8); ctx.fill(); ctx.restore(); }
export function stickyNote(x, y, text, rot = .06, col = '#FFE27A', px = 22) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.fillRect(-58, -48, 116, 96); ctx.font = `900 ${px}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2A2230'; ctx.fillText(text, 0, 2); ctx.restore(); }
POSE.strum = t => ({ ...P0, lean: .05, head: .3, aF: 1.1, eF: 1.0 + .25 * Math.sin(t * 16), aB: 1.9, eB: -1.2, hF: 1.57, kF: 1.57, hB: 1.5, kB: 1.5, y: .62 }); // seated, guitar across lap
POSE.pushUp = u => { u = clamp(u); const r = lerp(-1.06, -1.31, u); return { ...P0, rot: r, lean: 0, head: -.2, aF: r + lerp(0, -1.1, u), eF: lerp(0, 2.0, u), aB: r + lerp(0, -1.0, u), eB: lerp(0, 1.9, u), hF: 0, kF: 0, hB: 0, kB: 0, y: lerp(.64, .92, u) }; }; // plank: u 0 = arms straight, 1 = chest down; feet at x,y
