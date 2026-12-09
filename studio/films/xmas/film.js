// Wordless reel: GIFTS ON A CREDIT CARD vs GIFT FUND · $1,500 of gifts · 25% APR, $50/month minimum vs $125/month jar
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, vignette, grain, spotlight, boot, snow, xmasTree, jar } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.4, s4: 17.2, s5: 22.6, s6: 26.2 }, DUR = 32;
const IM = C.red, IMC = '#FFD0D4', PN = C.mint, PNC = '#D4FFEE';
// Credit card: $1,500 at 25% APR (monthly 25/12 %), fixed $50 payment, no new purchases.
const B0 = 1500, r = .25 / 12, PAY = 50; const BAL = [B0]; let tot = 0, n = 0, b = B0;
while (b > 0.005) { b *= 1 + r; const p = Math.min(PAY, b); b -= p; tot += p; n++; BAL.push(b); }
const MONTHS = n, INTEREST = Math.round(tot - B0), OWE12 = Math.round(BAL[12]), PAID12 = 12 * PAY, FUND = 125 * 12;
console.log('MONTHS', MONTHS, 'YEARS', (MONTHS / 12).toFixed(1), 'INTEREST', INTEREST, 'TOTAL', Math.round(tot), 'OWES_AFTER_12', OWE12, 'FUND', FUND);
const fmt = v => '$' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function mall(t, k = 1) { // dark mall, lights off; only the tree glows
  ctx.fillStyle = '#07080D'; ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.fillStyle = '#0D0F18'; for (let i = 0; i < 4; i++) { ctx.fillRect(40 + i * 270, 640, 220, 560); } // shop windows
  ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) ctx.strokeRect(40 + i * 270, 640, 220, 560);
  ctx.fillStyle = 'rgba(255,200,110,.05)'; ctx.fillRect(-60, 560, W + 120, 30);
  const g = ctx.createLinearGradient(0, 1600, 0, H); g.addColorStop(0, '#171A26'); g.addColorStop(1, '#0A0B12'); ctx.fillStyle = g; ctx.fillRect(-60, 1600, W + 120, 400);
  ctx.fillStyle = 'rgba(255,200,110,.07)'; ctx.beginPath(); ctx.ellipse(540, 1660, 420, 50, 0, 0, TAU); ctx.fill();
}
function bag(x, y, col, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(-40, -90, 80, 90, 6); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -90, 20, Math.PI, 0); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(-6, -60, 12, 30); ctx.fillRect(-20, -50, 40, 10); ctx.restore(); }
const BAGC = ['#FF3B4E', '#FFD25C', '#7CC8FF', '#C08CFF', '#5CF2B8', '#FF9F43'];
function card(x, y, rot = 0, k = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = '#2A1830'; ctx.strokeStyle = IM; ctx.lineWidth = 4; ctx.shadowColor = IM; ctx.shadowBlur = 20; ctx.beginPath(); ctx.roundRect(-60, -38, 120, 76, 10); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = '#FFD25C'; ctx.fillRect(-44, -14, 24, 18); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-44, 14, 80, 6); ctx.restore(); }
function terminal(x, y) { ctx.save(); ctx.fillStyle = '#1D2030'; ctx.strokeStyle = '#3A4258'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x - 70, y - 120, 140, 200, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5CF2B8'; ctx.globalAlpha = .7; ctx.fillRect(x - 50, y - 100, 100, 50); ctx.restore(); ctx.fillStyle = '#2B3142'; ctx.fillRect(x - 240, y + 80, 480, 26); ctx.fillRect(x - 220, y + 106, 22, 230); ctx.fillRect(x + 198, y + 106, 22, 230); }
function receipt(x, y, len, lines) { ctx.save(); ctx.fillStyle = '#F2EFE6'; ctx.beginPath(); ctx.rect(x - 70, y, 140, len); ctx.fill(); ctx.fillStyle = '#555'; ctx.font = '700 18px Montserrat'; ctx.textAlign = 'center'; lines.forEach((l, i) => { if (22 + i * 28 < len) ctx.fillText(l, x, y + 22 + i * 28); }); ctx.restore(); }
function divider(k = 1) { ctx.save(); ctx.globalAlpha = .4 * k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 400); ctx.lineTo(540, 1660); ctx.stroke(); ctx.restore(); }
function bigNum(x, y, v, col, px = 64) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillText(v, x, y); ctx.restore(); }
function debtBar(x, y, w, frac, k = 1) { ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(x - w / 2, y, w, 26); ctx.fillStyle = IM; ctx.shadowColor = IM; ctx.shadowBlur = 14; ctx.fillRect(x - w / 2, y, w * clamp(frac), 26); ctx.restore(); }
// S1 — the dark mall, only the tree glows
function s1(t) {
  mall(t); xmasTree(540, 1600, 820, t, eo(seg(t, .1, .8))); snow(t, 50, .35);
  const a = figure(200, 1680, 140, POSE.stand(t), { col: IMC, glow: IM }), b = figure(880, 1680, 140, POSE.stand(t + 1), { dir: -1, col: PNC, glow: PN });
  tag(a.head[0], a.head[1] - 70, 'IMPULSE', IM, eo(seg(t, .4, .7))); tag(b.head[0], b.head[1] - 70, 'PLANNER', PN, eo(seg(t, .6, .9)));
  chip(540, 300, 'DECEMBER 2026', fade(t, .1, S.s2, .25), C.gold, 44); chip(540, 420, 'GIFT LIST: ' + fmt(B0), fade(t, .9, S.s2, .25), '#fff', 36);
  caption('SAME GIFTS.', 1780, fade(t, 1.5, S.s2, .25)); caption('DIFFERENT WAY TO PAY.', 1860, fade(t, 2.3, S.s2, .25), C.gold, 54);
}
// S2 — checkout: card swipe vs paying from the gift fund
function s2(t) {
  const a = S.s2; mall(t); ctx.save(); ctx.globalAlpha = .5; xmasTree(540, 1600, 700, t, .6); ctx.restore(); divider();
  // left: impulse swipes
  terminal(300, 1290); const swipes = Math.min(5, Math.floor((t - a - .4) / .55) + 1);
  const p = figure(110, 1680, 120, POSE.give(.6 + .4 * Math.sin((t - a) * 11) * (t < a + 3.2 ? 1 : 0)), { col: IMC, glow: IM }); card(p.handF[0] + 30, p.handF[1], -.3, .7);
  tag(110, 1150, 'IMPULSE', IM, 1);
  receipt(300, 1390, lerp(0, 230, seg(t, a + .5, a + 3.2)), ['GIFTS', '$420', '$310', '$290', '$480', 'TOTAL $1,500']);
  for (let i = 0; i < swipes; i++) bag(60 + i * 90, 1760, BAGC[i], .9);
  chip(270, 620, 'CREDIT CARD · 25% APR', fade(t, a + .6, S.s3, .2), IM, 28); chip(270, 740, 'OWES ' + fmt(lerp(0, B0, seg(t, a + .5, a + 3.2))), fade(t, a + .8, S.s3, .2), '#fff', 36);
  chip(270, 860, 'MIN. ' + fmt(PAY) + ' / MONTH', fade(t, a + 3.4, S.s3, .2), C.gold, 30);
  // right: planner opens the gift fund
  const fill = 1 - eo(seg(t, a + 2.2, a + 3.4)); jar(880, 1560, fill, PN, 'GIFT FUND');
  const q = figure(700, 1680, 120, t > a + 3.4 ? POSE.cheer(t) : POSE.stand(t), { col: PNC, glow: PN }); tag(700, 1150, 'PLANNER', PN, 1);
  for (let i = 0; i < Math.round(5 * eo(seg(t, a + 2.6, a + 3.6))); i++) bag(620 + i * 90, 1760, BAGC[(i + 2) % 6], .9);
  chip(810, 620, 'SAVED ' + fmt(125) + ' / MONTH', fade(t, a + .9, S.s3, .2), PN, 28); chip(810, 740, 'SINCE JANUARY', fade(t, a + 1.2, S.s3, .2), '#fff', 28); chip(810, 860, 'PAID CASH ✓', fade(t, a + 3.4, S.s3, .2), PN, 34);
  chip(540, 300, 'CHECKOUT', 1, C.gold, 44);
}
// S3 — 2027: months fly
function s3(t) {
  const a = S.s3, u = seg(t, a + .4, S.s4 - .5), m = Math.min(12, Math.floor(u * 12) + (u > 0 ? 1 : 0)), mm = Math.max(1, m);
  nightSky(t, '#0B0D18', '#151A2A'); snow(t, 40, .25); divider(.7);
  const g = ctx.createLinearGradient(0, 1640, 0, H); g.addColorStop(0, '#1A1D2A'); g.addColorStop(1, '#0A0B12'); ctx.fillStyle = g; ctx.fillRect(-60, 1640, W + 120, 400);
  chip(540, 300, MON[mm - 1] + ' 2027', 1, C.gold, 46);
  // left: paying the minimum
  chip(270, 560, 'PAID ' + fmt(PAY * m), 1, '#fff', 30); chip(270, 680, 'STILL OWES', 1, IM, 26); bigNum(270, 790, fmt(BAL[m]), IM, 70); debtBar(270, 860, 400, BAL[m] / B0);
  const p = figure(270, 1660, 130, POSE.sad(t), { col: IMC, glow: IM }); tag(270, 1150, 'IMPULSE', IM, 1);
  // monthly payment flying out
  const fu = ((t - a) % (6.3 / 12)) / (6.3 / 12); ctx.save(); ctx.globalAlpha = 1 - fu; ctx.font = '900 40px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = IM; ctx.fillText('−$50', 270, 1000 - fu * 60); ctx.restore();
  // right: refilling the fund
  chip(810, 560, '+' + fmt(125) + ' / MONTH', 1, PN, 30); chip(810, 680, 'GIFT FUND', 1, '#fff', 26); bigNum(810, 790, fmt(125 * m), PN, 70);
  jar(910, 1640, m / 12, PN); const q = figure(700, 1660, 130, POSE.walk(t * 6), { col: PNC, glow: PN }); tag(700, 1150, 'PLANNER', PN, 1);
  caption('MINIMUM PAYMENT. EVERY MONTH.', 1800, fade(t, a + .5, S.s4, .25), '#fff', 46);
}
// S4 — December 2027: Christmas again
function s4(t) {
  const a = S.s4; mall(t); xmasTree(540, 1600, 760, t, 1); snow(t, 50, .35);
  const p = figure(190, 1680, 140, POSE.sad(t), { col: IMC, glow: IM, alpha: .9 }); tag(190, 1110, 'IMPULSE', IM, 1);
  const q = figure(890, 1680, 140, t > a + 1.2 ? POSE.cheer(t) : POSE.stand(t), { dir: -1, col: PNC, glow: PN }); tag(890, 1060, 'PLANNER', PN, 1);
  for (let i = 0; i < 3; i++) bag(760 + i * 80, 1700, BAGC[i + 1], .8);
  chip(540, 300, 'DECEMBER 2027', 1, C.gold, 46); caption('CHRISTMAS CAME AGAIN.', 420, fade(t, a + .3, S.s5, .25), '#fff', 56);
  chip(250, 560, 'STILL OWES', eo(seg(t, a + .8, a + 1.1)), IM, 28); bigNum(250, 660, fmt(OWE12), IM, 62);
  chip(830, 560, 'GIFT FUND', eo(seg(t, a + 1.0, a + 1.3)), PN, 28); bigNum(830, 660, fmt(FUND) + ' ✓', PN, 62);
  caption('NEW GIFTS. OLD DEBT.', 1800, fade(t, a + 1.8, S.s5, .25), IM, 54);
}
// S5 — the bill
function s5(t) {
  const a = S.s5; nightSky(t, '#0A0B14', '#120E1C'); spotlight(270, 0, 1640, 280, .14, '255,120,130'); spotlight(810, 0, 1640, 280, .14, '140,255,210'); divider();
  const g = ctx.createLinearGradient(0, 1640, 0, H); g.addColorStop(0, '#1A1D2A'); g.addColorStop(1, '#0A0B12'); ctx.fillStyle = g; ctx.fillRect(-60, 1640, W + 120, 400);
  const k1 = eo(seg(t, a + .2, a + .5)), k2 = eo(seg(t, a + .7, a + 1.0));
  chip(270, 560, 'PAID OFF IN', k1, '#fff', 28); bigNum(270, 670, MONTHS + ' MONTHS', IM, 58); chip(270, 790, 'INTEREST', k2, '#fff', 28); bigNum(270, 890, '+' + fmt(INTEREST * eo(seg(t, a + .7, a + 1.8))), IM, 72);
  chip(810, 560, 'PAID OFF IN', k1, '#fff', 28); bigNum(810, 670, '0 MONTHS', PN, 58); chip(810, 790, 'INTEREST', k2, '#fff', 28); bigNum(810, 890, '$0', PN, 72);
  const p = figure(270, 1660, 130, POSE.sad(t), { col: IMC, glow: IM }); tag(270, 1150, 'IMPULSE', IM, 1);
  const q = figure(810, 1660, 130, POSE.stand(t), { dir: -1, col: PNC, glow: PN }); tag(810, 1150, 'PLANNER', PN, 1);
  caption('$1,500 · 25% APR · $50 / MONTH MINIMUM', 1780, 1, 'rgba(255,255,255,.75)', 30); caption('SAME GIFTS. +' + fmt(INTEREST) + '.', 1860, fade(t, a + 1.4, S.s6, .25), C.gold, 50);
}
// S6 — the choice
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); ctx.save(); ctx.globalAlpha = .35; xmasTree(540, 1460, 620, t, .6); ctx.restore();
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), C.gold, 70);
  const k = eo(seg(t, a + .4, a + .9));
  const p = figure(250, 1450, 140, POSE.sad(t), { col: IMC, glow: IM, alpha: k }); card(p.handF[0] + 20, p.handF[1] - 10, -.3, .6 * k);
  const q = figure(830, 1450, 140, POSE.cheer(t), { alpha: k, col: PNC, glow: PN, dir: -1 });
  tag(250, 940, 'IMPULSE', IM, k); tag(830, 905, 'PLANNER', PN, k);
  chip(250, 760, 'CREDIT CARD', eo(seg(t, a + .7, a + 1.1)), IM, 36); chip(830, 760, 'GIFT FUND', eo(seg(t, a + .9, a + 1.3)), PN, 36);
  chip(250, 1580, '1', k, IM, 70); chip(830, 1580, '2', k, PN, 70);
  caption('HOW MUCH WILL YOU SPEND ON GIFTS? $___', 560, eo(seg(t, a + 1.6, a + 2.0)), '#fff', 38);
  caption('COMMENT 1 OR 2 ↓', 1740, eo(seg(t, a + 1.0, a + 1.4)), '#fff', 52);
  const fo = seg(t, DUR - .6, DUR); if (fo > 0) dim(fo);
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; dim(1 - Math.abs(u * 2 - 1)); }
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else if (t < S.s6) s5(t); else s6(t);
  for (const x of [S.s2, S.s3, S.s4, S.s5, S.s6]) flashCut(t, x - .12);
  grain(t, .04);
  const f = 1 - seg(t, 0, .2); if (f > 0) dim(f);
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(.2, 'rise'); ev(.4, 'tag'); ev(.6, 'tag'); ev(.9, 'pop'); ev(1.5, 'hit'); ev(2.3, 'hit');
for (let i = 0; i < 5; i++) { ev(S.s2 + .4 + i * .55, 'tap'); ev(S.s2 + .5 + i * .55, 'buzz'); }
for (let i = 0; i < 6; i++) ev(S.s2 + 2.4 + i * .18, 'coin'); ev(S.s2 + 3.4, 'win'); ev(S.s2 + 3.4, 'hit');
ev(S.s3, 'build'); for (let k = 0; k < 12; k++) { ev(S.s3 + .4 + k * .53, 'tap'); ev(S.s3 + .45 + k * .53, 'coin'); }
ev(S.s4 + .3, 'hit'); ev(S.s4 + .8, 'buzz'); ev(S.s4 + 1.2, 'win'); ev(S.s4 + 1.8, 'hit');
ev(S.s5 + .2, 'hit'); ev(S.s5 + .7, 'buzz'); ev(S.s5 + 1.4, 'hit');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .2, 'hit'); ev(S.s6 + 1.0, 'tag'); ev(S.s6 + 1.6, 'hit');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
