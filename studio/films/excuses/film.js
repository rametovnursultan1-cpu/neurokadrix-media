// Wordless reel: EXCUSES vs RESULTS · winter park pull-up bar → excuses pile up → 90 days split → DAY 365 mountain summit → choice
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, mix, figure, tag, caption, chip, fade, nightSky, room, vignette, grain, boot, snow, pullBar } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.4, s3: 10.4, s4: 16.6, s5: 23.4 }, DUR = 30.0;
const EX = '#B79CFF', EXC = '#DCD0FF', RS = C.sky;
const repsAt = d => Math.round(1 + 14 * Math.pow((d - 1) / 89, .8)); // DAY 1 → 1 pull-up, DAY 90 → 15
function pines(t, y0, a = 1) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 14; i++) { const x = i * 85 - 40 + 30 * hash(i), h = 220 + 200 * hash(i * 3); ctx.fillStyle = i % 2 ? '#162238' : '#1B2A44'; ctx.beginPath(); ctx.moveTo(x, y0 - h); ctx.lineTo(x - 70, y0); ctx.lineTo(x + 70, y0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(235,242,255,.55)'; ctx.beginPath(); ctx.moveTo(x, y0 - h); ctx.lineTo(x - 22, y0 - h + 70); ctx.lineTo(x + 22, y0 - h + 70); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function park(t, gy = 1640) { const g = ctx.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, '#0B1430'); g.addColorStop(1, '#2A3A66'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120);
  pines(t, gy - 60, .9); const gg = ctx.createLinearGradient(0, gy - 60, 0, H); gg.addColorStop(0, '#C9D6F0'); gg.addColorStop(1, '#6F80A8'); ctx.fillStyle = gg; ctx.fillRect(-60, gy - 60, W + 120, H); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-60, gy - 60, W + 120, 6); }
// draws a figure hanging from a bar at (bx, by); u = 0 hang .. 1 chin over bar
function hangAt(bx, by, s, u, o = {}) { const p = POSE.hang(u); const probe = figure(0, 0, s, p, { ...o, alpha: 0 }); const dx = bx - (probe.handF[0] + probe.handB[0]) / 2, dy = by - (probe.handF[1] + probe.handB[1]) / 2; ctx.save(); ctx.shadowBlur = 0; ctx.restore(); return figure(dx, dy, s, p, o); }
const rep = (t, per) => { const ph = (t % per) / per; return ph < .5 ? eio(ph * 2) : eio(2 - ph * 2); };
// S1 — same bar, same cold
function s1(t) {
  park(t); snow(t, 110, .8);
  pullBar(700, 1060, 300, 520);
  const e = figure(300, 1640, 150, POSE.stand(t), { col: EXC, glow: EX }), r = figure(700, 1640, 150, POSE.stand(t + 1), { dir: -1, glow: RS });
  tag(e.head[0], e.head[1] - 60, 'EXCUSES', EX, eo(seg(t, .4, .7))); tag(r.head[0], r.head[1] - 60, 'RESULTS', RS, eo(seg(t, .7, 1.0)));
  chip(540, 300, '−15°C · 06:30', fade(t, .1, S.s2, .25), '#fff', 40);
  caption('SAME BAR.', 1740, fade(t, 1.4, S.s2, .25), '#0B1430', 64); caption('SAME COLD.', 1830, fade(t, 2.2, S.s2, .25), '#0B1430', 64);
}
// S2 — DAY 1: results struggles one rep; excuses pile up and he walks home
function s2(t) {
  const a = S.s2; park(t); snow(t, 120, .8); pullBar(700, 1060, 300, 520);
  const hang = seg(t, a + .2, a + .8); let r;
  if (hang < 1) r = figure(700, 1640, 150, mix(POSE.stand(t), POSE.hang(0), hang), { glow: RS });
  else { const u = clamp((t - a - .9) / 2.2); const lift = u < .7 ? eio(u / .7) : 1 - eio((u - .7) / .3) * .0; r = hangAt(700, 1060, 150, t < a + 3.1 ? eio(clamp((t - a - .9) / 1.6)) : 1 - eio(seg(t, a + 3.4, a + 4.2)), { glow: RS, sweat: true, time: t }); }
  tag(860, 980, 'RESULTS', RS, 1);
  const done = t > a + 2.5; chip(700, 1760, 'PULL-UPS: ' + (done ? 1 : 0), fade(t, a + .9, S.s3, .2), RS, 40);
  const leave = seg(t, a + 4.2, S.s3 - .2); const e = figure(lerp(280, -160, leave), 1640, 150, leave > 0 ? POSE.walk(t * 8) : POSE.stand(t), { col: EXC, glow: EX, dir: leave > 0 ? -1 : 1 });
  tag(Math.max(e.head[0], 140), e.head[1] - 60, 'EXCUSES', EX, 1 - seg(t, a + 5.0, a + 5.4));
  ['"TOO COLD"', '"NO TIME"', '"START MONDAY"'].forEach((s, i) => chip(270 + (i === 2 ? 30 : 0), 700 + i * 105, s, eo(seg(t, a + .6 + i * 1.1, a + .9 + i * 1.1)) * (1 - seg(t, a + 4.6, a + 5.0)), EX, 34));
  chip(540, 300, 'DAY 1', fade(t, a, S.s3, .2), '#fff', 44);
}
// S3 — 90 days in split screen: couch vs bar
function s3(t) {
  const a = S.s3, u = seg(t, a + .3, S.s4 - .6), day = Math.max(1, Math.round(1 + 89 * eio(u)));
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); room(t, { wx: 1200 }); ctx.fillStyle = '#3A2F3F'; ctx.beginPath(); ctx.roundRect(60, 1310, 420, 110, 20); ctx.fill(); ctx.fillStyle = '#4A3C50'; ctx.beginPath(); ctx.roundRect(60, 1180, 420, 140, 20); ctx.fill();
  const tv = .5 + .5 * Math.sin(t * 13); ctx.fillStyle = `rgba(124,200,255,${.06 + .05 * tv})`; ctx.fillRect(0, 0, 540, H);
  const e = figure(260, 1430, 110, POSE.phone(t), { col: EXC, glow: EX }); ctx.fillStyle = '#9FD4FF'; ctx.shadowColor = '#9FD4FF'; ctx.shadowBlur = 20; ctx.fillRect(e.handF[0] - 9, e.handF[1] - 26, 20, 32); ctx.shadowBlur = 0;
  tag(270, 1000, 'EXCUSES', EX, 1);
  const ex = ['"TOO TIRED"', '"AFTER NEW YEAR"', '"TOMORROW"', '"IT\'S DARK"'], k = Math.floor((t - a) / 1.5) % 4, ph = ((t - a) % 1.5) / 1.5;
  chip(270, 760, ex[k], eo(seg(ph, 0, .15)) * (1 - seg(ph, .85, 1)), EX, 30);
  chip(270, 1760, 'PULL-UPS: 0', 1, EX, 34);
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); park(t); snow(t, 70, .8); pullBar(810, 1060, 260, 520);
  const per = lerp(1.3, .7, u); hangAt(810, 1060, 120, rep(t - a, per), { glow: RS, sweat: true, time: t * 2 }); tag(810, 830, 'RESULTS', RS, 1);
  chip(810, 1760, 'PULL-UPS: ' + repsAt(day), 1, RS, 34);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = .5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1680); ctx.stroke(); ctx.restore();
  chip(540, 300, 'DAY ' + day, 1, '#fff', 46);
}
// S4 — DAY 365: results climbs to the summit at sunrise; excuses stays at the bottom
const slopeY = x => 1700 - (x - 40) * (900 / 720);
function mountain(t, sun) {
  const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, lerp(0, 1, sun) > .5 ? '#2B2450' : '#0B1430'); g.addColorStop(1, `rgb(${Math.round(lerp(40, 255, sun))},${Math.round(lerp(50, 150, sun))},${Math.round(lerp(90, 90, sun))})`); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120);
  const sg = ctx.createRadialGradient(820, 820, 10, 820, 820, 520); sg.addColorStop(0, `rgba(255,200,110,${.9 * sun})`); sg.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = `rgba(255,214,140,${sun})`; ctx.beginPath(); ctx.arc(900, 860 - 120 * sun, 70, 0, TAU); ctx.fill();
  ctx.fillStyle = '#1A2440'; ctx.beginPath(); ctx.moveTo(-60, 1300); ctx.lineTo(200, 1000); ctx.lineTo(420, 1250); ctx.lineTo(W + 60, 1100); ctx.lineTo(W + 60, H); ctx.lineTo(-60, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#24335A'; ctx.beginPath(); ctx.moveTo(-60, 1760); ctx.lineTo(40, 1700); ctx.lineTo(760, 800); ctx.lineTo(W + 60, 1500); ctx.lineTo(W + 60, H + 60); ctx.lineTo(-60, H + 60); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E8EEFA'; ctx.beginPath(); ctx.moveTo(760, 800); ctx.lineTo(600, 1000); ctx.lineTo(660, 980); ctx.lineTo(700, 1030); ctx.lineTo(760, 970); ctx.lineTo(820, 1020); ctx.lineTo(880, 960); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,140,.55)'; ctx.lineWidth = 4; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.moveTo(40, 1700); ctx.lineTo(760, 800); ctx.stroke(); ctx.setLineDash([]);
}
function s4(t) {
  const a = S.s4, climb = seg(t, a + .6, a + 5.0), sun = eo(seg(t, a + 3.5, a + 5.4));
  mountain(t, sun); snow(t, 70, .6, .25);
  const x = lerp(250, 750, eio(climb)), top = climb >= 1;
  const r = figure(x, slopeY(x) + 6, 95, top ? POSE.cheer(t) : POSE.climb(t * 7), { glow: top ? C.gold : RS, blur: top ? 70 : undefined }); tag(r.head[0], r.head[1] - 50, 'RESULTS', RS, .85);
  if (top) { const f = eo(seg(t, a + 5.0, a + 5.5)); ctx.strokeStyle = '#ddd'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(800, 800); ctx.lineTo(800, 800 - 160 * f); ctx.stroke(); ctx.fillStyle = C.orange; ctx.shadowColor = C.orange; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(800, 800 - 160 * f); ctx.lineTo(800 + 90 * f, 800 - 135 * f); ctx.lineTo(800, 800 - 110 * f); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; }
  const e = figure(110, 1612, 95, t > a + 2.0 ? POSE.slump(t) : POSE.stand(t), { col: EXC, glow: EX }); tag(e.head[0] + 20, e.head[1] - 50, 'EXCUSES', EX, .85);
  chip(540, 300, 'DAY 365', fade(t, a, S.s5, .2), C.gold, 46);
  caption('THE MOUNTAIN', 470, fade(t, a + .4, a + 3.4, .25), '#fff', 66); caption('DOESN\'T CARE.', 550, fade(t, a + .9, a + 3.4, .25), '#fff', 66);
  caption('ABOUT EXCUSES.', 1840, fade(t, a + 1.6, a + 3.4, .25), EXC, 56);
  vignette(.4);
}
// S5 — the choice
function s5(t) {
  const a = S.s5; nightSky(t, '#07080E', '#0E1220'); snow(t, 60, .35);
  caption('YOU CAN HAVE EXCUSES', 400, eo(seg(t, a + .2, a + .6)), EXC, 60); caption('OR RESULTS.', 490, eo(seg(t, a + .9, a + 1.3)), RS, 66); caption('NOT BOTH.', 600, eo(seg(t, a + 1.5, a + 1.9)), C.gold, 72);
  const k = eo(seg(t, a + 2.0, a + 2.5));
  const e = figure(310, 1450, 140, POSE.slump(t), { col: EXC, glow: EX, alpha: k }); const r = figure(770, 1450, 140, POSE.stand(t), { alpha: k, glow: RS, dir: -1 });
  tag(e.head[0], e.head[1] - 60, 'EXCUSES', EX, k); tag(r.head[0], r.head[1] - 60, 'RESULTS', RS, k);
  chip(310, 1580, '1', k, EX, 70); chip(770, 1580, '2', k, RS, 70);
  caption('WHICH ONE ARE YOU?', 850, eo(seg(t, a + 2.7, a + 3.1)), C.gold, 70);
  caption('COMMENT 1 OR 2 ↓', 1740, eo(seg(t, a + 3.4, a + 3.8)), '#fff', 52);
  const fo = seg(t, DUR - .6, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); }
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else s5(t);
  for (const x of [S.s2, S.s3, S.s4, S.s5]) flashCut(t, x - .12);
  grain(t, .04);
  const f = 1 - seg(t, 0, .2); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(.4, 'tag'); ev(.7, 'tag'); ev(1.4, 'hit'); ev(2.2, 'hit');
ev(S.s2 + .2, 'rise'); ev(S.s2 + 2.5, 'clank'); [0, 1, 2].forEach(i => ev(S.s2 + .6 + i * 1.1, 'buzz')); for (let k = 0; k < 4; k++) ev(S.s2 + 4.3 + k * .35, 'step');
ev(S.s3, 'build'); for (let k = 0; k < 10; k++) ev(S.s3 + .6 + k * .6, 'pop'); for (let k = 0; k < 4; k++) ev(S.s3 + k * 1.5, 'buzz');
for (let k = 0; k < 10; k++) ev(S.s4 + .7 + k * .45, 'step'); ev(S.s4 + 5.0, 'win');
[S.s2, S.s3, S.s4, S.s5].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s5, 'end'); ev(S.s5 + .2, 'hit'); ev(S.s5 + .9, 'hit'); ev(S.s5 + 1.5, 'hit'); ev(S.s5 + 2.7, 'hit'); ev(S.s5 + 3.4, 'tag');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
