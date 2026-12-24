// Silent history reel: Stubbs, the cat "mayor" of Talkeetna, Alaska. Honorary mayor from 1997 (legend: residents unhappy with the human candidates
// voted for the kitten; Smithsonian gives the write-in as 1998) until his death in July 2017 at age 20 (ADN, ABC, Smithsonian).
// Talkeetna ≈ 900 people, a historic district with no real mayor; Stubbs lived in Nagley's general store, drank water with catnip from a margarita glass.
// Stubbs had almost no tail (hence the name). Answer computed: 2017 − 1997 = 20.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, hash, timeline, pop, sky, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, snowfall, wrap, baseEvents } from '../hist-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const Y0 = 1997, Y1 = 2017, YRS = Y1 - Y0, POP = 900;
const ORANGE = '#E89A48', ORANGE2 = '#B86A28';
function cat(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.dir ?? 1), s); ctx.strokeStyle = INK; ctx.lineWidth = 7;
  ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.ellipse(0, -110, 120, 130, 0, 0, TAU); ctx.fill(); ctx.stroke(); // body
  ctx.beginPath(); ctx.ellipse(-120, -40, 30, 22, -.3, 0, TAU); ctx.fill(); ctx.stroke(); // stub tail
  ctx.fillStyle = '#FFF3DC'; ctx.beginPath(); ctx.ellipse(0, -80, 60, 80, 0, 0, TAU); ctx.fill(); // chest
  ctx.fillStyle = ORANGE; for (const px of [-50, 50]) { ctx.beginPath(); ctx.ellipse(px, -8, 40, 22, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
  if (o.sash) { ctx.strokeStyle = '#2A5AC8'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(-90, -200); ctx.lineTo(90, -40); ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.save(); ctx.translate(10, -120); ctx.rotate(.72); txt('МЭР', 0, 0, 30, '#FFF'); ctx.restore(); }
  const hy = -270 + Math.sin(t * 2) * 4, tilt = (o.tilt ?? 0) + Math.sin(t * 1.3) * .05; ctx.save(); ctx.translate(0, hy); ctx.rotate(tilt);
  ctx.fillStyle = ORANGE; ctx.strokeStyle = INK; ctx.lineWidth = 7; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 40, -70); ctx.lineTo(sx * 95, -150); ctx.lineTo(sx * 105, -40); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F2B8B0'; ctx.beginPath(); ctx.moveTo(sx * 55, -75); ctx.lineTo(sx * 90, -125); ctx.lineTo(sx * 92, -60); ctx.closePath(); ctx.fill(); ctx.fillStyle = ORANGE; }
  ctx.beginPath(); ctx.ellipse(0, 0, 115, 95, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = ORANGE2; ctx.lineWidth = 9; for (const dx of [-25, 0, 25]) { ctx.beginPath(); ctx.moveTo(dx, -92); ctx.lineTo(dx * 1.2, -60); ctx.stroke(); }
  const blink = (t + x * .01) % 3.3 < .12, big = o.surprise ? 1.25 : 1; for (const sx of [-1, 1]) { ctx.fillStyle = '#FFF6E6'; ctx.beginPath(); ctx.ellipse(sx * 42, -10, 28 * big, blink ? 4 : 32 * big, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); if (!blink) { ctx.fillStyle = '#2A8A3A'; ctx.beginPath(); ctx.ellipse(sx * 42 + 4, -8, 14, 22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(sx * 42 + 4, -8, 6, 16, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(sx * 42 + 10, -18, 5, 0, TAU); ctx.fill(); } }
  ctx.fillStyle = '#E86A7A'; ctx.beginPath(); ctx.moveTo(-12, 26); ctx.lineTo(12, 26); ctx.lineTo(0, 40); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 40); ctx.quadraticCurveTo(-14, 58, -28, 48); ctx.moveTo(0, 40); ctx.quadraticCurveTo(14, 58, 28, 48); ctx.stroke();
  ctx.lineWidth = 3; for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(sx * 60, 32 + i * 10); ctx.lineTo(sx * 140, 20 + i * 18); ctx.stroke(); }
  if (o.hat) { rr(-60, -175, 120, 90, 8, INK, null); rr(-95, -95, 190, 22, 10, INK, null); ctx.fillStyle = RED; ctx.fillRect(-60, -112, 120, 16); }
  ctx.restore(); ctx.restore(); }
function mountains(t) { sky(t, '#7AB8E8', '#B8DCF2', '#E8F2F8'); ctx.fillStyle = '#E8EEF6'; ctx.strokeStyle = '#8AA0C0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, 1100); ctx.lineTo(250, 650); ctx.lineTo(420, 820); ctx.lineTo(640, 520); ctx.lineTo(900, 860); ctx.lineTo(1130, 700); ctx.lineTo(1130, 1100); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9AB0CC'; ctx.beginPath(); ctx.moveTo(640, 520); ctx.lineTo(700, 760); ctx.lineTo(760, 680); ctx.lineTo(900, 860); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 14; i++) { const x = i * 80 + 20, h2 = 120 + 80 * hash(i); ctx.fillStyle = '#1E4A3A'; ctx.beginPath(); ctx.moveTo(x - 40, 1160); ctx.lineTo(x, 1160 - h2); ctx.lineTo(x + 40, 1160); ctx.fill(); } floor(1150, '#F4F8FC', '#C8D4E2'); }
function house(x, y, s, col = '#9A5A3A') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-110, -150, 220, 150, 6, col, INK, 6); ctx.fillStyle = '#5A2A1E'; ctx.beginPath(); ctx.moveTo(-135, -150); ctx.lineTo(0, -250); ctx.lineTo(135, -150); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.moveTo(-135, -150); ctx.lineTo(0, -250); ctx.lineTo(135, -150); ctx.lineTo(110, -150); ctx.lineTo(0, -228); ctx.lineTo(-110, -150); ctx.fill(); rr(-70, -110, 50, 50, 4, '#FFE08A', INK, 4); rr(25, -100, 50, 100, 4, '#5A3A24', INK, 4); ctx.restore(); }
function store(t) { sky(t, '#5A3A20', '#7A5230', '#3A2414'); for (let r = 0; r < 4; r++) { rr(60, 420 + r * 210, 960, 24, 4, '#4A2A16', null); for (let i = 0; i < 11; i++) { const c = ['#D9483B', '#3A7AC8', '#E8B030', '#5AA050', '#FFF3DC'][(i + r * 2) % 5]; rr(80 + i * 86, 420 + r * 210 - 110 - 20 * hash(i + r * 9), 64, 110 + 20 * hash(i + r * 9), 6, c, INK, 4); } } rr(-20, 1300, 1120, 700, 0, '#7A4A26', null); rr(-20, 1280, 1120, 40, 6, '#5A3418', INK, 6); }
function glass(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillStyle = 'rgba(200,240,255,.55)'; ctx.beginPath(); ctx.moveTo(-90, -160); ctx.lineTo(90, -160); ctx.lineTo(40, -110); ctx.quadraticCurveTo(0, -80, -40, -110); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(120,200,120,.7)'; ctx.beginPath(); ctx.moveTo(-75, -148); ctx.lineTo(75, -148); ctx.lineTo(36, -114); ctx.quadraticCurveTo(0, -90, -36, -114); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, -95); ctx.lineTo(0, -20); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -16, 50, 12, 0, 0, TAU); ctx.stroke(); ctx.fillStyle = '#3A8A3A'; for (const dx of [-30, 20]) { ctx.beginPath(); ctx.ellipse(dx, -150, 18, 9, .4, 0, TAU); ctx.fill(); } ctx.restore(); }
function ballot(x, y, s, k = 1, paw = false, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); rr(-60, -80, 120, 160, 8, '#FFFFFF', INK, 5); if (paw) { ctx.fillStyle = ORANGE2; ctx.beginPath(); ctx.arc(0, 15, 24, 0, TAU); ctx.fill(); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-27 + i * 18, -22 - (i % 3 ? 8 : 0), 10, 0, TAU); ctx.fill(); } } else { ctx.fillStyle = '#AAA'; for (let i = 0; i < 4; i++) ctx.fillRect(-40, -55 + i * 30, 80, 10); } ctx.restore(); }
function cal(x, y, yr, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-130, -120, 260, 240, 20, CREAM, INK, 8); rr(-130, -120, 260, 70, 20, RED, INK, 8); txt(String(yr), 0, 30, 76, INK); ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { sky(t, '#1A2A5A', '#2A3A7A', '#121A3A'); ctx.fillStyle = 'rgba(255,230,160,.12)'; ctx.beginPath(); ctx.moveTo(540, 300); ctx.lineTo(160, 1500); ctx.lineTo(920, 1500); ctx.closePath(); ctx.fill(); floor(1460, '#5A2A1A', '#2A140C');
    rr(250, 1270, 580, 200, 20, '#7A3A1E', INK, 8); txt('МЭР', 540, 1370, 80, AMBER, { stroke: INK }); // desk with plaque
    const zoom = 1 + .08 * eo(seg(t, 0, 3.5)); cat(540, 1270, 1.15 * zoom, t, { sash: true, surprise: t > 1.0 && t < 1.6 });
    title(t, -.3, 'КОТ СТАЛ МЭРОМ.', 'СКОЛЬКО ЛЕТ ОН ПРАВИЛ?', 230, { pa: 90, pb: 76 });
    [['1?', 230, 1.0], ['5?', 540, 1.4], ['20?', 850, 1.8]].forEach(([s, x, t0]) => { const k = pop(t, t0); if (!k) return; ctx.save(); ctx.translate(x, 1600); ctx.scale(k, k); rr(-130, -70, 260, 140, 36, CREAM, INK, 9); txt(s, 0, 4, 70, INK); ctx.restore(); });
    sub(t, 2.3, E(0), 'ПИШИ ЧИСЛО ДО ОТВЕТА', [1], 1800, 68); return; }
  if (t < T[2] - .1) { mountains(t); [[160, 1300, .8, '#9A5A3A'], [430, 1340, .9, '#3A6A8A'], [720, 1310, .8, '#8A3A3A'], [960, 1350, .7, '#6A7A3A']].forEach(([x, y, s, c], i) => { const k = pop(t, T[1] + .3 + i * .2); if (k) house(x, y, s * k, c); }); snowfall(t, 60, .7);
    chip(540, 150, 'АЛЯСКА · ПОСЁЛОК ТАЛКИТНА', pop(t, T[1]), CREAM, 50); const n = Math.round(POP * eo(seg(t, T[1] + .8, T[1] + 2.6)) / 10) * 10;
    if (t > T[1] + .8) { txt('≈ ' + n, 540, 1560, 150, AMBER, { stroke: INK }); txt('ЖИТЕЛЕЙ', 540, 1700, 76, CREAM, { stroke: INK }); }
    title(t, T[1] + .1, 'КРОШЕЧНЫЙ', 'ПОСЁЛОК', 330, { pa: 96, pb: 96 }); return; }
  if (t < T[3] - .1) { sky(t, '#E8D8B0', '#F2E6C8', '#D8C8A0'); floor(1500, '#B89A6A', '#8A6A44');
    const a = man(200, 1480, 170, t, { col: '#5A6A8A', expr: 'flat', look: 1, arms: [.2, -.2] }), b = man(880, 1480, 170, t, { col: '#8A5A5A', expr: 'flat', look: -1, dir: -1, arms: [.2, -.2] });
    if (t > T[2] + .3) for (const [hx, hy] of [a.head, b.head]) { txt('?', hx + 60, hy - 120, 80, RED, { stroke: INK }); }
    rr(390, 1180, 300, 300, 16, '#3A5AA8', INK, 8); rr(470, 1190, 140, 24, 8, INK, null); txt('ВЫБОРЫ', 540, 1340, 44, '#FFF');
    for (let i = 0; i < 4; i++) { const u = seg(t, T[2] + 1.2 + i * .45, T[2] + 1.75 + i * .45); if (u <= 0 || u >= 1) continue; ballot(lerp(540 + (i % 2 ? 300 : -300), 540, u), lerp(800, 1180, u) - Math.sin(u * Math.PI) * 200, .8, true, u * 3); }
    cat(540, 1050, .55, t, { tilt: .15 }); title(t, T[2] + .1, 'КАНДИДАТЫ', 'НЕ ПОНРАВИЛИСЬ', 300, { pa: 96, pb: 96 }); stamp(830, 620, 'ЛЕГЕНДА', pop(t, T[2] + .9), AMBER, 54, .12, INK);
    sub(t, T[2] + 2.2, E(2), 'ВЫБРАЛИ КОТА СТАББСА', [2], 1780, 78); return; }
  if (t < T[4] - .1) { store(t); cat(560, 1290, .95, t, { tilt: -.1 }); glass(820, 1290, .9, pop(t, T[3] + .7));
    const tou = man(170, 1700, 180, t, { col: '#D84A8A', expr: 'joy', look: 1, arms: [2.4, -.3] }); rr(tou.handF[0] - 30, tou.handF[1] - 50, 70, 50, 8, '#333', INK, 4); if ((t * 1.5) % 1 < .15) { const g = ctx.createRadialGradient(tou.handF[0] + 5, tou.handF[1] - 25, 5, tou.handF[0] + 5, tou.handF[1] - 25, 120); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(tou.handF[0] - 120, tou.handF[1] - 150, 250, 250); }
    title(t, T[3] + .1, 'ЖИЛ В МАГАЗИНЕ', null, 200, { pa: 96 }); chip(620, 1440, 'ВОДА С КОШАЧЬЕЙ МЯТОЙ', pop(t, T[3] + 1.4), AMBER, 40);
    sub(t, T[3] + 2.4, E(3), 'ТУРИСТЫ ЕХАЛИ К МЭРУ', [3], 1840, 70); return; }
  if (t < T[5] - .1) { mountains(t); house(540, 1330, 1.4, '#3A6A8A'); cat(540, 1640, .7, t, { sash: true });
    const x = seg(t, T[4] + .5, T[4] + .9); title(t, T[4] + .1, 'НАСТОЯЩЕГО МЭРА', 'ТАМ НЕТ', 300, { pa: 86, pb: 110 });
    stamp(540, 820, 'ПОЧЁТНЫЙ МЭР', pop(t, T[4] + 1.2), RED, 84, -.1, 'rgba(255,243,220,.9)');
    sub(t, T[4] + 2.2, E(4), 'ЭТО НЕ ГОРОД, А ИСТОРИЧЕСКИЙ РАЙОН', [4, 5], 1800, 52); return; }
  if (t < T[6] - .1) { sky(t, '#1A2A5A', '#2A3A7A', '#121A3A'); snowfall(t, 50, .5); chip(540, 140, 'ОТВЕТ', pop(t, T[5]), RED, 60);
    const n = Math.round(YRS * eo(seg(t, T[5] + .2, T[5] + 1.5))); title(t, T[5] + .1, '≈ ' + n, 'ЛЕТ', 400, { pa: 220, pb: 120, ca: AMBER, cb: CREAM });
    const k1 = pop(t, T[5] + 1.6), k2 = pop(t, T[5] + 2.1); if (k1) cal(250, 780, Y0, k1); if (k2) cal(830, 780, Y1, k2); if (k2) { ctx.strokeStyle = CREAM; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(400, 780); ctx.lineTo(680, 780); ctx.lineTo(650, 750); ctx.moveTo(680, 780); ctx.lineTo(650, 810); ctx.stroke(); }
    cat(540, 1500, .95, t, { sash: true, hat: true }); sub(t, T[5] + 2.6, E(5), 'ПОЧТИ ВСЮ СВОЮ ЖИЗНЬ', [3], 1780, 70); return; }
  sky(t, '#1A2A5A', '#2A3A7A', '#121A3A'); snowfall(t, 60, .6); cat(540, 1450, 1.1, t, { sash: true, hat: true });
  title(t, T[6], 'А ТЫ', 'УГАДАЛ?', 330, { pa: 120, pb: 150 }); sub(t, T[6] + .4, DUR, 'ПИШИ СВОЁ ЧИСЛО ↓', [2], 1760, 90);
}
const { EV: E0, ev } = baseEvents(LINES, T); const EV = E0.filter(e => e.type !== 'voice');
ev(.02, 'whoosh'); ev(.05, 'ding'); [1.0, 1.4, 1.8].forEach(x => ev(x, 'pop')); for (let i = 0; i < 4; i++) ev(T[1] + .3 + i * .2, 'pop'); for (let i = 0; i < 10; i++) ev(T[1] + .8 + i * .18, 'tick');
ev(T[2] + .9, 'stamp'); for (let i = 0; i < 4; i++) ev(T[2] + 1.7 + i * .45, 'pop'); ev(T[3] + .7, 'ding'); ev(T[3] + 1.4, 'pop'); ev(T[4] + 1.2, 'stamp');
for (let i = 0; i < 10; i++) ev(T[5] + .2 + i * .13, 'tick'); ev(T[5] + 1.5, 'correct'); ev(T[5] + 1.6, 'pop'); ev(T[5] + 2.1, 'pop'); ev(T[6] + .4, 'pop');
EV.sort((a, b) => a.t - b.t);
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
