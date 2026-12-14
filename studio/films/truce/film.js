// Wordless history reel: Christmas truce, 24–25 Dec 1914 (IWM): carols and lanterns/small trees on the German parapet, men meet in No-Man's Land, swap gifts, bury the dead, some play impromptu football; meetings dwindle after Boxing Day. 1 · STAYS IN THE TRENCH vs 2 · WALKS OUT FIRST.
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, vignette, grain, spotlight, boot, qcard, xmasTree, bubble, snow, calendarPage } from '../stick-common/stick.js';
import { dim, ground, divider, big, hud, flashCut } from '../stick-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.4, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const A = { col: '#FFD0D4', glow: C.red }, B = { col: '#D6FFEF', glow: C.mint }, E = { col: '#FFF0C8', glow: C.orange }, R = C.red, M = C.mint, G = C.gold;
function field(t, frost = .6) { nightSky(t, '#05070F', '#0E1428'); ctx.fillStyle = 'rgba(240,246,255,.9)'; ctx.beginPath(); ctx.arc(820, 300, 40, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(0, 1150, 0, H); g.addColorStop(0, '#2A2E3A'); g.addColorStop(1, '#14161E'); ctx.fillStyle = g; ctx.fillRect(-60, 1150, W + 120, H);
  ctx.fillStyle = `rgba(220,230,245,${.12 * frost})`; for (let i = 0; i < 160; i++) ctx.fillRect(hash(i) * W, 1150 + hash(i * 3) * 770, 3, 2);
  // barbed wire posts (no weapons)
  ctx.strokeStyle = '#4A505E'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { const x = 90 + i * 180; ctx.beginPath(); ctx.moveTo(x, 1300); ctx.lineTo(x, 1220); ctx.stroke(); } ctx.beginPath(); for (let x = 60; x < 1040; x += 20) ctx.lineTo(x, 1240 + 6 * Math.sin(x / 9)); ctx.stroke(); }
function trench(y, col = '#3A3028', top = true) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-60, y); for (let x = -60; x <= W + 60; x += 40) ctx.lineTo(x, y - 18 - 10 * hash(x)); ctx.lineTo(W + 60, y + 60); ctx.lineTo(-60, y + 60); ctx.closePath(); ctx.fill(); for (let i = 0; i < 14; i++) { ctx.fillStyle = '#5A4A36'; ctx.beginPath(); ctx.roundRect(i * 80 - 10, y - 30 - 6 * hash(i), 70, 30, 10); ctx.fill(); } }
function lantern(x, y, t) { const g = ctx.createRadialGradient(x, y, 2, x, y, 90); g.addColorStop(0, 'rgba(255,210,120,.7)'); g.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - 90, y - 90, 180, 180); ctx.fillStyle = '#FFE7A8'; ctx.fillRect(x - 8, y - 12, 16, 22); }
function notes(t, x, y, k = 1) { if (k <= 0) return; ctx.save(); ctx.fillStyle = `rgba(255,231,168,${k})`; ctx.font = '900 54px Montserrat'; for (let i = 0; i < 5; i++) { const u = (t * .35 + i / 5) % 1; ctx.globalAlpha = k * (1 - u); ctx.fillText(i % 2 ? '♪' : '♫', x + 60 * Math.sin(i * 2 + u * 4), y - u * 360); } ctx.restore(); }
function ball(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#F2EEE6'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(0, 0, 22 * s, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(0, 0, 8 * s, 0, TAU); ctx.fill(); ctx.restore(); }
// S1 — HOOK: two trenches, Christmas Eve
function s1(t) {
  field(t); trench(1150, '#2E2620'); for (let i = 0; i < 4; i++) lantern(180 + i * 240, 1110, t); xmasTree(540, 1130, 200, t, 1); trench(1760, '#3A3028');
  qcard('DEC 24, 1914. TWO ENEMY TRENCHES.', 300, 1, G, 46); chip(540, 420, 'WHAT HAPPENED NEXT? GUESS ↓', eo(seg(t, 0, .3)), '#fff', 34);
  figure(300, 1800, 110, POSE.stand(t), A); figure(780, 1800, 110, POSE.stand(t + 1), { ...B, dir: -1 });
  tag(300, 1360, '1 · STAYS', R, eo(seg(t, .2, .5))); tag(780, 1360, '2 · WALKS OUT', M, eo(seg(t, .4, .7)));
  caption('TRUE STORY · WESTERN FRONT', 1880, fade(t, 1.2, S.s2, .25), '#fff', 40);
}
// S2 — singing from the other side
function s2(t) {
  const a = S.s2; field(t); trench(1150, '#2E2620'); for (let i = 0; i < 4; i++) lantern(180 + i * 240, 1110, t); xmasTree(300, 1130, 220, t, 1); xmasTree(800, 1130, 180, t, 1); notes(t, 540, 1050, eo(seg(t, a + .3, a + 1))); trench(1760, '#3A3028');
  figure(300, 1800, 110, POSE.stand(t), A); figure(780, 1800, 110, POSE.stand(t), { ...B, dir: -1 }); tag(300, 1360, '1', R, 1); tag(780, 1360, '2', M, 1);
  chip(540, 520, 'LANTERNS · SMALL TREES · CAROLS', eo(seg(t, a + .8, a + 1.1)), G, 32);
  caption('THEY HEARD SINGING.', 1880, fade(t, a + .4, S.s3, .25), '#fff', 50);
}
// S3 — one man climbs out, hands empty
function s3(t) {
  const a = S.s3, u = eo(seg(t, a + .4, a + 3.6)); field(t); trench(1150, '#2E2620'); for (let i = 0; i < 4; i++) lantern(180 + i * 240, 1110, t); trench(1760, '#3A3028');
  figure(300, 1800, 110, POSE.sad(t), A); const y = lerp(1800, 1560, u); figure(780, y, 110, u < 1 ? POSE.walk(t * 4) : POSE.cheer(t * .3), { ...B, dir: -1 }); tag(300, 1360, '1 · STAYS', R, 1); tag(780, y - 430, '2 · FIRST STEP', M, 1);
  const v = eo(seg(t, a + 3, a + 4.6)); if (v > 0) figure(560, lerp(1150, 1400, v), 95, POSE.walk(t * 4), E);
  caption("NO-MAN'S LAND.", 1880, fade(t, a + .4, S.s4, .25), '#fff', 52);
}
// S4 — meeting, gifts, handshake
function s4(t) {
  const a = S.s4; field(t); spotlight(540, 0, 1700, 420, .1, '255,230,170'); trench(1150, '#2E2620'); for (let i = 0; i < 4; i++) lantern(180 + i * 240, 1110, t); snow(t, 60, .5);
  const k = eo(seg(t, a + .4, a + 1)); figure(400, 1700, 120, POSE.give(k), B); figure(680, 1700, 120, POSE.give(k), { ...E, dir: -1 });
  ctx.fillStyle = '#C8683A'; ctx.fillRect(520, 1320, 40, 30); chip(540, 1240, 'GIFTS', k, G, 30);
  figure(160, 1700, 100, POSE.stand(t), { ...A, alpha: .6 }); figure(930, 1700, 100, POSE.stand(t + 2), { ...E, dir: -1, alpha: .7 });
  tag(400, 1260, '2', M, 1); qcard('DEC 25: ENEMIES SHAKE HANDS', 300, eo(seg(t, a + .2, a + .5)), M, 46);
  chip(540, 440, 'CAROLS · PHOTOS · GIFTS', eo(seg(t, a + 1.4, a + 1.7)), '#fff', 32);
  caption('NOBODY ORDERED IT.', 1860, fade(t, a + 1.6, S.s5, .25), '#fff', 52);
}
// S5 — football, then the war goes on
function s5(t) {
  const a = S.s5, u = seg(t, a, S.s6); field(t, .8); trench(1150, '#2E2620');
  const end = u > .62; if (!end) { const bx = 540 + 340 * Math.sin(t * 2.4), by = 1640 - 160 * Math.abs(Math.sin(t * 4.8)); ball(bx, by); for (let i = 0; i < 4; i++) { const x = 160 + i * 250 + 40 * Math.sin(t * 2 + i); figure(x, 1720, 105, POSE.run(t * 9 + i, .6), i % 2 ? E : B); } qcard('SOME EVEN PLAYED FOOTBALL', 300, 1, G, 48); }
  else { dim(.4); calendarPage(540, 700, 'DECEMBER', '26', C.red, 1.4); qcard('AFTER BOXING DAY…', 300, 1, R, 50); figure(300, 1720, 110, POSE.sad(t), A); figure(780, 1720, 110, POSE.sad(t), { ...B, dir: -1 }); caption('THE WAR WENT ON UNTIL 1918.', 1840, fade(t, a + 3.4, S.s6, .25), '#fff', 50); }
}
// S6 — choice
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 400, eo(seg(t, a + .2, a + .6)), G, 70);
  caption('WOULD YOU STEP OUT FIRST?', 520, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 46); caption('ON CHRISTMAS 1914?', 590, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.stand(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.give(.8), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'STAYS', R, k); tag(830, 850, 'WALKS OUT', M, k);
  chip(250, 770, 'SAFE', eo(seg(t, a + .6, a + 1.0)), R, 30); chip(830, 750, 'FIRST STEP', eo(seg(t, a + .8, a + 1.2)), M, 30);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(1.2, 'pop');
for (let i = 0; i < 8; i++) ev(S.s2 + .4 + i * .55, 'tap'); ev(S.s2 + .8, 'pop');
for (let i = 0; i < 6; i++) ev(S.s3 + .5 + i * .5, 'step'); ev(S.s3 + 3.6, 'tag');
ev(S.s4 + .2, 'hit'); ev(S.s4 + 1, 'win'); ev(S.s4 + 1.4, 'pop');
for (let i = 0; i < 8; i++) ev(S.s5 + .3 + i * .4, 'tap'); ev(S.s5 + 3.2, 'hit'); ev(S.s5 + 3.4, 'buzz');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
