// Wordless reel: "2026 MONEY WRAPPED" (year-end recap trend) · IMPULSE ($300/mo on little things) vs PLANNER (auto-saves $300/mo)
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, mix, figure, tag, caption, chip, fade, nightSky, city, road, lamp, snow, vignette, grain, spotlight, boot, jar, phoneGlow, chartLine, qcard } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.6, s5: 21.0, s6: 26.4 }, DUR = 31.4;
const IM = C.red, IMC = '#FFD0D4', PL = C.mint, PLC = '#D6FFEF', GOLD = C.gold;
// Both earn $2,500/month. Impulse: delivery $160 + subscriptions $40 + impulse buys $100 = $300/month, 156 delivery orders/yr (3/week).
// Planner: auto-saves the same $300 on payday (12 transfers) into savings at 5%/yr; projection: 10 years at 8%/yr (monthly comp.).
const SAL = 2500, LITTLE = [['DELIVERY', 160], ['SUBSCRIPTIONS', 40], ['IMPULSE BUYS', 100]], MO = LITTLE.reduce((s, x) => s + x[1], 0), ORDERS = 3 * 52;
const fv = (p, rate, m) => { const r = rate / 12; return p * (Math.pow(1 + r, m) - 1) / r; };
const Y1 = Math.round(fv(MO, .05, 12)), Y10 = Math.round(fv(MO, .08, 120)), SPENT = MO * 12, PER_ORDER = 160 * 12 / ORDERS;
console.log('MO', MO, 'SPENT', SPENT, 'Y1', Y1, 'Y10', Y10, 'PER_ORDER', PER_ORDER.toFixed(2));
const fmt = v => '$' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function ground(y = 1660, c1 = '#20232F') { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider() { ctx.save(); ctx.globalAlpha = .3; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function halves(t) { nightSky(t, '#0B0A16', '#15131F'); ctx.fillStyle = 'rgba(255,60,80,.05)'; ctx.fillRect(0, 0, 540, H); ctx.fillStyle = 'rgba(92,242,184,.05)'; ctx.fillRect(540, 0, 540, H); spotlight(270, 0, 1660, 240, .1, '255,150,160'); spotlight(810, 0, 1660, 240, .1, '150,255,210'); ground(); divider(); }
function txt(s, x, y, px, col, w = 400, wt = 900) { ctx.save(); ctx.font = `${wt} ${px}px Montserrat`; if ('letterSpacing' in ctx) ctx.letterSpacing = '1px'; let z = px; while (ctx.measureText(s).width > w && z > 18) { z -= 2; ctx.font = `${wt} ${z}px Montserrat`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
// "wrapped" story card: gradient, slides up with a small tilt; body(cx, top) draws the content
function card(x, y, k, c1, c2, title, body) { if (k <= 0) return; const w = 450, h = 600; ctx.save(); ctx.translate(x, y + (1 - k) * 260); ctx.rotate((1 - k) * .12 * (x < 540 ? -1 : 1)); ctx.globalAlpha = clamp(k * 1.4);
  const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.shadowColor = c1; ctx.shadowBlur = 40; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.fill(); ctx.shadowBlur = 0;
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 28); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-w / 2 + 80 + i * 90, -h / 2 + 60 + (i % 2) * 30, 30 + 20 * hash(i), 0, TAU); ctx.fill(); } ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 4; i++) ctx.fillRect(-w / 2 + 24 + i * ((w - 48) / 4), -h / 2 + 18, (w - 48) / 4 - 8, 6);
  txt('2026 WRAPPED', 0, -h / 2 + 62, 26, 'rgba(255,255,255,.85)', 380, 800); txt(title, 0, -h / 2 + 120, 40, '#fff', 400); body(0, -h / 2); ctx.restore(); }
function bagIcon(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.roundRect(-55, -30, 110, 100, 12); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -30, 30, Math.PI, TAU); ctx.stroke(); ctx.restore(); }
function piggy(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(0, 10, 75, 55, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-20, -45); ctx.lineTo(20, -45); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-40, 60); ctx.lineTo(-40, 85); ctx.moveTo(40, 60); ctx.lineTo(40, 85); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(40, -5, 7, 0, TAU); ctx.fill(); ctx.restore(); }
function firework(x, y, t0, t, col) { const u = (t - t0); if (u < 0 || u > 1.6) return; ctx.save(); const r = eo(u / 1.2) * 170, a = 1 - clamp((u - .6) / 1); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 20; for (let i = 0; i < 26; i++) { const an = i / 26 * TAU; ctx.beginPath(); ctx.arc(x + Math.cos(an) * r, y + Math.sin(an) * r + u * u * 40, 5, 0, TAU); ctx.fill(); } ctx.restore(); }
const A = { col: IMC, glow: IM }, B = { col: PLC, glow: PL };
function heroes(t, pa = POSE.stand(t), pb = POSE.stand(t + 1), glow = 1) { const a = figure(270, 1680, 120, pa, A), b = figure(810, 1680, 120, pb, { ...B, dir: -1 }); if (glow) { phoneGlow(a.handF[0], a.handF[1] - 8, .7 * glow); phoneGlow(b.handF[0], b.handF[1] - 8, .7 * glow); } tag(270, 1200, '1 · IMPULSE', IM, 1); tag(810, 1200, '2 · PLANNER', PL, 1); }
// S1 — HOOK: walking home in snow, phones buzz: "YOUR 2026 WRAPPED IS READY"
function s1(t) {
  nightSky(t, '#0A0E1C', '#161C2E'); city(t, 1660, t * 90, .9); lamp(540, 1660, t, 560); road(t, 1660, t * 260); snow(t, 110, .7);
  qcard('WHERE DID YOUR 2026 MONEY GO?', 300, 1, GOLD, 46);
  const w = seg(t, 0, 1.4), a = figure(lerp(150, 270, w), 1680, 125, w < 1 ? POSE.walk(t * 7) : POSE.holdCup(t), A), b = figure(lerp(930, 810, w), 1680, 125, w < 1 ? POSE.walk(t * 7 + 1) : POSE.holdCup(t), { ...B, dir: -1 });
  tag(a.head[0], a.head[1] - 80, '1 · IMPULSE', IM, eo(seg(t, .2, .5))); tag(b.head[0], b.head[1] - 80, '2 · PLANNER', PL, eo(seg(t, .4, .7)));
  const k = eo(seg(t, 1.5, 1.8)); if (k > 0) { phoneGlow(a.handF[0], a.handF[1] - 8, k); phoneGlow(b.handF[0], b.handF[1] - 8, k); chip(540, 720, 'YOUR 2026 WRAPPED IS READY', k, '#fff', 32); chip(540, 830, 'TAP TO OPEN ▶', eo(seg(t, 2.0, 2.3)), GOLD, 28); }
  caption('SAME SALARY: ' + fmt(SAL) + '/MONTH.', 1800, fade(t, .6, S.s2, .25), '#fff', 50);
}
// S2 — slide 1: top category
function s2(t) {
  const a = S.s2; halves(t); chip(540, 300, 'SLIDE 1 · TOP CATEGORY', 1, GOLD, 36);
  card(270, 800, eo(seg(t, a + .2, a + .8)), '#FF3B6E', '#7A1FA2', 'FOOD DELIVERY', (cx, top) => { bagIcon(cx, top + 260, 1.1 + .05 * Math.sin(t * 6)); txt(Math.round(ORDERS * eo(seg(t, a + 1.0, a + 3.0))) + ' ORDERS', cx, top + 420, 62, '#fff'); txt('#1 IN YOUR CITY', cx, top + 500, 28, 'rgba(255,255,255,.85)', 380, 800); });
  card(810, 800, eo(seg(t, a + .5, a + 1.1)), '#1FBF8F', '#1D4FA8', 'SAVINGS', (cx, top) => { piggy(cx, top + 260, 1.1); txt('12 TRANSFERS', cx, top + 420, 60, '#fff'); txt('EVERY PAYDAY', cx, top + 500, 28, 'rgba(255,255,255,.85)', 380, 800); });
  heroes(t, POSE.holdCup(t), POSE.holdCup(t));
  caption('ONE WAS PROUD. ONE WAS QUIET.', 1800, fade(t, a + 3.2, S.s3, .25), '#fff', 46);
}
// S3 — slide 2: the "little things" per month
function s3(t) {
  const a = S.s3; halves(t); chip(540, 300, 'SLIDE 2 · EVERY MONTH', 1, GOLD, 36);
  let sum = 0; LITTLE.forEach(([n, v], i) => { if (t > a + .9 + i * .9) sum += v * eo(seg(t, a + .9 + i * .9, a + 1.3 + i * .9)); });
  card(270, 800, eo(seg(t, a + .2, a + .7)), '#FF8A3B', '#B0204A', 'LITTLE THINGS', (cx, top) => { LITTLE.forEach(([n, v], i) => { const k = eo(seg(t, a + .9 + i * .9, a + 1.2 + i * .9)); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; txt(n, cx - 70, top + 230 + i * 80, 28, '#fff', 230, 800); txt('$' + v, cx + 150, top + 230 + i * 80, 36, '#fff', 120); ctx.restore(); });
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(cx - 180, top + 455, 360, 4); txt(fmt(sum) + '/MO', cx, top + 520, 60, '#fff'); });
  card(810, 800, eo(seg(t, a + .5, a + 1.0)), '#1FBF8F', '#1D4FA8', 'AUTO-SAVE', (cx, top) => { jar(cx, top + 420, .15 + .5 * seg(t, a + 1.0, a + 4.5), '#FFFFFF', ''); txt(fmt(MO) + '/MO', cx, top + 520, 60, '#fff'); });
  heroes(t, POSE.holdCup(t), POSE.holdCup(t));
  caption('"IT\'S JUST $12."', 1800, fade(t, a + 3.6, S.s4, .25), IM, 56);
}
// S4 — slide 3: the year in one number
function s4(t) {
  const a = S.s4; halves(t); chip(540, 300, 'SLIDE 3 · YOUR YEAR', 1, GOLD, 36);
  card(270, 800, eo(seg(t, a + .2, a + .7)), '#E0244B', '#3A0F3A', 'SPENT ON LITTLE THINGS', (cx, top) => { txt(fmt(SPENT * eo(seg(t, a + .8, a + 2.6))), cx, top + 270, 78, '#fff'); txt('LEFT IN THE BANK', cx, top + 400, 28, 'rgba(255,255,255,.85)', 380, 800); txt('$0', cx, top + 480, 86, '#FFD0D4'); });
  card(810, 800, eo(seg(t, a + .5, a + 1.0)), '#16B07F', '#0F3A6A', 'SAVED IN 2026', (cx, top) => { txt(fmt(Y1 * eo(seg(t, a + 1.0, a + 2.8))), cx, top + 270, 78, '#fff'); txt('$300/MO · 5% / YEAR', cx, top + 400, 28, 'rgba(255,255,255,.85)', 380, 800); txt('+' + fmt(Y1 - SPENT) + ' INTEREST', cx, top + 480, 40, '#fff'); });
  heroes(t, t > a + 2.8 ? POSE.sad(t) : POSE.holdCup(t), t > a + 2.8 ? POSE.cheer(t) : POSE.holdCup(t), t > a + 2.8 ? 0 : 1);
  caption('SAME $300. OPPOSITE YEAR.', 1800, fade(t, a + 2.9, S.s5, .25), '#fff', 52);
}
// S5 — New Year rooftop, fireworks: if the next 10 years go the same way
function s5(t) {
  const a = S.s5; nightSky(t, '#070A18', '#1A1430'); city(t, 1500, 200, .9);
  [[200, 520, 0, C.gold], [860, 460, .5, C.red], [540, 380, 1.1, C.mint], [300, 360, 1.9, C.sky], [780, 560, 2.5, C.gold], [520, 600, 3.2, C.red], [180, 440, 3.9, C.mint]].forEach(([x, y, d, c]) => firework(x, y, a + d, t, c));
  ctx.fillStyle = '#12141E'; ctx.fillRect(-60, 1500, W + 120, 500); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(-60, 1500, W + 120, 6); ground(1700, '#151724');
  chip(540, 300, '2027 → 2036 · THE SAME HABIT', 1, GOLD, 36);
  const u = eio(seg(t, a + .5, a + 3.6)), m = Math.round(u * 120);
  ctx.fillStyle = 'rgba(8,9,14,.78)'; ctx.beginPath(); ctx.roundRect(90, 690, 900, 560, 24); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(150, 1200); ctx.lineTo(950, 1200); ctx.moveTo(150, 1200); ctx.lineTo(150, 800); ctx.stroke();
  chartLine(150, 1200, 800, 340, i => fv(MO, .08, i) / Y10, 120, PL, m / 120, 10); chartLine(150, 1200, 800, 340, i => 0, 120, IM, m / 120, 8);
  txt('YEAR ' + Math.max(1, Math.ceil(m / 12)), 540, 760, 34, '#fff', 400, 800);
  txt(fmt(fv(MO, .08, m)), 700, 1080 - 240 * u, 64, PL, 360); txt('$0', 880, 1160, 48, IM, 200);
  const p = figure(270, 1700, 115, POSE.sad(t), A), q = figure(810, 1700, 115, POSE.stand(t), { ...B, dir: -1 });
  tag(270, 1300, '1 · IMPULSE', IM, 1); tag(810, 1300, '2 · PLANNER', PL, 1);
  caption('$300/MONTH · 8%/YEAR · 10 YEARS', 1790, 1, 'rgba(255,255,255,.75)', 32); caption(fmt(Y10) + ' VS $0.', 1870, fade(t, a + 3.6, S.s6, .25), GOLD, 58);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,150,160'); spotlight(830, 0, 1460, 240, .1, '150,255,210');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), GOLD, 70);
  caption('HOW MUCH DID YOU', 540, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 46); caption('SAVE IN 2026? $___', 610, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  const p = figure(250, 1450, 135, POSE.holdCup(t), { ...A, alpha: k }); phoneGlow(p.handF[0], p.handF[1] - 8, .7 * k); figure(830, 1450, 135, POSE.cheer(t), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'IMPULSE', IM, k); tag(830, 850, 'PLANNER', PL, k);
  chip(250, 770, 'SPENDS THE "LITTLE"', eo(seg(t, a + .6, a + 1.0)), IM, 26); chip(830, 750, 'SAVES IT FIRST', eo(seg(t, a + .8, a + 1.2)), PL, 28);
  chip(250, 1580, '1', k, IM, 70); chip(830, 1580, '2', k, PL, 70);
  caption('COMMENT 1 OR 2 ↓', 1740, eo(seg(t, a + 1.0, a + 1.4)), '#fff', 52);
  const fo = seg(t, DUR - .6, DUR); if (fo > 0) dim(fo);
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; dim(1 - Math.abs(u * 2 - 1)); }
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else if (t < S.s6) s5(t); else s6(t);
  for (const x of [S.s2, S.s3, S.s4, S.s5, S.s6]) flashCut(t, x - .12);
  vignette(.35); grain(t, .04);
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); for (let i = 0; i < 5; i++) ev(i * .28, 'step'); ev(1.5, 'buzz'); ev(1.6, 'pop'); ev(2.0, 'tap');
ev(S.s2 + .2, 'rise'); ev(S.s2 + .5, 'rise'); for (let i = 0; i < 10; i++) ev(S.s2 + 1.0 + i * .2, 'tap'); ev(S.s2 + 3.2, 'hit');
ev(S.s3 + .2, 'rise'); for (let i = 0; i < 3; i++) { ev(S.s3 + .9 + i * .9, 'pop'); ev(S.s3 + 1.0 + i * .9, 'buzz'); } for (let i = 0; i < 6; i++) ev(S.s3 + 1.0 + i * .6, 'coin'); ev(S.s3 + 3.6, 'hit');
ev(S.s4 + .2, 'rise'); for (let i = 0; i < 9; i++) ev(S.s4 + 1.0 + i * .2, 'coin'); ev(S.s4 + 2.9, 'hit');
ev(S.s5, 'build'); [0, .5, 1.1, 1.9, 2.5, 3.2, 3.9].forEach(d => ev(S.s5 + d, 'gun')); ev(S.s5 + 3.6, 'win');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
