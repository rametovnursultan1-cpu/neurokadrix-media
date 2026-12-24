// Voiced New Year reel: the Christmas truce of 1914 (history.com «World War I's Christmas Truce»; Smithsonian; NatGeo).
// Christmas Eve/Day 1914, Western Front (France, Belgium), started by soldiers themselves: British sentry saw a lit tree on the German parapet,
// Germans sang «Stille Nacht», British answered in English. Exchanges: cigarettes, chocolate, sausages; pick-up football in places (tin cans / sandbags as balls).
// Fighting mostly resumed 26 Dec; in 1915 commanders ordered that it must not happen again.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, snowfall, firework, wrap, baseEvents } from '../hist-common/kit.js';
import { glow, bokeh, cam, shake, fir, GOLD, BULB } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const KHAKI = '#7A6A3A', GREY = '#5E6A6A', MUD = '#3A2A1C', MUD2 = '#22180F';
function helmet(hx, hy, s, brit) { ctx.save(); ctx.translate(hx, hy); if (brit) { ctx.fillStyle = '#5A5A30'; ctx.strokeStyle = INK; ctx.lineWidth = s * .03; ctx.beginPath(); ctx.ellipse(0, -s * .2, s * .62, s * .12, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -s * .2, s * .38, Math.PI, TAU); ctx.fill(); ctx.stroke(); }
  else { ctx.fillStyle = '#4A5452'; ctx.strokeStyle = INK; ctx.lineWidth = s * .03; rr(-s * .42, -s * .5, s * .84, s * .3, s * .1, '#4A5452', INK, s * .03); rr(-s * .44, -s * .24, s * .88, s * .08, 4, '#B83A2A', null); } ctx.restore(); }
function soldier(x, y, s, t, brit, o = {}) { const m = man(x, y, s, t, { col: brit ? KHAKI : GREY, sleeve: brit ? '#5A4E2A' : '#46504E', belt: '#3A2A1A', expr: o.expr ?? 'smile', look: o.look ?? (brit ? 1 : -1), dir: o.dir ?? (brit ? 1 : -1), arms: o.arms, walk: o.walk }); helmet(m.head[0], m.head[1], s * .46 * 2.1, brit); return m; }
function wire(y, t, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#2A2A2A'; ctx.lineWidth = 4; for (let i = 0; i < 12; i++) { const x = i * 100 - 20; ctx.beginPath(); ctx.moveTo(x, y + 40); ctx.lineTo(x, y - 60); ctx.stroke(); } ctx.lineWidth = 3; for (let r = 0; r < 3; r++) { ctx.beginPath(); for (let x = -20; x < W + 40; x += 10) ctx.lineTo(x, y - 50 + r * 30 + Math.sin(x * .11 + r) * 12); ctx.stroke(); } ctx.restore(); }
function noMansLand(t, flareT = -9) { sky(t, '#060A18', '#141A34', '#2A2436'); const fu = seg(t, flareT, flareT + 3.5); if (fu > 0 && fu < 1) { const fx = 760, fy = lerp(700, 260, eo(fu * 1.4)) + fu * fu * 200; glow(fx, fy, 900, 'rgba(255,240,200,A)', .5 * (1 - fu)); ctx.fillStyle = '#FFF6D8'; ctx.beginPath(); ctx.arc(fx, fy, 14, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,255,255,${.25 + .4 * hash(i * 3)})`; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 7) * 800, 1.5 + 2 * hash(i * 5), 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#1A1612'; ctx.beginPath(); ctx.moveTo(0, 1250); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 1230 + Math.sin(x * .02) * 30 + hash(x) * 20); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  const g = ctx.createLinearGradient(0, 1300, 0, H); g.addColorStop(0, '#2E2A26'); g.addColorStop(1, '#16120E'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 1360); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 1340 + Math.sin(x * .013) * 26); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  ctx.fillStyle = 'rgba(230,236,245,.55)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.ellipse(hash(i * 13) * W, 1420 + hash(i * 17) * 420, 60 + 60 * hash(i), 12, 0, 0, TAU); ctx.fill(); }
  for (const [x, y, r] of [[150, 1520, 90], [880, 1640, 120], [470, 1800, 70]]) { ctx.fillStyle = '#100C08'; ctx.beginPath(); ctx.ellipse(x, y, r, r * .25, 0, 0, TAU); ctx.fill(); } }
function trench(t, dark = 0) { sky(t, '#1A1E2A', '#2A2E3A', '#3A3A44'); ctx.fillStyle = MUD; ctx.fillRect(0, 900, W, H - 900); ctx.fillStyle = MUD2; ctx.fillRect(0, 1700, W, 220);
  for (let i = 0; i < 14; i++) { rr(i * 80 - 10, 850 + (i % 2) * 14, 84, 60, 14, '#8A7A5A', '#3A3020', 4); } for (let i = 0; i < 6; i++) { ctx.fillStyle = '#5A4630'; ctx.fillRect(60 + i * 190, 920, 18, 780); } for (let i = 0; i < 9; i++) { ctx.strokeStyle = '#4A3A26'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 1000 + i * 80); ctx.lineTo(W, 1000 + i * 80); ctx.stroke(); }
  for (let i = 0; i < 80; i++) { const x = (hash(i) * W + t * 60) % W, y = (hash(i * 7) * H + t * 700) % H; ctx.strokeStyle = 'rgba(200,210,230,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 26); ctx.stroke(); } }
function notes(t, x, y, dir, t0, col) { for (let i = 0; i < 6; i++) { const u = ((t - t0) * .6 + i / 6) % 1; if (t < t0) continue; const nx = x + dir * u * 380 + Math.sin(u * 9 + i) * 30, ny = y - u * 520; ctx.save(); ctx.globalAlpha = (1 - u) * .95; txt(i % 2 ? '♪' : '♫', nx, ny, 80, col, { stroke: INK }); ctx.restore(); } }
function sausage(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.3); rr(-50 * s, -16 * s, 100 * s, 32 * s, 16 * s, '#B8563A', INK, 4); ctx.restore(); }
function choc(x, y, s) { rr(x - 40 * s, y - 24 * s, 80 * s, 48 * s, 6, '#5A3420', INK, 4); rr(x - 40 * s, y - 24 * s, 34 * s, 48 * s, 6, '#C8A040', null); }
function cig(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(.4); rr(-45 * s, -7 * s, 90 * s, 14 * s, 6, '#F4F0E8', INK, 3); ctx.fillStyle = '#D8823A'; ctx.fillRect(25 * s, -7 * s, 20 * s, 14 * s); ctx.restore(); }
function can(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(-24 * s, -32 * s, 48 * s, 64 * s, 6, '#A8B0B8', INK, 4); ctx.fillStyle = '#C83A2A'; ctx.fillRect(-24 * s, -10 * s, 48 * s, 20 * s); ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { const [sx, sy] = shake(t, 1.05, 14); ctx.save(); cam(1.06 + .08 * eo(seg(t, 0, DURS[0])), 540, 1300, sx, sy); noMansLand(t, -.5); wire(1330, t, .8);
    const k = eo(seg(t, 0, 1.05)); const a = soldier(lerp(230, 420, k), 1700, 200, t, true, { walk: k < 1 ? t * 7 : undefined, arms: k >= 1 ? [1.55, .1] : undefined }), b = soldier(lerp(850, 660, k), 1700, 200, t, false, { walk: k < 1 ? t * 7 : undefined, arms: k >= 1 ? [1.55, .1] : undefined });
    if (k >= 1) { glow(540, a.handF[1], 260, 'rgba(255,220,140,A)', .6 + .2 * Math.sin(t * 6)); } ctx.restore();
    title(t, -.3, 'ВРАГИ', 'ПОЖАЛИ РУКИ', 300, { pa: 120, pb: 120 }); chip(540, 520, '1914 · ПОСРЕДИ ВОЙНЫ', pop(t, 1.15), AMBER, 54); snowfall(t, 40, .5); return; }
  if (t < T[2] - .1) { const u = seg(t, T[1], E(1)); ctx.save(); cam(1.05, lerp(380, 700, eio(u)), 1300); trench(t); for (let i = 0; i < 4; i++) soldier(140 + i * 270, 1700, 170, t, true, { expr: i % 2 ? 'worried' : 'flat', look: 1, arms: [.4, -.3] }); ctx.restore();
    chip(540, 150, 'ЗАПАДНЫЙ ФРОНТ · ФРАНЦИЯ И БЕЛЬГИЯ', pop(t, T[1]), CREAM, 42); title(t, T[1] + .1, 'РОЖДЕСТВО', '1914', 330, { pa: 110, pb: 150 });
    sub(t, T[1] + 1.8, E(1), 'ОКОПЫ, ГРЯЗЬ И ХОЛОД', [0, 1, 3], 1830, 80); return; }
  if (t < T[3] - .1) { const u = seg(t, T[2], E(2)); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.beginPath(); ctx.moveTo(700, 1050); ctx.arc(370, 1050, 330, 0, TAU); ctx.moveTo(1040, 1050); ctx.arc(710, 1050, 330, 0, TAU); ctx.clip(); ctx.save(); cam(lerp(1.0, 1.3, eio(u)), 540, 1180); noMansLand(t); wire(1330, t, .7); ctx.fillStyle = '#4A3E2A'; for (let i = 0; i < 12; i++) rr(i * 95 - 20, 1180 + (i % 2) * 10, 100, 60, 14, '#6A5A3E', '#2A2016', 4);
    glow(560, 1060, 420, 'rgba(255,200,110,A)', .55); fir(560, 1190, .42, t, { lights: .5, deco: .6, candles: true, star: 8, snow: true }); ctx.restore(); ctx.restore(); ctx.strokeStyle = '#222'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(370, 1050, 330, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(710, 1050, 330, 0, TAU); ctx.stroke();
    title(t, T[2] + .1, 'ЁЛКА', 'НА БРУСТВЕРЕ', 330, { pa: 110, pb: 104 }); chip(540, 1600, 'СОЧЕЛЬНИК · ОКОПЫ НЕМЦЕВ', pop(t, T[2] + .8), AMBER, 48); return; }
  if (t < T[4] - .1) { noMansLand(t); wire(1330, t, .6); fir(830, 1250, .2, t, { lights: 0, candles: true, star: 8, deco: .3 }); glow(830, 1150, 300, 'rgba(255,200,110,A)', .4);
    soldier(820, 1520, 150, t, false, { expr: 'o', arms: [.3, -.2] }); notes(t, 820, 1150, -1, T[3] + .2, '#FFE9A0'); soldier(250, 1700, 170, t, true, { expr: t > T[3] + 2.2 ? 'o' : 'smile', arms: [.3, -.2] }); notes(t, 260, 1300, 1, T[3] + 2.2, '#9AD8FF');
    title(t, T[3] + .1, '«ТИХАЯ НОЧЬ»', null, 300, { pa: 120 }); chip(760, 560, 'STILLE NACHT', pop(t, T[3] + .5), GOLD, 50); chip(320, 680, 'SILENT NIGHT', pop(t, T[3] + 2.3), '#9AD8FF', 50); snowfall(t, 40, .5); return; }
  if (t < T[5] - .1) { const u = seg(t, T[4], E(4)); ctx.save(); cam(lerp(1.1, 1.0, eio(u)), 540, 1400); noMansLand(t); wire(1330, t, .4); const a = soldier(380, 1720, 190, t, true, { arms: [1.5, -.1] }), b = soldier(700, 1720, 190, t, false, { arms: [1.5, -.1] }); ctx.restore();
    const items = [[cig, T[4] + .8, 1], [choc, T[4] + 2.0, -1], [sausage, T[4] + 3.2, 1]]; items.forEach(([f, t0, d]) => { const p = seg(t, t0, t0 + .9); if (p <= 0) return; const x = lerp(d > 0 ? 400 : 680, d > 0 ? 680 : 400, eio(p)), y = 1430 - Math.sin(p * Math.PI) * 160; f(x, y, 1.6); });
    [['СИГАРЕТЫ', T[4] + .8], ['ШОКОЛАД', T[4] + 2.0], ['СОСИСКИ', T[4] + 3.2]].forEach(([s, t0], i) => chip(200 + i * 340, 900, s, pop(t, t0), AMBER, 44));
    title(t, T[4] + .1, 'ОБМЕН', 'ПОДАРКАМИ', 330, { pa: 110, pb: 110 }); snowfall(t, 40, .5); return; }
  if (t < T[6] - .1) { noMansLand(t); const p = (t - T[5]) * 1.1, ph = p % 1, side = Math.floor(p) % 2; const x = side ? lerp(760, 320, ph) : lerp(320, 760, ph), y = 1560 - Math.sin(ph * Math.PI) * 420;
    soldier(260, 1760, 160, t, true, { arms: [side ? 0 : -.8, .4], expr: 'joy' }); soldier(820, 1760, 160, t, false, { arms: [side ? -.8 : 0, .4], expr: 'joy' }); soldier(540, 1820, 120, t, true, { arms: [2.5, -2.5], expr: 'joy' }); can(x, y, 1.3, t * 9);
    for (let i = 0; i < 6; i++) { const u2 = (ph + i * .04) % 1; ctx.fillStyle = `rgba(255,255,255,${.25 - i * .04})`; ctx.beginPath(); ctx.arc(side ? lerp(760, 320, u2) : lerp(320, 760, u2), 1560 - Math.sin(u2 * Math.PI) * 420, 18, 0, TAU); ctx.fill(); }
    title(t, T[5] + .1, 'ФУТБОЛ', 'КОНСЕРВНОЙ БАНКОЙ', 330, { pa: 120, pb: 80 }); snowfall(t, 40, .5); return; }
  const u = seg(t, T[6], E(6)); noMansLand(t, T[6] + .2); wire(1330, t, .8); const fl = (t - T[6]) % 1.3 < .12 && t < T[6] + 3; if (fl) { ctx.fillStyle = 'rgba(255,200,120,.25)'; ctx.fillRect(0, 0, W, H); }
  for (let i = 0; i < 4; i++) { const ft = T[6] + .4 + i * 1.5, fu = seg(t, ft, ft + 1.2); if (fu > 0 && fu < 1) glow(150 + i * 260, 1250, 380, 'rgba(255,150,60,A)', .7 * (1 - fu)); } ctx.save(); ctx.globalAlpha = 1 - seg(t, T[6] + 1.5, T[6] + 4.5); fir(540, 1250, .3, t, { lights: 0, candles: true, star: 8, deco: .3 }); ctx.restore(); const kk = eo(seg(t, T[6] + .3, T[6] + 3.5)); soldier(lerp(430, 120, kk), 1720, 180, t, true, { dir: -1, walk: t * 6, expr: 'worried' }); soldier(lerp(650, 960, kk), 1720, 180, t, false, { dir: 1, walk: t * 6, expr: 'worried' });
  title(t, T[6] + .1, '26 ДЕКАБРЯ —', 'СНОВА ВОЙНА', 330, { pa: 96, pb: 110, cb: '#FF6A5A' }); stamp(540, 1000, '1915: ПЕРЕМИРИЕ ЗАПРЕТИЛИ', pop(t, T[6] + 3.2), RED, 56, -.06, 'rgba(255,243,220,.92)');
  sub(t, T[6] + 3.6, DUR, 'НО ТО РОЖДЕСТВО ЗАПОМНИЛИ НАВСЕГДА', [5], 1820, 52);
}
const { EV, ev } = baseEvents(LINES, T);
ev(.02, 'whoosh'); ev(1.05, 'stamp'); ev(1.15, 'pop'); ev(T[2] + .3, 'scan'); ev(T[3] + .2, 'tune', { tune: 'silent', inst: 'cel' }); for (let i = 0; i < 3; i++) ev(T[4] + .8 + i * 1.2, 'pop');
for (let i = 0; i < 5; i++) ev(T[5] + i / 1.1, 'clock'); for (let i = 0; i < 3; i++) ev(T[6] + .2 + i * 1.3, 'stamp'); ev(T[6] + 3.2, 'stamp');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
