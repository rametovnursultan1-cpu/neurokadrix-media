// Bright sticker-pop kit for vertical reels (1080x1920)
export const W = 1080, H = 1920, TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
export const eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const back = (t, s = 2.0) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
export const elastic = t => { t = clamp(t); return t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * TAU / 3) + 1; };
export const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
export let ctx; export const INK = '#16122B';
export function init(c) { ctx = c; }
export function txt(s, x, y, px, col, o = {}) {
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); if (o.k !== undefined) ctx.scale(o.k, o.k);
  ctx.font = `${o.w ?? 900} ${px}px ${o.f ?? 'Montserrat'}`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = (o.track ?? 0) + 'px';
  if (o.shadow) { ctx.fillStyle = o.sc ?? INK; ctx.fillText(s, o.shadow, o.shadow); }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke; ctx.strokeStyle = o.sc ?? INK; ctx.strokeText(s, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore();
}
export function fit(s, maxW, px, f = 'Montserrat', w = 900) { ctx.font = `${w} ${px}px ${f}`; const m = ctx.measureText(s).width; return m > maxW ? px * maxW / m : px; }
export function sticker(x, y, w, h, fill, o = {}) {
  const r = o.r ?? Math.min(h / 2.4, 46), k = o.k ?? 1;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(k, k);
  if (o.shadow !== false) { ctx.fillStyle = o.sc ?? INK; ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 13, w, h, r); ctx.fill(); }
  ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, r); ctx.fill();
  ctx.lineWidth = o.lw ?? 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// scale for a pop-in at t0 (0 before), with optional pop-out at t1
export function pop(t, t0, t1 = 1e9, d = .32) { if (t < t0 || t > t1 + .25) return 0; return back(seg(t, t0, t0 + d)) * (1 - eo(seg(t, t1, t1 + .22))); }
export function burst(x, y, r, col, t, t0, n = 14) {
  const u = seg(t, t0, t0 + .55); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 12 * (1 - u) + 2;
  for (let i = 0; i < n; i++) { const a = i / n * TAU + .2, r0 = r * (.6 + .9 * eo(u)), r1 = r0 + 60 * (1 - u); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); }
  ctx.restore();
}
export function confetti(t, t0, cols, n = 60, seed = 1) {
  const u = t - t0; if (u < 0 || u > 3.2) return;
  for (let i = 0; i < n; i++) {
    const a = hash(i + seed) * TAU, v = 600 + 900 * hash(i * 3 + seed), x = 540 + Math.cos(a) * v * u * .6, y = 900 + Math.sin(a) * v * u * .5 + 900 * u * u;
    ctx.save(); ctx.translate(x, y); ctx.rotate(u * 8 + i); ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = clamp(1.6 - u * .6); ctx.fillRect(-12, -6, 24, 12); ctx.restore();
  }
}
// diagonal stripes sweep across the frame at scene changes; returns nothing, draws on top
export function wipe(t, t0, cols, d = .6) {
  const u = (t - t0) / d; if (u < 0 || u > 1) return;
  ctx.save(); ctx.translate(540, 960); ctx.rotate(-.35);
  cols.forEach((c, i) => {
    const s = clamp(u * 1.6 - i * .12), e = clamp(u * 1.6 - .55 - i * .12);
    const x0 = lerp(-1500, 1500, eio(e)), x1 = lerp(-1500, 1500, eio(s));
    ctx.fillStyle = c; ctx.fillRect(x0, -1500 + i * 0, x1 - x0, 3000);
  });
  ctx.restore();
}
export function shakeOf(t, hits, amp = 16) { let s = 0; for (const h of hits) { const a = t - h; if (a > 0 && a < .35) s = Math.max(s, 1 - a / .35); } return [Math.sin(t * 93) * amp * s, Math.cos(t * 71) * amp * s]; }
export function captions(t, CAPS, o = {}) {
  let k = -1; for (let i = 0; i < CAPS.length; i++) if (t >= CAPS[i][0]) k = i;
  if (k < 0 || t >= (CAPS[k][2] ?? 1e9)) return;
  const lines = CAPS[k][1].split('|'), a = eo(seg(t, CAPS[k][0], CAPS[k][0] + .12));
  ctx.save(); ctx.globalAlpha = a; ctx.font = `800 ${o.px ?? 46}px Montserrat`; ctx.textAlign = 'center';
  const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 72, h = 36 + lines.length * 60, y0 = (o.y ?? 1660) - h / 2;
  ctx.fillStyle = o.bg ?? INK; ctx.beginPath(); ctx.roundRect(540 - w / 2, y0, w, h, 28); ctx.fill();
  ctx.fillStyle = o.fg ?? '#fff'; lines.forEach((l, i) => ctx.fillText(l, 540, y0 + 60 + i * 60));
  ctx.restore();
}
export function bgDots(c1, c2, t, step = 54) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.fillStyle = 'rgba(255,255,255,.13)'; const off = (t * 18) % step;
  for (let y = -step; y < H + step; y += step) for (let x = -step; x < W + step; x += step) { ctx.beginPath(); ctx.arc(x + off + ((y / step) % 2) * step / 2, y + off, 5, 0, TAU); ctx.fill(); }
}
export function rays(x, y, t, col, n = 18) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * .12); ctx.fillStyle = col;
  for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1600, i * TAU / n, (i + .5) * TAU / n); ctx.fill(); }
  ctx.restore();
}
export function check(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-26, 2); ctx.lineTo(-8, 22); ctx.lineTo(28, -20); ctx.stroke(); ctx.restore(); }
export function cross(x, y, s, col, lw = 14) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-24, -24); ctx.lineTo(24, 24); ctx.moveTo(24, -24); ctx.lineTo(-24, 24); ctx.stroke(); ctx.restore(); }
export function person(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -26, 16, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-20, -6, 40, 44, 16); ctx.fill(); ctx.stroke(); ctx.restore(); }
export function boot(render, fontsExtra = []) {
  Promise.all([document.fonts.load('900 60px Montserrat'), document.fonts.load('400 60px Russo'), ...fontsExtra]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
}
