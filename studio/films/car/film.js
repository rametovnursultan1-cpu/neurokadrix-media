// Wordless reel: LOOKS RICH vs IS RICH · same $3,000 salary · car on a loan vs investing the same payment · 5 years later
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, mix, figure, tag, caption, chip, fade, nightSky, city, rain, vignette, grain, spotlight, boot, car } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.4, s3: 10.6, s4: 17.6, s5: 23.8 }, DUR = 30.5;
const LR = C.gold, LRC = '#FFE9B0', IR = C.mint, RED = C.red;
// Assumptions (computed in code): $30,000 car loan, 9%/yr, 60 months → payment ≈ $623/month.
// Same $623/month invested at 8%/yr (monthly compounding) for 60 months ≈ $45,776. Car loses 15%/yr → $30,000·0.85^5 ≈ $13,311. Paid 623·60 = $37,380.
const LOAN = 30000, rl = .09 / 12, PAY = Math.round(LOAN * rl / (1 - Math.pow(1 + rl, -60))), ri = .08 / 12;
const FV = m => PAY * (Math.pow(1 + ri, m) - 1) / ri, CARV = m => LOAN * Math.pow(.85, m / 12);
const fmt = v => '$' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
console.log('PAY', PAY, 'FV60', Math.round(FV(60)), 'CAR60', Math.round(CARV(60)), 'PAID', PAY * 60);
function coin(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s * Math.max(.15, Math.abs(Math.cos(rot))), s); ctx.shadowColor = C.gold; ctx.shadowBlur = 18; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = '#B8860B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 18, 0, TAU); ctx.stroke(); ctx.fillStyle = '#B8860B'; ctx.font = '900 24px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('$', 0, 1); ctx.restore(); }
function ground(y = 1640) { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#22263A'); g.addColorStop(1, '#0E1018'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider(k = 1) { ctx.save(); ctx.globalAlpha = .4 * k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function busStop(x, y) { ctx.save(); ctx.strokeStyle = '#3A4258'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x - 170, y); ctx.lineTo(x - 170, y - 420); ctx.lineTo(x + 170, y - 420); ctx.stroke(); ctx.fillStyle = 'rgba(124,200,255,.08)'; ctx.fillRect(x - 165, y - 410, 330, 300); ctx.fillStyle = '#2B3142'; ctx.fillRect(x - 190, y - 440, 380, 26);
  ctx.fillStyle = '#7CC8FF'; ctx.beginPath(); ctx.arc(x + 120, y - 500, 30, 0, TAU); ctx.fill(); ctx.fillStyle = '#0B0D14'; ctx.font = '900 30px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('B', x + 120, y - 498); ctx.strokeStyle = '#3A4258'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + 120, y - 470); ctx.lineTo(x + 120, y - 440); ctx.stroke(); ctx.restore(); }
function coinPile(x, y, n, k = 1) { for (let i = 0; i < n; i++) { const row = Math.floor(Math.sqrt(i * 2)), inRow = i - row * (row + 1) / 2; } let i = 0; for (let r = 0; i < n; r++) for (let c = 0; c <= 6 - r && i < n; c++, i++) coin(x + (c - (6 - r) / 2) * 44, y - r * 34, .8 * k, 0); }
// S1 — payday
function s1(t) {
  nightSky(t, '#0B0F1E', '#161C30'); city(t, 1640, t * 15, .9); ground(); spotlight(300, 0, 1500, 260, .16); spotlight(780, 0, 1500, 260, .16);
  for (let i = 0; i < 24; i++) { const u = (t - .6 - hash(i) * .8) / 1.1; if (u < 0 || u > 1) continue; coin(i % 2 ? lerp(680, 880, hash(i * 3)) : lerp(200, 400, hash(i * 3)), lerp(250, 1300, eio(u)), .8, t * 8 + i); }
  const val = fmt(lerp(0, 3000, eo(seg(t, .8, 2.2))));
  const a = figure(300, 1660, 165, POSE.stand(t), { col: LRC, glow: LR }), b = figure(780, 1660, 165, POSE.stand(t + 1), { dir: -1, glow: IR });
  tag(a.head[0], a.head[1] - 120, 'LOOKS RICH', LR, eo(seg(t, .3, .6)), val); tag(b.head[0], b.head[1] - 120, 'IS RICH', IR, eo(seg(t, .5, .8)), val);
  chip(540, 300, 'PAYDAY', fade(t, .1, S.s2, .25), C.gold, 44);
  caption('SAME SALARY.', 1760, fade(t, 1.6, S.s2, .25)); caption('DIFFERENT CHOICE.', 1850, fade(t, 2.4, S.s2, .25), C.gold, 56);
}
// S2 — year 0: loan car vs bus + invest the same amount
function s2(t) {
  const a = S.s2; nightSky(t, '#0B0F1E', '#161C30'); city(t, 1640, 80 + t * 15, .9); ground();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); rain(t, 90, .35, -.2); busStop(800, 1640); ctx.restore();
  divider();
  const drop = eo(seg(t, a + .3, a + 1.0)); ctx.save(); ctx.globalAlpha = drop; car(330, lerp(1300, 1640, drop), .8, { col: LR }); ctx.restore();
  if (t > a + 1.0 && t < a + 1.4) { ctx.fillStyle = `rgba(255,210,92,${.4 * (1 - seg(t, a + 1.0, a + 1.4))})`; ctx.fillRect(0, 0, 540, H); }
  const p = figure(80, 1660, 130, t > a + 1.0 ? POSE.cheer(t) : POSE.stand(t), { col: LRC, glow: LR }); tag(150, 1060, 'LOOKS RICH', LR, 1);
  chip(270, 700, 'LOAN ' + fmt(LOAN) + ' · 9%', fade(t, a + 1.2, S.s3, .2), '#fff', 30); chip(270, 820, '−' + fmt(PAY) + ' / MONTH', fade(t, a + 2.0, S.s3, .2), RED, 36);
  const q = figure(760, 1660, 130, POSE.stand(t), { glow: IR }); tag(760, 1060, 'IS RICH', IR, 1);
  for (let i = 0; i < 6; i++) { const u = clamp((t - a - 2.6 - i * .3) / .6); if (u <= 0 || u >= 1) continue; coin(lerp(800, 960, u), lerp(1300, 1500, u) - Math.sin(u * Math.PI) * 140, .7, t * 9); }
  ctx.save(); ctx.translate(960, 1560); ctx.fillStyle = 'rgba(92,242,184,.12)'; ctx.strokeStyle = IR; ctx.lineWidth = 6; ctx.shadowColor = IR; ctx.shadowBlur = 20; ctx.beginPath(); ctx.roundRect(-70, -90, 140, 160, 24); ctx.fill(); ctx.stroke(); ctx.restore();
  chip(810, 700, '+' + fmt(PAY) + ' / MONTH', fade(t, a + 2.6, S.s3, .2), IR, 36); chip(810, 820, 'INVEST · 8% / YEAR', fade(t, a + 3.2, S.s3, .2), '#fff', 28);
  chip(540, 300, 'YEAR 0', fade(t, a, S.s3, .2), '#fff', 44);
}
// S3 — five years fly
function s3(t) {
  const a = S.s3, u = seg(t, a + .3, S.s4 - .6), m = Math.round(u * 60);
  nightSky(t, '#0B0F1E', '#161C30'); city(t, 1640, 200 + t * 40, .8); ground(); divider(.7);
  chip(540, 300, 'YEAR ' + Math.max(1, Math.ceil(m / 12)), 1, C.gold, 46);
  car(330, 1640, .8, { col: LR, dull: u }); const p = figure(80, 1660, 130, POSE.sad(t), { col: LRC, glow: LR }); tag(150, 1060, 'LOOKS RICH', LR, 1);
  chip(270, 620, 'CAR WORTH', 1, '#fff', 26); ctx.save(); ctx.font = '900 64px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = LR; ctx.shadowColor = LR; ctx.shadowBlur = 16; ctx.fillText(fmt(CARV(m)), 270, 730); ctx.restore();
  chip(270, 840, 'PAID ' + fmt(PAY * m), 1, RED, 30);
  // chart right
  ctx.save(); ctx.translate(600, 1170); ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(400, 0); ctx.moveTo(0, 0); ctx.lineTo(0, -270); ctx.stroke();
  ctx.strokeStyle = IR; ctx.lineWidth = 9; ctx.shadowColor = IR; ctx.shadowBlur = 24; ctx.beginPath(); for (let k = 0; k <= m; k++) { const x = k / 60 * 400, y = -FV(k) / FV(60) * 250; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  const q = figure(780, 1660, 120, POSE.walk(t * 7), { glow: IR }); tag(860, 1240, 'IS RICH', IR, 1);
  caption('SAME ' + fmt(PAY) + ' EVERY MONTH.', 1800, 1, '#fff', 50);
  chip(810, 620, 'PORTFOLIO', 1, '#fff', 26); ctx.save(); ctx.font = '900 64px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = IR; ctx.shadowColor = IR; ctx.shadowBlur = 16; ctx.fillText(fmt(FV(m)), 810, 730); ctx.restore();
  chip(810, 840, 'PUT IN ' + fmt(PAY * m), 1, '#fff', 28);
}
// S4 — year 5 reveal
function s4(t) {
  const a = S.s4; nightSky(t, '#0B0F1E', '#161C30'); city(t, 1640, 400, .7); ground(); spotlight(780, 0, 1600, 320, .22, '180,255,220');
  car(330, 1640, .8, { col: LR, dull: 1 }); const p = figure(80, 1660, 130, POSE.sad(t), { col: LRC, glow: LR, alpha: .85 }); tag(260, 1120, 'LOOKS RICH', LR, 1, fmt(CARV(60)));
  coinPile(800, 1600, Math.round(28 * eo(seg(t, a + .3, a + 1.6))));
  const q = figure(640, 1660, 140, t > a + 1.6 ? POSE.cheer(t) : POSE.stand(t), { glow: IR, blur: 70 }); tag(800, 1120, 'IS RICH', IR, 1, fmt(FV(60) * eo(seg(t, a + .3, a + 1.6))));
  chip(540, 300, 'YEAR 5', 1, C.gold, 46);
  caption('WHO LOOKED RICH?', 480, fade(t, a + .8, S.s5, .25), LR, 66); caption('WHO GOT RICH?', 570, fade(t, a + 2.2, S.s5, .25), IR, 66);
  caption('LOAN $30,000 · 9% · 5 YRS · CAR −15%/YR · INVEST 8%/YR', 1830, fade(t, a + .5, S.s5, .25), 'rgba(255,255,255,.75)', 28);
  vignette(.4);
}
// S5 — the choice
function s5(t) {
  const a = S.s5; nightSky(t, '#07080E', '#0E1220');
  caption('RICH IS WHAT YOU SHOW.', 420, eo(seg(t, a + .2, a + .6)), LRC, 60); caption('WEALTH IS WHAT YOU KEEP.', 510, eo(seg(t, a + 1.0, a + 1.4)), IR, 60);
  const k = eo(seg(t, a + 1.8, a + 2.3));
  const p = figure(310, 1450, 140, POSE.cheer(t), { col: LRC, glow: LR, alpha: k }); const q = figure(770, 1450, 140, POSE.stand(t), { alpha: k, glow: IR, dir: -1 });
  tag(p.head[0], p.head[1] - 60, 'LOOKS RICH', LR, k); tag(q.head[0], q.head[1] - 60, 'IS RICH', IR, k);
  chip(310, 1580, '1', k, LR, 70); chip(770, 1580, '2', k, IR, 70);
  caption('WHICH ONE ARE YOU?', 820, eo(seg(t, a + 2.6, a + 3.0)), C.gold, 70);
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
for (let i = 0; i < 10; i++) ev(.7 + i * .12, 'coin'); ev(.3, 'tag'); ev(.5, 'tag'); ev(1.6, 'hit'); ev(2.4, 'hit');
ev(S.s2 + 1.0, 'win'); ev(S.s2 + 1.2, 'tag'); ev(S.s2 + 2.0, 'buzz'); ev(S.s2, 'rain', { until: S.s3 }); for (let i = 0; i < 6; i++) ev(S.s2 + 2.6 + i * .3 + .5, 'coin'); ev(S.s2 + 3.2, 'tag');
ev(S.s3, 'build'); for (let k = 0; k < 5; k++) { ev(S.s3 + .3 + k * 1.3, 'hit'); ev(S.s3 + .9 + k * 1.3, 'coin'); }
for (let i = 0; i < 14; i++) ev(S.s4 + .3 + i * .09, 'coin'); ev(S.s4 + .8, 'hit'); ev(S.s4 + 2.2, 'hit');
[S.s2, S.s3, S.s4, S.s5].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s5, 'end'); ev(S.s5 + .2, 'hit'); ev(S.s5 + 1.0, 'hit'); ev(S.s5 + 2.6, 'hit'); ev(S.s5 + 3.4, 'tag');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
