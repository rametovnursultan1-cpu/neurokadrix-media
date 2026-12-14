// hist.js — vertical (1080x1920) cartoon history reels with voice: round black-head characters, big RU titles (white + amber, black stroke), warm flat backgrounds.
export const W = 1080, H = 1920, TAU = Math.PI * 2, FPS = 24;
export let ctx; export function init(c) { ctx = c; }
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
export const eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const back = (t, s = 1.8) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
export const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
export const INK = '#120C14', CREAM = '#FFF3DC', AMBER = '#FFB12E', RED = '#D9483B', OUT = '#F6D9A6';
// timeline from voice durations
export function timeline(DURS, gap = .35, lead = .25) { const T = []; let t = lead; for (const d of DURS) { T.push(t); t += d + gap; } return { T, DUR: t + .6 }; }
export const pop = (t, t0, d = .35) => t < t0 ? 0 : back(seg(t, t0, t0 + d));
// ---------- backgrounds ----------
export function sky(t, c1, c2, c3) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(.55, c2); g.addColorStop(1, c3); ctx.fillStyle = g; ctx.fillRect(-80, -80, W + 160, H + 160); }
export function sun(x, y, r, col = '#FFE9B0', glow = 'rgba(255,200,120,.35)') { const g = ctx.createRadialGradient(x, y, r * .6, x, y, r * 2.6); g.addColorStop(0, glow); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
export function dust(t, n = 40, col = '255,230,190') { for (let i = 0; i < n; i++) { const x = (hash(i) * W + t * 12 * (hash(i * 3) - .5) * 4 + W) % W, y = (hash(i * 7) * H - t * (8 + 14 * hash(i * 5)) + H * 4) % H; ctx.fillStyle = `rgba(${col},${.15 + .35 * hash(i * 9)})`; ctx.beginPath(); ctx.arc(x, y, 2 + 3 * hash(i * 11), 0, TAU); ctx.fill(); } }
export function floor(y, c1, c2) { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-80, y, W + 160, H - y + 80); }
export function vignette(a = .45) { const g = ctx.createRadialGradient(540, 960, 500, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
export function outlined(fn, col = OUT, w = 6) { ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; fn(); ctx.restore(); }
// ---------- text ----------
function strokeText(s, x, y, px, col, o = {}) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillText(s, x + 6, y + 8); ctx.strokeStyle = INK; ctx.lineWidth = px * .2; ctx.strokeText(s, x, y); ctx.strokeStyle = 'rgba(255,240,215,.55)'; ctx.lineWidth = px * .04; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
export function fitPx(s, px, maxW = 980) { ctx.font = `900 ${px}px Montserrat`; const w = ctx.measureText(s).width; return w > maxW ? px * maxW / w : px; }
export function title(t, t0, a, b, y = 330, o = {}) { const k = pop(t, t0, .4); if (!k) return; ctx.save(); ctx.translate(540, y); ctx.scale(k, k); const pa = fitPx(a, o.pa ?? 108), pb = b ? fitPx(b, o.pb ?? 108) : 0; strokeText(a, 0, b ? -pb * .55 : 0, pa, o.ca ?? CREAM); if (b) strokeText(b, 0, pa * .55, pb, o.cb ?? AMBER); ctx.restore(); }
// subtitle: words, the word(s) in `hi` set amber
export function sub(t, t0, t1, text, hi = [0], y = 1560, px = 96) { if (t < t0 || t > t1 + .15) return; const k = pop(t, t0, .25) * (1 - seg(t, t1, t1 + .15)); const words = text.split(' '); const p = fitPx(text, px, 1000);
  ctx.save(); ctx.translate(540, y); ctx.scale(k, k); ctx.font = `900 ${p}px Montserrat`; const sp = p * .3; const ws = words.map(w => ctx.measureText(w).width); let x = -(ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1)) / 2;
  words.forEach((w, i) => { strokeText(w, x + ws[i] / 2, 0, p, hi.includes(i) ? AMBER : CREAM); x += ws[i] + sp; }); ctx.restore(); }
export function chip(x, y, s, k = 1, col = AMBER, px = 44) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = `900 ${px}px Montserrat`; const w = ctx.measureText(s).width + 50; ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-w / 2, -px * .8, w, px * 1.6, px * .5); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 2); ctx.restore(); }
// ---------- character ----------
// o: col (tunic), col2 (shorts/skirt), expr ('smile'|'o'|'flat'|'angry'|'worried'|'joy'), look (-1..1), arms: [aF, aB] angles (0 down, + forward), walk (phase), laurel, helmet, shield, beard, hat ('nemes'), dir, talk (0..1)
export function man(x, y, s, t, o = {}) {
  const d = o.dir ?? 1, ph = o.walk, bob = ph !== undefined ? Math.abs(Math.sin(ph)) * -s * .06 : Math.sin(t * 2 + x) * s * .012;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(d, 1);
  const hip = -s * 1.0, sh = -s * 1.9, hr = s * .46, hy = sh - hr * .95;
  // legs
  const lw = s * .17; ctx.lineCap = 'round'; ctx.strokeStyle = '#2A1820';
  for (const k of [-1, 1]) { const a = ph !== undefined ? Math.sin(ph + (k > 0 ? 0 : Math.PI)) * .5 : 0; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(k * s * .16, hip); ctx.lineTo(k * s * .16 + Math.sin(a) * s, 0 - Math.max(0, Math.cos(a)) * 0); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(k * s * .16 + Math.sin(a) * s + s * .1, -s * .02, s * .2, s * .1, 0, 0, TAU); ctx.fill(); }
  // back arm
  const arm = (ang, front) => { const ex = Math.sin(ang) * s * .55, ey = Math.cos(ang) * s * .55, hx = ex + Math.sin(ang + (o.bend ?? .3)) * s * .5, hy2 = ey + Math.cos(ang + (o.bend ?? .3)) * s * .5; ctx.strokeStyle = front ? (o.sleeve ?? INK) : '#1E1218'; ctx.lineWidth = s * .16; ctx.beginPath(); ctx.moveTo(s * .25 * (front ? 1 : -.6), sh + s * .15); ctx.lineTo(s * .25 * (front ? 1 : -.6) + ex, sh + s * .15 + ey); ctx.lineTo(s * .25 * (front ? 1 : -.6) + hx, sh + s * .15 + hy2); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(s * .25 * (front ? 1 : -.6) + hx, sh + s * .15 + hy2, s * .13, 0, TAU); ctx.fill(); return [x + d * (s * .25 * (front ? 1 : -.6) + hx), y + bob + sh + s * .15 + hy2]; };
  const [aF, aB] = o.arms ?? [ph !== undefined ? -Math.sin(ph) * .6 : .15 + .05 * Math.sin(t * 2), ph !== undefined ? Math.sin(ph) * .6 : -.15];
  const handB = arm(aB, false);
  // tunic
  ctx.fillStyle = o.col ?? '#3E7BC4'; ctx.strokeStyle = OUT; ctx.lineWidth = s * .05; ctx.beginPath(); ctx.moveTo(-s * .34, sh); ctx.lineTo(s * .34, sh); ctx.lineTo(s * .44, hip + s * .35); ctx.lineTo(-s * .44, hip + s * .35); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-s * .3, sh + s * .05, s * .14, hip - sh + s * .2);
  if (o.sash) { ctx.fillStyle = o.sash; ctx.beginPath(); ctx.moveTo(-s * .3, sh); ctx.lineTo(-s * .1, sh); ctx.lineTo(s * .44, hip + s * .1); ctx.lineTo(s * .3, hip + s * .3); ctx.closePath(); ctx.fill(); }
  if (o.belt) { ctx.fillStyle = o.belt; ctx.fillRect(-s * .4, hip - s * .05, s * .8, s * .1); }
  // neck + head
  ctx.strokeStyle = INK; ctx.lineWidth = s * .14; ctx.beginPath(); ctx.moveTo(0, sh); ctx.lineTo(0, hy + hr * .6); ctx.stroke();
  if (o.hat === 'nemes') { ctx.fillStyle = '#E8C25A'; ctx.beginPath(); ctx.moveTo(-hr * 1.15, hy + hr * 1.2); ctx.lineTo(-hr * 1.05, hy - hr * .5); ctx.quadraticCurveTo(0, hy - hr * 1.4, hr * 1.05, hy - hr * .5); ctx.lineTo(hr * 1.15, hy + hr * 1.2); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#3E6BB0'; ctx.lineWidth = s * .05; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * hr * .4, hy - hr * .8); ctx.lineTo(i * hr * .5, hy + hr * 1.1); ctx.stroke(); } }
  ctx.fillStyle = INK; ctx.strokeStyle = OUT; ctx.lineWidth = s * .035; ctx.beginPath(); ctx.arc(0, hy, hr, 0, TAU); ctx.fill(); ctx.stroke();
  if (o.beard) { ctx.fillStyle = '#3A2A26'; ctx.beginPath(); ctx.arc(hr * .1, hy + hr * .55, hr * .55, 0, Math.PI); ctx.fill(); }
  // face
  const lk = (o.look ?? .35) * hr * .18, blink = (t + x * .01) % 3.7 < .1, ex = o.expr ?? 'smile';
  for (const k of [-1, 1]) { const cx = hr * .12 + k * hr * .36, cy = hy - hr * .12; ctx.fillStyle = '#FFF6E6'; ctx.beginPath(); ctx.ellipse(cx, cy, hr * .25, blink ? hr * .04 : hr * (ex === 'o' || ex === 'worried' ? .3 : .26), 0, 0, TAU); ctx.fill(); if (!blink) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx + lk, cy + hr * .04, hr * .12, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx + lk + hr * .05, cy - hr * .03, hr * .04, 0, TAU); ctx.fill(); }
    if (ex === 'angry' || ex === 'worried') { ctx.strokeStyle = '#FFF6E6'; ctx.lineWidth = hr * .08; ctx.beginPath(); const s1 = ex === 'angry' ? 1 : -1; ctx.moveTo(cx - hr * .25, cy - hr * .34 - s1 * k * hr * .08); ctx.lineTo(cx + hr * .25, cy - hr * .34 + s1 * k * hr * .08); ctx.stroke(); } }
  const my = hy + hr * .42, mx = hr * .14, talk = o.talk ?? 0; ctx.fillStyle = '#FFF6E6'; ctx.strokeStyle = '#FFF6E6'; ctx.lineWidth = hr * .08; ctx.lineCap = 'round';
  if (talk > .1 || ex === 'o') { ctx.beginPath(); ctx.ellipse(mx, my, hr * .1, hr * (.06 + .12 * Math.max(talk, ex === 'o' ? .8 : 0)), 0, 0, TAU); ctx.fill(); }
  else if (ex === 'smile' || ex === 'joy') { ctx.beginPath(); ctx.arc(mx, my - hr * .1, hr * (ex === 'joy' ? .22 : .16), .2 * Math.PI, .8 * Math.PI); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(mx - hr * .12, my); ctx.lineTo(mx + hr * .12, my + (ex === 'worried' ? hr * .04 : 0)); ctx.stroke(); }
  if (o.laurel) { ctx.fillStyle = '#F2C14E'; for (let i = 0; i < 7; i++) { const a = Math.PI * (1.05 + i * .13); ctx.save(); ctx.translate(Math.cos(a) * hr * 1.02, hy + Math.sin(a) * hr * 1.02); ctx.rotate(a + .6); ctx.beginPath(); ctx.ellipse(0, 0, hr * .22, hr * .1, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
  if (o.helmet) { ctx.fillStyle = '#D9A441'; ctx.beginPath(); ctx.arc(0, hy, hr * 1.04, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); ctx.fill(); ctx.fillStyle = RED; ctx.beginPath(); ctx.ellipse(-hr * .1, hy - hr * 1.15, hr * .9, hr * .32, -.1, 0, TAU); ctx.fill(); }
  ctx.restore();
  const handF = (() => { ctx.save(); ctx.translate(x, y + bob); ctx.scale(d, 1); const r = arm(aF, true); ctx.restore(); return r; })();
  if (o.shield) { ctx.save(); ctx.translate(handF[0], handF[1]); ctx.fillStyle = '#E0A040'; ctx.strokeStyle = INK; ctx.lineWidth = s * .05; ctx.beginPath(); ctx.arc(0, -s * .1, s * .5, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8A2A1A'; ctx.beginPath(); ctx.moveTo(0, -s * .38); ctx.lineTo(s * .24, s * .1); ctx.lineTo(-s * .24, s * .1); ctx.closePath(); ctx.fill(); ctx.restore(); }
  return { handF, handB, head: [x, y + bob + hy] };
}
export function column(x, y, w, h, col = '#F1DDB4', shade = '#C9A97A') { ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h, w, h); ctx.fillStyle = shade; for (let i = 0; i < 3; i++) ctx.fillRect(x - w / 2 + w * (.2 + i * .25), y - h, w * .06, h); ctx.fillStyle = col; ctx.fillRect(x - w * .65, y - h - 24, w * 1.3, 26); ctx.fillRect(x - w * .65, y - 22, w * 1.3, 22); }
export function temple(x, y, s, col = '#F1DDB4', shade = '#C9A97A') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = shade; ctx.fillRect(-470, -40, 940, 40); for (let i = 0; i < 6; i++) column(-390 + i * 156, -40, 70, 520, col, shade); ctx.fillStyle = col; ctx.fillRect(-480, -610, 960, 50); ctx.beginPath(); ctx.moveTo(-500, -610); ctx.lineTo(0, -800); ctx.lineTo(500, -610); ctx.closePath(); ctx.fill(); ctx.fillStyle = shade; ctx.beginPath(); ctx.moveTo(-400, -630); ctx.lineTo(0, -770); ctx.lineTo(400, -630); ctx.closePath(); ctx.fill(); ctx.restore(); }
export function coin(x, y, r, k = 1, col = '#F2B33D', o = {}) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k * (o.flip ? Math.abs(Math.cos(o.flip)) : 1), k); ctx.fillStyle = '#B97A1E'; ctx.beginPath(); ctx.arc(4, 6, r, 0, TAU); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#B97A1E'; ctx.lineWidth = r * .06; ctx.setLineDash([r * .08, r * .1]); ctx.beginPath(); ctx.arc(0, 0, r * .82, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  if (o.lion) { ctx.fillStyle = '#9A5E16'; ctx.beginPath(); ctx.arc(-r * .1, 0, r * .42, 0, TAU); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-r * .02, 0, r * .25, 0, TAU); ctx.fill(); ctx.fillStyle = '#9A5E16'; ctx.beginPath(); ctx.moveTo(r * .18, -r * .06); ctx.lineTo(r * .58, r * .06); ctx.lineTo(r * .18, r * .22); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
export function boot(render) { Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; }); }
