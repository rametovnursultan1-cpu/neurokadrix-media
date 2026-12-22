// Silent history reel (no voice: Higgsfield credits out 21.12): Oxford is older than the Aztec empire.
// Facts: teaching in Oxford existed in some form in 1096 (ox.ac.uk), grew fast from 1167 when Henry II banned English students from Paris.
// Tenochtitlan founded 1325 (legend: eagle on a cactus), Triple Alliance (empire) 1428. 1325 − 1096 = 229 (computed below).
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, title, sub, chip, man, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, bubble, wrap, baseEvents } from '../hist-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const OX = 1096, TEN = 1325, EMP = 1428, DIFF = TEN - OX;
const STONE = '#C9B48A', STONE2 = '#9C8660', GREEN = '#2E8A5A';
function clouds(t, y, n, a = .8) { for (let i = 0; i < n; i++) { const x = ((hash(i) * 1400 + t * (20 + 20 * hash(i * 3))) % 1500) - 200, yy = y + hash(i * 5) * 380; ctx.fillStyle = `rgba(255,255,255,${a * (.5 + .4 * hash(i * 7))})`; for (const [dx, dy, r] of [[0, 0, 60], [55, -22, 50], [110, 0, 55], [55, 15, 55]]) { ctx.beginPath(); ctx.arc(x + dx, yy + dy, r, 0, TAU); ctx.fill(); } } }
// generic gothic college tower (not a real crest/logo)
function tower(x, y, s, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  rr(-260, -330, 520, 330, 6, STONE, INK, 8); rr(-110, -760, 220, 450, 4, STONE, INK, 8);
  ctx.fillStyle = '#8A5A3A'; ctx.beginPath(); ctx.moveTo(-125, -760); ctx.lineTo(0, -1080); ctx.lineTo(125, -760); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke();
  for (const k of [-1, 1]) { ctx.fillStyle = STONE; ctx.beginPath(); ctx.moveTo(k * 110, -760); ctx.lineTo(k * 135, -760); ctx.lineTo(k * 122, -860); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  const win = (wx, wy, ww, wh) => { ctx.fillStyle = glow ? `rgba(255,${200 + 30 * glow},${110},1)` : '#3A3046'; ctx.beginPath(); ctx.moveTo(wx - ww / 2, wy); ctx.lineTo(wx - ww / 2, wy - wh + ww / 2); ctx.quadraticCurveTo(wx, wy - wh - ww * .3, wx + ww / 2, wy - wh + ww / 2); ctx.lineTo(wx + ww / 2, wy); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); };
  win(0, -540, 90, 170); for (const k of [-190, -95, 95, 190]) win(k, -110, 54, 150); rr(-50, -150, 100, 150, 50, '#5A3A2A', INK, 7);
  for (let i = 0; i < 9; i++) rr(-260 + i * 58, -360, 34, 36, 3, STONE, INK, 6);
  ctx.restore(); }
// generic stepped temple with twin shrines
function aztec(x, y, s, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const n = 5, sh = Math.ceil(n * clamp(k));
  for (let i = 0; i < sh; i++) { const w = 600 - i * 100, h = 110; rr(-w / 2, -h * (i + 1), w, h, 4, i % 2 ? '#D9A066' : '#C98A50', INK, 8); }
  if (k >= 1) { ctx.fillStyle = '#E8C88A'; ctx.fillRect(-60, -550, 120, 550); ctx.strokeStyle = INK; ctx.lineWidth = 6; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(-60, -i * 55); ctx.lineTo(60, -i * 55); ctx.stroke(); }
    for (const [dx, c] of [[-80, '#3E7BC4'], [80, RED]]) { rr(dx - 60, -680, 120, 130, 6, CREAM, INK, 7); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(dx - 70, -680); ctx.lineTo(dx, -760); ctx.lineTo(dx + 70, -680); ctx.closePath(); ctx.fill(); ctx.stroke(); rr(dx - 22, -620, 44, 70, 20, INK); } }
  ctx.restore(); }
function cactus(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#4E9A4E'; ctx.strokeStyle = INK; ctx.lineWidth = 7; for (const [px, py, rx, ry, a] of [[0, -110, 70, 110, 0], [-90, -230, 55, 80, -.5], [90, -240, 55, 80, .5], [0, -300, 50, 75, 0]]) { ctx.beginPath(); ctx.ellipse(px, py, rx, ry, a, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.fillStyle = '#F2D06A'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc((hash(i) - .5) * 200, -80 - hash(i * 3) * 260, 5, 0, TAU); ctx.fill(); } ctx.restore(); }
function eagle(x, y, s, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineJoin = 'round'; const f = Math.sin(t * 6) * .15;
  for (const d of [-1, 1]) { ctx.fillStyle = '#7A4A26'; ctx.beginPath(); ctx.moveTo(d * 30, -40); ctx.quadraticCurveTo(d * 160, -190 - 60 * f, d * 250, -120 - 40 * f); ctx.lineTo(d * 210, -80); ctx.lineTo(d * 230, -50); ctx.lineTo(d * 180, -30); ctx.quadraticCurveTo(d * 100, 10, d * 30, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#8A5A2E'; ctx.beginPath(); ctx.ellipse(0, -10, 55, 85, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F4EAD8'; ctx.beginPath(); ctx.arc(10, -110, 42, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#F2B030'; ctx.beginPath(); ctx.moveTo(44, -118); ctx.quadraticCurveTo(84, -110, 66, -86); ctx.lineTo(44, -98); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(22, -118, 8, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#5AA03A'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, -95); for (let i = 0; i <= 10; i++) ctx.lineTo(60 + i * 10, -80 + i * 14 + Math.sin(t * 8 + i) * 12); ctx.stroke(); // snake
  ctx.fillStyle = '#F2B030'; for (const d of [-20, 20]) rr(d - 8, 60, 16, 40, 6, '#F2B030', INK, 4); ctx.restore(); }
function water(y, t, c1 = '#2A8AA8', c2 = '#1A5A7A') { floor(y, c1, c2); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 6; for (let i = 0; i < 14; i++) { const yy = y + 40 + i * 50, x = ((hash(i) * 1200 + t * 40 * (i % 2 ? 1 : -1)) % 1300) - 100; ctx.beginPath(); ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + 40, yy - 12, x + 80, yy); ctx.stroke(); } }
function book(x, y, s, c = RED) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-40, -30, 80, 60, 6, c, INK, 5); ctx.fillStyle = CREAM; ctx.fillRect(-34, -24, 6, 48); ctx.restore(); }
function scroll(x, y, k, a, b) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.04); rr(-260, -140, 520, 280, 10, '#F4E2B8', INK, 8); for (const yy of [-150, 130]) rr(-290, yy, 580, 30, 15, '#C9A06A', INK, 6); txt(a, 0, -40, 66, INK); txt(b, 0, 40, 76, RED); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(200, 110, 36, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
function bar(t, k) { const x0 = 120, x1 = 960, y = 1080; ctx.strokeStyle = CREAM; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); const yr = v => lerp(x0 + 60, x1 - 60, (v - 1000) / 500); for (let v = 1000; v <= 1500; v += 100) { ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(yr(v), y - 20); ctx.lineTo(yr(v), y + 20); ctx.stroke(); txt(String(v), yr(v), y + 62, 34, 'rgba(255,243,220,.7)'); }
  const a = yr(OX), b = yr(TEN), u = eo(k); ctx.strokeStyle = AMBER; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(lerp(a, b, u), y); ctx.stroke(); return [a, b, y]; }
function scene(t) {
  if (t < T[1] - .1) { // HOOK: split, both objects in frame from 0 s
    const z = 1 + .03 * t; ctx.save(); ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-540, -960);
    ctx.save(); ctx.beginPath(); ctx.rect(-100, -100, 640, H + 200); ctx.clip(); sky(t, '#4A6A9A', '#8AA8C8', '#C8D8E0'); clouds(t, 520, 4); floor(1450, '#5E8A4A', '#3A5A2E'); tower(290, 1450, .82); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(540, -100, 640, H + 200); ctx.clip(); sky(t, '#E06A3A', '#F2A55A', '#F8D890'); sun(900, 700, 70); floor(1450, '#C9A060', '#8A6A3A'); aztec(810, 1450, .78); ctx.restore();
    ctx.restore(); ctx.fillStyle = INK; ctx.fillRect(532, 0, 16, H);
    title(t, -.3, 'ОКСФОРД СТАРШЕ', 'ИМПЕРИИ АЦТЕКОВ?', 300, { pa: 92, pb: 96 });
    chip(290, 1540, 'ОКСФОРД', pop(t, .5), CREAM, 52); chip(810, 1540, 'АЦТЕКИ', pop(t, .7), CREAM, 52);
    const b = (x, s, c, t0) => { const k = pop(t, t0); if (!k) return; ctx.save(); ctx.translate(x, 1745); ctx.scale(k * (1 + .04 * Math.sin(t * 8)), k); rr(-200, -70, 400, 140, 40, c, INK, 10); txt(s, 0, 4, 70, CREAM, { stroke: INK }); ctx.restore(); };
    b(290, 'МИФ', RED, 1.0); b(790, 'ПРАВДА', GREEN, 1.4); return; }
  if (t < T[2] - .1) { const d = DURS[1]; sky(t, '#5A7AAA', '#9AB8D8', '#D8E4E8'); clouds(t, 400, 5); floor(1500, '#6A9A50', '#3E6A30'); const z = 1 + .05 * seg(t, T[1], E(1)); ctx.save(); ctx.translate(540, 1500); ctx.scale(z, z); tower(130, 0, .95); ctx.restore();
    for (let i = 0; i < 2; i++) { const p = seg(t, T[1], E(1)), m = man(lerp(980, 640, p) + i * 230, 1720, 190, t + i, { col: i ? '#5A3A6A' : '#6A4A2A', walk: t * 7 + i * 2, dir: -1, expr: 'smile', look: -1, arms: [1.1, -.3] }); book(m.handF[0], m.handF[1] - 20, 1.1, i ? AMBER : RED); }
    chip(540, 200, 'АНГЛИЯ', pop(t, T[1]), CREAM, 60); title(t, T[1] + .15, String(OX), null, 400, { pa: 200, ca: AMBER }); sub(t, T[1] + .4, E(1), 'В ОКСФОРДЕ УЖЕ УЧАТ', [2], 1840, 88); return; }
  if (t < T[3] - .1) { const d = DURS[2]; sky(t, '#6A7AA0', '#A8B8D0', '#E0E0D8'); clouds(t, 380, 4); floor(1500, '#6A9A50', '#3E6A30'); tower(860, 1500, .7, 1);
    for (let i = 0; i < 6; i++) { const ph = (seg(t, T[2] - .5, E(2)) * 1.1 + i * .16) % 1; const m = man(lerp(-120, 640, ph), 1560 + (i % 3) * 90, 120 + (i % 3) * 20, t + i, { col: ['#6A4A2A', '#5A3A6A', '#2E5A8A', '#8A3A2A'][i % 4], walk: t * 8 + i, expr: 'joy', look: 1, arms: [1.0, -.3] }); book(m.handF[0], m.handF[1] - 14, .8, i % 2 ? AMBER : CREAM); }
    title(t, T[2] + .1, String(1167), null, 360, { pa: 170, ca: AMBER }); scroll(400, 720, pop(t, T[2] + .4), 'В ПАРИЖ —', 'НЕЛЬЗЯ!'); chip(400, 980, 'ПРИКАЗ КОРОЛЯ АНГЛИИ', pop(t, T[2] + .9), CREAM, 46);
    sub(t, T[2] + 1.3, E(2), 'СТУДЕНТЫ ЕДУТ В ОКСФОРД', [2], 1840, 84); return; }
  if (t < T[4] - .1) { const d = DURS[3]; sky(t, '#F07A3A', '#F8B060', '#FCE2A0'); sun(800, 640, 90); const mtn = (x, w, h, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - w, 1180); ctx.lineTo(x, 1180 - h); ctx.lineTo(x + w, 1180); ctx.fill(); }; mtn(180, 380, 300, '#B86A4A'); mtn(900, 420, 360, '#A85A40'); water(1180, t);
    ctx.fillStyle = '#B89A5A'; ctx.beginPath(); ctx.ellipse(540, 1420, 420, 90, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke(); cactus(540, 1420, 1.05); const ek = pop(t, T[3] + .6, .5); eagle(540, lerp(1150, 1040, ek), 1.05, t, ek);
    title(t, T[3] + .1, String(TEN), null, 300, { pa: 190, ca: AMBER }); chip(540, 120, 'МЕКСИКА', pop(t, T[3]), CREAM, 56); chip(540, 520, 'ПО ЛЕГЕНДЕ: ОРЁЛ НА КАКТУСЕ', pop(t, T[3] + 1.0), CREAM, 44);
    sub(t, T[3] + .3, T[3] + d * .58, 'ГОРОД АЦТЕКОВ', [1], 1800, 96); sub(t, T[3] + d * .58, E(3), 'ТОЛЬКО ОСНОВАЛИ!', [1], 1800, 96); chip(540, 1640, `ИМПЕРИЯ — ЛИШЬ С ${EMP}`, pop(t, T[3] + d * .62), AMBER, 50); return; }
  if (t < T[5] - .1) { const d = DURS[4]; sky(t, '#1E3A3A', '#2E5A4A', '#4A7A5A'); dust(t, 50, '255,230,170'); for (let i = 0; i < 14; i++) { ctx.save(); ctx.translate(540, 1000); ctx.rotate(i * TAU / 14 + t * .15); ctx.fillStyle = 'rgba(255,225,150,.08)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-110, -1500); ctx.lineTo(110, -1500); ctx.fill(); ctx.restore(); }
    stamp(540, 300, 'ПРАВДА!', pop(t, T[4] + .05), '#3AD07A', 150, -.08, INK);
    const [a, b, y] = bar(t, seg(t, T[4] + .7, T[4] + 2.0)); ctx.save(); ctx.translate(a, y - 40); tower(0, 0, .3); ctx.restore(); if (t > T[4] + 1.6) aztec(b, y - 40, .42, seg(t, T[4] + 1.6, T[4] + 2.1));
    chip(a, y + 150, String(OX), pop(t, T[4] + .5), AMBER, 52); chip(b, y + 150, String(TEN), pop(t, T[4] + 1.7), AMBER, 52);
    const n = Math.round(DIFF * eo(seg(t, T[4] + .8, T[4] + 2.0))); title(t, T[4] + .7, `+${n} ЛЕТ`, null, 1480, { pa: 170, ca: AMBER }); chip(540, 1640, 'ОКСФОРД СТАРШЕ ГОРОДА АЦТЕКОВ', pop(t, T[4] + 2.2), CREAM, 44); return; }
  const d = DURS[5]; sky(t, '#2A2050', '#4A3A80', '#7A5AA0'); dust(t, 60, '255,220,180'); ctx.save(); ctx.globalAlpha = .9; tower(300, 1330, .55, 1); aztec(790, 1330, .6); ctx.restore(); floor(1330, '#3A2A5A', '#1E1638');
  chip(300, 1420, '1096', 1, AMBER, 50); chip(790, 1420, '1325', 1, AMBER, 50); title(t, T[5], 'А ТЫ', 'УГАДАЛ?', 400, { pa: 120, pb: 150 }); sub(t, T[5] + .4, DUR, 'ПИШИ: МИФ ИЛИ ПРАВДА ↓', [1, 3], 1700, 82);
}
const { EV: E0, ev } = baseEvents(LINES, T); const EV = E0.filter(e => e.type !== 'voice');
ev(.02, 'stamp'); ev(.5, 'pop'); ev(.7, 'pop'); ev(1.0, 'pop'); ev(1.4, 'pop'); for (let i = 0; i < 6; i++) ev(T[1] + .3 + i * .5, 'step'); ev(T[2] + .5, 'buzz'); ev(T[2] + .9, 'pop'); ev(T[3] + .6, 'whoosh'); ev(T[3] + DURS[3] * .62, 'ding'); ev(T[4] + .05, 'stamp'); ev(T[4] + .1, 'correct'); for (let i = 0; i < 10; i++) ev(T[4] + .8 + i * .12, 'tick'); ev(T[4] + 2.0, 'ding'); ev(T[5] + .4, 'pop');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
