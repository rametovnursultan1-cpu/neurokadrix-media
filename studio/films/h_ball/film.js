// Voiced Short (no interactivity, seamless loop): the New Year ball in New York exists because fireworks were banned.
// Facts (timessquarenyc.org «NYE history»; Smithsonian 2024; NPR 2024): NYT fireworks from its tower for 1904→1905, 200 000+ people;
// two years later the city banned fireworks; Adolph Ochs had an iron-and-wood ball, ≈5 ft, ≈700 lb (≈318 kg), one hundred 25-W bulbs,
// lowered from the tower flagpole at midnight 31.12.1907 → 1908; today's ball 12 350 lb (≈5,6 t).
// Each voice line has two visual beats (A → B at mid-line).
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, title, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, bubble, firework, wrapLoop, baseEvents } from '../hist-common/kit.js';
import { glow, cam, shake, GOLD, BULB } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .2); const E = i => T[i] + DURS[i]; const M = i => T[i] + DURS[i] * .5;
const NIGHT = ['#06081A', '#141A3A', '#0A0C1E'];
function stars(t, n = 60) { for (let i = 0; i < n; i++) { ctx.fillStyle = `rgba(255,255,255,${.3 + .5 * Math.abs(Math.sin(t * 2 + i))})`; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 3) * 900, 2 + 2 * hash(i * 7), 0, TAU); ctx.fill(); } }
function city(t, y = 1500) { for (let i = 0; i < 12; i++) { const w = 90 + 60 * hash(i * 5), h = 250 + 420 * hash(i * 9), x = i * 100 - 40; ctx.fillStyle = i % 2 ? '#1A1E3A' : '#22264A'; ctx.fillRect(x, y - h, w, h); ctx.fillStyle = 'rgba(255,220,120,.7)'; for (let r = 0; r < h / 50 - 1; r++) for (let c = 0; c < 3; c++) if (hash(i * 31 + r * 7 + c) > .55) ctx.fillRect(x + 14 + c * (w - 28) / 3, y - h + 20 + r * 50, 14, 20); } ctx.fillStyle = '#0A0A16'; ctx.fillRect(-80, y, W + 160, H - y + 80); }
// the Times tower: narrow wedge with a flagpole; returns the pole top / bottom
function tower(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#C8B89A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(150, 0); ctx.lineTo(120, -900); ctx.lineTo(-120, -900); ctx.closePath(); ctx.fill(); ctx.stroke();
  rr(-90, -1000, 180, 100, 8, '#B8A88A', INK, 6); ctx.fillStyle = 'rgba(255,214,120,.85)'; for (let r = 0; r < 16; r++) for (let c = 0; c < 4; c++) ctx.fillRect(-95 + c * 52 + r * .8, -860 + r * 52, 26, 30);
  ctx.strokeStyle = '#DDE'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -1000); ctx.lineTo(0, -1420); ctx.stroke(); ctx.restore(); return { top: [x, y - 1420 * s], bot: [x, y - 1000 * s] }; }
// glowing ball: r radius, lit 0..1 = share of bulbs on
function ball(x, y, r, t, lit = 1, o = {}) { glow(x, y, r * 3.2, 'rgba(255,230,140,A)', .55 * lit); ctx.save(); ctx.translate(x, y); ctx.fillStyle = o.crystal ? '#BFE6FF' : '#4A3A2A'; ctx.strokeStyle = INK; ctx.lineWidth = r * .06; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = o.crystal ? 'rgba(255,255,255,.7)' : '#2A1E14'; ctx.lineWidth = r * .04; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.ellipse(0, 0, r * Math.abs(k) / 2.2 + .1, r, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * Math.cos(Math.asin(k / 2.6)), r * k / 2.6); ctx.lineTo(r * Math.cos(Math.asin(k / 2.6)), r * k / 2.6); ctx.stroke(); }
  const n = o.crystal ? 70 : 60; for (let i = 0; i < n; i++) { const a = hash(i) * TAU, rr2 = Math.sqrt(hash(i * 3)) * r * .9, on = hash(i * 7) < lit; if (!on) continue; ctx.fillStyle = o.crystal ? BULB[i % 5] : (Math.sin(t * 6 + i) > -.6 ? '#FFF2A0' : '#FFC040'); ctx.beginPath(); ctx.arc(Math.cos(a) * rr2, Math.sin(a) * rr2, r * .06, 0, TAU); ctx.fill(); } ctx.restore(); }
function noSign(x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = RED; ctx.lineWidth = r * .16; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * .7, -r * .7); ctx.lineTo(r * .7, r * .7); ctx.stroke(); ctx.restore(); }
function crowd(t, y, n, s = 70, cheer = 0) { for (let i = 0; i < n; i++) { const x = (i * 97.3) % (W + 100) - 50, yy = y + (i % 3) * 40; man(x, yy, s, t, { col: ['#3E5A9A', '#8A3A3A', '#3A7A5A', '#6A5A3A', '#5A3A7A'][i % 5], expr: cheer ? 'joy' : 'smile', look: 0, arms: cheer ? [-2.7 + Math.sin(t * 9 + i) * .25, -.2] : undefined }); } }
function hat(x, y, s) { rr(x - s * .55, y - s * .12, s * 1.1, s * .12, s * .05, INK, null); rr(x - s * .36, y - s * .8, s * .72, s * .7, s * .06, INK, '#3A3040', s * .03); }
function bursts(t, t0, n = 4) { const cols = ['#FF5A5A', '#FFD45A', '#5AC8FF', '#7CFF8A']; for (let i = 0; i < n; i++) { const u = ((t - t0) * .7 + i / n) % 1; if (t < t0) continue; firework(220 + ((i * 370) % 700), 420 + (i % 3) * 170, u, 170 + 60 * (i % 2), cols[i % 4]); } }
function nightSquare(t, z = 1, ballY = null, lit = 1) { ctx.save(); cam(z, 540, 1000); sky(t, ...NIGHT); stars(t); city(t, 1560); const p = tower(540, 1560, .7); const by = ballY ?? p.top[1]; ball(540, by, 95, t, lit); ctx.restore(); return p; }
function hookScene(t) { const [sx, sy] = shake(t, 1.1, 22); ctx.save(); cam(1.0 + .06 * eo(seg(t, 0, 3)), 540, 1000, sx, sy); sky(t, ...NIGHT); stars(t); city(t, 1560); const p = tower(540, 1560, .7);
  firework(300, 640, seg(t, -.25, 1.2), 230, '#FF5A5A'); firework(800, 560, seg(t, -.05, 1.3), 200, '#FFD45A'); noSign(300, 700, 210, pop(t, 1.1, .3)); noSign(800, 620, 190, pop(t, 1.3, .3));
  ball(540, lerp(p.top[1], p.top[1] + 120, eio(seg(t, 0, 3))), 95, t, 1); crowd(t, 1760, 13, 80); ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { hookScene(t); title(t, -.3, 'ШАР — ИЗ-ЗА', 'ЗАПРЕТА', 260, { pa: 110, pb: 170 }); chip(540, 1860, 'НЬЮ-ЙОРК · НОВЫЙ ГОД', pop(t, -.3), AMBER, 52); stamp(540, 1090, 'САЛЮТ НЕЛЬЗЯ', pop(t, 1.15), RED, 84, -.08, CREAM); return; }
  if (t < T[2] - .1) { const b = t > M(1); // A: 1904 fireworks over the tower · B: people counter to 200 000
    ctx.save(); cam(1 + .1 * eio(seg(t, T[1], E(1))), 540, 1000); sky(t, ...NIGHT); stars(t); city(t, 1560); tower(540, 1560, .7); bursts(t, T[1], 5); const n = b ? 13 + Math.floor(seg(t, M(1), E(1)) * 20) : 13; crowd(t, 1700, n, b ? 64 : 80, 1); ctx.restore();
    if (b) { const c = Math.round(lerp(0, 200000, eio(seg(t, M(1), E(1) - .4))) / 1000) * 1000; rr(200, 1250, 680, 160, 30, INK, AMBER, 6); txt(c.toLocaleString('ru-RU') + ' ЧЕЛ.', 540, 1332, 80, CREAM); }
    else chip(540, 1300, 'САЛЮТ С БАШНИ ГАЗЕТЫ', pop(t, T[1] + .3), CREAM, 50);
    title(t, T[1] + .05, '1904', 'ПЕРВЫЙ САЛЮТ', 270, { pa: 150, pb: 110 }); return; }
  if (t < T[3] - .1) { const b = t > M(2); // A: decree on the wall · B: rocket crossed out
    sky(t, '#2A2030', '#3A2E40', '#1A1420'); rr(140, 600, 800, 900, 20, '#F2E6C8', INK, 8); txt('ГОРОД НЬЮ-ЙОРК', 540, 720, 56, INK); ctx.fillStyle = '#B8A888'; for (let i = 0; i < 7; i++) ctx.fillRect(220, 820 + i * 60, 640 - (i % 3) * 80, 18);
    if (!b) stamp(540, 1340, 'ФЕЙЕРВЕРКИ ЗАПРЕЩЕНЫ', pop(t, T[2] + .3), RED, 52, -.06, CREAM);
    else { ctx.save(); ctx.translate(540, 1280); ctx.rotate(-.5); rr(-30, -150, 60, 260, 12, RED, INK, 6); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(-30, -150); ctx.lineTo(0, -220); ctx.lineTo(30, -150); ctx.fill(); ctx.restore(); noSign(540, 1260, 230, pop(t, M(2), .25)); }
    title(t, T[2] + .05, 'ЧЕРЕЗ 2 ГОДА —', 'ЗАПРЕТ', 280, { pa: 110, pb: 170 }); return; }
  if (t < T[4] - .1) { const b = t > M(3); // A: the publisher thinks, light bulb · B: blueprint of the ball on the pole draws itself
    if (!b) { sky(t, '#3A2A1E', '#4A3424', '#1E140E'); rr(80, 1500, 920, 60, 10, '#6A4A2A', INK, 6); const m = man(540, 1500, 240, t, { col: '#2A2A3A', sleeve: '#1E1E2A', expr: t > T[3] + 1.2 ? 'joy' : 'worried', look: .5, arms: [t > T[3] + 1.2 ? -2.7 : 1.2, -.3], beard: 0 }); hat(m.head[0], m.head[1] - 80, 230);
      const k = pop(t, T[3] + 1.2); if (k > 0) { glow(760, 760, 220 * k, 'rgba(255,240,150,A)', .8); ctx.save(); ctx.translate(760, 760); ctx.scale(k, k); ctx.fillStyle = '#FFF2A0'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fill(); ctx.stroke(); rr(-30, 60, 60, 50, 8, '#AAA', INK, 5); ctx.restore(); } else txt('?', 760, 760, 160, AMBER, { stroke: INK });
      chip(540, 1700, 'ХОЗЯИН ГАЗЕТЫ АДОЛЬФ ОКС', pop(t, T[3] + .2), CREAM, 44); }
    else { const u = seg(t, M(3), E(3) - .2); ctx.fillStyle = '#123A6A'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.strokeStyle = '#E8F4FF'; ctx.lineWidth = 8; ctx.setLineDash([2400 * u, 4000]); ctx.beginPath(); ctx.moveTo(540, 1700); ctx.lineTo(540, 700); ctx.moveTo(390, 1700); ctx.lineTo(690, 1700); ctx.stroke(); ctx.beginPath(); ctx.arc(540, 760, 150, 0, TAU * u); ctx.stroke(); ctx.setLineDash([]);
      if (u > .7) { ball(540, 760, 150, t, seg(t, M(3) + 1.6, E(3))); txt('↓ В ПОЛНОЧЬ', 790, 1200, 54, AMBER, { stroke: INK }); } }
    title(t, T[3] + .05, 'СВЕТЯЩИЙСЯ', 'ШАР', 280, { pa: 120, pb: 170 }); return; }
  if (t < T[5] - .1) { const b = t > M(4); // A: bulbs light 0→100 · B: on the scale: 300+ kg
    sky(t, '#1E1A2A', '#2A2438', '#100E18'); const n = Math.round(lerp(0, 100, eio(seg(t, T[4] + .1, M(4) + .3))));
    if (!b) { ball(540, 1000, 300, t, n / 100); rr(260, 1430, 560, 150, 30, INK, AMBER, 6); txt(n + ' ЛАМП', 540, 1508, 84, CREAM); chip(540, 1700, 'ЖЕЛЕЗО + ДЕРЕВО', pop(t, T[4] + .3), CREAM, 52); }
    else { const u = seg(t, M(4), E(4)); rr(240, 1400, 600, 40, 10, '#8A8A9A', INK, 6); rr(500, 1440, 80, 200, 10, '#6A6A7A', INK, 6); rr(300, 1640, 480, 50, 10, '#5A5A6A', INK, 6); ball(540, lerp(700, 1160, eo(seg(t, M(4), M(4) + .4))), 230, t, 1);
      rr(330, 1480, 420, 120, 20, '#E8F0E8', INK, 6); txt(Math.round(lerp(0, 318, eio(seg(t, M(4) + .3, E(4) - .2)))) + ' КГ', 540, 1542, 70, INK); }
    title(t, T[4] + .05, '100 ЛАМПОЧЕК', '300+ КГ', 280, { pa: 120, pb: 150 }); return; }
  if (t < T[6] - .1) { const mid = M(5); // A: midnight 1907, ball slides down · B: 1908 lights up, crowd cheers, hats fly (no fireworks!)
    const u = seg(t, T[5] + .3, mid + .2); const [sx, sy] = shake(t, mid + .2, 20); ctx.save(); cam(1.08 - .08 * eio(seg(t, T[5], mid)), 540, 1000, sx, sy); sky(t, ...NIGHT); stars(t); city(t, 1560); const p = tower(540, 1560, .7); ball(540, lerp(p.top[1], p.bot[1] - 60, eio(u)), 95, t, 1);
    if (t > mid + .2) { const k = pop(t, mid + .2); ctx.save(); ctx.translate(540, 1180); ctx.scale(k, k); glow(0, 0, 420, 'rgba(255,220,120,A)', .7); txt('1908', 0, 0, 230, GOLD, { stroke: INK }); ctx.restore(); for (let i = 0; i < 14; i++) { const v = seg(t, mid + .3 + i * .05, mid + 2.3 + i * .05); if (v <= 0) continue; const hx = 60 + hash(i) * 960, hy = 1700 - Math.sin(v * Math.PI) * (500 + 300 * hash(i * 3)); ctx.save(); ctx.translate(hx, hy); ctx.rotate(v * 8); hat(0, 0, 60); ctx.restore(); } }
    crowd(t, 1760, 15, 80, t > mid + .2 ? 1 : 0); ctx.restore();
    if (t < mid + .2) { const s = Math.max(0, Math.ceil(lerp(10, 0, seg(t, T[5] + .2, mid + .2)))); rr(290, 1180, 500, 170, 30, INK, AMBER, 6); txt('23:59:' + String(Math.min(59, 60 - s)).padStart(2, '0'), 540, 1265, 84, CREAM); }
    title(t, T[5] + .05, '31 ДЕКАБРЯ', '1907', 270, { pa: 120, pb: 170 }); return; }
  // ending: A: today's 5.6-t crystal ball vs the first one · B: back to the hook scene → loop
  const b = t > M(6);
  if (!b) { const u = seg(t, T[6], M(6)); sky(t, '#0A1030', '#1A2A5A', '#0A0C1E'); ball(640, 950, lerp(80, 330, eo(u)), t, 1, { crystal: 1 }); ball(170, 1450, 95, t, 1); txt('1907', 170, 1580, 46, CREAM); rr(330, 1420, 620, 150, 30, INK, AMBER, 6); txt('5 600 КГ', 640, 1498, 90, CREAM); chip(540, 1720, 'СЕГОДНЯ — БОЛЬШЕ 5 ТОНН', pop(t, T[6] + .3), AMBER, 48);
    title(t, T[6] + .05, 'СЕГОДНЯ', '5 ТОНН', 280, { pa: 120, pb: 170 }); return; }
  const v = seg(t, M(6), E(6) + .6); ctx.save(); cam(1.0, 540, 1000); sky(t, ...NIGHT); stars(t); city(t, 1560); const p = tower(540, 1560, .7); ball(540, p.top[1], 95, t, 1); crowd(t, 1760, 13, 80); firework(300, 640, seg(t, DUR - 1.25 - .25, DUR - 1.25 + 1.2), 230, '#FF5A5A'); ctx.restore();
  chip(540, 1860, 'НЬЮ-ЙОРК · НОВЫЙ ГОД', pop(t, M(6)), AMBER, 52); title(t, M(6), 'ШАР — ИЗ-ЗА', 'ЗАПРЕТА', 260, { pa: 110, pb: 170 });
}
const { EV, ev } = baseEvents(LINES, T);
ev(0, 'strike'); ev(.02, 'flash'); ev(1.1, 'stamp'); ev(1.15, 'strike'); for (let i = 0; i < 6; i++) ev(T[1] + .3 + i * .5, 'pop'); for (let i = 0; i < 8; i++) ev(M(1) + i * .3, 'tick'); ev(T[2] + .3, 'stamp'); ev(M(2), 'strike');
ev(T[3] + 1.2, 'ding'); ev(M(3), 'slide'); for (let i = 0; i < 8; i++) ev(T[4] + .1 + i * .2, 'tick'); ev(M(4) + .4, 'fall'); for (let i = 0; i < 9; i++) ev(T[5] + .3 + i * .45, 'clock'); ev(M(5) + .2, 'stamp'); ev(M(5) + .22, 'ding'); ev(T[6] + .3, 'whoosh'); ev(M(6) + .2, 'whoosh');
EV.sort((a, b) => a.t - b.t);
const render = wrapLoop(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
