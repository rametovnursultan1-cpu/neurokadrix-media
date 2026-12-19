// History reel (voice, RU): mammoths vs pyramids. Great Pyramid of Khufu ≈2560 BC; Wrangel Island cut off by rising sea ≈12 000 years ago with a small mammoth population; the last Wrangel mammoths died out ≈4 000 years ago (≈2000 BC) — centuries after Giza (worldatlas.com; Business Insider 2019 on the Arppe et al. study). Answer: ПРАВДА.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const FUR = '#7A4A2A', FUR2 = '#5A3218', ICE = '#BFE4FF', SAND = '#E8B86A', GREEN = '#6ED27A';
// mammoth: x,y ground centre, s scale (1 ≈ 420 px long)
function mammoth(x, y, s, t, o = {}) { const ph = o.ph, b = ph !== undefined ? Math.sin(ph * 2) * 6 : Math.sin(t * 1.4 + x) * 3, d = o.dir ?? 1; ctx.save(); ctx.translate(x, y); ctx.scale(s * d, s); ctx.globalAlpha = o.alpha ?? 1;
  for (let k = 0; k < 4; k++) { const lx = [-120, -75, 70, 110][k], a = ph !== undefined ? Math.sin(ph + k * 1.6) * .35 : 0; ctx.fillStyle = k % 2 ? FUR2 : FUR; ctx.save(); ctx.translate(lx, -150 + b); ctx.rotate(-a); ctx.beginPath(); ctx.roundRect(-34, 0, 68, 150, 22); ctx.fill(); ctx.restore(); }
  // body + hump
  ctx.fillStyle = FUR; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-200, -160 + b); ctx.quadraticCurveTo(-220, -330 + b, -60, -360 + b); ctx.quadraticCurveTo(80, -420 + b, 170, -330 + b); ctx.lineTo(200, -180 + b); ctx.quadraticCurveTo(0, -120 + b, -200, -160 + b); ctx.closePath(); ctx.fill(); ctx.stroke();
  // fur strands
  ctx.strokeStyle = FUR2; ctx.lineWidth = 7; for (let i = 0; i < 14; i++) { const fx = -180 + i * 27, fy = -175 + b + Math.sin(i) * 6; ctx.beginPath(); ctx.moveTo(fx, fy - 30); ctx.lineTo(fx + 6 + Math.sin(t * 3 + i) * 4, fy + 34); ctx.stroke(); }
  if (o.snow) { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(-40, -370 + b, 120, 22, -.1, 0, TAU); ctx.fill(); }
  // head (domed)
  ctx.fillStyle = FUR; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(215, -320 + b, 95, 110, .2, 0, TAU); ctx.fill(); ctx.stroke();
  // trunk
  const sw = Math.sin(t * 2.2 + x * .01) * .3; ctx.strokeStyle = INK; ctx.lineWidth = 56; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(275, -280 + b); ctx.quadraticCurveTo(320, -170 + b, 290 + sw * 50, -70 + b); ctx.stroke(); ctx.strokeStyle = FUR2; ctx.lineWidth = 40; ctx.stroke();
  // long curved tusks
  ctx.strokeStyle = INK; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(255, -245 + b); ctx.bezierCurveTo(330, -150 + b, 430, -190 + b, 400, -300 + b); ctx.stroke(); ctx.strokeStyle = '#FFF4DC'; ctx.lineWidth = 15; ctx.stroke();
  // ear + eye
  ctx.fillStyle = FUR2; ctx.beginPath(); ctx.ellipse(160, -300 + b, 34, 46, -.2, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.ellipse(250, -345 + b, 18, 20, 0, 0, TAU); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(255, -342 + b, 9, 0, TAU); ctx.fill();
  if (o.sad) { ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(228, -375 + b); ctx.lineTo(270, -364 + b); ctx.stroke(); }
  ctx.restore(); }
// pyramid growing (k 0..1 of height), base centre x,y, base half-width w
function pyramid(x, y, w, k = 1, o = {}) { const h = w * .95, rows = 9, top = Math.max(1, Math.round(rows * k));
  for (let r = 0; r < top; r++) { const y0 = y - h * r / rows, y1 = y - h * (r + 1) / rows, w0 = w * (1 - r / rows), w1 = w * (1 - (r + 1) / rows);
    ctx.fillStyle = r % 2 ? '#E0B060' : '#EBC274'; ctx.beginPath(); ctx.moveTo(x - w0, y0); ctx.lineTo(x + w0, y0); ctx.lineTo(x + w1, y1); ctx.lineTo(x - w1, y1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(120,70,20,.28)'; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + w0, y0); ctx.lineTo(x + w1, y1); ctx.lineTo(x, y1); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = INK; ctx.lineWidth = o.lw ?? 6; ctx.beginPath(); const yt = y - h * top / rows, wt = w * (1 - top / rows); ctx.moveTo(x - w, y); ctx.lineTo(x - wt, yt); ctx.lineTo(x + wt, yt); ctx.lineTo(x + w, y); ctx.stroke(); }
function snowfall(t, n = 90, sp = 160) { for (let i = 0; i < n; i++) { const x = (hash(i) * W + t * 30 + Math.sin(t + i) * 20) % W, y = (hash(i * 3) * H + t * sp * (.6 + .6 * hash(i * 5))) % H; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(x, y, 4 + 5 * hash(i * 7), 0, TAU); ctx.fill(); } }
function aurora(t, a = 1) { for (let j = 0; j < 3; j++) { ctx.strokeStyle = `rgba(${[110, 230, 160][j % 3] - j * 20},${230 - j * 30},${170 + j * 30},${.28 * a})`; ctx.lineWidth = 60 - j * 12; ctx.beginPath(); for (let x = -40; x <= W + 40; x += 40) { const y = 420 + j * 70 + Math.sin(x * .006 + t * .8 + j) * 60; x === -40 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); } }
function stamp(x, y, s, k, col = GREEN, rot = -.12) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.font = '900 150px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width + 80; ctx.fillStyle = 'rgba(18,12,20,.85)'; ctx.beginPath(); ctx.roundRect(-w / 2, -110, w, 220, 30); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.stroke(); ctx.fillStyle = col; ctx.fillText(s, 0, 8); ctx.restore(); }
function btn(x, y, s, k, col) { chip(x, y, s, k, col, 68); }
function scene(t) {
  // 0 hook — split: pyramid (top, desert) vs mammoth (bottom, snow)
  if (t < T[1] - .1) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1010); ctx.clip(); sky(t, '#F08A3A', '#F8C070', '#FFE2A8'); sun(820, 640, 90); floor(900, SAND, '#C9924A'); pyramid(430, 920, 330, 1); dust(t, 25); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, 1010, W, H); ctx.clip(); sky(t, '#1A2A4A', '#3A5A86', '#9AB8DA'); floor(1560, '#EEF4FC', '#B8C8DC'); mammoth(230 + t * 55, 1700, .95, t, { ph: t * 4, snow: true }); snowfall(t, 60, 180); ctx.restore();
    ctx.fillStyle = INK; ctx.fillRect(0, 1000, W, 20); chip(540, 1010, 'В ОДНО ВРЕМЯ?', pop(t, -.3), AMBER, 54);
    title(t, -.5, 'МАМОНТЫ', 'И ПИРАМИДЫ', 230, { pa: 140, pb: 110, ca: CREAM });
    btn(300, 1170, 'МИФ', pop(t, .5), RED); btn(780, 1170, 'ПРАВДА', pop(t, .9), GREEN); sub(t, -.3, E(0), 'РЕШИ СЕЙЧАС', [1], 1840, 96); return; }
  // 1 Egypt: pyramid grows, workers drag a block, pharaoh
  if (t < T[2] - .1) { const d = DURS[1], u = eio(seg(t, T[1] + .2, E(1) - .3)); sky(t, '#F29A4A', '#F8C880', '#FFE8B8'); sun(860, 560, 100); floor(1360, SAND, '#C9924A'); dust(t, 30);
    pyramid(560, 1370, 400, .15 + .85 * u); for (let i = 0; i < 3; i++) { const wx = lerp(-60, 230, seg(t, T[1] + i * .4, E(1))) + i * 120 - 140; man(wx, 1560 + i * 40, 120, t, { col: '#F2E6CC', expr: 'flat', arms: [1.3, 1.1], walk: t * 7 + i, dir: 1 }); }
    const bx = lerp(-60, 230, seg(t, T[1], E(1))) + 180; ctx.fillStyle = '#E0B060'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(bx, 1500, 150, 110); ctx.strokeRect(bx, 1500, 150, 110);
    man(900, 1720, 170, t, { col: '#F2E6CC', sash: '#3E6BB0', hat: 'nemes', expr: 'smile', arms: [1.6, .2], look: -1, dir: -1, talk: .3 });
    chip(540, 280, '≈ 2 500 ЛЕТ ДО Н. Э.', pop(t, T[1] + .1), AMBER, 60); chip(320, 440, 'ФАРАОН ХУФУ', pop(t, T[1] + d * .4), CREAM, 46);
    sub(t, T[1] + .1, E(1), 'ВЕЛИКАЯ ПИРАМИДА', [1], 1850, 96); return; }
  // 2 far north: Arctic map, Wrangel Island pin
  if (t < T[3] - .1) { const d = DURS[2], z = eo(seg(t, T[2], E(2))); sky(t, '#0A1830', '#14284A', '#1E3A60'); aurora(t, .8);
    ctx.save(); ctx.translate(540, 1000); ctx.scale(lerp(.8, 1.05, z), lerp(.8, 1.05, z)); ctx.translate(-540, -1000);
    ctx.fillStyle = '#2A5A8A'; ctx.beginPath(); ctx.roundRect(60, 600, 960, 960, 40); ctx.fill();
    for (let i = 0; i < 18; i++) { ctx.fillStyle = 'rgba(230,242,255,.75)'; const x = 100 + hash(i) * 880, y = 640 + hash(i * 3) * 380; ctx.beginPath(); ctx.ellipse(x + Math.sin(t * .5 + i) * 6, y, 30 + 30 * hash(i * 5), 12 + 10 * hash(i * 7), 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#C8D4E0'; ctx.beginPath(); ctx.moveTo(60, 1300); ctx.lineTo(300, 1260); ctx.lineTo(480, 1330); ctx.lineTo(700, 1280); ctx.lineTo(1020, 1340); ctx.lineTo(1020, 1560); ctx.lineTo(60, 1560); ctx.fill();
    ctx.fillStyle = '#E8F0F8'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(560, 1080, 170, 70, -.1, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
    const pk = pop(t, T[2] + d * .45); if (pk > 0) { const py = 1060 - 30 * Math.abs(Math.sin(t * 3)); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(560, py - 60, 34 * pk, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(530, py - 48); ctx.lineTo(560, py); ctx.lineTo(590, py - 48); ctx.fill(); ctx.fillStyle = CREAM; ctx.beginPath(); ctx.arc(560, py - 60, 13 * pk, 0, TAU); ctx.fill(); }
    chip(560, 880, 'ОСТРОВ ВРАНГЕЛЯ', pk, AMBER, 50); chip(540, 1460, 'ЧУКОТКА', pop(t, T[2] + d * .6), CREAM, 40);
    title(t, T[2] + .1, 'ДАЛЕКО', 'НА СЕВЕРЕ', 300, { pa: 120, pb: 110, cb: ICE }); sub(t, T[2] + .1, E(2), 'ЛЕДОВИТЫЙ ОКЕАН', [1], 1840, 96); return; }
  // 3 sea rises and cuts the island off, mammoths on it
  if (t < T[4] - .1) { const d = DURS[3], u = eio(seg(t, T[3] + d * .2, E(3) - .4)); sky(t, '#3A5A86', '#7A9AC4', '#C8D8EA');
    ctx.fillStyle = '#D8E2EC'; ctx.beginPath(); ctx.moveTo(-80, 1500); ctx.lineTo(380, 1450); ctx.lineTo(420, 1300); ctx.lineTo(1160, 1280); ctx.lineTo(1160, H + 80); ctx.lineTo(-80, H + 80); ctx.fill();
    ctx.fillStyle = '#C0CCD8'; ctx.beginPath(); ctx.moveTo(-80, 1300); ctx.lineTo(360, 1260); ctx.lineTo(380, 1450); ctx.lineTo(-80, 1500); ctx.fill();
    mammoth(150, 1290, .42, t, { snow: true }); mammoth(780, 1290, .42, t, { dir: -1 }); mammoth(610, 1300, .36, t, { ph: t * 3 });
    const wy = lerp(1620, 1330, u); ctx.fillStyle = 'rgba(40,100,170,.92)'; ctx.fillRect(-80, wy, W + 160, H); ctx.fillRect(390, lerp(1700, 1250, u), 70 + 180 * u, H);
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 6; for (let i = 0; i < 12; i++) { const x = ((hash(i) * W + t * 60) % (W + 100)) - 50, y = wy + 40 + hash(i * 3) * 300; ctx.beginPath(); ctx.arc(x, y, 26, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    chip(540, 300, '≈ 12 000 ЛЕТ НАЗАД', pop(t, T[3] + .1), AMBER, 60); chip(250, 1120, 'МАТЕРИК', pop(t, T[3] + d * .3), CREAM, 40); chip(760, 1120, 'ОСТРОВ', pop(t, T[3] + d * .3), ICE, 40);
    title(t, T[3] + d * .45, 'МОРЕ', 'ОТРЕЗАЛО', 560, { pa: 110, pb: 110, cb: ICE }); sub(t, T[3] + .1, E(3), 'ВМЕСТЕ С МАМОНТАМИ', [2], 1850, 92); return; }
  // 4 last herd on the island: night, aurora, snowfall
  if (t < T[5] - .1) { const d = DURS[4]; sky(t, '#0A1428', '#1A2C50', '#3A5480'); aurora(t, 1); floor(1450, '#E8F0FA', '#A8B8CC');
    for (let i = 0; i < 5; i++) mammoth(120 + i * 200 + Math.sin(t * .5 + i) * 20, 1480 + (i % 2) * 140, .46 + (i % 2) * .1, t, { ph: t * 2 + i * 2, snow: true, dir: i % 2 ? -1 : 1 }); snowfall(t, 110, 200);
    title(t, T[4] + .1, 'ПОСЛЕДНЕЕ', 'СТАДО', 300, { pa: 110, pb: 130, cb: AMBER }); chip(540, 520, 'НА ВСЕЙ ЗЕМЛЕ', pop(t, T[4] + d * .5), ICE, 50);
    sub(t, T[4] + .1, E(4), 'ТЫСЯЧИ ЛЕТ', [1], 1850, 100); return; }
  // 5 timeline: pyramid at −2560, mammoths end ≈ −2000
  if (t < T[6] - .1) { const d = DURS[5], u = eio(seg(t, T[5] + .3, T[5] + d * .75)); sky(t, '#1E2A44', '#2E3E62', '#46587E'); dust(t, 20);
    const X = yr => lerp(120, 960, (yr + 3000) / 1500); ctx.strokeStyle = CREAM; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(100, 1150); ctx.lineTo(980, 1150); ctx.stroke();
    for (const [yr, lab] of [[-3000, '3000'], [-2500, '2500'], [-2000, '2000'], [-1500, '1500']]) { ctx.fillStyle = CREAM; ctx.fillRect(X(yr) - 4, 1120, 8, 60); ctx.font = '900 40px Montserrat'; ctx.textAlign = 'center'; ctx.fillText(lab, X(yr), 1230); }
    ctx.font = '900 34px Montserrat'; ctx.fillStyle = '#C8D0E0'; ctx.fillText('ЛЕТ ДО Н. Э.', 540, 1290);
    // mammoth bar (alive until −2000)
    ctx.fillStyle = 'rgba(122,74,42,.9)'; ctx.fillRect(X(-3000), 1060, (X(-2000) - X(-3000)) * clamp(u * 1.4), 50);
    const pk = pop(t, T[5] + .4); if (pk) { ctx.save(); ctx.translate(X(-2560), 1060); ctx.scale(pk, pk); pyramid(0, 0, 120, 1, { lw: 4 }); ctx.restore(); chip(X(-2560), 760, 'ПИРАМИДА', pk, AMBER, 40); }
    const mk = pop(t, T[5] + d * .45); if (mk) { ctx.save(); ctx.translate(X(-2000) + 40, 1590); ctx.scale(mk, mk); mammoth(0, 0, .5, t, { sad: true }); ctx.restore(); chip(X(-2000), 1360, '≈ 4 000 ЛЕТ НАЗАД', mk, ICE, 38); }
    const bk = pop(t, T[5] + d * .7); if (bk) { ctx.strokeStyle = AMBER; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(X(-2560), 980); ctx.lineTo(X(-2000), 980); ctx.stroke(); ctx.setLineDash([]); chip((X(-2560) + X(-2000)) / 2, 920, '≈ 500 ЛЕТ', bk, AMBER, 44); }
    title(t, T[5] + .1, 'ПОСЛЕДНИЕ', 'МАМОНТЫ', 330, { pa: 110, pb: 120, cb: ICE }); sub(t, T[5] + .1, E(5), 'ПИРАМИДА УЖЕ СТОЯЛА', [2], 1850, 88); return; }
  // 6 reveal: ПРАВДА — pyramid and mammoth together
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); sky(t, '#F08A3A', '#F8C070', '#FFE2A8'); sun(380, 760, 80); floor(1300, SAND, '#C9924A'); pyramid(280, 1310, 230, 1); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); sky(t, '#1A2A4A', '#3A5A86', '#9AB8DA'); floor(1300, '#EEF4FC', '#B8C8DC'); mammoth(760, 1420, .62, t, { snow: true, dir: -1 }); snowfall(t, 40, 160); ctx.restore();
  ctx.fillStyle = INK; ctx.fillRect(530, 0, 20, H); stamp(540, 820, 'ПРАВДА!', pop(t, T[6] + .1, .45));
  chip(540, 280, 'ПИРАМИДЫ УЖЕ БЫЛИ', pop(t, T[6] + .7), AMBER, 50); chip(540, 400, 'А МАМОНТЫ ЕЩЁ ЖИЛИ', pop(t, T[6] + 1.2), ICE, 50);
  title(t, T[6] + DURS[6] * .5, 'А ТЫ ЧТО', 'ОТВЕТИЛ?', 1560, { pa: 90, pb: 110 }); sub(t, T[6] + DURS[6] * .62, DUR, 'ПИШИ: МИФ ИЛИ ПРАВДА ↓', [1, 3], 1810, 72);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); ctx.globalAlpha = 1; vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(.5, 'pop'); ev(.9, 'pop'); for (let i = 0; i < 6; i++) ev(T[1] + .4 + i * .6, 'step'); ev(T[2] + DURS[2] * .45, 'pop'); ev(T[3] + DURS[3] * .3, 'scan'); ev(T[5] + .4, 'pop'); ev(T[5] + DURS[5] * .45, 'pop'); ev(T[5] + DURS[5] * .7, 'tick'); ev(T[6] + .1, 'stamp'); ev(T[6] + .6, 'correct');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
