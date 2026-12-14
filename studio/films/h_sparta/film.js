// History reel (voice, RU): Thermopylae, Aug 480 BC — ≈7,000 Greeks incl. 300 Spartans (Leonidas) hold the pass 3 days vs Xerxes; a local shows a mountain path. Source: World History Encyclopedia. No gore.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const HOP = { col: '#B8322A', helmet: true, shield: true, arms: [1.2, -.2], bend: .6 };
function pass(t, dusk = 0) { sky(t, dusk ? '#1A0E2A' : '#0E1A36', dusk ? '#6A2A3A' : '#2A4A7A', dusk ? '#E07A4A' : '#8AB0D0'); dust(t, 25);
  ctx.fillStyle = '#2A2030'; ctx.beginPath(); ctx.moveTo(-60, 200); ctx.lineTo(300, 300); ctx.lineTo(420, 800); ctx.lineTo(460, 1400); ctx.lineTo(-60, 1400); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1F4A78'; ctx.beginPath(); ctx.moveTo(760, 1400); ctx.lineTo(800, 1000); ctx.lineTo(W + 60, 960); ctx.lineTo(W + 60, 1400); ctx.closePath(); ctx.fill(); for (let i = 0; i < 5; i++) { ctx.strokeStyle = 'rgba(200,230,255,.3)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 800; x < W + 40; x += 20) ctx.lineTo(x, 1040 + i * 70 + 8 * Math.sin(x / 30 + t * 2 + i)); ctx.stroke(); }
  floor(1400, '#8A6A4A', '#3A2A1A'); }
function army(t, n, x0, y, sc = 1) { for (let i = 0; i < n; i++) { const x = x0 + (i % 12) * 70 * sc + 8 * Math.sin(t * 2 + i), yy = y - Math.floor(i / 12) * 46 * sc; ctx.fillStyle = 'rgba(60,20,40,.85)'; ctx.beginPath(); ctx.arc(x, yy - 70 * sc, 20 * sc, 0, TAU); ctx.fill(); ctx.fillRect(x - 14 * sc, yy - 52 * sc, 28 * sc, 52 * sc); ctx.strokeStyle = 'rgba(60,20,40,.85)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 18 * sc, yy - 20 * sc); ctx.lineTo(x + 18 * sc, yy - 130 * sc); ctx.stroke(); } }
function cal(x, y, n, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = CREAM; ctx.beginPath(); ctx.roundRect(-110, -120, 220, 240, 20); ctx.fill(); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-110, -120, 220, 70, [20, 20, 0, 0]); ctx.fill(); ctx.fillStyle = CREAM; ctx.font = '900 40px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ДЕНЬ', 0, -84); ctx.fillStyle = INK; ctx.font = '900 130px Montserrat'; ctx.fillText(String(n), 0, 40); ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { pass(t, 1); army(t, 48, 520, 1330, .9); man(180, 1640, 200, t, { ...HOP, expr: 'angry', look: 1 }); man(360, 1660, 180, t, { ...HOP, expr: 'angry', look: 1 });
    title(t, -.5, '300 СПАРТАНЦЕВ', 'СКОЛЬКО ДНЕЙ?', 300); sub(t, .3, E(0), 'ПРОТИВ ОГРОМНОЙ АРМИИ', [1, 2], 1800, 84); return; }
  if (t < T[2] - .1) { sky(t, '#2A0E2A', '#7A2A3A', '#F0A050'); sun(540, 800, 140); dust(t, 40); floor(1380, '#B8855A', '#5A3A22'); army(t, 60, 120, 1370, .8);
    ctx.fillStyle = '#E0A040'; ctx.fillRect(390, 1200, 300, 200); ctx.fillStyle = '#8A2A3A'; ctx.fillRect(420, 1000, 240, 220);
    man(540, 1380, 210, t, { col: '#6A2A7A', sash: '#F2B33D', beard: true, laurel: true, expr: 'angry', arms: [2.2, -.3] }); chip(540, 260, '480 ДО Н. Э.', pop(t, T[1] + .1), AMBER, 54); sub(t, T[1] + .2, E(1), 'ЦАРЬ КСЕРКС', [1], 1700); return; }
  if (t < T[3] - .1) { pass(t); const u = seg(t, T[2], E(2)); for (let i = 0; i < 4; i++) man(470 + i * 85, 1640 - (i % 2) * 20, 150, t, { ...HOP, expr: 'flat', look: 1 }); man(560, 1700, 190, t, { ...HOP, col: '#8A1A1A', expr: 'angry', look: 1 });
    chip(200, 360, 'СКАЛЫ', pop(t, T[2] + DURS[2] * .25), CREAM, 40); chip(920, 900, 'МОРЕ', pop(t, T[2] + DURS[2] * .35), '#8AD0FF', 40); chip(540, 520, '≈ 7 000 ГРЕКОВ', pop(t, T[2] + DURS[2] * .55), AMBER, 52); chip(540, 630, '300 СПАРТАНЦЕВ', pop(t, T[2] + DURS[2] * .7), RED, 52); chip(560, 1240, 'ЛЕОНИД', pop(t, T[2] + DURS[2] * .85), CREAM, 34);
    sub(t, T[2] + .1, E(2), 'ФЕРМОПИЛЫ', [0], 1820); return; }
  if (t < T[4] - .1) { sky(t, '#0E1A36', '#2A3A6A', '#6A7AA0'); dust(t, 30); floor(1400, '#6A5A4A', '#2A1A12'); const push = Math.abs(Math.sin(t * 2.4)); army(t, 36, 620 + push * 30, 1460, 1);
    for (let i = 0; i < 3; i++) man(150 + i * 160, 1620, 210, t, { ...HOP, expr: 'angry', look: 1 }); const d = t < T[3] + DURS[3] * .6 ? 1 : 2; cal(540, 420, d, pop(t, d === 1 ? T[3] + .1 : T[3] + DURS[3] * .6));
    sub(t, T[3] + .1, E(3), 'ЩИТ ЗА ДРУГА', [0], 1820); return; }
  if (t < T[5] - .1) { pass(t, 1); const u = eo(seg(t, T[4] + .3, T[4] + 4)); ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.setLineDash([26, 16]); ctx.shadowColor = RED; ctx.shadowBlur = 20; ctx.beginPath(); const pts = [[960, 1300], [700, 880], [400, 520], [160, 760], [140, 1300]]; let L = 0; const seglen = []; for (let i = 1; i < pts.length; i++) { const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seglen.push(s); L += s; } let rem = L * u; ctx.moveTo(...pts[0]); for (let i = 1; i < pts.length && rem > 0; i++) { const f = Math.min(1, rem / seglen[i - 1]); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); rem -= seglen[i - 1]; } ctx.stroke(); ctx.setLineDash([]); ctx.shadowBlur = 0;
    man(860, 1660, 190, t, { col: '#5A4A6A', expr: 'flat', arms: [2.0, -.2], dir: -1 }); man(250, 1660, 170, t, { ...HOP, expr: 'worried', look: 1 });
    sub(t, T[4] + .1, E(4), 'ТАЙНАЯ ТРОПА', [1], 1820); return; }
  if (t < T[6] - .1) { pass(t, 1); const u = eo(seg(t, T[5] + .2, T[5] + 3)); for (let i = 0; i < 5; i++) man(lerp(520, 80, u) - i * 90, 1620, 120, t, { col: '#C88A5A', walk: t * 6 + i, expr: 'flat' });
    for (let i = 0; i < 3; i++) man(640 + i * 140, 1660, 170, t, { ...HOP, expr: 'angry', dir: -1, look: 1 }); title(t, T[5] + DURS[5] * .55, '3 ДНЯ', null, 600, { pa: 240, ca: AMBER });
    sub(t, T[5] + .1, E(5), 'ЛЕОНИД ОСТАЛСЯ', [1], 1820); return; }
  pass(t, 1); man(540, 1640, 240, t, { ...HOP, expr: 'smile', look: 0 }); title(t, T[6], 'А ТЫ СКОЛЬКО', 'НАЗВАЛ?', 400, { pa: 110, pb: 130 }); sub(t, T[6] + .3, DUR, 'ПИШИ ЧИСЛО ↓', [1], 1820, 90);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); for (let i = 0; i < 6; i++) ev(T[3] + .3 + i * .6, 'strike'); ev(T[3] + DURS[3] * .6, 'stamp'); ev(T[4] + .3, 'slide'); ev(T[5] + DURS[5] * .55, 'stamp'); ev(T[6], 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
