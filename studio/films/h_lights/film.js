// Voiced Short (no interactivity, seamless loop): the first electric Christmas tree lights.
// Facts (History.com «Who invented electric Christmas lights?», LoC blog, Smithsonian): candles on trees were a huge fire hazard, newspapers regularly
// reported trees catching fire; December 1882, Manhattan: Edward H. Johnson (Edison's partner/associate, Edison Electric Light Co.) hand-wired
// 80 red, white and blue bulbs; the tree spun six times a minute on a pine box (Detroit Post and Tribune reporter); White House tree electrified 1894
// (Cleveland) = 12 years later; electric lights stayed a luxury for decades (GE festoon sets only from 1903).
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, dust, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, bubble, snowfall, wrapLoop, baseEvents } from '../hist-common/kit.js';
import { glow, bokeh, cam, shake, roomBase, windowNight, fir, GOLD } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const RWB = ['#FF4A4A', '#FFF6E6', '#4A8AFF'], SUIT = '#2A2A3A';
function flames(x, y, w, h, t, k) { if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x, y - h * .4, w * 1.3, 'rgba(255,90,20,A)', .55 * k); for (let i = 0; i < 26; i++) { const u = (t * (1.2 + hash(i) * .8) + hash(i * 3)) % 1, px = x + (hash(i * 5) - .5) * w * (1 - u * .6), py = y - u * h * k, r = (60 + 60 * hash(i * 7)) * (1 - u) * k; ctx.fillStyle = `rgba(255,${Math.floor(70 + 150 * u)},${Math.floor(20 + 40 * u)},${.6 * (1 - u)})`; ctx.beginPath(); ctx.ellipse(px, py, r * .6, r, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
function johnson(x, y, s, t, o = {}) { const m = man(x, y, s, t, { col: SUIT, sleeve: '#1E1E2A', expr: o.expr ?? 'smile', look: o.look ?? 0, dir: o.dir, arms: o.arms, beard: 1 }); const [hx, hy] = m.head; rr(hx - s * .5, hy - s * .5, s * 1.0, s * .1, 6, INK, null); rr(hx - s * .32, hy - s * 1.0, s * .64, s * .52, 6, INK, null); rr(hx - s * .32, hy - s * .62, s * .64, s * .08, 2, '#6A2A2A', null); return m; }
function bulb(x, y, r, col, k = 1, t = 0) { if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x, y, r * 4 * k, col === RWB[1] ? 'rgba(255,240,200,A)' : col === RWB[0] ? 'rgba(255,70,70,A)' : 'rgba(80,140,255,A)', .7 * k); ctx.restore(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * k, 0, TAU); ctx.fill(); }
function treeBulbs(x, y, s, t, n, ang = 0) { for (let i = 0; i < n; i++) { const tier = i % 6, h = (i * .618) % 1, yy = y - s * (90 + tier * 135 + hash(i * 7) * 110), w = s * (370 - tier * 58) * (1 - (yy - (y - s * (90 + tier * 135))) / (s * 600)) * .9, th = hash(i * 13) * TAU + ang, z = Math.cos(th); if (z < -.15) continue; bulb(x + Math.sin(th) * w, yy, s * 15, RWB[i % 3], clamp((z + .15) * 2), t); } }
function paper(x, y, rot, k, head, sub2) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-300, -360, 620, 740); rr(-320, -380, 640, 760, 6, '#F2EAD6', '#8A8070', 4); txt('THE DAILY', 0, -320, 30, '#8A2A1A'); ctx.fillStyle = INK; ctx.fillRect(-280, -290, 560, 5);
  txt(head, 0, -210, 64, INK); txt(sub2, 0, -140, 38, '#8A2A1A'); ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 9; i++) ctx.fillRect(-270, -70 + i * 44, i % 3 === 2 ? 340 : 540, 14);
  ctx.save(); ctx.translate(140, 250); ctx.scale(.22, .22); fir(0, 0, 1, 0, { lights: 0, deco: 0 }); ctx.restore(); flames(140, 180, 160, 260, 1.3, 1); ctx.restore(); }
function whiteHouse(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-460, -300, 920, 300, 6, '#F4F2EA', '#B8B4A8', 6); ctx.fillStyle = '#F4F2EA'; ctx.beginPath(); ctx.moveTo(-200, -380); ctx.lineTo(0, -470); ctx.lineTo(200, -380); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#B8B4A8'; ctx.lineWidth = 6; ctx.stroke(); rr(-210, -390, 420, 30, 4, '#F4F2EA', '#B8B4A8', 4);
  for (let i = 0; i < 6; i++) rr(-180 + i * 70, -360, 26, 360, 4, '#FFFFFF', '#C8C4B8', 3); ctx.fillStyle = '#FFD87A'; for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) ctx.fillRect(sx * (260 + i * 60) - 18, -250 + j * 120, 36, 60); ctx.restore(); }
// hook frame (loop target): candle tree in a dark parlour, a man reaching for it — then the tree catches fire
function burning(t, u) { const [sx, sy] = shake(t, 1.0, 22); ctx.save(); cam(1.0 + .1 * eo(u), 540, 1100, sx, sy); roomBase(t); windowNight(80, 520, 260, 420, t, .7); glow(560, 1050, 650, 'rgba(255,170,80,A)', .3);
  fir(600, 1640, .95, t, { lights: 0, deco: .5, candles: 1 }); const k = t < 1.0 ? .15 + .1 * Math.sin(t * 9) : clamp(.25 + (t - 1.0) * .6, 0, .9); flames(560, 1400, 360, 800, t, k);
  johnson(230, 1760, 230, t, { expr: t < 1.0 ? 'smile' : 'o', look: 1, arms: t < 1.0 ? [1.6, -.2] : [2.8, -2.6] }); ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { burning(t, seg(t, 0, E(0))); title(t, -.3, 'ЁЛКИ', 'ГОРЕЛИ', 250, { pa: 160, pb: 170 }); chip(540, 1820, 'СВЕЧИ НА СУХИХ ВЕТКАХ', pop(t, 1.0), AMBER, 52); return; }
  if (t < T[2] - .1) { const u = seg(t, T[1], E(1)); sky(t, '#1A120C', '#2A1A10', '#0E0806'); dust(t, 30, '255,220,170');
    paper(330, 1080, -.12, pop(t, T[1] + .1), 'ПОЖАР!', 'ЁЛКА ВСПЫХНУЛА'); paper(740, 1180, .1, pop(t, T[1] + 1.2), 'ОГОНЬ!', 'СГОРЕЛ ДОМ'); paper(520, 1380, -.03, pop(t, T[1] + 2.4), 'ОПЯТЬ ЁЛКА', 'СВЕЧИ — БЕДА');
    title(t, T[1] + .1, 'КАЖДУЮ ЗИМУ', 'ПОЖАРЫ', 300, { pa: 110, pb: 140 }); return; }
  if (t < T[3] - .1) { const u = seg(t, T[2], E(2)); sky(t, '#0A0E1A', '#1A2238', '#0A0C14'); ctx.save(); cam(lerp(1.12, 1.0, eo(u)), 540, 1200);
    for (let i = 0; i < 5; i++) { const bx = i * 230 - 40, bh = 500 + hash(i * 3) * 400; rr(bx, 1500 - bh, 210, bh + 500, 4, '#1E2236', null); ctx.fillStyle = '#FFD87A'; for (let j = 0; j < 8; j++) if (hash(i * 9 + j) > .4) ctx.fillRect(bx + 30 + (j % 3) * 60, 1540 - bh + Math.floor(j / 3) * 110, 30, 50); }
    snowfall(t, 50, .5); const m = johnson(470, 1820, 290, t, { expr: 'joy', look: 1, arms: [2.2, -.2] }); const k = pop(t, T[2] + 1.5); if (k) { const lx = m.handF[0] + 40, ly = m.handF[1] - 70; ctx.save(); ctx.translate(lx, ly); ctx.scale(k, k); glow(0, -30, 260, 'rgba(255,230,150,A)', .8); ctx.fillStyle = '#FFF2C0'; ctx.beginPath(); ctx.arc(0, -40, 46, 0, TAU); ctx.fill(); rr(-20, 0, 40, 34, 6, '#B8B0A0', INK, 4); ctx.restore(); }
    ctx.restore(); chip(540, 150, 'НЬЮ-ЙОРК · 1882', pop(t, T[2]), CREAM, 56); title(t, T[2] + .2, 'ЭДВАРД ДЖОНСОН', 'ПАРТНЁР ЭДИСОНА', 320, { pa: 100, pb: 84 }); return; }
  if (t < T[4] - .1) { const u = seg(t, T[3], E(3)); roomBase(t); const n = Math.floor(80 * eio(seg(t, T[3] + .2, E(3) - .2)));
    fir(540, 1700, 1.0, t, { lights: 0, deco: 0 }); ctx.strokeStyle = '#3A3A2A'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { const yb = 1580 - i * 135, w = 330 - i * 58; ctx.beginPath(); ctx.moveTo(540 - w, yb - 30); ctx.quadraticCurveTo(540, yb + 40, 540 + w, yb - 50); ctx.stroke(); }
    for (let i = 0; i < n; i++) { const tier = i % 5, w = 320 - tier * 58, q = ((i / 5) | 0) / 16, px = 540 + lerp(-w, w, q), py = 1580 - tier * 135 + (Math.sin(q * Math.PI) * 35 - 40 * q) - 10; bulb(px, py, 14, RWB[i % 3], 1, t); }
    rr(330, 1760, 420, 110, 30, INK, AMBER, 5); txt(String(n), 540, 1815, 84, n >= 80 ? GOLD : CREAM); title(t, T[3] + .1, 'ВРУЧНУЮ', 'КРАСНЫЕ · БЕЛЫЕ · СИНИЕ', 260, { pa: 120, pb: 70 }); return; }
  if (t < T[5] - .1) { const u = seg(t, T[4], E(4)); sky(t, '#08060E', '#140E1E', '#05040A'); glow(540, 1100, 700, 'rgba(120,140,255,A)', .15); const ang = (t - T[4]) * TAU / 10;
    ctx.save(); cam(1.0 + .12 * eio(u), 540, 1200); rr(380, 1660, 320, 120, 10, '#B8864A', INK, 6); ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 4; i++) ctx.fillRect(390 + ((i * 80 + ang * 120) % 320), 1670, 10, 100);
    fir(540, 1660, .95, t, { lights: 0, deco: 0 }); treeBulbs(540, 1660, .95, t, 80, ang); ctx.restore();
    ctx.save(); ctx.translate(880, 640); ctx.rotate(ang * 6); ctx.strokeStyle = GOLD; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 70, .3, TAU - .3); ctx.stroke(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(70, -40); ctx.lineTo(100, 10); ctx.lineTo(40, 10); ctx.closePath(); ctx.fill(); ctx.restore();
    title(t, T[4] + .1, 'ЁЛКА', 'КРУТИТСЯ', 300, { pa: 150, pb: 130 }); chip(540, 1840, '6 ОБОРОТОВ В МИНУТУ', pop(t, T[4] + .8), AMBER, 54); return; }
  if (t < T[6] - .1) { const u = seg(t, T[5], E(5)); sky(t, '#0A1430', '#1A2A5A', '#3A4A7A'); snowfall(t, 60, .6); ctx.fillStyle = '#E8ECF4'; ctx.fillRect(0, 1500, W, 420); whiteHouse(540, 1500, 1.05);
    fir(540, 1820, .42, t, { lights: 0, deco: 0, snow: 1 }); treeBulbs(540, 1820, .42, t, 40, 0);
    const flip = eo(seg(t, T[5] + .8, T[5] + 2.4)); const yr = Math.round(lerp(1882, 1894, flip)); rr(340, 560, 400, 170, 30, INK, AMBER, 6); txt(String(yr), 540, 650, 120, yr === 1894 ? GOLD : CREAM);
    stamp(540, 880, '+12 ЛЕТ', pop(t, T[5] + 2.5), RED, 110, -.1, '#FFF3DC'); title(t, T[5] + .1, 'БЕЛЫЙ ДОМ', 'ТОЛЬКО В 1894', 300, { pa: 120, pb: 96 }); return; }
  // ending: a street of windows — everyone else still lights candles; the loop fades back to the burning candle tree
  const u = seg(t, T[6], E(6)); sky(t, '#0A0C18', '#141A30', '#0A0A12'); snowfall(t, 60, .6); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const x = 70 + i * 330, y = 640 + j * 560; rr(x, y, 280, 420, 10, '#2A1A14', '#E8D8B8', 10); ctx.save(); ctx.beginPath(); ctx.rect(x, y, 280, 420); ctx.clip(); glow(x + 140, y + 260, 260, 'rgba(255,170,80,A)', .5); ctx.save(); ctx.translate(x + 140, y + 410); ctx.scale(.3, .3); fir(0, 0, 1, t, { lights: 0, deco: .4, candles: 1 }); ctx.restore(); ctx.restore(); }
  title(t, T[6] + .1, 'У ОСТАЛЬНЫХ —', 'ЖИВОЙ ОГОНЬ', 330, { pa: 110, pb: 130 });
}
const { EV, ev } = baseEvents(LINES, T);
ev(0, 'stamp'); ev(.02, 'strike'); ev(1.0, 'whoosh'); ev(1.0, 'snap'); for (let i = 0; i < 3; i++) ev(T[1] + .1 + i * 1.15, 'stamp'); ev(T[2] + 1.5, 'ding');
for (let i = 0; i < 16; i++) ev(T[3] + .3 + i * .27, 'tick'); ev(E(3) - .2, 'ding'); ev(T[4] + .8, 'pop'); for (let i = 0; i < 8; i++) ev(T[5] + .8 + i * .2, 'tick'); ev(T[5] + 2.5, 'stamp');
EV.sort((a, b) => a.t - b.t);
const render = wrapLoop(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
