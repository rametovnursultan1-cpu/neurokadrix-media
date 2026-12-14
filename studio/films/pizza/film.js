// Wordless history reel: 22 May 2010 — a programmer pays 10,000 BTC for two pizzas (≈ $41 then). Assumption shown on screen: IF 1 BTC = $60,000 → $600,000,000. 1 · EATS vs 2 · HOLDS.
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, vignette, grain, spotlight, boot, qcard, desk, chartLine, firework, bubble, room } from '../stick-common/stick.js';
import { dim, ground, divider, big, hud, flashCut, coin } from '../stick-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.4, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const A = { col: '#FFD0D4', glow: C.red }, B = { col: '#D6FFEF', glow: C.mint }, R = C.red, M = C.mint, G = C.gold;
const BTC = 10000, THEN = 41, PEAK = 60000, WORTH = BTC * PEAK;
console.log('worth', WORTH, 'per pizza', WORTH / 2);
const usd = v => '$' + Math.round(v).toLocaleString('en-US');
function pizzaBox(x, y, s = 1, open = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#E8D2A6'; ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 4; ctx.fillRect(-90, -16, 180, 32); ctx.strokeRect(-90, -16, 180, 32);
  if (open) { ctx.fillStyle = '#F2B544'; ctx.beginPath(); ctx.ellipse(0, -18, 78, 14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#C8402E'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-50 + i * 20, -18 + (i % 2) * 4, 5, 0, TAU); ctx.fill(); } } ctx.restore(); }
function btcCoin(x, y, r) { coin(x, y, r, '#F7931A', '₿'); }
// S1 — HOOK
function s1(t) {
  nightSky(t, '#0A0C18', '#141A30'); city(t, 1250, 0, .45); ctx.fillStyle = '#141826'; ctx.fillRect(-60, 1250, W + 120, 500); ground();
  qcard('2010: 2 PIZZAS FOR 10,000 BITCOIN', 300, 1, G, 48); chip(540, 420, 'HOW MUCH LATER? GUESS ↓', eo(seg(t, 0, .3)), '#fff', 34);
  pizzaBox(380, 760, 1.6, .8); pizzaBox(380, 700, 1.6, 0); big(380, 880, '2 PIZZAS', '#fff', 54, 420);
  btcCoin(760, 720, 90); big(760, 880, '10,000 ₿', '#F7931A', 60, 420); big(540, 1000, '≈ $41 IN 2010', G, 50, 900);
  figure(260, 1680, 125, POSE.stand(t), A); figure(820, 1680, 125, POSE.stand(t + 1), { ...B, dir: -1 });
  tag(260, 1170, '1 · EATS', R, eo(seg(t, .2, .5))); tag(820, 1170, '2 · HOLDS', M, eo(seg(t, .4, .7)));
  caption('TRUE STORY · MAY 22, 2010', 1800, fade(t, 1.2, S.s2, .25), '#fff', 46);
}
// S2 — the forum post, pizzas arrive
function s2(t) {
  const a = S.s2; room(t); ctx.fillStyle = '#1E1B26'; ctx.fillRect(-60, 1660, W + 120, 300); desk(380, 1660, '#7CC8FF'); figure(250, 1660, 105, POSE.sitDesk(t), A);
  ctx.fillStyle = '#2B3142'; ctx.fillRect(130, 1580, 150, 16); ctx.fillRect(196, 1596, 16, 64); // chair
  bubble(560, 900, 'WILL PAY 10,000 BTC FOR 2 PIZZAS', eo(seg(t, a + .4, a + .8)), C.sky, 30, -1);
  const d = eo(seg(t, a + 2.2, a + 3.4)); if (d > 0) { pizzaBox(lerp(1200, 820, d), 1450, 1.2, 0); pizzaBox(lerp(1200, 820, d), 1410, 1.2, 0); figure(lerp(1300, 950, d), 1660, 100, d < 1 ? POSE.walk(t * 7) : POSE.give(.8), { col: '#FFF0C8', glow: C.orange, dir: -1 }); }
  chip(540, 520, '4 DAYS LATER…', eo(seg(t, a + 2, a + 2.3)), G, 36); tag(250, 1180, '1', R, 1);
  caption('SOMEONE SAID YES.', 1800, fade(t, a + 2.6, S.s3, .25), '#fff', 52);
}
// S3 — years pass, the price climbs
function s3(t) {
  const a = S.s3, u = eio(seg(t, a + .3, S.s4 - .6)), yr = Math.round(lerp(2010, 2024, u)); nightSky(t, '#07080E', '#10131F'); ground(); divider();
  chip(540, 300, 'YEAR ' + yr, 1, G, 48); hud(540, 720, 960, 560);
  chartLine(110, 960, 860, 420, i => Math.pow(i / 24, 3.2), 24, '#F7931A', u, 9);
  big(540, 520, 'BITCOIN PRICE ↑', '#F7931A', 60, 920);
  figure(275, 1680, 115, u > .4 ? POSE.sad(t) : POSE.stand(t), A); figure(805, 1680, 115, u > .6 ? POSE.cheer(t) : POSE.stand(t), { ...B, dir: -1 });
  tag(275, 1250, '1 · ATE IT', R, 1); tag(805, 1250 - (u > .6 ? 90 : 0), '2 · STILL HOLDS', M, 1);
  caption('THE PIZZA WAS EATEN. THE PRICE KEPT GROWING.', 1800, fade(t, a + .4, S.s4, .25), '#fff', 40);
}
// S4 — the math
function s4(t) {
  const a = S.s4; nightSky(t, '#07080E', '#10131F'); spotlight(540, 0, 1500, 420, .08, '255,210,140'); ground();
  qcard('THE MATH', 300, eo(seg(t, a + .1, a + .4)), G, 56); hud(540, 760, 980, 560);
  const r = i => eo(seg(t, a + .5 + i * .9, a + .9 + i * .9));
  ctx.save(); ctx.globalAlpha = r(0); big(540, 560, 'IF 1 ₿ = $60,000', '#fff', 60, 920); ctx.restore();
  ctx.save(); ctx.globalAlpha = r(1); big(540, 700, '× 10,000 ₿', '#F7931A', 66, 920); ctx.restore();
  ctx.save(); ctx.globalAlpha = r(2); big(540, 880, '= ? ? ?', G, 110, 920); ctx.restore();
  pizzaBox(300, 1100, 1.4, 1); pizzaBox(780, 1100, 1.4, 1);
  figure(300, 1680, 110, POSE.sad(t), A); figure(780, 1680, 110, POSE.stand(t), { ...B, dir: -1 });
  caption('WRITE YOUR GUESS NOW.', 1800, fade(t, a + .5, S.s5, .25), G, 52);
}
// S5 — reveal
function s5(t) {
  const a = S.s5, u = eo(seg(t, a + .3, a + 2.0)); nightSky(t, '#0B0A16', '#1A1430'); spotlight(540, 0, 1500, 460, .12, '255,220,120'); ground();
  qcard('2 PIZZAS =', 300, 1, G, 60); big(540, 520, usd(WORTH * u), G, 110, 980); chip(540, 650, 'ONE PIZZA ≈ ' + usd(WORTH / 2), eo(seg(t, a + 2.1, a + 2.4)), M, 36);
  for (let i = 0; i < 10; i++) btcCoin(110 + i * 96, 900 - 40 * Math.abs(Math.sin(t * 3 + i)), 34);
  if (u >= 1) { firework(220, 300, a + 2.1, t, C.gold); firework(860, 260, a + 2.4, t, '#F7931A'); }
  figure(300, 1680, 120, POSE.sad(t), A); figure(780, 1680, 120, POSE.cheer(t), { ...B, dir: -1 });
  tag(300, 1240, '1 · ATE ' + usd(WORTH), R, 1);
  caption('THE MOST EXPENSIVE PIZZA EVER.', 1790, fade(t, a + 1.8, S.s6, .25), '#fff', 48); caption('IF 1 ₿ = $60,000 · NOT ADVICE', 1870, fade(t, a + 1.8, S.s6, .25), 'rgba(255,255,255,.7)', 28);
}
// S6 — choice + question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 400, eo(seg(t, a + .2, a + .6)), G, 70);
  caption('WHAT WAS YOUR GUESS?', 520, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 50); caption('WRITE THE NUMBER ↓', 590, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.stand(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.cheer(t), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'EATS NOW', R, k); tag(830, 850, 'HOLDS', M, k);
  chip(250, 770, '2 PIZZAS', eo(seg(t, a + .6, a + 1.0)), R, 30); chip(830, 750, '10,000 ₿', eo(seg(t, a + .8, a + 1.2)), M, 30);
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
for (let i = 0; i < 10; i++) ev(S.s2 + .4 + i * .1, 'tap'); ev(S.s2 + 2.0, 'pop'); for (let i = 0; i < 4; i++) ev(S.s2 + 2.2 + i * .3, 'step'); ev(S.s2 + 3.4, 'pop');
ev(S.s3 + .3, 'rise'); for (let i = 0; i < 10; i++) ev(S.s3 + .4 + 4.4 * Math.pow(i / 10, .7), 'coin');
ev(S.s4 + .1, 'hit'); for (let i = 0; i < 3; i++) ev(S.s4 + .5 + i * .9, 'pop'); ev(S.s4 + 3.2, 'buzz');
ev(S.s5 + .1, 'hit'); for (let i = 0; i < 10; i++) ev(S.s5 + .3 + i * .17, 'coin'); ev(S.s5 + 2.1, 'win'); ev(S.s5 + 2.4, 'pop');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
