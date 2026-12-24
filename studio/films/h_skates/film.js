// Silent history reel: what were the first ice skates made of? -> 2, bone (usually horse leg bones).
// Formenti (Oxford) & Minetti (Milan), Biological Journal of the Linnean Society, 2007 (LiveScience, ScienceDaily, NBC): bone skates in southern Finland
// ≈ 5 000 years ago; Finland's lakes have the highest concentration of winter ice; skating saved up to 10% energy vs walking (≈1% elsewhere);
// ≈ 20 km a day in about four hours of winter light. Skating for travel, not leisure.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, hash, timeline, pop, sky, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, snowfall, wrap, baseEvents } from '../hist-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const KM = 20, SAVE = 10, AGO = 5000, WALK = 100, SKATE = WALK - SAVE;
const ICE = '#BFE6F6', ICE2 = '#7AC0E0';
function iceLake(t, y0 = 1250) { sky(t, '#0E2244', '#3A5A8A', '#9AB8D8'); for (let i = 0; i < 12; i++) { const x = i * 100 + 10, h2 = 160 + 120 * hash(i); ctx.fillStyle = '#16302A'; ctx.beginPath(); ctx.moveTo(x - 60, y0); ctx.lineTo(x, y0 - h2); ctx.lineTo(x + 60, y0); ctx.fill(); }
  const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, ICE); g.addColorStop(1, ICE2); ctx.fillStyle = g; ctx.fillRect(0, y0, W, H - y0); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { const yy = y0 + 60 + i * 80, xx = (hash(i) * W + t * 200 * (i % 2 ? 1 : .6)) % (W + 300) - 150; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 160, yy + 6); ctx.stroke(); } }
function boneSkate(x, y, s, k = 1, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.fillStyle = '#F2E6C8'; ctx.strokeStyle = INK; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-260, -20); ctx.quadraticCurveTo(-300, -70, -250, -80); ctx.quadraticCurveTo(-200, -90, -190, -40); ctx.lineTo(190, -40); ctx.quadraticCurveTo(210, -95, 260, -80); ctx.quadraticCurveTo(310, -60, 270, 0); ctx.quadraticCurveTo(300, 50, 250, 60); ctx.quadraticCurveTo(200, 60, 190, 30); ctx.lineTo(-190, 30); ctx.quadraticCurveTo(-210, 70, -255, 55); ctx.quadraticCurveTo(-300, 30, -260, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; for (const hx of [-220, 225]) { ctx.beginPath(); ctx.arc(hx, -10, 14, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = '#8A5A2A'; ctx.lineWidth = 14; for (const hx of [-220, 225]) { ctx.beginPath(); ctx.moveTo(hx, -10); ctx.quadraticCurveTo(hx + (hx < 0 ? 40 : -40), -140, hx + (hx < 0 ? 120 : -120), -150); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(160,130,90,.6)'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-150 + i * 70, -20); ctx.lineTo(-110 + i * 70, 15); ctx.stroke(); } ctx.restore(); }
function plank(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-70, -22, 140, 44, 10, '#B07A3E', INK, 5); ctx.strokeStyle = '#7A4A1E'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-60, -10 + i * 10); ctx.lineTo(60, -12 + i * 10); ctx.stroke(); } ctx.restore(); }
function blade(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-75, -14, 150, 28, 8, '#A8B0BC', INK, 5); ctx.fillStyle = '#E8EEF4'; ctx.fillRect(-65, -10, 130, 6); ctx.restore(); }
function smallBone(x, y, s) { boneSkate(x, y, s * .34, 1); }
function snowMan(x, y, s, t, ph) { const m = man(x, y, s, t, { col: '#8A4A2A', expr: 'worried', look: 1, walk: ph, hat: null }); for (let i = 0; i < 7; i++) { ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#C0CCDA'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x - s * .75 + i * s * .25, y - s * .12 + (i % 2) * s * .06, s * .22, Math.PI, TAU); ctx.fill(); ctx.stroke(); } return m; }
function scene(t) {
  if (t < T[1] - .1) { iceLake(t, 1050); const gx = 540 + Math.sin(t * 1.4) * 140; const m = man(gx, 1350, 210, t, { col: '#C83A3A', expr: 'joy', look: 1, arms: [1.6, -1.4] });
    ctx.save(); const g = ctx.createRadialGradient(gx + 20, 1350, 10, gx + 20, 1350, 170); g.addColorStop(0, 'rgba(255,230,120,.9)'); g.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = g; ctx.fillRect(gx - 180, 1180, 400, 340); ctx.restore(); txt('?', gx + 20, 1390, 110, AMBER, { stroke: INK });
    for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(255,255,255,${.6 - i * .1})`; ctx.beginPath(); ctx.ellipse(gx - Math.cos(t * 1.4) * 60 * i, 1365, 30, 8, 0, 0, TAU); ctx.fill(); }
    title(t, -.3, 'ИЗ ЧЕГО БЫЛИ', 'ПЕРВЫЕ КОНЬКИ?', 260, { pa: 104, pb: 104 });
    [['1', 'ДЕРЕВО', 190, plank, 1.0], ['2', 'КОСТЬ', 540, smallBone, 1.4], ['3', 'ЖЕЛЕЗО', 890, blade, 1.8]].forEach(([n, s, x, f, t0]) => { const k = pop(t, t0); if (!k) return; ctx.save(); ctx.translate(x, 1640); ctx.scale(k, k); rr(-150, -110, 300, 220, 36, CREAM, INK, 9); f === smallBone ? smallBone(0, -30, 1) : f(0, -40, 1); txt(s, 0, 50, 46, INK); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(-130, -100, 40, 0, TAU); ctx.fill(); txt(n, -130, -97, 50, '#FFF'); ctx.restore(); });
    sub(t, 2.3, E(0), 'ПИШИ 1, 2 ИЛИ 3', [1, 2, 3, 4], 1850, 64); return; }
  if (t < T[2] - .1) { sky(t, '#E8F0F8', '#F4F8FC', '#DCE6F0'); const n = Math.floor(eo(seg(t, T[1] + .3, T[1] + 2.6)) * 60);
    for (let i = 0; i < n; i++) { const x = 120 + hash(i * 3) * 840, y = 520 + hash(i * 7) * 1000, r = 20 + 50 * hash(i * 11); ctx.fillStyle = ICE2; ctx.strokeStyle = '#4A90B8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, r * 1.4, r * .8, hash(i) * 3, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(x - r * .3, y - r * .2, r * .4, r * .12, .3, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 25; i++) { ctx.fillStyle = '#2A5A3A'; const x = hash(i * 13) * W, y = 520 + hash(i * 17) * 1000; ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.lineTo(x, y - 40); ctx.lineTo(x + 14, y); ctx.fill(); }
    snowfall(t, 50, .9); chip(540, 150, 'ФИНЛЯНДИЯ · ≈ 5 000 ЛЕТ НАЗАД', pop(t, T[1]), CREAM, 46); title(t, T[1] + .1, 'ТЫСЯЧИ ОЗЁР', 'ЗАМЕРЗАЮТ', 330, { pa: 104, pb: 104, cb: '#7AD0FF' }); return; }
  if (t < T[3] - .1) { sky(t, '#7A8AA8', '#A8B8CC', '#C8D4E2'); snowfall(t, 140, .9); floor(1380, '#F4F8FC', '#D0DAE6');
    const p = seg(t, T[2], E(2)), x = lerp(260, 560, p); snowMan(x, 1560, 260, t, t * 3);
    for (let i = 0; i < 3; i++) { const u = (t * 1.2 + i / 3) % 1; ctx.fillStyle = `rgba(120,190,255,${1 - u})`; ctx.beginPath(); ctx.ellipse(x + 130 + i * 20, 980 + u * 120, 12, 18, 0, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(160,175,195,.6)'; ctx.beginPath(); ctx.ellipse(120 + i * 70, 1590, 30, 12, 0, 0, TAU); ctx.fill(); }
    title(t, T[2] + .1, 'ПО СНЕГУ —', 'ТЯЖЕЛО', 330, { pa: 104, pb: 120 }); chip(540, 1760, 'А ДЕНЬ ЗИМОЙ КОРОТКИЙ', pop(t, T[2] + 1.6), AMBER, 50); return; }
  if (t < T[4] - .1) { iceLake(t, 1000); const p = seg(t, T[3], E(3)), x = lerp(200, 880, eo(p)); man(x, 1400, 200, t, { col: '#C83A3A', expr: 'joy', look: 1, arms: [1.7, -1.3] });
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(60, 1415); ctx.lineTo(x - 40, 1415); ctx.stroke();
    title(t, T[3] + .1, 'НА КОНЬКАХ —', 'БЫСТРЕЕ', 300, { pa: 104, pb: 120 }); const n = Math.round(KM * eo(seg(t, T[3] + .5, T[3] + 2.6)));
    if (t > T[3] + .5) { txt('≈ ' + n + ' КМ', 540, 650, 150, AMBER, { stroke: INK }); }
    chip(540, 1760, 'ЗА СВЕТЛЫЙ ЗИМНИЙ ДЕНЬ', pop(t, T[3] + 1.6), CREAM, 50); return; }
  if (t < T[5] - .1) { sky(t, '#1A2A4A', '#24365A', '#121A30'); dust(t, 25, '200,220,255'); chip(540, 150, 'УЧЁНЫЕ ОКСФОРДА', pop(t, T[4]), CREAM, 54);
    const base = 1500, sc = 8; const k1 = eo(seg(t, T[4] + .4, T[4] + 1.3)), k2 = eo(seg(t, T[4] + .9, T[4] + 1.8));
    rr(200, base - WALK * sc * k1, 260, WALK * sc * k1, 12, '#8A9AB0', INK, 6); rr(620, base - SKATE * sc * k2, 260, SKATE * sc * k2, 12, '#7AD0FF', INK, 6);
    txt('ПЕШКОМ', 330, base + 60, 46, CREAM, { stroke: INK }); txt('КОНЬКИ', 750, base + 60, 46, AMBER, { stroke: INK }); if (k1 > .9) txt(String(WALK), 330, base - WALK * sc - 60, 60, CREAM, { stroke: INK }); if (k2 > .9) txt(String(SKATE), 750, base - SKATE * sc - 60, 60, AMBER, { stroke: INK });
    txt('СКОЛЬКО УХОДИТ СИЛ', 540, 360, 60, CREAM, { stroke: INK });
    stamp(540, 1730, 'ЭКОНОМИЯ ДО ' + SAVE + '%', pop(t, T[4] + 2.0), AMBER, 70, -.05, INK); return; }
  if (t < T[6] - .1) { iceLake(t, 1150); chip(540, 140, 'ОТВЕТ', pop(t, T[5]), RED, 60); title(t, T[5] + .1, '2 — КОСТЬ', null, 330, { pa: 150, ca: AMBER });
    boneSkate(540, 900, 1.6, pop(t, T[5] + .4), Math.sin(t * 2) * .04); chip(540, 1300, 'ЧАЩЕ — КОСТИ ЛОШАДИ', pop(t, T[5] + 1.3), CREAM, 56);
    man(540, 1800, 150, t, { col: '#C83A3A', expr: 'joy', look: .5, arms: [2.6, -2.6] }); return; }
  iceLake(t, 1150); boneSkate(540, 1350, 1.2, 1, Math.sin(t * 2) * .05); title(t, T[6], 'А ТЫ', 'УГАДАЛ?', 330, { pa: 120, pb: 150 }); sub(t, T[6] + .4, DUR, 'ПИШИ СВОЮ ЦИФРУ ↓', [2], 1760, 90);
}
const { EV: E0, ev } = baseEvents(LINES, T); const EV = E0.filter(e => e.type !== 'voice');
ev(.02, 'whoosh'); ev(.05, 'ding'); [1.0, 1.4, 1.8].forEach(x => ev(x, 'pop')); for (let i = 0; i < 12; i++) ev(T[1] + .3 + i * .19, 'pop'); ev(T[2] + 1.6, 'pop');
for (let i = 0; i < 10; i++) ev(T[3] + .5 + i * .2, 'tick'); ev(T[3] + 1.6, 'pop'); ev(T[4] + .4, 'whoosh'); ev(T[4] + .9, 'whoosh'); ev(T[4] + 2.0, 'stamp');
ev(T[5] + .3, 'correct'); ev(T[5] + 1.3, 'pop'); ev(T[6] + .4, 'pop');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
