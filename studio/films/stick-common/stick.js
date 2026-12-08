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
