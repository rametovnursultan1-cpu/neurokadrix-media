// Wordless reel: +$1,000 RAISE · UPGRADER (lifestyle creep) vs INVESTOR ($1,000/month at 8%/year) · 5 years · then a layoff
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, rain, umbrella, vignette, grain, spotlight, boot, office, desk, car, chartLine, qcard, jar, phoneGlow } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.2, s3: 10.4, s4: 16.4, s5: 22.6, s6: 26.6 }, DUR = 31.6;
const UP = C.red, UPC = '#FFD0D4', IV = C.sky, IVC = '#D8EEFF', GOLD = C.gold;
// Raise: $2,000 → $3,000 / month. Upgrader adds $1,000 of monthly bills; investor invests $1,000/month at 8%/year (monthly comp.) for 60 months.
const OLD = 2000, NEW = 3000, RAISE = NEW - OLD, r = .08 / 12, N = 60, FV = m => RAISE * (Math.pow(1 + r, m) - 1) / r;
const BILLS = [['NEW PHONE', 60, 'phone'], ['CAR LEASE', 450, 'car'], ['BIGGER FLAT', 400, 'house'], ['DELIVERY', 90, 'bag']];
const BSUM = BILLS.reduce((s, b) => s + b[1], 0), FV5 = Math.round(FV(N)), PUT = RAISE * N, GAIN = FV5 - PUT, RUNWAY = Math.floor(FV5 / OLD);
console.log('BILLS', BSUM, 'FV5', FV5, 'PUT', PUT, 'GAIN', GAIN, 'RUNWAY_MONTHS', RUNWAY);
const fmt = v => '$' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function ground(y = 1660) { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#20232F'); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider(k = 1) { ctx.save(); ctx.globalAlpha = .35 * k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function bigNum(x, y, v, col, px = 64) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let s = px; while (ctx.measureText(v).width > 480 && s > 24) { s -= 2; ctx.font = `900 ${s}px Montserrat`; } ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillText(v, x, y); ctx.restore(); }
function halves(t) { nightSky(t, '#0C0B14', '#16141F'); ctx.fillStyle = 'rgba(255,60,80,.05)'; ctx.fillRect(0, 0, 540, H); ctx.fillStyle = 'rgba(124,200,255,.05)'; ctx.fillRect(540, 0, 540, H); spotlight(270, 0, 1660, 260, .12, '255,150,160'); spotlight(810, 0, 1660, 260, .12, '160,210,255'); ground(); divider(); }
function icon(kind, x, y, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.shadowColor = UP; ctx.shadowBlur = 22;
  if (kind === 'phone') { ctx.beginPath(); ctx.roundRect(-34, -62, 68, 124, 12); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 44, 6, 0, TAU); ctx.fill(); }
  if (kind === 'house') { ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(0, -70); ctx.lineTo(70, -10); ctx.moveTo(-54, -20); ctx.lineTo(-54, 60); ctx.lineTo(54, 60); ctx.lineTo(54, -20); ctx.stroke(); ctx.strokeRect(-16, 20, 32, 40); }
  if (kind === 'bag') { ctx.beginPath(); ctx.roundRect(-50, -30, 100, 86, 10); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -30, 26, Math.PI, TAU); ctx.stroke(); }
  ctx.restore(); if (kind === 'car') car(x, y + 60, .5 * k, { col: UP }); }
function box(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#8A6A44'; ctx.strokeStyle = '#5E4428'; ctx.lineWidth = 4; ctx.beginPath(); ctx.rect(-60, -50, 120, 80); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6E5234'; ctx.fillRect(-60, -50, 120, 14); ctx.fillStyle = '#5CF2B8'; ctx.fillRect(-30, -78, 10, 30); ctx.fillStyle = '#2E7D4F'; ctx.beginPath(); ctx.arc(-25, -84, 16, 0, TAU); ctx.fill(); ctx.restore(); }
// S1 — HOOK: payday notification, question on screen from frame 0
function s1(t) {
  office(t); desk(130, 1660, '#FF8A96'); desk(950, 1660, '#9FD4FF');
  const a = figure(340, 1680, 145, POSE.stand(t), { col: UPC, glow: UP }), b = figure(740, 1680, 145, POSE.stand(t + 1), { dir: -1, col: IVC, glow: IV });
  qcard('+$1,000 RAISE. WHERE DOES IT GO?', 300, 1, GOLD, 46);
  tag(a.head[0], a.head[1] - 80, '1 · UPGRADER', UP, eo(seg(t, .2, .5))); tag(b.head[0], b.head[1] - 80, '2 · INVESTOR', IV, eo(seg(t, .4, .7)));
  const k = eo(seg(t, .9, 1.3)); chip(540, 450, 'SALARY ' + fmt(OLD) + ' → ' + fmt(lerp(OLD, NEW, eo(seg(t, 1.2, 2.2)))), k, C.mint, 36);
  caption('SAME RAISE.', 1800, fade(t, 2.2, S.s2, .25), '#fff', 62);
}
// S2 — month 1: bills grow vs $1,000 into investments
function s2(t) {
  const a = S.s2; halves(t); chip(540, 300, 'MONTH 1', 1, GOLD, 44);
  let added = 0; BILLS.forEach(([name, p, kind], i) => { const t0 = a + .4 + i * 1.15, k = eo(seg(t, t0, t0 + .3)) * (1 - seg(t, t0 + .9, t0 + 1.1)); if (t > t0) added += p * eo(seg(t, t0, t0 + .5)); icon(kind, 270, 760, k * 1.2); if (k > .3) { chip(270, 930, name, k, '#fff', 30); bigNum(270, 1010, '+' + fmt(p) + '/MO', UP, 48); } });
  const left = NEW - OLD - added; chip(270, 560, 'LEFT ' + fmt(Math.max(0, left)), 1, left < 1 ? UP : '#fff', 36);
  const p = figure(270, 1680, 135, t < a + 5 ? POSE.cheer(t) : POSE.sad(t), { col: UPC, glow: UP }); tag(270, 1140, '1 · UPGRADER', UP, 1);
  const u = seg(t, a + .6, a + 4.8); jar(920, 1660, u * .5, IV, 'INVEST'); chip(810, 560, 'INVESTED ' + fmt(RAISE * eo(u)), 1, IV, 36); chip(810, 680, 'LIFE: SAME ' + fmt(OLD), eo(seg(t, a + 1.2, a + 1.5)), '#fff', 28); { const kk = eo(seg(t, a + .8, a + 1.2)); if (kk > 0) { chip(810, 930, 'AUTO-INVEST', kk, '#fff', 30); bigNum(810, 1010, '+' + fmt(RAISE) + '/MO', IV, 48); } }
  const q = figure(710, 1680, 135, POSE.stand(t), { col: IVC, glow: IV }); phoneGlow(q.handF[0], q.handF[1] - 10, .8); tag(710, 1140, '2 · INVESTOR', IV, 1);
  caption('THE RAISE IS GONE. MONTH 1.', 1800, fade(t, a + 5.0, S.s3, .25), UP, 48);
}
// S3 — 5 years fly
function s3(t) {
  const a = S.s3, u = seg(t, a + .3, S.s4 - .6), m = Math.round(eio(u) * N); halves(t);
  chip(540, 300, 'YEAR ' + Math.max(1, Math.ceil(m / 12)), 1, GOLD, 46);
  chip(270, 440, 'SAVINGS', 1, '#fff', 28); bigNum(270, 530, '$0', UP, 70);
  BILLS.forEach(([n, p, kind], i) => { const ph = ((t - a) * 1.6 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.font = '900 40px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = UP; ctx.fillText('−' + fmt(p), 160 + (i % 2) * 220, 760 + Math.floor(i / 2) * 170 - ph * 80); ctx.restore(); });
  chip(270, 1180, 'PAID BILLS ' + fmt(BSUM * m), 1, UP, 30);
  const p = figure(270, 1680, 130, POSE.walk(t * 6), { col: UPC, glow: UP });
  chip(810, 440, 'PORTFOLIO', 1, '#fff', 28); bigNum(810, 530, fmt(FV(m)), IV, 64);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(600, 1080); ctx.lineTo(1020, 1080); ctx.moveTo(600, 1080); ctx.lineTo(600, 640); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.setLineDash([12, 10]); chartLine(600, 1080, 420, 400, i => RAISE * i / FV5, N, 'rgba(255,255,255,.5)', m / N, 4); ctx.restore();
  chartLine(600, 1080, 420, 400, i => FV(i) / FV5, N, IV, m / N, 9); chip(810, 1180, 'PUT IN ' + fmt(RAISE * m), 1, '#fff', 30);
  const q = figure(810, 1680, 130, POSE.walk(t * 6 + 1), { col: IVC, glow: IV });
}
// S4 — year 5: both laid off in the rain
function s4(t) {
  const a = S.s4; nightSky(t, '#090B14', '#121626'); city(t, 1660, 300, .85); ground(); rain(t, 160, .4);
  chip(540, 300, 'YEAR 5', 1, GOLD, 46); qcard('LAID OFF.', 430, eo(seg(t, a + .2, a + .5)), UP, 64);
  const w = seg(t, a, a + 1.6);
  const p = figure(lerp(140, 270, w), 1680, 135, w < 1 ? POSE.walk(t * 7) : POSE.carry(t), { col: UPC, glow: UP }); box(p.handF[0] + 10, p.handF[1] + 10, .8); tag(270, 1130, '1 · UPGRADER', UP, 1);
  const q = figure(lerp(940, 810, w), 1680, 135, w < 1 ? POSE.walk(t * 7) : POSE.carry(t), { dir: -1, col: IVC, glow: IV }); box(q.handF[0] - 10, q.handF[1] + 10, .8);
  const uk = eo(seg(t, a + 2.2, a + 2.8)); if (uk > 0) { ctx.save(); ctx.globalAlpha = uk; umbrella(810, 1180 - 40 * uk, 150, IV); ctx.restore(); } tag(810, 1060, '2 · INVESTOR', IV, 1);
  chip(270, 640, 'MONEY LEFT FOR', eo(seg(t, a + 1.4, a + 1.7)), '#fff', 28); bigNum(270, 740, '0 MONTHS', UP, 60);
  chip(810, 640, 'MONEY LEFT FOR', eo(seg(t, a + 1.8, a + 2.1)), '#fff', 28); bigNum(810, 740, RUNWAY + ' MONTHS', IV, 60);
  caption('SAME STORM. DIFFERENT ROOF.', 1800, fade(t, a + 3.0, S.s5, .25), '#fff', 50);
}
// S5 — the bill
function s5(t) {
  const a = S.s5; halves(t); const k1 = eo(seg(t, a + .2, a + .5)), k2 = eo(seg(t, a + .8, a + 1.1));
  chip(540, 300, '5 YEARS OF THE SAME RAISE', 1, GOLD, 40);
  chip(270, 500, 'SPENT ON UPGRADES', k1, '#fff', 26); bigNum(270, 600, fmt(BSUM * N), UP, 70); chip(270, 740, 'NOW HAS', k2, '#fff', 28); bigNum(270, 840, '$0', UP, 80);
  chip(810, 500, 'INVESTED', k1, '#fff', 28); bigNum(810, 600, fmt(PUT), IV, 70); chip(810, 740, 'NOW HAS', k2, '#fff', 28); bigNum(810, 840, fmt(FV5 * eo(seg(t, a + .8, a + 2.0))), IV, 72);
  const p = figure(270, 1680, 130, POSE.sad(t), { col: UPC, glow: UP }); tag(270, 1120, '1 · UPGRADER', UP, 1);
  const q = figure(810, 1680, 130, POSE.stand(t), { dir: -1, col: IVC, glow: IV }); tag(810, 1120, '2 · INVESTOR', IV, 1);
  caption('+$1,000/MONTH · 8%/YEAR · 5 YEARS', 1780, 1, 'rgba(255,255,255,.75)', 32); caption('SAME RAISE. +' + fmt(GAIN) + '.', 1860, fade(t, a + 1.6, S.s6, .25), GOLD, 54);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,150,160'); spotlight(830, 0, 1460, 240, .1, '160,210,255');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), GOLD, 70);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 140, POSE.cheer(t), { col: UPC, glow: UP, alpha: k }); figure(830, 1450, 140, POSE.stand(t), { alpha: k, col: IVC, glow: IV, dir: -1 });
  tag(250, 860, 'UPGRADER', UP, k); tag(830, 890, 'INVESTOR', IV, k);
  chip(250, 760, 'SPEND THE RAISE', eo(seg(t, a + .6, a + 1.0)), UP, 30); chip(830, 760, 'INVEST THE RAISE', eo(seg(t, a + .8, a + 1.2)), IV, 30);
  chip(250, 1580, '1', k, UP, 70); chip(830, 1580, '2', k, IV, 70);
  caption('WHAT % OF YOUR SALARY', 545, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46); caption('DO YOU SAVE? ___%', 615, eo(seg(t, a + 1.5, a + 1.9)), '#fff', 46);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(1.0, 'pop'); for (let i = 0; i < 6; i++) ev(1.2 + i * .15, 'coin'); ev(2.2, 'hit');
for (let i = 0; i < 4; i++) { ev(S.s2 + .4 + i * 1.15, 'pop'); ev(S.s2 + .5 + i * 1.15, 'buzz'); }
for (let i = 0; i < 8; i++) ev(S.s2 + .6 + i * .5, 'coin'); ev(S.s2 + 5.0, 'hit');
ev(S.s3, 'build'); for (let k = 0; k < 9; k++) { ev(S.s3 + .4 + k * .6, 'tap'); ev(S.s3 + .45 + k * .6, 'coin'); }
ev(S.s4, 'rain', { until: S.s5 }); ev(S.s4 + .2, 'hit'); for (let i = 0; i < 6; i++) ev(S.s4 + i * .27, 'step'); ev(S.s4 + 1.4, 'buzz'); ev(S.s4 + 2.2, 'rise'); ev(S.s4 + 3.0, 'hit');
ev(S.s5 + .2, 'hit'); ev(S.s5 + .8, 'rise'); for (let i = 0; i < 6; i++) ev(S.s5 + .9 + i * .18, 'coin'); ev(S.s5 + 1.6, 'hit');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
