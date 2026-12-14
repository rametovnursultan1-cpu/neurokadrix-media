// Wordless ancient-history reel: the first coins. Before: silver/gold rings and ingots weighed at every deal. Lydia (Sardis), 2nd half of 7th c. BC: electrum staters stamped with a lion. Croesus: pure gold + pure silver, 1 gold = 10 silver. ≈ 2,600+ years ago. Source: World History Encyclopedia.
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, vignette, grain, spotlight, boot, qcard, firework, bubble } from '../stick-common/stick.js';
import { dim, ground, divider, big, hud, flashCut, coin } from '../stick-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.4, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const A = { col: '#FFD0D4', glow: C.red }, B = { col: '#D6FFEF', glow: C.mint }, R = C.red, M = C.mint, G = C.gold, EL = '#E8C76A', SIL = '#D8DDE6';
const BC = 630, AGE = 2026 + BC; // ≈ 2,656 → "2,600+ YEARS"
console.log('age', AGE);
function market(t) { nightSky(t, '#120C20', '#3A2A3A'); ctx.fillStyle = '#2A2030'; ctx.fillRect(-60, 1100, W + 120, 600);
  for (let i = 0; i < 4; i++) { const x = 60 + i * 260; ctx.fillStyle = ['#7A2A2A', '#2A5A6A', '#6A5A2A', '#3A2A6A'][i]; ctx.beginPath(); ctx.moveTo(x, 1000); ctx.lineTo(x + 230, 1000); ctx.lineTo(x + 200, 1060); ctx.lineTo(x + 30, 1060); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#3A2C22'; ctx.fillRect(x + 30, 1060, 10, 200); ctx.fillRect(x + 190, 1060, 10, 200); }
  for (let i = 0; i < 6; i++) { const g = ctx.createRadialGradient(100 + i * 180, 980, 2, 100 + i * 180, 980, 80); g.addColorStop(0, 'rgba(255,200,110,.5)'); g.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = g; ctx.fillRect(20 + i * 180, 900, 160, 160); } ground(1660, '#3A2E26'); }
function goat(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#E8E2D6'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.ellipse(0, -60, 70, 34, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(70, -96, 24, 18, -.4, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = '#E8E2D6'; ctx.lineWidth = 8; for (const lx of [-45, -20, 25, 50]) { ctx.beginPath(); ctx.moveTo(lx, -40); ctx.lineTo(lx, 0); ctx.stroke(); } ctx.strokeStyle = '#B8A88A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(66, -112); ctx.quadraticCurveTo(50, -140, 34, -128); ctx.stroke(); ctx.restore(); }
function scales(x, y, tilt, t) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#C9A15A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -260); ctx.stroke(); ctx.rotate(tilt); ctx.beginPath(); ctx.moveTo(-170, -260); ctx.lineTo(170, -260); ctx.stroke();
  for (const sx of [-170, 170]) { ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx, -260); ctx.lineTo(sx - 50, -170); ctx.moveTo(sx, -260); ctx.lineTo(sx + 50, -170); ctx.stroke(); ctx.save(); ctx.translate(sx, -170); ctx.rotate(-tilt); ctx.fillStyle = '#C9A15A'; ctx.fillRect(-60, 0, 120, 10); ctx.restore(); }
  ctx.restore(); }
function ring(x, y, r, col = SIL) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.beginPath(); ctx.ellipse(x, y, r, r * .45, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
function lionCoin(x, y, r, col = EL, k = 1) { if (k <= 0) return; coin(x, y, r * k, col, ''); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = 'rgba(90,60,10,.75)'; ctx.beginPath(); ctx.arc(-r * .1, 0, r * .42, 0, TAU); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-r * .02, -r * .02, r * .26, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(90,60,10,.75)'; ctx.beginPath(); ctx.moveTo(r * .2, -r * .05); ctx.lineTo(r * .55, r * .05); ctx.lineTo(r * .2, r * .2); ctx.closePath(); ctx.fill(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; ctx.fillRect(-r * .1 + Math.cos(a) * r * .5 - 3, Math.sin(a) * r * .5 - 3, 6, 6); } ctx.restore(); }
// S1 — HOOK
function s1(t) {
  market(t); qcard('HOW OLD IS THE FIRST COIN?', 300, 1, G, 56); chip(540, 420, '100? 1,000? 2,600 YEARS? GUESS ↓', eo(seg(t, 0, .3)), '#fff', 32);
  lionCoin(540, 680, 130 + 6 * Math.sin(t * 3)); chip(540, 860, 'A LION ON IT', eo(seg(t, .4, .7)), G, 30);
  goat(330, 1680, 1.1); figure(180, 1680, 120, POSE.stand(t), A); const p = figure(820, 1680, 120, POSE.give(.7), { ...B, dir: -1 }); lionCoin(p.handF[0], p.handF[1] - 10, 30);
  tag(180, 1180, '1 · TRADES GOATS', R, eo(seg(t, .2, .5))); tag(820, 1180, '2 · PAYS COINS', M, eo(seg(t, .4, .7)));
  caption('TRUE STORY · LYDIA (NOW TURKEY)', 1800, fade(t, 1.2, S.s2, .25), '#fff', 42);
}
// S2 — before coins: weigh every deal
function s2(t) {
  const a = S.s2; market(t); const tilt = .18 * Math.sin(t * 2.4); scales(540, 1500, tilt, t); ring(540 - 170 * Math.cos(tilt), 1500 - 160 + 170 * Math.sin(tilt) * -1 + 300 * 0 - 30, 30); ring(540 + 170 * Math.cos(tilt) + 4, 1500 - 160 + 170 * Math.sin(tilt) - 30, 24, '#E8C76A');
  figure(220, 1680, 115, POSE.give(.6), A); figure(860, 1680, 115, POSE.give(.6), { col: '#FFF0C8', glow: C.orange, dir: -1 });
  bubble(300, 1000, 'TOO LIGHT!', eo(seg(t, a + 1.2, a + 1.5)), R, 36, 1); bubble(800, 920, 'IS IT EVEN SILVER?', eo(seg(t, a + 2.4, a + 2.7)), C.orange, 30, -1);
  qcard('BEFORE COINS: RINGS + INGOTS', 300, 1, '#fff', 46); chip(540, 420, 'WEIGH · CHECK · ARGUE — EVERY DEAL', eo(seg(t, a + .5, a + .8)), G, 30);
  caption('EVERY TRADE TOOK FOREVER.', 1800, fade(t, a + .4, S.s3, .25), '#fff', 50);
}
// S3 — Lydia stamps a lion on electrum
function s3(t) {
  const a = S.s3; nightSky(t, '#0B0A16', '#1A1430'); spotlight(540, 0, 1500, 420, .12, '255,210,140'); ground();
  qcard('LYDIA, 7TH CENTURY BC', 300, 1, G, 52); const hit = (t - a) % 1.2, down = hit < .15;
  ctx.fillStyle = '#6A6A74'; ctx.fillRect(470, 1240, 140, 200); // anvil
  ctx.save(); ctx.translate(540, down ? 1110 : 980 - 40 * Math.sin(hit * 3)); ctx.fillStyle = '#8A8A94'; ctx.fillRect(-26, -200, 52, 200); ctx.fillStyle = '#5A3A22'; ctx.fillRect(-90, -240, 180, 50); ctx.restore();
  lionCoin(540, 1215, 70, EL, 1); if (down) { ctx.fillStyle = 'rgba(255,231,168,.8)'; for (let i = 0; i < 10; i++) { const ang = i * TAU / 10; ctx.fillRect(540 + Math.cos(ang) * 110, 1215 + Math.sin(ang) * 40, 8, 8); } }
  chip(540, 520, 'ELECTRUM = GOLD + SILVER', eo(seg(t, a + .5, a + .8)), EL, 34); chip(540, 600, 'LION STAMP = WEIGHT GUARANTEED', eo(seg(t, a + 1.6, a + 1.9)), M, 32);
  figure(860, 1680, 110, POSE.give(.4), B); tag(860, 1220, '2', M, 1);
  caption('NO MORE WEIGHING. JUST COUNT.', 1800, fade(t, a + .4, S.s4, .25), '#fff', 50);
}
// S4 — Croesus: pure gold and silver
function s4(t) {
  const a = S.s4; nightSky(t, '#07080E', '#10131F'); spotlight(540, 0, 1500, 460, .12, '255,220,120'); ground();
  qcard('KING CROESUS: PURE GOLD + SILVER', 300, 1, G, 46);
  const k1 = eo(seg(t, a + .4, a + .9)), k2 = eo(seg(t, a + 1.2, a + 1.7)); coin(320, 760, 110 * k1, G, ''); big(320, 930, '1 GOLD', G, 60, 400);
  big(540, 760, '=', '#fff', 90, 200); for (let i = 0; i < 10; i++) coin(640 + (i % 5) * 80, 700 + Math.floor(i / 5) * 110, 36 * k2, SIL, ''); big(800, 930, '10 SILVER', SIL, 60, 400);
  chip(540, 1080, '"RICH AS CROESUS"', eo(seg(t, a + 2.2, a + 2.5)), G, 40);
  figure(540, 1680, 125, POSE.cheer(t), { col: '#FFF0C8', glow: C.gold }); tag(540, 1160, 'KING CROESUS', G, 1);
  caption('THE IDEA SPREAD WORLDWIDE.', 1800, fade(t, a + 2.4, S.s5, .25), '#fff', 50);
}
// S5 — timeline reveal
function s5(t) {
  const a = S.s5, u = eio(seg(t, a + .4, a + 2.4)); nightSky(t, '#0B0A16', '#1A1430'); ground();
  qcard('THE FIRST COINS ARE', 300, 1, G, 54); big(540, 470, Math.round(2600 * u).toLocaleString('en-US') + '+ YEARS OLD', G, 90, 980); chip(540, 590, '2ND HALF OF THE 7TH CENTURY BC', eo(seg(t, a + 2.5, a + 2.8)), '#fff', 28);
  const x0 = 100, x1 = 980, y = 900; ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.strokeStyle = G; ctx.shadowColor = G; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, u), y); ctx.stroke(); ctx.shadowBlur = 0;
  lionCoin(x0, y, 40); chip(x0 + 40, y + 80, '630 BC', 1, EL, 28);
  [['1 AD', 631 / AGE], ['1000 AD', 1630 / AGE]].forEach(([s, f]) => { if (u > f) { coin(lerp(x0, x1, f), y, 26, SIL, ''); chip(lerp(x0, x1, f), y + 70, s, 1, '#fff', 24); } });
  if (u >= 1) { ctx.fillStyle = '#2B3346'; ctx.beginPath(); ctx.roundRect(x1 - 40, y - 60, 80, 120, 12); ctx.fill(); ctx.fillStyle = M; ctx.fillRect(x1 - 30, y - 48, 60, 90); chip(x1 - 60, y + 100, '2026', 1, M, 28); firework(540, 1150, a + 2.5, t, C.gold); }
  figure(280, 1680, 115, POSE.sad(t), A); figure(800, 1680, 115, POSE.cheer(t), { ...B, dir: -1 });
  caption('EVERY PRICE TAG STARTED HERE.', 1800, fade(t, a + 2, S.s6, .25), '#fff', 48);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 400, eo(seg(t, a + .2, a + .6)), G, 70);
  caption('THE OLDEST COIN YOU HAVE?', 520, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 46); caption('WRITE THE YEAR ↓', 590, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.stand(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.cheer(t), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'OLD WAY', R, k); tag(830, 850, 'NEW IDEA', M, k);
  chip(250, 770, 'WEIGHS & ARGUES', eo(seg(t, a + .6, a + 1.0)), R, 30); chip(830, 750, 'INVENTS', eo(seg(t, a + .8, a + 1.2)), M, 30);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(.5, 'coin'); ev(1.2, 'pop');
ev(S.s2 + .5, 'pop'); ev(S.s2 + 1.2, 'buzz'); ev(S.s2 + 2.4, 'buzz');
for (let i = 0; i < 4; i++) ev(S.s3 + i * 1.2 + .02, 'clank'); ev(S.s3 + .5, 'pop'); ev(S.s3 + 1.6, 'tag');
ev(S.s4 + .4, 'coin'); for (let i = 0; i < 10; i++) ev(S.s4 + 1.2 + i * .06, 'coin'); ev(S.s4 + 2.2, 'win');
ev(S.s5 + .3, 'rise'); ev(S.s5 + 2.5, 'win'); ev(S.s5 + 2.6, 'pop');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
