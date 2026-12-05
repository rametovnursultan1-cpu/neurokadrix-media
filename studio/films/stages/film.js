// Reel: «5 стадий конца года» · trend: "5 stages of…" + year-end recap; fresh-start effect (Dai, Milkman, Riis 2014)
import { W, H, TAU, clamp, lerp, seg, eo, eio, back, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, bgDots, rays, check, cross, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 1: 3.90, 2: 3.33, 3: 3.56, 4: 3.26, 5: 3.97, 6: 5.29, 7: 7.68, 8: 8.35, 9: 8.11 };
const T = { 1: .25 }; for (let i = 2; i <= 9; i++) T[i] = T[i - 1] + LD[i - 1] + (i <= 6 ? .45 : .35);
const DUR = T[9] + LD[9] + 1.3;
const at = (i, f) => T[i] + LD[i] * f;
const YEL = '#FFD23F', PINK = '#FF4D8D', MINT = '#12D6A6', BLU = '#3D5AFE', RED = '#F0443A', WHITE = '#fff', ORG = '#FF8A3D', PUR = '#7B2FF7', SKIN = '#FFC93C';
const SC = [MINT, BLU, ORG, RED, PUR];
const QUOTES = ['«Ещё целый месяц,|всё успею»', '«Начну с|1 января»', 'Список целей|на целый лист', '«Год пролетел,|а я ничего…»', 'Подвёл итоги —|сделал больше!'];

function face(x, y, s, mood, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(10, 14, 150, 0, TAU); ctx.fill();
  ctx.fillStyle = SKIN; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  const blink = (Math.sin(t * 2.3) > .97) ? .15 : 1;
  if (mood === 'chill') { // sunglasses + smirk
    ctx.beginPath(); ctx.roundRect(-110, -55, 95, 55, 20); ctx.roundRect(15, -55, 95, 55, 20); ctx.fill(); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-20, -40); ctx.lineTo(20, -40); ctx.stroke();
    ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(10, 40, 55, .2, Math.PI - .7); ctx.stroke();
  } else if (mood === 'smug') { // half-closed eyes, flat mouth
    ctx.lineWidth = 11; for (const ex of [-50, 50]) { ctx.beginPath(); ctx.moveTo(ex - 28, -30); ctx.lineTo(ex + 28, -30); ctx.stroke(); ctx.beginPath(); ctx.arc(ex, -28, 14, 0, Math.PI); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-45, 60); ctx.quadraticCurveTo(10, 75, 55, 50); ctx.stroke();
  } else if (mood === 'focus') { // determined brows
    ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-85, -75); ctx.lineTo(-25, -55); ctx.moveTo(85, -75); ctx.lineTo(25, -55); ctx.stroke();
    for (const ex of [-50, 50]) { ctx.beginPath(); ctx.ellipse(ex, -25, 15, 20 * blink, 0, 0, TAU); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-40, 65); ctx.lineTo(40, 65); ctx.stroke();
  } else if (mood === 'panic') {
    ctx.fillStyle = WHITE; for (const ex of [-52, 52]) { ctx.beginPath(); ctx.arc(ex, -30, 36, 0, TAU); ctx.fill(); ctx.lineWidth = 7; ctx.stroke(); }
    ctx.fillStyle = INK; for (const ex of [-52, 52]) { ctx.beginPath(); ctx.arc(ex + Math.sin(t * 20) * 4, -30, 12, 0, TAU); ctx.fill(); }
    ctx.beginPath(); ctx.ellipse(0, 70, 34, 46 + Math.sin(t * 9) * 6, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#7FD3FF'; ctx.beginPath(); ctx.moveTo(115, -90); ctx.quadraticCurveTo(150, -30, 115, -20); ctx.quadraticCurveTo(85, -30, 115, -90); ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
  } else if (mood === 'proud') {
    ctx.lineWidth = 12; for (const ex of [-52, 52]) { ctx.beginPath(); ctx.arc(ex, -20, 26, Math.PI + .3, -.3); ctx.stroke(); }
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 35, 70, 0, Math.PI); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FF6B6B'; ctx.beginPath(); ctx.arc(0, 80, 30, Math.PI, 0); ctx.fill();
    ctx.fillStyle = 'rgba(255,90,90,.35)'; for (const ex of [-95, 95]) { ctx.beginPath(); ctx.arc(ex, 30, 25, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
function calPage(x, y, s, top, big, col, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  sticker(0, 0, 260, 290, WHITE, { r: 26 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-130, -145, 260, 290, 26); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(-130, -145, 260, 80); ctx.restore();
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-130, -145, 260, 290, 26); ctx.stroke();
  txt(top, 0, -104, 42, WHITE, { f: 'Russo', w: 400 }); txt(big, 0, 40, 130, INK, { f: 'Russo', w: 400 });
  ctx.restore();
}
function yearBar(t, y, pct, k = 1) {
  if (!k) return;
  ctx.save(); ctx.translate(540, y); ctx.scale(k, k);
  sticker(0, 0, 900, 150, WHITE, { r: 40 });
  txt('2026', -330, 2, 64, INK, { f: 'Russo', w: 400 });
  ctx.fillStyle = '#E8EAF3'; ctx.beginPath(); ctx.roundRect(-230, -30, 440, 60, 30); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = pct > 90 ? RED : MINT; ctx.beginPath(); ctx.roundRect(-230, -30, Math.max(60, 440 * pct / 100), 60, 30); ctx.fill(); ctx.stroke();
  txt(Math.round(pct) + '%', 340, 2, 64, pct > 90 ? RED : INK, { f: 'Russo', w: 400 });
  ctx.restore();
}
function ladder(t, cur) { // 5 dots progress
  for (let i = 0; i < 5; i++) { const x = 300 + i * 120, on = i <= cur, k = i === cur ? 1 + .12 * Math.sin(t * 8) : 1;
    sticker(x, 1530, 84, 84, on ? SC[i] : 'rgba(255,255,255,.35)', { r: 42, k, shadow: on }); txt(String(i + 1), x, 1534, 46, on ? WHITE : INK, { f: 'Russo', w: 400, k }); }
}
function hookScene(t) {
  const a = T[1];
  const pct = 92.9 * eo(seg(t, a + .2, a + 1.8));
  yearBar(t, 420, pct, pop(t, a));
  const kt = pop(t, a + .9); if (kt) { sticker(540, 820, 940, 300, YEL, { k: kt, rot: -.03 }); txt('5 СТАДИЙ', 540, 750, 120, INK, { f: 'Russo', w: 400, k: kt, rot: -.03 }); txt('КОНЦА ГОДА', 540, 880, 104, PINK, { f: 'Russo', w: 400, k: kt, rot: -.03 }); burst(540, 820, 470, WHITE, t, a + .9); }
  const kq = pop(t, a + 2.2); if (kq) { sticker(540, 1240, 640, 150, INK, { k: kq, rot: .03, sc: '#0004' }); txt('НА КАКОЙ ТЫ?', 540, 1243, 76, YEL, { f: 'Russo', w: 400, k: kq, rot: .03 }); }
  for (let i = 0; i < 5; i++) { const k = pop(t, a + 2.5 + i * .1); if (k) { const x = 300 + i * 120; sticker(x, 1480, 84, 84, SC[i], { r: 42, k }); txt(String(i + 1), x, 1484, 46, WHITE, { f: 'Russo', w: 400, k }); } }
}
function props(i, t, a) {
  const L = LD[i + 2];
  if (i === 0) { // chill: calendar 31 + palm vibe
    const k = pop(t, a + .4); if (k) calPage(820, 760, k, 'ДЕКАБРЬ', '31', RED, .1);
    const k2 = pop(t, a + 1.0); if (k2) { sticker(240, 760, 300, 110, MINT, { k: k2, rot: -.1 }); txt('ВРЕМЕНИ ВАГОН', 240, 762, fit('ВРЕМЕНИ ВАГОН', 260, 40), WHITE, { k: k2, rot: -.1 }); }
  } else if (i === 1) { // push to 1 January
    const u = eio(seg(t, a + .5, a + 1.6));
    calPage(lerp(540, 830, u), 800, 1, 'ДЕКАБРЬ', '5', RED, -.05 + u * .1);
    const k = pop(t, a + 1.3); if (k) { calPage(250, 780, k, 'ЯНВАРЬ', '1', BLU, -.1); }
    if (u > 0 && u < 1) burst(540, 800, 200, WHITE, t, a + .5);
    const ka = pop(t, a + 1.6); if (ka) { ctx.save(); ctx.translate(540, 560); ctx.scale(ka, ka); ctx.strokeStyle = WHITE; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(140, 0); ctx.lineTo(-140, 0); ctx.moveTo(-90, -45); ctx.lineTo(-140, 0); ctx.lineTo(-90, 45); ctx.stroke(); ctx.restore(); }
  } else if (i === 2) { // long goals scroll
    const u = eo(seg(t, a + .3, a + 2.6)), h = 120 + 760 * u;
    ctx.save(); ctx.translate(770, 480); sticker(0, h / 2, 380, h, WHITE, { r: 20 });
    const items = ['спорт', 'английский', 'бизнес', 'книги', 'режим', 'деньги', 'отпуск', 'ещё…'];
    items.forEach((s, j) => { const y = 60 + j * 95; if (y > h - 30) return; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(-150, y - 22, 44, 44); txt(s, -90, y, 40, INK, { align: 'left', w: 800 }); });
    ctx.restore();
  } else if (i === 3) { // pages flying away
    for (let j = 0; j < 8; j++) { const st = a + .2 + j * .25, u = seg(t, st, st + 1.4); if (u <= 0) continue;
      const x = 820 + Math.sin(j * 2) * 60 + u * (300 + 200 * hash(j)) * (j % 2 ? 1 : -1), y = 800 - u * 900;
      calPage(x, y, .55, ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ'][j], String(j + 1), RED, u * 4 * (j % 2 ? 1 : -1)); }
    calPage(820, 800, .8, 'ДЕКАБРЬ', '31', RED, .05 * Math.sin(t * 20));
  } else if (i === 4) { // checklist with ticks + trophy
    ctx.save(); ctx.translate(800, 820); sticker(0, 0, 380, 560, WHITE, { r: 26 });
    const done = ['работа', 'спорт', 'друзья', 'книги', 'здоровье'];
    done.forEach((s, j) => { const y = -200 + j * 100, k = pop(t, a + .5 + j * .3); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(-160, y - 24, 48, 48); txt(s, -90, y, 40, INK, { align: 'left', w: 800 }); if (k) check(-136, y, k * 1.1, MINT); });
    ctx.restore();
    confetti(t, a + 2.0, [MINT, BLU, PINK, YEL, WHITE], 70, 6);
  }
}
const MOODS = ['chill', 'smug', 'focus', 'panic', 'proud'];
function stageScene(i, t) {
  const a = T[i + 2];
  props(i, t, a);
  const kn = pop(t, a); sticker(540, 200, 560, 150, SC[i], { k: kn, rot: (i % 2 ? .03 : -.03) }); txt(`СТАДИЯ ${i + 1}`, 540, 204, 84, WHITE, { f: 'Russo', w: 400, k: kn, rot: (i % 2 ? .03 : -.03) });
  const kf = pop(t, a + .15, 1e9, .45);
  const fx = i === 2 || i === 3 || i === 4 ? 300 : 540, fy = i === 0 ? 1050 : 1000;
  if (kf) face(fx + (i === 3 ? Math.sin(t * 30) * 6 : 0), fy + Math.sin(t * 3) * 10, kf * (i === 0 || i === 1 ? 1.15 : 1), MOODS[i], t);
  const kq = pop(t, a + .35); if (kq) { const L = QUOTES[i].split('|'); sticker(540, 1340, 900, 190, WHITE, { k: kq, rot: (i % 2 ? -.02 : .02) }); L.forEach((s, j) => txt(s, 540, 1300 + j * 78, fit(s, 820, 64), j ? SC[i] : INK, { f: 'Russo', w: 400, k: kq, rot: (i % 2 ? -.02 : .02) })); }
  ladder(t, i);
}
function factScene(t) {
  const a = T[7];
  const k = pop(t, a); sticker(540, 330, 900, 230, YEL, { k, rot: -.03 }); txt('ЭФФЕКТ', 540, 285, 92, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('ЧИСТОГО ЛИСТА', 540, 385, 88, PINK, { f: 'Russo', w: 400, k, rot: -.03 });
  // blank sheet with sparkle
  const ks = pop(t, a + .4, 1e9, .5); if (ks) { ctx.save(); ctx.translate(540, 870); ctx.rotate(Math.sin(t * 2) * .04); sticker(0, 0, 420, 540, WHITE, { k: ks, r: 20 }); ctx.restore();
    for (let j = 0; j < 4; j++) { const ang = t * 2 + j * TAU / 4, r = 300; const x = 540 + Math.cos(ang) * r, y = 870 + Math.sin(ang) * r * .9; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3); ctx.fillStyle = YEL; ctx.beginPath(); for (let q = 0; q < 8; q++) { const aa = q / 8 * TAU, rr = q % 2 ? 12 : 34; ctx.lineTo(Math.cos(aa) * rr * ks, Math.sin(aa) * rr * ks); } ctx.fill(); ctx.restore(); } }
  const kw = pop(t, at(7, .1)); if (kw) { sticker(540, 1260, 640, 110, INK, { k: kw, rot: .02, sc: '#0004' }); txt('УОРТОН · 2014', 540, 1262, 56, YEL, { f: 'Russo', w: 400, k: kw, rot: .02 }); }
  const kn = pop(t, at(7, .55)); if (kn) { ['НЕДЕЛЯ', 'МЕСЯЦ', 'ГОД'].forEach((s, j) => { const kk = pop(t, at(7, .55) + j * .2); const x = 220 + j * 320; sticker(x, 1440, 280, 100, [MINT, BLU, PINK][j], { k: kk, rot: (j - 1) * .05 }); txt(s, x, 1442, 46, WHITE, { f: 'Russo', w: 400, k: kk, rot: (j - 1) * .05 }); }); }
}
function chartScene(t) {
  const a = T[8];
  const k = pop(t, a); sticker(540, 300, 860, 150, WHITE, { k, rot: .02 }); txt('ПОХОДЫ В СПОРТЗАЛ', 540, 304, fit('ПОХОДЫ В СПОРТЗАЛ', 780, 66, 'Russo', 400), INK, { f: 'Russo', w: 400, k, rot: .02 });
  const base = 1300, mx = 700;
  const v1 = 11.6 * eo(seg(t, a + .6, a + 2.0)), v2 = 33.4 * eo(seg(t, at(8, .5), at(8, .5) + 1.6));
  const bars = [[330, 'НОВЫЙ ГОД', v1, BLU, a + .3], [750, 'ПОНЕДЕЛЬНИК', v2, PINK, at(8, .45)]];
  for (const [x, lab, v, c, st] of bars) { const kk = pop(t, st); if (!kk) continue; const h = 60 + mx * v / 34;
    ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(x - 140 + 10, base - h + 12, 280, h, [30, 30, 0, 0]); ctx.fill();
    ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x - 140, base - h, 280, h, [30, 30, 0, 0]); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
    txt('+' + Math.round(v) + '%', x, base - h - 70, 96, WHITE, { f: 'Russo', w: 400, stroke: 14 });
    sticker(x, base + 80, 360, 100, WHITE, { k: kk, r: 30 }); txt(lab, x, base + 82, fit(lab, 320, 50, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kk }); }
  ctx.fillStyle = INK; ctx.fillRect(120, base, 840, 10);
  const kc = pop(t, at(8, .75)); if (kc) { sticker(330, 640, 420, 120, YEL, { k: kc, rot: -.06 }); txt('В 3 РАЗА СИЛЬНЕЕ', 330, 642, fit('В 3 РАЗА СИЛЬНЕЕ', 380, 44, 'Russo', 400), INK, { f: 'Russo', w: 400, k: kc, rot: -.06 }); burst(330, 640, 250, WHITE, t, at(8, .75)); }
}
function ctaScene(t) {
  const a = T[9];
  rays(540, 900, t, 'rgba(255,255,255,.12)');
  const kc = pop(t, a); if (kc) { calPage(300, 430, kc, 'ЯНВАРЬ', '1', BLU, -.12); calPage(780, 430, kc * 1.1, 'ПН', '7', PINK, .08); cross(400, 540, kc * 2.2, RED, 12); check(890, 540, kc * 2.2, MINT); }
  const k = pop(t, at(9, .4)); sticker(540, 860, 940, 220, YEL, { k, rot: -.03 }); txt('НА КАКОЙ ТЫ', 540, 815, 86, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('СТАДИИ?', 540, 905, 86, PINK, { f: 'Russo', w: 400, k, rot: -.03 });
  for (let i = 0; i < 5; i++) { const kk = pop(t, at(9, .45) + i * .12) * (1 + .06 * Math.sin(t * 6 + i * 2)); const x = 150 + i * 195; sticker(x, 1160, 170, 170, SC[i], { k: kk, r: 85 }); txt(String(i + 1), x, 1168, 100, WHITE, { f: 'Russo', w: 400, k: kk }); }
  const kp = pop(t, at(9, .7)); if (kp) { sticker(540, 1400, 640, 120, INK, { k: kp, rot: .03, sc: '#0003' }); txt('ПИШИ ЦИФРУ ↓', 540, 1403, 64, YEL, { f: 'Russo', w: 400, k: kp, rot: .03 }); }
  confetti(t, at(9, .45), [MINT, BLU, PINK, YEL, WHITE], 80, 9);
}
const CAPS = [
  [T[1], 'Декабрь. 5 стадий конца года.|На какой ты?'],
  [T[2], 'Первая: «Ещё целый месяц,|всё успею»'], [T[3], 'Вторая: «Ладно, начну|с первого января»'], [T[4], 'Третья: список целей|на целый лист'],
  [T[5], 'Четвёртая: «Год пролетел,|а я ничего не сделал»'], [T[6], 'Пятая: честно подводишь итоги —|и сделал больше, чем думал'],
  [T[7], 'Учёные Уортона назвали это|«эффектом чистого листа»'], [at(7, .5), 'В начале нового периода|мы чаще берёмся за цели'],
  [T[8], 'В начале года в спортзал|ходили чаще на 12%'], [at(8, .5), 'А в начале обычной недели —|на 33%'],
  [T[9], 'Не жди января.|Ближайший понедельник — лучше'], [at(9, .55), 'На какой ты стадии?|Пиши цифру ↓'],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [sx, sy] = shakeOf(t, [T[5] + .15, at(8, .75)]); ctx.translate(sx, sy);
  const sc = [2, 3, 4, 5, 6, 7, 8, 9].filter(i => t >= T[i] - .2).length;
  const pal = [['#16122B', '#3D5AFE'], ['#0FA3B1', '#12D6A6'], ['#2B7CFF', '#3D5AFE'], ['#FF8A3D', '#FF4D8D'], ['#7B2FF7', '#F0443A'], ['#7B2FF7', '#12D6A6'], ['#2B7CFF', '#7B2FF7'], ['#FF4D8D', '#7B2FF7'], ['#12D6A6', '#2B7CFF']][sc];
  bgDots(pal[0], pal[1], t);
  if (sc === 0) hookScene(t); else if (sc <= 5) stageScene(sc - 1, t); else [factScene, chartScene, ctaScene][sc - 6](t);
  captions(t, CAPS);
  for (let i = 2; i <= 9; i++) wipe(t, T[i] - .45, [INK, WHITE, SC[(i - 2) % 5]]);
  const f = Math.max(1 - seg(t, 0, .2), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (let i = 1; i <= 9; i++) ev(0, 'voice', { id: String(i), at: T[i] });
ev(T[1], 'pop'); ev(T[1] + .2, 'scan'); ev(T[1] + .9, 'stamp'); ev(T[1] + 2.2, 'pop'); for (let i = 0; i < 5; i++) ev(T[1] + 2.5 + i * .1, 'tick');
for (let i = 2; i <= 6; i++) { ev(T[i] - .45, 'wipe'); ev(T[i], 'pop'); ev(T[i] + .35, 'pop'); }
ev(T[3] + .5, 'whoosh'); ev(T[4] + .3, 'slide'); ev(T[5] + .2, 'alarm'); for (let j = 0; j < 5; j++) ev(T[6] + .5 + j * .3, 'tick'); ev(T[6] + 2.0, 'correct');
for (let i = 7; i <= 9; i++) ev(T[i] - .45, 'wipe');
ev(T[7], 'pop'); ev(T[7] + .4, 'pop'); ev(at(7, .1), 'pop'); for (let j = 0; j < 3; j++) ev(at(7, .55) + j * .2, 'pop');
ev(T[8], 'pop'); ev(T[8] + .6, 'slide'); ev(at(8, .5), 'slide'); ev(at(8, .75), 'stamp');
ev(T[9], 'pop'); ev(at(9, .4), 'pop'); ev(at(9, .7), 'correct');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
