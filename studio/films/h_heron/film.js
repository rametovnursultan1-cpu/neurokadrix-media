// History reel (voice, RU): coin-operated holy-water dispenser by Heron of Alexandria (Pneumatica, 1st c. AD). 5-drachma coin → lever → plug lifts → measured portion → coin slides off. "People took more holy water than they paid for" = J. Humphrey's explanation (Smithsonian / Mental Floss) → «по одной из версий».
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, title, sub, chip, man, temple, column, coin, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, bubble, wrap, baseEvents } from '../hist-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .3); const E = i => T[i] + DURS[i];
const BR = '#C98A3A', BR2 = '#8A5620', WAT = '#4FC3E8', WAT2 = '#2A8FC0';
const HERON = { col: '#F1E4C4', sash: '#2E8A8A', beard: true };
function jar(x, y, s, fill = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const p = () => { ctx.beginPath(); ctx.moveTo(-60, -170); ctx.lineTo(60, -170); ctx.quadraticCurveTo(50, -140, 85, -90); ctx.quadraticCurveTo(90, -20, 45, 0); ctx.lineTo(-45, 0); ctx.quadraticCurveTo(-90, -20, -85, -90); ctx.quadraticCurveTo(-50, -140, -60, -170); ctx.closePath(); }; p(); ctx.fillStyle = '#D8703A'; ctx.fill(); ctx.save(); p(); ctx.clip(); ctx.fillStyle = WAT; ctx.fillRect(-100, -150 * fill, 200, 160); ctx.restore(); p(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); }
// machine: cut = show insides, tilt 0..1, flow 0..1, coinU: coin position 0 (above) .. 1 (on plate) .. 2 (slid off)
function machine(x, y, s, t, o = {}) { const tl = o.tilt ?? 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.flow) { ctx.strokeStyle = WAT; ctx.lineWidth = 26 * o.flow; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(330, -205); ctx.quadraticCurveTo(372, -190, 372, -60); ctx.stroke(); ctx.fillStyle = '#D8F4FF'; for (let i = 0; i < 6; i++) { const u = (t * 2.2 + i / 6) % 1; ctx.beginPath(); ctx.arc(366 + Math.sin(i * 9) * 12, -190 + u * 130, 6, 0, TAU); ctx.fill(); } }
  rr(-290, -40, 580, 50, 12, BR2, INK, 8); rr(-260, -760, 520, 730, 26, o.cut ? '#2A2030' : BR, INK, 10); rr(-290, -800, 580, 60, 14, BR2, INK, 8);
  rr(250, -235, 90, 50, 12, BR2, INK, 8); // spout
  ctx.beginPath(); ctx.moveTo(-250, -800); ctx.lineTo(0, -900); ctx.lineTo(250, -800); ctx.closePath(); ctx.fillStyle = BR; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke(); rr(-160, -812, 120, 24, 10, INK);
  if (!o.cut) { rr(-210, -690, 420, 400, 20, '#D89A4A', BR2, 8); txt('5', -5, -505, 190, BR2); txt('ДРАХМ', 0, -370, 66, BR2); for (let i = 0; i < 9; i++) { ctx.strokeStyle = BR2; ctx.lineWidth = 7; const X = -210 + i * 48; ctx.beginPath(); ctx.moveTo(X, -120); ctx.lineTo(X, -90); ctx.lineTo(X + 30, -90); ctx.lineTo(X + 30, -112); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(-245, -745, 40, 700); }
  else { // tank with water
    rr(40, -420, 205, 260, 10, '#3A3044', CREAM, 6); const lv = 1 - .25 * (o.used ?? 0); ctx.fillStyle = WAT2; ctx.fillRect(46, -166 - 220 * lv, 193, 220 * lv); ctx.fillStyle = WAT; ctx.fillRect(46, -166 - 220 * lv, 193, 12);
    ctx.fillStyle = WAT2; if (o.flow) ctx.fillRect(130, -164, 32, 0); rr(120, -170, 140, 18, 4, BR2); // pipe floor
    if (o.flow) { ctx.fillStyle = WAT; ctx.fillRect(133, -160, 26, 0); rr(130, -232, 130, 40, 6, WAT); }
    const a = lerp(.12, -.24, tl), px = -20, py = -560; ctx.save(); ctx.translate(px, py); ctx.rotate(a); rr(-190, -12, 370, 24, 10, AMBER, INK, 6); ctx.fillStyle = AMBER; rr(-235, -26, 100, 18, 8, '#FFD27A', INK, 5); ctx.restore();
    ctx.fillStyle = BR; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 40, py + 130); ctx.lineTo(px + 40, py + 130); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(px, py, 13, 0, TAU); ctx.fill();
    const rx = px + Math.cos(a) * 170, ry = py + Math.sin(a) * 170, pb = lerp(-186, -250, tl); ctx.strokeStyle = CREAM; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(146, pb - 20); ctx.stroke(); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(110, pb - 24); ctx.lineTo(182, pb - 24); ctx.lineTo(164, pb + 20); ctx.lineTo(128, pb + 20); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
    rr(-240, -170, 180, 120, 10, '#4A3420', CREAM, 5); // coin box
  }
  const cu = o.coinU ?? -1; if (cu >= 0) { let cx = -110, cy, a = 0; const plateX = -200, plateY = lerp(-600, -550, tl); if (!o.cut) { cy = lerp(-1130, -830, clamp(cu)); if (cu < 1) coin(-100, cy, 62, 1, '#F2B33D', { flip: t * 9 }); } else if (cu <= 1) { coin(lerp(-100, plateX + 5, cu), lerp(-960, plateY - 30, cu * cu), 48, 1, '#F2B33D'); } else { const v = clamp(cu - 1); coin(lerp(plateX + 5, -170, v), lerp(plateY - 30, -90, v * v), 48, 1, '#F2B33D'); } }
  ctx.restore(); }
function city(t) { sky(t, '#1F7F96', '#5FC0B8', '#F6DFA0'); sun(850, 520, 90); // sea + lighthouse
  ctx.fillStyle = '#2A8FA8'; ctx.fillRect(-80, 1130, W + 160, 200); ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 14; i++) ctx.fillRect((hash(i) * W + t * 20) % W, 1145 + hash(i * 3) * 120, 70, 5);
  ctx.save(); ctx.translate(840, 1150); [[190, 260, '#F1DDB4'], [130, 190, '#E2C893'], [80, 120, '#F1DDB4']].reduce((yy, [w, h, c]) => { rr(-w / 2, yy - h, w, h, 6, c, '#A98652', 5); return yy - h; }, 0); ctx.fillStyle = '#FF9A3A'; ctx.beginPath(); ctx.arc(0, -600, 34 + 5 * Math.sin(t * 15), 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,220,120,.35)'; ctx.beginPath(); ctx.arc(0, -600, 80 + 8 * Math.sin(t * 11), 0, TAU); ctx.fill(); ctx.restore(); floor(1300, '#E6C68A', '#B98D50'); }
function scene(t) {
  if (t < T[1] - .1) { sky(t, '#0E4A5A', '#1F7A80', '#F0B060'); ctx.save(); ctx.globalAlpha = .35; temple(540, 1480, 1.15); ctx.restore(); floor(1480, '#C89A5A', '#8A6030'); dust(t, 40);
    const u = (t % 2.6) / 2.6; machine(480, 1500, 1.0, t, { coinU: u < .28 ? clamp((u + .12) / .4) : -1, flow: u > .25 && u < .95 ? 1 : 0 }); jar(853, 1500, .7, clamp(t / 8));
    title(t, -.5, 'АВТОМАТ С ВОДОЙ', 'СКОЛЬКО ЕМУ ЛЕТ?', 215, { pa: 104, pb: 100 });
    chip(200, 1610, '100?', pop(t, 1.0), CREAM, 66); chip(510, 1610, '500?', pop(t, 1.4), CREAM, 66); chip(850, 1610, '2000?', pop(t, 1.8), CREAM, 66); sub(t, -.3, E(0), 'УГАДАЙ ЧИСЛО', [1], 1800, 100); return; }
  if (t < T[2] - .1) { const d = DURS[1]; city(t); const m = man(380, 1660, 260, t, { ...HERON, expr: 'joy', arms: [2.2 + .15 * Math.sin(t * 5), -.3], look: 1, talk: .4 * Math.abs(Math.sin(t * 8)) });
    ctx.save(); ctx.translate(m.handF[0] + 30, m.handF[1] - 40); ctx.rotate(t * 1.5); for (let i = 0; i < 8; i++) { ctx.rotate(TAU / 8); ctx.fillStyle = BR2; ctx.fillRect(-14, -84, 28, 34); } ctx.fillStyle = BR; ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 18, 0, TAU); ctx.fill(); ctx.restore();
    chip(540, 260, 'АЛЕКСАНДРИЯ · I ВЕК', pop(t, T[1] + .1), AMBER, 60); chip(360, 860, 'ГЕРОН', pop(t, T[1] + d * .55), CREAM, 60); sub(t, T[1] + .1, E(1), 'ИЗОБРЕТАТЕЛЬ ГЕРОН', [1], 1800, 96); return; }
  if (t < T[3] - .1) { const d = DURS[2]; sky(t, '#8A3A2A', '#D9743A', '#F8CC80'); temple(540, 1420, 1.1); floor(1400, '#D8B070', '#A87840');
    rr(390, 1290, 300, 190, 20, '#E8DCC0', INK, 9); ctx.fillStyle = WAT; ctx.beginPath(); ctx.ellipse(540, 1300, 135, 34, 0, 0, TAU); ctx.fill();
    man(200, 1620, 205, t, { col: '#7A4AA0', expr: 'joy', arms: [1.3, -.2], look: 1 }); man(890, 1620, 205, t, { col: '#3E8A4A', expr: 'joy', arms: [1.3, -.2], look: 1, dir: -1 }); [0, 1, 2].forEach(i => { jar(380 + i * 150, 1640, .75, clamp((t - T[2] - i * .5) / 1.2)); });
    const cw = pop(t, T[2] + d * .75); if (cw > 0) coin(540, 800, 70, cw); chip(540, 260, 'ПО ОДНОЙ ИЗ ВЕРСИЙ', pop(t, T[2] + .1), CREAM, 50); stamp(540, 960, 'ВОДЫ МНОГО, МОНЕТ МАЛО', pop(t, T[2] + d * .75), RED, 52, -.06, CREAM); sub(t, T[2] + .1, E(2), 'БРАЛИ БОЛЬШЕ, ЧЕМ ПЛАТИЛИ', [1], 1810, 90); return; }
  if (t < T[5] - .1) { const four = t > T[4] - .1; sky(t, '#123A4A', '#1F5A68', '#2A7A80'); dust(t, 30, '160,230,240'); floor(1500, '#8A6A40', '#5A4226');
    const d3 = DURS[3], fall = seg(t, T[3] + d3 * .22, T[3] + d3 * .42), tilt = eio(seg(t, T[3] + d3 * .43, T[3] + d3 * .62)), off = seg(t, T[4] + .5, T[4] + 1.5), back0 = eio(seg(t, T[4] + .9, T[4] + 1.6)); const tl = tilt * (1 - back0), fl = tl > .5 ? 1 : 0;
    machine(480, 1530, 1.14, t, { cut: true, tilt: tl, flow: fl, coinU: four ? 1 + off : (t < T[3] + d3 * .22 ? 0 : fall), used: seg(t, T[3] + d3 * .6, T[4] + 1.5) }); jar(905, 1530, .78, seg(t, T[3] + d3 * .6, T[4] + 1.5) * .8);
    if (!four) { chip(540, 240, 'ВНУТРИ — РЫЧАГ', pop(t, T[3] + .1), AMBER, 62); const st = t < T[3] + d3 * .43 ? ['1 · МОНЕТА ПАДАЕТ', 0] : t < T[3] + d3 * .8 ? ['2 · ПРОБКА ВВЕРХ', 1] : ['3 · ВОДА ТЕЧЁТ!', 1]; sub(t, T[3] + .1, E(3), st[0], [2, 3], 1800, 96); }
    else { chip(540, 240, 'РОВНО ОДНА ПОРЦИЯ', pop(t, T[4] + DURS[4] * .45), AMBER, 62); sub(t, T[4] + .1, E(4), t < T[4] + DURS[4] * .6 ? 'ПРОБКА ЗАКРЫЛАСЬ' : 'БЕЗ ПРОДАВЦА!', [0], 1800, 98); } return; }
  const d = DURS[5]; sky(t, '#5A1F2A', '#B04A30', '#F6B050'); for (let i = 0; i < 16; i++) { ctx.save(); ctx.translate(540, 900); ctx.rotate(i * TAU / 16 + t * .12); ctx.fillStyle = 'rgba(255,230,160,.13)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-110, -1500); ctx.lineTo(110, -1500); ctx.fill(); ctx.restore(); } floor(1480, '#A8622E', '#6A3A1C');
  const n = Math.round(2000 * eo(seg(t, T[5] + .2, T[5] + 1.2))); chip(540, 150, 'ОТВЕТ', pop(t, T[5]), RED, 60); title(t, T[5] + .1, '≈ ' + n, 'ЛЕТ НАЗАД', 415, { pa: 190, pb: 100, ca: AMBER, cb: CREAM });
  machine(330, 1480, .72, t, { coinU: (t % 1.8) < .7 ? (t % 1.8) / .7 : -1, flow: 1 }); jar(600, 1480, .65, .8); man(850, 1500, 200, t, { ...HERON, expr: 'joy', arms: [2.6 + .2 * Math.sin(t * 7), -.4], dir: -1, look: 1 }); chip(800, 800, 'ОПИСАН В I ВЕКЕ', pop(t, T[5] + d * .3), CREAM, 42);
  title(t, T[5] + d * .58, 'А ТЫ', 'УГАДАЛ?', 1625, { pa: 84, pb: 104 }); sub(t, T[5] + d * .68, DUR, 'ПИШИ ЧИСЛО ↓', [1], 1810, 84);
}
const { EV, ev } = baseEvents(LINES, T);
ev(.05, 'stamp'); [1.0, 1.4, 1.8].forEach(x => ev(x, 'pop')); [.75, 3.3, 5.9].forEach(x => ev(x, 'ding')); ev(T[2] + DURS[2] * .75, 'buzz'); ev(T[3] + DURS[3] * .42, 'ding'); ev(T[3] + DURS[3] * .5, 'slide'); ev(T[4] + 1.5, 'stamp'); ev(T[4] + DURS[4] * .45, 'pop'); for (let i = 0; i < 8; i++) ev(T[5] + .2 + i * .12, 'tick'); ev(T[5] + 1.2, 'correct');
const render = wrap(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
