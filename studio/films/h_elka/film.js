// Silent New Year history reel: the banned New Year tree in the USSR. How many years? -> ≈ 7 (6–8 by city).
// Facts (zona.media 07.01.2017 «Как большевики боролись с Рождеством»; m24.ru 31.12.2016; rg.ru 28.12.2015):
// bans on felling/selling trees «в связи с религиозными обрядностями»: Moscow and Kiev 1927–1928, Leningrad 1929 (Lensovet decree).
// People kept trees secretly: carried wrapped in blankets via back stairs, curtained the windows (memoir of Irina Karum).
// 28 Dec 1935: Pavel Postyshev's letter in «Правда»: «Давайте организуем к новому году детям хорошую ёлку!». 31 Dec 1935: first Soviet New Year tree, Kharkiv.
// The Star of Bethlehem on top was replaced by a red five-pointed star (toys again from 1936). Years computed in code: 1935 − 1928 = 7 (1927→8, 1929→6).
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, snowfall, firework, wrap, baseEvents } from '../hist-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const BACK = 1935, BANS = [1927, 1928, 1929], MID = 1928, YRS = BACK - MID, YLO = BACK - BANS[2], YHI = BACK - BANS[0];
const GOLD = '#FFD45A', PINE = '#1D6B45', PINE2 = '#12482F', PINE3 = '#0B3020';
const BULB = ['#FF5A5A', '#FFD45A', '#5AC8FF', '#7CFF8A', '#FF8AE0'];
// ---------- light & fx ----------
function glow(x, y, r, col, a = 1) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
function bokeh(t, n = 14, a = .25) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = (hash(i * 3) * W + t * 14 * (hash(i) - .5) + W) % W, y = 200 + hash(i * 7) * 1500, r = 40 + 90 * hash(i * 11), c = BULB[i % 5]; ctx.globalAlpha = a * (.5 + .5 * Math.sin(t * 1.5 + i)); const g = ctx.createRadialGradient(x, y, r * .2, x, y, r); g.addColorStop(0, c); g.addColorStop(.6, c + '55'); g.addColorStop(1, c + '00'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } ctx.restore(); }
function cam(z, cx = 540, cy = 960, sx = 0, sy = 0) { ctx.translate(cx + sx, cy + sy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function shake(t, t0, a = 26) { const u = seg(t, t0, t0 + .45); if (u <= 0 || u >= 1) return [0, 0]; const k = (1 - u) * a; return [Math.sin(t * 90) * k, Math.cos(t * 77) * k]; }
// ---------- stars ----------
function starPath(n, R, r, rot = -Math.PI / 2) { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, rr2 = i % 2 ? r : R; ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.closePath(); }
function star8(x, y, R, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(Math.sin(t) * .05); glow(0, 0, R * 3, 'rgba(255,220,120,A)', .7); starPath(8, R, R * .45); ctx.fillStyle = GOLD; ctx.fill(); ctx.strokeStyle = '#B8860B'; ctx.lineWidth = R * .08; ctx.stroke(); ctx.restore(); }
function star5(x, y, R, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(Math.sin(t) * .05); glow(0, 0, R * 3, 'rgba(255,80,60,A)', .7); starPath(5, R, R * .45); const g = ctx.createLinearGradient(0, -R, 0, R); g.addColorStop(0, '#FF6A5A'); g.addColorStop(1, '#B81E1E'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#FFD45A'; ctx.lineWidth = R * .08; ctx.stroke(); ctx.restore(); }
// ---------- the tree ----------
// o: lights (0..1), candles, star: 8|5|0, deco (0..1), wrapped
function fir(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const L = o.lights ?? 1, D = o.deco ?? 1;
  ctx.fillStyle = '#5A3A24'; ctx.fillRect(-28, -70, 56, 80); rr(-110, -10, 220, 70, 12, '#8A2A2A', INK, 6);
  const tiers = 6; for (let i = 0; i < tiers; i++) { const w = 400 - i * 58, yb = -50 - i * 135, yt = yb - 230; ctx.fillStyle = [PINE3, PINE2, PINE][i % 3 === 0 ? 1 : i % 3 === 1 ? 2 : 0];
    ctx.beginPath(); ctx.moveTo(0, yt); const n = 9; for (let j = 0; j <= n; j++) { const u = j / n, px = lerp(w, -w, u), py = yb + Math.sin(u * Math.PI) * 22 + (j % 2 ? 18 : 0); ctx.lineTo(px, py); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = PINE3; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = 'rgba(120,220,150,.18)'; ctx.lineWidth = 5; for (let j = 0; j < 7; j++) { const u = (j + .5) / 7; ctx.beginPath(); ctx.moveTo(lerp(-w * .1, w * .1, u), yt + 60); ctx.lineTo(lerp(-w * .85, w * .85, u), yb + 6); ctx.stroke(); }
    if (o.snow) { ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let j = 0; j < 6; j++) { ctx.beginPath(); ctx.ellipse(lerp(-w * .8, w * .8, (j + .5) / 6), yb + 4, 34, 10, 0, 0, TAU); ctx.fill(); } } }
  if (D > 0) { // garland ropes
    ctx.strokeStyle = `rgba(255,212,90,${.8 * D})`; ctx.lineWidth = 7; for (let i = 0; i < 5; i++) { const yb = -110 - i * 135, w = 340 - i * 58; ctx.beginPath(); ctx.moveTo(-w, yb - 40); ctx.quadraticCurveTo(0, yb + 50, w, yb - 60); ctx.stroke(); }
    for (let i = 0; i < 16; i++) { const k = clamp(D * 16 - i); if (k <= 0) continue; const tier = i % 5, w = 300 - tier * 58, px = (hash(i * 5) * 2 - 1) * w * .8, py = -130 - tier * 135 + hash(i * 9) * 60, c = ['#E0303E', '#2A7AD8', '#E8B030', '#C83AC8', '#F2F2F2'][i % 5]; ctx.save(); ctx.translate(px, py); ctx.scale(k, k); const g = ctx.createRadialGradient(-10, -10, 3, 0, 0, 30); g.addColorStop(0, '#FFF'); g.addColorStop(.25, c); g.addColorStop(1, '#100810'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fill(); ctx.restore(); } }
  if (L > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 46; i++) { const tier = i % 6, w = 360 - tier * 58, u = hash(i * 13), px = (u * 2 - 1) * w * (.95 - hash(i * 3) * .3), py = -70 - tier * 135 - hash(i * 7) * 140, tw = .55 + .45 * Math.sin(t * (3 + hash(i) * 4) + i * 1.7), c = BULB[i % 5]; ctx.globalAlpha = L * tw; const g = ctx.createRadialGradient(px, py, 0, px, py, 46); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.18, c); g.addColorStop(1, c + '00'); ctx.fillStyle = g; ctx.fillRect(px - 46, py - 46, 92, 92); } ctx.restore(); }
  if (o.candles) { for (let i = 0; i < 12; i++) { const tier = i % 5, w = 320 - tier * 58, px = (hash(i * 17) * 2 - 1) * w * .8, py = -120 - tier * 135 - hash(i * 19) * 60; rr(px - 8, py - 40, 16, 40, 4, '#FFF4DA', null); const f = 1 + .2 * Math.sin(t * 15 + i * 3); glow(px, py - 52, 70 * f, 'rgba(255,200,90,A)', .8); ctx.fillStyle = '#FFE9A0'; ctx.beginPath(); ctx.ellipse(px, py - 54, 7, 15 * f, 0, 0, TAU); ctx.fill(); } }
  const top = -50 - 5 * 135 - 250; if (o.star === 8) star8(0, top, 70, t, o.starK ?? 1); if (o.star === 5) star5(0, top, 76, t, o.starK ?? 1);
  if (o.morph !== undefined) { const m = o.morph; if (m < .5) star8(0, top, 70, t, 1 - m * 2); else star5(0, top, 76, t, (m - .5) * 2); }
  ctx.restore(); }
// ---------- rooms & places ----------
function wallpaper(t, c1, c2) { ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H); ctx.fillStyle = c2; for (let y = 0; y < 1500; y += 120) for (let x = (y / 120 % 2) * 60; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, y + 20); ctx.lineTo(x + 18, y + 50); ctx.lineTo(x, y + 80); ctx.lineTo(x - 18, y + 50); ctx.closePath(); ctx.fill(); } }
function windowNight(x, y, w, h, t, curtain = 0, inside = false) { rr(x - 14, y - 14, w + 28, h + 28, 10, '#E8D8B8', INK, 6); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#0A1430'); g.addColorStop(1, '#2A3A6A'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 40; i++) { const sx = x + (hash(i) * w + Math.sin(t + i) * 10), sy = y + ((hash(i * 7) * h + t * (40 + 50 * hash(i * 3))) % h); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(sx, sy, 2 + 3 * hash(i * 5), 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#1A2244'; for (let i = 0; i < 4; i++) ctx.fillRect(x + i * w / 4 + 10, y + h * .55 - 60 * hash(i), w / 4 - 20, h); ctx.fillStyle = '#FFD87A'; for (let i = 0; i < 6; i++) ctx.fillRect(x + 30 + hash(i * 3) * (w - 60), y + h * .62 + hash(i * 5) * h * .25, 14, 18); ctx.restore();
  ctx.strokeStyle = '#E8D8B8'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * .4); ctx.lineTo(x + w, y + h * .4); ctx.stroke();
  if (curtain > 0) for (const sd of [-1, 1]) { const cw = (w / 2 + 40) * curtain, x0 = sd < 0 ? x - 40 : x + w + 40 - cw; ctx.fillStyle = '#8A1E2A'; ctx.fillRect(x0, y - 40, cw, h + 80); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 6; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x0 + cw * i / 6, y - 40); ctx.lineTo(x0 + cw * i / 6, y + h + 40); ctx.stroke(); } } }
function roomBase(t, warm = 1) { wallpaper(t, '#3A1E1A', 'rgba(255,200,140,.07)'); const g = ctx.createLinearGradient(0, 1450, 0, H); g.addColorStop(0, '#5A3420'); g.addColorStop(1, '#2A160C'); ctx.fillStyle = g; ctx.fillRect(0, 1450, W, H - 1450); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(i * 140 - 100, H); ctx.lineTo(540 + (i * 140 - 640) * .35, 1450); ctx.stroke(); } }
function forest(t) { sky(t, '#0A1430', '#1A2A5A', '#4A5A8A'); for (let l = 0; l < 3; l++) for (let i = 0; i < 9; i++) { const x = ((i * 150 + l * 70 + hash(i + l * 9) * 60 - t * (8 + l * 10)) % 1350 + 1350) % 1350 - 120, s = (.3 + l * .18) * (.75 + .5 * hash(i * 3 + l)); ctx.save(); ctx.globalAlpha = .45 + l * .27; fir(x, 1360 + l * 80 + hash(i * 7 + l) * 40, s, t, { lights: 0, deco: 0, snow: true }); ctx.restore(); } floor(1500, '#E8EEF6', '#B8C6D8'); snowfall(t, 90, .8); }
function newspaper(x, y, s, rot, k, t) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-380, -500, 780, 1020); rr(-400, -520, 800, 1040, 6, '#F2EAD6', '#8A8070', 4);
  txt('ПРАВДА', 0, -430, 110, '#B81E1E'); ctx.fillStyle = INK; ctx.fillRect(-360, -360, 720, 6); txt('28 ДЕКАБРЯ 1935', 0, -325, 34, INK); ctx.fillRect(-360, -295, 720, 3);
  ['ДАВАЙТЕ', 'ОРГАНИЗУЕМ', 'К НОВОМУ ГОДУ', 'ДЕТЯМ', 'ХОРОШУЮ ЁЛКУ!'].forEach((l, i) => txt(l, 0, -220 + i * 82, i === 4 ? 78 : 66, i === 4 ? '#B81E1E' : INK));
  ctx.fillStyle = 'rgba(40,30,20,.45)'; for (let i = 0; i < 9; i++) { ctx.fillRect(-360, 250 + i * 28, 340, 12); ctx.fillRect(20, 250 + i * 28, 340, 12); } txt('П. ПОСТЫШЕВ', 200, 480, 34, INK); ctx.restore(); }
function cal(x, y, yr, s = 1, hl = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-120, -110, 240, 220, 20, CREAM, INK, 8); rr(-120, -110, 240, 64, 20, hl ? '#2AA84A' : RED, INK, 8); txt(String(yr), 0, 30, 70, INK); ctx.restore(); }
function kid(x, y, s, t, col, ph) { const b = Math.abs(Math.sin(t * 5 + ph)) * 30; return man(x, y - b, s, t, { col, expr: 'joy', look: x < 540 ? 1 : -1, dir: x < 540 ? 1 : -1, arms: [2.5 + .3 * Math.sin(t * 5 + ph), -2.4] }); }
// ---------- scenes ----------
function scene(t) {
  if (t < T[1] - .1) { const [sx, sy] = shake(t, .55); ctx.save(); cam(1 + .1 * eo(seg(t, 0, DURS[0])), 540, 1100, sx, sy); roomBase(t); windowNight(90, 520, 300, 420, t); fir(640, 1600, 1.0, t, { lights: 1, deco: 1, star: 8 }); bokeh(t, 10, .22); ctx.restore();
    stamp(600, 1020, 'ЗАПРЕЩЕНО', pop(t, .5, .25), RED, 120, -.14, 'rgba(255,243,220,.92)');
    title(t, -.3, 'ЁЛКУ ЗАПРЕТИЛИ.', 'НА СКОЛЬКО ЛЕТ?', 250, { pa: 96, pb: 110 });
    [['1?', 230, 1.0], ['7?', 540, 1.4], ['20?', 850, 1.8]].forEach(([s, x, t0]) => { const k = pop(t, t0); if (!k) return; ctx.save(); ctx.translate(x, 1560); ctx.scale(k, k); rr(-130, -70, 260, 140, 36, CREAM, INK, 9); txt(s, 0, 4, 72, INK); ctx.restore(); });
    sub(t, 2.3, E(0), 'ПИШИ ЧИСЛО ДО ОТВЕТА', [1], 1790, 70); return; }
  if (t < T[2] - .1) { const u = seg(t, T[1], E(1)); ctx.save(); cam(lerp(1.08, 1.0, eio(u)), 540, 1000); roomBase(t); windowNight(760, 480, 240, 360, t); glow(540, 1000, 900, 'rgba(255,180,90,A)', .25); fir(540, 1580, .95, t, { lights: 0, deco: 1, candles: true, star: 8 }); kid(220, 1700, 150, t, '#3A7AD8', 0); kid(860, 1700, 150, t, '#D84A8A', 1.5); ctx.restore(); dust(t, 30, '255,220,160');
    chip(540, 150, 'РОССИЯ · ДО 1917 ГОДА', pop(t, T[1]), CREAM, 50); title(t, T[1] + .1, 'РОЖДЕСТВЕНСКАЯ', 'ЁЛКА СО СВЕЧАМИ', 320, { pa: 92, pb: 84 }); return; }
  if (t < T[3] - .1) { forest(t); const lumber = man(lerp(-100, 330, eo(seg(t, T[2], T[2] + 1.2))), 1620, 170, t, { col: '#5A6A3A', expr: 'flat', look: 1, walk: t * 6, arms: [1.2, .2] });
    const ax = lumber.handF; ctx.save(); ctx.translate(ax[0], ax[1]); ctx.rotate(-.6 + .3 * Math.sin(t * 6)); ctx.fillStyle = '#7A4A1E'; ctx.fillRect(-6, -110, 12, 120); ctx.fillStyle = '#9AA4B0'; ctx.beginPath(); ctx.moveTo(6, -110); ctx.lineTo(50, -120); ctx.lineTo(50, -60); ctx.lineTo(6, -75); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    // ban sign
    const k = pop(t, T[2] + 1.2); if (k) { ctx.save(); ctx.translate(760, 1300); ctx.scale(k, k); ctx.fillStyle = '#5A3A24'; ctx.fillRect(-10, 0, 20, 330); ctx.beginPath(); ctx.arc(0, -40, 150, 0, TAU); ctx.fillStyle = '#FFF'; ctx.fill(); ctx.strokeStyle = RED; ctx.lineWidth = 26; ctx.stroke(); fir(0, 30, .14, t, { lights: 0, deco: 0 }); ctx.strokeStyle = RED; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(-105, -145); ctx.lineTo(105, 65); ctx.stroke(); ctx.restore(); }
    if (k > .8) { ctx.save(); ctx.translate(lumber.head[0] + 70, lumber.head[1] - 90); txt('!', 0, 0, 110, RED, { stroke: INK }); ctx.restore(); }
    title(t, T[2] + .1, 'РУБИТЬ И ПРОДАВАТЬ', 'ЁЛКИ — НЕЛЬЗЯ', 250, { pa: 80, pb: 96 });
    [['МОСКВА, КИЕВ · 1927–1928', 500, T[2] + 1.8], ['ЛЕНИНГРАД · 1929', 590, T[2] + 2.3]].forEach(([s, y, t0]) => chip(540, y, s, pop(t, t0), AMBER, 50));
    sub(t, T[2] + 2.8, E(2), '«РЕЛИГИОЗНЫЙ ОБРЯД»', [0, 1], 1800, 80); return; }
  if (t < T[4] - .1) { const p = seg(t, T[3], E(3)); if (p < .5) { // back stairs: carrying a wrapped tree
      sky(t, '#0E0A16', '#1A1426', '#0A0810'); ctx.fillStyle = '#2A2236'; for (let i = 0; i < 9; i++) { ctx.fillRect(0, 1800 - i * 110, 160 + i * 110, 110); } glow(980, 300, 420, 'rgba(200,210,255,A)', .2);
      const q = eo(p * 2), x = lerp(220, 760, q), y = lerp(1700, 980, q); const m = man(x, y, 170, t, { col: '#4A4A5A', expr: 'worried', look: -1, walk: t * 7, arms: [1.4, 1.2] });
      ctx.save(); ctx.translate(m.handF[0] + 10, m.handF[1] - 30); ctx.rotate(-.5); rr(-50, -230, 100, 300, 40, '#6A4A8A', INK, 6); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-50, -180 + i * 60); ctx.lineTo(50, -160 + i * 60); ctx.stroke(); } ctx.fillStyle = PINE; ctx.beginPath(); ctx.moveTo(-20, -230); ctx.lineTo(0, -290); ctx.lineTo(20, -230); ctx.fill(); ctx.restore();
      chip(540, 1820, 'ЁЛКУ ПРЯТАЛИ В ОДЕЯЛО', pop(t, T[3] + .5), AMBER, 50);
    } else { // window from the street, curtains closing
      sky(t, '#0A1020', '#16203A', '#0A0E1C'); ctx.fillStyle = '#2A2A3A'; ctx.fillRect(140, 380, 800, 1200); for (let i = 0; i < 6; i++) { rr(200 + (i % 2) * 400, 460 + Math.floor(i / 2) * 380, 280, 300, 6, '#141824', '#3A3A4A', 6); }
      const wx = 340, wy = 830, ww = 400, wh = 470, c = eio(seg(t, T[3] + DURS[3] * .55, T[3] + DURS[3] * .9)); ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); ctx.fillStyle = '#4A2A1A'; ctx.fillRect(wx, wy, ww, wh); glow(wx + ww / 2, wy + wh * .6, 340, 'rgba(255,190,100,A)', .9); fir(wx + ww / 2, wy + wh + 30, .4, t, { lights: 1, deco: 1, star: 8 }); ctx.restore();
      rr(wx - 14, wy - 14, ww + 28, wh + 28, 8, null, '#C8B8A0', 14); for (const sd of [-1, 1]) { const cw = (ww / 2) * c, x0 = sd < 0 ? wx : wx + ww - cw; ctx.fillStyle = '#7A1A24'; ctx.fillRect(x0, wy, cw, wh); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 6; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x0 + cw * i / 5, wy); ctx.lineTo(x0 + cw * i / 5, wy + wh); ctx.stroke(); } }
      if (c > .9) glow(wx + ww / 2, wy + wh / 2, 260, 'rgba(255,170,80,A)', .25 + .1 * Math.sin(t * 4)); snowfall(t, 70, .7);
      chip(540, 1700, 'ОКНА ЗАВЕШИВАЛИ', pop(t, T[3] + DURS[3] * .5), AMBER, 56); }
    title(t, T[3] + .1, 'А ДОМА —', 'ТАЙКОМ', 300, { pa: 104, pb: 130 }); return; }
  if (t < T[5] - .1) { sky(t, '#2A1A10', '#4A2A16', '#1A0E08'); dust(t, 40, '255,220,170'); const u = seg(t, T[4], T[4] + .9);
    newspaper(540, 1020, lerp(.35, .95, eo(u)), lerp(-2.6, -.04, eo(u)), 1, t); chip(540, 220, 'ВЫШЛО ПИСЬМО В ГАЗЕТЕ', pop(t, T[4] + .2), CREAM, 50);
    sub(t, T[4] + 1.6, E(4), 'И ЁЛКУ ВЕРНУЛИ', [2], 1800, 92); return; }
  if (t < T[6] - .1) { const u = seg(t, T[5], E(5)); sky(t, '#0A1030', '#1A2050', '#2A1A40'); for (let i = 0; i < 5; i++) firework(180 + i * 180, 380 + 120 * hash(i * 3), seg(t, T[5] + .6 + i * .45, T[5] + 1.8 + i * .45), 150, BULB[i]);
    ctx.save(); cam(lerp(1.15, 1.0, eio(u)), 540, 900); floor(1560, '#3A2A4A', '#1A1226'); glow(540, 1000, 800, 'rgba(255,120,90,A)', .25 * eo(seg(t, T[5] + .6, T[5] + 1.6))); fir(540, 1640, 1.05, t, { lights: eo(seg(t, T[5] + .4, T[5] + 1.4)), deco: seg(t, T[5] + .2, T[5] + 1.6), morph: seg(t, T[5] + 1.8, T[5] + 2.6), snow: false });
    for (let i = 0; i < 6; i++) kid(120 + i * 168 + (i > 2 ? 0 : 0), 1840, 105, t, BULB[i % 5], i); ctx.restore(); bokeh(t, 12, .2);
    chip(540, 150, 'ХАРЬКОВ · 31.12.1935', pop(t, T[5]), CREAM, 52); title(t, T[5] + .1, 'ПЕРВАЯ', 'НОВОГОДНЯЯ ЁЛКА', 290, { pa: 104, pb: 88 });
    chip(540, 470, 'ЗВЕЗДА ТЕПЕРЬ КРАСНАЯ', pop(t, T[5] + 2.6), '#FF6A5A', 48); return; }
  if (t < T[7] - .1) { sky(t, '#0A1430', '#16224A', '#0A1028'); snowfall(t, 60, .5); bokeh(t, 8, .18); chip(540, 140, 'ОТВЕТ', pop(t, T[6]), RED, 60);
    const n = Math.round(YRS * eo(seg(t, T[6] + .2, T[6] + 1.4))); title(t, T[6] + .1, '≈ ' + n, 'ЛЕТ', 410, { pa: 230, pb: 120, ca: AMBER, cb: CREAM });
    const y = 880, x0 = 170, x1 = 910, k = eo(seg(t, T[6] + 1.4, T[6] + 2.4)); cal(x0, y, MID, .9 * pop(t, T[6] + 1.3)); if (k > 0) { ctx.strokeStyle = CREAM; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + 120, y); ctx.lineTo(lerp(x0 + 120, x1 - 120, k), y); ctx.stroke(); for (let i = 1; i < YRS; i++) { const xi = lerp(x0 + 120, x1 - 120, i / YRS); if (xi < lerp(x0 + 120, x1 - 120, k)) { ctx.fillStyle = CREAM; ctx.beginPath(); ctx.arc(xi, y, 12, 0, TAU); ctx.fill(); } } }
    if (k > .97) cal(x1, y, BACK, .9, true); fir(540, 1700, .6, t, { lights: 1, deco: 1, star: 5 });
    chip(540, 1090, `В РАЗНЫХ ГОРОДАХ — ОТ ${YLO} ДО ${YHI} ЛЕТ`, pop(t, T[6] + 2.6), AMBER, 44); return; }
  sky(t, '#0A1030', '#1A2050', '#2A1A40'); for (let i = 0; i < 4; i++) firework(200 + i * 230, 600 + 150 * hash(i), ((t - T[7]) * .7 + i * .25) % 1, 170, BULB[i]); floor(1600, '#3A2A4A', '#1A1226'); fir(540, 1680, .95, t, { lights: 1, deco: 1, star: 5 }); snowfall(t, 70, .7); bokeh(t, 12, .25);
  title(t, T[7], 'А ТЫ', 'УГАДАЛ?', 300, { pa: 120, pb: 150 }); sub(t, T[7] + .4, DUR, 'ПИШИ СВОЁ ЧИСЛО ↓', [2], 1800, 90);
}
const { EV: E0, ev } = baseEvents(LINES, T); const EV = E0.filter(e => e.type !== 'voice');
ev(.02, 'whoosh'); ev(.5, 'stamp'); [1.0, 1.4, 1.8].forEach(x => ev(x, 'pop')); ev(T[1] + .3, 'ding'); ev(T[2] + 1.2, 'stamp'); ev(T[2] + 1.8, 'pop'); ev(T[2] + 2.3, 'pop');
for (let i = 0; i < 6; i++) ev(T[3] + .2 + i * .3, 'step'); ev(T[3] + DURS[3] * .55, 'slide'); ev(T[4] + .05, 'whoosh'); ev(T[4] + .9, 'snap'); ev(T[4] + 1.6, 'ding');
ev(T[5] + .4, 'neon'); for (let i = 0; i < 5; i++) ev(T[5] + .6 + i * .45, 'flash'); ev(T[5] + 2.2, 'ding'); for (let i = 0; i < 8; i++) ev(T[6] + .2 + i * .15, 'tick'); ev(T[6] + 1.4, 'correct'); ev(T[6] + 2.6, 'pop'); ev(T[7] + .4, 'pop');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
