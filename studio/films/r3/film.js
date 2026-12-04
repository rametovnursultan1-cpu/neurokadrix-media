// Reel: «Эффект приманки» · bright store UI
import { W, H, TAU, clamp, lerp, seg, eo, eio, back, elastic, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, wipe, shakeOf, captions, bgDots, rays, check, cross, person, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 21: 4.94, 22: 7.11, 23: 7.0, 24: 3.93, 25: 7.27, 26: 10.52, 27: 3.9 };
const T = {}; T[21] = .25; T.pick = T[21] + LD[21]; T[22] = T.pick + 2.7; T[23] = T[22] + LD[22] + .3; T[24] = T[23] + LD[23] + .3; T[25] = T[24] + LD[24] + .3; T[26] = T[25] + LD[25] + .3; T[27] = T[26] + LD[26] + .3;
const DUR = T[27] + LD[27] + 1.1;
const at = (i, f) => T[i] + LD[i] * f;
const MINT = '#12D6A6', BLU = '#3D5AFE', PINK = '#FF4D8D', YEL = '#FFD23F', WHITE = '#fff', RED = '#F0443A', GRY = '#B8BED3';
const CARD = [{ n: 1, name: 'ОНЛАЙН', price: '$59', col: BLU }, { n: 2, name: 'ПЕЧАТЬ', price: '$125', col: GRY }, { n: 3, name: 'ПЕЧАТЬ + ОНЛАЙН', price: '$125', col: PINK }];

function card(c, x, y, w, h, k, o = {}) {
  if (!k) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.globalAlpha = o.alpha ?? 1;
  sticker(0, 0, w, h, WHITE, { r: 36 });
  // colour strip + badge
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 36); ctx.clip(); ctx.fillStyle = c.col; ctx.fillRect(-w / 2, -h / 2, 26, h); ctx.restore();
  sticker(-w / 2 + 90, 0, 96, 96, c.col, { r: 48, lw: 6, shadow: false }); txt(String(c.n), -w / 2 + 90, 4, 58, WHITE, { f: 'Russo', w: 400 });
  txt(c.name, -w / 2 + 160, o.bar !== undefined ? -h * .17 : 0, fit(c.name, w - 420, 50), INK, { align: 'left' });
  txt(c.price, w / 2 - 40, o.bar !== undefined ? -h * .17 : 0, 74, c.col === GRY ? '#7A819C' : c.col, { f: 'Russo', w: 400, align: 'right' });
  if (o.bar !== undefined) {
    const bw = w - 210, bx = -w / 2 + 160, by = h * .2;
    ctx.fillStyle = '#E8EAF3'; ctx.beginPath(); ctx.roundRect(bx, by - 22, bw - 150, 44, 22); ctx.fill();
    ctx.fillStyle = c.col === GRY ? '#7A819C' : c.col; ctx.beginPath(); ctx.roundRect(bx, by - 22, Math.max(44, (bw - 150) * o.bar / 100), 44, 22); ctx.fill();
    txt(Math.round(o.bar) + '%', w / 2 - 40, by + 2, 64, INK, { f: 'Russo', w: 400, align: 'right' });
  }
  if (o.sel) { ctx.strokeStyle = YEL; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 46); ctx.stroke(); }
  ctx.restore();
}
const Y3 = [680, 980, 1280];
function sceneA(t) { // pick
  const a = T[21];
  const k = pop(t, a); sticker(540, 380, 900, 200, YEL, { k, rot: -.03 }); txt('ВЫБЕРИ ПОДПИСКУ', 540, 350, 76, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('быстро, не думая', 540, 425, 44, INK, { k, rot: -.03, w: 700 });
  CARD.forEach((c, i) => card(c, 540, Y3[i], 900, 230, pop(t, a + .5 + i * .25), { rot: (i - 1) * .01 }));
  if (t > T.pick) { // countdown ring
    const u = seg(t, T.pick, T[22] - .1), n = 3 - Math.min(2, Math.floor(u * 3));
    ctx.save(); ctx.translate(540, 1470); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(8, 10, 100, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, 100, 0, TAU); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
    ctx.strokeStyle = PINK; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 78, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke();
    txt(String(n), 0, 6, 110, INK, { f: 'Russo', w: 400, k: back(seg((u * 3) % 1, 0, .3)) }); ctx.restore();
  }
}
function magazine(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-.06);
  sticker(0, 0, 360, 480, WHITE, { r: 16 }); ctx.fillStyle = RED; ctx.fillRect(-180 + 4, -240 + 4, 352, 110); txt('ЖУРНАЛ', 0, -184, 52, WHITE, { f: 'Russo', w: 400 });
  ctx.fillStyle = '#DCE1F0'; for (let i = 0; i < 6; i++) ctx.fillRect(-140, -90 + i * 44, i % 3 === 2 ? 180 : 280, 18);
  ctx.fillStyle = BLU; ctx.beginPath(); ctx.arc(80, 150, 60, 0, TAU); ctx.fill(); ctx.restore(); }
function sceneB(t) { // the Economist + Ariely
  const a = T[22];
  CARD.forEach((c, i) => { const x = 220 + i * 320, r = (i - 1) * .04; sticker(x, 340, 290, 130, WHITE, { rot: r }); sticker(x - 85, 340, 76, 76, c.col, { r: 38, lw: 5, shadow: false, rot: r }); txt(String(c.n), x - 85, 344, 46, WHITE, { f: 'Russo', w: 400, rot: r }); txt(c.price, x + 40, 344, 58, c.col === GRY ? '#7A819C' : c.col, { f: 'Russo', w: 400, rot: r }); });
  const km = pop(t, a + .2); if (km) { magazine(330, 900, km * 1.05); sticker(330, 1240, 460, 100, YEL, { k: km, rot: .03 }); txt('«ЭКОНОМИСТ»', 330, 1242, 50, INK, { k: km, rot: .03 }); }
  const kp = pop(t, at(22, .55));
  if (kp) {
    sticker(790, 900, 440, 520, WHITE, { k: kp, rot: .03 });
    ctx.save(); ctx.translate(790, 900); ctx.scale(kp, kp); ctx.rotate(.03);
    txt('ДЭН АРИЕЛИ', 0, -200, 44, INK); txt('эксперимент', 0, -150, 34, '#6B7290', { w: 700 });
    for (let i = 0; i < 9; i++) { const r = Math.floor(i / 3), c = i % 3; person(-120 + c * 120, -20 + r * 110 + Math.sin(t * 5 + i) * 4, 1.2, [BLU, PINK, MINT][i % 3]); }
    ctx.restore();
  }
}
function sceneC(t) { // results 84/16/0
  const a = T[23];
  const p3 = 84 * eo(seg(t, a + .2, at(23, .35))), p1 = 16 * eo(seg(t, at(23, .4), at(23, .6))), p2 = 0;
  card(CARD[2], 540, Y3[0], 900, 250, pop(t, a), { bar: p3, sel: t > at(23, .35) });
  card(CARD[0], 540, Y3[1], 900, 250, pop(t, a + .1), { bar: p1 });
  card(CARD[1], 540, Y3[2], 900, 250, pop(t, a + .2), { bar: p2, alpha: t > at(23, .7) ? .55 : 1 });
  confetti(t, at(23, .35), [MINT, BLU, PINK, YEL, WHITE], 60, 5);
  if (t > at(23, .7)) { // tumbleweed
    const u = seg(t, at(23, .7), T[24]); const x = lerp(1180, -150, u);
    ctx.save(); ctx.translate(x, Y3[2] + 200 - Math.abs(Math.sin(u * 14)) * 60); ctx.rotate(-u * 20); ctx.strokeStyle = '#A07848'; ctx.lineWidth = 6;
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(0, 0, 40 + i * 2, i, i + 4); ctx.stroke(); } ctx.restore();
    const kz = pop(t, at(23, .72)); if (kz) { sticker(540, 1530, 520, 110, INK, { k: kz, rot: -.03, sc: '#0003' }); txt('НИКТО. НОЛЬ.', 540, 1532, 56, YEL, { f: 'Russo', w: 400, k: kz, rot: -.03 }); }
  }
  const kh = pop(t, a); sticker(540, 380, 760, 130, WHITE, { k: kh, rot: .02 }); txt('РЕЗУЛЬТАТ #1', 540, 384, 66, INK, { f: 'Russo', w: 400, k: kh, rot: .02 });
}
function hand(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#FFD3B0'; ctx.strokeStyle = INK; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.roundRect(-40, -110, 44, 130, 22); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-70, -10, 150, 120, 40); ctx.fill(); ctx.stroke(); ctx.restore(); }
function sceneD(t) { // remove option 2
  const a = T[24], g = a + .6, fl = seg(t, a + 1.3, a + 2.2);
  card(CARD[2], 540, Y3[0], 900, 230, 1);
  card(CARD[0], 540, Y3[1], 900, 230, 1);
  const x2 = lerp(540, -800, eio(fl)), r2 = -.6 * eio(fl);
  card(CARD[1], x2, Y3[2], 900, 230, 1, { rot: r2 });
  if (t > a + .2) { const hx = lerp(1200, 800, eo(seg(t, a + .2, g))) + (x2 - 540), hy = Y3[2] + 60; hand(hx, hy, 1.3); }
  // trash can
  const kt = pop(t, a + .3); if (kt) { ctx.save(); ctx.translate(150, 1450); ctx.scale(kt, kt); ctx.fillStyle = GRY; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-70, -60); ctx.lineTo(70, -60); ctx.lineTo(55, 90); ctx.lineTo(-55, 90); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-85, -90, 170, 26); ctx.strokeRect(-85, -90, 170, 26); ctx.restore(); }
  const kh = pop(t, a); sticker(540, 380, 840, 130, WHITE, { k: kh, rot: -.02 }); txt('УБИРАЕМ ВАРИАНТ 2', 540, 384, 62, INK, { f: 'Russo', w: 400, k: kh, rot: -.02 });
}
function sceneE(t) { // flip 68/32
  const a = T[25];
  const p1 = 68 * eo(seg(t, a + .8, at(25, .5))), p3 = 32 * eo(seg(t, at(25, .55), at(25, .75)));
  // order swaps: card1 rises to top
  const sw = eio(seg(t, a + .3, a + .9));
  card(CARD[0], 540, lerp(Y3[1], Y3[0], sw), 900, 250, 1, { bar: p1, sel: t > at(25, .5) });
  card(CARD[2], 540, lerp(Y3[0], Y3[1], sw), 900, 250, 1, { bar: p3 });
  const kh = pop(t, a); sticker(540, 380, 760, 130, WHITE, { k: kh, rot: .02 }); txt('РЕЗУЛЬТАТ #2', 540, 384, 66, INK, { f: 'Russo', w: 400, k: kh, rot: .02 });
  const kf = pop(t, at(25, .3)); if (kf) { sticker(540, 1330, 800, 150, PINK, { k: kf, rot: -.04 }); txt('ВСЁ ПЕРЕВЕРНУЛОСЬ', 540, 1333, 64, WHITE, { f: 'Russo', w: 400, k: kf, rot: -.04 }); burst(540, 1330, 360, WHITE, t, at(25, .3)); }
}
function hook(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -500); ctx.lineTo(0, -40); ctx.arc(-40, -40, 40, 0, Math.PI * .9); ctx.stroke(); ctx.restore(); }
function sceneF(t) { // decoy reveal + examples
  const a = T[26];
  const drop = eo(seg(t, a, a + .7)), sway = Math.sin(t * 3) * .05;
  const cy = lerp(-200, 700, drop);
  hook(540, cy - 140, 1, t);
  card(CARD[1], 540, cy, 760, 210, 1, { rot: sway });
  const kb = pop(t, a + .6); if (kb) { sticker(540, 980, 620, 150, YEL, { k: kb, rot: -.05 }); txt('ПРИМАНКА', 540, 983, 92, INK, { f: 'Russo', w: 400, k: kb, rot: -.05 }); burst(540, 980, 330, YEL, t, a + .6); }
  const kj = pop(t, at(26, .3)); if (kj) { sticker(540, 380, 940, 200, WHITE, { k: kj, rot: .02 }); txt('ЧТОБЫ ДОРОГОЙ', 540, 345, 64, INK, { f: 'Russo', w: 400, k: kj, rot: .02 }); txt('КАЗАЛСЯ ВЫГОДНЫМ', 540, 425, 64, PINK, { f: 'Russo', w: 400, k: kj, rot: .02 }); }
  // examples
  const ex = [['☕', 'КОФЕ S·M·L', .66], ['🍿', 'ПОПКОРН', .76], ['📱', 'ТАРИФЫ', .86]];
  ex.forEach(([ic, lab, f], i) => { const k = pop(t, at(26, f)); if (!k) return; const x = 200 + i * 340, y = 1310;
    sticker(x, y, 300, 260, [MINT, BLU, PINK][i], { k, rot: (i - 1) * .05, r: 40 }); txt(ic, x, y - 40, 110, WHITE, { f: 'sans-serif', w: 400, k, rot: (i - 1) * .05 }); txt(lab, x, y + 80, 38, WHITE, { k, rot: (i - 1) * .05 }); });
}
function sceneG(t) { // CTA
  const a = T[27];
  rays(540, 900, t, 'rgba(255,255,255,.12)');
  const k = back(seg(t, a, a + .35)); sticker(540, 440, 920, 220, YEL, { k, rot: -.03 }); txt('А ТЫ ЧТО', 540, 395, 82, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('ВЫБРАЛ?', 540, 485, 82, PINK, { f: 'Russo', w: 400, k, rot: -.03 });
  [BLU, GRY, PINK].forEach((c, i) => { const kk = pop(t, a + .3 + i * .15) * (1 + .06 * Math.sin(t * 6 + i * 2)); const x = 230 + i * 310; sticker(x, 900, 250, 250, c, { k: kk, r: 125 }); txt(String(i + 1), x, 910, 150, WHITE, { f: 'Russo', w: 400, k: kk }); });
  const kc = pop(t, a + 1.0); if (kc) { sticker(540, 1260, 700, 130, INK, { k: kc, rot: .03, sc: '#0003' }); txt('ПИШИ В КОММЕНТЫ ↓', 540, 1263, 62, YEL, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
  confetti(t, a + .3, [MINT, BLU, PINK, YEL, WHITE], 80, 7);
}
const CAPS = [
  [T[21], 'Выбери подписку.|Быстро, не думая.'], [T[21] + 2.6, 'Один, два или три?', T[22] - .1],
  [T[22], 'Это реальные цены|журнала «Экономист».'], [at(22, .55), 'Экономист Дэн Ариели|показал их студентам.'],
  [T[23], '84% выбрали третий вариант.'], [at(23, .4), '16% — первый.'], [at(23, .7), 'Второй не выбрал никто.'],
  [T[24], 'А потом он убрал второй вариант.|Тот самый, бесполезный.'],
  [T[25], 'И всё перевернулось:'], [at(25, .3), '68% взяли дешёвый онлайн.|Дорогой — только 32%.'],
  [T[26], 'Второй вариант был приманкой.|Его не должны покупать.'], [at(26, .3), 'Он нужен, чтобы дорогой|казался выгодным.'], [at(26, .64), 'Так тебе продают кофе,|попкорн и тарифы связи.'],
  [T[27], 'А ты что выбрал в начале?', DUR],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const hits = [at(23, .35), at(25, .3), T[26] + .6];
  const [sx, sy] = shakeOf(t, hits); ctx.translate(sx, sy);
  const sc = [T[22], T[23], T[24], T[25], T[26], T[27]].filter(x => t >= x - .2).length;
  const pal = [['#12D6A6', '#2B7CFF'], ['#2B7CFF', '#7B2FF7'], ['#12D6A6', '#0FA3B1'], ['#7B2FF7', '#FF4D8D'], ['#FF4D8D', '#FF8A3D'], ['#2B7CFF', '#12D6A6'], ['#FF4D8D', '#7B2FF7']][sc];
  bgDots(pal[0], pal[1], t);
  [sceneA, sceneB, sceneC, sceneD, sceneE, sceneF, sceneG][sc](t);
  captions(t, CAPS);
  for (const w of [T[22], T[23], T[24], T[25], T[26], T[27]]) wipe(t, w - .45, [INK, WHITE, YEL]);
  const f = Math.max(1 - seg(t, 0, .2), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
for (const id of [21, 22, 23, 24, 25, 26, 27]) ev(0, 'voice', { id: String(id), at: T[id] });
ev(T[21], 'pop'); for (let i = 0; i < 3; i++) ev(T[21] + .5 + i * .25, 'pop');
for (let i = 0; i < 3; i++) ev(T.pick + i * .9, 'clock'); ev(T[22] - .15, 'beep');
ev(T[22] + .2, 'pop'); ev(at(22, .55), 'pop');
ev(T[23], 'pop'); ev(at(23, .35), 'ding'); ev(at(23, .6), 'pop'); ev(at(23, .7), 'slide');
ev(T[24] + .2, 'slide'); ev(T[24] + 1.3, 'whoosh');
ev(T[25] + .3, 'whoosh'); ev(at(25, .3), 'stamp'); ev(at(25, .5), 'ding');
ev(T[26], 'fall'); ev(T[26] + .6, 'stamp'); ev(at(26, .3), 'pop'); for (const f of [.66, .76, .86]) ev(at(26, f), 'pop');
ev(T[27], 'pop'); ev(T[27] + 1.0, 'correct');
for (const w of [T[22], T[23], T[24], T[25], T[26], T[27]]) ev(w - .45, 'wipe');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
