// Wordless reel: "I'LL START IN JANUARY" vs "STARTING TODAY" · Dec 2026 → Dec 2027 · month-labelled year (trend "I feel like I haven't done much this year")
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, road, vignette, grain, spotlight, boot, snow, room, sofa, gym, barbell, phoneGlow, stadium, finishLine, qcard } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.2, s3: 9.4, s4: 17.6, s4b: 20.6, s5: 23.6, s6: 26.8 }, DUR = 31.8;
const JA = '#C08CFF', JAC = '#EBDDFF', TD = C.orange, TDC = '#FFE6C2', GOLD = C.gold;
// Longest run by month (beginner → marathon in 12 months); excuses each month for the other one
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const KM = [3, 5, 7, 10, 12, 15, 18, 21.1, 25, 30, 35, 42.2];
const EXC = ['', 'NEXT MONDAY', 'TOO BUSY', 'AFTER MY BIRTHDAY', 'IT\'S RAINING', 'TOO HOT', 'VACATION', 'TOO HOT', 'NEXT MONTH', 'TOO DARK', 'TOO COLD', 'AFTER NEW YEAR'];
const SEASON = ['#E8EEF8', '#E8EEF8', '#7ED957', '#7ED957', '#5CC24A', '#3FA34D', '#3FA34D', '#3FA34D', '#FFB03B', '#FF8A3B', '#C2703B', '#E8EEF8'];
console.log('KM', KM.join(','), 'MONTHS', KM.length);
const kmTxt = v => (Math.round(v * 10) / 10).toString().replace(/\.0$/, '') + ' KM';
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function ground(y = 1660, c1 = '#20232F') { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider(k = 1) { ctx.save(); ctx.globalAlpha = .35 * k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function bigNum(x, y, v, col, px = 64) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let s = px; while (ctx.measureText(v).width > 480 && s > 24) { s -= 2; ctx.font = `900 ${s}px Montserrat`; } ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillText(v, x, y); ctx.restore(); }
function clipHalf(left, fn) { ctx.save(); ctx.beginPath(); ctx.rect(left ? 0 : 540, 0, 540, H); ctx.clip(); fn(); ctx.restore(); }
function couch(t, x, k = 1) { // sofa + seated phone hero; returns figure
  sofa(x, 1660); const f = figure(x - 20, 1630, 125, POSE.phone(t), { col: JAC, glow: JA, alpha: k }); phoneGlow(f.handF[0], f.handF[1] - 10, .9 * k); return f; }
function park(t, x0, x1, cam, season) { // running path with seasonal trees
  const g = ctx.createLinearGradient(0, 0, 0, 1660); g.addColorStop(0, '#0E1430'); g.addColorStop(1, season === SEASON[0] ? '#3A4A6A' : '#2A3A5A'); ctx.fillStyle = g; ctx.fillRect(x0, 0, x1 - x0, 1700);
  for (let i = -1; i < 7; i++) { const x = x0 + ((i * 150 - cam) % 1050 + 1050) % 1050 - 100, h = 260 + 80 * hash(i + 3); ctx.fillStyle = '#2A2230'; ctx.fillRect(x - 8, 1660 - h, 16, h); ctx.fillStyle = season; ctx.globalAlpha = .75; ctx.beginPath(); ctx.arc(x, 1660 - h, 80 + 20 * hash(i), 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.fillStyle = season === SEASON[0] ? '#5A6680' : '#2B2F3D'; ctx.fillRect(x0, 1660, x1 - x0, 260); ctx.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 6; i++) { const x = x0 + ((i * 120 - cam * 1.4) % 720 + 720) % 720 - 60; ctx.fillRect(x, 1740, 60, 8); } }
// S1 — HOOK (question from frame 0)
function s1(t) {
  clipHalf(true, () => { room(t); ctx.fillStyle = 'rgba(192,140,255,.05)'; ctx.fillRect(0, 0, 540, H); });
  clipHalf(false, () => { nightSky(t, '#0A1022', '#1A2340'); city(t, 1660, 900, .8); ctx.fillStyle = '#5A6680'; ctx.fillRect(540, 1660, 540, 260); snow(t, 90, .7); });
  divider(.6);
  const a = couch(t, 280), b = figure(810, 1680, 140, t > 2.6 ? POSE.run(t * 9, .6) : POSE.stand(t), { dir: -1, col: TDC, glow: TD });
  qcard('START IN JANUARY... OR TODAY?', 300, 1, GOLD, 48);
  chip(540, 440, 'DEC 10, 2026', eo(seg(t, .6, 1.0)), '#fff', 34);
  tag(260, 1240, '1 · JANUARY', JA, eo(seg(t, .2, .5))); tag(810, 1120, '2 · TODAY', TD, eo(seg(t, .4, .7)));
  chip(270, 900, 'STARTING JAN 1', eo(seg(t, 1.2, 1.5)), JA, 32); chip(810, 900, 'FIRST RUN: 1 KM', eo(seg(t, 2.6, 2.9)), TD, 32);
  caption('SAME GOAL: A MARATHON.', 1800, fade(t, 1.6, S.s2, .25), '#fff', 54);
}
// S2 — January: day 1 at the gym → quits on day 4 · the other runs 3 km in the snow
function s2(t) {
  const a = S.s2, q = t > a + 2.6;
  clipHalf(true, () => { gym(t); ctx.fillStyle = 'rgba(192,140,255,.05)'; ctx.fillRect(0, 0, 540, H); });
  clipHalf(false, () => { nightSky(t, '#0A1022', '#1A2340'); city(t, 1660, 900 + (t - a) * 200, .8); ctx.fillStyle = '#5A6680'; ctx.fillRect(540, 1660, 540, 260); snow(t, 90, .7); });
  divider(.6); chip(540, 300, q ? 'JAN 4' : 'JAN 1', 1, GOLD, 46);
  if (!q) { const u = .5 + .5 * Math.sin((t - a) * 5); const f = figure(270, 1680, 130, POSE.squat(u), { col: JAC, glow: JA, sweat: true, time: t }); barbell(f.neck[0], f.neck[1] + 6, 380, 2); chip(270, 560, 'DAY 1 🔥', 1, JA, 40); }
  else { sofa(270, 1660); figure(250, 1630, 125, POSE.phone(t), { col: JAC, glow: JA }); chip(270, 560, 'TOO TIRED. QUIT.', eo(seg(t, a + 2.6, a + 2.9)), JA, 34); }
  tag(270, 1060, '1 · JANUARY', JA, 1);
  const r = figure(810, 1680, 135, POSE.run(t * 10, .85), { col: TDC, glow: TD }); tag(810, 1100, '2 · TODAY', TD, 1);
  chip(810, 560, 'LONGEST RUN', 1, '#fff', 28); bigNum(810, 650, kmTxt(lerp(1, KM[0], eo(seg(t, a + .5, a + 3)))), TD, 64);
  caption('DAY 4. MOST PEOPLE STOP HERE.', 1800, fade(t, a + 3.0, S.s3, .25), '#fff', 46);
}
// S3 — the year in months (Feb → Nov)
function s3(t) {
  const a = S.s3, u = seg(t, a, S.s4 - .2), mi = Math.min(10, 1 + Math.floor(u * 10)); // 1..10 = FEB..NOV
  clipHalf(true, () => { room(t); ctx.fillStyle = 'rgba(192,140,255,.05)'; ctx.fillRect(0, 0, 540, H); });
  clipHalf(false, () => { park(t, 540, 1080, (t - a) * 420, SEASON[mi]); if (mi >= 10) snow(t, 40, .5); });
  divider(.6);
  const mk = (u * 10) % 1; qcard(MON[mi] + ' 2027', 300, lerp(.85, 1, eo(seg(mk, 0, .25))), GOLD, 54);
  ctx.fillStyle = 'rgba(10,9,16,.82)'; ctx.beginPath(); ctx.roundRect(40, 490, 460, 360, 20); ctx.fill();
  couch(t, 280); tag(260, 1240, '1 · JANUARY', JA, 1);
  chip(270, 560, 'LONGEST RUN', 1, '#fff', 28); bigNum(270, 650, '0 KM', JA, 64);
  chip(270, 800, '"' + EXC[mi] + '"', eo(seg(mk, .05, .25)), JA, 30);
  const r = figure(810, 1680, 135, POSE.run(t * 10, .9), { col: TDC, glow: TD, sweat: mi >= 5 && mi <= 7, time: t }); tag(810, 1100, '2 · TODAY', TD, 1);
  chip(810, 560, 'LONGEST RUN', 1, '#fff', 28); bigNum(810, 650, kmTxt(KM[mi]), TD, 64);
  if (mi === 7) chip(810, 800, 'HALF MARATHON ✓', 1, GOLD, 30);
  caption('12 MONTHS. ONE CHOICE A DAY.', 1800, fade(t, a + .3, S.s4, .25), '#fff', 48);
}
// S4 — December 2027: the marathon finish
function s4(t) {
  const a = S.s4; stadium(t, { cheer: true }); finishLine(700, 960, 1700);
  const x = lerp(200, 900, eo(seg(t, a, a + 1.6))), done = t > a + 1.6;
  const r = figure(x, 1660, 160, done ? POSE.cheer(t) : POSE.run(t * 11, 1), { col: TDC, glow: TD }); tag(r.head[0], r.head[1] - (done ? 180 : 80), '2 · TODAY', TD, 1);
  qcard('DEC 2027 · MARATHON', 300, 1, GOLD, 50); chip(540, 440, kmTxt(KM[11]) + ' ✓', eo(seg(t, a + 1.6, a + 1.9)), TD, 48);
  if (done) for (let i = 0; i < 60; i++) { const u = ((t - a - 1.6) * .6 + hash(i)) % 1; ctx.fillStyle = [C.gold, TD, C.mint, C.sky, C.red][i % 5]; ctx.fillRect(hash(i * 3) * W, u * 1600, 12, 18); }
  qcard('FINISHED.', 1790, fade(t, a + 1.8, S.s4b, .25), '#fff', 60);
}
function s4b(t) {
  const a = S.s4b; room(t, { wx: 640 }); ctx.fillStyle = 'rgba(192,140,255,.06)'; ctx.fillRect(0, 0, W, H); snow(t, 30, .3);
  const f = couch(t, 420); tag(400, 1240, '1 · JANUARY', JA, 1);
  qcard('DEC 2027', 300, 1, GOLD, 50); chip(540, 960, 'LONGEST RUN: 0 KM', eo(seg(t, a + .3, a + .6)), JA, 36);
  caption('"STARTING IN JANUARY."', 1800, eo(seg(t, a + .8, a + 1.2)), JA, 58);
}
// S5 — the bill
function s5(t) {
  const a = S.s5; nightSky(t, '#0A0B14', '#120E1C'); spotlight(270, 0, 1660, 260, .12, '210,170,255'); spotlight(810, 0, 1660, 260, .12, '255,200,140'); ground(); divider();
  const k1 = eo(seg(t, a + .2, a + .5)), k2 = eo(seg(t, a + .8, a + 1.1));
  chip(540, 300, 'SAME 365 DAYS', 1, GOLD, 44);
  chip(270, 500, 'MONTHS WAITED', k1, '#fff', 28); bigNum(270, 600, '12', JA, 90); chip(270, 740, 'LONGEST RUN', k2, '#fff', 28); bigNum(270, 840, '0 KM', JA, 72);
  chip(810, 500, 'MONTHS TRAINED', k1, '#fff', 28); bigNum(810, 600, '12', TD, 90); chip(810, 740, 'LONGEST RUN', k2, '#fff', 28); bigNum(810, 840, kmTxt(KM[11] * eo(seg(t, a + .8, a + 1.8))), TD, 72);
  figure(270, 1680, 130, POSE.sad(t), { col: JAC, glow: JA }); tag(270, 1120, '1 · JANUARY', JA, 1);
  figure(810, 1680, 130, POSE.cheer(t), { dir: -1, col: TDC, glow: TD }); tag(810, 1080, '2 · TODAY', TD, 1);
  caption('JANUARY NEVER CAME.', 1800, fade(t, a + 1.4, S.s6, .25), GOLD, 56);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '210,170,255'); spotlight(830, 0, 1460, 240, .1, '255,200,140');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), GOLD, 70);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 140, POSE.sad(t), { col: JAC, glow: JA, alpha: k }); figure(830, 1450, 140, POSE.run(t * 9, .5), { alpha: k, col: TDC, glow: TD, dir: -1 });
  tag(250, 890, 'JANUARY', JA, k); tag(830, 890, 'TODAY', TD, k);
  chip(250, 760, '"FROM JANUARY"', eo(seg(t, a + .6, a + 1.0)), JA, 30); chip(830, 760, 'STARTED TODAY', eo(seg(t, a + .8, a + 1.2)), TD, 30);
  chip(250, 1580, '1', k, JA, 70); chip(830, 1580, '2', k, TD, 70);
  caption('HOW MANY KM CAN YOU', 545, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46); caption('RUN TODAY? ___ KM', 615, eo(seg(t, a + 1.5, a + 1.9)), '#fff', 46);
  caption('COMMENT 1 OR 2 ↓', 1740, eo(seg(t, a + 1.0, a + 1.4)), '#fff', 52);
  const fo = seg(t, DUR - .6, DUR); if (fo > 0) dim(fo);
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; dim(1 - Math.abs(u * 2 - 1)); }
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s4b) s4(t); else if (t < S.s5) s4b(t); else if (t < S.s6) s5(t); else s6(t);
  for (const x of [S.s2, S.s3, S.s4, S.s4b, S.s5, S.s6]) flashCut(t, x - .12);
  vignette(.35); grain(t, .04);
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(.6, 'pop'); ev(1.2, 'pop'); ev(1.6, 'hit'); for (let i = 0; i < 6; i++) ev(2.6 + i * .28, 'step');
for (let i = 0; i < 4; i++) ev(S.s2 + .3 + i * .6, 'clank'); ev(S.s2 + 2.6, 'buzz'); for (let i = 0; i < 12; i++) ev(S.s2 + 2.6 + i * .22, 'step'); ev(S.s2 + 3.0, 'hit');
ev(S.s3, 'build'); for (let k = 0; k < 10; k++) { ev(S.s3 + k * .8, 'tap'); ev(S.s3 + .1 + k * .8, 'pop'); } for (let i = 0; i < 28; i++) ev(S.s3 + i * .29, 'step');
for (let i = 0; i < 6; i++) ev(S.s4 + i * .26, 'step'); ev(S.s4 + 1.6, 'win'); ev(S.s4 + 1.6, 'hit'); ev(S.s4 + 1.8, 'pop');
ev(S.s4b + .3, 'buzz'); ev(S.s4b + .8, 'hit');
ev(S.s5 + .2, 'hit'); ev(S.s5 + .8, 'rise'); ev(S.s5 + 1.4, 'hit');
[S.s2, S.s3, S.s4, S.s4b, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
