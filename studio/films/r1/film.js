// Reel: «Привычка за 21 день — ложь» · sunny sticker-pop
import { W, H, TAU, clamp, lerp, seg, eo, eio, back, elastic, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, bgDots, rays, check, cross, person, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 1: 6.20, 2: 10.65, 3: 9.14, 4: 7.71, 5: 7.19, 6: 6.44, 7: 5.17 }, GAP = .3;
const T = {}; { let t = .25; for (let i = 1; i <= 7; i++) { T[i] = t; t += LD[i] + GAP; } T.end = t; }
const DUR = T.end + .9;
const ORA = '#FF7A1A', YEL = '#FFC93C', TEAL = '#14C9B4', RED = '#EF3E4A', CREAM = '#FFF4DC', WHITE = '#FFFFFF', BLUE = '#3D5AFE';
const at = (i, f) => T[i] + LD[i] * f;

function scene1(t) {
  const a = T[1];
  // giant 21
  const k = pop(t, a, at(1, .52)) ; const up = eio(seg(t, at(1, .5), at(1, .6)));
  if (t < at(1, .62)) {
    const s = lerp(elastic(seg(t, a, a + .7)), .45, up);
    txt('21', 540, lerp(820, 470, up), 520, WHITE, { f: 'Russo', w: 400, stroke: 26, shadow: 22, k: s });
    if (t > a + .5 && up < .1) { const k2 = pop(t, a + .5); txt('ДЕНЬ — И ПРИВЫЧКА?', 540, 1180, 60, INK, { k: k2 }); }
    // stamp
    if (t >= at(1, .38)) { const ks = lerp(2.2, 1, eo(seg(t, at(1, .38), at(1, .38) + .16)));
      ctx.save(); ctx.globalAlpha = clamp((t - at(1, .38)) / .08); ctx.translate(540, lerp(820, 470, up)); ctx.rotate(-.22); ctx.scale(ks * lerp(1, .5, up), ks * lerp(1, .5, up));
      ctx.strokeStyle = RED; ctx.lineWidth = 22; ctx.strokeRect(-330, -120, 660, 240); txt('ЛОЖЬ', 0, 8, 190, RED, { f: 'Russo', w: 400 }); ctx.restore(); }
    burst(540, 820, 300, WHITE, t, at(1, .38));
  }
  // calendar: weeks 1-3, third week falls apart
  if (t >= at(1, .6)) {
    const top = 700;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
      const i = r * 7 + c, t0 = at(1, .6) + i * .03, k = pop(t, t0);
      let x = 145 + c * 132, y = top + r * 150, rot = 0;
      if (r === 2) { const f = seg(t, at(1, .78) + c * .05, at(1, .78) + c * .05 + 1.2); y += 1400 * f * f; rot = (hash(c) - .5) * 3 * f; x += (hash(c + 9) - .5) * 200 * f; }
      if (k <= 0) continue;
      sticker(x, y, 112, 120, r === 2 ? RED : WHITE, { k, rot, r: 22, lw: 6 });
      txt(String(i + 1), x, y + 4, 52, r === 2 ? WHITE : INK, { f: 'Russo', w: 400, k, rot });
    }
    const kk = pop(t, at(1, .7)); if (kk) sticker(540, 1400, 640, 100, YEL, { k: kk, rot: .03 });
    if (kk) txt('3-Я НЕДЕЛЯ: СДАЛСЯ', 540, 1402, 50, INK, { k: kk, rot: .03 });
  }
}
function scene2(t) {
  const a = T[2];
  // "не учёные": flask crossed
  if (t < at(2, .25) + .3) {
    const k = pop(t, a + .1, at(2, .25));
    ctx.save(); ctx.translate(540, 800); ctx.scale(k, k);
    ctx.fillStyle = TEAL; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-60, -200); ctx.lineTo(60, -200); ctx.lineTo(60, -60); ctx.lineTo(170, 160); ctx.lineTo(-170, 160); ctx.lineTo(-60, -60); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore(); if (k) { cross(540, 800, 6 * k, RED, 18); txt('НЕ УЧЁНЫЕ', 540, 1120, 90, WHITE, { stroke: 14, k }); }
  }
  // 1950s surgeon card
  if (t >= at(2, .25)) {
    const k = pop(t, at(2, .25), at(2, .8)); if (k) {
      sticker(540, 820, 760, 760, CREAM, { k, rot: -.02 });
      ctx.save(); ctx.translate(540, 820); ctx.scale(k, k); ctx.rotate(-.02);
      txt('1950-е', 0, -300, 70, RED, { f: 'Russo', w: 400 });
      // mirror
      ctx.fillStyle = '#B9E6F2'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(0, -10, 200, 240, 0, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#E8B48A'; ctx.beginPath(); ctx.ellipse(0, -10, 120, 150, 0, 0, TAU); ctx.fill(); ctx.stroke();
      const healed = seg(t, at(2, .58), at(2, .66));
      // bandage fades to smile
      ctx.globalAlpha = 1 - healed; ctx.fillStyle = WHITE; ctx.fillRect(-130, -40, 260, 60); ctx.strokeRect(-130, -40, 260, 60); ctx.globalAlpha = 1;
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-45, -60, 12, 0, TAU); ctx.arc(45, -60, 12, 0, TAU); ctx.fill();
      ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 30, 50, .2 * Math.PI, .8 * Math.PI); ctx.stroke();
      ctx.restore();
      const kd = pop(t, at(2, .6)); if (kd) { sticker(540, 1280, 640, 110, YEL, { k: kd * k, rot: .03 }); txt('21 ДЕНЬ — К НОВОМУ ЛИЦУ', 540, 1282, 44, INK, { k: kd * k, rot: .03 }); }
    }
  }
  if (t >= at(2, .8)) {
    const k = back(seg(t, at(2, .8), at(2, .8) + .3));
    sticker(540, 860, 900, 300, WHITE, { k, rot: -.04 }); txt('НЕ ПРО', 540, 790, 110, INK, { f: 'Russo', w: 400, k, rot: -.04 }); txt('ПРИВЫЧКИ', 540, 920, 110, RED, { f: 'Russo', w: 400, k, rot: -.04 });
    burst(540, 860, 380, WHITE, t, at(2, .8));
  }
}
function scene3(t) {
  const a = T[3];
  const k = pop(t, a + .05);
  sticker(540, 420, 620, 130, WHITE, { k, rot: -.03 }); txt('2009 · ЛОНДОН', 540, 424, 66, INK, { f: 'Russo', w: 400, k, rot: -.03 });
  const g0 = at(3, .45);
  for (let i = 0; i < 96; i++) {
    const r = Math.floor(i / 12), c = i % 12, x = 128 + c * 75, y = 640 + r * 92;
    const kp = pop(t, g0 + (r + c) * .035); if (!kp) continue;
    const bob = Math.sin(t * 6 + i) * 3;
    person(x, y + bob, .72 * kp, [TEAL, BLUE, RED, YEL, WHITE][i % 5]);
  }
  if (t > g0 + .8) {
    const day = 1 + Math.floor(clamp((t - g0 - .8) / (T[3] + LD[3] - g0 - 1.2)) * 83);
    const kk = pop(t, g0 + .8);
    sticker(540, 1440, 520, 120, YEL, { k: kk, rot: .02 }); txt(`ДЕНЬ ${day} / 84`, 540, 1442, 62, INK, { f: 'Russo', w: 400, k: kk, rot: .02 });
  }
}
function scene4(t) {
  const a = T[4];
  // chart frame
  const kf = pop(t, a);
  sticker(540, 760, 920, 700, WHITE, { k: kf, r: 40 });
  if (!kf) return;
  ctx.save(); ctx.translate(540, 760); ctx.scale(kf, kf);
  const x0 = -380, x1 = 380, y0 = 260, y1 = -250;
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
  txt('ДНИ', x1 - 40, y0 + 40, 34, INK, { w: 800 });
  txt('АВТОМАТИЗМ', x0 + 10, y1 - 34, 32, INK, { w: 800, align: 'left' });
  const prog = eo(seg(t, a + .2, at(4, .4)));
  ctx.strokeStyle = ORA; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath();
  const fx = d => x0 + (x1 - x0) * d / 120, fy = d => y0 - (y0 - y1 + 40) * (1 - Math.exp(-d / 22));
  for (let d = 0; d <= 120 * prog; d += 1) d ? ctx.lineTo(fx(d), fy(d)) : ctx.moveTo(fx(0), fy(0)); ctx.stroke();
  // 66 marker
  if (t > at(4, .3)) { const k = back(seg(t, at(4, .3), at(4, .3) + .3));
    ctx.setLineDash([14, 12]); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(fx(66), y0); ctx.lineTo(fx(66), fy(66)); ctx.stroke(); ctx.setLineDash([]);
    ctx.save(); ctx.translate(fx(66), fy(66) - 130); ctx.scale(k, k); sticker(0, 0, 330, 170, ORA, {}); txt('66', 0, -12, 120, WHITE, { f: 'Russo', w: 400 }); txt('ДНЕЙ', 0, 58, 40, WHITE); ctx.restore(); }
  ctx.restore();
  confetti(t, at(4, .3), [ORA, TEAL, RED, BLUE, YEL], 70, 4);
  // range: 18 ... 254
  const kr = pop(t, at(4, .44));
  if (kr) {
    const y = 1300, xa = 170, xb = 910, gr = eo(seg(t, at(4, .62), at(4, .62) + .8));
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(lerp(xa, xb, Math.max(.08, gr)), y); ctx.stroke();
    ctx.strokeStyle = TEAL; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(lerp(xa, xb, Math.max(.08, gr)), y); ctx.stroke(); ctx.restore();
    sticker(xa + 20, y - 120, 200, 110, TEAL, { k: kr, rot: -.05 }); txt('18', xa + 20, y - 118, 80, WHITE, { f: 'Russo', w: 400, k: kr, rot: -.05 });
    const kb = pop(t, at(4, .66)); if (kb) { sticker(xb - 50, y - 130, 280, 130, RED, { k: kb, rot: .05 }); txt('254', xb - 50, y - 128, 96, WHITE, { f: 'Russo', w: 400, k: kb, rot: .05 }); burst(xb - 50, y - 130, 120, WHITE, t, at(4, .66)); }
  }
}
function scene5(t) {
  const a = T[5], stopT = at(5, .58);
  const k = pop(t, a);
  sticker(540, 420, 880, 130, WHITE, { k, rot: .02 }); txt(t < stopT ? 'ПРОПУСК 1 ДНЯ = НОРМ' : 'ЛОМАЕТ ОДНО: БРОСИТЬ', 540, 424, 54, INK, { k, rot: .02 });
  const speed = 260, stopped = t > stopT; const run = stopped ? (stopT - a) : (t - a);
  for (let i = -2; i < 12; i++) {
    const n = i + Math.floor(run * speed / 150), x = (i * 150) - (run * speed) % 150 + 60, y = 900;
    const isMiss = n === 8, grey = stopped && x > 540;
    const fall = stopped && x > 540 ? eo(seg(t, stopT + (x - 540) / 2000, stopT + .6 + (x - 540) / 2000)) : 0;
    sticker(x, y + fall * 120, 124, 124, grey ? '#C9C3B6' : isMiss ? RED : TEAL, { r: 26, lw: 6, rot: fall * .3 * (hash(n) - .5) });
    if (!grey) { isMiss ? cross(x, y, 1, WHITE) : check(x, y, 1, WHITE); }
    // chain links
    if (i < 11) { ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(x + 75, y, 22, 12, 0, 0, TAU); if (!(stopped && x + 75 > 520 && x + 75 < 680)) ctx.stroke(); }
  }
  if (stopped) { const kk = back(seg(t, stopT, stopT + .3)); sticker(540, 1220, 560, 220, RED, { k: kk, rot: -.05 }); txt('БРОСИЛ', 540, 1190, 80, WHITE, { f: 'Russo', w: 400, k: kk, rot: -.05 }); txt('= 0 ДНЕЙ', 540, 1270, 58, WHITE, { k: kk, rot: -.05 }); burst(540, 1220, 260, WHITE, t, stopT); }
  else { const kk = pop(t, a + 1.0); if (kk) { sticker(540, 1200, 520, 110, YEL, { k: kk }); txt('ЦЕПЬ ЖИВА', 540, 1202, 56, INK, { k: kk }); } }
}
function scene6(t) {
  const a = T[6];
  const k = pop(t, a);
  // winding road from 1 to 66
  const P = u => [lerp(160, 920, u) , 900 + Math.sin(u * TAU * 1.2) * 220];
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const prog = eo(seg(t, a, a + 1.0));
  for (const [c, w] of [[INK, 70], [CREAM, 52]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); for (let u = 0; u <= prog; u += .01) { const p = P(u); u ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke(); }
  ctx.setLineDash([22, 22]); ctx.strokeStyle = ORA; ctx.lineWidth = 6; ctx.beginPath(); for (let u = 0; u <= prog; u += .01) { const p = P(u); u ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  const [sx, sy] = P(0), [fx, fy] = P(1);
  if (prog > .02) { sticker(sx, sy + 110, 150, 80, WHITE, { r: 20 }); txt('ДЕНЬ 1', sx, sy + 112, 30, INK); }
  if (prog > .98) { const kf = back(seg(t, a + 1, a + 1.3)); ctx.save(); ctx.translate(fx, fy - 40); ctx.scale(kf, kf); ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, -150); ctx.stroke(); ctx.fillStyle = TEAL; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(120, -110); ctx.lineTo(0, -70); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); txt('66', fx + 10, fy + 90, 64, INK, { f: 'Russo', w: 400, k: kf }); }
  // pin at day 22
  const u22 = 22 / 66, kp = back(seg(t, a + 1.1, a + 1.45)); if (kp) {
    const [px, py] = P(u22), hop = Math.abs(Math.sin(t * 4)) * 26;
    ctx.save(); ctx.translate(px, py - 70 - hop); ctx.scale(kp, kp); ctx.fillStyle = RED; ctx.strokeStyle = INK; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(0, -40, 50, Math.PI * .85, Math.PI * .15); ctx.lineTo(0, 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, -40, 18, 0, TAU); ctx.fill(); ctx.restore();
    sticker(px + 60, py - 260 - hop * .2, 400, 100, WHITE, { k: kp, rot: -.05 }); txt('ТЫ ЗДЕСЬ: 22', px + 60, py - 258 - hop * .2, 42, INK, { k: kp, rot: -.05 });
  }
  const ko = pop(t, at(6, .5)); if (ko) { sticker(540, 1330, 700, 150, TEAL, { k: ko, rot: .03 }); txt('С ТОБОЙ ВСЁ ОК', 540, 1333, 70, WHITE, { k: ko, rot: .03, stroke: 10 }); }
  if (k) {}
}
function scene7(t) {
  const a = T[7];
  rays(540, 860, t, 'rgba(255,255,255,.12)');
  const k = back(seg(t, a, a + .35));
  sticker(540, 460, 900, 230, WHITE, { k, rot: -.03 }); txt('СКОЛЬКО ДНЕЙ', 540, 410, 82, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('ДЕРЖИТСЯ ТВОЯ?', 540, 505, 70, ORA, { f: 'Russo', w: 400, k, rot: -.03 });
  // slot machine
  const ks = back(seg(t, a + .3, a + .65));
  sticker(540, 900, 760, 330, INK, { k: ks, sc: '#00000055' });
  for (let d = 0; d < 3; d++) {
    const x = 540 + (d - 1) * 230, spin = t * (14 + d * 5);
    ctx.save(); ctx.beginPath(); ctx.roundRect(x - 95, 900 - 130, 190, 260, 26); ctx.fillStyle = WHITE; ctx.fill(); ctx.clip();
    for (let j = -1; j <= 1; j++) { const v = Math.floor(spin) + j; txt(String(((v % 10) + 10) % 10), x, 900 + (j - (spin % 1)) * 200, 190, INK, { f: 'Russo', w: 400 }); }
    ctx.restore();
  }
  const kc = pop(t, a + 1.6); if (kc) { sticker(540, 1300, 760, 140, RED, { k: kc, rot: .03 }); txt('ПИШИ ЦИФРУ ↓', 540, 1303, 74, WHITE, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  confetti(t, a + 1.6, [ORA, TEAL, RED, BLUE, YEL, WHITE], 80, 9);
}
const CAPS = [
  [T[1], 'Привычка за 21 день — это ложь.'], [at(1, .5), 'Из-за неё ты бросаешь|всё на третьей неделе.'],
  [T[2], 'Цифру 21 придумали не учёные.'], [at(2, .25), 'В 1950-х её заметил|пластический хирург:'], [at(2, .57), 'столько дней пациенты|привыкали к новому лицу.'], [at(2, .8), 'Это вообще не про привычки.'],
  [T[3], 'В 2009 году учёные из Лондона|проверили по-настоящему.'], [at(3, .48), '96 человек каждый день|делали одно новое действие.'],
  [T[4], 'Результат: в среднем — 66 дней.'], [at(4, .44), 'У кого-то 18.|А у кого-то — 254.'],
  [T[5], 'Пропуск одного дня|почти ничего не ломал.'], [at(5, .56), 'Ломает только одно —|когда ты бросаешь.'],
  [T[6], 'Если на 22-й день не привык —|с тобой всё в порядке.'], [at(6, .62), 'Ты просто в пути.'],
  [T[7], 'Сколько дней держится|твоя самая долгая привычка?', T[7] + 2.4],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const hits = [at(1, .38), at(2, .8), at(4, .3), at(4, .66), at(5, .58)];
  const [sx, sy] = shakeOf(t, hits); ctx.translate(sx, sy);
  const sc = [1, 2, 3, 4, 5, 6, 7].filter(i => t >= T[i] - .2).pop() || 1;
  const pal = { 1: ['#FFB627', '#FF5E1A'], 2: ['#FF9A3C', '#FF4E50'], 3: ['#FFC93C', '#FF7A1A'], 4: ['#FFD23F', '#FF8A3D'], 5: ['#FFB627', '#F2542D'], 6: ['#FFC93C', '#FF6F3C'], 7: ['#FF9A3C', '#EF3E4A'] }[sc];
  bgDots(pal[0], pal[1], t);
  [null, scene1, scene2, scene3, scene4, scene5, scene6, scene7][sc](t);
  captions(t, CAPS);
  for (let i = 2; i <= 7; i++) wipe(t, T[i] - .45, [INK, WHITE, ORA]);
  const f = Math.max(1 - seg(t, 0, .2), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 1; i <= 7; i++) ev(0, 'voice', { id: String(i), at: T[i] });
for (let i = 2; i <= 7; i++) ev(T[i] - .45, 'wipe');
ev(T[1], 'pop'); ev(at(1, .38), 'stamp'); for (let i = 0; i < 21; i += 3) ev(at(1, .5) + i * .03, 'pop'); ev(at(1, .78), 'fall');
ev(T[2] + .1, 'pop'); ev(at(2, .25), 'whoosh'); ev(at(2, .6), 'ding'); ev(at(2, .8), 'stamp');
ev(T[3], 'pop'); for (let i = 0; i < 18; i += 2) ev(at(3, .45) + i * .035, 'pop');
ev(T[4], 'pop'); ev(at(4, .3), 'ding'); ev(at(4, .44), 'pop'); ev(at(4, .66), 'stamp');
ev(T[5], 'run'); ev(at(5, .58), 'stamp');
ev(T[6], 'slide'); ev(T[6] + 1.1, 'pop'); ev(at(6, .5), 'ding');
ev(T[7], 'pop'); ev(T[7] + 1.6, 'correct');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
