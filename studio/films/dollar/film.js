// Wordless reel: the missing-dollar riddle. 3 friends pay $10 each = $30; room is $25; bellboy keeps $2, returns $1 each. 3 × $9 = $27 + $2 = $29 → "where is $1?" Answer: $27 = $25 + $2; $27 + $3 = $30. No dollar is missing.
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, vignette, grain, spotlight, boot, qcard, xmasTree, bubble, firework, desk } from '../stick-common/stick.js';
import { dim, ground, big, hud, flashCut, cashStack } from '../stick-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.4, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const A = { col: '#FFD0D4', glow: C.red }, B = { col: '#D6FFEF', glow: C.mint }, N = { col: '#DDE8FF', glow: C.sky }, Y = { col: '#FFF0C8', glow: C.orange }, R = C.red, M = C.mint, G = C.gold;
const PAY = 10, ROOM = 25, BELL = 2, BACK = 1, EACH = PAY - BACK, TRAP = 3 * EACH + BELL, TRUTH = 3 * EACH; // 9, 29, 27
console.log('each', EACH, 'trap', TRAP, 'truth', TRUTH, '=', ROOM + BELL, 'plus back', TRUTH + 3 * BACK);
function lobby(t) { nightSky(t, '#0A0814', '#1A1226'); ctx.fillStyle = '#16121F'; ctx.fillRect(0, 380, W, 1300); for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(255,210,140,.05)'; ctx.fillRect(60 + i * 220, 420, 160, 900); }
  ctx.fillStyle = '#2A1E2E'; ctx.fillRect(0, 1300, W, 380); ground(1660, '#2A2030'); xmasTree(540, 1300, 380, t, 1); }
const FX = [190, 540, 890];
function friends(t, poses, o = {}) { const cfg = [A, N, B]; return FX.map((x, i) => figure(x, 1680, 110, poses[i] ?? POSE.stand(t + i), { ...cfg[i], dir: i === 2 ? -1 : 1, sweat: o.sweat === i, time: t })); }
function tags(k = 1, lift = [0, 0, 0]) { tag(FX[0], 1250 - lift[0], '1', R, k); tag(FX[1], 1250 - lift[1], 'FRIEND', '#DDE8FF', k); tag(FX[2], 1250 - lift[2], '2', M, k); }
function bill(x, y, v, k = 1, col = '#3BA56C') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = col; ctx.shadowColor = M; ctx.shadowBlur = 14; ctx.beginPath(); ctx.roundRect(-64, -32, 128, 64, 8); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = '#E9FFF2'; ctx.font = '900 34px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('$' + v, 0, 2); ctx.restore(); }
// S1 — HOOK
function s1(t) {
  lobby(t); qcard('3 FRIENDS · $30 ROOM · WHERE IS $1?', 300, 1, G, 46);
  chip(540, 420, '$29?! $30?! SOLVE IT FIRST.', eo(seg(t, .3, .6)), '#fff', 32);
  hud(540, 690, 700, 260); big(540, 640, '3 × $10 = $30', '#fff', 70, 640); chip(540, 740, 'THEY PAY THE HOTEL', eo(seg(t, .6, .9)), G, 30);
  const ps = friends(t, [POSE.give(eo(seg(t, .8, 1.3))), POSE.give(eo(seg(t, 1.0, 1.5))), POSE.give(eo(seg(t, 1.2, 1.7)))]);
  ps.forEach((p, i) => bill(p.handF[0], p.handF[1] - 10, PAY, eo(seg(t, .9 + i * .2, 1.3 + i * .2)))); tags(eo(seg(t, .2, .6)));
  caption('FIND THE $1 BEFORE THE END.', 1800, fade(t, 1.6, S.s2, .25), '#fff', 46);
}
// S2 — manager: room is $25 → $5 to the bellboy
function s2(t) {
  const a = S.s2; lobby(t); hud(540, 520, 900, 220); big(540, 480, 'ROOM = $' + ROOM, G, 76, 800); chip(540, 575, '$5 GOES BACK WITH THE BELLBOY', eo(seg(t, a + 1.2, a + 1.6)), '#fff', 28);
  figure(330, 1600, 90, POSE.give(eo(seg(t, a + 1.0, a + 1.6))), { ...Y }); ctx.fillStyle = '#3A2A3A'; ctx.fillRect(140, 1380, 380, 40); ctx.fillRect(160, 1420, 340, 240);
  tag(330, 1180, 'MANAGER', C.orange, 1);
  const bu = eo(seg(t, a + 1.8, a + 3.4)); const p = figure(lerp(560, 820, bu), 1680, 100, bu > 0 && bu < 1 ? POSE.walk(t * 7) : POSE.stand(t), { col: '#E6D6FF', glow: '#C08CFF' }); tag(lerp(560, 820, bu), 1270, 'BELLBOY', '#C08CFF', 1);
  bill(p.handF[0], p.handF[1] - 10, 5, eo(seg(t, a + 1.6, a + 1.9)));
  caption('"SORRY — IT\'S $25 TONIGHT."', 1800, fade(t, a + .4, S.s3, .25), '#fff', 46);
}
// S3 — bellboy keeps $2, gives $1 to each friend
function s3(t) {
  const a = S.s3; lobby(t); const ps = friends(t, [POSE.give(.6), POSE.give(.6), POSE.give(.6)]);
  const p = figure(540, 1340, 70, POSE.stand(t), { col: '#E6D6FF', glow: '#C08CFF' }); tag(540, 1080, 'BELLBOY', '#C08CFF', 1);
  chip(540, 520, 'KEEPS $' + BELL, eo(seg(t, a + .5, a + .8)), '#C08CFF', 40);
  ps.forEach((q, i) => { const k = eo(seg(t, a + 1.2 + i * .5, a + 1.5 + i * .5)); bill(q.handF[0], q.handF[1] - 10, BACK, k); chip(FX[i], 1160, '+$1', k, M, 34); });
  hud(540, 720, 760, 160); big(540, 720, 'EACH PAID $' + EACH, '#fff', 64, 700);
  tags(1, [0, 0, 0]);
  caption('$10 − $1 = $9 EACH.', 1800, fade(t, a + 2.8, S.s4, .25), G, 52);
}
// S4 — the trap
function s4(t) {
  const a = S.s4; nightSky(t, '#07080E', '#10131F'); spotlight(540, 0, 1500, 420, .08, '255,210,140'); ground();
  qcard('BUT WAIT…', 300, eo(seg(t, a + .1, a + .4)), R, 56); hud(540, 720, 980, 560);
  const r = i => eo(seg(t, a + .5 + i * .8, a + .9 + i * .8));
  ctx.save(); ctx.globalAlpha = r(0); big(540, 520, '3 × $9 = $' + TRUTH, '#fff', 66, 900); ctx.restore();
  ctx.save(); ctx.globalAlpha = r(1); big(540, 650, '+ $2 BELLBOY = $' + TRAP, '#fff', 60, 900); ctx.restore();
  ctx.save(); ctx.globalAlpha = r(2); big(540, 820, '$30 − $29 = $1 ???', R, 72, 900); ctx.restore();
  const panic = t > a + 2.5; friends(t, [panic ? POSE.cheer(t * 2) : POSE.stand(t), POSE.stand(t), POSE.stand(t)], { sweat: panic ? 0 : -1 }); tags(1, [panic ? 100 : 0, 0, 0]);
  bubble(FX[0] + 60, 1040, 'WHERE IS MY $1?!', eo(seg(t, a + 2.6, a + 2.9)), R, 34, -1);
  caption('THE MISSING DOLLAR.', 1800, fade(t, a + .5, S.s5, .25), '#fff', 52);
}
// S5 — answer
function s5(t) {
  const a = S.s5; nightSky(t, '#0B0A16', '#1A1430'); spotlight(830, 0, 1500, 380, .12, '140,255,210'); ground();
  qcard('THE TRICK: WRONG ADDITION', 300, eo(seg(t, a + .1, a + .4)), M, 46); hud(540, 720, 980, 560);
  const r = i => eo(seg(t, a + .5 + i * .9, a + .9 + i * .9));
  ctx.save(); ctx.globalAlpha = r(0); big(540, 520, '$27 = $25 ROOM + $2 BELLBOY', '#fff', 54, 920); ctx.restore();
  ctx.save(); ctx.globalAlpha = r(1); big(540, 660, '$27 + $3 BACK = $30', M, 60, 920); ctx.restore();
  ctx.save(); ctx.globalAlpha = r(2); big(540, 830, 'NO $1 IS MISSING', G, 80, 920); ctx.restore();
  const win = t > a + 2.4; friends(t, [POSE.sad(t), POSE.stand(t), win ? POSE.cheer(t) : POSE.stand(t)]); tags(1, [0, 0, win ? 100 : 0]);
  if (win) { firework(860, 1000, a + 2.5, t, C.mint); }
  caption('NEVER ADD THE $2 TO THE $27.', 1800, fade(t, a + 2.0, S.s6, .25), '#fff', 46);
}
// S6 — choice + question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 400, eo(seg(t, a + .2, a + .6)), G, 70);
  caption('DID YOU FIND IT?', 520, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 50); caption('HOW MANY SECONDS?', 590, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 50);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.sad(t), { ...A, alpha: k, sweat: true, time: t }); figure(830, 1450, 135, POSE.cheer(t), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'PANICS', R, k); tag(830, 850, 'COUNTS', M, k);
  chip(250, 770, '"WHERE IS $1?!"', eo(seg(t, a + .6, a + 1.0)), R, 30); chip(830, 750, '"$27 = $25 + $2"', eo(seg(t, a + .8, a + 1.2)), M, 30);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.6, 'pop'); for (let i = 0; i < 3; i++) ev(.9 + i * .2, 'coin'); ev(1.6, 'pop');
ev(S.s2 + .2, 'hit'); ev(S.s2 + 1.2, 'pop'); ev(S.s2 + 1.6, 'coin'); for (let i = 0; i < 5; i++) ev(S.s2 + 1.8 + i * .3, 'step');
ev(S.s3 + .5, 'pop'); for (let i = 0; i < 3; i++) ev(S.s3 + 1.2 + i * .5, 'coin'); ev(S.s3 + 2.8, 'tag');
ev(S.s4 + .1, 'hit'); for (let i = 0; i < 3; i++) ev(S.s4 + .5 + i * .8, 'pop'); ev(S.s4 + 2.5, 'buzz'); ev(S.s4 + 2.6, 'alarm', { until: S.s4 + 3.6 });
ev(S.s5 + .1, 'hit'); for (let i = 0; i < 3; i++) ev(S.s5 + .5 + i * .9, 'pop'); ev(S.s5 + 2.4, 'win');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
