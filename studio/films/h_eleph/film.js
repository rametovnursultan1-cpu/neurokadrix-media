// History reel (voice, RU): Hannibal's elephants, 218–217 BC. Polybius 3.42: 37 elephants; Rhone crossed on rafts (3.46); after the Alps the elephants were "in a miserable condition from hunger"; victory at the Trebia (Dec 218); Livy: in the cold "nearly all the elephants perished"; Polybius 3.79: in spring 217 Hannibal crossed the marshes "on the sole remaining elephant". Answer: 1.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const GREY = '#9AA0B4', GREY2 = '#767C92', ICE = '#BFE4FF';
const HAN = { col: '#B8452A', sash: AMBER, helmet: true, beard: true };
// elephant: x,y ground centre, s scale (1 ≈ 380 px long), ph gait
function eleph(x, y, s, t, o = {}) { const ph = o.ph, b = ph !== undefined ? Math.sin(ph * 2) * 6 : Math.sin(t * 1.5) * 3, d = o.dir ?? 1, col = o.col ?? GREY; ctx.save(); ctx.translate(x, y); ctx.scale(s * d, s); ctx.globalAlpha = o.alpha ?? 1;
  for (let k = 0; k < 4; k++) { const lx = [-110, -70, 80, 115][k], a = ph !== undefined ? Math.sin(ph + k * 1.6) * .35 : 0; ctx.fillStyle = k % 2 ? GREY2 : col; ctx.save(); ctx.translate(lx, -150 + b); ctx.rotate(-a); ctx.beginPath(); ctx.roundRect(-30, 0, 60, 150, 20); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = GREY2; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-180, -230 + b); ctx.quadraticCurveTo(-215, -180, -205, -140 + Math.sin(t * 3) * 8); ctx.stroke();
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, -240 + b, 190, 120, 0, 0, TAU); ctx.fill(); ctx.stroke();
  if (o.blanket) { ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-90, -350 + b); ctx.lineTo(70, -350 + b); ctx.lineTo(90, -200 + b); ctx.lineTo(-110, -200 + b); ctx.closePath(); ctx.fill(); ctx.strokeStyle = AMBER; ctx.lineWidth = 10; ctx.stroke(); }
  // head
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(200, -290 + b, 100, 0, TAU); ctx.fill(); ctx.stroke();
  // trunk
  const sw = Math.sin(t * 2.5 + x * .01) * .3; ctx.strokeStyle = INK; ctx.lineWidth = 58; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(270, -260 + b); ctx.quadraticCurveTo(330, -170 + b, 300 + sw * 60, -80 + b); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 42; ctx.stroke();
  // tusk
  ctx.strokeStyle = '#FFF6E2'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(250, -230 + b); ctx.quadraticCurveTo(300, -200 + b, 330, -230 + b); ctx.stroke();
  // ear
  ctx.fillStyle = GREY2; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(150, -280 + b + Math.sin(t * 3) * 4, 70, 95, -.2, 0, TAU); ctx.fill(); ctx.stroke();
  // eye
  const sad = o.sad; ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.ellipse(245, -320 + b, 20, 22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(250, -316 + b, 10, 0, TAU); ctx.fill(); if (sad) { ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(222, -352 + b); ctx.lineTo(268, -340 + b); ctx.stroke(); }
  if (o.snow) { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(-20, -350 + b, 150, 26, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(190, -385 + b, 60, 16, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); return { back: [x - 20 * s * d, y + (-360 + b) * s] }; }
function snowfall(t, n = 90, sp = 160) { for (let i = 0; i < n; i++) { const x = (hash(i) * W + t * 30 + Math.sin(t + i) * 20) % W, y = (hash(i * 3) * H + t * sp * (.6 + .6 * hash(i * 5))) % H; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(x, y, 4 + 5 * hash(i * 7), 0, TAU); ctx.fill(); } }
function alps(t) { sky(t, '#3A5A8A', '#8AAAD0', '#DDE8F4'); ctx.fillStyle = '#5A6E92'; ctx.beginPath(); ctx.moveTo(-80, 1100); [[100, 520], [300, 820], [520, 380], [760, 760], [960, 470], [1160, 900]].forEach(p => ctx.lineTo(...p)); ctx.lineTo(1160, 1100); ctx.fill(); ctx.fillStyle = '#F4F8FF'; for (const [x, y] of [[100, 520], [520, 380], [960, 470]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 90, y + 140); ctx.lineTo(x - 30, y + 110); ctx.lineTo(x + 10, y + 150); ctx.lineTo(x + 90, y + 140); ctx.closePath(); ctx.fill(); } }
function counter(x, y, n, k = 1, label = 'СЛОНОВ') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-210, -95, 420, 190, 36); ctx.fill(); ctx.strokeStyle = ICE; ctx.lineWidth = 8; ctx.stroke(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = CREAM; ctx.font = '900 40px Montserrat'; ctx.fillText(label, 0, -52); ctx.fillStyle = AMBER; ctx.font = '900 110px Montserrat'; ctx.fillText(String(n), 0, 30); ctx.restore(); }
// map points (1080x1920 frame): Carthage, Spain, Alps, Rome
const MP = [[250, 1080], [560, 820], [760, 1080]]; const CARTH = [620, 1500];
function mapScene(t, u) { sky(t, '#1A2A48', '#2A3E64', '#3A527A'); ctx.fillStyle = '#5AA0D0'; ctx.beginPath(); ctx.roundRect(60, 620, 960, 1000, 40); ctx.fill(); ctx.fillStyle = '#E2C88A'; ctx.beginPath(); ctx.moveTo(60, 1400); ctx.lineTo(1020, 1380); ctx.lineTo(1020, 1620); ctx.lineTo(60, 1620); ctx.fill();
  ctx.beginPath(); ctx.moveTo(60, 900); ctx.lineTo(380, 940); ctx.lineTo(420, 1200); ctx.lineTo(150, 1240); ctx.lineTo(60, 1180); ctx.fill(); ctx.beginPath(); ctx.moveTo(380, 640); ctx.lineTo(1020, 640); ctx.lineTo(1020, 900); ctx.lineTo(820, 880); ctx.lineTo(900, 1200); ctx.lineTo(820, 1220); ctx.lineTo(700, 940); ctx.lineTo(480, 900); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F4F8FF'; for (let i = 0; i < 5; i++) { const x = 480 + i * 55, y = 800 + 20 * hash(i); ctx.beginPath(); ctx.moveTo(x - 34, y + 30); ctx.lineTo(x, y - 30); ctx.lineTo(x + 34, y + 30); ctx.fill(); }
  const n = MP.length - 1, upto = u * n; ctx.strokeStyle = RED; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.setLineDash([28, 16]); ctx.beginPath(); ctx.moveTo(...MP[0]); for (let i = 1; i <= n; i++) { if (i - 1 >= upto) break; const f = clamp(upto - (i - 1)); ctx.lineTo(lerp(MP[i - 1][0], MP[i][0], f), lerp(MP[i - 1][1], MP[i][1], f)); } ctx.stroke(); ctx.setLineDash([]);
  const i = Math.min(n - 1, Math.floor(clamp(u) * n)), f = clamp(u) * n - i; return [lerp(MP[i][0], MP[i + 1][0], f), lerp(MP[i][1], MP[i + 1][1], f)]; }
function city(x, y, name, k, col = CREAM) { if (k <= 0) return; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y, 20 * k, 0, TAU); ctx.fill(); ctx.fillStyle = AMBER; ctx.beginPath(); ctx.arc(x, y, 11 * k, 0, TAU); ctx.fill(); chip(x, y - 64, name, k, col, 38); }
function scene(t) {
  // 0 hook — column of elephants in the Alps
  if (t < T[1] - .1) { alps(t); floor(1180, '#E8F0FA', '#B8C8DC'); for (let i = 3; i >= 0; i--) eleph(((i * 330 + t * 70) % 1500) - 260, 1240 + i * 150, .55 + i * .12, t, { ph: t * 4 + i, snow: true });
    snowfall(t); title(t, -.5, '37 СЛОНОВ', 'ЧЕРЕЗ АЛЬПЫ', 250, { pa: 140, pb: 104, ca: AMBER }); chip(540, 450, 'СКОЛЬКО ДОЖИВЁТ ДО ВЕСНЫ?', pop(t, .2), CREAM, 44);
    chip(220, 1690, '30?', pop(t, .6), CREAM, 70); chip(540, 1690, '10?', pop(t, 1.0), CREAM, 70); chip(860, 1690, '1?', pop(t, 1.4), CREAM, 70); sub(t, -.3, E(0), 'НАЗОВИ ЧИСЛО', [1], 1840, 90); return; }
  // 1 map: Carthage → Spain → Alps → Rome; Hannibal
  if (t < T[2] - .1) { const d = DURS[1], u = eio(seg(t, T[1] + d * .35, E(1))); const [px, py] = mapScene(t, u); eleph(px - 40, py + 20, .22, t, { ph: t * 6 });
    city(...CARTH, 'КАРФАГЕН', pop(t, T[1] + .2)); city(...MP[0], 'ИСПАНИЯ', pop(t, T[1] + d * .2)); city(...MP[2], 'РИМ', pop(t, T[1] + d * .3), AMBER); chip(560, 740, 'АЛЬПЫ', pop(t, T[1] + d * .6), ICE, 36);
    chip(540, 260, '218 Г. ДО Н. Э.', pop(t, T[1] + .1), AMBER, 64); chip(540, 420, 'ПОЛКОВОДЕЦ КАРФАГЕНА', pop(t, T[1] + d * .15), CREAM, 44); sub(t, T[1] + .1, E(1), 'ГАННИБАЛ ИДЁТ НА РИМ', [0], 1800, 80); return; }
  // 2 Rhone, rafts
  if (t < T[3] - .1) { const d = DURS[2]; sky(t, '#5AA0D8', '#9ACCEE', '#E8F2E0'); floor(1000, '#5A9A4A', '#3A7A3A'); ctx.fillStyle = '#3A80C0'; ctx.fillRect(-80, 1150, W + 160, 600);
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 6; for (let i = 0; i < 14; i++) { const x = ((hash(i) * W + t * 80) % (W + 200)) - 100, y = 1200 + hash(i * 3) * 500; ctx.beginPath(); ctx.arc(x, y, 30, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    const rx = lerp(-150, 560, eo(seg(t, T[2] + .2, E(2)))), ry = 1480 + Math.sin(t * 2) * 10; ctx.fillStyle = '#8A5A2A'; ctx.fillRect(rx - 260, ry - 10, 520, 50); ctx.fillStyle = '#6A4020'; for (let i = 0; i < 6; i++) ctx.fillRect(rx - 250 + i * 88, ry - 10, 10, 50);
    eleph(rx - 20, ry, .8, t, { sad: true }); man(rx + 220, ry, 150, t, { col: '#B8452A', expr: 'worried', arms: [1.2, .3], look: -1, dir: -1 });
    counter(540, 330, 37, pop(t, T[2] + .1), 'БОЕВЫХ СЛОНОВ'); chip(540, 560, 'НА ПЛОТАХ', pop(t, T[2] + d * .55), AMBER, 50); sub(t, T[2] + .1, E(2), 'РЕКА РОНА', [1], 1840, 100); return; }
  // 3 Alps: snow, narrow path, cliff, hunger
  if (t < T[4] - .1) { const d = DURS[3]; alps(t); ctx.fillStyle = '#E8F0FA'; ctx.beginPath(); ctx.moveTo(-80, 1300); ctx.lineTo(W + 80, 1150); ctx.lineTo(W + 80, 1260); ctx.lineTo(-80, 1420); ctx.fill(); ctx.fillStyle = '#4A5A78'; ctx.beginPath(); ctx.moveTo(-80, 1420); ctx.lineTo(W + 80, 1260); ctx.lineTo(W + 80, H + 80); ctx.lineTo(-80, H + 80); ctx.fill();
    const u = seg(t, T[3], E(3)); eleph(lerp(220, 700, u), 1350 - lerp(220, 700, u) * .14, .85, t, { ph: t * 3, snow: true, sad: u > .5 }); snowfall(t, 120, 260);
    chip(240, 650, 'СНЕГ', pop(t, T[3] + d * .15), ICE, 56); chip(820, 760, 'УЗКИЕ ТРОПЫ', pop(t, T[3] + d * .3), CREAM, 46); chip(300, 1580, 'ОБРЫВЫ', pop(t, T[3] + d * .45), RED, 56); chip(780, 1700, 'ГОЛОД', pop(t, T[3] + d * .65), AMBER, 64);
    title(t, T[3] + .1, 'АЛЬПЫ', null, 280, { pa: 160, ca: CREAM }); sub(t, T[3] + .1, E(3), 'СЛОНЫ ГОЛОДАЮТ', [1], 1850, 92); return; }
  // 4 Trebia victory → winter
  if (t < T[5] - .1) { const d = DURS[4], w = seg(t, T[4] + d * .55, T[4] + d * .8); sky(t, w > .5 ? '#2A3A5A' : '#6A9AD0', w > .5 ? '#5A6A8A' : '#B8D4EE', w > .5 ? '#9AA8C0' : '#E8E0C0'); floor(1300, w > .5 ? '#DDE6F2' : '#8AB060', w > .5 ? '#A8B8CC' : '#5A8040');
    ctx.fillStyle = '#4A8AC8'; ctx.fillRect(-80, 1230, W + 160, 60); const ch = eo(seg(t, T[4] + .2, T[4] + d * .5)); eleph(lerp(-40, 250, ch), 1650, .85, t, { ph: t * 6, blanket: true, snow: w > .5 });
    for (let i = 0; i < 4; i++) { const k = seg(t, T[4] + d * (.3 + i * .05), T[4] + d * (.45 + i * .05)); man(660 + i * 105 + k * 450, 1540 + (i % 2) * 110, 135, t, { col: '#C0302A', helmet: true, shield: true, expr: 'o', arms: [1.2, -.2], dir: -1, walk: k > 0 && k < 1 ? t * 9 : undefined }); }
    chip(540, 300, 'ПОБЕДА У ТРЕБИИ', pop(t, T[4] + d * .2), AMBER, 60); if (w > 0) { snowfall(t, Math.round(120 * w), 220); title(t, T[4] + d * .6, 'НО НАСТУПАЕТ', 'ЗИМА', 560, { pa: 96, pb: 150, cb: ICE }); }
    sub(t, T[4] + .1, E(4), w > .5 ? 'ХОЛОД' : 'РИМЛЯНЕ РАЗБИТЫ', [0], 1850, 92); return; }
  // 5 elephants die one by one, last one through the marshes
  if (t < T[6] - .1) { const d = DURS[5], m = t > T[5] + d * .5;
    if (!m) { sky(t, '#1A2438', '#3A4A68', '#6A7A98'); floor(1250, '#DDE6F2', '#A8B8CC'); snowfall(t, 140, 240); const u = seg(t, T[5] + .3, T[5] + d * .45);
      for (let i = 0; i < 37; i++) { const c = i % 6, r = Math.floor(i / 6), alive = i === 17 || i / 37 > u; eleph(140 + c * 160, 560 + r * 190, .25, t, { alpha: alive ? 1 : .18, col: alive ? GREY : '#5A6070' }); }
      title(t, T[5] + .1, 'ОДИН', 'ЗА ДРУГИМ', 330, { pa: 120, pb: 100, ca: ICE }); }
    else { sky(t, '#6A8A6A', '#9AB89A', '#C8D8B0'); floor(1250, '#5A7A4A', '#2A4A2A'); for (let i = 0; i < 26; i++) { ctx.strokeStyle = '#3A6A3A'; ctx.lineWidth = 8; const x = hash(i) * W, y = 1300 + hash(i * 3) * 600; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y - 90); ctx.moveTo(x, y); ctx.lineTo(x + 18, y - 80); ctx.stroke(); }
      ctx.fillStyle = 'rgba(70,110,90,.75)'; ctx.fillRect(-80, 1560, W + 160, 400); const p = eleph(500 + Math.sin(t) * 20, 1700, 1.0, t, { ph: t * 2.5, blanket: true }); man(p.back[0], p.back[1] + 10, 170, t, { ...HAN, expr: 'flat', arms: [1.4, .4], look: 1 });
      chip(540, 300, 'ВЕСНА · БОЛОТА', pop(t, T[5] + d * .52), '#8AE08A', 56); chip(540, 460, 'ПОСЛЕДНИЙ СЛОН', pop(t, T[5] + d * .7), AMBER, 52); }
    sub(t, T[5] + .1, E(5), m ? 'ВЕРХОМ НА ПОСЛЕДНЕМ' : 'ГИБНУТ ОТ ХОЛОДА', [m ? 2 : 0], 1850, 88); return; }
  // 6 reveal
  sky(t, '#F2A65A', '#F8C88A', '#FFE8B8'); sun(540, 760, 260, '#FFF0C0'); floor(1450, '#8AB060', '#5A8040'); const k = pop(t, T[6] + .1); if (k > 0) { ctx.save(); ctx.translate(540, 700); ctx.scale(k, k); ctx.font = '900 420px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 40; ctx.strokeText('1', 0, 0); ctx.fillStyle = AMBER; ctx.fillText('1', 0, 0); ctx.restore(); }
  eleph(500, 1520, .9, t, { blanket: true }); chip(540, 250, 'ИЗ 37 — ОДИН!', pop(t, T[6] + .6), RED, 66); title(t, T[6] + DURS[6] * .5, 'А КАКОЕ ЧИСЛО', 'НАЗВАЛ ТЫ?', 1660, { pa: 84, pb: 104 }); sub(t, T[6] + DURS[6] * .62, DUR, 'ПИШИ В КОММЕНТАХ ↓', [0], 1850, 76);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); ctx.globalAlpha = 1; vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(.6, 'pop'); ev(1.0, 'pop'); ev(1.4, 'pop'); ev(T[1] + DURS[1] * .35, 'scan'); for (let i = 0; i < 4; i++) ev(T[3] + DURS[3] * (.15 + i * .16), 'pop'); for (let i = 0; i < 8; i++) ev(T[4] + .3 + i * .35, 'step'); for (let i = 0; i < 10; i++) ev(T[5] + .4 + i * .2, 'tick'); ev(T[6] + .1, 'stamp'); ev(T[6] + .6, 'correct');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
