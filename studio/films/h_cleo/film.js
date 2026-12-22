// Silent history reel (no voice): Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid.
// Great Pyramid ≈ 2560 BC; Cleopatra born 69 BC (d. 30 BC); Apollo 11 — 1969. Gaps computed below (no year 0): 2491 ≈ 2 500, 2037 ≈ 2 000.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, title, sub, chip, man, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, wrap, baseEvents } from '../hist-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const PYR = 2560, CLEO = 69, MOON = 1969; const G1 = PYR - CLEO, G2 = MOON + CLEO - 1; const R = v => Math.round(v / 100) * 100;
const nf = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const GOLD = '#F2C14E', BLUE = '#2E6AB8';
function stars(t, n = 80) { for (let i = 0; i < n; i++) { ctx.fillStyle = `rgba(255,255,240,${.3 + .6 * Math.abs(Math.sin(t * 1.5 + i))})`; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 3) * 1300, 2 + 2.5 * hash(i * 7), 0, TAU); ctx.fill(); } }
function pyramid(x, y, s, k = 1, old = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.rect(-600, -620 * clamp(k) - 2, 1200, 640); ctx.clip();
  ctx.fillStyle = '#E8C47A'; ctx.beginPath(); ctx.moveTo(-500, 0); ctx.lineTo(0, -620); ctx.lineTo(500, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#C49A52'; ctx.beginPath(); ctx.moveTo(0, -620); ctx.lineTo(500, 0); ctx.lineTo(120, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,60,30,.35)'; ctx.lineWidth = 4; for (let i = 1; i < 12; i++) { const yy = -i * 52, w = 500 * (1 - i * 52 / 620); ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.stroke(); }
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-500, 0); ctx.lineTo(0, -620); ctx.lineTo(500, 0); ctx.closePath(); ctx.stroke(); if (old) { ctx.fillStyle = 'rgba(214,170,96,.6)'; ctx.beginPath(); ctx.ellipse(0, 0, 560, 70, 0, Math.PI, 0); ctx.fill(); }
  ctx.restore(); }
function moon(x, y, r) { ctx.fillStyle = '#E4E4DA'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke(); ctx.fillStyle = '#C4C4BA'; for (const [dx, dy, rr2] of [[-.35, -.2, .22], [.3, .25, .18], [.1, -.45, .12], [-.2, .45, .1]]) { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, rr2 * r, 0, TAU); ctx.fill(); } }
function rocket(x, y, s, t, fire = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  if (fire) { for (let i = 0; i < 3; i++) { ctx.fillStyle = ['#FF7A2E', '#FFB12E', '#FFF0A0'][i]; ctx.beginPath(); ctx.moveTo(-50 + i * 15, 260); ctx.quadraticCurveTo(0, 420 - i * 50 + Math.sin(t * 30 + i) * 30, 50 - i * 15, 260); ctx.fill(); } }
  for (const d of [-1, 1]) { ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(d * 60, 120); ctx.lineTo(d * 130, 270); ctx.lineTo(d * 60, 250); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  rr(-60, -160, 120, 420, 20, '#F6F2EA', INK, 8); ctx.fillStyle = INK; ctx.fillRect(-60, 20, 120, 26); ctx.fillRect(-60, 170, 120, 26); ctx.fillStyle = '#F6F2EA'; ctx.beginPath(); ctx.moveTo(-60, -150); ctx.quadraticCurveTo(0, -330, 60, -150); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5AB0E0'; ctx.beginPath(); ctx.arc(0, -70, 30, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
// Cleopatra: hero with black bob hair, gold band, white dress
function cleo(x, y, s, t, o = {}) { const hr = s * .46, hy = y - s * 1.9 - hr * .95; ctx.fillStyle = '#16101A'; ctx.beginPath(); ctx.roundRect(x - hr * 1.25, hy - hr * 1.1, hr * 2.5, hr * 2.5, hr * .5); ctx.fill();
  const m = man(x, y, s, t, { col: '#F4EAD8', sash: GOLD, expr: 'smile', look: 0, ...o }); const [hx, hy2] = m.head;
  ctx.strokeStyle = GOLD; ctx.lineWidth = s * .08; ctx.beginPath(); ctx.arc(hx, hy2, hr * 1.02, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(hx + hr * .1, hy2 - hr * 1.05, hr * .16, 0, TAU); ctx.fill();
  ctx.fillStyle = BLUE; ctx.beginPath(); ctx.ellipse(x, y - s * 1.85, s * .36, s * .12, 0, 0, Math.PI); ctx.fill(); return m; }
function astro(x, y, s, t, o = {}) { const m = man(x, y, s, t, { col: '#ECECEA', sleeve: '#D8D8D4', expr: 'joy', ...o }); const [hx, hy] = m.head, hr = s * .46;
  ctx.fillStyle = '#F4F4F0'; ctx.strokeStyle = INK; ctx.lineWidth = s * .05; ctx.beginPath(); ctx.arc(hx, hy, hr * 1.25, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E0A030'; ctx.beginPath(); ctx.ellipse(hx + hr * .12, hy, hr * .85, hr * .6, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(hx - hr * .15, hy - hr * .22, hr * .3, hr * .14, -.4, 0, TAU); ctx.fill(); rr(x - s * .55, y - s * 1.85, s * .3, s * .7, 8, '#BDBDB8', INK, 4); return m; }
function btn(t, x, y, n, s, c, t0) { const k = pop(t, t0); if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(k * (1 + .04 * Math.sin(t * 8 + x)), k); rr(-235, -75, 470, 150, 40, c, INK, 10); ctx.fillStyle = CREAM; ctx.beginPath(); ctx.arc(-160, 0, 48, 0, TAU); ctx.fill(); txt(n, -160, 4, 68, INK); txt(s, 50, 4, s.length > 6 ? 44 : 60, CREAM, { stroke: INK }); ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { // HOOK
    sky(t, '#1A1440', '#3A2A70', '#C0704A'); stars(t, 60); moon(860, 560, 120 + 4 * Math.sin(t * 2)); rocket(860 - 30 * t, 1040 - 60 * t, .55, t);
    floor(1500, '#D8A85A', '#A8783A'); pyramid(250, 1500, .6); const m = cleo(540, 1640, 210, t, { arms: [2.2 + .15 * Math.sin(t * 4), -2.0], look: 0 });
    title(t, -.3, 'КЛЕОПАТРА', 'БЛИЖЕ К…', 270, { pa: 120, pb: 110 }); chip(250, 1580, '1', pop(t, .4), AMBER, 64); chip(860, 1300, '2', pop(t, .6), AMBER, 64);
    btn(t, 280, 1790, '1', 'ПИРАМИДАМ', '#C98A30', 1.0); btn(t, 800, 1790, '2', 'ЛУНЕ', BLUE, 1.4); return; }
  if (t < T[2] - .1) { const d = DURS[1]; sky(t, '#F08A3A', '#F8C070', '#FCE8B0'); sun(820, 600, 90); floor(1400, '#E0B060', '#B0803A'); const k = .35 + .65 * eo(seg(t, T[1], E(1))); pyramid(540, 1400, 1.0, k);
    const p = seg(t, T[1], E(1)); rr(lerp(-40, 140, p) + 200, 1500, 190, 120, 6, '#D8B070', INK, 7); for (let i = 0; i < 3; i++) man(lerp(-40, 140, p) + 480 + i * 140, 1720, 140, t + i, { col: ['#E8E0C8', '#D8C8A8', '#E8E0C8'][i], walk: t * 5 + i, arms: [2.0, 1.6], look: 1, expr: 'worried' });
    ctx.strokeStyle = '#7A5A2A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(lerp(-40, 140, p) + 390, 1560); ctx.lineTo(lerp(-40, 140, p) + 750, 1500); ctx.stroke();
    chip(540, 150, 'ВЕЛИКАЯ ПИРАМИДА', pop(t, T[1]), CREAM, 54); title(t, T[1] + .15, `≈ ${PYR}`, 'ДО Н. Э.', 360, { pa: 170, pb: 90, ca: AMBER, cb: CREAM }); sub(t, T[1] + .5, E(1), 'СТРОЯТ ПИРАМИДУ', [1], 1850, 92); return; }
  if (t < T[3] - .1) { const d = DURS[2]; sky(t, '#3A8AB0', '#8AC8D8', '#F4E4B0'); floor(1380, '#E0B868', '#B88A40'); pyramid(760, 1380, .75, 1, 1); ctx.fillStyle = '#5AA06A'; for (let i = 0; i < 3; i++) { ctx.fillRect(110 + i * 70, 1150, 14, 240); ctx.beginPath(); ctx.arc(117 + i * 70, 1150, 60, Math.PI, 0); ctx.fill(); }
    cleo(330, 1700, 220, t, { arms: [1.9, -.2], look: 1 }); title(t, T[2] + .1, `${CLEO} ДО Н. Э.`, null, 300, { pa: 120, ca: AMBER }); chip(540, 490, 'РОДИЛАСЬ КЛЕОПАТРА', pop(t, T[2] + .4), CREAM, 54);
    const n = R(G1) * eo(seg(t, T[2] + 1.2, T[2] + 2.4)); chip(540, 640, `ПИРАМИДЕ УЖЕ ≈ ${nf(Math.round(n / 10) * 10)} ЛЕТ`, pop(t, T[2] + 1.2), AMBER, 44); sub(t, T[2] + 1.4, E(2), 'ДЛЯ НЕЁ ЭТО ДРЕВНОСТЬ', [3], 1850, 84); return; }
  if (t < T[4] - .1) { const d = DURS[3]; sky(t, '#06060E', '#10102A', '#1A1A30'); stars(t, 110); ctx.fillStyle = '#3A6AC0'; ctx.beginPath(); ctx.arc(820, 420, 110, 0, TAU); ctx.fill(); ctx.fillStyle = '#5AAA6A'; ctx.beginPath(); ctx.arc(790, 400, 50, 0, TAU); ctx.fill();
    floor(1300, '#B8B8B0', '#7A7A74'); ctx.fillStyle = '#9A9A92'; for (const [cx, cy, r] of [[200, 1420, 90], [820, 1560, 120], [500, 1800, 70]]) { ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .3, 0, 0, TAU); ctx.fill(); }
    rr(640, 1150, 260, 180, 10, '#D8B050', INK, 8); for (const k of [-1, 1]) { ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(770 + k * 110, 1300); ctx.lineTo(770 + k * 170, 1420); ctx.stroke(); } const p = seg(t, T[3], E(3)); astro(lerp(280, 380, p), 1640, 200, t, { walk: t * 4, look: 1 });
    for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(60,60,60,.5)'; ctx.beginPath(); ctx.ellipse(140 + i * 60, 1660 + (i % 2) * 20, 22, 9, 0, 0, TAU); ctx.fill(); }
    title(t, T[3] + .1, String(MOON), null, 700, { pa: 200, ca: AMBER }); chip(540, 220, 'ЛЮДИ НА ЛУНЕ', pop(t, T[3]), CREAM, 60); sub(t, T[3] + .5, E(3), 'ПЕРВЫЕ ШАГИ ПО ЛУНЕ', [1], 1850, 88); return; }
  if (t < T[5] - .1) { const d = DURS[4]; sky(t, '#1E1640', '#2E2460', '#4A3A80'); stars(t, 60);
    const yr = v => lerp(130, 950, (v + 2700) / 4800), y = 1060; ctx.strokeStyle = CREAM; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(90, y); ctx.lineTo(990, y); ctx.stroke();
    const a = yr(-PYR), b = yr(-CLEO), c = yr(MOON), u1 = eo(seg(t, T[4] + .4, T[4] + 1.4)), u2 = eo(seg(t, T[4] + 1.6, T[4] + 2.6));
    const arc = (x0, x1, u, col, h) => { ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.beginPath(); for (let i = 0; i <= 40 * u; i++) { const q = i / 40; ctx.lineTo(lerp(x0, x1, q), y - 30 - Math.sin(q * Math.PI) * h); } ctx.stroke(); };
    arc(a, b, u1, '#E8B45A', 260); arc(b, c, u2, '#5AB0F0', 210);
    pyramid(a, y - 20, .17); cleo(b, y + 470, 160, t, { arms: [.4, -.3] }); moon(c, y - 70, 50);
    chip(a, y + 70, `${PYR} ДО Н. Э.`, 1, CREAM, 30); chip(c, y + 70, String(MOON), 1, CREAM, 34);
    if (u1 > 0) txt(`≈ ${nf(R(G1))} ЛЕТ`, (a + b) / 2, y - 340, 64, '#F2C46A', { stroke: INK }); if (u2 > 0) txt(`≈ ${nf(R(G2))}`, (b + c) / 2, y - 290, 64, '#7AC8FF', { stroke: INK });
    stamp(540, 330, '2 — К ЛУНЕ!', pop(t, T[4] + 2.9), '#5AB0F0', 120, -.06, INK); sub(t, T[4] + 3.1, E(4), `ЛУНА БЛИЖЕ НА ≈ ${Math.round((G1 - G2) / 50) * 50} ЛЕТ`, [1], 1850, 84); return; }
  sky(t, '#2A1A3A', '#5A2A50', '#B0604A'); stars(t, 50); floor(1450, '#C89850', '#8A6030'); pyramid(250, 1450, .45); moon(850, 1080, 110); cleo(540, 1700, 190, t, { arms: [2.5, -2.4], expr: 'joy' });
  title(t, T[5], 'А ТЫ', 'УГАДАЛ?', 380, { pa: 120, pb: 150 }); sub(t, T[5] + .4, DUR, 'ПИШИ 1 ИЛИ 2 ↓', [1, 3], 1850, 96);
}
const { EV: E0, ev } = baseEvents(LINES, T); const EV = E0.filter(e => e.type !== 'voice');
ev(.02, 'whoosh'); ev(.4, 'pop'); ev(.6, 'pop'); ev(1.0, 'pop'); ev(1.4, 'pop'); for (let i = 0; i < 6; i++) ev(T[1] + .4 + i * .55, 'step'); ev(T[2] + 1.2, 'ding'); ev(T[3] + .3, 'slide'); ev(T[4] + .4, 'slide'); ev(T[4] + 1.6, 'slide'); ev(T[4] + 2.9, 'stamp'); ev(T[4] + 3.0, 'correct'); ev(T[5] + .4, 'pop');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
