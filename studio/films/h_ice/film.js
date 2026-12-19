// History reel (voice, RU): yakhchal — Persian desert ice house. Conical domes over an underground ice pit; walls of sarooj (sand, clay, egg whites, lime, goat hair, ash) — thick, heat-resistant; high vents let hot air out, cool air settles below; in the cold months water was channelled along shade walls so it froze faster, the ice was stored year-round (faloodeh); in use from ≈400 BC by some estimates (atlasobscura.com/places/yakhchals; ancient-origins.net). Answer: ЛЁД.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const CLAY = '#C98A55', CLAY2 = '#A86A3A', SAND = '#F0C27A', ICE = '#BFEAFF', ICE2 = '#7FC8EE', HOT = '#FF6A3A';
// conical dome: base centre x,y, half-width w, k = built fraction (0..1), cut = cross-section
function dome(x, y, w, k = 1, o = {}) { const h = w * 1.7, top = y - h * k; ctx.save();
  ctx.beginPath(); ctx.rect(-100, top, W + 200, y - top + 2); ctx.clip();
  ctx.fillStyle = CLAY; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.bezierCurveTo(x - w * .95, y - h * .55, x - w * .35, y - h * .92, x - w * .08, y - h); ctx.lineTo(x + w * .08, y - h); ctx.bezierCurveTo(x + w * .35, y - h * .92, x + w * .95, y - h * .55, x + w, y); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(90,40,10,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.lineTo(x + w * .08, y - h); ctx.bezierCurveTo(x + w * .35, y - h * .92, x + w * .95, y - h * .55, x + w, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = CLAY2; ctx.lineWidth = 5; for (let i = 1; i < 9; i++) { const yy = y - h * i / 9, f = i / 9, hw = w * (1 - Math.pow(f, 1.6)) * .97; ctx.beginPath(); ctx.moveTo(x - hw, yy); ctx.quadraticCurveTo(x, yy + 14, x + hw, yy); ctx.stroke(); }
  if (o.cut) { ctx.fillStyle = '#3A2418'; ctx.beginPath(); ctx.moveTo(x - w * .78, y); ctx.bezierCurveTo(x - w * .74, y - h * .48, x - w * .25, y - h * .82, x - w * .05, y - h * .9); ctx.lineTo(x + w * .05, y - h * .9); ctx.bezierCurveTo(x + w * .25, y - h * .82, x + w * .74, y - h * .48, x + w * .78, y); ctx.closePath(); ctx.fill(); }
  else { ctx.fillStyle = '#3A2418'; ctx.beginPath(); ctx.moveTo(x - 50, y); ctx.lineTo(x - 50, y - 110); ctx.arc(x, y - 110, 50, Math.PI, 0); ctx.lineTo(x + 50, y); ctx.fill(); }
  ctx.restore(); }
function heat(t, a = 1) { ctx.strokeStyle = `rgba(255,230,180,${.35 * a})`; ctx.lineWidth = 6; for (let j = 0; j < 7; j++) { const x0 = 80 + j * 150; ctx.beginPath(); for (let k = 0; k < 12; k++) { const yy = 1300 - k * 40 - (t * 120 + j * 50) % 120, xx = x0 + Math.sin(k * .8 + t * 4 + j) * 14; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }
function dunes(y, c1 = SAND, c2 = '#D9A45A') { ctx.fillStyle = c2; ctx.beginPath(); ctx.moveTo(-80, y); for (let x = -80; x <= W + 80; x += 40) ctx.lineTo(x, y - 60 - Math.sin(x * .006) * 60); ctx.lineTo(W + 80, H + 80); ctx.lineTo(-80, H + 80); ctx.fill(); ctx.fillStyle = c1; ctx.beginPath(); ctx.moveTo(-80, y + 80); for (let x = -80; x <= W + 80; x += 40) ctx.lineTo(x, y + 40 - Math.sin(x * .008 + 2) * 40); ctx.lineTo(W + 80, H + 80); ctx.lineTo(-80, H + 80); ctx.fill(); }
function thermo(x, y, v, k = 1, cold = false) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = CREAM; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-30, -330, 60, 330, 30); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 30, 60, 0, TAU); ctx.fill(); ctx.stroke(); const c = cold ? ICE2 : RED; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 30, 44, 0, TAU); ctx.fill(); ctx.fillRect(-14, -20 - 290 * clamp(v), 28, 40 + 290 * clamp(v)); ctx.restore(); }
function arrow(x0, y0, x1, y1, col, w = 16) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); const a = Math.atan2(y1 - y0, x1 - x0); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - .5) * 40, y1 - Math.sin(a - .5) * 40); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a + .5) * 40, y1 - Math.sin(a + .5) * 40); ctx.stroke(); }
function iceBlock(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = ICE; ctx.strokeStyle = '#3A7AA8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-60, -45, 120, 90, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(-44, -32, 30, 12); ctx.restore(); }
function stars(t, n = 60) { for (let i = 0; i < n; i++) { ctx.fillStyle = `rgba(255,255,255,${.4 + .5 * Math.abs(Math.sin(t * 2 + i))})`; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 3) * 1000, 2 + 3 * hash(i * 5), 0, TAU); ctx.fill(); } }
function qmark(x, y, s, t) { ctx.save(); ctx.translate(x, y); const k = 1 + .08 * Math.sin(t * 5); ctx.scale(s * k, s * k); ctx.font = '900 200px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 26; ctx.strokeText('?', 0, 0); ctx.fillStyle = AMBER; ctx.fillText('?', 0, 0); ctx.restore(); }
function scene(t) {
  // 0 hook — huge dome in the desert, heat, big "?"
  if (t < T[1] - .1) { sky(t, '#F07A2A', '#F8B060', '#FFE0A0'); sun(860, 640, 110, '#FFF4C8'); dunes(1380); heat(t);
    const z = lerp(1, 1.08, seg(t, 0, E(0))); ctx.save(); ctx.translate(540, 1500); ctx.scale(z, z); ctx.translate(-540, -1500); dome(540, 1500, 360, 1); ctx.restore(); qmark(540, 1150, 1.1, t);
    man(170, 1640, 120, t, { col: '#E8E0CC', expr: 'o', arms: [2.2, .3], look: 1 });
    title(t, -.5, 'ЧТО', 'ВНУТРИ?', 240, { pa: 130, pb: 150, ca: CREAM }); chip(540, 470, 'ПОДСКАЗКА: ЛЕТОМ ТАМ ХОЛОДНО', pop(t, -.3), CREAM, 40); thermo(930, 1500, .92, pop(t, .8)); chip(930, 1640, '+40°', pop(t, 1.0), RED, 52);
    sub(t, -.3, E(0), 'ПОСРЕДИ ПУСТЫНИ', [2], 1840, 96); return; }
  // 1 Persia, summer heat: thermometer rises, sweating man
  if (t < T[2] - .1) { const d = DURS[1], v = eo(seg(t, T[1] + .1, E(1) - .5)); sky(t, '#E8601A', '#F49A40', '#FFD080'); sun(540, 560, 150 + 10 * Math.sin(t * 3), '#FFF0B0', 'rgba(255,150,60,.5)'); dunes(1300, '#F0B060', '#D08A40'); heat(t, 1.4);
    thermo(820, 1450, .3 + .65 * v, 1); ctx.font = '900 110px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = RED; ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.lineJoin = 'round'; const tv = '+' + Math.round(20 + 22 * v) + '°'; ctx.strokeText(tv, 820, 1000); ctx.fillText(tv, 820, 1000);
    const m = man(330, 1660, 190, t, { col: '#E8E0CC', expr: 'worried', arms: [2.5, .2], look: 1 }); for (let i = 0; i < 3; i++) { const p = (t * 1.3 + i * .33) % 1; ctx.fillStyle = ICE2; ctx.globalAlpha = 1 - p; ctx.beginPath(); ctx.ellipse(m.head[0] + 90 + i * 20, m.head[1] - 40 + p * 160, 12, 18, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    chip(540, 300, 'ПЕРСИЯ', pop(t, T[1] + .1), AMBER, 70); sub(t, T[1] + .1, E(1), 'БОЛЬШЕ 40° ЖАРЫ', [1], 1840, 100); return; }
  // 2 walls: dome rises layer by layer, recipe chips
  if (t < T[3] - .1) { const d = DURS[2], k = eio(seg(t, T[2] + .1, E(2) - .3)); sky(t, '#F29A4A', '#F8C880', '#FFE8B8'); sun(880, 520, 80); dunes(1450); dome(540, 1520, 300, .08 + .92 * k);
    man(140, 1700, 120, t, { col: '#E8E0CC', expr: 'smile', arms: [1.6 + .5 * Math.sin(t * 6), .3], look: 1 }); man(940, 1700, 120, t, { col: '#D0C4A8', expr: 'flat', arms: [1.8, 1.2 + .4 * Math.sin(t * 5)], look: -1, dir: -1 });
    const R = ['ПЕСОК', 'ГЛИНА', 'ИЗВЕСТЬ', 'ЗОЛА', 'КОЗЬЯ ШЕРСТЬ']; R.forEach((r, i) => chip(i % 2 ? 790 : 290, 470 + i * 90, r, pop(t, T[2] + d * (.25 + i * .12)), i === 4 ? AMBER : CREAM, i === 4 ? 46 : 42));
    chip(540, 290, 'ОСОБЫЙ РАСТВОР', pop(t, T[2] + .1), AMBER, 56); sub(t, T[2] + .1, E(2), 'ТОЛСТЫЕ СТЕНЫ', [1], 1850, 100); return; }
  // 3 cross-section: hot air leaves at the top, cool deep pit
  if (t < T[4] - .1) { const d = DURS[3]; sky(t, '#F29A4A', '#F8C880', '#FFE8B8'); ctx.fillStyle = '#8A5A3A'; ctx.fillRect(-80, 1300, W + 160, H); dome(540, 1300, 380, 1, { cut: true });
    ctx.fillStyle = '#2A1810'; ctx.beginPath(); ctx.moveTo(250, 1300); ctx.lineTo(830, 1300); ctx.lineTo(760, 1720); ctx.lineTo(320, 1720); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
    const cool = seg(t, T[3] + d * .45, E(3)); ctx.fillStyle = `rgba(127,200,238,${.55 * cool})`; ctx.beginPath(); ctx.moveTo(258, 1310); ctx.lineTo(822, 1310); ctx.lineTo(756, 1712); ctx.lineTo(324, 1712); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 3; i++) { const p = (t * .7 + i * .33) % 1; ctx.globalAlpha = 1 - p * .6; arrow(470 + i * 70, 1150 - p * 300, 470 + i * 70, 1000 - p * 300, HOT, 14); } ctx.globalAlpha = 1;
    if (cool > 0) for (let i = 0; i < 3; i++) { const p = (t * .5 + i * .33) % 1; ctx.globalAlpha = cool * (1 - p * .5); arrow(420 + i * 120, 1380 + p * 180, 420 + i * 120, 1470 + p * 180, ICE, 14); } ctx.globalAlpha = 1;
    qmark(540, 1600, .6, t); chip(540, 560, 'ГОРЯЧИЙ ВОЗДУХ ВВЕРХ', pop(t, T[3] + .2), HOT, 44); chip(540, 1800, 'ВНИЗУ ПРОХЛАДА', pop(t, T[3] + d * .5), ICE, 46);
    title(t, T[3] + .1, 'КАК', 'ХОЛОДИЛЬНИК', 290, { pa: 100, pb: 110, cb: ICE }); return; }
  // 4 winter night: shade wall, water in channels
  if (t < T[5] - .1) { const d = DURS[4], f = eio(seg(t, T[4] + d * .3, E(4))); sky(t, '#0A1430', '#1A2A50', '#3A4A72'); stars(t); sun(820, 380, 60, '#F4F0E0', 'rgba(220,230,255,.25)'); floor(1250, '#6A5A5A', '#4A3E40');
    ctx.fillStyle = '#7A5A44'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(60, 700, 280, 560); ctx.strokeRect(60, 700, 280, 560); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.moveTo(340, 1250); ctx.lineTo(1100, 1250); ctx.lineTo(1100, H); ctx.lineTo(340, H); ctx.fill();
    for (let j = 0; j < 3; j++) { const y = 1380 + j * 150; ctx.fillStyle = '#2A2024'; ctx.fillRect(360, y, 700, 50); ctx.fillStyle = ICE2; ctx.fillRect(360, y + 8, 700 * clamp(f * 1.3 - j * .15), 34); }
    man(980, 1300, 130, t, { col: '#7A8AA8', expr: 'smile', arms: [1.2, .8], look: -1, dir: -1 });
    chip(270, 620, 'ВЫСОКАЯ СТЕНА', pop(t, T[4] + .3), CREAM, 40); chip(700, 1200, 'ТЕНЬ', pop(t, T[4] + d * .25), ICE, 46); chip(540, 300, 'ЗИМНЯЯ НОЧЬ', pop(t, T[4] + .1), ICE, 64);
    sub(t, T[4] + .1, E(4), 'ВОДУ ПУСКАЛИ В КАНАВЫ', [3], 1850, 84); return; }
  // 5 reveal ЛЁД: channels freeze, blocks go into the pit, kept till summer
  if (t < T[6] - .1) { const d = DURS[5], sum = t > T[5] + d * .55;
    if (!sum) { sky(t, '#1A3060', '#4A70A8', '#9AC0E0'); floor(1250, '#5A6A80', '#3A4658'); for (let j = 0; j < 3; j++) { const y = 1380 + j * 150; ctx.fillStyle = ICE; ctx.fillRect(360, y + 4, 700, 42); for (let i = 0; i < 6; i++) { ctx.strokeStyle = '#FFF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(400 + i * 110, y + 10); ctx.lineTo(430 + i * 110, y + 38); ctx.stroke(); } }
      const bx = lerp(700, 200, seg(t, T[5] + .6, T[5] + d * .5)); man(bx, 1320, 130, t, { col: '#7A8AA8', expr: 'joy', arms: [2.6, 2.6], dir: -1, walk: t * 8 }); iceBlock(bx - 10, 1020, 1.1); }
    else { sky(t, '#F07A2A', '#F8B060', '#FFE0A0'); sun(880, 520, 120); ctx.fillStyle = '#8A5A3A'; ctx.fillRect(-80, 1300, W + 160, H); dome(540, 1300, 380, 1, { cut: true }); ctx.fillStyle = '#2A1810'; ctx.beginPath(); ctx.moveTo(250, 1300); ctx.lineTo(830, 1300); ctx.lineTo(760, 1720); ctx.lineTo(320, 1720); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 12; i++) iceBlock(360 + (i % 4) * 120, 1660 - Math.floor(i / 4) * 92, .95); chip(540, 1100, 'ЛЕТО', pop(t, T[5] + d * .58), AMBER, 60); thermo(940, 1180, .9, pop(t, T[5] + d * .62)); }
    const k = pop(t, T[5] + .1); if (k) { ctx.save(); ctx.translate(540, 470); ctx.rotate(-.06); ctx.scale(k, k); ctx.font = '900 260px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 34; ctx.strokeText('ЛЁД!', 0, 0); ctx.fillStyle = ICE; ctx.fillText('ЛЁД!', 0, 0); ctx.restore(); }
    sub(t, T[5] + .1, E(5), sum ? 'ХРАНИЛИ ДО ЛЕТА' : 'ВОДА ЗАМЕРЗАЛА', [sum ? 2 : 1], 1850, 96); return; }
  // 6 name + age + CTA
  sky(t, '#E86A3A', '#F4A060', '#FFD8A0'); sun(800, 860, 140); dunes(1300, '#E8B070', '#C88A4A'); dome(400, 1450, 330, 1); iceBlock(860, 1450, 1.4); iceBlock(820, 1340, 1.2);
  title(t, T[6] + .1, 'ЯХЧАЛ', null, 330, { pa: 190, ca: AMBER }); chip(540, 540, '≈ 2 400 ЛЕТ НАЗАД', pop(t, T[6] + DURS[6] * .2), CREAM, 52); chip(540, 660, 'ЛЕДЯНОЙ ДОМ ПЕРСИИ', pop(t, T[6] + .5), ICE, 44);
  title(t, T[6] + DURS[6] * .55, 'А ТЫ', 'УГАДАЛ?', 1640, { pa: 90, pb: 110 }); sub(t, T[6] + DURS[6] * .65, DUR, 'ПИШИ, ЧТО ЗАГАДАЛ ↓', [2], 1850, 76);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); ctx.globalAlpha = 1; vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(.8, 'pop'); for (let i = 0; i < 5; i++) ev(T[2] + DURS[2] * (.25 + i * .12), 'pop'); ev(T[3] + DURS[3] * .5, 'scan'); for (let i = 0; i < 6; i++) ev(T[4] + DURS[4] * .3 + i * .4, 'tick'); ev(T[5] + .1, 'stamp'); ev(T[5] + .3, 'correct'); for (let i = 0; i < 6; i++) ev(T[5] + .7 + i * .35, 'step');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
