// Wordless reel: LATTE ($5 a day at the cafe) vs THERMOS (brews at home, invests the same $150/month) · 10 years · 8%/year
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, vignette, grain, spotlight, boot, cafe, cup, thermos, steam, chartLine, qcard, jar } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.2, s3: 10.2, s4: 17.0, s5: 22.4, s6: 26.4 }, DUR = 31.5;
const LA = C.orange, LAC = '#FFE2B8', TH = C.mint, THC = '#D4FFEE', GOLD = C.gold;
// $5/day × 30 = $150/month. Invested monthly at 8%/year (monthly compounding) for 120 months.
const PM = 150, r = .08 / 12, FV = m => PM * (Math.pow(1 + r, m) - 1) / r, YRS = 10, N = YRS * 12;
const FV10 = Math.round(FV(N)), PAID = PM * N, GAIN = FV10 - PAID, CUPS = 30 * N;
console.log('FV10', FV10, 'PAID', PAID, 'GAIN', GAIN, 'CUPS', CUPS);
const fmt = v => '$' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','), num = v => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function ground(y = 1660) { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#20232F'); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider(k = 1) { ctx.save(); ctx.globalAlpha = .35 * k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function neon(text, x, y, px, col, t) { const fl = Math.sin(t * 23 + x) > -.93 ? 1 : .4; ctx.save(); ctx.font = `900 ${px}px Montserrat`; if ('letterSpacing' in ctx) ctx.letterSpacing = '6px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = fl; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.fillText(text, x, y); ctx.restore(); }
function bigNum(x, y, v, col, px = 64) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let s = px; while (ctx.measureText(v).width > 480 && s > 24) { s -= 2; ctx.font = `900 ${s}px Montserrat`; } ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillText(v, x, y); ctx.restore(); }
function halves(t) { // warm left (cafe), cool right (home)
  nightSky(t, '#0B0D16', '#141826'); ctx.fillStyle = 'rgba(255,150,80,.06)'; ctx.fillRect(0, 0, 540, H); ctx.fillStyle = 'rgba(92,242,184,.04)'; ctx.fillRect(540, 0, 540, H);
  spotlight(270, 0, 1660, 260, .12, '255,190,130'); spotlight(810, 0, 1660, 260, .12, '150,255,215'); ground(); divider(); }
function withCup(f, t, k = 1) { cup(f.handF[0] + 6, f.handF[1] - 6, .9, LA, k); steam(f.handF[0] + 6, f.handF[1] - 60, t, k); }
function withThermos(f, s = .8) { thermos(f.handF[0] + 4, f.handF[1] - 4, s, TH); }
function mountains(t, x0, x1, sunK = 1) { const g = ctx.createLinearGradient(0, 300, 0, 1660); g.addColorStop(0, '#1C2450'); g.addColorStop(.6, '#B0566A'); g.addColorStop(1, '#FFB27A'); ctx.fillStyle = g; ctx.fillRect(x0, 0, x1 - x0, 1700);
  ctx.fillStyle = '#FFE3A8'; ctx.shadowColor = '#FFD27A'; ctx.shadowBlur = 60; ctx.beginPath(); ctx.arc((x0 + x1) / 2 + 60, 1240 - 200 * sunK, 80, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#3A2A48'; ctx.beginPath(); ctx.moveTo(x0, 1500); ctx.lineTo(x0 + 140, 1260); ctx.lineTo(x0 + 260, 1380); ctx.lineTo(x0 + 420, 1180); ctx.lineTo(x1, 1420); ctx.lineTo(x1, 1700); ctx.lineTo(x0, 1700); ctx.fill();
  ctx.fillStyle = '#1E1A2A'; ctx.beginPath(); ctx.moveTo(x0, 1700); ctx.lineTo(x0, 1600); ctx.lineTo((x0 + x1) / 2 - 40, 1480); ctx.lineTo((x0 + x1) / 2 + 40, 1480); ctx.lineTo(x1, 1620); ctx.lineTo(x1, 1700); ctx.fill(); }
// S1 — HOOK: the question is on screen from frame 0
function s1(t) {
  cafe(t); const a = figure(300, 1680, 150, POSE.holdCup(t), { col: LAC, glow: LA }), b = figure(780, 1680, 150, POSE.holdCup(t + 1), { dir: -1, col: THC, glow: TH });
  withCup(a, t); thermos(b.handF[0] - 4, b.handF[1] - 4, .8, TH);
  qcard('$5 A DAY ON COFFEE. IS IT A LOT?', 300, 1, GOLD, 46);
  tag(a.head[0], a.head[1] - 80, '1 · LATTE', LA, eo(seg(t, .2, .5))); tag(b.head[0], b.head[1] - 80, '2 · THERMOS', TH, eo(seg(t, .4, .7)));
  chip(540, 450, '$5 × 30 DAYS = ' + fmt(PM) + ' / MONTH', fade(t, 1.1, S.s2, .25), '#fff', 32);
  caption("IT'S JUST $5.", 1800, fade(t, 2.2, S.s2, .25), '#fff', 60);
}
// S2 — month 1: 30 cups vs 30 × $5 into the invest jar
function s2(t) {
  const a = S.s2, u = seg(t, a + .5, a + 4.6), d = Math.max(1, Math.min(30, Math.ceil(u * 30))), dd = u > 0 ? d : 0; halves(t);
  chip(540, 300, 'DAY ' + Math.max(1, dd) + ' / 30', 1, GOLD, 44); neon('COFFEE', 270, 520, 60, '#FF9A5A', t);
  // left: cups pile (6 per row), hero drinks
  for (let i = 0; i < dd; i++) { const row = Math.floor(i / 6), col = i % 6; cup(70 + col * 40 + row * 20, 1630 - row * 64, .8, LA); }
  const ph = ((t - a) * 7.3) % 1, sip = t > a + .5 && t < a + 4.6 && ph < .5;
  const p = figure(400, 1680, 135, sip ? POSE.drink(t) : POSE.holdCup(t), { col: LAC, glow: LA }); withCup(p, t);
  tag(400, 1110, '1 · LATTE', LA, 1); chip(270, 660, 'SPENT ' + fmt(5 * dd), 1, LA, 36);
  if (sip) { ctx.save(); ctx.globalAlpha = 1 - ph * 2; ctx.font = '900 40px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = LA; ctx.fillText('−$5', 400, 1000 - ph * 120); ctx.restore(); }
  // right: thermos + invest jar
  jar(930, 1660, dd / 30 * .9, TH, 'INVEST'); const q = figure(700, 1680, 135, sip ? POSE.drink(t) : POSE.holdCup(t), { col: THC, glow: TH }); withThermos(q);
  tag(700, 1110, '2 · THERMOS', TH, 1); chip(810, 660, 'INVESTED ' + fmt(5 * dd), 1, TH, 36);
  if (sip) { ctx.save(); ctx.globalAlpha = 1 - ph * 2; ctx.font = '900 40px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = TH; ctx.fillText('+$5', 930, 1300 - ph * 120); ctx.restore(); }
  caption('SAME ' + fmt(PM) + '. DIFFERENT PLACE.', 1800, fade(t, a + 4.4, S.s3, .25), '#fff', 50);
}
// S3 — years fly: cups counter vs growing chart
function s3(t) {
  const a = S.s3, u = seg(t, a + .3, S.s4 - .6), m = Math.round(eio(u) * N), y = Math.max(1, Math.ceil(m / 12)); halves(t);
  chip(540, 300, 'YEAR ' + y, 1, GOLD, 46);
  // left: cups grid filling (each icon = 100 cups)
  chip(270, 440, 'CUPS', 1, '#fff', 28); bigNum(270, 530, num(30 * m), LA, 64);
  const icons = Math.round(30 * m / 100); for (let i = 0; i < Math.min(36, icons); i++) cup(95 + (i % 6) * 70, 660 + Math.floor(i / 6) * 80, .75, LA);
  chip(270, 1180, 'SPENT ' + fmt(PM * m), 1, LA, 34);
  const p = figure(270, 1680, 130, Math.sin(t * 5) > 0 ? POSE.drink(t) : POSE.holdCup(t), { col: LAC, glow: LA }); withCup(p, t);
  // right: chart (portfolio) vs dashed (money put in)
  chip(810, 440, 'PORTFOLIO', 1, '#fff', 28); bigNum(810, 530, fmt(FV(m)), TH, 64);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(600, 1080); ctx.lineTo(1020, 1080); ctx.moveTo(600, 1080); ctx.lineTo(600, 640); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.setLineDash([12, 10]); chartLine(600, 1080, 420, 400, i => PM * i / FV10, N, 'rgba(255,255,255,.5)', m / N, 4); ctx.restore();
  chartLine(600, 1080, 420, 400, i => FV(i) / FV10, N, TH, m / N, 9);
  chip(810, 1180, 'PUT IN ' + fmt(PM * m), 1, '#fff', 30);
  const q = figure(810, 1680, 130, POSE.walk(t * 6), { col: THC, glow: TH }); withThermos(q, .7);
}
// S4 — year 10: still in the cafe vs a sunrise with the thermos
function s4(t) {
  const a = S.s4; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); nightSky(t, '#0C0D14', '#141623'); ctx.fillStyle = 'rgba(255,150,80,.07)'; ctx.fillRect(0, 0, 540, H); neon('COFFEE', 270, 640, 60, '#FF9A5A', t); ctx.fillStyle = '#2A2230'; ctx.fillRect(0, 1380, 540, 40); ctx.fillStyle = '#1E1924'; ctx.fillRect(0, 1420, 540, 240); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); mountains(t, 540, 1080, eo(seg(t, a, a + 2.5))); ctx.restore(); ground(); divider(.6);
  chip(540, 300, 'YEAR 10', 1, GOLD, 46);
  const p = figure(270, 1680, 140, POSE.holdCup(t), { col: LAC, glow: LA }); withCup(p, t); tag(270, 1100, '1 · LATTE', LA, 1);
  chip(270, 800, 'SAVED', eo(seg(t, a + .5, a + .8)), '#fff', 28); bigNum(270, 890, '$0', LA, 80);
  const q = figure(810, 1680, 140, t > a + 1 ? POSE.cheer(t) : POSE.stand(t), { dir: -1, col: THC, glow: TH }); tag(810, 1050, '2 · THERMOS', TH, 1);
  chip(810, 800, 'PORTFOLIO', eo(seg(t, a + .7, a + 1.0)), '#fff', 28); bigNum(810, 890, fmt(FV10), TH, 72);
  caption('SAME COFFEE. DIFFERENT VIEW.', 1800, fade(t, a + 1.4, S.s5, .25), '#fff', 50);
}
// S5 — the bill
function s5(t) {
  const a = S.s5; halves(t); const k1 = eo(seg(t, a + .2, a + .5)), k2 = eo(seg(t, a + .8, a + 1.1));
  chip(540, 300, '10 YEARS LATER', 1, GOLD, 44);
  chip(270, 500, 'PAID FOR COFFEE', k1, '#fff', 28); bigNum(270, 600, fmt(PAID), LA, 70); chip(270, 740, 'NOW HAS', k2, '#fff', 28); bigNum(270, 840, '$0', LA, 80);
  chip(810, 500, 'INVESTED', k1, '#fff', 28); bigNum(810, 600, fmt(PAID), TH, 70); chip(810, 740, 'NOW HAS', k2, '#fff', 28); bigNum(810, 840, fmt(FV10 * eo(seg(t, a + .8, a + 2.0))), TH, 72);
  const p = figure(270, 1680, 130, POSE.sad(t), { col: LAC, glow: LA }); tag(270, 1120, '1 · LATTE', LA, 1);
  const q = figure(810, 1680, 130, POSE.stand(t), { dir: -1, col: THC, glow: TH }); withThermos(q, .7); tag(810, 1120, '2 · THERMOS', TH, 1);
  caption('$5/DAY · $150/MONTH · 8%/YEAR · 10 YEARS', 1780, 1, 'rgba(255,255,255,.75)', 30); caption('SAME $5. +' + fmt(GAIN) + '.', 1860, fade(t, a + 1.6, S.s6, .25), GOLD, 54);
}
// S6 — the choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,190,130'); spotlight(830, 0, 1460, 240, .1, '150,255,215');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), GOLD, 70);
  const k = eo(seg(t, a + .3, a + .8));
  const p = figure(250, 1450, 140, POSE.holdCup(t), { col: LAC, glow: LA, alpha: k }); withCup(p, t, k);
  const q = figure(830, 1450, 140, POSE.cheer(t), { alpha: k, col: THC, glow: TH, dir: -1 });
  tag(250, 890, 'LATTE', LA, k); tag(830, 860, 'THERMOS', TH, k);
  chip(250, 760, 'CAFE EVERY DAY', eo(seg(t, a + .6, a + 1.0)), LA, 32); chip(830, 760, 'BREW + INVEST', eo(seg(t, a + .8, a + 1.2)), TH, 32);
  chip(250, 1580, '1', k, LA, 70); chip(830, 1580, '2', k, TH, 70);
  caption('HOW MUCH DO YOU SPEND', 545, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46); caption('ON COFFEE A MONTH? $___', 615, eo(seg(t, a + 1.5, a + 1.9)), '#fff', 46);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(1.1, 'pop'); ev(2.2, 'hit');
for (let i = 0; i < 30; i += 2) { ev(S.s2 + .5 + i * 4.1 / 30, 'coin'); ev(S.s2 + .55 + i * 4.1 / 30, 'tap'); }
ev(S.s2 + 4.4, 'hit');
ev(S.s3, 'build'); for (let k = 0; k < 10; k++) { ev(S.s3 + .4 + k * .6, 'tap'); ev(S.s3 + .45 + k * .6, 'coin'); }
ev(S.s4 + .5, 'buzz'); ev(S.s4 + 1, 'win'); ev(S.s4 + 1.4, 'hit');
ev(S.s5 + .2, 'hit'); ev(S.s5 + .8, 'rise'); for (let i = 0; i < 6; i++) ev(S.s5 + .9 + i * .18, 'coin'); ev(S.s5 + 1.6, 'hit');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
