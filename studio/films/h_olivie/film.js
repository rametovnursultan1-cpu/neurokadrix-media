// Silent history reel: what was in Olivier salad instead of sausage? -> РЯБЧИК (hazel grouse).
// Facts (mel.fm «Колбаса, майонез или всё-таки рябчики», culture.ru, dp.ru): Lucien Olivier, co-founder of the Moscow restaurant «Эрмитаж» (XIX c.);
// original recipe not preserved (Gilyarovsky: «майонез из дичи»); similar recipe printed 1894 («Наша пища»), then 1899 (Александрова-Игнатьева):
// рябчики, раковые шейки, трюфели, провансаль. Soviet times: 1939 Ermilin «Салат из дичи»; grouse later replaced by chicken; doctor's sausage ≈ from the late 1970s.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, hash, timeline, pop, sky, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, snowfall, wrap, baseEvents } from '../hist-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const WORD = 'РЯБЧИК', PUB = 1899;
const GOLD = '#E8C25A', WINE = '#5A1424';
// ---------- props ----------
function bowl(x, y, s, k = 1, fill = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  // salad dome
  if (fill > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, -10, 300, 170 * fill, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = '#F4E6B0'; ctx.fill(); ctx.clip();
    const C = ['#F4D36A', '#7AB648', '#E8823A', '#FFF7DA', '#D46A6A', '#A8D070']; for (let i = 0; i < 70; i++) { const px = -290 + hash(i) * 580, py = -10 - hash(i * 3) * 170; ctx.fillStyle = C[i % C.length]; ctx.fillRect(px, py, 30, 30); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2; ctx.strokeRect(px, py, 30, 30); }
    ctx.restore(); }
  ctx.fillStyle = '#F7F7FA'; ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-340, -10); ctx.quadraticCurveTo(-300, 210, 0, 220); ctx.quadraticCurveTo(300, 210, 340, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#3A6AC8'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-320, 30); ctx.quadraticCurveTo(0, 80, 320, 30); ctx.stroke(); ctx.fillStyle = '#E0E0E8'; rr(-120, 210, 240, 40, 14, '#E0E0E8', INK, 7); ctx.restore(); }
function sausage(x, y, r, k = 1, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = '#E89AA0'; ctx.strokeStyle = INK; ctx.lineWidth = r * .08; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#B85A66'; ctx.lineWidth = r * .1; ctx.beginPath(); ctx.arc(0, 0, r * .9, 0, TAU); ctx.stroke(); ctx.fillStyle = '#FFE2E4'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc((hash(i) - .5) * r * 1.2, (hash(i * 5) - .5) * r * 1.2, r * .07, 0, TAU); ctx.fill(); } ctx.restore(); }
function crayfish(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#D9442E'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(-20 + i * 26, 0, 26 - i * 2, 30 - i * 3, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(110, -10); ctx.lineTo(150, -36); ctx.lineTo(150, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const sy of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-40, sy * 10); ctx.quadraticCurveTo(-80, sy * 40, -110, sy * 30); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-120, sy * 34, 24, 13, sy * .4, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-42, -14, 5, 0, TAU); ctx.fill(); ctx.restore(); }
function truffle(x, y, r, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#3A2A22'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, rr2 = r * (.85 + .15 * hash(i * 7)); ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5A463A'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc((hash(i) - .5) * r, (hash(i * 3) - .5) * r, r * .08, 0, TAU); ctx.fill(); } ctx.restore(); }
function jarSauce(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); rr(-55, -120, 110, 140, 26, '#FFF4C8', INK, 6); rr(-62, -140, 124, 30, 8, '#C89A3A', INK, 6); ctx.fillStyle = '#E8C25A'; ctx.fillRect(-55, -70, 110, 40); ctx.restore(); }
function grouse(x, y, s, k = 1, o = {}) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k * (o.dir ?? 1), s * k); const fl = o.flap ?? 0;
  ctx.fillStyle = '#8A6A4A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 120, 82, 0, 0, TAU); ctx.fill(); ctx.stroke(); // body
  ctx.fillStyle = '#6A4A30'; ctx.beginPath(); ctx.moveTo(-100, -10); ctx.lineTo(-190, -40); ctx.lineTo(-180, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); // tail
  ctx.fillStyle = '#B89A72'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(-70 + hash(i) * 140, -40 + hash(i * 3) * 90, 7, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.translate(-10, -20); ctx.rotate(-.3 - fl * .8); ctx.fillStyle = '#7A5A3A'; ctx.beginPath(); ctx.ellipse(-30, 0, 90, 40, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); // wing
  ctx.fillStyle = '#8A6A4A'; ctx.beginPath(); ctx.arc(105, -60, 50, 0, TAU); ctx.fill(); ctx.stroke(); // head
  ctx.fillStyle = '#D9442E'; ctx.beginPath(); ctx.ellipse(108, -92, 22, 9, .2, 0, TAU); ctx.fill(); // red brow
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(118, -68, 8, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(121, -71, 3, 0, TAU); ctx.fill();
  ctx.fillStyle = '#E8B030'; ctx.beginPath(); ctx.moveTo(150, -62); ctx.lineTo(178, -54); ctx.lineTo(150, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#E8B030'; ctx.lineWidth = 8; for (const lx of [-20, 30]) { ctx.beginPath(); ctx.moveTo(lx, 76); ctx.lineTo(lx, 120); ctx.lineTo(lx + 22, 128); ctx.stroke(); } ctx.restore(); }
function chicken(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#FFF7EA'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 110, 85, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(95, -70, 46, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#E0303E'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(80 + i * 18, -118, 14, 0, TAU); ctx.fill(); } ctx.fillStyle = '#E8B030'; ctx.beginPath(); ctx.moveTo(136, -70); ctx.lineTo(166, -60); ctx.lineTo(136, -50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(106, -78, 7, 0, TAU); ctx.fill(); ctx.strokeStyle = '#E8B030'; ctx.lineWidth = 8; for (const lx of [-20, 30]) { ctx.beginPath(); ctx.moveTo(lx, 80); ctx.lineTo(lx, 120); ctx.stroke(); } ctx.restore(); }
function sausStick(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); rr(-160, -50, 320, 100, 50, '#E89AA0', INK, 6); ctx.strokeStyle = '#B85A66'; ctx.lineWidth = 6; for (const xx of [-170, 170]) { ctx.beginPath(); ctx.moveTo(xx, -10); ctx.lineTo(xx + Math.sign(xx) * 30, -30); ctx.stroke(); } ctx.restore(); sausage(x + 190 * s * k, y, 46 * s * k, k); }
function tiles(t, y, mask, px = 96, t0 = 0) { const n = WORD.length, w = px * 1.25, gap = 18, x0 = 540 - (n * w + (n - 1) * gap) / 2 + w / 2;
  for (let i = 0; i < n; i++) { const k = pop(t, t0 + i * .08); if (!k) continue; ctx.save(); ctx.translate(x0 + i * (w + gap), y); ctx.scale(k, k); const on = mask[i]; rr(-w / 2, -px * .75, w, px * 1.5, 20, on ? AMBER : CREAM, INK, 8); txt(on ? WORD[i] : '?', 0, 6, px * .9, on ? INK : 'rgba(18,12,20,.35)'); ctx.restore(); } }
function chandelier(x, y, t) { ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y - 60); ctx.stroke(); rr(x - 200, y - 60, 400, 40, 20, GOLD, INK, 5); for (let i = 0; i < 5; i++) { const cx = x - 160 + i * 80; ctx.fillStyle = '#FFF6D0'; ctx.fillRect(cx - 8, y - 110, 16, 50); const fl = 1 + .15 * Math.sin(t * 13 + i); const g = ctx.createRadialGradient(cx, y - 125, 2, cx, y - 125, 60 * fl); g.addColorStop(0, 'rgba(255,240,170,.95)'); g.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 70, y - 195, 140, 140); } }
function hall(t) { sky(t, '#3A0E18', WINE, '#2A0A10'); ctx.strokeStyle = 'rgba(232,194,90,.25)'; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { ctx.strokeRect(70 + i * 160, 520, 120, 700); } floor(1480, '#5A3A2A', '#2A1A12'); chandelier(540, 420, t); dust(t, 25, '255,220,160'); }
function chefHat(hx, hy, r) { ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = INK; ctx.lineWidth = 5; rr(hx - r * .8, hy - r * 1.35, r * 1.6, r * .5, 8, '#FFFFFF', INK, 5); for (const dx of [-.55, 0, .55]) { ctx.beginPath(); ctx.arc(hx + dx * r, hy - r * 1.6, r * .5, 0, TAU); ctx.fill(); ctx.stroke(); } rr(hx - r * .8, hy - r * 1.35, r * 1.6, r * .5, 8, '#FFFFFF', null); }
function table(t) { sky(t, '#0E1A3A', '#1A2A5A', '#101830'); snowfall(t, 50, .5); floor(1300, '#F4EEE2', '#D8CFC0'); }
// ---------- scenes ----------
function scene(t) {
  if (t < T[1] - .1) { table(t); const lift = eo(seg(t, .15, 1.0)); bowl(540, 1120, 1.15, 1);
    sausage(540 + 150 * lift, 900 - 380 * lift, 95, 1, t * 4); const q = pop(t, .9); if (q) { ctx.save(); ctx.translate(900, 470); ctx.scale(q, q); txt('?', 0, 0, 220, AMBER, { stroke: INK }); ctx.restore(); }
    // red cross over the slice
    const x = seg(t, 1.0, 1.4); if (x > 0) { ctx.strokeStyle = RED; ctx.lineWidth = 22; ctx.lineCap = 'round'; const cx = 690, cy = 520; ctx.beginPath(); ctx.moveTo(cx - 110, cy - 110); ctx.lineTo(cx - 110 + 220 * x, cy - 110 + 220 * x); ctx.stroke(); if (x > .5) { ctx.beginPath(); ctx.moveTo(cx + 110, cy - 110); ctx.lineTo(cx + 110 - 220 * (x - .5) * 2, cy - 110 + 220 * (x - .5) * 2); ctx.stroke(); } }
    title(t, -.3, 'ЧТО КЛАЛИ В ОЛИВЬЕ', 'ВМЕСТО КОЛБАСЫ?', 200, { pa: 84, pb: 96 }); tiles(t, 1520, [0, 0, 0, 0, 0, 0], 96, 1.2);
    sub(t, 2.0, E(0), 'УГАДАЙ СЛОВО: 6 БУКВ', [1, 2, 3], 1760, 72); return; }
  if (t < T[2] - .1) { hall(t); const m = man(540, 1600, 230, t, { col: '#FFFFFF', expr: 'smile', look: .2, arms: [2.3, -.2], sleeve: '#FFFFFF' }); chefHat(m.head[0] + 10, m.head[1] + 10, 120);
    bowl(m.handF[0] + 20, m.handF[1] - 40, .45, pop(t, T[1] + .6));
    chip(540, 140, 'МОСКВА · XIX ВЕК', pop(t, T[1]), CREAM, 56); title(t, T[1] + .2, 'РЕСТОРАН', '«ЭРМИТАЖ»', 640, { pa: 90, pb: 110 });
    chip(540, 1760, 'ЛЮСЬЕН ОЛИВЬЕ', pop(t, T[1] + 1.4), AMBER, 64); return; }
  if (t < T[3] - .1) { hall(t); const m = man(300, 1640, 210, t, { col: '#FFFFFF', expr: 'smile', look: 1, arms: [1.2, .3], sleeve: '#FFFFFF' }); chefHat(m.head[0] + 10, m.head[1] + 10, 110);
    // finger on lips gesture: little "shh" lines
    const g1 = man(830, 1640, 190, t, { col: '#2A3A6A', expr: 'o', look: -1, dir: -1, arms: [.4, -.2] });
    rr(540, 640, 460, 300, 24, '#F2E2BC', INK, 8); ctx.save(); ctx.beginPath(); ctx.rect(540, 640, 460, 300); ctx.clip(); for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(80,60,40,.55)'; ctx.fillRect(580, 690 + i * 60, 360 * (.6 + .4 * hash(i)), 18); } ctx.restore();
    stamp(770, 790, 'СЕКРЕТ', pop(t, T[2] + 1.0), RED, 80, -.16, 'rgba(255,243,220,.85)');
    title(t, T[2] + .1, 'РЕЦЕПТ САЛАТА', 'ДЕРЖАЛИ В ТАЙНЕ', 330, { pa: 90, pb: 90 });
    sub(t, T[2] + 2.0, E(2), 'ЧТО ВНУТРИ?', [1], 1840, 80); return; }
  if (t < T[4] - .1) { sky(t, '#2A1A10', '#4A2A14', '#2A160C'); dust(t, 30, '255,220,160');
    rr(120, 430, 840, 1080, 26, '#F2E2BC', INK, 10); txt(String(PUB), 540, 520, 80, '#7A2A10'); txt('КНИГА РЕЦЕПТОВ', 540, 610, 52, INK);
    const rows = [[crayfish, 'РАКОВЫЕ ШЕЙКИ'], [truffle, 'ТРЮФЕЛИ'], [jarSauce, 'ПРОВАНСАЛЬ'], [null, '? ? ? ? ? ?']];
    rows.forEach(([f, s], i) => { const k = pop(t, T[3] + .5 + i * .55), y = 760 + i * 190; if (!k) return; ctx.save(); ctx.globalAlpha = clamp(k); if (f === crayfish) crayfish(250, y, .5, k); else if (f === truffle) truffle(250, y, 52, k); else if (f === jarSauce) jarSauce(250, y + 50, .6, k); else txt('?', 250, y, 110, RED); txt(s, 620, y, 50, f ? INK : RED); ctx.restore(); });
    title(t, T[3] + .1, 'А В КНИГЕ', 'НАШЛИ РЕЦЕПТ', 220, { pa: 84, pb: 84 });
    tiles(t, 1680, [1, 0, 0, 0, 0, 0], 84, T[3] + 2.8); return; }
  if (t < T[5] - .1) { sky(t, '#3A0A0A', '#7A1A14', '#2A0808'); dust(t, 25, '255,200,160'); chip(540, 150, 'В СССР', pop(t, T[4]), CREAM, 62);
    const a = pop(t, T[4] + .4), b = pop(t, T[4] + 1.6); chicken(540, 640, 1.0, a); if (a) chip(540, 870, 'СНАЧАЛА — КУРИЦА', a, AMBER, 42);
    ctx.strokeStyle = CREAM; ctx.lineWidth = 12; ctx.lineCap = 'round'; const ar = seg(t, T[4] + 1.0, T[4] + 1.6); if (ar > 0) { ctx.beginPath(); ctx.moveTo(540, 950); ctx.lineTo(540, 950 + 130 * ar); ctx.stroke(); ctx.beginPath(); ctx.moveTo(500, 950 + 130 * ar - 40); ctx.lineTo(540, 950 + 130 * ar); ctx.lineTo(580, 950 + 130 * ar - 40); ctx.stroke(); }
    sausStick(440, 1240, 1.0, b); if (b) chip(540, 1420, 'С КОНЦА 1970-Х — КОЛБАСА', b, AMBER, 42);
    tiles(t, 1680, [1, 0, 1, 0, 0, 0], 84, T[4] + 2.6); sub(t, T[4] + 2.0, E(4), 'А ДО НИХ — ?', [3], 1860, 66); return; }
  if (t < T[6] - .1) { sky(t, '#0E2A1A', '#1E4A2A', '#0A1A10'); // forest
    for (let i = 0; i < 9; i++) { const x = 60 + i * 120, h2 = 500 + 200 * hash(i); ctx.fillStyle = i % 2 ? '#14402A' : '#1E5A3A'; ctx.beginPath(); ctx.moveTo(x - 90, 1400); ctx.lineTo(x, 1400 - h2); ctx.lineTo(x + 90, 1400); ctx.fill(); }
    floor(1400, '#E8EEF2', '#B8C4D0'); snowfall(t, 50, .6);
    chip(540, 150, 'ОТВЕТ', pop(t, T[5]), RED, 60); const rev = Math.floor(seg(t, T[5] + .2, T[5] + 1.2) * 6.99);
    tiles(t, 380, [...WORD].map((_, i) => i < rev ? 1 : 0), 110, T[5]);
    grouse(540, 1220, 1.5, pop(t, T[5] + .4), { flap: .5 + .5 * Math.sin(t * 7) });
    stamp(540, 780, 'ЛЕСНАЯ ПТИЦА — ДИЧЬ', pop(t, T[5] + 1.6), AMBER, 60, -.05, INK);
    sub(t, T[5] + 2.4, E(5), 'НЕ КОЛБАСА, А ДИЧЬ', [3], 1800, 72); return; }
  table(t); bowl(540, 1180, 1.0, 1); grouse(800, 820, .7, 1, { flap: .3 + .3 * Math.sin(t * 6), dir: -1 }); sausage(280, 820, 80, 1, t);
  title(t, T[6], 'А ТЫ', 'УГАДАЛ?', 330, { pa: 120, pb: 150 }); sub(t, T[6] + .4, DUR, 'ПИШИ СВОЁ СЛОВО ↓', [2], 1760, 90);
}
const { EV: E0, ev } = baseEvents(LINES, T); const EV = E0.filter(e => e.type !== 'voice');
ev(.02, 'whoosh'); ev(.05, 'ding'); ev(.9, 'pop'); ev(1.0, 'stamp'); for (let i = 0; i < 6; i++) ev(1.2 + i * .08, 'tick'); ev(T[1] + .6, 'pop'); ev(T[1] + 1.4, 'ding'); ev(T[2] + 1.0, 'stamp');
for (let i = 0; i < 4; i++) ev(T[3] + .5 + i * .55, 'pop'); ev(T[3] + 2.8, 'ding'); ev(T[4] + .4, 'pop'); ev(T[4] + 1.6, 'pop'); ev(T[4] + 2.6, 'ding');
for (let i = 0; i < 6; i++) ev(T[5] + .2 + i * .17, 'tick'); ev(T[5] + 1.2, 'correct'); ev(T[5] + 1.6, 'stamp'); ev(T[6] + .4, 'pop');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
