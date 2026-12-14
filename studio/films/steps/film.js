// Wordless reel: 10,000 steps a day = how many marathons a year? 10,000 × 0.75 m = 7.5 km/day × 365 = 2,737.5 km ÷ 42.195 ≈ 65 (vs 2,000 steps → ≈ 13)
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, vignette, grain, spotlight, boot, qcard, lamp, snow, sofa, tv, phoneGlow, firework } from '../stick-common/stick.js';
import { dim, ground, divider, big, hud, flashCut } from '../stick-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.4, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const A = { col: '#FFD0D4', glow: C.red }, B = { col: '#D6FFEF', glow: C.mint }, R = C.red, M = C.mint, G = C.gold;
const STEP = 0.75, MAR = 42.195, S1 = 2000, S2 = 10000;
const km = n => n * STEP / 1000, yearKm = n => km(n) * 365, mar = n => yearKm(n) / MAR;
console.log('km/day', km(S2), 'year', yearKm(S2), 'marathons', mar(S2).toFixed(2), 'lazy', mar(S1).toFixed(2));
const n0 = v => Math.round(v).toLocaleString('en-US');
function street(t, c1 = '#0A0C18', c2 = '#141A30') { nightSky(t, c1, c2); city(t, 1250, 0, .5); ctx.fillStyle = '#141826'; ctx.fillRect(-60, 1250, W + 120, 500); ground(); }
function stepHud(x, y, v, col, label) { hud(x, y, 420, 170); chip(x, y - 50, label, 1, '#fff', 24); big(x, y + 20, n0(v), col, 64, 380); }
// S1 — HOOK
function s1(t) {
  street(t, '#16122A', '#3A2A4A'); qcard('10,000 STEPS A DAY = ? MARATHONS A YEAR', 300, 1, G, 44);
  chip(540, 420, '1? 10? 100?', eo(seg(t, .3, .6)), '#fff', 40);
  stepHud(275, 700, S1 * seg(t, .3, 3), R, 'STEPS TODAY'); stepHud(805, 700, S2 * seg(t, .3, 3), M, 'STEPS TODAY');
  figure(275, 1680, 125, POSE.stand(t), A); figure(805, 1680, 125, POSE.walk(t * 6), { ...B, dir: -1 });
  tag(275, 1170, '1 · ELEVATOR', R, eo(seg(t, .2, .5))); tag(805, 1170, '2 · STAIRS', M, eo(seg(t, .4, .7)));
  caption('GUESS BEFORE THE END.', 1800, fade(t, 1.4, S.s2, .25), '#fff', 52);
}
// S2 — elevator vs stairs (building cross-section)
function s2(t) {
  const a = S.s2, u = eio(seg(t, a + .3, S.s3 - .6)); nightSky(t, '#0A0C18', '#141A30'); ground(1700);
  ctx.fillStyle = '#1A1E2C'; ctx.fillRect(60, 380, 960, 1320); ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 3; for (let f = 0; f < 6; f++) { ctx.beginPath(); ctx.moveTo(60, 1700 - f * 220); ctx.lineTo(1020, 1700 - f * 220); ctx.stroke(); }
  divider(380, 1700);
  // elevator shaft + cabin
  ctx.fillStyle = '#0E1018'; ctx.fillRect(170, 380, 210, 1320); const cy = lerp(1700, 780, u); ctx.fillStyle = 'rgba(255,59,78,.18)'; ctx.strokeStyle = R; ctx.lineWidth = 5; ctx.shadowColor = R; ctx.shadowBlur = 16; ctx.fillRect(175, cy - 220, 200, 220); ctx.strokeRect(175, cy - 220, 200, 220); ctx.shadowBlur = 0;
  const p1 = figure(275, cy - 6, 62, POSE.stand(t), A); phoneGlow(p1.handF[0], p1.handF[1], .5);
  // stairs zigzag
  ctx.strokeStyle = '#6A7390'; ctx.lineWidth = 8; ctx.beginPath(); for (let f = 0; f < 5; f++) { const y0 = 1700 - f * 220; if (f % 2 === 0) { ctx.moveTo(600, y0); for (let s = 0; s < 8; s++) { ctx.lineTo(600 + s * 45, y0 - s * 27.5); ctx.lineTo(600 + (s + 1) * 45, y0 - s * 27.5); } } else { ctx.moveTo(960, y0); for (let s = 0; s < 8; s++) { ctx.lineTo(960 - s * 45, y0 - s * 27.5); ctx.lineTo(960 - (s + 1) * 45, y0 - s * 27.5); } } } ctx.stroke();
  const fl = u * 4.99, f = Math.floor(fl), fu = fl - f, yy = 1700 - f * 220 - fu * 220, xx = f % 2 === 0 ? 600 + fu * 360 : 960 - fu * 360;
  figure(xx, yy, 62, POSE.walk(t * 9), { ...B, dir: f % 2 === 0 ? 1 : -1 });
  stepHud(275, 230 + 60, lerp(400, 600, u), R, 'STEPS'); stepHud(805, 290, lerp(3000, 3400, u), M, 'STEPS');
  tag(275, cy - 300, '1', R, 1); tag(xx, yy - 190, '2', M, 1);
  caption('FLOOR 5. EVERY DAY.', 1800, fade(t, a + .4, S.s3, .25), '#fff', 52);
}
// S3 — evening: sofa vs snowy walk
function s3(t) {
  const a = S.s3, u = seg(t, a + .3, S.s4 - .6); nightSky(t, '#060812', '#0E1222'); city(t, 1250, 0, .4); ctx.fillStyle = '#101422'; ctx.fillRect(-60, 1250, W + 120, 500); ground(1660, '#3A4258');
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); ctx.fillStyle = 'rgba(10,10,20,.85)'; ctx.fillRect(0, 380, 540, 1300); tv(270, 900, 300, 180, t, '#4F8CFF'); sofa(270, 1660); figure(230, 1660, 100, POSE.sit(), A); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); lamp(700, 1660, t, 520); lamp(1000, 1660, t, 520); snow(t, 90, .7); figure(810, 1660, 105, POSE.walk(t * 6), B); ctx.restore(); divider();
  stepHud(270, 520, S1, R, 'TODAY'); stepHud(810, 520, lerp(7800, S2, u), M, 'TODAY');
  tag(230, 1180, '1 · SOFA', R, 1); tag(810, 1180, '2 · WALK', M, 1);
  caption('EVERY EVENING. ALL YEAR.', 1800, fade(t, a + .4, S.s4, .25), '#fff', 50);
}
// S4 — the math
function s4(t) {
  const a = S.s4; nightSky(t, '#07080E', '#10131F'); spotlight(540, 0, 1500, 420, .08, '255,210,140'); ground();
  qcard('THE MATH', 300, eo(seg(t, a + .1, a + .4)), G, 56); hud(540, 760, 980, 640);
  const r = i => eo(seg(t, a + .5 + i * .9, a + .9 + i * .9));
  [['10,000 × 0.75 M', '= ' + km(S2).toFixed(1) + ' KM / DAY'], ['× 365 DAYS', '= ' + n0(yearKm(S2)) + ' KM'], ['÷ 42.2 KM', '= ? MARATHONS']].forEach(([l, rr], i) => { ctx.save(); ctx.globalAlpha = r(i); big(540, 560 + i * 170, l, '#fff', 54, 900); big(540, 620 + i * 170, rr, i === 2 ? G : M, 50, 900); ctx.restore(); });
  // road with distance
  const ru = eo(seg(t, a + 1.4, a + 4.5)); ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(100, 1200); ctx.lineTo(980, 1200); ctx.stroke(); ctx.strokeStyle = M; ctx.shadowColor = M; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(100, 1200); ctx.lineTo(100 + 880 * ru, 1200); ctx.stroke(); ctx.shadowBlur = 0;
  figure(100 + 880 * ru, 1660, 105, POSE.run(t * 9), B); tag(Math.min(860, 100 + 880 * ru), 1260, '2 · ' + n0(yearKm(S2) * ru) + ' KM', M, 1);
  caption('ONE YEAR OF WALKING.', 1800, fade(t, a + .5, S.s5, .25), '#fff', 52);
}
// S5 — reveal
function s5(t) {
  const a = S.s5, u = eo(seg(t, a + .4, a + 2.2)); nightSky(t, '#0B0A16', '#1A1430'); spotlight(540, 0, 1500, 460, .12, '255,220,120'); ground();
  qcard('≈ ' + Math.round(mar(S2) * u) + ' MARATHONS', 300, eo(seg(t, a + .1, a + .4)), G, 64);
  // medal grid: 65 for 2, 13 for 1
  const m2 = Math.round(mar(S2)), m1 = Math.round(mar(S1));
  for (let i = 0; i < Math.round(m2 * u); i++) { const x = 600 + (i % 8) * 54, y = 520 + Math.floor(i / 8) * 54; ctx.fillStyle = G; ctx.shadowColor = G; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x, y, 20, 0, TAU); ctx.fill(); } ctx.shadowBlur = 0;
  for (let i = 0; i < Math.round(m1 * u); i++) { const x = 110 + (i % 7) * 54, y = 520 + Math.floor(i / 7) * 54; ctx.fillStyle = '#8A7A8A'; ctx.beginPath(); ctx.arc(x, y, 20, 0, TAU); ctx.fill(); }
  big(275, 1060, '≈ ' + m1, R, 90, 400); big(810, 1060, '≈ ' + m2, M, 90, 400);
  if (u >= 1) { firework(820, 300, a + 2.3, t, C.gold); firework(960, 420, a + 2.6, t, C.mint); }
  figure(275, 1680, 115, POSE.sad(t), A); figure(810, 1680, 115, POSE.cheer(t), { ...B, dir: -1 });
  tag(275, 1260, '1 · 2,000 / DAY', R, 1); tag(810, 1180, '2 · 10,000 / DAY', M, 1);
  caption('SMALL STEPS. BIG YEAR.', 1790, fade(t, a + 1.8, S.s6, .25), '#fff', 54); caption('≈ 0.75 M PER STEP', 1870, fade(t, a + 1.8, S.s6, .25), 'rgba(255,255,255,.7)', 28);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 400, eo(seg(t, a + .2, a + .6)), G, 70);
  caption('HOW MANY STEPS', 520, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 50); caption('DID YOU DO TODAY?', 590, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 50);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.stand(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.walk(t * 5), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'ELEVATOR', R, k); tag(830, 850, 'STAIRS', M, k);
  chip(250, 770, '2,000 STEPS', eo(seg(t, a + .6, a + 1.0)), R, 30); chip(830, 750, '10,000 STEPS', eo(seg(t, a + .8, a + 1.2)), M, 30);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); for (let i = 0; i < 8; i++) ev(.4 + i * .33, 'step'); ev(1.4, 'pop');
for (let i = 0; i < 14; i++) ev(S.s2 + .3 + i * .33, 'step'); ev(S.s2 + .4, 'alarm', { until: S.s2 + .7 });
for (let i = 0; i < 12; i++) ev(S.s3 + .3 + i * .4, 'step'); ev(S.s3 + 2, 'tap');
ev(S.s4 + .1, 'hit'); for (let i = 0; i < 3; i++) ev(S.s4 + .5 + i * .9, 'pop'); ev(S.s4 + 1.4, 'rise');
ev(S.s5 + .1, 'hit'); for (let i = 0; i < 10; i++) ev(S.s5 + .4 + i * .18, 'coin'); ev(S.s5 + 2.3, 'win'); ev(S.s5 + 2.6, 'pop');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
