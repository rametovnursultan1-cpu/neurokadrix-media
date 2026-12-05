// Reel: «Найди всех снеговиков» · winter hidden-object test (trend: hidden-message + festive)
import { W, H, TAU, clamp, lerp, seg, eo, eio, back, hash, init, ctx, INK, txt, fit, sticker, pop, burst, confetti, shakeOf, captions, rays, person, boot } from '../pop-common/pop.js';
init(document.getElementById('c').getContext('2d'));
const LD = { 1: 6.62, 2: 2.63, 3: 6.92, 4: 9.94 };
const SD = 2.1, NS = 6;
const T = {}; T[1] = .25; T.m = T[1] + LD[1] + .3; T[3] = T.m + SD * NS + .15; T.cd = T[3] + LD[3] + .1; T[4] = T.cd + 3.0;
const RV = .95, R0 = T[4] + .35; // reveal: one snowman per RV
const DUR = T[4] + LD[4] + 2.2;
const YEL = '#FFD23F', PINK = '#FF4D8D', MINT = '#12D6A6', BLU = '#3D5AFE', RED = '#F0443A', WHITE = '#fff', ORG = '#FF8A3D', GRN = '#1E9E6A', DGRN = '#13734C';

// ---------- primitives ----------
function snowman(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0); ctx.globalAlpha = o.alpha ?? 1;
  const soft = o.soft;
  const ball = (cy, r) => { ctx.beginPath(); ctx.arc(0, cy, r, 0, TAU); ctx.fillStyle = soft ? 'rgba(255,255,255,.9)' : WHITE; ctx.fill(); if (!soft) { ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = 'rgba(120,160,220,.25)'; ctx.beginPath(); ctx.arc(r * .25, cy + r * .2, r * .8, 0, TAU); ctx.fill(); } };
  if (soft) { // cloud-snowman: puffy edges
    for (const [cy, r] of [[0, 60], [-92, 44], [-160, 32]]) for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ctx.beginPath(); ctx.arc(Math.cos(a) * r * .75, cy + Math.sin(a) * r * .75, r * .45, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill(); }
  }
  ball(0, 60); ball(-92, 44); ball(-160, 32);
  ctx.fillStyle = soft ? 'rgba(90,110,160,.55)' : INK;
  for (const ex of [-11, 11]) { ctx.beginPath(); ctx.arc(ex, -168, 5, 0, TAU); ctx.fill(); }
  for (const by of [-100, -80]) { ctx.beginPath(); ctx.arc(0, by, 5, 0, TAU); ctx.fill(); }
  if (!soft) {
    ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(0, -160); ctx.lineTo(34, -152); ctx.lineTo(0, -150); ctx.closePath(); ctx.fill();
    ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-38, -134, 76, 16, 8); ctx.fill(); ctx.fillRect(14, -126, 14, 40);
    ctx.fillStyle = INK; ctx.fillRect(-30, -196, 60, 10); ctx.fillRect(-20, -236, 40, 42);
    ctx.strokeStyle = '#6B4A2B'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-40, -96); ctx.lineTo(-92, -126); ctx.moveTo(40, -96); ctx.lineTo(92, -128); ctx.stroke();
  }
  ctx.restore();
}
function fir(x, y, s, snow = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#5A3A22'; ctx.fillRect(-14, -10, 28, 40);
  for (let i = 0; i < 3; i++) { const w = 130 - i * 30, yy = -i * 70; ctx.fillStyle = i % 2 ? GRN : DGRN; ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.lineTo(0, yy - 130); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
    if (snow) { ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(-w * .5, yy - 65); ctx.lineTo(0, yy - 130); ctx.lineTo(w * .5, yy - 65); ctx.quadraticCurveTo(0, yy - 85, -w * .5, yy - 65); ctx.fill(); } }
  ctx.restore();
}
function house(x, y, w, h, col, roof) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); ctx.fill(); ctx.stroke();
  ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(-w / 2 - 30, -h); ctx.lineTo(w / 2 + 30, -h); ctx.lineTo(0, -h - w * .45); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(-w / 2 - 30, -h); ctx.lineTo(0, -h - w * .45); ctx.lineTo(w / 2 + 30, -h); ctx.lineTo(w / 2, -h + 16); ctx.lineTo(-w / 2, -h + 16); ctx.closePath(); ctx.globalAlpha = .9; ctx.fill(); ctx.globalAlpha = 1;
  ctx.restore();
}
function win(x, y, w, h) { ctx.fillStyle = '#FFE38A'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.rect(x - w / 2, y - h / 2, w, h); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y - h / 2); ctx.lineTo(x, y + h / 2); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineWidth = 4; ctx.stroke(); }
function sky(c1, c2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120); }
function stars(seed) { ctx.fillStyle = '#fff'; for (let i = 0; i < 40; i++) { ctx.globalAlpha = .4 + .6 * hash(i + seed); ctx.beginPath(); ctx.arc(hash(i * 7 + seed) * W, hash(i * 13 + seed) * 900, 2 + 3 * hash(i * 3 + seed), 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
function ground(y, col = '#F3F7FF') { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-60, y); for (let x = -60; x <= W + 60; x += 60) ctx.lineTo(x, y + Math.sin(x * .01) * 18); ctx.lineTo(W + 60, H + 60); ctx.lineTo(-60, H + 60); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); }
function snowfall(t, n = 90, a = .85) { ctx.fillStyle = '#fff'; for (let i = 0; i < n; i++) { const sp = 80 + 140 * hash(i * 5), x = (hash(i) * W + Math.sin(t * 1.3 + i) * 30) % W, y = ((hash(i * 9) * H + t * sp) % (H + 40)) - 20; ctx.globalAlpha = a * (.5 + .5 * hash(i * 2)); ctx.beginPath(); ctx.arc(x, y, 3 + 6 * hash(i * 11), 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
function pile(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = WHITE; ctx.strokeStyle = INK; ctx.lineWidth = 6; for (const [dx, r] of [[-50, 40], [0, 55], [55, 38]]) { ctx.beginPath(); ctx.arc(dx, 0, r, Math.PI, 0); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function lamp(x, y) { ctx.fillStyle = INK; ctx.fillRect(x - 7, y - 380, 14, 380); ctx.beginPath(); ctx.arc(x, y - 390, 30, 0, TAU); ctx.fillStyle = '#FFE38A'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = 'rgba(255,227,138,.15)'; ctx.beginPath(); ctx.moveTo(x, y - 390); ctx.lineTo(x - 160, y); ctx.lineTo(x + 160, y); ctx.fill(); }
function gift(x, y, w, h, c) { ctx.fillStyle = c; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.rect(x - w / 2, y - h, w, h); ctx.fill(); ctx.stroke(); ctx.fillStyle = YEL; ctx.fillRect(x - 10, y - h, 20, h); ctx.strokeRect(x - 10, y - h, 20, h); }
function moon(x, y, r) { ctx.fillStyle = '#FFF4C2'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,244,194,.12)'; ctx.beginPath(); ctx.arc(x, y, r * 1.8, 0, TAU); ctx.fill(); }
function cloud(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(255,255,255,.75)'; for (const [dx, dy, r] of [[-80, 0, 50], [-20, -30, 65], [50, -10, 55], [100, 10, 40], [0, 20, 50]]) { ctx.beginPath(); ctx.arc(dx, dy, r, 0, TAU); ctx.fill(); } ctx.restore(); }

// ---------- the 9 hidden snowmen ----------
// [scene, x, y, s, opts]
const SN = [
  [0, 905, 1440, .55, {}], [0, 540, 1075, .26, { inWin: true }],
  [1, 300, 1330, .62, {}],
  [2, 640, 930, .3, { orn: true }],
  [3, 815, 850, .27, {}],
  [4, 370, 760, 1.05, { soft: true }],
  [5, 470, 1330, .9, {}], [5, 930, 870, .2, {}],
];
function drawSN(sc) { for (const [s, x, y, k, o] of SN) if (s === sc && !o.inWin && !o.orn) snowman(x, y, k, o); }

const SCENES = [
  function city(t) {
    sky('#0B1D51', '#3D5AFE'); stars(1); moon(860, 260, 70);
    lamp(130, 1430);
    house(330, 1400, 300, 380, '#FF8A3D', '#B23A2E'); win(260, 1170, 90, 90); win(400, 1170, 90, 90);
    house(720, 1380, 340, 560, '#7B2FF7', '#3A1C7A');
    // big window with a painted snowman (#2)
    ctx.save(); win(540 + 180, 1040, 150, 150); ctx.restore();
    ground(1400); drawSN(0); pile(160, 1520, .9); pile(640, 1560, .7);
  },
  function forest(t) {
    sky('#12304F', '#2B7CFF'); stars(4);
    for (let i = 0; i < 6; i++) fir(90 + i * 190, 1100 - (i % 2) * 40, .9 + .2 * hash(i));
    ground(1350); drawSN(1);
    fir(410, 1480, 1.25); fir(760, 1470, 1.0); fir(980, 1520, 1.2); pile(620, 1560, .8);
  },
  function room(t) {
    sky('#B23A2E', '#FF8A3D');
    ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 45, 1450);
    // window with night
    ctx.fillStyle = '#0B1D51'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.rect(110, 360, 300, 380); ctx.fill(); ctx.stroke(); moon(300, 450, 40);
    ctx.fillStyle = '#7A4A2A'; ctx.fillRect(-20, 1450, W + 40, 500); ctx.strokeRect(-20, 1450, W + 40, 500);
    // New-Year tree
    ctx.save(); ctx.translate(620, 1460);
    for (let i = 0; i < 4; i++) { const w = 300 - i * 60, yy = -i * 190 - 40; ctx.fillStyle = i % 2 ? GRN : DGRN; ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.lineTo(0, yy - 300); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke(); }
    ctx.fillStyle = YEL; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 26 : 60; ctx.lineTo(Math.cos(a) * r, -910 + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke();
    const orn = [[-150, -120, RED], [120, -150, BLU], [-60, -330, YEL], [140, -360, PINK], [-110, -520, BLU], [70, -560, RED], [-30, -700, PINK], [-200, -260, MINT], [200, -90, YEL]];
    for (const [ox, oy, c] of orn) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(ox, oy, 26, 0, TAU); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); }
    ctx.restore();
    // ornament snowman (#4)
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(640, 830); ctx.lineTo(640, 860); ctx.stroke();
    snowman(640, 930, .3);
    gift(380, 1500, 180, 150, PINK); gift(560, 1510, 140, 110, BLU); gift(860, 1500, 200, 170, MINT); gift(980, 1520, 110, 90, YEL);
  },
  function rink(t) {
    sky('#0FA3B1', '#9FE7F5');
    ctx.fillStyle = '#5B7DB1'; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-60, 1000); ctx.lineTo(260, 560); ctx.lineTo(520, 900); ctx.lineTo(760, 620); ctx.lineTo(1140, 1000); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = WHITE; for (const [px, py] of [[260, 560], [760, 620]]) { ctx.beginPath(); ctx.moveTo(px - 90, py + 125); ctx.lineTo(px, py); ctx.lineTo(px + 90, py + 120); ctx.lineTo(px + 40, py + 100); ctx.lineTo(px, py + 130); ctx.lineTo(px - 40, py + 100); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#E8F1FF'; ctx.beginPath(); ctx.moveTo(-60, 1000); ctx.lineTo(1140, 1000); ctx.lineTo(1140, H + 60); ctx.lineTo(-60, H + 60); ctx.fill();
    drawSN(3);
    ctx.fillStyle = '#BFE6FF'; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(540, 1290, 470, 210, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(540 + i * 40 - 80, 1290, 120 + i * 50, .3, 1.2); ctx.stroke(); }
    [[360, 1260, PINK], [560, 1330, BLU], [720, 1240, YEL], [450, 1390, MINT]].forEach(([x, y, c], i) => person(x + Math.sin(t * 2 + i) * 40, y, 2.2, c));
    pile(140, 1080, .8); pile(960, 1100, .6);
  },
  function skyScene(t) {
    sky('#0B1D51', '#7B2FF7'); stars(9); moon(820, 330, 90);
    cloud(820, 560, 1.3); cloud(220, 1150, 1.1); cloud(760, 1000, .9);
    drawSN(4);
    ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(-60, 1500); [[0, 1360], [160, 1360], [160, 1280], [300, 1280], [300, 1400], [460, 1400], [460, 1240], [620, 1240], [620, 1330], [800, 1330], [800, 1200], [960, 1200], [960, 1380], [1140, 1380]].forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(1140, H + 60); ctx.lineTo(-60, H + 60); ctx.fill();
    for (let i = 0; i < 14; i++) { ctx.fillStyle = hash(i) > .4 ? '#FFE38A' : '#2A2450'; ctx.fillRect(30 + i * 75, 1420 + (i % 3) * 50, 30, 30); }
  },
  function park(t) {
    sky('#2B7CFF', '#12D6A6');
    fir(120, 1150, 1.1); fir(980, 1180, 1.2);
    // sign post with tiny painted snowman (#8)
    ctx.fillStyle = '#5A3A22'; ctx.fillRect(840, 930, 16, 400);
    sticker(846, 880, 260, 120, WHITE, { r: 16, shadow: false }); txt('ПАРК', 800, 882, 46, INK, { f: 'Russo', w: 400 });
    ground(1300);
    // bench
    ctx.fillStyle = '#8A5A33'; ctx.strokeStyle = INK; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.rect(250, 1210, 560, 34); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(250, 1290, 560, 34); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.fillRect(280, 1320, 18, 110); ctx.fillRect(762, 1320, 18, 110);
    drawSN(5);
    pile(180, 1500, 1.0); pile(900, 1520, .8); lamp(990, 1470);
  },
];
// window snowman painted after the scene draws its window
function extras(sc) { if (sc === 0) { ctx.save(); ctx.beginPath(); ctx.rect(645, 965, 150, 150); ctx.clip(); snowman(720, 1100, .26); ctx.restore(); } }
SN[1][1] = 720; SN[1][2] = 1100;

function drawScene(sc, t, zoom = 1) {
  ctx.save(); ctx.translate(540, 960); ctx.scale(zoom, zoom); ctx.translate(-540, -960);
  SCENES[sc](t); extras(sc); snowfall(t, 70, .7);
  ctx.restore();
}

// caption with the hidden 9th snowman
function montageCaption(t, k = 1) {
  ctx.save(); ctx.globalAlpha = k; ctx.font = '800 46px Montserrat'; ctx.textAlign = 'center';
  const lines = ['Смотри внимательно.', 'Они прячутся.'];
  const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 72 + 70, h = 36 + 2 * 60, y0 = 1660 - h / 2;
  ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(540 - w / 2, y0, w, h, 28); ctx.fill();
  ctx.fillStyle = '#fff'; lines.forEach((l, i) => ctx.fillText(l, 540 - 30, y0 + 60 + i * 60));
  ctx.restore();
  snowman(540 + w / 2 - 50, 1660 + 45, .28, { alpha: k });
  return [540 + w / 2 - 50, 1660 + 45];
}

function hud(t, sc) {
  sticker(540, 150, 420, 92, WHITE, { r: 46, rot: -.02 });
  txt(`СЦЕНА ${sc + 1} / ${NS}`, 540, 152, 46, INK, { f: 'Russo', w: 400, rot: -.02 });
  const u = seg(t, T.m + sc * SD, T.m + (sc + 1) * SD); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(140, 225, 800, 14); ctx.fillStyle = YEL; ctx.fillRect(140, 225, 800 * ((sc + u) / NS), 14);
}

function sceneHook(t) {
  const a = T[1];
  sky('#0B1D51', '#3D5AFE'); stars(2); rays(540, 980, t, 'rgba(255,255,255,.06)'); snowfall(t, 110);
  ground(1420);
  const k = pop(t, a); sticker(540, 330, 900, 230, YEL, { k, rot: -.03 }); txt('НАЙДИ ВСЕХ', 540, 285, 92, INK, { f: 'Russo', w: 400, k, rot: -.03 }); txt('СНЕГОВИКОВ', 540, 385, 92, PINK, { f: 'Russo', w: 400, k, rot: -.03 });
  const ks = pop(t, a + .4, 1e9, .5); if (ks) snowman(540, 1250 + Math.abs(Math.sin(t * 4)) * -30, 2.4 * ks, { rot: Math.sin(t * 3) * .05 });
  const kb = pop(t, a + 2.5); if (kb) { sticker(870, 1330, 340, 120, PINK, { k: kb, rot: .08 }); txt('ОБРАЗЕЦ', 870, 1320, 54, WHITE, { f: 'Russo', w: 400, k: kb, rot: .08 }); txt('не считаем', 870, 1365, 32, WHITE, { k: kb, rot: .08, w: 700 }); }
  const kl = pop(t, a + 4.2); if (kl) { sticker(210, 1330, 340, 100, INK, { k: kl, rot: -.06, sc: '#0004' }); txt('УРОВЕНЬ: СЛОЖНО', 210, 1332, fit('УРОВЕНЬ: СЛОЖНО', 300, 40), YEL, { k: kl, rot: -.06 }); }
  burst(540, 1050, 380, YEL, t, a + .4);
}
function sceneMontage(t) {
  const sc = Math.min(NS - 1, Math.floor((t - T.m) / SD)), lt = t - T.m - sc * SD;
  drawScene(sc, t, 1 + .035 * lt / SD);
  hud(t, sc);
  if (t < T.m + .9) { const k = pop(t, T.m, T.m + .6); if (k) { sticker(540, 520, 760, 180, YEL, { k, rot: -.04 }); txt('СЧЁТ ПОШЁЛ!', 540, 524, 96, INK, { f: 'Russo', w: 400, k, rot: -.04 }); } }
  const f = 1 - seg(lt, 0, .14); if (f > 0 && sc > 0) { ctx.fillStyle = `rgba(255,255,255,${f * .9})`; ctx.fillRect(0, 0, W, H); }
  montageCaption(t);
}
function sceneQuestion(t) {
  const a = T[3];
  sky('#7B2FF7', '#FF4D8D'); rays(540, 900, t, 'rgba(255,255,255,.08)'); snowfall(t, 60, .5);
  const k = pop(t, a); sticker(540, 380, 900, 230, WHITE, { k, rot: .02 }); txt('СКОЛЬКО', 540, 335, 96, INK, { f: 'Russo', w: 400, k, rot: .02 }); txt('НАСЧИТАЛ?', 540, 435, 96, PINK, { f: 'Russo', w: 400, k, rot: .02 });
  [7, 8, 9, 10, 11].forEach((n, i) => { const kk = pop(t, a + .5 + i * .12) * (1 + .05 * Math.sin(t * 6 + i)); const x = 140 + i * 200, y = 800 + (i % 2) * 70; sticker(x, y, 170, 170, [MINT, BLU, YEL, ORG, PINK][i], { k: kk, r: 85 }); txt(String(n), x, y + 6, 84, i === 2 ? INK : WHITE, { f: 'Russo', w: 400, k: kk }); txt('?', x + 62 * kk, y - 62 * kk, 40, INK, { k: kk }); });
  const kp = pop(t, a + 2.2); if (kp) { sticker(540, 1150, 620, 130, INK, { k: kp, rot: -.03, sc: '#0004' }); txt('II  ПАУЗА + КОММЕНТ', 540, 1153, fit('II  ПАУЗА + КОММЕНТ', 560, 52, 'Russo', 400), YEL, { f: 'Russo', w: 400, k: kp, rot: -.03 }); }
  if (t > T.cd) {
    const u = seg(t, T.cd, T[4] - .05), n = 3 - Math.min(2, Math.floor(u * 3));
    ctx.save(); ctx.translate(540, 1400); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(8, 10, 110, 0, TAU); ctx.fill(); ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
    ctx.strokeStyle = PINK; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 86, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - u)); ctx.stroke();
    txt(String(n), 0, 6, 120, INK, { f: 'Russo', w: 400, k: back(seg((u * 3) % 1, 0, .3)) }); ctx.restore();
  }
}
// reveal order: 8 scene snowmen then the caption one
function spot(x, y, r, num) {
  ctx.save(); ctx.fillStyle = 'rgba(10,8,30,.62)'; ctx.beginPath(); ctx.rect(-60, -60, W + 120, H + 120); ctx.arc(x, y, r, 0, TAU, true); ctx.fill('evenodd');
  ctx.strokeStyle = YEL; ctx.lineWidth = 12; ctx.setLineDash([26, 16]); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  const bx = clamp(x + r * .8, 110, W - 110), by = clamp(y - r * .8, 330, 1500);
  sticker(bx, by, 120, 120, PINK, { r: 60 }); txt(String(num), bx, by + 5, 70, WHITE, { f: 'Russo', w: 400 });
}
function sceneReveal(t) {
  const i = clamp(Math.floor((t - R0) / RV), 0, 8), lt = t - R0 - i * RV;
  if (t < R0 + 9 * RV) {
    if (i < 8) { const [sc, x, y, s] = SN[i]; drawScene(sc, t, 1); spot(x, y - 90 * s, Math.max(95, 170 * s), i + 1); }
    else { drawScene(5, t, 1); const [cx, cy] = montageCaption(t); spot(cx, cy - 30, 95, 9); }
    const f = 1 - seg(lt, 0, .1); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f * .7})`; ctx.fillRect(0, 0, W, H); }
    const kc = back(seg(lt, 0, .25));
    sticker(540, 150, 460, 120, YEL, { r: 40, rot: -.02 }); txt(`НАЙДЕНО: ${i + 1}`, 540, 153, 62 * (.9 + .1 * kc), INK, { f: 'Russo', w: 400, rot: -.02 });
  } else {
    const a = R0 + 9 * RV;
    sky('#12D6A6', '#2B7CFF'); rays(540, 900, t, 'rgba(255,255,255,.12)'); snowfall(t, 80);
    const k = pop(t, a); sticker(540, 420, 900, 230, YEL, { k, rot: -.03 }); txt('ОТВЕТ: 9', 540, 425, 130, INK, { f: 'Russo', w: 400, k, rot: -.03 });
    for (let j = 0; j < 9; j++) { const kk = pop(t, a + .2 + j * .07); if (kk) snowman(150 + (j % 5) * 195 + (j >= 5 ? 97 : 0), 900 + Math.floor(j / 5) * 300 + Math.sin(t * 5 + j) * 8, .7 * kk); }
    const kc = pop(t, a + 1.0); if (kc) { sticker(540, 1430, 760, 130, INK, { k: kc, rot: .03, sc: '#0004' }); txt('СКОЛЬКО НАШЁЛ ТЫ? ↓', 540, 1433, fit('СКОЛЬКО НАШЁЛ ТЫ? ↓', 700, 58, 'Russo', 400), YEL, { f: 'Russo', w: 400, k: kc, rot: .03 }); }
    confetti(t, a, [MINT, BLU, PINK, YEL, WHITE], 90, 3);
  }
}
const CAPS = [
  [T[1], 'Новогодний тест|на внимательность!'], [T[1] + 2.5, 'Найди всех снеговиков.|Образец не считаем.'], [T[1] + 4.6, 'Считай всех до одного!', T.m],
  [T[3], 'Ну что, сколько насчитал?'], [T[3] + 2.3, 'Поставь на паузу|и напиши цифру ↓'], [T.cd, 'Ответ через…', T[4]],
  [T[4], 'Правильный ответ — 9!'], [T[4] + 3.4, 'Один — в облаке,|последний — в субтитрах!'], [R0 + 9 * RV, 'Нашёл всех? Пиши честно ↓'],
];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const [sx, sy] = shakeOf(t, [T[4], R0 + 9 * RV]); ctx.translate(sx, sy);
  if (t < T.m) sceneHook(t); else if (t < T[3]) sceneMontage(t); else if (t < T[4]) sceneQuestion(t); else sceneReveal(t);
  const capOff = (t >= T.m && t < T[3]) || (t >= R0 + 8 * RV && t < R0 + 9 * RV);
  if (!capOff) captions(t, CAPS);
  const f = Math.max(1 - seg(t, 0, .2), seg(t, DUR - .5, DUR)); if (f > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(0, 'voice', { id: '1', at: T[1] }); ev(0, 'voice', { id: '2', at: T.m + .9 }); ev(0, 'voice', { id: '3', at: T[3] }); ev(0, 'voice', { id: '4', at: T[4] });
ev(T[1], 'pop'); ev(T[1] + .4, 'pop'); ev(T[1] + 2.5, 'pop'); ev(T[1] + 4.2, 'pop');
ev(T.m, 'stamp'); for (let i = 1; i < NS; i++) ev(T.m + i * SD, 'flash');
ev(T[3], 'pop'); for (let i = 0; i < 5; i++) ev(T[3] + .5 + i * .12, 'pop'); ev(T[3] + 2.2, 'pop');
for (let i = 0; i < 3; i++) ev(T.cd + i, 'clock'); ev(T[4] - .1, 'beep');
ev(T[4], 'whoosh'); for (let i = 0; i < 9; i++) ev(R0 + i * RV, 'lock');
ev(R0 + 9 * RV, 'correct'); ev(R0 + 9 * RV + 1.0, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
