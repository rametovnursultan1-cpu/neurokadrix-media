// History reel (voice, RU): oldest narrative cave art. Leang Karampuang, Sulawesi (Indonesia): pig + 3 small human-like figures, dated ≥51,200 years by laser-ablation U-series of the calcite crust (Oktaviana et al., Nature, 3 Jul 2024). Previous record: Leang Tedongnge pig ≥45,500 years. Great Pyramid ≈4,580 years → 51,200 / 4,580 ≈ 11×.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const OCH = '#B5482A', OCH2 = '#D9703A', ROCK = '#6A4A36', ROCK2 = '#4A3226', CALC = 'rgba(235,240,245,';
const AGE = Math.round(51200 / 4580); // 11
// torch-lit cave wall
function wall(t, cx = 540, cy = 900, glow = 1) { ctx.fillStyle = ROCK2; ctx.fillRect(-80, -80, W + 160, H + 160);
  for (let i = 0; i < 60; i++) { const x = hash(i) * W, y = hash(i * 3) * H, r = 60 + 160 * hash(i * 5); ctx.fillStyle = `rgba(${110 + 40 * hash(i * 7)},${75 + 25 * hash(i * 9)},${55},.35)`; ctx.beginPath(); ctx.ellipse(x, y, r, r * .6, hash(i * 11) * 3, 0, TAU); ctx.fill(); }
  const f = .85 + .15 * Math.sin(t * 17) * Math.sin(t * 7.3); const g = ctx.createRadialGradient(cx, cy, 50, cx, cy, 900 * f); g.addColorStop(0, `rgba(255,190,110,${.5 * glow})`); g.addColorStop(.5, `rgba(200,120,60,${.2 * glow})`); g.addColorStop(1, 'rgba(0,0,0,.65)'); ctx.fillStyle = g; ctx.fillRect(-80, -80, W + 160, H + 160); }
function torch(x, y, t, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#5A3A1E'; ctx.fillRect(-10, 0, 20, 160);
  for (let i = 0; i < 4; i++) { const h = 90 + 30 * Math.sin(t * 13 + i * 2), w = 30 - i * 5; ctx.fillStyle = ['#E0501E', '#F08A2A', '#FFC24A', '#FFF0A0'][i]; ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(-w * .6 + Math.sin(t * 9 + i) * 8, -h * .6, Math.sin(t * 11 + i) * 6, -h + i * 14); ctx.quadraticCurveTo(w * .6, -h * .5, w, 0); ctx.closePath(); ctx.fill(); }
  ctx.restore(); }
// ochre pig painting, k = reveal 0..1 (draw-on), a = alpha
function pig(x, y, s, k = 1, a = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.fillStyle = OCH; ctx.strokeStyle = OCH; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.rect(-260, -260, 560 * k, 520); ctx.clip();
  ctx.beginPath(); ctx.ellipse(0, 0, 200, 115, -.05, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(160, -70); ctx.quadraticCurveTo(260, -60, 290, 10); ctx.lineTo(300, 40); ctx.quadraticCurveTo(250, 70, 170, 60); ctx.closePath(); ctx.fill(); // head + snout
  ctx.beginPath(); ctx.moveTo(185, -70); ctx.lineTo(205, -125); ctx.lineTo(225, -68); ctx.fill(); // ear
  ctx.lineWidth = 34; for (const lx of [-120, -70, 90, 135]) { ctx.beginPath(); ctx.moveTo(lx, 70); ctx.lineTo(lx + 8, 190); ctx.stroke(); }
  ctx.lineWidth = 10; for (let i = 0; i < 9; i++) { const bx = -150 + i * 34; ctx.beginPath(); ctx.moveTo(bx, -100 - Math.sin(i / 8 * Math.PI) * 15); ctx.lineTo(bx + 6, -140 - Math.sin(i / 8 * Math.PI) * 25); ctx.stroke(); } // bristle crest
  ctx.beginPath(); ctx.moveTo(-195, -10); ctx.quadraticCurveTo(-240, -30, -230, -70); ctx.stroke(); // tail
  ctx.fillStyle = ROCK2; ctx.beginPath(); ctx.arc(225, -20, 9, 0, TAU); ctx.fill(); // eye
  ctx.fillStyle = 'rgba(80,40,25,.35)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(-160 + hash(i) * 320, -70 + hash(i * 3) * 140, 6 + 8 * hash(i * 5), 0, TAU); ctx.fill(); } // weathering
  ctx.restore(); }
// small ochre figure with bird-like head and spear
function hunter(x, y, s, k, t, dir = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k * dir, s * k); ctx.strokeStyle = OCH2; ctx.fillStyle = OCH2; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, 30); ctx.moveTo(0, 30); ctx.lineTo(-25, 90); ctx.moveTo(0, 30); ctx.lineTo(25, 90); ctx.moveTo(0, -35); ctx.lineTo(40, -15); ctx.moveTo(0, -35); ctx.lineTo(-30, -5); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -78, 18, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(14, -86); ctx.lineTo(42, -78); ctx.lineTo(14, -70); ctx.fill(); // beak
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(40, -15); ctx.lineTo(110, -60); ctx.stroke(); ctx.restore(); }
// hand stencil (negative): spray then hand in rock colour
function hand(x, y, s, rot, a = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = a; const g = ctx.createRadialGradient(0, -20, 20, 0, -20, 150); g.addColorStop(0, 'rgba(190,70,40,.95)'); g.addColorStop(.7, 'rgba(170,60,35,.6)'); g.addColorStop(1, 'rgba(170,60,35,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -20, 150, 0, TAU); ctx.fill();
  ctx.fillStyle = '#5A3E2E'; ctx.beginPath(); ctx.ellipse(0, 20, 48, 56, 0, 0, TAU); ctx.fill(); [[-38, -40, -.35, 62], [-14, -62, -.1, 80], [12, -64, .08, 84], [36, -48, .3, 70]].forEach(([fx, fy, r, l]) => { ctx.save(); ctx.translate(fx, fy); ctx.rotate(r); ctx.beginPath(); ctx.roundRect(-11, -l / 2, 22, l, 11); ctx.fill(); ctx.restore(); }); ctx.save(); ctx.translate(-56, 22); ctx.rotate(-1); ctx.beginPath(); ctx.roundRect(-12, -30, 24, 60, 12); ctx.fill(); ctx.restore(); ctx.restore(); }
function counter(x, y, txt, k = 1, label = 'ЛЕТ', col = AMBER, px = 120) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = `900 ${px}px Montserrat`; const w = Math.max(420, ctx.measureText(txt).width + 80); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-w / 2, -100, w, 210, 36); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(txt, 0, -10); ctx.fillStyle = CREAM; ctx.font = '900 40px Montserrat'; ctx.fillText(label, 0, 70); ctx.restore(); }
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
function islands(t, u) { sky(t, '#0E3A5A', '#1E5A80', '#2A7AA0'); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 4; for (let i = 0; i < 18; i++) { const y = 500 + i * 70; ctx.beginPath(); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, y + Math.sin(x * .02 + t * 2 + i) * 8); ctx.stroke(); }
  ctx.fillStyle = '#7AA05A'; ctx.beginPath(); ctx.ellipse(160, 760, 260, 70, -.5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(300, 1180, 260, 50, .1, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(950, 1100, 140, 90, 0, 0, TAU); ctx.fill();
  // Sulawesi: K-shape
  ctx.save(); ctx.translate(640, 900); const g = .5 + .5 * Math.sin(t * 5); ctx.fillStyle = u > 0 ? `rgb(${200 + 55 * g},${170 + 30 * g},80)` : '#7AA05A'; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.strokeStyle = ctx.fillStyle;
  ctx.beginPath(); ctx.moveTo(0, -180); ctx.lineTo(-20, 160); ctx.moveTo(-10, -60); ctx.lineTo(180, -170); ctx.moveTo(-10, 0); ctx.lineTo(150, 40); ctx.moveTo(-15, 80); ctx.lineTo(110, 200); ctx.moveTo(0, -180); ctx.lineTo(120, -260); ctx.stroke(); ctx.restore(); }
function scene(t) {
  // 0 hook — painting on the wall, hand stencils, torch
  if (t < T[1] - .1) { const z = 1 + t * .02; ctx.save(); ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000); wall(t, 520 + Math.sin(t * .8) * 120, 1000); hand(260, 1420, .8, -.3); hand(900, 1380, .7, .4); hand(860, 760, .55, .2, .8); pig(540, 1050, 1.15, 1); for (const [hx, hy, d] of [[200, 880, 1], [880, 960, -1], [560, 760, 1]]) hunter(hx, hy, .9, 1, t, d); ctx.restore(); torch(90 + Math.sin(t) * 10, 1330, t, 1.3);
    title(t, -.5, 'САМЫЙ ДРЕВНИЙ', 'РИСУНОК-ИСТОРИЯ', 240, { pa: 104, pb: 92 }); chip(540, 440, 'СКОЛЬКО ЕМУ ЛЕТ?', pop(t, -.3), AMBER, 56);
    chip(190, 1560, '5 000?', pop(t, 1.0), CREAM, 54); chip(540, 1560, '20 000?', pop(t, 1.4), CREAM, 54); chip(890, 1560, '50 000?', pop(t, 1.8), CREAM, 54); sub(t, -.3, E(0), 'НАЗОВИ ЧИСЛО', [1], 1820, 96); return; }
  // 1 Indonesia, Sulawesi → cave
  if (t < T[2] - .1) { const d = DURS[1], c = t > T[1] + d * .5;
    if (!c) { islands(t, seg(t, T[1] + .3, T[1] + 1)); chip(540, 300, 'ИНДОНЕЗИЯ', pop(t, T[1] + .1), CREAM, 64); chip(820, 640, 'СУЛАВЕСИ', pop(t, T[1] + d * .2), AMBER, 54); ctx.strokeStyle = AMBER; ctx.lineWidth = 8; const r = 40 + 10 * Math.sin(t * 6); ctx.beginPath(); ctx.arc(600, 960, r, 0, TAU); ctx.stroke(); }
    else { wall(t, lerp(200, 600, seg(t, T[1] + d * .5, E(1))), 1100, .45 + .55 * seg(t, T[1] + d * .5, T[1] + d * .8)); const u = seg(t, T[1] + d * .55, E(1)); pig(560, 980, 1.0, eo(seg(t, T[1] + d * .5, T[1] + d * .8))); const m = man(lerp(-100, 230, eo(u)), 1650, 190, t, { col: '#3E7BC4', expr: 'o', arms: [2.3, -.1], look: 1, walk: u < 1 ? t * 7 : undefined }); torch(m.handF[0] - 10, m.handF[1] - 30, t, .8);
      chip(540, 300, 'ПЕЩЕРА ЛЕАНГ КАРАМПУАНГ', pop(t, T[1] + d * .5), CREAM, 42); }
    sub(t, T[1] + .1, E(1), c ? 'ДИКАЯ СВИНЬЯ' : 'ОСТРОВ СУЛАВЕСИ', [c ? 1 : 1], 1830, 96); return; }
  // 2 three figures around the pig
  if (t < T[3] - .1) { const d = DURS[2]; wall(t, 540, 980); ctx.save(); ctx.translate(540, 1000); const z = 1.1 + seg(t, T[2], E(2)) * .1; ctx.scale(z, z); ctx.translate(-540, -1000); pig(540, 1000, 1.05, 1);
    const P = [[190, 850, 1], [880, 920, -1], [560, 700, 1]]; P.forEach(([x, y, dd], i) => { const k = pop(t, T[2] + .3 + i * .55); hunter(x, y, 1.05, k, t, dd); if (k > 0) chip(x, y - 150, String(i + 1), k, AMBER, 54); }); ctx.restore();
    title(t, T[2] + d * .55, 'ОХОТА', null, 330, { pa: 150, ca: AMBER }); chip(540, 500, 'ИСТОРИЯ В КАРТИНКАХ', pop(t, T[2] + d * .7), CREAM, 46); sub(t, T[2] + .1, E(2), 'ТРИ ФИГУРКИ', [0], 1830, 96); return; }
  // 3 calcite crust + laser sample
  if (t < T[4] - .1) { const d = DURS[3]; wall(t, 600, 900); pig(540, 860, .95, 1); const cr = seg(t, T[3] + .2, T[3] + d * .35);
    ctx.fillStyle = CALC + (.35 * cr) + ')'; ctx.beginPath(); ctx.roundRect(240, 640, 640, 440, 40); ctx.fill(); for (let i = 0; i < 40 * cr; i++) { ctx.fillStyle = CALC + '.5)'; ctx.beginPath(); ctx.arc(260 + hash(i) * 600, 660 + hash(i * 3) * 400, 6 + 10 * hash(i * 5), 0, TAU); ctx.fill(); }
    chip(540, 560, 'КАМЕННАЯ КОРКА', pop(t, T[3] + d * .2), '#DDEAF2', 46);
    const lk = seg(t, T[3] + d * .45, T[3] + d * .6), m = man(830, 1620, 190, t, { col: '#F2F2F2', expr: 'smile', arms: [2.1, .2], look: -1, dir: -1 }); const hx = m.handF[0], hy = m.handF[1];
    ctx.fillStyle = '#3A4A5A'; ctx.beginPath(); ctx.roundRect(hx - 90, hy - 30, 110, 60, 12); ctx.fill(); if (lk > 0) { ctx.strokeStyle = `rgba(255,40,40,${.6 + .4 * Math.sin(t * 30)})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(hx - 90, hy); ctx.lineTo(lerp(hx - 90, 700, lk), lerp(hy, 1000, lk)); ctx.stroke(); if (lk >= 1) { for (let i = 0; i < 12; i++) { ctx.fillStyle = `rgba(255,${150 + 100 * hash(i)},80,.9)`; ctx.beginPath(); ctx.arc(700 + Math.cos(i + t * 9) * 30 * hash(i * 3), 1000 + Math.sin(i * 2 + t * 7) * 30, 5, 0, TAU); ctx.fill(); } } }
    chip(300, 1280, 'ЛАЗЕР', pop(t, T[3] + d * .5), RED, 60); chip(540, 330, 'СКОЛЬКО ЛЕТ КОРКЕ?', pop(t, T[3] + d * .7), AMBER, 52); sub(t, T[3] + .1, E(3), 'КРОШЕЧНАЯ ПРОБА', [1], 1850, 96); return; }
  // 4 previous record: 45 500
  if (t < T[5] - .1) { const d = DURS[4]; wall(t, 540, 1050, .8); pig(540, 1150, .8, eo(seg(t, T[4], T[4] + .8)), .9); const u = eo(seg(t, T[4] + d * .3, T[4] + d * .8));
    counter(540, 620, fmt(45500 * u), pop(t, T[4] + d * .25), 'ЛЕТ'); chip(540, 330, 'ПРЕЖНИЙ РЕКОРД', pop(t, T[4] + .1), CREAM, 64); chip(540, 1500, 'СОСЕДНЯЯ ПЕЩЕРА', pop(t, T[4] + d * .2), AMBER, 44); sub(t, T[4] + .1, E(4), 'СВИНЬЯ-РЕКОРДСМЕН', [0], 1830, 90); return; }
  // 5 reveal: 51 200+ and ×11 vs pyramids
  const d = DURS[5]; wall(t, 540, 800, 1.2); hand(170, 1250, .7, -.3, .7); hand(920, 1220, .6, .3, .7); const u = eo(seg(t, T[5] + .1, T[5] + d * .3));
  counter(540, 520, fmt(51200 * u) + '+', pop(t, T[5] + .1), 'ЛЕТ', AMBER, 140); chip(540, 260, 'ОТВЕТ', pop(t, T[5]), RED, 64);
  const b = eo(seg(t, T[5] + d * .32, T[5] + d * .55)); if (b > 0) { ctx.fillStyle = 'rgba(18,12,20,.75)'; ctx.beginPath(); ctx.roundRect(90, 760, 900, 560, 30); ctx.fill();
    const by = 1240, s1 = 380 * b, s2 = s1 * 4580 / 51200; ctx.fillStyle = '#E8C25A'; ctx.beginPath(); ctx.moveTo(290 - s2 * .7, by); ctx.lineTo(290, by - s2); ctx.lineTo(290 + s2 * .7, by); ctx.fill(); ctx.fillStyle = OCH; ctx.fillRect(560, by - s1, 280, s1);
    ctx.font = '900 40px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = CREAM; ctx.fillText('ПИРАМИДЫ', 290, by + 50); ctx.fillText('РИСУНОК', 700, by + 50); chip(290, by - s2 - 60, '≈4 600', b, CREAM, 38); chip(700, by - s1 - 50, '51 200+', b, AMBER, 42); }
  chip(540, 1390, `В ${AGE} РАЗ СТАРШЕ!`, pop(t, T[5] + d * .5), RED, 58); title(t, T[5] + d * .6, 'А КАКОЕ ЧИСЛО', 'НАЗВАЛ ТЫ?', 1590, { pa: 84, pb: 104 }); sub(t, T[5] + d * .7, DUR, 'ПИШИ В КОММЕНТАХ ↓', [0], 1830, 76);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); ctx.globalAlpha = 1; vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(1.0, 'pop'); ev(1.4, 'pop'); ev(1.8, 'pop'); ev(T[1] + DURS[1] * .2, 'ding'); for (let i = 0; i < 3; i++) ev(T[2] + .3 + i * .55, 'pop'); ev(T[3] + DURS[3] * .45, 'scan'); for (let i = 0; i < 8; i++) ev(T[4] + DURS[4] * .3 + i * .25, 'tick'); ev(T[5] + .1, 'stamp'); ev(T[5] + DURS[5] * .5, 'correct');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
