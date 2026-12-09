// Wordless reel: SAME HOUR. DIFFERENT YEAR. · 1 hour/day scrolling vs reading · 30 pages/hour, 300-page books → books per year
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, vignette, grain, spotlight, boot, deskLamp, bed, book, bookStack, phoneGlow, BOOKC } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.4, s3: 7.6, s4: 10.8, s5: 16.6, s6: 22.0, s7: 25.8 }, DUR = 31.5;
const SC = C.sky, SCC = '#D6ECFF', RD = C.gold, RDC = '#FFF0C8';
const HOURS = 365, PAGES = 1 * 30 * 365, BOOKS = Math.floor(PAGES / 300); console.log('PAGES', PAGES, 'BOOKS', BOOKS);
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function floor(y = 1640) { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#201C28'); g.addColorStop(1, '#0C0B10'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); }
function feed(x, y, w, t, k = 1, n = 5) { // doom-scroll tiles sliding up
  ctx.save(); ctx.globalAlpha = k; ctx.beginPath(); ctx.rect(x - w / 2, y, w, n * 120); ctx.clip();
  const off = (t * 420) % 120; for (let i = -1; i < n + 1; i++) { const yy = y + i * 120 - off, id = Math.floor(t * 420 / 120) + i; ctx.fillStyle = `hsla(${(id * 67) % 360},70%,55%,.55)`; ctx.beginPath(); ctx.roundRect(x - w / 2 + 10, yy + 8, w - 20, 104, 14); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(x - w / 2 + 30, yy + 80, (w - 60) * (.4 + .5 * hash(id)), 10); ctx.beginPath(); ctx.arc(x + w / 2 - 50, yy + 40, 16, 0, TAU); ctx.fill(); }
  ctx.restore(); }
function heldBook(x, y, k = 1, rot = -.3) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = '#FFD25C'; ctx.fillRect(-38, -28, 76, 56); ctx.fillStyle = '#FFF8E6'; ctx.fillRect(-34, -24, 33, 48); ctx.fillRect(1, -24, 33, 48); ctx.restore(); }
function bedroom(t, x0 = 0, w = W) { ctx.fillStyle = '#0D0E18'; ctx.fillRect(x0, -60, w, H + 120); const g = ctx.createLinearGradient(0, 1640, 0, H); g.addColorStop(0, '#171826'); g.addColorStop(1, '#0A0A12'); ctx.fillStyle = g; ctx.fillRect(x0, 1640, w, 400); }
function scroller(x, y, t, s = 120) { // lying in bed, phone above face
  bed(x, y, 460); const p = figure(x + 40, y + 70, s, POSE.lieScroll(t), { col: SCC, glow: SC }); phoneGlow(p.handF[0], p.handF[1] + 10, 1); return p; }
// S1 — hook: 23:00, same hour
function s1(t) {
  bedroom(t); ctx.fillStyle = '#16120E'; ctx.fillRect(540, -60, 600, H + 120); floor(); ctx.save(); ctx.globalAlpha = .4; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 400); ctx.lineTo(540, 1680); ctx.stroke(); ctx.restore();
  const p = scroller(270, 1560, t); tag(270, 1180, 'SCROLLER', SC, eo(seg(t, .3, .6)));
  deskLamp(960, 1380, 1); ctx.fillStyle = '#2C2836'; ctx.fillRect(820, 1380, 230, 18); ctx.fillRect(1020, 1398, 16, 240);
  ctx.fillStyle = '#3A2F2A'; ctx.beginPath(); ctx.roundRect(640, 1500, 220, 70, 16); ctx.fill(); ctx.fillRect(640, 1380, 40, 190); ctx.fillRect(650, 1570, 16, 70); ctx.fillRect(830, 1570, 16, 70); // armchair
  const q = figure(760, 1600, 120, POSE.read(t), { col: RDC, glow: RD }); heldBook(q.handF[0] + 4, q.handF[1] - 12); tag(770, 1180, 'READER', RD, eo(seg(t, .5, .8)));
  chip(540, 300, '23:00', fade(t, .1, S.s2, .25), '#fff', 50); chip(540, 430, '1 HOUR · EVERY NIGHT', fade(t, .8, S.s2, .25), C.gold, 36);
  caption('SAME HOUR.', 1780, fade(t, 1.5, S.s2, .25)); caption('TWO DIFFERENT HABITS.', 1860, fade(t, 2.3, S.s2, .25), C.gold, 54);
}
// S2 — scroller full frame: feed, screen time
function s2(t) {
  const a = S.s2, d = Math.round(lerp(1, 60, seg(t, a, S.s3)));
  bedroom(t); const p = scroller(540, 1560, t, 150); tag(540, 1130, 'SCROLLER', SC, 1);
  feed(540, 480, 460, t, eo(seg(t, a + .2, a + .5)), 4);
  chip(540, 300, 'DAY ' + d, 1, '#fff', 44); chip(540, 1250, 'SCREEN TIME 1H', 1, SC, 34);
  caption('SCROLL. SCROLL. SCROLL.', 1800, fade(t, a + .4, S.s3, .2), SC, 54);
}
// S3 — reader on a night bus (new scene)
function bus(t) {
  ctx.fillStyle = '#121522'; ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.save(); ctx.beginPath(); ctx.rect(-60, 560, W + 120, 520); ctx.clip(); nightSky(t, '#0B1022', '#1A2240'); city(t, 1100, t * 600, 1); ctx.restore();
  ctx.fillStyle = '#1C2033'; for (let i = 0; i < 4; i++) ctx.fillRect(-60 + i * 340, 560, 40, 520); ctx.strokeStyle = '#2B3142'; ctx.lineWidth = 10; ctx.strokeRect(-60, 560, W + 120, 520);
  ctx.strokeStyle = '#8A93A8'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-60, 470); ctx.lineTo(W + 60, 470); ctx.moveTo(300, 470); ctx.lineTo(300, 1640); ctx.stroke(); // rail + pole
  ctx.fillStyle = '#2A2E44'; ctx.fillRect(700, 1360, 360, 60); ctx.fillRect(700, 1200, 40, 220); ctx.fillStyle = '#20243A'; ctx.fillRect(720, 1420, 30, 220); ctx.fillRect(1010, 1420, 30, 220); // seat
  const g = ctx.createLinearGradient(0, 1640, 0, H); g.addColorStop(0, '#22263A'); g.addColorStop(1, '#0C0D14'); ctx.fillStyle = g; ctx.fillRect(-60, 1640, W + 120, 400); }
function s3(t) {
  const a = S.s3, d = Math.round(lerp(61, 120, seg(t, a, S.s4))), sway = Math.sin(t * 3) * .04;
  bus(t); const q = figure(420, 1660, 160, { ...POSE.standRead(t), lean: sway }, { col: RDC, glow: RD }); heldBook(q.handF[0] + 6, q.handF[1] - 16, 1.2);
  tag(q.head[0], q.head[1] - 70, 'READER', RD, 1);
  const nb = Math.round(lerp(2, 4, seg(t, a, S.s4))); chip(540, 300, 'DAY ' + d, 1, '#fff', 44); chip(540, 420, 'BOOKS: ' + nb, 1, RD, 40);
  caption('30 PAGES. EVERY DAY.', 1800, fade(t, a + .3, S.s4, .2), RD, 54);
}
// S4 — split: the year flies. Hours scrolled vs book stack
function s4(t) {
  const a = S.s4, u = seg(t, a + .3, S.s5 - .5), d = Math.round(lerp(121, 365, u));
  bedroom(t, -60, 600); ctx.fillStyle = '#16120E'; ctx.fillRect(540, -60, 600, H + 120); floor();
  ctx.save(); ctx.globalAlpha = .4; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 400); ctx.lineTo(540, 1680); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); feed(270, 760, 380, t, .8, 3); scroller(250, 1560, t); ctx.restore(); tag(270, 1200, 'SCROLLER', SC, 1);
  deskLamp(1000, 1400, 1); ctx.fillStyle = '#2C2836'; ctx.fillRect(820, 1400, 240, 18); ctx.fillRect(1030, 1418, 16, 220);
  const nb = Math.round(lerp(4, BOOKS, u)); bookStack(910, 1400, Math.min(nb, 18), 160, 22);
  ctx.fillStyle = '#3A2F2A'; ctx.beginPath(); ctx.roundRect(600, 1500, 200, 70, 16); ctx.fill(); ctx.fillRect(610, 1570, 16, 70); ctx.fillRect(770, 1570, 16, 70);
  const q = figure(690, 1600, 115, POSE.read(t), { col: RDC, glow: RD }); heldBook(q.handF[0] + 4, q.handF[1] - 12); tag(690, 1200, 'READER', RD, 1);
  chip(540, 300, 'DAY ' + d, 1, C.gold, 46);
  chip(270, 520, 'HOURS SCROLLED', 1, '#fff', 26); bigNum(270, 620, String(Math.round(lerp(120, HOURS, u))), SC);
  chip(810, 520, 'BOOKS READ', 1, '#fff', 26); bigNum(810, 620, String(nb), RD);
  caption('DAY AFTER DAY.', 1800, fade(t, a + .4, S.s5, .25), '#fff', 54);
}
function bigNum(x, y, v, col, px = 90) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.fillText(v, x, y); ctx.restore(); }
// S5 — Dec 31: tower of books at sunrise
function s5(t) {
  const a = S.s5, sun = eo(seg(t, a, a + 3)), grow = eo(seg(t, a + .2, a + 1.8));
  const g = ctx.createLinearGradient(0, 0, 0, 1640); g.addColorStop(0, '#1A1838'); g.addColorStop(.6, '#6A3550'); g.addColorStop(1, '#FFB060'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, 1720);
  ctx.fillStyle = '#FFD9A0'; ctx.shadowColor = '#FFB060'; ctx.shadowBlur = 80; ctx.beginPath(); ctx.arc(860, 1500 - 260 * sun, 110, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
  city(t, 1640, 200, .7); floor();
  const n = Math.round(BOOKS * grow), bh = 21; bookStack(700, 1650, n, 230, bh); const top = 1650 - n * bh;
  const q = figure(700, top, 120, t > a + 2.2 ? POSE.cheer(t) : POSE.stand(t), { col: RDC, glow: RD, blur: 70 }); tag(700, Math.min(top - 400, 1240), 'READER', RD, 1);
  chip(700, Math.max(top + 60, 900), n + ' BOOKS', eo(seg(t, a + .3, a + .6)), RD, 34);
  // scroller at the bottom left, still on the phone
  const p = figure(220, 1660, 110, POSE.sad(t), { col: SCC, glow: SC, alpha: .9 }); phoneGlow(p.handF[0] + 10, p.handF[1] - 30, .8); tag(220, 1260, 'SCROLLER', SC, 1);
  chip(230, 1370, '365 HOURS', 1, SC, 28); chip(230, 1450, '0 BOOKS', 1, '#fff', 28);
  chip(540, 300, 'DECEMBER 31', 1, C.gold, 44);
  caption('SAME HOUR.', 1760, fade(t, a + 1.0, S.s6, .25), '#fff', 66); caption('DIFFERENT YEAR.', 1850, fade(t, a + 1.8, S.s6, .25), C.gold, 66);
}
// S6 — the math
function s6(t) {
  const a = S.s6; nightSky(t, '#0B0C16', '#14121E');
  chip(540, 330, '1 HOUR / DAY · 30 PAGES / HOUR', eo(seg(t, a + .1, a + .4)), '#fff', 32); chip(540, 440, '300-PAGE BOOKS', eo(seg(t, a + .3, a + .6)), '#fff', 32);
  const n = Math.round(BOOKS * eo(seg(t, a + .5, a + 2.2)));
  for (let i = 0; i < n; i++) { const c = i % 6, r = Math.floor(i / 6); book(300 + c * 96, 620 + r * 110, 64, 92, BOOKC[i % BOOKC.length], (hash(i) - .5) * .1); }
  bigNum(540, 1320, '= ' + n + ' BOOKS / YEAR', RD, 72);
  const p = figure(170, 1720, 90, POSE.sad(t), { col: SCC, glow: SC }); phoneGlow(p.handF[0] + 10, p.handF[1] - 24, .7);
  const q = figure(910, 1720, 90, POSE.cheer(t), { col: RDC, glow: RD, dir: -1 });
  caption('OR ' + HOURS + ' HOURS OF SCROLLING.', 1800, fade(t, a + 1.6, S.s7, .25), SC, 50);
}
// S7 — the choice
function s7(t) {
  const a = S.s7; nightSky(t, '#07080E', '#0E1220');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), C.gold, 70);
  const k = eo(seg(t, a + .4, a + .9));
  const p = figure(290, 1450, 140, POSE.sad(t), { col: SCC, glow: SC, alpha: k }); phoneGlow(p.handF[0] + 10, p.handF[1] - 30, k);
  const q = figure(790, 1450, 140, POSE.standRead(t), { alpha: k, col: RDC, glow: RD, dir: -1 }); heldBook(q.handF[0] - 6, q.handF[1] - 16, 1.2 * k, .3);
  tag(290, 1010, 'SCROLLER', SC, k); tag(790, 1010, 'READER', RD, k);
  chip(290, 790, 'SCREEN TIME 365H', eo(seg(t, a + .7, a + 1.1)), SC, 34); chip(790, 790, BOOKS + ' BOOKS', eo(seg(t, a + .9, a + 1.3)), RD, 40);
  chip(290, 1580, '1', k, SC, 70); chip(790, 1580, '2', k, RD, 70);
  caption('HOW MANY BOOKS DID YOU READ IN 2026?', 560, eo(seg(t, a + 1.6, a + 2.0)), '#fff', 40);
  caption('COMMENT 1 OR 2 ↓', 1740, eo(seg(t, a + 1.0, a + 1.4)), '#fff', 52);
  const fo = seg(t, DUR - .6, DUR); if (fo > 0) dim(fo);
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; dim(1 - Math.abs(u * 2 - 1)); }
const CUTS = [S.s2, S.s3, S.s4, S.s5, S.s6, S.s7];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else if (t < S.s6) s5(t); else if (t < S.s7) s6(t); else s7(t);
  for (const x of CUTS) flashCut(t, x - .12);
  grain(t, .04);
  const f = 1 - seg(t, 0, .2); if (f > 0) dim(f);
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(.1, 'tag'); ev(.3, 'tag'); ev(.5, 'tag'); ev(.8, 'pop'); ev(1.5, 'hit'); ev(2.3, 'hit');
for (let i = 0; i < 12; i++) ev(S.s2 + .2 + i * .26, 'tap'); ev(S.s2 + .3, 'buzz');
for (let i = 0; i < 4; i++) ev(S.s3 + .3 + i * .8, 'pop'); ev(S.s3 + .4, 'rise');
ev(S.s4, 'build'); for (let k = 0; k < 14; k++) ev(S.s4 + .4 + k * .36, 'pop');
for (let i = 0; i < 12; i++) ev(S.s5 + .2 + i * .13, 'pop'); ev(S.s5 + 1.0, 'hit'); ev(S.s5 + 1.8, 'win'); ev(S.s5 + 2.2, 'hit');
for (let i = 0; i < 12; i++) ev(S.s6 + .5 + i * .14, 'coin'); ev(S.s6 + 2.2, 'hit'); ev(S.s6 + 1.6, 'buzz');
CUTS.forEach(x => ev(x - .12, 'whoosh'));
ev(S.s7, 'end'); ev(S.s7 + .2, 'hit'); ev(S.s7 + 1.0, 'tag'); ev(S.s7 + 1.6, 'hit');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
