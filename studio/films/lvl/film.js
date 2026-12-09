// Wordless reel: LVL 99 IN GAME vs LVL 99 IN LIFE · same 24 hours · sofa + TV vs 05:00 run, gym, books · one year later
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, road, lamp, room, deskLamp, gym, barbell, vignette, grain, spotlight, boot, sofa, tv, hudBar, bookStack } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.2, s3: 9.8, s4: 16.0, s5: 21.6, s6: 25.4 }, DUR = 31.5;
const GM = '#8FA8FF', GMC = '#DCE4FF', PL = C.orange, PLC = '#FFE6C2';
// HUD values (fictional game-style stats; squat 40 → 100 kg over a year, books: 20 pages/day ÷ 300 pages → per year)
const BOOKS = Math.floor(20 * 365 / 300); console.log('BOOKS/YEAR', BOOKS);
function ground(y = 1640, c1 = '#22263A') { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, '#0E1018'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(-60, y, W + 120, 5); }
function pad(x, y, k = 1) { ctx.save(); ctx.fillStyle = '#1A1C26'; ctx.strokeStyle = GM; ctx.lineWidth = 3; ctx.shadowColor = GM; ctx.shadowBlur = 10 * k; ctx.beginPath(); ctx.roundRect(x - 34, y - 14, 68, 30, 12); ctx.fill(); ctx.stroke(); ctx.restore(); }
function xpPop(x, y, t, t0, txt = '+500 XP', col = C.gold) { const u = (t - t0) / 1.1; if (u < 0 || u > 1) return; ctx.save(); ctx.globalAlpha = 1 - u; ctx.font = '900 44px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillText(txt, x, y - u * 120); ctx.restore(); }
function hudBox(x, y, w, h, k = 1, col = '#fff') { ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = 'rgba(8,9,14,.82)'; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 14); ctx.fill(); ctx.stroke(); ctx.restore(); }
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
// S1 — hook: same 24 hours, LVL 1 both
function s1(t) {
  nightSky(t, '#0A0D1A', '#161B2E'); city(t, 1640, t * 12, .8); ground(); spotlight(300, 0, 1560, 240, .16, '170,190,255'); spotlight(780, 0, 1560, 240, .16, '255,200,140');
  const a = figure(300, 1660, 160, POSE.stand(t), { col: GMC, glow: GM }), b = figure(780, 1660, 160, POSE.stand(t + 1), { dir: -1, col: PLC, glow: PL });
  pad(a.handF[0], a.handF[1]);
  tag(a.head[0], a.head[1] - 70, 'GAMER', GM, eo(seg(t, .3, .6))); tag(b.head[0], b.head[1] - 70, 'PLAYER', PL, eo(seg(t, .5, .8)));
  hudBar(110, 720, 380, 'LVL', 1, GM, eo(seg(t, .8, 1.1))); hudBar(590, 720, 380, 'LVL', 1, PL, eo(seg(t, 1.0, 1.3)));
  chip(540, 300, 'NEW GAME · DAY 1', fade(t, .1, S.s2, .25), C.gold, 42);
  caption('SAME 24 HOURS.', 1760, fade(t, 1.4, S.s2, .25)); caption('TWO DIFFERENT GAMES.', 1850, fade(t, 2.2, S.s2, .25), C.gold, 56);
}
// S2 — gamer levels up on the sofa at 3 AM
function s2(t) {
  const a = S.s2, u = seg(t, a + .3, S.s3 - .3), lvl = Math.round(lerp(12, 64, u));
  ctx.fillStyle = '#0B0C14'; ctx.fillRect(-60, -60, W + 120, H + 120); ctx.fillStyle = '#12131D'; ctx.fillRect(-60, 1540, W + 120, 500);
  ctx.fillStyle = 'rgba(80,140,255,.08)'; ctx.beginPath(); ctx.ellipse(560, 1700, 460, 70, 0, 0, TAU); ctx.fill(); // rug lit by tv
  tv(800, 900, 400, 240, t, '#4F8CFF', 1);
  ctx.save(); ctx.font = '900 44px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.shadowColor = GM; ctx.shadowBlur = 18; ctx.fillText('LVL ' + lvl, 800, 830); ctx.restore();
  sofa(300, 1580); const g = figure(290, 1550, 150, POSE.game(t), { col: GMC, glow: GM }); pad(g.handF[0] + 10, g.handF[1] - 6, 1.5);
  tag(g.head[0], g.head[1] - 70, 'GAMER', GM, 1);
  for (let i = 0; i < 6; i++) xpPop(800 + (hash(i) - .5) * 260, 700, t, a + .6 + i * .8);
  chip(540, 300, 'DAY ' + Math.round(lerp(1, 120, u)), 1, '#fff', 42); chip(540, 420, '03:12 AM', 1, GM, 32);
  caption('+500 XP. +500 XP. +500 XP.', 1760, fade(t, a + .8, S.s3, .25), C.gold, 52); caption('LEVELING UP… IN THE GAME.', 1850, fade(t, a + 2.2, S.s3, .25), '#fff', 46);
}
// S3 — player: 05:00 run → gym → books (2 s each)
function s3(t) {
  const a = S.s3, u = seg(t, a, S.s4), lvl = Math.round(lerp(1, 58, u)), d = Math.round(lerp(1, 240, u)), k = (t - a);
  if (k < 2.1) { // run at dawn
    const g = ctx.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#141A33'); g.addColorStop(1, '#5A3B4E'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, 1600);
    city(t, 1500, t * 120, .9); road(t, 1500, t * 500); lamp(200 - ((t * 500) % 1400), 1500, t, 560);
    const p = figure(540, 1640, 150, POSE.run(t * 11), { col: PLC, glow: PL, sweat: true, time: t * 2 }); tag(p.head[0], p.head[1] - 70, 'PLAYER', PL, 1);
    chip(540, 470, 'MISSION: WAKE UP 05:00 ✓', eo(seg(t, a + .2, a + .5)), C.mint, 34); xpPop(760, 1000, t, a + .6, '+XP', C.mint);
    caption('05:00. COLD. DARK.', 1810, fade(t, a + .3, a + 2.1, .2), '#fff', 50);
  } else if (k < 4.1) { // gym squat
    gym(t); const ph = (t - a - 2.1) * 3.2, uu = .5 - .5 * Math.cos(ph * Math.PI);
    const kg = Math.round(lerp(40, 100, seg(t, a + 2.2, a + 4.0)) / 5) * 5;
    const p = figure(540, 1640, 155, POSE.squat(uu), { col: PLC, glow: PL, sweat: true, time: t * 2 }); barbell(p.neck[0], p.neck[1] + 4, 520, kg > 70 ? 3 : 2);
    tag(p.head[0], p.head[1] - 90, 'PLAYER', PL, 1);
    chip(540, 470, 'STRENGTH ' + kg + ' KG', 1, C.gold, 40); xpPop(820, 1100, t, a + 2.9, '+XP', C.mint);
    caption('NO CHEAT CODES.', 1810, fade(t, a + 2.2, a + 4.1, .2), '#fff', 52);
  } else { // reading under desk lamp
    room(t, { dawn: true }); ctx.fillStyle = '#2C2836'; ctx.fillRect(560, 1300, 420, 22); ctx.fillRect(590, 1322, 18, 260); ctx.fillRect(930, 1322, 18, 260);
    deskLamp(900, 1300, 1); const nb = Math.round(lerp(4, BOOKS * .66, seg(t, a + 4.2, a + 6))); bookStack(700, 1300, Math.min(nb, 9), 170, 24);
    ctx.fillStyle = '#2C2836'; ctx.fillRect(250, 1460, 200, 20); ctx.fillRect(260, 1480, 16, 100); ctx.fillRect(424, 1480, 16, 100); // stool
    const p = figure(370, 1580, 145, POSE.read(t), { col: PLC, glow: PL }); ctx.save(); ctx.translate(p.handF[0] + 4, p.handF[1] - 14); ctx.rotate(-.5); ctx.fillStyle = '#FFD25C'; ctx.fillRect(-36, -26, 72, 52); ctx.fillStyle = '#fff'; ctx.fillRect(-32, -22, 64, 44); ctx.restore();
    tag(p.head[0], p.head[1] - 70, 'PLAYER', PL, 1);
    chip(540, 470, 'BOOKS: ' + nb, 1, C.sky, 40); xpPop(760, 1150, t, a + 4.6, '+XP', C.mint);
    caption('+1 SKILL. EVERY DAY.', 1810, fade(t, a + 4.2, S.s4, .2), '#fff', 52);
  }
  hudBox(540, 560, 860, 100, 1, 'rgba(255,176,59,.5)'); hudBar(150, 600, 780, 'PLAYER · REAL LIFE LVL', lvl, PL, 1);
  chip(540, 300, 'DAY ' + d, 1, '#fff', 42);
}
// S4 — day 365: stats side by side
function statCard(cx, y, title, rows, col, k, pale) {
  hudBox(cx, y, 460, 80 + rows.length * 78, k, pale ? 'rgba(255,255,255,.25)' : col);
  ctx.save(); ctx.globalAlpha = clamp(k); ctx.font = '900 30px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = pale ? 'rgba(255,255,255,.6)' : col; ctx.fillText(title, cx, y + 44); ctx.restore();
  rows.forEach(([l, v], i) => hudBar(cx - 200, y + 100 + i * 78, 400, l, v, pale ? 'rgba(255,90,100,.8)' : col, k));
}
function s4(t) {
  const a = S.s4, k = eo(seg(t, a + .3, a + 1.0)), f = eo(seg(t, a + 1.0, a + 2.8));
  nightSky(t, '#0A0D1A', '#141A2C'); ground(1600);
  chip(285, 520, 'GAME LVL 99 ✓', eo(seg(t, a + .2, a + .6)), GM, 34);
  statCard(285, 600, 'REAL LIFE', [['STRENGTH', 1], ['SKILLS', 1], ['MONEY', 1], ['HEALTH', lerp(30, 1, f)]], GM, k, true);
  statCard(795, 600, 'REAL LIFE', [['STRENGTH', 87 * f], ['SKILLS', 74 * f], ['MONEY', 61 * f], ['HEALTH', 90 * f]], PL, k, false);
  sofa(350, 1640); const g = figure(330, 1610, 120, POSE.game(t), { col: GMC, glow: GM, alpha: .8 }); tag(330, 1230, 'GAMER', GM, 1);
  const p = figure(795, 1660, 140, t > a + 2.8 ? POSE.cheer(t) : POSE.stand(t), { dir: -1, col: PLC, glow: PL, blur: 60 }); tag(795, 1230, 'PLAYER', PL, 1);
  chip(540, 300, 'DAY 365', 1, C.gold, 46);
  caption('ONE YEAR LATER.', 1790, fade(t, a + .4, S.s5, .25), '#fff', 58);
  vignette(.35);
}
// S5 — rooftop sunrise: mission complete
function s5(t) {
  const a = S.s5, sun = eo(seg(t, a, a + 3));
  const g = ctx.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#1A1838'); g.addColorStop(.6, '#7A3B4E'); g.addColorStop(1, '#FFB060'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, 1600);
  ctx.fillStyle = '#FFD9A0'; ctx.shadowColor = '#FFB060'; ctx.shadowBlur = 80; ctx.beginPath(); ctx.arc(540, 1480 - 200 * sun, 120, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
  city(t, 1480, 300, .95); ctx.fillStyle = '#0E0F16'; ctx.fillRect(-60, 1480, W + 120, 500); ctx.fillStyle = 'rgba(255,190,120,.35)'; ctx.fillRect(-60, 1480, W + 120, 5);
  const p = figure(540, 1500, 170, t > a + .8 ? POSE.cheer(t) : POSE.stand(t), { col: PLC, glow: PL, blur: 80 }); tag(540, p.head[1] - 190, 'PLAYER · LVL 99', PL, 1);
  chip(540, 380, 'MISSION COMPLETE', eo(seg(t, a + .6, a + 1.0)), C.gold, 52);
  caption("THE GAME DOESN'T LEVEL YOU UP.", 1700, fade(t, a + 1.2, S.s6, .25), '#fff', 50); caption('YOU DO.', 1810, fade(t, a + 2.2, S.s6, .25), C.gold, 70);
}
// S6 — the choice
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), C.gold, 70);
  const k = eo(seg(t, a + .4, a + .9));
  sofa(310, 1450); const g = figure(300, 1420, 130, POSE.game(t), { col: GMC, glow: GM, alpha: k }); pad(g.handF[0] + 8, g.handF[1] - 6, k);
  const p = figure(770, 1450, 140, POSE.cheer(t), { alpha: k, col: PLC, glow: PL, dir: -1 });
  tag(310, 1060, 'GAMER', GM, k); tag(770, 905, 'PLAYER', PL, k);
  chip(310, 770, 'REAL LVL 1', eo(seg(t, a + .7, a + 1.1)), GM, 44); chip(770, 770, 'REAL LVL 99', eo(seg(t, a + .9, a + 1.3)), PL, 44);
  chip(310, 1580, '1', k, GM, 70); chip(770, 1580, '2', k, PL, 70);
  caption('WHAT LEVEL ARE YOU IN REAL LIFE? 1–99', 560, eo(seg(t, a + 1.6, a + 2.0)), '#fff', 40);
  caption('COMMENT 1 OR 2 ↓', 1740, eo(seg(t, a + 1.0, a + 1.4)), '#fff', 52);
  const fo = seg(t, DUR - .6, DUR); if (fo > 0) dim(fo);
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; dim(1 - Math.abs(u * 2 - 1)); }
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else if (t < S.s6) s5(t); else s6(t);
  for (const x of [S.s2, S.s3, S.s3 + 2.1, S.s3 + 4.1, S.s4, S.s5, S.s6]) flashCut(t, x - .12);
  grain(t, .04);
  const f = 1 - seg(t, 0, .2); if (f > 0) dim(f);
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(.3, 'tag'); ev(.5, 'tag'); ev(.8, 'pop'); ev(1.0, 'pop'); ev(1.4, 'hit'); ev(2.2, 'hit');
for (let i = 0; i < 6; i++) ev(S.s2 + .6 + i * .8, 'coin'); for (let i = 0; i < 20; i++) ev(S.s2 + .4 + i * .25, 'tap');
ev(S.s3, 'alarm', { until: S.s3 + .8 }); for (let i = 0; i < 8; i++) ev(S.s3 + .1 + i * .25, 'step'); ev(S.s3 + .6, 'coin');
for (let i = 0; i < 3; i++) ev(S.s3 + 2.3 + i * .62, 'clank'); ev(S.s3 + 2.9, 'coin'); ev(S.s3 + 4.6, 'coin'); ev(S.s3 + 4.3, 'pop');
ev(S.s4 + .3, 'build'); ev(S.s4 + .4, 'buzz'); ev(S.s4 + 2.8, 'win');
ev(S.s5 + .6, 'win'); ev(S.s5 + 1.2, 'hit'); ev(S.s5 + 2.2, 'hit');
[S.s2, S.s3, S.s3 + 2.1, S.s3 + 4.1, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .2, 'hit'); ev(S.s6 + 1.0, 'tag'); ev(S.s6 + 1.6, 'hit');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
