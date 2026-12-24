// Voiced New Year reel: did Coca-Cola make Santa red? Myth (snopes «Cokelore: Santa»; coca-cola.com FAQ «Did Coca-Cola create Santa Claus?»).
// Coca-Cola's Haddon Sundblom Santa ads began in 1931. Red-and-white Santas were common before (examples 1906, 1908, 1925; Thomas Nast an influence).
// A 1927 New York Times article already described a "standardized" Santa: red garments, hood, white whiskers, jolly and paunchy. Coke popularised, not invented.
// No logos, bottles or brand marks are drawn.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, snowfall, firework, wrap, baseEvents } from '../hist-common/kit.js';
import { glow, bokeh, cam, shake, fir, GOLD, BULB } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const SR = '#D8282A', SR2 = '#9A1418', FUR = '#FFF8F0', SKIN = '#F4C8A8';
// o: coat colour, wave (0..1), parts {coat, beard, belly} 0..1 for assembly, sepia
function santa(x, y, s, t, o = {}) { const P = o.parts ?? { coat: 1, beard: 1, belly: 1 }, col = o.coat ?? SR; ctx.save(); ctx.translate(x, y + Math.sin(t * 2.4) * 6 * s); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.fillStyle = '#2A1A14'; for (const lx of [-55, 55]) rr(lx - 40, -40, 80, 60, 20, '#2A1A14', null); // boots
  const bw = lerp(140, 190, P.belly); ctx.globalAlpha = Math.max(.25, P.coat); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-110, -330); ctx.quadraticCurveTo(-bw - 20, -170, -bw + 10, -40); ctx.lineTo(bw - 10, -40); ctx.quadraticCurveTo(bw + 20, -170, 110, -330); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = FUR; rr(-bw + 5, -70, bw * 2 - 10, 40, 20, FUR, INK, 5); rr(-18, -330, 36, 270, 14, FUR, null); ctx.fillStyle = '#1A1210'; ctx.fillRect(-bw + 2, -175, bw * 2 - 4, 36); rr(-34, -184, 68, 54, 8, GOLD, INK, 5); ctx.globalAlpha = 1;
  // arms
  const wv = o.wave ?? 0; ctx.strokeStyle = col; ctx.lineWidth = 50; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-110, -300); ctx.lineTo(-160, -170); ctx.stroke(); ctx.beginPath(); ctx.moveTo(110, -300); const ax = 110 + lerp(50, 70, wv), ay = lerp(-170, -430, wv) + Math.sin(t * 9) * 20 * wv; ctx.lineTo(ax, ay); ctx.stroke();
  ctx.fillStyle = '#F2F2F2'; ctx.beginPath(); ctx.arc(-165, -155, 30, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(ax + 5, ay - 15 * wv + 15 * (1 - wv), 30, 0, TAU); ctx.fill();
  // head
  ctx.fillStyle = SKIN; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -420, 88, 0, TAU); ctx.fill(); ctx.stroke();
  if (P.beard > 0) { ctx.save(); ctx.globalAlpha = P.beard; ctx.fillStyle = FUR; ctx.strokeStyle = '#C8CCD6'; ctx.lineWidth = 5;
    const outer = () => { ctx.beginPath(); ctx.moveTo(-90, -445); ctx.bezierCurveTo(-112, -330, -62, -255, 0, -246); ctx.bezierCurveTo(62, -255, 112, -330, 90, -445); ctx.bezierCurveTo(55, -400, -55, -400, -90, -445); ctx.closePath(); };
    for (let i = 0; i <= 8; i++) { const u = i / 8, a = Math.PI * (1.05 - u * 1.1), bx = Math.cos(a) * 82, by = -345 + Math.sin(a) * 92; ctx.beginPath(); ctx.arc(bx, by, 30, 0, TAU); ctx.fill(); ctx.stroke(); }
    outer(); ctx.fill(); ctx.strokeStyle = 'rgba(160,168,184,.5)'; ctx.lineWidth = 3; for (const dx of [-40, 0, 40]) { ctx.beginPath(); ctx.moveTo(dx * .9, -370); ctx.quadraticCurveTo(dx * 1.1, -320, dx * .6, -280); ctx.stroke(); }
    ctx.fillStyle = FUR; ctx.strokeStyle = '#C8CCD6'; ctx.lineWidth = 4; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 30, -392, 38, 17, sd * -.25, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.restore(); }
  ctx.fillStyle = '#E88A7A'; ctx.beginPath(); ctx.arc(0, -410, 16, 0, TAU); ctx.fill(); const bl = (t + x * .01) % 3.4 < .12; ctx.fillStyle = INK; for (const ex of [-32, 32]) { ctx.beginPath(); ctx.ellipse(ex, -440, 9, bl ? 2 : 11, 0, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(255,120,120,.35)'; ctx.beginPath(); ctx.arc(-55, -415, 16, 0, TAU); ctx.arc(55, -415, 16, 0, TAU); ctx.fill();
  // hat
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-90, -480); ctx.quadraticCurveTo(-20, -640, 120, -560); ctx.lineTo(90, -480); ctx.closePath(); ctx.fill(); ctx.stroke(); rr(-100, -505, 200, 46, 23, FUR, INK, 5); ctx.fillStyle = FUR; ctx.beginPath(); ctx.arc(126, -556, 26, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
function card(x, y, s, rot, k, yr, t, tint = '#E8D8B0') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-150, -190, 310, 400); rr(-160, -200, 320, 400, 10, tint, '#6A5030', 6); rr(-140, -180, 280, 300, 6, '#F4ECD8', null); ctx.save(); ctx.beginPath(); ctx.rect(-140, -180, 280, 300); ctx.clip(); ctx.fillStyle = '#2A3A5A'; ctx.fillRect(-140, -180, 280, 300); snowfall(t, 0); santa(0, 110, .42, t, { coat: '#C02828' }); ctx.restore(); txt(String(yr), 0, 160, 54, '#5A3A1A'); ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { const [sx, sy] = shake(t, 1.2, 22); ctx.save(); cam(1.0 + .1 * eo(seg(t, 0, DURS[0])), 540, 1200, sx, sy); sky(t, '#0E1430', '#22285A', '#3A2A4A'); glow(540, 1100, 700, 'rgba(255,80,60,A)', .25); floor(1600, '#E8EEF6', '#B8C6D8'); santa(540, 1640, 1.45, t, { wave: eo(seg(t, .2, .8)) }); snowfall(t, 60, .7); bokeh(t, 8, .2); ctx.restore();
    title(t, -.3, 'ВСЕ ВЕРЯТ', 'В ЭТОТ МИФ', 230, { pa: 110, pb: 120 }); chip(540, 440, 'КРАСНУЮ ШУБУ САНТЕ ПРИДУМАЛА РЕКЛАМА', pop(t, .3), CREAM, 38); stamp(540, 1260, 'МИФ', pop(t, 1.2, .25), RED, 200, -.16, 'rgba(255,243,220,.9)'); return; }
  if (t < T[2] - .1) { const u = seg(t, T[1], E(1)); sky(t, '#1A1A2A', '#2A2A3A', '#121220'); ctx.fillStyle = '#2A2420'; ctx.fillRect(0, 1500, W, 420); ctx.save(); cam(lerp(1.1, 1.0, eio(u)), 540, 1000);
    ctx.fillStyle = '#4A3A30'; ctx.fillRect(250, 1250, 26, 300); ctx.fillRect(804, 1250, 26, 300); rr(100, 520, 880, 760, 10, '#F2E6CC', '#3A2A20', 14); ctx.save(); ctx.beginPath(); ctx.rect(120, 540, 840, 720); ctx.clip(); const g = ctx.createLinearGradient(0, 540, 0, 1260); g.addColorStop(0, '#F6E2B8'); g.addColorStop(1, '#E8B880'); ctx.fillStyle = g; ctx.fillRect(120, 540, 840, 720); santa(400, 1250, .95, t, { wave: .8 }); txt('С РОЖДЕСТВОМ!', 760, 760, 38, SR2); txt('РЕКЛАМА', 760, 1000, 48, '#5A3A1A'); txt('1931', 760, 1090, 96, SR); ctx.restore();
    for (let i = 0; i < 8; i++) { glow(140 + i * 115, 500, 60, 'rgba(255,230,160,A)', .6); } ctx.restore(); title(t, T[1] + .1, 'ЗНАМЕНИТАЯ', 'РЕКЛАМА — 1931', 260, { pa: 96, pb: 96 }); return; }
  if (t < T[3] - .1) { sky(t, '#2A1A10', '#4A2A16', '#1A0E08'); dust(t, 30, '255,220,170'); const ks = [[290, 860, -.16, 1906, T[2] + .4], [790, 980, .12, 1908, T[2] + 1.4], [540, 1500, -.05, 1925, T[2] + 2.4]];
    ks.forEach(([x, y, r, yr, t0]) => { const p = eo(seg(t, t0, t0 + .6)); card(lerp(x + (x < 540 ? -600 : 600), x, p), y, 1.45, r + (1 - p) * .8, p > 0 ? 1 : 0, yr, t); });
    title(t, T[2] + .1, 'САНТА В КРАСНОМ', 'БЫЛ И РАНЬШЕ', 280, { pa: 96, pb: 96 }); chip(540, 1820, 'ОТКРЫТКИ И ОБЛОЖКИ ЖУРНАЛОВ', pop(t, T[2] + 3.4), AMBER, 44); return; }
  if (t < T[4] - .1) { sky(t, '#2A1A10', '#3A2414', '#1A0E08'); rr(80, 380, 920, 1300, 6, '#F2EAD6', '#8A8070', 4); txt('НЬЮ-ЙОРК ТАЙМС · 1927', 540, 450, 50, INK); ctx.fillStyle = INK; ctx.fillRect(120, 490, 840, 5);
    const c = seg(t, T[3] + 1.6, T[3] + 2.4), b = seg(t, T[3] + 3.0, T[3] + 3.8), bl = seg(t, T[3] + 4.4, T[3] + 5.2); ctx.save(); ctx.beginPath(); ctx.rect(100, 500, 880, 1160); ctx.clip(); santa(330, 1560, .95, t, { coat: c > 0 ? undefined : '#A8A8A8', parts: { coat: Math.max(.25, c), beard: b, belly: bl } }); ctx.restore();
    [['КРАСНАЯ ОДЕЖДА', T[3] + 1.6], ['БЕЛАЯ БОРОДА', T[3] + 3.0], ['КРУГЛЫЙ ЖИВОТ', T[3] + 4.4]].forEach(([s, t0], i) => { const k = pop(t, t0); if (!k) return; ctx.save(); ctx.translate(690, 820 + i * 200); ctx.scale(k, k); ctx.fillStyle = '#2AA84A'; ctx.beginPath(); ctx.arc(-150, 0, 34, 0, TAU); ctx.fill(); txt('✓', -150, 4, 50, '#FFF'); txt(s, 40, 0, 40, INK, { align: 'center' }); ctx.restore(); });
    title(t, T[3] + .1, 'УЖЕ В 1927', 'ЕГО ОПИСЫВАЛИ ТАК', 200, { pa: 90, pb: 78 }); return; }
  if (t < T[5] - .1) { const p = seg(t, T[4], E(4)); if (p < .55) { sky(t, '#2A2030', '#3A2A3A', '#1A1220'); floor(1600, '#5A3A2A', '#2A1A12'); glow(700, 900, 600, 'rgba(255,220,170,A)', .25);
      ctx.fillStyle = '#6A4A2A'; ctx.fillRect(560, 700, 16, 1000); ctx.fillRect(900, 700, 16, 1000); rr(520, 560, 440, 620, 8, '#F4ECD8', '#5A3A1A', 10); ctx.save(); ctx.beginPath(); ctx.rect(530, 570, 420 * clamp(p / .45), 600); ctx.clip(); ctx.fillStyle = '#E8B880'; ctx.fillRect(530, 570, 420, 600); santa(740, 1150, .7, t, { wave: .6 }); ctx.restore();
      const m = man(300, 1700, 210, t, { col: '#3A5A8A', expr: 'smile', look: 1, arms: [2.0, -.2], beard: false }); ctx.fillStyle = '#C83A3A'; ctx.beginPath(); ctx.ellipse(m.head[0] + 6, m.head[1] - 86, 100, 30, -.2, 0, TAU); ctx.fill(); ctx.strokeStyle = '#7A5A3A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(m.handF[0], m.handF[1]); ctx.lineTo(m.handF[0] + 120, m.handF[1] - 70 + Math.sin(t * 10) * 15); ctx.stroke();
      title(t, T[4] + .1, 'ХУДОЖНИК', 'ХЭДДОН САНДБЛОМ', 260, { pa: 96, pb: 84 }); chip(740, 1260, 'ТЁПЛЫЙ И ДОБРЫЙ', pop(t, T[4] + 1.4), AMBER, 44); }
    else { sky(t, '#060A20', '#101A40', '#060A18'); for (let i = 0; i < 80; i++) { ctx.fillStyle = `rgba(255,255,255,${.3 + .5 * hash(i)})`; ctx.beginPath(); ctx.arc(hash(i * 3) * W, hash(i * 7) * H, 2, 0, TAU); ctx.fill(); } const g = ctx.createRadialGradient(440, 900, 40, 540, 1000, 380); g.addColorStop(0, '#4AA8FF'); g.addColorStop(1, '#0A2A6A'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(540, 1000, 380, 0, TAU); ctx.fill(); ctx.fillStyle = '#3A9A5A'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(380 + hash(i) * 320, 760 + hash(i * 5) * 460, 60 + 50 * hash(i * 3), 40, i, 0, TAU); ctx.fill(); }
      const q = seg(t, T[4] + DURS[4] * .55, E(4)); for (let i = 0; i < 12; i++) { const k = clamp(q * 14 - i); if (k <= 0) continue; const a = i / 12 * TAU, r = 380 + 60 * hash(i), px = 540 + Math.cos(a) * r, py = 1000 + Math.sin(a) * r; santa(px, py + 60, .22 * back2(k), t); }
      title(t, T[4] + DURS[4] * .55, 'ПО ВСЕМУ', 'МИРУ', 300, { pa: 120, pb: 140 }); } return; }
  sky(t, '#0A1030', '#1A2050', '#2A1A40'); for (let i = 0; i < 4; i++) firework(200 + i * 230, 600 + 120 * hash(i), ((t - T[5]) * .7 + i * .25) % 1, 170, BULB[i]); floor(1650, '#E8EEF6', '#B8C6D8'); fir(860, 1680, .45, t, { lights: 1, deco: 1, star: 5, snow: true }); santa(430, 1700, 1.15, t, { wave: 1 }); snowfall(t, 70, .7); bokeh(t, 10, .2);
  title(t, T[5], 'НЕ ПРИДУМАЛА —', 'ПРОСЛАВИЛА', 280, { pa: 96, pb: 120 });
}
function back2(k) { const t2 = clamp(k) - 1; return 1 + t2 * t2 * (2.8 * t2 + 1.8); }
const { EV, ev } = baseEvents(LINES, T);
ev(.02, 'whoosh'); ev(.3, 'pop'); ev(1.2, 'stamp'); ev(T[1] + .3, 'neon'); for (let i = 0; i < 3; i++) ev(T[2] + .4 + i, 'whoosh'); for (let i = 0; i < 3; i++) ev(T[3] + 1.6 + i * 1.4, 'ding'); ev(T[4] + .3, 'slide');
for (let i = 0; i < 12; i++) ev(T[4] + DURS[4] * .55 + i / 14 * (DURS[4] * .45), 'pop'); ev(T[5] + .1, 'flash');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
