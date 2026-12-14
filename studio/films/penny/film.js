// Wordless reel: $1,000,000 now (1) or 1¢ doubled every day for 30 days (2)? Day 20 = $5,242.88, day 28 = $1,342,177.28 (passes $1M), day 30 = $5,368,709.12
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, rain, vignette, grain, spotlight, boot, qcard, calendarPage, firework, phoneGlow } from '../stick-common/stick.js';
import { dim, ground, divider, big, hud, flashCut, coin, cashStack, money } from '../stick-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.4, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const A = { col: '#FFD0D4', glow: C.red }, B = { col: '#D6FFEF', glow: C.mint }, R = C.red, M = C.mint, G = C.gold;
const pen = d => 0.01 * Math.pow(2, d - 1); // value on day d
const PASS = (() => { let d = 1; while (pen(d) < 1e6) d++; return d; })();
console.log('day20', pen(20), 'day28', pen(28), 'day30', pen(30), 'pass', PASS);
function scene(t, c1 = '#0A0C18', c2 = '#141A30') { nightSky(t, c1, c2); city(t, 1250, 0, .45); ctx.fillStyle = '#141826'; ctx.fillRect(-60, 1250, W + 120, 500); ground(); }
function briefcase(x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = '#3A2A20'; ctx.strokeStyle = '#C9A15A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-150, -110, 300, 200, 18); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-50, -150, 100, 46, 12); ctx.stroke();
  for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#2E8A5A' : '#3BA56C'; ctx.fillRect(-130, -96 + i * 20, 260, 16); } ctx.restore(); }
function dayChip(t, d, x = 540, y = 430) { calendarPage(x, y, 'DAY', String(d), C.red, .9); }
// S1 — HOOK
function s1(t) {
  scene(t); qcard('$1,000,000 NOW  OR  1¢ × 2 EVERY DAY?', 300, 1, G, 46);
  chip(540, 420, '30 DAYS · DAY 30 = ?', eo(seg(t, 0, .3)), '#fff', 36);
  briefcase(280, 760, 1, 1); big(280, 920, '$1,000,000', M, 56, 440);
  coin(800, 760, 70 + 8 * Math.sin(t * 4), G); big(800, 920, '1¢', G, 70, 300); chip(800, 990, '× 2 DAILY', eo(seg(t, .6, .9)), G, 30);
  figure(280, 1680, 125, POSE.stand(t), A); figure(800, 1680, 125, POSE.stand(t + 1), { ...B, dir: -1 });
  tag(280, 1170, '1 · TAKES $1M', R, eo(seg(t, .2, .5))); tag(800, 1170, '2 · TAKES 1¢', M, eo(seg(t, .4, .7)));
  caption('GUESS DAY 30 BEFORE THE END.', 1800, fade(t, 1.4, S.s2, .25), '#fff', 46);
}
// S2 — days 1..10: the penny is a joke
function s2(t) {
  const a = S.s2, u = seg(t, a + .3, S.s3 - .9), d = 1 + Math.floor(u * 9.99); scene(t); divider();
  dayChip(t, d); hud(275, 820, 470, 330); briefcase(275, 790, .8); big(275, 930, '$1,000,000', M, 48, 420);
  hud(805, 820, 470, 330); coin(805, 760, 40 + d * 3, G); big(805, 930, money(pen(d)), G, 70, 420);
  const laugh = t > a + 1.4; figure(275, 1680, 115, laugh ? POSE.cheer(t) : POSE.stand(t), A); figure(805, 1680, 115, POSE.stand(t), { ...B, dir: -1 });
  tag(275, 1250 - (laugh ? 90 : 0), '1 · $1M', R, 1); tag(805, 1250, '2 · 1¢ × 2', M, 1);
  caption(laugh ? '"YOU TOOK A PENNY?!"' : 'DAY 1 → DAY 10', 1800, fade(t, a + .4, S.s3, .25), laugh ? R : '#fff', 52);
}
// S3 — day 20 in the rain: still tiny
function s3(t) {
  const a = S.s3, u = seg(t, a + .3, a + 2.6), d = 11 + Math.floor(u * 9.99); scene(t, '#080A14', '#10142A'); rain(t, 120, .3); divider();
  dayChip(t, d); hud(275, 820, 470, 330); briefcase(275, 790, .8); big(275, 930, '$1,000,000', M, 48, 420);
  hud(805, 820, 470, 330); coin(805, 760, 70, G); big(805, 930, money(pen(d)), G, 66, 420); chip(805, 1040, 'STILL < 1%', eo(seg(t, a + 2.8, a + 3.1)), R, 32);
  figure(275, 1680, 115, POSE.stand(t), A); const p = figure(805, 1680, 115, POSE.stand(t), { ...B, dir: -1 });
  tag(275, 1250, '1 · $1M', R, 1); tag(805, 1250, '2 · ' + money(pen(d)), M, 1);
  caption('DAY 20. HE IS STILL LOSING.', 1800, fade(t, a + 2.6, S.s4, .25), '#fff', 50);
}
// S4 — days 21..29: the curve explodes (day 28 passes $1M, shown fast)
function s4(t) {
  const a = S.s4, u = eio(seg(t, a + .3, S.s5 - .8)), d = 21 + Math.floor(u * 8.99); nightSky(t, '#07080E', '#10131F'); spotlight(540, 0, 1500, 420, .08, '255,210,140'); ground();
  dayChip(t, d, 540, 330); hud(540, 860, 960, 620);
  // bar chart day 1..d
  for (let i = 1; i <= d; i++) { const v = pen(i) / pen(29), bh = Math.max(3, v * 480), x = 90 + (i - 1) * 31; ctx.fillStyle = i >= PASS ? M : G; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 8; ctx.fillRect(x, 1130 - bh, 24, bh); } ctx.shadowBlur = 0;
  const yM = 1130 - 1e6 / pen(29) * 480; ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = R; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(80, yM); ctx.lineTo(1000, yM); ctx.stroke(); ctx.restore(); chip(200, yM - 34, '$1M', 1, R, 28);
  big(540, 640, money(pen(d)), d >= PASS ? M : G, 86, 900);
  figure(250, 1680, 110, d >= PASS ? POSE.sad(t) : POSE.stand(t), A); figure(830, 1680, 110, d >= PASS ? POSE.cheer(t) : POSE.stand(t), { ...B, dir: -1 });
  tag(250, 1290, '1 · $1M', R, 1); tag(830, 1290 - (d >= PASS ? 80 : 0), '2 · DOUBLING', M, 1);
  caption('THEN IT EXPLODES.', 1800, fade(t, a + .4, S.s5, .25), G, 56);
}
// S5 — day 30 reveal
function s5(t) {
  const a = S.s5, u = eo(seg(t, a + .4, a + 2.2)); nightSky(t, '#0B0A16', '#1A1430'); spotlight(540, 0, 1500, 460, .12, '255,220,120'); ground();
  qcard('DAY 30', 300, eo(seg(t, a + .1, a + .4)), G, 60);
  big(540, 560, money(Math.round(lerp(pen(29), pen(30), u))), G, 120, 980); chip(540, 700, '≈ 5× MORE THAN $1M', eo(seg(t, a + 2.3, a + 2.6)), M, 36);
  for (let i = 0; i < 9; i++) coin(160 + i * 95, 960 - 40 * Math.abs(Math.sin(t * 3 + i)), 34, G, '');
  if (u >= 1) { firework(220, 300, a + 2.3, t, C.gold); firework(860, 260, a + 2.7, t, C.mint); }
  figure(280, 1680, 120, POSE.sad(t), A); figure(800, 1680, 120, POSE.cheer(t), { ...B, dir: -1 });
  tag(280, 1240, '1 · $1,000,000', R, 1); tag(800, 1150, '2 · ' + money(pen(30)), M, eo(seg(t, a + 2.2, a + 2.5)));
  caption('PATIENCE COMPOUNDS.', 1790, fade(t, a + 1.8, S.s6, .25), '#fff', 54); caption('MATH FABLE · NOT ADVICE', 1870, fade(t, a + 1.8, S.s6, .25), 'rgba(255,255,255,.7)', 28);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 400, eo(seg(t, a + .2, a + .6)), G, 70);
  caption('ON WHICH DAY DID HE', 520, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 46); caption('PASS $1,000,000?', 590, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.stand(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.cheer(t), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'MONEY NOW', R, k); tag(830, 850, 'WAITS', M, k);
  chip(250, 770, '$1M TODAY', eo(seg(t, a + .6, a + 1.0)), R, 30); chip(830, 750, '1¢ × 2', eo(seg(t, a + .8, a + 1.2)), M, 30);
  chip(250, 1580, '1', k, R, 70); chip(830, 1580, '2', k, M, 70);
  caption('COMMENT 1 OR 2 ↓', 1740, eo(seg(t, a + 1.0, a + 1.4)), '#fff', 52);
  const fo = seg(t, DUR - .6, DUR); if (fo > 0) dim(fo);
}
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else if (t < S.s6) s5(t); else s6(t);
  for (const x of [S.s2, S.s3, S.s4, S.s5, S.s6]) flashCut(t, x - .12);
  vignette(.35); grain(t, .04);
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(.6, 'coin'); ev(1.4, 'pop');
for (let i = 0; i < 10; i++) ev(S.s2 + .3 + i * .46, 'coin'); ev(S.s2 + 1.4, 'pop');
ev(S.s3, 'rain', { until: S.s4 }); for (let i = 0; i < 10; i++) ev(S.s3 + .3 + i * .23, 'tap'); ev(S.s3 + 2.8, 'buzz');
ev(S.s4 + .2, 'rise'); for (let i = 0; i < 9; i++) ev(S.s4 + .3 + (S.s5 - .8 - S.s4 - .3) * Math.pow(i / 9, .6), 'coin'); ev(S.s4 + 4.2, 'hit');
ev(S.s5 + .1, 'hit'); for (let i = 0; i < 8; i++) ev(S.s5 + .4 + i * .22, 'coin'); ev(S.s5 + 2.3, 'win'); ev(S.s5 + 2.7, 'pop');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
