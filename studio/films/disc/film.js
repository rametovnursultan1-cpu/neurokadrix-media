// Wordless reel: MOTIVATION vs DISCIPLINE · glowing stickmen · rain city → 5 AM room → run → gym → stadium → choice
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, mix, figure, tag, caption, chip, fade, nightSky, city, rain, road, lamp, room, spotlight, stadium, finishLine, gym, barbell, vignette, grain, boot } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.2, s3: 9.0, s4: 14.6, s5: 19.8, s6: 26.4 }, DUR = 32.5;
const MOT = '#FFE1B5', MTAG = C.orange, DTAG = C.white;
const at = (a, b) => seg(currentT, a, b); let currentT = 0;
function dayChip(t, a, b, d0, d1, y = 300) { const k = fade(t, a, b, .25); if (!k) return; chip(540, y, 'DAY ' + Math.round(lerp(d0, d1, eio(seg(t, a + .3, b - .4)))), k, C.white, 40); }
// S1 — same street, same start
function s1(t) {
  nightSky(t); city(t, 1380, t * 20); road(t, 1380, t * 10); lamp(820, 1380, t, 560); rain(t);
  const zoom = lerp(1.12, 1, eo(seg(t, 0, 3))); ctx.save(); ctx.translate(540, 1300); ctx.scale(zoom, zoom); ctx.translate(-540, -1300);
  const m = figure(380, 1430, 150, POSE.stand(t), { col: MOT, glow: C.orange, dir: 1 }), d = figure(700, 1430, 150, POSE.stand(t + 1), { dir: -1 });
  tag(m.head[0], m.head[1] - 70, 'MOTIVATION', MTAG, eo(seg(t, .5, .9))); tag(d.head[0], d.head[1] - 70, 'DISCIPLINE', DTAG, eo(seg(t, .9, 1.3)));
  ctx.restore();
  caption('SAME DREAM.', 520, fade(t, 1.6, S.s2, .3)); caption('DIFFERENT HABITS.', 610, fade(t, 2.5, S.s2, .3), C.orange);
  dayChip(t, .2, S.s2, 1, 1);
}
// S2 — 05:00 alarm; motivation sleeps, discipline gets up
function bed(x, y) { ctx.fillStyle = '#2A2634'; ctx.fillRect(x - 230, y, 460, 60); ctx.fillRect(x - 230, y - 120, 30, 240); ctx.fillStyle = '#3A3550'; ctx.fillRect(x - 200, y - 26, 420, 34); ctx.fillStyle = '#CFCAE0'; ctx.beginPath(); ctx.roundRect(x - 195, y - 58, 110, 40, 16); ctx.fill(); }
function clock(x, y, t, ring) { const sh = ring ? Math.sin(t * 60) * 6 : 0; ctx.save(); ctx.translate(x + sh, y); ctx.fillStyle = '#0B0B10'; ctx.strokeStyle = '#333'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-110, -50, 220, 100, 14); ctx.fill(); ctx.stroke();
  ctx.font = '900 64px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.red; ctx.shadowColor = C.red; ctx.shadowBlur = ring ? 30 : 12; ctx.fillText('05:00', 0, 4); ctx.restore();
  if (ring) for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(255,59,78,${.6 - i * .18})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, 130 + i * 30 + (t * 120 % 30), -.8, .8); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 130 + i * 30 + (t * 120 % 30), Math.PI - .8, Math.PI + .8); ctx.stroke(); } }
function s2(t) {
  const a = S.s2; room(t, { wx: 650, wy: 380 }); rain(t, 50, .15);
  bed(300, 1420); bed(300, 1060);
  const ring = t > a + .8 && t < a + 2.6; clock(800, 1000, t, ring); chip(800, 1110, 'RAINING', fade(t, a + .5, S.s3, .2), C.sky, 26);
  // motivation sleeps on upper bed (hits snooze)
  const snooze = seg(t, a + 2.2, a + 2.6) * (1 - seg(t, a + 2.8, a + 3.2)); const mp = POSE.sleep(t); mp.aF = .2 + 2.2 * snooze;
  const m = figure(210, 1060 - 36 + 1.24 * 120, 120, mp, { col: MOT, glow: C.orange, dir: -1 });
  for (let i = 0; i < 3; i++) { const u = (t * .7 + i / 3) % 1; ctx.font = `900 ${30 + i * 8}px Montserrat`; ctx.fillStyle = `rgba(255,225,181,${1 - u})`; ctx.fillText('z', 120 + u * 60 + i * 14, 960 - u * 120 - i * 10); }
  tag(160, 860, 'MOTIVATION', MTAG, fade(t, a + .2, S.s3, .2));
  // discipline gets up and walks to the door
  const up = eio(seg(t, a + 2.0, a + 2.7)), walk = seg(t, a + 2.9, a + 4.8);
  let dp = mix(POSE.sleep(t), POSE.stand(t), up); let dx = lerp(210, 470, up), dy = lerp(1420 - 36 + 1.24 * 120, 1560, up);
  if (walk > 0) { dp = POSE.walk(t * 9); dx = lerp(470, 1180, walk); dy = 1560; }
  const d = figure(dx, dy, 120, dp, { dir: walk > 0 || up > .5 ? 1 : -1 });
  tag(d.head[0], Math.min(d.head[1], 1300) - 60, 'DISCIPLINE', DTAG, fade(t, a + .2, S.s3, .2));
  dayChip(t, a, S.s3, 14, 14);
  caption('05:00', 440, fade(t, a + .6, a + 2.0, .2), C.red, 72);
}
// S3 — run in the rain; motivation quits on a bench
function bench(x, y) { ctx.fillStyle = '#2B3142'; ctx.fillRect(x - 150, y - 110, 300, 20); ctx.fillRect(x - 150, y - 60, 300, 20); ctx.fillRect(x - 130, y - 60, 16, 60); ctx.fillRect(x + 114, y - 60, 16, 60); }
function s3(t) {
  const a = S.s3, cam = (t - a) * 520; nightSky(t, '#0B1022', '#18203A'); city(t, 1380, cam * .6); road(t, 1380, cam); lamp(((900 - cam * .9) % 1500 + 1500) % 1500 - 200, 1380, t, 560); rain(t, 180, .4, -.35);
  const d = figure(600, 1440, 140, POSE.run(t * 10.5), { sweat: true, time: t * 1.3 }); tag(d.head[0], d.head[1] - 60, 'DISCIPLINE', DTAG, 1);
  // motivation: runs with him, slows, drops back, sits on a bench with a phone
  const slow = seg(t, a + 1.2, a + 2.4), mx = lerp(380, 380 - 900, eio(seg(t, a + 2.2, a + 4.2)));
  if (t < a + 2.4) { const m = figure(380, 1440, 140, mix(POSE.run(t * 10.5 + 2), POSE.slump(t), slow), { col: MOT, glow: C.orange }); tag(m.head[0] - 60, m.head[1] - 130, 'MOTIVATION', MTAG, 1); }
  else { bench(mx + 40, 1440); const m = figure(mx, 1440, 140, POSE.phone(t), { col: MOT, glow: C.orange }); ctx.fillStyle = '#9FD4FF'; ctx.shadowColor = '#9FD4FF'; ctx.shadowBlur = 20; ctx.fillRect(m.handF[0] - 10, m.handF[1] - 30, 22, 36); ctx.shadowBlur = 0; tag(m.head[0], m.head[1] - 60, 'MOTIVATION', MTAG, 1); }
  dayChip(t, a, S.s4, 14, 120);
  caption('IT\'S RAINING.', 520, fade(t, a + .3, a + 2.4, .25)); caption('HE RUNS ANYWAY.', 520, fade(t, a + 2.6, S.s4 - .1, .25), C.white);
}
// S4 — gym: weights grow with the days
function s4(t) {
  const a = S.s4; gym(t); spotlight(540, 0, 1480, 380, .28);
  const u = (1 - Math.cos((t - a) * TAU / 1.7)) / 2, sq = POSE.squat(u * .9);
  const plates = 1 + Math.min(3, Math.floor((t - a) / 1.4));
  const d = figure(540, 1480, 150, sq, { dir: 1 });
  barbell(d.neck[0] - 8, d.neck[1] + 6, 640, plates);
  tag(d.head[0], d.head[1] - 120, 'DISCIPLINE', DTAG, 1);
  const kg = [40, 60, 80, 100][plates - 1]; chip(540, 1640, kg + ' KG', fade(t, a + .2, S.s5, .2), C.mint, 46);
  dayChip(t, a, S.s5, 120, 300, 300);
  // reflection in the mirror: motivation still scrolling (ghosted)
  ctx.save(); ctx.globalAlpha = .18; figure(900, 760, 70, POSE.phone(t), { col: MOT, glow: C.orange }); ctx.restore();
  caption('NO ONE IS WATCHING.', 520, fade(t, a + .5, S.s5 - .1, .25));
  vignette(.5);
}
// S5 — stadium final: motivation sprints first, discipline wins
function s5(t) {
  const a = S.s5; stadium(t, { cheer: t > a + 4.1 }); finishLine(930, 960, 1980);
  const go = t - a - .9; // start after "DAY 365"
  // lanes: motivation (back lane, y 1230), discipline (front lane, y 1560)
  let mx = 120, mp = POSE.stand(t); if (go > 0) { const sprint = clamp(go / 1.4); mx = 120 + 420 * eo(sprint); mp = go < 1.4 ? POSE.run(t * 13) : mix(POSE.run(t * 13), POSE.slump(t), seg(go, 1.4, 1.9)); }
  let dx = 120, dp = POSE.stand(t + 1); if (go > 0) { dx = 120 + 230 * go; if (dx >= 1010) dx = 1010; dp = dx < 1010 ? POSE.run(t * 11) : POSE.cheer(t); }
  if (dx >= 1010) { dp = POSE.cheer(t); }
  const m = figure(mx, 1230, 105, mp, { col: MOT, glow: C.orange, sweat: go > 1.4, time: t }); tag(m.head[0], m.head[1] - 50, 'MOTIVATION', MTAG, .85);
  const win = dx >= 930; const d = figure(Math.min(dx, 960), 1560, 140, win ? POSE.cheer(t) : dp, { glow: win ? C.gold : C.white, blur: win ? 90 : undefined }); tag(d.head[0], d.head[1] - 60, 'DISCIPLINE', DTAG, 1);
  if (win) { const tw = a + .9 + (930 - 120) / 230; for (let i = 0; i < 70; i++) { const u = t - tw; if (u < 0) break; const ang = hash(i) * TAU, v = 300 + 700 * hash(i * 3); ctx.fillStyle = [C.gold, C.white, C.orange, C.mint][i % 4]; ctx.save(); ctx.translate(960 + Math.cos(ang) * v * u * .6, 1300 + Math.sin(ang) * v * u * .5 + 600 * u * u); ctx.rotate(u * 7 + i); ctx.fillRect(-9, -4, 18, 8); ctx.restore(); }
    const f = Math.max(0, 1 - (t - tw) / .4); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f * .7})`; ctx.fillRect(0, 0, W, H); } }
  dayChip(t, a, S.s6, 365, 365, 300);
  caption('ONE YEAR LATER.', 460, fade(t, a + .1, a + 1.6, .2));
  vignette(.45);
}
// S6 — the choice
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); rain(t, 60, .15);
  caption('MOTIVATION STARTS.', 420, eo(seg(t, a + .2, a + .6)), MOT, 66); caption('DISCIPLINE FINISHES.', 520, eo(seg(t, a + 1.0, a + 1.4)), C.white, 66);
  const k = eo(seg(t, a + 1.8, a + 2.3));
  const m = figure(330, 1380, 140, POSE.slump(t), { col: MOT, glow: C.orange, alpha: k }); const d = figure(750, 1380, 140, POSE.stand(t), { alpha: k, glow: C.gold });
  tag(m.head[0], m.head[1] - 60, 'MOTIVATION', MTAG, k); tag(d.head[0], d.head[1] - 60, 'DISCIPLINE', DTAG, k);
  chip(330, 1520, '1', k, C.orange, 70); chip(750, 1520, '2', k, C.white, 70);
  caption('WHICH ONE ARE YOU?', 760, eo(seg(t, a + 2.6, a + 3.0)), C.gold, 70);
  caption('COMMENT 1 OR 2 ↓', 1700, eo(seg(t, a + 3.4, a + 3.8)), '#fff', 52);
  const f = seg(t, DUR - .6, DUR); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); }
function render(t) {
  currentT = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else if (t < S.s6) s5(t); else s6(t);
  for (const x of [S.s2, S.s3, S.s4, S.s5, S.s6]) flashCut(t, x - .12);
  grain(t, .04);
  const f = 1 - seg(t, 0, .2); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(0, 'rain', { until: S.s4 }); ev(S.s6, 'rain', { until: DUR });
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(.5, 'tag'); ev(.9, 'tag'); ev(1.6, 'hit'); ev(2.5, 'hit');
ev(S.s2 + .8, 'alarm', { until: S.s2 + 2.6 }); ev(S.s2 + 2.5, 'tap'); ev(S.s2 + 2.0, 'rise');
for (let k = 0; k < 4.5 * 1.67; k++) ev(S.s3 + k / 1.67, 'step');
for (let k = 0; k < 3; k++) ev(S.s4 + .85 + k * 1.7, 'clank');
[1.4, 2.8, 4.2].forEach(x => ev(S.s4 + x, 'tag'));
ev(S.s5 + .9, 'gun'); ev(S.s5 + .9 + (930 - 120) / 230, 'win');
ev(S.s3, 'build'); ev(S.s6, 'end'); ev(S.s6 + .2, 'hit'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 2.6, 'hit'); ev(S.s6 + 3.4, 'tag');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
