// psylib — shared kit for the «Мозг изнутри» reels (mid-century cartoon, vertical 1080×1920)
import { PAL, setClock, shape, ink, plane, text, measure, sparkle, star, rays, starPts, spline, ellipse, rect, rrect, xform,
  clamp, lerp, seg, eo, eio, back, TAU, twos, hash, paperFinish } from './toon.js';
import { drawOwner, armJoints, toScreen, drawHand } from './chars.js';
export { PAL, setClock, shape, ink, plane, text, measure, sparkle, star, rays, starPts, spline, ellipse, rect, rrect, xform, clamp, lerp, seg, eo, eio, back, TAU, twos, hash, paperFinish, drawOwner, armJoints, toScreen, drawHand };

export const W = 1080, H = 1920;
export const C = { ...PAL, red: '#D9452E', redD: '#A8321F', cream: '#F7EEDB' };
export let ctx = null;
export function init(canvas) { ctx = canvas.getContext('2d'); return ctx; }
export const pop = (t, t0, d = .28) => back(seg(t, t0, t0 + d), 2.2);
export function cam(s = 1, cx = W / 2, cy = H / 2) { ctx.setTransform(s, 0, 0, s, W / 2 - cx * s, H / 2 - cy * s); }
export function bg(col, deco = null, t = 0) {
  plane(ctx, rect(-400, -400, W + 800, H + 800), col);
  if (deco === 'dots') for (let i = 0; i < 40; i++) shape(ctx, ellipse((i % 6) * 210 + 60 + (Math.floor(i / 6) % 2) * 105, Math.floor(i / 6) * 300 + 120, 14, 14, 12), { fill: C.white, line: 0, grain: 0, alpha: .35, off: [0, 0] });
  if (deco === 'rays') rays(ctx, W / 2, 960, 30, 1600, C.white, { rot: t * .05, alpha: .22 });
}
// brain-interior backdrop: pink plane with soft gyri lines
export function brainBg(t) {
  plane(ctx, rect(-400, -400, W + 800, H + 800), '#F2B9B0');
  for (let k = 0; k < 14; k++) {
    const pts = []; const y0 = 140 + k * 130;
    for (let x = -60; x <= W + 60; x += 30) pts.push([x, y0 + 26 * Math.sin(x / 70 + k * 1.7) + 12 * Math.sin(x / 31 + k)]);
    ink(ctx, pts, 5, { seed: 600 + k, color: '#E39A90', breaks: .25, taper: false });
  }
}

// ---------- headline (the on-screen hook / beat title), top safe zone ----------
export function headline(t, t0, lines, o = {}) {
  const k = pop(t, t0, .3); if (k <= 0) return;
  const out = o.t1 ? 1 - eio(seg(t, o.t1, o.t1 + .2)) : 1; if (out <= 0) return;
  const y = o.y ?? 400, px = o.px ?? 104, fill = o.fill ?? C.ink, plate = o.plate ?? C.mustard;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, y); ctx.scale(k * out, k * out); ctx.rotate(o.rot ?? -.02);
  if (o.card) { const w = Math.max(...lines.map(l => measure(ctx, l, `900 ${px}px RobotoSlab`))) + 90, h = lines.length * px * 1.08 + 60;
    shape(ctx, rrect(-w / 2, -h / 2 - px * .3, w, h, 26), { fill: o.card, line: 5, seed: 700, grain: .2 }); }
  lines.forEach((l, i) => text(ctx, l, 0, (i - (lines.length - 1) / 2) * px * 1.08, { font: `900 ${px}px RobotoSlab`, fill, plate, align: 'center', base: 'middle', maxW: 980 }));
  ctx.restore();
}
// small tag card with a star bullet
export function tag(t, t0, str, x, y, o = {}) {
  const k = pop(t, t0); if (k <= 0) return;
  const font = o.font ?? '700 40px Jost', w = measure(ctx, str, font, 1) + 84, h = o.h ?? 84;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot ?? -.03);
  shape(ctx, rrect(-w / 2, -h / 2, w, h, 18), { fill: o.fill ?? C.cream, line: 4, seed: 710, grain: .2 });
  star(ctx, -w / 2 + 28, 0, 13, { fill: o.star ?? C.red, rot: t });
  text(ctx, str, 14, 2, { font, fill: o.color ?? C.ink, align: 'center', base: 'middle', track: 1 });
  ctx.restore();
}
// numbered medallion
export function medal(t, t0, n, x, y, r = 70, col = C.ink) {
  const k = pop(t, t0); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  shape(ctx, ellipse(0, 0, r, r, 40), { fill: col, line: 0, grain: .2, off: [6, 5] });
  shape(ctx, starPts(0, 0, r * 1.18, 16, .86), { fill: C.mustard, line: 0, grain: .1, alpha: .0 });
  text(ctx, String(n), 0, 4, { font: `900 ${r * 1.15}px RobotoSlab`, fill: C.cream, align: 'center', base: 'middle' });
  ctx.restore();
}

// ---------- captions (the spoken words), bottom card ----------
export function captions(t, CAPS, END) {
  let k = -1; for (let i = 0; i < CAPS.length; i++) if (t >= CAPS[i][0]) k = i;
  if (k < 0 || t >= END) return;
  const [t0, str] = CAPS[k], lines = str.split('|');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const a = eo(seg(t, t0, t0 + .15)), font = '600 46px Jost';
  const w = Math.min(1000, Math.max(...lines.map(l => measure(ctx, l, font))) + 80), h = 34 + lines.length * 58;
  const y0 = 1475 - h / 2 + (1 - a) * 12;
  ctx.globalAlpha = a;
  shape(ctx, rrect(W / 2 - w / 2, y0, w, h, 24), { fill: C.cream, line: 3.4, seed: 720, grain: .12, breaks: .15 });
  lines.forEach((l, i) => text(ctx, l, W / 2, y0 + 60 + i * 58, { font, fill: C.ink, align: 'center', maxW: 960 }));
  ctx.restore();
}

// ---------- mascots ----------
function face(x, y, s, mood, t, blink = 0, look = [0, 0]) {
  const eyeR = { scared: 15, calm: 11, happy: 11, worried: 12, determined: 11, angry: 11 }[mood] ?? 11;
  for (const dx of [-26, 26]) {
    const ex = x + dx * s + look[0] * s, ey = y + look[1] * s;
    if (mood === 'happy' || blink > .5) ink(ctx, mood === 'happy' ? [[ex - 11 * s, ey + 4 * s], [ex, ey - 6 * s], [ex + 11 * s, ey + 4 * s]] : [[ex - 11 * s, ey], [ex + 11 * s, ey]], 5 * s, { seed: 800 + dx, taper: false });
    else { shape(ctx, ellipse(ex, ey, eyeR * .9 * s, eyeR * 1.25 * s, 16), { fill: C.white, line: 3.4 * s, seed: 801 + dx, grain: 0 });
      shape(ctx, ellipse(ex + look[0] * 1.5 * s, ey + 2 * s + look[1] * s, eyeR * .5 * s, eyeR * .62 * s, 12), { fill: C.ink, line: 0, grain: 0, off: [0, 0] }); }
    // brows
    const bt = { scared: [-8, 6], worried: [-6, 8], determined: [8, -4], angry: [10, -6], calm: [0, 0], happy: [0, -2] }[mood] ?? [0, 0];
    const by = ey - eyeR * 1.6 * s - (mood === 'scared' ? 8 * s : 0);
    ink(ctx, [[ex - 12 * s, by + (dx < 0 ? bt[0] : bt[1]) * s * .5], [ex + 12 * s, by + (dx < 0 ? bt[1] : bt[0]) * s * .5]], 4.4 * s, { seed: 805 + dx, taper: true });
  }
  const my = y + 40 * s;
  if (mood === 'scared') shape(ctx, ellipse(x, my + 4 * s, 13 * s, 17 * s, 14), { fill: C.ink, line: 0, grain: 0, off: [0, 0] });
  else if (mood === 'happy') shape(ctx, [...ellipse(x, my - 4 * s, 22 * s, 18 * s, 14, 0, Math.PI)], { fill: C.redD, line: 3.4 * s, seed: 810, grain: 0 });
  else if (mood === 'worried') ink(ctx, [[x - 18 * s, my + 6 * s], [x - 6 * s, my - 2 * s], [x + 6 * s, my + 4 * s], [x + 18 * s, my - 2 * s]], 4 * s, { seed: 811, taper: false });
  else if (mood === 'determined' || mood === 'angry') ink(ctx, [[x - 16 * s, my], [x + 16 * s, my]], 5 * s, { seed: 812, taper: false });
  else ink(ctx, [[x - 15 * s, my - 2 * s], [x, my + 5 * s], [x + 15 * s, my - 2 * s]], 4.4 * s, { seed: 813, taper: false });
}
// Миндалина: an almond with stubby limbs; trembles when scared
export function amyg(t, x, y, s = 1, mood = 'calm', o = {}) {
  const tr = mood === 'scared' ? (Math.floor(t * 24) % 2 ? 4 : -4) : 0;
  x += tr;
  const body = spline([[0, -150], [58, -118], [86, -40], [70, 60], [0, 120], [-70, 60], [-86, -40], [-58, -118]], true, 6).map(([a, b]) => [x + a * s, y + b * s]);
  // legs
  for (const d of [-1, 1]) shape(ctx, rrect(x + d * 34 * s - 9 * s, y + 104 * s, 18 * s, 56 * s, 8 * s), { fill: '#C9603F', line: 3.6 * s, seed: 820 + d, grain: .2 });
  for (const d of [-1, 1]) shape(ctx, ellipse(x + d * 40 * s, y + 164 * s, 24 * s, 11 * s, 14), { fill: C.ink, line: 0, grain: 0, off: [0, 0] });
  shape(ctx, body, { fill: '#E07A52', line: 5 * s, seed: 830, grain: .35, breaks: .12, shade: [{ pts: [[x + 20 * s, y - 160 * s], [x + 100 * s, y - 160 * s], [x + 100 * s, y + 130 * s], [x + 30 * s, y + 130 * s]], color: '#C9603F', alpha: .6 }] });
  // almond grain lines
  for (let i = 0; i < 3; i++) ink(ctx, [[x - 30 * s + i * 30 * s, y - 120 * s], [x - 36 * s + i * 34 * s, y - 90 * s]], 3 * s, { seed: 840 + i, color: '#B4502F', taper: true });
  // arms
  const arm = o.arm || 'down';
  for (const d of [-1, 1]) {
    let pts;
    if (arm === 'up') pts = [[x + d * 70 * s, y - 10 * s], [x + d * 120 * s, y - 70 * s], [x + d * 130 * s, y - 130 * s]];
    else if (arm === 'press' && d === 1) { const p = o.press ?? 0; pts = [[x + 70 * s, y], [x + 130 * s, y + (20 - 30 * p) * s], [x + 190 * s, y + (10 + 40 * p) * s]]; }
    else if (arm === 'wave' && d === 1) pts = [[x + 70 * s, y - 10 * s], [x + 120 * s, y - 60 * s], [x + 130 * s + 20 * Math.sin(t * 9) * s, y - 120 * s]];
    else pts = [[x + d * 70 * s, y], [x + d * 100 * s, y + 50 * s], [x + d * 104 * s, y + 92 * s]];
    ink(ctx, pts, 9 * s, { seed: 850 + d, taper: false });
    shape(ctx, ellipse(pts[2][0], pts[2][1], 15 * s, 15 * s, 12), { fill: C.white, line: 3.4 * s, seed: 852 + d, grain: 0 });
  }
  face(x, y - 40 * s, s, mood, t, o.blink || 0, o.look || [0, 0]);
  if (mood === 'scared') for (let i = 0; i < 3; i++) { const a = -2.4 + i * .5; ink(ctx, [[x + Math.cos(a) * 120 * s, y - 60 * s + Math.sin(a) * 120 * s], [x + Math.cos(a) * 150 * s, y - 60 * s + Math.sin(a) * 150 * s]], 5 * s, { seed: 860 + i, taper: true }); }
}
// Планировщик: a tall teal block with glasses and a clipboard
export function planner(t, x, y, s = 1, mood = 'calm', o = {}) {
  for (const d of [-1, 1]) { shape(ctx, rrect(x + d * 32 * s - 9 * s, y + 120 * s, 18 * s, 56 * s, 8 * s), { fill: C.tealD, line: 3.6 * s, seed: 870 + d, grain: .2 });
    shape(ctx, ellipse(x + d * 38 * s, y + 178 * s, 24 * s, 11 * s, 14), { fill: C.ink, line: 0, grain: 0, off: [0, 0] }); }
  shape(ctx, rrect(x - 82 * s, y - 190 * s, 164 * s, 320 * s, 46 * s), { fill: C.teal, line: 5 * s, seed: 880, grain: .35, breaks: .12, shade: [{ pts: [[x + 30 * s, y - 200 * s], [x + 90 * s, y - 200 * s], [x + 90 * s, y + 140 * s], [x + 30 * s, y + 140 * s]], color: C.tealD, alpha: .55 }] });
  // forehead folds (cortex)
  for (let i = 0; i < 3; i++) ink(ctx, spline([[x - 50 * s, y - 160 * s + i * 14 * s], [x - 20 * s, y - 170 * s + i * 14 * s], [x + 10 * s, y - 156 * s + i * 14 * s], [x + 48 * s, y - 166 * s + i * 14 * s]], false, 5), 3 * s, { seed: 890 + i, color: C.tealDD });
  face(x, y - 80 * s, s, mood, t, o.blink || 0, o.look || [0, 0]);
  // glasses
  for (const d of [-26, 26]) ink(ctx, ellipse(x + d * s, y - 80 * s, 21 * s, 21 * s, 24), 4 * s, { closed: true, seed: 895 + d, taper: false });
  ink(ctx, [[x - 5 * s, y - 82 * s], [x + 5 * s, y - 82 * s]], 4 * s, { seed: 897, taper: false });
  // arms + clipboard / wheel
  const arm = o.arm || 'clip';
  ink(ctx, [[x - 80 * s, y - 20 * s], [x - 115 * s, y + 40 * s], [x - 112 * s, y + 92 * s]], 9 * s, { seed: 900, taper: false });
  shape(ctx, ellipse(x - 112 * s, y + 96 * s, 15 * s, 15 * s, 12), { fill: C.white, line: 3.4 * s, seed: 901, grain: 0 });
  if (arm === 'clip') {
    shape(ctx, rrect(x + 70 * s, y - 40 * s, 92 * s, 120 * s, 8 * s), { fill: C.kraft, line: 4 * s, seed: 902, grain: .3 });
    shape(ctx, rect(x + 80 * s, y - 26 * s, 72 * s, 96 * s), { fill: C.white, line: 0, grain: 0, off: [0, 0] });
    for (let i = 0; i < 4; i++) ink(ctx, [[x + 88 * s, y - 10 * s + i * 20 * s], [x + 144 * s, y - 10 * s + i * 20 * s]], 2.4 * s, { seed: 903 + i, taper: false, color: C.inkSoft });
    if (o.tick) for (let i = 0; i < Math.min(4, o.tick); i++) ink(ctx, [[x + 86 * s, y - 12 * s + i * 20 * s], [x + 90 * s, y - 6 * s + i * 20 * s], [x + 98 * s, y - 18 * s + i * 20 * s]], 3 * s, { seed: 907 + i, taper: false, color: C.red });
    ink(ctx, [[x + 80 * s, y - 20 * s], [x + 100 * s, y + 20 * s]], 9 * s, { seed: 911, taper: false });
  } else if (arm === 'wheel') {
    const a = o.wheel ?? 0;
    ink(ctx, ellipse(x + 130 * s, y + 10 * s, 70 * s, 70 * s, 40), 12 * s, { closed: true, seed: 912, taper: false });
    for (let i = 0; i < 3; i++) { const b = a + i * TAU / 3; ink(ctx, [[x + 130 * s, y + 10 * s], [x + 130 * s + Math.cos(b) * 66 * s, y + 10 * s + Math.sin(b) * 66 * s]], 8 * s, { seed: 913 + i, taper: false }); }
    ink(ctx, [[x + 80 * s, y - 20 * s], [x + 100 * s, y + 0 * s]], 9 * s, { seed: 916, taper: false });
    shape(ctx, ellipse(x + 76 * s, y - 40 * s, 15 * s, 15 * s, 12), { fill: C.white, line: 3.4 * s, seed: 917, grain: 0 });
  } else if (arm === 'wave') {
    ink(ctx, [[x + 80 * s, y - 20 * s], [x + 130 * s, y - 80 * s], [x + 140 * s + 18 * Math.sin(t * 9) * s, y - 140 * s]], 9 * s, { seed: 918, taper: false });
    shape(ctx, ellipse(x + 140 * s + 18 * Math.sin(t * 9) * s, y - 146 * s, 15 * s, 15 * s, 12), { fill: C.white, line: 3.4 * s, seed: 919, grain: 0 });
  }
}

// ---------- props ----------
export function phone(x, y, s = 1, glow = 0, t = 0) {
  if (glow > 0) rays(ctx, x, y, 16, 220 * s, C.mustardL, { alpha: .5 * glow, rot: t * .3 });
  shape(ctx, rrect(x - 52 * s, y - 96 * s, 104 * s, 192 * s, 16 * s), { fill: C.ink, line: 0, grain: .1, off: [5, 4] });
  shape(ctx, rrect(x - 44 * s, y - 82 * s, 88 * s, 162 * s, 8 * s), { fill: glow > 0 ? C.blueL : C.blueD, line: 0, grain: 0, off: [0, 0] });
  if (glow > 0) for (let i = 0; i < 5; i++) { const yy = y - 70 * s + ((i * 34 + t * 160) % 170) * s; if (yy < y + 74 * s) shape(ctx, rrect(x - 36 * s, yy, 72 * s, 22 * s, 4 * s), { fill: [C.coral, C.mustard, C.teal, C.pink, C.white][i], line: 0, grain: 0, off: [0, 0] }); }
}
export function paperDoc(x, y, s = 1, title = 'ОТЧЁТ', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  shape(ctx, [[-110, -140], [70, -140], [110, -100], [110, 140], [-110, 140]], { fill: C.white, line: 4.5, seed: 930, grain: .2 });
  shape(ctx, [[70, -140], [110, -100], [70, -100]], { fill: C.paperD, line: 3, seed: 931, grain: 0 });
  text(ctx, title, 0, -70, { font: '800 40px RobotoSlab', fill: C.ink, align: 'center' });
  for (let i = 0; i < 6; i++) ink(ctx, [[-80, -30 + i * 30], [80 - (i % 3) * 30, -30 + i * 30]], 3, { seed: 932 + i, taper: false, color: C.inkSoft });
  ctx.restore();
}
export function monster(x, y, s = 1, t = 0) {     // the report, seen by the almond: teeth and eyes
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sh = Math.sin(t * 20) * 3;
  shape(ctx, spline([[-150, -170], [0, -210], [150, -170], [180, 40], [120, 170], [-120, 170], [-180, 40]], true, 6), { fill: C.plum, line: 5, seed: 940, grain: .35 });
  shape(ctx, [[-120, -20], ...Array.from({ length: 9 }, (_, i) => [-120 + i * 30, i % 2 ? 40 : -10]), [120, -20], [110, 90], [-110, 90]], { fill: C.redD, line: 4, seed: 941, grain: .2 });
  for (let i = 0; i < 8; i++) shape(ctx, [[-105 + i * 30, -14], [-90 + i * 30, 26], [-75 + i * 30, -14]], { fill: C.white, line: 2.5, seed: 942 + i, grain: 0 });
  for (const d of [-60, 60]) { shape(ctx, ellipse(d + sh, -100, 30, 36, 16), { fill: C.mustardL, line: 4, seed: 950 + d, grain: 0 }); shape(ctx, ellipse(d + sh, -94, 12, 16, 12), { fill: C.ink, line: 0, grain: 0, off: [0, 0] }); }
  text(ctx, 'ОТЧЁТ', 0, 140, { font: '800 36px RobotoSlab', fill: C.cream, align: 'center' });
  ctx.restore();
}
export function sendIcon(x, y, s = 1, rot = 0) {     // paper plane
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  shape(ctx, [[-90, 10], [100, -70], [30, 90], [10, 30]], { fill: C.white, line: 5, seed: 960, grain: .2 });
  shape(ctx, [[10, 30], [100, -70], [30, 90]], { fill: C.paperD, line: 4, seed: 961, grain: .1 });
  ctx.restore();
}
export function bookmark(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shape(ctx, [[-60, -90], [60, -90], [60, 90], [0, 40], [-60, 90]], { fill: C.mustard, line: 5, seed: 965, grain: .25 });
  ctx.restore();
}
export function clockIcon(x, y, r, t, hours = 0) {
  shape(ctx, ellipse(x, y, r, r, 40), { fill: C.cream, line: 5, seed: 970, grain: .2 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ink(ctx, [[x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8], [x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9]], 3, { seed: 971 + i, taper: false }); }
  const ah = -Math.PI / 2 + hours / 12 * TAU, am = -Math.PI / 2 + (hours % 1) * TAU;
  ink(ctx, [[x, y], [x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5]], 8, { seed: 985, taper: false });
  ink(ctx, [[x, y], [x + Math.cos(am) * r * .75, y + Math.sin(am) * r * .75]], 5, { seed: 986, taper: false });
}

// ---------- transitions ----------
export function blockWipe(t, t0, d, dir, col, drawA, drawB) {
  const p = eio(seg(t, t0, t0 + d)), bw = 240;
  drawA();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  let front; ctx.beginPath();
  if (dir === 'left') { front = W + bw - p * (W + 2 * bw); ctx.rect(front + bw, 0, W, H); }
  else if (dir === 'right') { front = -2 * bw + p * (W + 2 * bw); ctx.rect(-W, 0, front + W, H); }
  else { front = H + bw - p * (H + 2 * bw); ctx.rect(0, front + bw, W, H); }
  ctx.save(); ctx.clip(); drawB(); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  shape(ctx, dir === 'up' ? rect(-20, front, W + 40, bw) : rect(front, -20, bw, H + 40), { fill: col, line: 0, grain: .3, off: [0, 0] });
  ctx.restore();
}
export function iris(t, t0, d, cx, cy, drawA, drawB) {
  const p = eio(seg(t, t0, t0 + d)), r = 10 + 2200 * p;
  drawA();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip(); drawB(); ctx.restore();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ink(ctx, ellipse(cx, cy, r, r, 80), 8, { closed: true, seed: 990 }); ctx.restore();
}
// scene list: [[t0, draw], ...] with transitions {at, d, kind:'left'|'right'|'up'|'iris', col, cx, cy}
export function runScenes(t, scenes) {
  let i = 0; for (let k = 0; k < scenes.length; k++) if (t >= scenes[k].t0) i = k;
  const S = scenes[i], tr = S.tr;
  if (tr && i > 0 && t < S.t0 + tr.d) {
    const prev = scenes[i - 1];
    if (tr.kind === 'iris') iris(t, S.t0, tr.d, tr.cx ?? W / 2, tr.cy ?? H / 2, () => prev.draw(t), () => S.draw(t));
    else blockWipe(t, S.t0, tr.d, tr.kind, tr.col ?? C.mustard, () => prev.draw(t), () => S.draw(t));
  } else S.draw(t);
}
export function finish(k = .9) { ctx.setTransform(1, 0, 0, 1, 0, 0); paperFinish(ctx, W, H, k); }
export function boot(render, fontsList = ['600 40px Jost', '900 100px RobotoSlab']) {
  window.render = render;
  Promise.all(fontsList.map(f => document.fonts.load(f))).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
}
