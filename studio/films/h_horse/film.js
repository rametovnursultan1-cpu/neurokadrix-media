// History reel (voice, RU): Caligula's horse Incitatus. Suetonius, Calig. 55: soldiers kept silence round the stable the day before races; marble stall, ivory manger, purple blankets, jewelled collar, a house with slaves and furniture, dinner invitations in the horse's name; "it is said he planned to make him consul". Cassius Dio: plan never carried out. Caligula emperor 37–41 AD. Answer: MYTH (only planned, per the sources).
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, column, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const PURP = '#7A2A8A', MARBLE = '#EDE6DA', TEAL = '#2F8A7A';
const EMP = { col: PURP, sash: AMBER, laurel: true };
// cartoon horse: x,y = ground centre under body, s scale (1 ≈ 420 px long), ph gait phase (undefined = standing)
function horse(x, y, s, t, o = {}) { const ph = o.ph, col = o.col ?? '#F4F0E8', dk = o.dk ?? '#CFC6B6', b = ph !== undefined ? Math.sin(ph * 2) * 8 : Math.sin(t * 2) * 3; ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir ?? 1), s); ctx.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const lx = [-120, -90, 100, 130][k], a = ph !== undefined ? Math.sin(ph + k * 1.6) * .55 : 0; ctx.strokeStyle = k % 2 ? dk : col; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(lx, -170 + b); ctx.lineTo(lx + Math.sin(a) * 140, -14); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(lx + Math.sin(a) * 140, -10, 24, 12, 0, 0, TAU); ctx.fill(); }
  // tail
  ctx.strokeStyle = '#5A3A2A'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-180, -230 + b); ctx.quadraticCurveTo(-260, -200 + Math.sin(t * 4) * 20, -250, -100); ctx.stroke();
  // body
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, -230 + b, 200, 90, 0, 0, TAU); ctx.fill(); ctx.stroke();
  if (o.blanket) { ctx.fillStyle = PURP; ctx.beginPath(); ctx.moveTo(-110, -310 + b); ctx.lineTo(90, -310 + b); ctx.lineTo(110, -170 + b); ctx.lineTo(-130, -170 + b); ctx.closePath(); ctx.fill(); ctx.strokeStyle = AMBER; ctx.lineWidth = 10; ctx.stroke(); }
  // neck + head
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(120, -290 + b); ctx.lineTo(220, -430 + b); ctx.lineTo(290, -400 + b); ctx.lineTo(200, -200 + b); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(290, -420 + b, 105, 60, .5, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#5A3A2A'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(240, -470 + b); ctx.quadraticCurveTo(170, -400 + b, 128, -300 + b); ctx.stroke(); ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(262, -478 + b); ctx.lineTo(300, -470 + b); ctx.stroke();
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(240, -470 + b); ctx.lineTo(250, -530 + b); ctx.lineTo(272, -472 + b); ctx.fill(); ctx.stroke();
  const blink = (t + x * .001) % 3.3 < .1; ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.ellipse(285, -440 + b, 22, blink ? 3 : 24, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); if (!blink) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(292, -438 + b, 11, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(296, -443 + b, 4, 0, TAU); ctx.fill(); }
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(352, -398 + b, 7, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(330, -385 + b, 18, .3, 1.6); ctx.stroke();
  if (o.collar) { for (let i = 0; i < 7; i++) { const u = i / 6; ctx.fillStyle = ['#E0303A', '#2AB0E0', '#3AD07A', AMBER][i % 4]; ctx.beginPath(); ctx.arc(lerp(165, 245, u), lerp(-300, -255, u) + b, 15, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFF4C0'; ctx.lineWidth = 3; ctx.stroke(); } }
  if (o.laurel) { ctx.fillStyle = '#5AB04A'; for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(230 + i * 18, -480 + b + Math.abs(i - 2.5) * 6); ctx.rotate(.5 - i * .2); ctx.beginPath(); ctx.ellipse(0, 0, 18, 8, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
  ctx.restore(); return { head: [x + 290 * s * (o.dir ?? 1), y + (-420 + b) * s] }; }
function bubble(x, y, s, k = 1, col = CREAM) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = '900 64px Montserrat'; const w = ctx.measureText(s).width + 60; ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -60, w, 110, 40); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-20, 48); ctx.lineTo(-40, 100); ctx.lineTo(10, 48); ctx.fill(); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, -4); ctx.restore(); }
function stamp(x, y, s, k, col = RED, rot = -.18, px = 150) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const z = 1 + 1.5 * (1 - clamp(k)); ctx.scale(z, z); ctx.globalAlpha = clamp(k * 1.5); ctx.font = `900 ${px}px Montserrat`; const w = ctx.measureText(s).width + 80; ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.beginPath(); ctx.roundRect(-w / 2, -px * .75, w, px * 1.5, 30); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 0, 6); ctx.restore(); }
function palace(t) { sky(t, '#3A1450', '#B24A6A', '#F2A65A'); sun(880, 560, 90, '#FFE8B0'); for (let i = 0; i < 5; i++) column(140 + i * 200, 1380, 80, 700, '#F1DDB4', '#C9A97A'); ctx.fillStyle = '#F1DDB4'; ctx.fillRect(40, 650, 1000, 60); floor(1380, '#C9A97A', '#7A5A3A'); }
function stable(t, lux = 0) { sky(t, '#2A1A14', '#4A3024', '#5A3A2A'); ctx.fillStyle = '#6A4630'; for (let i = 0; i < 7; i++) ctx.fillRect(i * 170 - 20, 500, 150, 1100); ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 7; i++) ctx.fillRect(i * 170 + 120, 500, 14, 1100);
  if (lux > 0) { ctx.globalAlpha = clamp(lux); ctx.fillStyle = MARBLE; ctx.fillRect(0, 480, W, 1140); ctx.strokeStyle = 'rgba(150,140,130,.5)'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(150,140,130,.3)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(hash(i) * W, 480 + hash(i * 3) * 1100); ctx.bezierCurveTo(hash(i * 5) * W, 600 + hash(i * 7) * 900, hash(i * 9) * W, 700 + hash(i * 11) * 800, hash(i * 13) * W, 500 + hash(i * 17) * 1100); ctx.stroke(); } ctx.globalAlpha = 1; }
  floor(1600, '#B8A070', '#6A5030'); for (let i = 0; i < 30; i++) { ctx.strokeStyle = 'rgba(230,200,110,.6)'; ctx.lineWidth = 4; const x = hash(i) * W, y = 1620 + hash(i * 3) * 250; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30, y - 10); ctx.stroke(); } }
function soldier(x, y, s, t, d = 1) { return man(x, y, s, t, { col: '#B03028', helmet: true, shield: true, expr: 'flat', arms: [.9, -.1], dir: d, look: d > 0 ? .4 : -.4 }); }
function scene(t) {
  // 0 hook
  if (t < T[1] - .1) { palace(t); const z = 1 + .05 * eo(seg(t, 0, DURS[0])); ctx.save(); ctx.translate(540, 1560); ctx.scale(z, z); ctx.translate(-540, -1560); horse(470, 1560, 1.25, t, { laurel: true, blanket: true }); ctx.restore();
    title(t, -.5, 'КОНЬ', 'СТАЛ КОНСУЛОМ?', 250, { pa: 150, pb: 104, ca: AMBER }); chip(540, 450, 'РИМСКИЙ ИМПЕРАТОР И ЕГО КОНЬ', pop(t, .2), CREAM, 40);
    chip(300, 1690, 'МИФ', pop(t, .6), RED, 74); chip(780, 1690, 'ПРАВДА', pop(t, 1.0), '#5AD07A', 74); sub(t, -.3, E(0), 'ОТВЕТЬ ДО КОНЦА', [0], 1840, 84); return; }
  // 1 Rome 37 AD, Caligula
  if (t < T[2] - .1) { palace(t); const d = DURS[1]; const k = eo(seg(t, T[1], T[1] + .8)); man(540, lerp(1900, 1500, k), 330, t, { ...EMP, expr: 'smile', arms: [2.5, -.3], look: .2 });
    for (let i = 0; i < 10; i++) { const u = (t * .7 + i * .1) % 1; ctx.fillStyle = ['#E04A4A', AMBER, '#FFF'][i % 3]; ctx.beginPath(); ctx.arc(100 + i * 95, 700 + u * 900, 9, 0, TAU); ctx.fill(); }
    chip(540, 260, 'РИМ · 37 Г. Н. Э.', pop(t, T[1] + .1), AMBER, 64); chip(540, 420, 'МОЛОДОЙ ИМПЕРАТОР', pop(t, T[1] + d * .55), CREAM, 46); sub(t, T[1] + .1, E(1), 'ИМПЕРАТОР КАЛИГУЛА', [1], 1820, 88); return; }
  // 2 Incitatus: race then guarded silent stable
  if (t < T[3] - .1) { const d = DURS[2], ph2 = t > T[2] + d * .42;
    if (!ph2) { sky(t, '#4AA0E0', '#9AD0F0', '#F2E0B0'); floor(1250, '#D8B878', '#A88448'); ctx.fillStyle = '#C89A5A'; ctx.fillRect(-80, 1150, W + 160, 30); for (let i = 0; i < 12; i++) { ctx.fillStyle = ['#E04A4A', '#3E7BC4', AMBER][i % 3]; ctx.beginPath(); ctx.arc(((i * 110 - t * 300) % 1300 + 1300) % 1300 - 100, 1120, 28, 0, TAU); ctx.fill(); }
      horse(420 + Math.sin(t * 2) * 30, 1700, 1.45, t, { ph: t * 11 }); for (let i = 0; i < 8; i++) { const u = (t * 2 + i / 8) % 1; ctx.fillStyle = `rgba(200,160,100,${.6 * (1 - u)})`; ctx.beginPath(); ctx.arc(250 - u * 300, 1620 - u * 60, 20 + u * 30, 0, TAU); ctx.fill(); }
      title(t, T[2] + .1, 'ИНЦИТАТ', null, 330, { pa: 150, ca: AMBER }); chip(540, 480, 'ЛЮБИМЫЙ СКАКУН', pop(t, T[2] + .4), CREAM, 46); }
    else { sky(t, '#05081A', '#101838', '#1A2448'); for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(255,255,230,.8)'; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 3) * 700, 3, 0, TAU); ctx.fill(); } ctx.fillStyle = '#4A3424'; ctx.fillRect(260, 900, 560, 520); ctx.fillStyle = '#6A2A1A'; ctx.beginPath(); ctx.moveTo(220, 900); ctx.lineTo(540, 720); ctx.lineTo(860, 900); ctx.fill(); ctx.fillStyle = '#FFD27A'; ctx.fillRect(470, 1040, 140, 120);
      floor(1420, '#3A3A4A', '#1A1A2A'); soldier(150, 1640, 220, t, 1); soldier(930, 1640, 220, t, -1); bubble(300, 1180, 'ТСС!', pop(t, T[2] + d * .5)); chip(540, 330, 'НАКАНУНЕ СКАЧЕК', pop(t, T[2] + d * .45), AMBER, 52); for (let i = 0; i < 3; i++) { ctx.fillStyle = `rgba(255,255,255,${.5 + .5 * Math.sin(t * 3 + i)})`; ctx.font = '900 60px Montserrat'; ctx.fillText('z', 620 + i * 40, 1000 - i * 50); } }
    sub(t, T[2] + .1, E(2), ph2 ? 'НИКТО НЕ ШУМИТ' : 'СКАКУН ИНЦИТАТ', [1], 1840, 90); return; }
  // 3 luxury stable
  if (t < T[4] - .1) { const d = DURS[3], k1 = seg(t, T[3] + .2, T[3] + d * .25); stable(t, k1); const k3 = t > T[3] + d * .5, k4 = t > T[3] + d * .72;
    ctx.fillStyle = '#F6EEDC'; ctx.strokeStyle = '#B8A888'; ctx.lineWidth = 8; const mk = pop(t, T[3] + d * .3); if (mk > 0) { ctx.save(); ctx.translate(860, 1480); ctx.scale(mk, mk); ctx.beginPath(); ctx.roundRect(-150, -90, 300, 120, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#C8A84A'; ctx.beginPath(); ctx.ellipse(0, -90, 130, 24, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    horse(400, 1640, 1.1, t, { blanket: k3, collar: k4 }); const L = [['МРАМОР', 540, 640, .1], ['СЛОНОВАЯ КОСТЬ', 820, 1620, .3], ['ПУРПУР', 260, 1060, .5], ['КАМНИ', 640, 920, .72]]; for (const [s, x, y, a] of L) chip(x, y, s, pop(t, T[3] + d * a), AMBER, 48);
    if (k4) for (let i = 0; i < 5; i++) { ctx.fillStyle = `rgba(255,255,255,${.5 + .5 * Math.sin(t * 8 + i)})`; ctx.beginPath(); ctx.arc(600 + i * 25, 1300 + 20 * Math.sin(i), 6, 0, TAU); ctx.fill(); }
    title(t, T[3] + .1, 'КОНЮШНЯ', 'КАК ДВОРЕЦ', 330, { pa: 110, pb: 110 }); sub(t, T[3] + .1, E(3), 'РОСКОШЬ ДЛЯ КОНЯ', [0], 1840, 88); return; }
  // 4 house, servants, dinner invitations
  if (t < T[5] - .1) { const d = DURS[4]; sky(t, '#3A1A2A', '#6A2A3A', '#9A4A4A'); floor(1350, '#8A4A3A', '#4A2420'); ctx.fillStyle = '#F2D8A8'; ctx.fillRect(80, 500, 920, 850); ctx.fillStyle = '#C89A5A'; for (let i = 0; i < 4; i++) ctx.fillRect(140 + i * 250, 560, 160, 220);
    ctx.fillStyle = '#7A3A1A'; ctx.fillRect(220, 1320, 640, 40); ctx.fillStyle = AMBER; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(290 + i * 125, 1300, 30, Math.PI, TAU); ctx.fill(); }
    horse(700, 1720, 1.0, t, { blanket: true, collar: true }); man(170, 1720, 190, t, { col: '#F1E6D0', expr: 'smile', arms: [2.0, .2], look: 1 }); man(420, 1720, 170, t, { col: '#3E7BC4', expr: 'o', look: 1 });
    const sk = pop(t, T[4] + d * .45); if (sk > 0) { ctx.save(); ctx.translate(540, 360); ctx.rotate(-.04); ctx.scale(sk, sk); ctx.fillStyle = '#F6E2B4'; ctx.strokeStyle = '#8A5A2A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-380, -130, 760, 260, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.font = '900 46px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ПРИГЛАШЕНИЕ НА УЖИН', 0, -50); ctx.fillStyle = PURP; ctx.font = '900 58px Montserrat'; ctx.fillText('ОТ ИНЦИТАТА', 0, 40); ctx.restore(); }
    chip(540, 620, 'СВОЙ ДОМ И СЛУГИ', pop(t, T[4] + .2), AMBER, 50); sub(t, T[4] + .1, E(4), 'УЖИН ОТ ИМЕНИ КОНЯ', [3], 1850, 86); return; }
  // 5 Suetonius: planned ≠ did
  if (t < T[6] - .1) { const d = DURS[5]; palace(t); man(270, 1640, 280, t, { ...EMP, expr: 'joy', arms: [2.1, -.2], look: 1 }); horse(680, 1660, 1.0, t, { blanket: true, collar: true, laurel: true }); bubble(420, 760, 'КОНСУЛ?', pop(t, T[5] + d * .3), CREAM);
    chip(540, 250, 'ИСТОРИК СВЕТОНИЙ', pop(t, T[5] + .1), AMBER, 56); title(t, T[5] + d * .55, 'СОБИРАЛСЯ', '≠ СДЕЛАЛ', 470, { pa: 120, pb: 130, cb: RED }); sub(t, T[5] + .1, E(5), 'ТОЛЬКО ПЛАНИРОВАЛ', [1], 1840, 92); return; }
  // 6 reveal: MYTH
  palace(t); horse(470, 1560, 1.2, t, { blanket: true, collar: true }); stamp(540, 860, 'МИФ!', seg(t, T[6] + .1, T[6] + .45), RED, -.15, 190);
  chip(540, 260, 'КОНСУЛОМ НЕ СТАЛ', pop(t, T[6] + .9), AMBER, 60); title(t, T[6] + DURS[6] * .35, 'А ТЫ ЧТО', 'ОТВЕТИЛ?', 1660, { pa: 90, pb: 110 }); sub(t, T[6] + DURS[6] * .55, DUR, 'МИФ ИЛИ ПРАВДА? ПИШИ ↓', [0, 2], 1840, 76);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(.6, 'pop'); ev(1.0, 'pop'); for (let i = 0; i < 10; i++) ev(T[2] + .2 + i * .3, 'step'); ev(T[2] + DURS[2] * .5, 'pop'); for (let i = 0; i < 4; i++) ev(T[3] + DURS[3] * (.1 + i * .2), 'pop'); ev(T[4] + DURS[4] * .45, 'scan'); ev(T[5] + DURS[5] * .3, 'pop'); ev(T[5] + DURS[5] * .55, 'stamp'); ev(T[6] + .3, 'stamp'); ev(T[6] + .9, 'correct');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
