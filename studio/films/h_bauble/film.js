// Silent history reel: the glass Christmas bauble. Lauscha (Thuringia, Germany). Legend: 1847 a poor glassblower could not afford walnuts and apples
// for his tree and blew them from glass. Earliest record: 1848 order book, six dozen "Weihnachtskugeln" in various sizes (thueringen-entdecken.de).
// Eiffel Tower completed 1889 → 1889 − 1848 = 41 years.
// Eiffel Tower completed 1889 -> 1889 - 1848 = 41 years.
// Before: trees were decorated with fruit, nuts, sugar pastries. Age computed: 2026 − 1848 = 178 → «≈ 180».
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, hash, timeline, pop, sky, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, snowfall, tree, wrap, baseEvents } from '../hist-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const yrs = n => (n % 10 === 1 && n % 100 !== 11) ? 'ГОД' : ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) ? 'ГОДА' : 'ЛЕТ';
const EIF = 1889, REC = 1848, LEG = 1847, NOW = 2026, DOZ = 6, AGE = NOW - REC, AGER = Math.round(AGE / 10) * 10;
const GREEN = '#1E6A4A', GREEN2 = '#14503A';
function ball(x, y, r, col = '#D9283B', k = 1, o = {}) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot ?? 0);
  ctx.strokeStyle = '#D8C070'; ctx.lineWidth = Math.max(3, r * .05); ctx.beginPath(); ctx.moveTo(0, -r * 1.12); ctx.lineTo(0, -r * 1.6); ctx.stroke();
  rr(-r * .22, -r * 1.18, r * .44, r * .26, r * .06, '#E8C860', INK, Math.max(2, r * .04));
  const g = ctx.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.18, col); g.addColorStop(1, o.dark ?? '#5A0A14'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, r * .05); ctx.stroke();
  if (o.band) { ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = r * .08; ctx.beginPath(); ctx.ellipse(0, 0, r * .98, r * .3, 0, 0, Math.PI); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.ellipse(-r * .38, -r * .42, r * .16, r * .09, -.7, 0, TAU); ctx.fill(); ctx.restore(); }
function apple(x, y, r, k = 1, glass = false) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, r * .07);
  ctx.fillStyle = glass ? 'rgba(255,90,100,.75)' : '#C8322E'; ctx.beginPath(); ctx.moveTo(0, -r * .7); ctx.bezierCurveTo(r * .9, -r * 1.3, r * 1.4, r * .3, 0, r); ctx.bezierCurveTo(-r * 1.4, r * .3, -r * .9, -r * 1.3, 0, -r * .7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#5A3A20'; ctx.beginPath(); ctx.moveTo(0, -r * .7); ctx.lineTo(r * .1, -r * 1.1); ctx.stroke(); ctx.fillStyle = '#3A8A3A'; ctx.beginPath(); ctx.ellipse(r * .32, -r * 1.0, r * .26, r * .12, -.4, 0, TAU); ctx.fill();
  if (glass) { ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(-r * .4, -r * .2, r * .14, r * .26, .3, 0, TAU); ctx.fill(); } ctx.restore(); }
function nut(x, y, r, k = 1, glass = false) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = glass ? '#E8C860' : '#9A6A3A'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, r * .08); ctx.beginPath(); ctx.ellipse(0, 0, r * .85, r, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = glass ? '#B8902A' : '#6A4422'; ctx.lineWidth = r * .07; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(s * r * .5, 0, 0, r); ctx.stroke(); }
  if (glass) { ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(-r * .35, -r * .35, r * .12, r * .22, .3, 0, TAU); ctx.fill(); } ctx.restore(); }
function cookie(x, y, r, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#C88A4A'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 - Math.PI / 2, rr2 = i % 2 ? r * .5 : r; ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF3DC'; ctx.beginPath(); ctx.arc(0, 0, r * .18, 0, TAU); ctx.fill(); ctx.restore(); }
function bigTree(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#5A3A24'; ctx.fillRect(-30, -60, 60, 70); for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? GREEN : GREEN2; ctx.beginPath(); ctx.moveTo(-330 + i * 60, -50 - i * 190); ctx.lineTo(0, -330 - i * 190); ctx.lineTo(330 - i * 60, -50 - i * 190); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(-150 + i * 40, -70 - i * 190, 90 - i * 15, 14, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
const SPOTS = [[-170, -160], [150, -190], [-80, -360], [120, -420], [-160, -560], [60, -600], [-40, -780], [110, -860]]; // on bigTree(s=1)
function night(t) { sky(t, '#0A1430', '#1A2A5A', '#3A4A7A'); for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(255,255,255,${.3 + .5 * hash(i * 3) * (0.6 + .4 * Math.sin(t * 3 + i))})`; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 7) * 700, 2 + 2 * hash(i * 5), 0, TAU); ctx.fill(); } floor(1560, '#DDE6F2', '#9AA8C2'); }
function room(t, warm = .6) { sky(t, '#3A1A10', '#5A2A16', '#2A140C'); ctx.fillStyle = 'rgba(255,170,80,.08)'; for (let i = 0; i < 8; i++) ctx.fillRect(i * 140, 0, 6, 1500); floor(1500, '#6A3A1E', '#3A2010'); }
function furnace(x, y, t) { rr(x - 190, y - 420, 380, 420, 40, '#6A4A3A', INK, 8); const fl = .8 + .2 * Math.sin(t * 17) * Math.sin(t * 5); const g = ctx.createRadialGradient(x, y - 190, 10, x, y - 190, 260); g.addColorStop(0, `rgba(255,240,160,${fl})`); g.addColorStop(.4, 'rgba(255,140,40,.7)'); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g; ctx.fillRect(x - 300, y - 450, 600, 520); rr(x - 100, y - 270, 200, 160, 80, `rgba(255,${180 + 50 * fl},90,1)`, INK, 8); }
function scene(t) {
  if (t < T[1] - .1) { night(t); const sw = Math.sin(t * 2.2) * .12; ctx.save(); ctx.translate(540, 560); ctx.rotate(sw); ctx.strokeStyle = '#D8C070'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(0, 60); ctx.stroke(); ctx.restore();
    const bx = 540 + Math.sin(sw) * 440, by = 560 + Math.cos(sw) * 440; ctx.save(); const gl = ctx.createRadialGradient(bx, by, 50, bx, by, 520); gl.addColorStop(0, 'rgba(255,120,120,.35)'); gl.addColorStop(1, 'rgba(255,120,120,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 300, W, 1300); ctx.restore();
    ball(bx, by, 290 + 10 * Math.sin(t * 3), '#E0303E', 1, { rot: -sw, band: true }); snowfall(t, 80, .7);
    title(t, -.3, 'СКОЛЬКО ЛЕТ', 'ЁЛОЧНОМУ ШАРУ?', 300, { pa: 112, pb: 96 });
    [['50?', 210, 1.0], ['180?', 540, 1.4], ['1 000?', 870, 1.8]].forEach(([s, x, t0]) => { const k = pop(t, t0); if (!k) return; ctx.save(); ctx.translate(x, 1520); ctx.scale(k, k); rr(-140, -70, 280, 140, 36, CREAM, INK, 9); txt(s, 0, 4, 64, INK); ctx.restore(); });
    sub(t, 2.3, E(0), 'ПИШИ ЧИСЛО ДО ОТВЕТА', [1], 1760, 70); return; }
  if (t < T[2] - .1) { room(t); bigTree(540, 1560, 1.0); const it = [[apple, 0], [nut, 1], [cookie, 2], [apple, 3], [nut, 4], [cookie, 5], [apple, 6], [nut, 7]];
    it.forEach(([f, i]) => { const [dx, dy] = SPOTS[i]; f(540 + dx, 1560 + dy + 40, i % 3 === 0 ? 48 : 40, pop(t, T[1] + .2 + i * .18)); });
    chip(540, 170, 'ГЕРМАНИЯ · XIX ВЕК', pop(t, T[1]), CREAM, 54); title(t, T[1] + .1, 'РАНЬШЕ НА ЁЛКУ', 'ВЕШАЛИ ЕДУ', 330, { pa: 92, pb: 92 });
    [['ЯБЛОКИ', 220, 1.6], ['ОРЕХИ', 540, 2.0], ['СЛАДОСТИ', 860, 2.4]].forEach(([s, x, t0]) => chip(x, 1700, s, pop(t, T[1] + t0), AMBER, 46)); return; }
  if (t < T[3] - .1) { room(t); furnace(820, 1500, t); const p = seg(t, T[2] + .3, E(2)); const m = man(330, 1640, 210, t, { col: '#3A5A8A', expr: 'flat', look: 1, arms: [1.75, 1.45], beard: true });
    const px = m.handF[0], py = m.handF[1]; ctx.strokeStyle = '#7A7A80'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(m.head[0] + 60, m.head[1] + 40); ctx.lineTo(px + 260, py - 10); ctx.stroke();
    const r = lerp(20, 120, eo(p)); const g = ctx.createRadialGradient(px + 260 + r, py - 10, 5, px + 260 + r, py - 10, r); g.addColorStop(0, '#FFF6C0'); g.addColorStop(.6, '#FFB040'); g.addColorStop(1, '#E06020'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px + 260 + r, py - 10, r, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
    for (let i = 0; i < 3; i++) { const u = ((t * 1.4 + i / 3) % 1); ctx.strokeStyle = `rgba(255,255,255,${.6 * (1 - u)})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(m.head[0] + 90 + u * 120, m.head[1] + 30, 14 + u * 20, -1, 1); ctx.stroke(); }
    chip(540, 170, 'ГОРОД ЛАУША · 1847', pop(t, T[2]), CREAM, 54); title(t, T[2] + .1, 'БЕДНЫЙ СТЕКЛОДУВ', null, 320, { pa: 92 });
    bubble2(t, T[2] + 1.2, 560, 640, 'НА ЯБЛОКИ\nДЕНЕГ НЕТ…'); stamp(830, 900, 'ЛЕГЕНДА', pop(t, T[2] + 2.4), AMBER, 54, .1, INK); return; }
  if (t < T[4] - .1) { room(t); bigTree(540, 1560, 1.0); const it = [[apple, 0], [ball, 1], [nut, 2], [ball, 3], [apple, 4], [ball, 5], [nut, 6], [ball, 7]];
    it.forEach(([f, i]) => { const [dx, dy] = SPOTS[i]; const k = pop(t, T[3] + .2 + i * .2), x = 540 + dx, y = 1560 + dy + 40; if (f === ball) ball(x, y, 42, ['#E0303E', '#2A7AD8', '#E8B030', '#8A3AC8'][i % 4], k, { dark: '#1A0A20' }); else f(x, y, 46, k, true); if (k > .9 && (t * 3 + i) % 2 < .25) { ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(x - 14, y - 16, 6, 0, TAU); ctx.fill(); } });
    title(t, T[3] + .1, 'И ВЫДУЛ ИХ', 'ИЗ СТЕКЛА', 330, { pa: 104, pb: 104 }); sub(t, T[3] + 1.8, E(3), 'ЯБЛОКИ, ОРЕХИ… И ШАРЫ', [3], 1760, 80); return; }
  if (t < T[5] - .1) { sky(t, '#2A1A10', '#4A2A14', '#2A160C'); dust(t, 30, '255,220,160');
    rr(130, 470, 820, 560, 26, '#F2E2BC', INK, 10); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(540, 480); ctx.lineTo(540, 1020); ctx.stroke(); ctx.strokeStyle = 'rgba(80,60,40,.35)'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { for (const x0 of [170, 580]) { ctx.beginPath(); ctx.moveTo(x0, 540 + i * 52); ctx.lineTo(x0 + 330, 540 + i * 52); ctx.stroke(); } }
    const w1 = seg(t, T[4] + .4, T[4] + 1.4); ctx.save(); ctx.beginPath(); ctx.rect(570, 560, 360 * w1, 240); ctx.clip(); txt(String(REC), 750, 610, 70, '#7A2A10'); txt(`${DOZ} ДЮЖИН`, 750, 700, 58, INK); txt('ШАРОВ', 750, 770, 58, INK); ctx.restore();
    chip(540, 170, 'КНИГА ЗАКАЗОВ', pop(t, T[4]), CREAM, 56); title(t, T[4] + .1, 'ПЕРВАЯ ЗАПИСЬ', null, 330, { pa: 96 });
    const n = Math.min(DOZ * 12, Math.floor(seg(t, T[4] + 1.5, T[4] + 3.6) * DOZ * 12)); for (let i = 0; i < n; i++) { const c = i % 12, rw = Math.floor(i / 12); ball(160 + c * 69, 1110 + rw * 76, 26, ['#E0303E', '#2A7AD8', '#E8B030'][rw % 3], 1, { dark: '#1A0A20' }); }
    if (n > 0) chip(540, 1640, `${DOZ} × 12 = ${n}`, 1, AMBER, 64); return; }
  if (t < T[6] - .1) { night(t); snowfall(t, 60, .6); chip(540, 150, 'ОТВЕТ', pop(t, T[5]), RED, 60); const n = Math.round(AGE * eo(seg(t, T[5] + .2, T[5] + 1.4))); title(t, T[5] + .1, `${n}`, 'ЛЕТ', 400, { pa: 220, pb: 120, ca: AMBER, cb: CREAM });
    const k = eo(seg(t, T[5] + 1.5, T[5] + 2.6)), Y = 800; ctx.strokeStyle = CREAM; ctx.lineWidth = 12; ctx.lineCap = 'round'; if (k > 0) { ctx.beginPath(); ctx.moveTo(160, Y); ctx.lineTo(lerp(160, 920, k), Y); ctx.stroke(); }
    const b0 = pop(t, T[5] + 1.5); ball(160, Y, 60, '#E0303E', b0, { dark: '#3A0A10' }); if (b0) txt(String(REC), 160, Y + 120, 56, CREAM, { stroke: INK }); if (k > .95) { ball(920, Y, 60, '#2A7AD8', 1, { dark: '#0A1A3A' }); txt(String(NOW), 920, Y + 120, 56, AMBER, { stroke: INK }); }
    ball(540, 1440 + 10 * Math.sin(t * 2), 150, '#E0303E', pop(t, T[5] + .3), { band: true, rot: .1 * Math.sin(t * 1.5) });
    stamp(540, 1100, 'СТАРШЕ ЭЙФЕЛЕВОЙ БАШНИ НА ' + (EIF - REC) + ' ' + yrs(EIF - REC), pop(t, T[5] + 2.8), AMBER, 44, -.04, INK); return; }
  night(t); snowfall(t, 70, .7); bigTree(540, 1560, .95); [[0, '#E0303E'], [1, '#E8B030'], [2, '#2A7AD8'], [3, '#E0303E'], [4, '#8A3AC8'], [5, '#2A7AD8'], [6, '#E8B030'], [7, '#E0303E']].forEach(([i, c]) => { const [dx, dy] = SPOTS[i]; ball(540 + dx * .95, 1560 + (dy + 40) * .95, 40, c, 1, { dark: '#1A0A20' }); });
  title(t, T[6], 'А ТЫ', 'УГАДАЛ?', 330, { pa: 120, pb: 150 }); sub(t, T[6] + .4, DUR, 'ПИШИ СВОЁ ЧИСЛО ↓', [2], 1760, 90);
}
function bubble2(t, t0, x, y, s) { const k = pop(t, t0); if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const L = s.split('\n'); rr(-250, -100, 500, 200, 40, '#FFF8EA', INK, 8); ctx.fillStyle = '#FFF8EA'; ctx.beginPath(); ctx.moveTo(-160, 94); ctx.lineTo(-210, 190); ctx.lineTo(-90, 94); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-160, 100); ctx.lineTo(-210, 190); ctx.lineTo(-90, 100); ctx.stroke(); L.forEach((l, i) => txt(l, 0, (i - (L.length - 1) / 2) * 62, 52, INK)); ctx.restore(); }
const { EV: E0, ev } = baseEvents(LINES, T); const EV = E0.filter(e => e.type !== 'voice');
ev(.02, 'whoosh'); ev(.05, 'ding'); [1.0, 1.4, 1.8].forEach(x => ev(x, 'pop')); for (let i = 0; i < 8; i++) ev(T[1] + .2 + i * .18, 'pop'); ev(T[2] + .4, 'whoosh'); ev(T[2] + 1.2, 'pop'); ev(T[2] + 2.4, 'stamp');
for (let i = 0; i < 8; i++) ev(T[3] + .2 + i * .2, i % 2 ? 'ding' : 'pop'); ev(T[4] + .4, 'type'); for (let i = 0; i < 12; i++) ev(T[4] + 1.5 + i * .17, 'tick'); for (let i = 0; i < 10; i++) ev(T[5] + .2 + i * .12, 'tick'); ev(T[5] + 1.4, 'correct'); ev(T[5] + 2.8, 'stamp'); ev(T[6] + .4, 'pop');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render; boot2(render);
function boot2(r) { Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { r(0); window.READY = true; }); }
