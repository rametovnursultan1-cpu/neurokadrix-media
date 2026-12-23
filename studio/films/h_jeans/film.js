// Silent history reel: the tiny jeans pocket. Levi Strauss & Co. (levistrauss.com «Pockets full of history»): the original 1873 pants had four pockets —
// three in front incl. "a small pocket above the larger right pocket", intended to store a pocket watch; the back left pocket came only in 1901.
// 20 May 1873: Jacob Davis & Levi Strauss patent for copper rivets at pocket corners on work pants. Age computed: 2026 − 1873 = 153.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, hash, timeline, pop, sky, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, wrap, baseEvents } from '../hist-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const YEAR = 1873, NOW = 2026, AGE = NOW - YEAR, WORD = 'ЧАСЫ';
const DEN = '#2E4E86', DEN2 = '#223C6A', STITCH = '#E8A848', COP = '#C87A3A';
// jeans front, waist centre at (x,y), scale s; returns pocket position (small pocket centre)
function jeans(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.fillStyle = DEN; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-300, 0); ctx.lineTo(300, 0); ctx.lineTo(340, 900); ctx.lineTo(40, 900); ctx.lineTo(0, 260); ctx.lineTo(-40, 900); ctx.lineTo(-340, 900); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = DEN2; ctx.fillRect(-300, 0, 600, 70); ctx.strokeRect(-300, 0, 600, 70); for (const bx of [-220, 0, 220]) rr(bx - 18, -10, 36, 90, 6, DEN, INK, 5);
  rr(-16, 18, 32, 32, 16, COP, INK, 4);
  const st = (pts) => { ctx.save(); ctx.strokeStyle = STITCH; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); ctx.restore(); };
  st([[-290, 80], [-150, 80], [-120, 300]]); st([[290, 80], [150, 80], [120, 300]]); st([[0, 80], [-20, 250]]); st([[-300, 330], [-330, 880]]); st([[300, 330], [330, 880]]);
  // small pocket on wearer's right = viewer's left
  const hl = o.hl ?? 0; ctx.save(); ctx.translate(-205, 135); if (hl) { ctx.strokeStyle = `rgba(255,200,60,${.5 + .5 * Math.sin(t * 8)})`; ctx.lineWidth = 14; ctx.beginPath(); ctx.roundRect(-85, -75, 170, 150, 20); ctx.stroke(); }
  ctx.fillStyle = DEN2; ctx.beginPath(); ctx.moveTo(-70, -55); ctx.lineTo(70, -55); ctx.lineTo(60, 55); ctx.lineTo(-60, 55); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  st([[-275, 80], [-275, 190], [-135, 190], [-135, 80]]);
  if (o.rivets) for (const [rx, ry] of [[-150, 80], [150, 80], [-275, 80], [-135, 80]]) { const k = o.rivets; if (k <= 0) continue; ctx.fillStyle = COP; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(rx, ry, 14 * k, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFD8A0'; ctx.beginPath(); ctx.arc(rx - 4, ry - 4, 4 * k, 0, TAU); ctx.fill(); }
  ctx.restore(); return [x - 205 * s, y + 135 * s]; }
function watch(x, y, r, t, k = 1, open = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#E8C050'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(4, r * .06); ctx.beginPath(); ctx.arc(0, -r * 1.12, r * .16, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFF8E8'; ctx.beginPath(); ctx.arc(0, 0, r * .82, 0, TAU); ctx.fill(); ctx.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ctx.beginPath(); ctx.arc(Math.sin(a) * r * .68, -Math.cos(a) * r * .68, r * (i % 3 ? .03 : .06), 0, TAU); ctx.fill(); }
  ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = r * .06; const a1 = t * 2, a2 = t * .2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a1) * r * .6, -Math.cos(a1) * r * .6); ctx.stroke(); ctx.lineWidth = r * .08; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a2) * r * .4, -Math.cos(a2) * r * .4); ctx.stroke(); ctx.restore(); }
function chain(x0, y0, x1, y1, sag = 120, k = 1) { ctx.save(); ctx.strokeStyle = '#E8C050'; ctx.lineWidth = 8; ctx.setLineDash([12, 6]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, lerp(x0, x1, k), lerp(y0, y1, k)); ctx.stroke(); ctx.restore(); }
function blanks(t, y, shown, px = 110) { const n = WORD.length, w = 150; for (let i = 0; i < n; i++) { const x = 540 + (i - (n - 1) / 2) * w; rr(x - 62, y - 80, 124, 160, 22, i < shown ? AMBER : CREAM, INK, 9); if (i < shown) txt(WORD[i], x, y + 6, px, INK); else txt('?', x, y + 6, px * .8, 'rgba(18,12,20,.25)'); } }
function denimBg(t) { sky(t, '#18243E', '#22355A', '#141C30'); ctx.strokeStyle = 'rgba(255,255,255,.04)'; ctx.lineWidth = 3; for (let i = -20; i < 40; i++) { ctx.beginPath(); ctx.moveTo(i * 60, 0); ctx.lineTo(i * 60 + 900, H); ctx.stroke(); } }
function west(t) { sky(t, '#E8904A', '#F2B86A', '#F6D79A'); ctx.fillStyle = '#C86A3A'; ctx.beginPath(); ctx.moveTo(0, 1250); ctx.lineTo(180, 980); ctx.lineTo(330, 1100); ctx.lineTo(520, 900); ctx.lineTo(760, 1120); ctx.lineTo(920, 960); ctx.lineTo(1080, 1150); ctx.lineTo(1080, 1500); ctx.lineTo(0, 1500); ctx.fill(); floor(1500, '#D8A060', '#A8703A'); }
function scene(t) {
  if (t < T[1] - .1) { denimBg(t); const z = 1.55 + .05 * t; const [px, py] = jeans(540 + 205 * z - 205 * 1.55, 700 - 135 * (z - 1.55), z, t, { hl: 1 }); dust(t, 25, '200,220,255');
    title(t, -.3, 'ЗАЧЕМ ДЖИНСАМ', 'ЭТОТ КАРМАШЕК?', 300, { pa: 100, pb: 100 }); const ar = pop(t, .5); if (ar) { ctx.save(); ctx.translate(px + 160, py + 20 + 10 * Math.sin(t * 6)); ctx.scale(ar, ar); ctx.fillStyle = AMBER; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(80, -50); ctx.lineTo(80, -20); ctx.lineTo(180, -20); ctx.lineTo(180, 20); ctx.lineTo(80, 20); ctx.lineTo(80, 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    if (t > 1.0) { const k = pop(t, 1.0); ctx.save(); ctx.translate(540, 1560); ctx.scale(k, k); ctx.translate(-540, -1560); rr(150, 1440, 780, 240, 40, 'rgba(10,14,30,.75)'); blanks(t, 1560, 0); ctx.restore(); }
    sub(t, 2.0, E(0), 'СЛОВО ИЗ 4 БУКВ', [2], 1790, 76); return; }
  if (t < T[2] - .1) { west(t); const p = seg(t, T[1], E(1)); const m = man(lerp(200, 600, p), 1760, 250, t, { col: '#8A4A2A', expr: 'worried', look: 1, walk: t * 6, beard: true });
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(m.handF[0], m.handF[1]); ctx.lineTo(m.handF[0] + 40, m.handF[1] - 160); ctx.stroke(); ctx.fillStyle = '#9A9AA0'; ctx.beginPath(); ctx.moveTo(m.handF[0] - 50, m.handF[1] - 150); ctx.quadraticCurveTo(m.handF[0] + 40, m.handF[1] - 210, m.handF[0] + 130, m.handF[1] - 150); ctx.lineTo(m.handF[0] + 40, m.handF[1] - 175); ctx.fill();
    for (let i = 0; i < 3; i++) { const hx = m.head[0] - 40 + i * 50, hy = 1560; ctx.fillStyle = '#F6D79A'; ctx.beginPath(); ctx.ellipse(hx, hy + i * 25, 22, 12, i, 0, TAU); ctx.fill(); }
    chip(540, 170, 'США · ' + YEAR, pop(t, T[1]), CREAM, 60); title(t, T[1] + .1, 'РАБОЧИМ НУЖНЫ', 'КРЕПКИЕ ШТАНЫ', 330, { pa: 96, pb: 96 }); stamp(800, 900, 'ДЫРЫ!', pop(t, T[1] + 1.4), RED, 80, .12, CREAM); return; }
  if (t < T[3] - .1) { denimBg(t); const rv = clamp((t - T[2] - .6) / 1.8); jeans(540, 600, 1.3, t, { rivets: rv > 0 ? Math.min(1, rv * 4) : 0 });
    const hm = (t - T[2] - .6) % .45, hx = 540 - 1.3 * 150, hy = 600 + 1.3 * 80; if (t > T[2] + .3 && t < T[2] + 2.6) { ctx.save(); ctx.translate(hx + 80, hy - 120 + (hm < .12 ? 60 : 0)); ctx.rotate(-.5); rr(-20, -10, 40, 220, 10, '#8A5A2A', INK, 6); rr(-70, -60, 140, 60, 12, '#7A7A84', INK, 6); ctx.restore(); }
    chip(540, 170, '20 МАЯ ' + YEAR + ' · ПАТЕНТ', pop(t, T[2]), CREAM, 54); title(t, T[2] + .1, 'МЕДНЫЕ ЗАКЛЁПКИ', null, 330, { pa: 96, ca: AMBER }); sub(t, T[2] + 1.6, E(2), 'УГЛЫ КАРМАНОВ НЕ РВУТСЯ', [3], 1790, 80); return; }
  if (t < T[4] - .1) { denimBg(t); jeans(540, 560, 1.15, t, { rivets: 1 }); const pts = [[540 - 1.15 * 205, 560 + 1.15 * 135], [540 - 1.15 * 170, 560 + 1.15 * 330], [540 + 1.15 * 170, 560 + 1.15 * 330]];
    pts.forEach(([x, y], i) => { const k = pop(t, T[3] + .3 + i * .5); if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = AMBER; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 52, 0, TAU); ctx.fill(); ctx.stroke(); txt(String(i + 1), 0, 4, 64, INK); ctx.restore(); });
    const k4 = pop(t, T[3] + 1.8); if (k4) { ctx.save(); ctx.translate(880, 1350); ctx.scale(k4, k4); rr(-120, -100, 240, 200, 30, DEN2, INK, 8); ctx.fillStyle = AMBER; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 52, 0, TAU); ctx.fill(); ctx.stroke(); txt('4', 0, 4, 64, INK); txt('СЗАДИ', 0, 140, 40, CREAM, { stroke: INK }); ctx.restore(); }
    title(t, T[3] + .1, 'КАРМАНОВ БЫЛО 4', null, 300, { pa: 96 }); sub(t, T[3] + 2.4, E(3), 'А ЗАЧЕМ МАЛЕНЬКИЙ?', [2], 1790, 84); return; }
  if (t < T[5] - .1) { sky(t, '#3A2A1A', '#5A3E22', '#2A1C10'); dust(t, 30, '255,220,160'); const m = man(540, 1500, 260, t, { col: '#5A6A7A', expr: 'smile', look: 0, arms: [.3, -.2], beard: true });
    ctx.strokeStyle = 'rgba(255,240,200,.85)'; ctx.lineWidth = 6; for (let i = 0; i < 2; i++) { const u = ((t - T[4]) * 1.2 + i * .5) % 1; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(820, 1000, 40 + u * 120, -.8, .8); ctx.stroke(); ctx.beginPath(); ctx.arc(260, 1000, 40 + u * 120, Math.PI - .8, Math.PI + .8); ctx.stroke(); ctx.globalAlpha = 1; }
    txt('ТИК-ТАК', 540, 760 + 10 * Math.sin(t * 8), 90, AMBER, { stroke: INK });
    chip(540, 170, 'ПОДСКАЗКА', pop(t, T[4]), RED, 60); title(t, T[4] + .1, 'БЫЛИ У МНОГИХ', 'В КАРМАНЕ', 330, { pa: 96, pb: 96 }); rr(150, 1560, 780, 220, 40, 'rgba(10,14,30,.75)'); blanks(t, 1670, t > T[4] + 1.4 ? 2 : 1); return; }
  if (t < T[6] - .1) { denimBg(t); const [px, py] = jeans(540, 480, 1.25, t); const u = eo(seg(t, T[5] + .2, T[5] + 1.4)); const wy = lerp(py - 420, py + 10, u), wx = px;
    if (u < .98) watch(wx, wy, 70, t); else { ctx.fillStyle = '#E8C050'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(px, py - 70, 14, 0, TAU); ctx.fill(); ctx.stroke(); }
    chain(px + 10, u < .98 ? wy - 70 : py - 60, 540 + 1.25 * 20, 480 + 40, 160, u);
    chip(540, 140, 'ОТВЕТ', pop(t, T[5]), RED, 60); rr(150, 1420, 780, 220, 40, 'rgba(10,14,30,.75)'); blanks(t, 1530, t > T[5] + 1.4 ? 4 : 2);
    stamp(540, 1180, 'ДЛЯ КАРМАННЫХ ЧАСОВ', pop(t, T[5] + 1.6), AMBER, 54, -.05, INK); sub(t, T[5] + 2.3, E(5), 'ДЕРЖИТСЯ УЖЕ ' + AGE + ' ГОДА', [2], 1790, 80); return; }
  denimBg(t); jeans(540, 640, 1.0, t, { hl: 1, rivets: 1 }); watch(330, 1500, 80, t, pop(t, T[6] + .2)); title(t, T[6], 'А ТЫ', 'УГАДАЛ?', 330, { pa: 120, pb: 150 }); sub(t, T[6] + .4, DUR, 'ПИШИ СЛОВО ↓', [1], 1790, 96);
}
const { EV: E0, ev } = baseEvents(LINES, T); const EV = E0.filter(e => e.type !== 'voice');
ev(.02, 'whoosh'); ev(.5, 'pop'); ev(1.0, 'slide'); for (let i = 0; i < 6; i++) ev(T[1] + .3 + i * .55, 'step'); ev(T[1] + 1.4, 'stamp'); for (let i = 0; i < 5; i++) ev(T[2] + .72 + i * .45, 'strike');
[0, .5, 1.0].forEach(x => ev(T[3] + .3 + x, 'pop')); ev(T[3] + 1.8, 'pop'); for (let i = 0; i < 8; i++) ev(T[4] + .3 + i * .45, 'clock'); ev(T[4] + 1.4, 'ding'); ev(T[5] + .2, 'slide'); ev(T[5] + 1.4, 'correct'); ev(T[5] + 1.6, 'stamp'); ev(T[6] + .4, 'pop');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render; Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
