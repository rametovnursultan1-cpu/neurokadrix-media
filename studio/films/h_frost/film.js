// Voiced Short (no interactivity, seamless loop): the last Thames Frost Fair, London, February 1814.
// Facts (janeaustensworld.com «The last frost fair»; Scientific American blog «Frost Fairs, the Little Ice Age…»; Museum of London; crouchrarebooks «printing on ice»):
// Feb 1814, ≈4 days; booths of bakers, butchers, barbers; the route across was «Freezeland Street»; printers printed souvenir sheets on the ice;
// an elephant was led across the river below Blackfriars Bridge; the last frost fair — old London Bridge's ≈19 narrow arches slowed the river like a dam;
// after the old bridge was demolished (and the banks embanked) the faster Thames no longer froze over.
// New today: word-by-word karaoke captions (kit.js karaoke) for sound-off viewers.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, floor, title, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, snowfall, wrapLoop, baseEvents, karaoke } from '../hist-common/kit.js';
import { glow, cam, shake, GOLD } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .2); const E = i => T[i] + DURS[i]; const M = i => T[i] + DURS[i] * .5;
const RIVER = '#3A6A9A', ICEW = '#E8F2FA', ICEB = '#B8D0E6', STONE = '#8A8478', COATS = ['#8A2A2A', '#2A4A7A', '#4A6A2A', '#6A4A8A', '#9A6A2A'];
// ---------- props ----------
function skyline(t, y = 1000, c = '#5A6478') { ctx.fillStyle = c; for (let i = 0; i < 14; i++) { const x = i * 85 - 20, h = 90 + 120 * hash(i * 7); ctx.fillRect(x, y - h, 80, h); ctx.fillRect(x + 50, y - h - 50, 14, 50); }
  ctx.beginPath(); ctx.arc(700, y - 210, 110, Math.PI, 0); ctx.fill(); ctx.fillRect(590, y - 210, 220, 210); ctx.fillRect(690, y - 380, 20, 70); ctx.beginPath(); ctx.arc(700, y - 385, 16, 0, TAU); ctx.fill(); }
function winterSky(t) { sky(t, '#8E9EB4', '#B8C4D4', '#DCE4EE'); }
function iceField(y = 1100, cr = 0) { floor(y, ICEW, ICEB); ctx.strokeStyle = 'rgba(120,150,180,.5)'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { const x = hash(i) * W, yy = y + 40 + hash(i * 3) * (H - y - 60); ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 80 + 60 * hash(i * 5), yy + 20); ctx.stroke(); }
  if (cr > 0) { ctx.strokeStyle = 'rgba(40,70,110,.85)'; ctx.lineWidth = 6; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .3, L = 420 * cr * (.6 + .4 * hash(i)); ctx.beginPath(); ctx.moveTo(540, 1700); let px = 540, py = 1700; for (let k = 1; k <= 4; k++) { px = 540 + Math.cos(a) * L * k / 4 + (hash(i * 9 + k) - .5) * 40; py = 1700 + Math.sin(a) * L * k / 4 * .45; ctx.lineTo(px, py); } ctx.stroke(); } } }
function elephant(x, y, s, t, o = {}) { const col = '#9AA0AA', ln = '#4A505A', st = o.walk !== undefined ? Math.sin(o.walk) * 18 : 0; ctx.save(); ctx.translate(x, y); ctx.scale((o.dir ?? 1) * s, s); ctx.fillStyle = col; ctx.strokeStyle = ln; ctx.lineWidth = 6;
  for (const [lx, p] of [[-110, 1], [-50, -1], [70, 1], [130, -1]]) { ctx.beginPath(); ctx.roundRect(lx - 28 + st * p, -150, 56, 150, 18); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, -210, 200, 130, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(200, -260, 95, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#868C96'; ctx.beginPath(); ctx.ellipse(150, -270, 62, 88, -.3, 0, TAU); ctx.fill(); ctx.stroke();
  const tr = Math.sin(t * 2.5) * .3 + (o.trunkUp ?? 0); ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.strokeStyle = ln; ctx.beginPath(); ctx.moveTo(270, -250); ctx.quadraticCurveTo(340, -150 - tr * 160, 320 + tr * 40, -60 - tr * 330); ctx.stroke(); ctx.lineWidth = 34; ctx.strokeStyle = col; ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(225, -285, 11, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.moveTo(250, -205); ctx.lineTo(300, -175); ctx.lineTo(255, -185); ctx.fill();
  ctx.fillStyle = '#B8202A'; ctx.beginPath(); ctx.ellipse(-10, -330, 120, 30, 0, 0, TAU); ctx.fill(); ctx.fillStyle = GOLD; ctx.fillRect(-120, -336, 220, 10); ctx.restore(); }
function tophat(m, s, col = INK) { const hr = s * .46, [hx, hy] = m.head; ctx.fillStyle = col; ctx.fillRect(hx - hr * .6, hy - hr * 1.9, hr * 1.2, hr * 1.2); ctx.fillRect(hx - hr * .95, hy - hr * .78, hr * 1.9, hr * .2); }
function walker(x, y, s, t, i, o = {}) { const m = man(x, y, s, t, { col: COATS[i % 5], sleeve: '#2A2026', walk: o.walk, expr: o.expr ?? 'smile', look: o.look ?? .3, dir: o.dir, arms: o.arms }); if (i % 2 === 0) tophat(m, s); else { const hr = s * .46, [hx, hy] = m.head; ctx.fillStyle = ['#C83A3A', '#3A7AC8', '#E8E0C8'][i % 3]; ctx.beginPath(); ctx.arc(hx, hy - hr * .5, hr * .85, Math.PI, TAU); ctx.fill(); } return m; }
function booth(x, y, s, k, col = '#C83A3A', lbl = '') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); rr(-150, -260, 300, 260, 6, '#F2E6CC', '#6A4A2A', 6); for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#F6F0E0' : col; ctx.beginPath(); ctx.moveTo(-170 + i * 68, -260); ctx.lineTo(-170 + (i + 1) * 68, -260); ctx.lineTo(0, -420); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -420); ctx.lineTo(0, -500); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -500); ctx.lineTo(70, -480); ctx.lineTo(0, -460); ctx.fill(); rr(-110, -200, 220, 120, 10, '#3A2A1E', null); if (lbl) txt(lbl, 0, -30, 44, '#6A2A1A'); ctx.restore(); }
function press(x, y, s, t, down) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#7A4A2A'; ctx.strokeStyle = '#3A200E'; ctx.lineWidth = 6; ctx.fillRect(-200, -600, 50, 600); ctx.fillRect(150, -600, 50, 600); ctx.fillRect(-220, -640, 440, 60); ctx.strokeRect(-220, -640, 440, 60);
  const py = -470 + 140 * down; ctx.fillStyle = '#5A3A1E'; ctx.fillRect(-12, -580, 24, py + 580); rr(-150, py, 300, 50, 6, '#6A4A2A', '#3A200E', 6); ctx.save(); ctx.translate(0, -540); ctx.rotate(-.9 + 1.2 * down); ctx.fillStyle = '#A8A8B0'; ctx.fillRect(0, -10, 260, 20); ctx.restore();
  rr(-180, -260, 360, 40, 6, '#3A2A1E', null); rr(-130, -300, 260, 40, 4, '#FFF8E8', '#8A7A5A', 3); ctx.fillRect(-190, -220, 380, 220); ctx.restore(); }
function bridge(t, y, n, col = STONE) { const w = W + 200, aw = w / n; ctx.fillStyle = col; ctx.fillRect(-100, y - 260, w, 120); for (let i = 0; i < n; i++) { const x = -100 + i * aw; ctx.fillRect(x, y - 150, aw * .3, 150); ctx.beginPath(); ctx.moveTo(x + aw * .3, y - 140); ctx.lineTo(x + aw, y - 140); ctx.lineTo(x + aw, y); ctx.lineTo(x + aw * .3, y); ctx.closePath(); ctx.save(); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(x + aw * .3, y - 140, aw * .7, 60 - aw * .05); ctx.restore(); }
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; ctx.strokeRect(-100, y - 260, w, 120); ctx.fillStyle = '#6A645A'; for (let i = 0; i < 30; i++) ctx.fillRect(-100 + i * 44, y - 290, 20, 30); }
function water(t, y0, y1, sp = 1, col = RIVER) { ctx.fillStyle = col; ctx.fillRect(-60, y0, W + 120, y1 - y0); ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 5; for (let i = 0; i < 26; i++) { const x = (hash(i) * W + t * 140 * sp * (1 + hash(i * 3))) % (W + 200) - 100, y = y0 + 20 + hash(i * 7) * (y1 - y0 - 40); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60 + 60 * sp, y); ctx.stroke(); } }
// ---------- hook: the elephant walks across the ice and the ice creaks ----------
function hookScene(t) { const [sx, sy] = shake(t, 1.1, 24); ctx.save(); cam(1.06 + .05 * eo(seg(t, 0, 2.5)), 540, 1050, sx, sy); winterSky(t); skyline(t, 1080); iceField(1080, eo(seg(t, 1.1, 1.6)) * (1 - seg(t, 2.2, 3)));
  for (let i = 0; i < 7; i++) walker(90 + i * 150, 1240, 90, t, i, { arms: [2.3 + Math.sin(t * 8 + i) * .3, -2.3], expr: 'joy', look: 0 });
  const ex = lerp(400, 500, seg(t, 0, 3)); elephant(ex, 1720, 1.3, t, { walk: t * 4.5 }); walker(ex + 520, 1800, 140, t, 0, { walk: t * 6, look: -1, dir: -1, arms: [.2, 1.6] }); snowfall(t, 40, .6); ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { hookScene(t); title(t, -.3, 'СЛОН', 'НА ТЕМЗЕ', 270, { pa: 190, pb: 170 }); chip(540, 560, 'ЛОНДОН · 1814', pop(t, -.3), CREAM, 52); stamp(780, 900, 'ХРУСТЬ!', pop(t, 1.1), '#2A5A8A', 96, .12, CREAM); return; }
  if (t < T[2] - .1) { const b = t > M(1); // A: the river freezes from the banks to the middle · B: thermometer plunges
    ctx.save(); cam(1 + .06 * eio(seg(t, T[1], E(1))), 540, 1000); winterSky(t); skyline(t, 1000); water(t, 1000, H, 1 - seg(t, T[1], M(1)));
    const u = eo(seg(t, T[1] + .2, M(1) + .3)); ctx.fillStyle = ICEW; ctx.fillRect(-60, 1000, (W / 2 + 60) * u, H); ctx.fillRect(W - (W / 2 + 60) * u, 1000, (W / 2 + 60) * u + 60, H); ctx.fillRect(-60, 1000, W + 120, (H - 1000) * u * .15);
    if (b) { const v = seg(t, M(1), E(1)); rr(420, 640, 240, 980, 120, 'rgba(255,255,255,.92)', INK, 8); ctx.fillStyle = '#C83A3A'; const top = lerp(800, 1380, eo(v)); rr(505, top, 70, 1540 - top, 35, '#C83A3A', null); ctx.beginPath(); ctx.arc(540, 1520, 80, 0, TAU); ctx.fill(); for (let i = 0; i < 8; i++) ctx.fillRect(600, 760 + i * 80, 40, 8); }
    ctx.restore(); snowfall(t, 70, .7); chip(540, 560, 'ФЕВРАЛЬ 1814', pop(t, T[1] + .2), CREAM, 52); if (b) stamp(540, 1150, 'МОРОЗ!', pop(t, M(1) + .5), '#2A5A8A', 110, -.1, CREAM);
    title(t, T[1] + .05, 'РЕКА', 'ВСТАЛА', 280, { pa: 190, pb: 190 }); return; }
  if (t < T[3] - .1) { const b = t > M(2); // A: booths pop up on the ice · B: crowd walks between them, labels
    ctx.save(); cam(b ? 1.12 : 1, 540, 1250); winterSky(t); skyline(t, 1000); iceField(1000);
    const L = [['#C83A3A', 'ПИРОГИ'], ['#2A6AB8', 'МЯСО'], ['#3A8A4A', ''], ['#C8902A', 'БРИТЬЁ'], ['#8A3AA8', '']];
    L.forEach(([c, l], i) => booth(130 + i * 205, 1300 + (i % 2) * 40, .62, pop(t, T[2] + .2 + i * .3), c, l));
    if (b) for (let i = 0; i < 6; i++) { const u = ((t - M(2)) * .12 + i / 6) % 1; walker(lerp(-100, 1180, u), 1720 + (i % 2) * 70, 140, t, i, { walk: t * 7 + i }); }
    else for (let i = 0; i < 3; i++) walker(250 + i * 300, 1760, 140, t, i + 1, { expr: 'joy', arms: [2.3 + Math.sin(t * 6 + i) * .3, -2.3] });
    ctx.restore(); title(t, T[2] + .05, 'ГОРОДОК', 'НА ЛЬДУ', 280, { pa: 170, pb: 180 }); return; }
  if (t < T[4] - .1) { const b = t > M(3); // A: signpost «Морозная страна» + walkers · B: the press stamps a sheet that flies to camera
    ctx.save(); winterSky(t); skyline(t, 1000); iceField(1000);
    if (!b) { cam(1.05, 540, 1100); ctx.fillStyle = '#6A4A2A'; ctx.fillRect(520, 900, 40, 800); ctx.save(); ctx.translate(540, 980); ctx.rotate(-.06 + .03 * Math.sin(t * 2)); rr(-380, -80, 760, 160, 20, '#F2E6CC', '#6A4A2A', 8); txt('МОРОЗНАЯ СТРАНА', 0, -14, 62, '#6A2A1A'); txt('FREEZELAND STREET', 0, 46, 34, '#8A6A4A'); ctx.restore();
      for (let i = 0; i < 5; i++) { const u = ((t - T[3]) * .14 + i / 5) % 1; walker(lerp(-100, 1180, u), 1680 + (i % 2) * 90, 130, t, i, { walk: t * 7 + i }); } }
    else { const ph = (t - M(3)) % 1.2, down = ph < .25 ? eo(ph / .25) : 1 - seg(ph, .35, .7); cam(1.1, 540, 1250); press(540, 1760, 1.1, t, down); man(860, 1800, 170, t, { col: '#4A3A2A', arms: [1.6 - down * .6, -.2], dir: -1, look: -1, expr: 'joy' });
      const f = seg(t, M(3) + .4, M(3) + 1.3); if (f > 0) { ctx.save(); ctx.translate(lerp(540, 540, f), lerp(1430, 900, eo(f))); ctx.rotate(lerp(0, -.08, f)); const z = lerp(.3, 1, eo(f)); ctx.scale(z, z); rr(-330, -230, 660, 460, 10, '#FFF4DC', '#8A7A5A', 6); txt('НАПЕЧАТАНО', 0, -120, 66, '#3A2A1E'); txt('НА ТЕМЗЕ', 0, -40, 66, '#3A2A1E'); txt('1814', 0, 80, 110, '#8A2A1A'); ctx.restore(); } }
    ctx.restore(); title(t, T[3] + .05, b ? 'ПЕЧАТЬ' : 'УЛИЦА', b ? 'НА ЛЬДУ' : 'НА РЕКЕ', 280, { pa: 180, pb: 180 }); return; }
  if (t < T[5] - .1) { const b = t > M(4); // A: Blackfriars bridge, the elephant walks below it · B: close-up foot, the ice holds
    ctx.save(); if (!b) { cam(1, 540, 1000); winterSky(t); skyline(t, 900, '#6A7488'); iceField(1100); bridge(t, 1150, 5, '#9A9488'); txt('БЛЭКФРАЙЕРС', 540, 960, 48, CREAM, { stroke: INK }); const ex = lerp(150, 700, seg(t, T[4], M(4))); elephant(ex, 1720, 1.1, t, { walk: t * 4.5 }); for (let i = 0; i < 6; i++) walker(80 + i * 190, 1880, 110, t, i, { arms: [2.3 + Math.sin(t * 7 + i) * .3, -2.3], expr: 'joy' }); }
    else { const u = seg(t, M(4), M(4) + .5); cam(2.1, 600, 1640); winterSky(t); iceField(1300, .25 * u * (1 - seg(t, M(4) + .6, M(4) + 1.4))); elephant(520, 1760, 1.2, t, { walk: Math.PI * .5 + u * 1.5 }); }
    ctx.restore(); if (b) stamp(540, 1000, 'ВЫДЕРЖАЛ!', pop(t, M(4) + .6), '#2E8A4A', 120, -.08, CREAM);
    title(t, T[4] + .05, 'НАСТОЯЩИЙ', 'СЛОН', 280, { pa: 150, pb: 200 }); return; }
  if (t < T[6] - .1) { const b = t > M(5); // A: four day tiles · B: sun, drips, booths tilt
    ctx.save(); if (!b) { winterSky(t); skyline(t, 1000); iceField(1000); for (let i = 0; i < 4; i++) { const k = pop(t, T[5] + .15 + i * .3); if (k <= 0) continue; ctx.save(); ctx.translate(200 + i * 227, 1300); ctx.scale(k, k); rr(-95, -120, 190, 240, 20, '#FFF8EA', INK, 6); rr(-95, -120, 190, 60, 20, '#C83A3A', null); txt(String(i + 1), 0, 30, 110, INK); ctx.restore(); } txt('ДНЯ', 540, 1560, 90, CREAM, { stroke: INK }); }
    else { const u = seg(t, M(5), E(5) + .3); sky(t, '#9AC0E0', '#C8DCEC', '#E8F0F6'); ctx.fillStyle = '#FFE680'; glow(840, 420, 300, 'rgba(255,230,140,A)', .6); ctx.beginPath(); ctx.arc(840, 420, 100, 0, TAU); ctx.fill(); skyline(t, 1000); water(t, 1000, H, .3); iceField(1000, 0); ctx.fillStyle = RIVER; for (let i = 0; i < 8; i++) { ctx.globalAlpha = u; ctx.beginPath(); ctx.ellipse(hash(i) * W, 1150 + hash(i * 3) * 600, 120 * u + 30, 30 * u + 8, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
      for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(220 + i * 320, 1500 + i * 60); ctx.rotate((i - 1) * .25 * u); booth(0, 0, .6, 1, ['#C83A3A', '#2A6AB8', '#C8902A'][i]); ctx.restore(); } }
    ctx.restore(); title(t, T[5] + .05, b ? 'ОТТЕПЕЛЬ' : '4 ДНЯ', b ? '' : 'ПРАЗДНИКА', 280, { pa: 190, pb: 150 }); return; }
  if (t < T[7] - .1) { // floes drift away, «ПОСЛЕДНЯЯ»
    ctx.save(); cam(1.05, 540, 1000); sky(t, '#4A5A70', '#7A8AA0', '#A8B4C4'); skyline(t, 1000, '#3A4458'); water(t, 1000, H, 1.4, '#2A5480'); for (let i = 0; i < 9; i++) { const x = (hash(i) * 1100 + (t - T[6]) * (120 + 80 * hash(i * 3))) % 1300 - 110; ctx.fillStyle = ICEW; ctx.beginPath(); ctx.ellipse(x, 1150 + hash(i * 7) * 650, 110 + 60 * hash(i), 34, 0, 0, TAU); ctx.fill(); } ctx.restore();
    stamp(540, 1050, 'ПОСЛЕДНЯЯ', pop(t, T[6] + .5), RED, 120, -.1, CREAM); title(t, T[6] + .05, 'БОЛЬШЕ', 'НИКОГДА', 280, { pa: 190, pb: 180 }); return; }
  if (t < T[8] - .1) { const b = t > M(7); // A: old London Bridge — 19 narrow arches hold the water like a dam · B: the bridge goes, the river runs fast, no ice
    ctx.save(); winterSky(t); skyline(t, 900);
    if (!b) { water(t, 900, 1300, .2, '#3A6A9A'); ctx.fillStyle = ICEW; ctx.fillRect(-60, 1000, W + 120, 300); water(t, 1300, H, 1.6, '#2A5A8A'); ctx.save(); ctx.translate(0, 0); bridge(t, 1380, 19, '#7A7468'); ctx.restore(); for (let i = 0; i < 6; i++) { const y = 1460 + i * 60; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(100 + i * 150, y); ctx.lineTo(160 + i * 150, y + 20); ctx.stroke(); }
      chip(540, 1120, 'УЗКИЕ АРКИ = ПЛОТИНА', pop(t, T[7] + .6), CREAM, 50); }
    else { const u = seg(t, M(7), M(7) + .8); water(t, 900, H, 2.6, '#2A5A8A'); if (u < 1) { ctx.save(); ctx.globalAlpha = 1 - u; ctx.translate(0, 600 * u * u); bridge(t, 1380, 19, '#7A7468'); ctx.restore(); }
      for (let i = 0; i < 7; i++) { const x = ((t - M(7)) * 600 + i * 200) % 1300 - 110, y = 1050 + i * 120; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 160, y); ctx.lineTo(x + 130, y - 22); ctx.moveTo(x + 160, y); ctx.lineTo(x + 130, y + 22); ctx.stroke(); }
      stamp(540, 1150, 'НЕ ЗАМЕРЗАЕТ', pop(t, M(7) + .9), '#2A5A8A', 96, -.08, CREAM); }
    ctx.restore(); title(t, T[7] + .05, 'СТАРЫЙ', 'МОСТ', 280, { pa: 190, pb: 200 }); return; }
  // ending: A: sepia souvenir print of the elephant · B: back to the hook frame → loop
  const b = t > M(8); if (!b) { ctx.save(); sky(t, '#E8D8B0', '#E0CC9C', '#C8B080'); rr(90, 640, 900, 1060, 10, '#F4E6C2', '#6A4A2A', 14); ctx.save(); ctx.beginPath(); ctx.rect(110, 660, 860, 1020); ctx.clip(); ctx.globalAlpha = .85; skyline(t, 1150, '#8A7A5A'); ctx.fillStyle = '#EDE0C0'; ctx.fillRect(110, 1150, 860, 530); elephant(470, 1560, .95, t, { walk: t * 4 }); ctx.restore(); txt('ЯРМАРКА НА ЛЬДУ · 1814', 540, 1620, 46, '#5A3A1E'); ctx.restore(); title(t, T[8] + .05, 'ПОСЛЕДНИЙ', 'ПРАЗДНИК', 280, { pa: 160, pb: 170 }); return; }
  hookScene(0); title(0, -.3, 'СЛОН', 'НА ТЕМЗЕ', 270, { pa: 190, pb: 170 }); chip(540, 560, 'ЛОНДОН · 1814', pop(0, -.3), CREAM, 52);
}
function full(t) { scene(t); karaoke(t, LINES, T, DURS); }
const { EV, ev } = baseEvents(LINES, T);
ev(0, 'strike'); ev(.02, 'stamp'); for (let i = 0; i < 6; i++) ev(i * .5, 'step'); ev(1.1, 'snap'); ev(1.12, 'stamp'); ev(T[1] + .3, 'slide'); ev(M(1) + .5, 'stamp');
for (let i = 0; i < 5; i++) ev(T[2] + .2 + i * .3, 'pop'); for (let i = 0; i < 3; i++) ev(M(3) + i * 1.2, 'stamp'); ev(M(3) + .4, 'whoosh'); for (let i = 0; i < 5; i++) ev(T[4] + i * .45, 'step'); ev(M(4) + .2, 'step'); ev(M(4) + .6, 'stamp');
for (let i = 0; i < 4; i++) ev(T[5] + .15 + i * .3, 'tick'); ev(M(5), 'slide'); ev(T[6] + .5, 'stamp'); ev(M(7), 'fall'); ev(M(7) + .9, 'stamp'); ev(M(8), 'whoosh');
EV.sort((a, b) => a.t - b.t);
const render = wrapLoop(full, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
