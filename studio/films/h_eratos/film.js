// History reel (voice, RU): Eratosthenes measures the Earth with a stick (~240 BC). Facts: APS News 2006.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, column, temple, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const ERA = { col: '#F4EAD6', sash: '#3E7BC4', beard: true }; // Eratosthenes
function desert(t, sunY = 700) { sky(t, '#2B1E46', '#C8663E', '#F2A65A'); sun(540, sunY, 120); dust(t, 30); floor(1380, '#D99A55', '#7A4426'); for (let i = 0; i < 4; i++) { ctx.fillStyle = `rgba(150,80,40,${.25 + i * .08})`; ctx.beginPath(); ctx.ellipse(hash(i) * W, 1420 + i * 90, 420, 50, 0, 0, TAU); ctx.fill(); } }
function stick(x, y, h, ang, k = 1) { ctx.save(); ctx.strokeStyle = '#6A3E1E'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke(); const L = h * Math.tan(ang * Math.PI / 180) * k; ctx.strokeStyle = 'rgba(40,20,20,.55)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke(); ctx.restore(); return L; }
function earth(x, y, r, t, slices = 0) { const g = ctx.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); g.addColorStop(0, '#6FC3E8'); g.addColorStop(1, '#1F5F9E'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.fillStyle = '#6DBB5A'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(x + Math.cos(i * 1.3 + t * .2) * r * .5, y + Math.sin(i * 2.1) * r * .5, r * .22, r * .14, i, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = '#FFF3DC'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  const n = Math.round(50 * slices); for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * TAU / 50; ctx.strokeStyle = i === 0 ? AMBER : 'rgba(255,243,220,.45)'; ctx.lineWidth = i === 0 ? 8 : 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke(); } }
function scene(t) {
  // L0 hook
  if (t < T[1] - .1) { desert(t, 640); earth(540, 720, 260 + 10 * Math.sin(t * 2), t); const p = man(540, 1500, 230, t, { ...ERA, expr: 'smile', arms: [2.3, -.2], bend: .2 }); ctx.strokeStyle = '#6A3E1E'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(p.handF[0], p.handF[1] + 140); ctx.lineTo(p.handF[0], p.handF[1] - 260); ctx.stroke();
    title(t, -.5, 'КАК ИЗМЕРИТЬ ЗЕМЛЮ', 'ОДНОЙ ПАЛКОЙ?', 260); sub(t, .4, E(0), 'ТОЛЬКО ПАЛКА', [1]); return; }
  // L1 library
  if (t < T[2] - .1) { sky(t, '#1E1430', '#4A2A3A', '#7A4A3A'); floor(1380, '#5A3A2A', '#2A1A14'); for (let c = 0; c < 4; c++) column(140 + c * 266, 1380, 90, 900, '#E8D3A6', '#B8986A');
    for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) { ctx.fillStyle = ['#F3DFA8', '#E8C98A', '#D8B070'][(r + i) % 3]; ctx.beginPath(); ctx.ellipse(300 + i * 60 + (r % 2) * 20, 640 + r * 90, 24, 24, 0, 0, TAU); ctx.fill(); }
    const u = seg(t, T[1], E(1)); const p = man(540, 1560, 220, t, { ...ERA, expr: u > .6 ? 'o' : 'smile', arms: [1.3, -.2], bend: 1.2 }); ctx.fillStyle = '#F3DFA8'; ctx.fillRect(p.handF[0] - 70, p.handF[1] - 50, 140, 90);
    chip(540, 420, '240 ДО Н. Э. · ЕГИПЕТ', pop(t, T[1] + .2)); if (u > .6) title(t, T[1] + DURS[1] * .6, '!', null, 820, { pa: 220, ca: AMBER }); sub(t, T[1] + .1, E(1), 'БИБЛИОТЕКАРЬ АЛЕКСАНДРИИ', [0]); return; }
  // L2 Syene: no shadow
  if (t < T[3] - .1) { desert(t, 280); ctx.fillStyle = 'rgba(255,233,176,.35)'; ctx.beginPath(); ctx.moveTo(470, 400); ctx.lineTo(610, 400); ctx.lineTo(600, 1250); ctx.lineTo(480, 1250); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#B07A4A'; ctx.fillRect(400, 1240, 280, 160); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(540, 1240, 140, 36, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,233,176,${.7 + .2 * Math.sin(t * 5)})`; ctx.beginPath(); ctx.ellipse(540, 1240, 70, 16, 0, 0, TAU); ctx.fill();
    man(820, 1560, 190, t, { col: '#5BA35A', expr: 'o', look: -.8, arms: [.8, -.2] }); chip(540, 220, 'СИЕНА · ПОЛДЕНЬ', pop(t, T[2] + .1)); sub(t, T[2] + .2, E(2), 'ТЕНИ НЕТ', [1]); return; }
  // L3 Alexandria: shadow 7.2°
  if (t < T[4] - .1) { desert(t, 420); const u = eo(seg(t, T[3] + .5, T[3] + 3)); const L = stick(420, 1380, 520, 7.2 * u * 3.2); // exaggerated on screen
    ctx.strokeStyle = AMBER; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(420 + L, 1380); ctx.lineTo(420, 860); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.arc(420, 860, 120, Math.PI / 2, Math.PI / 2 - .4 * u, true); ctx.stroke();
    man(820, 1560, 200, t, { ...ERA, expr: 'smile', arms: [1.6, -.2], look: -.8, dir: -1 }); chip(540, 260, 'АЛЕКСАНДРИЯ · ПОЛДЕНЬ', pop(t, T[3] + .1)); title(t, T[3] + DURS[3] * .45, '7,2°', '= 1/50 КРУГА', 620, { pa: 150, pb: 80 }); sub(t, T[3] + .2, E(3), 'А ТУТ ТЕНЬ ЕСТЬ', [3]); return; }
  // L4 walkers
  if (t < T[5] - .1) { desert(t, 600); const u = seg(t, T[4], E(4)); ctx.strokeStyle = 'rgba(255,243,220,.6)'; ctx.lineWidth = 8; ctx.setLineDash([24, 18]); ctx.beginPath(); ctx.moveTo(0, 1500); ctx.lineTo(W, 1500); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 3; i++) man(lerp(-120, 900, u) + i * 170, 1560, 170, t, { col: ['#D9483B', '#3E7BC4', '#5BA35A'][i], walk: t * 7 + i, expr: 'flat' });
    title(t, T[4] + .2, Math.round(5000 * eo(seg(t, T[4] + .3, T[4] + 3))).toLocaleString('ru-RU'), 'СТАДИЕВ', 520, { pa: 170, pb: 100 }); sub(t, T[4] + .2, E(4), 'РОВНЫМИ ШАГАМИ', [0]); return; }
  // L5 the answer
  if (t < T[6] - .1) { sky(t, '#0E1430', '#26305A', '#3A4A7A'); dust(t, 50, '200,220,255'); const u = seg(t, T[5], E(5)); earth(540, 980, 330, t, eo(seg(u, 0, .45)));
    title(t, T[5] + .1, '5 000 × 50 =', null, 300, { pa: 110 }); if (u > .4) title(t, T[5] + DURS[5] * .4, '250 000', 'СТАДИЕВ', 1450, { pa: 150, pb: 90, ca: AMBER, cb: CREAM }); chip(540, 520, 'СЕГОДНЯ: 40 075 КМ', pop(t, T[5] + DURS[5] * .7), '#7FE0B0'); sub(t, T[5] + .1, E(5), 'ПОЧТИ ТОЧНО', [1], 1700); return; }
  // L6 CTA
  desert(t, 520); const p = man(540, 1560, 240, t, { ...ERA, expr: 'joy', arms: [2.8 + .2 * Math.sin(t * 8), -2.6] }); title(t, T[6], 'А ТЫ БЫ', 'ДОГАДАЛСЯ?', 420, { pa: 120, pb: 120 }); sub(t, T[6] + DURS[6] * .5, DUR, 'ПИШИ В КОММЕНТАХ ↓', [0], 1720, 84);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0; scene(t); vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(T[1] + DURS[1] * .6, 'ding'); for (let i = 0; i < 12; i++) ev(T[4] + .3 + i * .5, 'step'); ev(T[5] + DURS[5] * .4, 'stamp'); ev(T[6], 'correct');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
