// Wordless reel: START AT 20 vs START AT 30 · $200/month at 8%/year · EARLY invests age 20–30 then STOPS, LATE invests age 30–60 · who has more at 60?
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, mix, figure, tag, caption, chip, fade, nightSky, city, road, lamp, vignette, grain, spotlight, boot, jar, desk, chartLine, qcard, phoneGlow } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.4, s3: 10.2, s4: 15.0, s5: 21.0, s6: 26.4 }, DUR = 31.4;
const EA = C.gold, EAC = '#FFF0C2', LA = '#C08CFF', LAC = '#EBDDFF', GOLD = C.gold;
const P = 200, r = .08 / 12, fv = m => P * (Math.pow(1 + r, m) - 1) / r;
const E30 = fv(120), E = m => m <= 120 ? fv(m) : E30 * Math.pow(1 + r, m - 120); // early: months from age 20
const L = m => m <= 120 ? 0 : fv(m - 120); // late: starts at 30
const E60 = Math.round(E(480)), L60 = Math.round(L(480)), EPUT = P * 120, LPUT = P * 360;
console.log('E30', Math.round(E30), 'E60', E60, 'EPUT', EPUT, 'L60', L60, 'LPUT', LPUT, 'DIFF', E60 - L60);
const fmt = v => '$' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function ground(y = 1660, c1 = '#20232F') { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider() { ctx.save(); ctx.globalAlpha = .3; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function big(x, y, v, col, px = 64, w = 470) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; let s = px; while (ctx.measureText(v).width > w && s > 22) { s -= 2; ctx.font = `900 ${s}px Montserrat`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillText(v, x, y); ctx.restore(); }
function hud(x, y, w, h) { ctx.fillStyle = 'rgba(8,9,14,.75)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 16); ctx.fill(); }
function party(t, x0, x1) { // dark club: disco ball + rotating coloured beams
  ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, H); ctx.clip(); ctx.fillStyle = '#0D0816'; ctx.fillRect(x0, 0, x1 - x0, H); const cx = (x0 + x1) / 2;
  ['255,59,78', '124,200,255', '192,140,255', '255,210,92'].forEach((c, i) => { const an = Math.sin(t * 1.3 + i * 1.6) * .6; ctx.save(); ctx.translate(cx, 640); ctx.rotate(an); const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, `rgba(${c},.35)`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.lineTo(180, 1100); ctx.lineTo(-180, 1100); ctx.closePath(); ctx.fill(); ctx.restore(); });
  ctx.fillStyle = '#C9CCD6'; ctx.beginPath(); ctx.arc(cx, 640, 46, 0, TAU); ctx.fill(); for (let i = 0; i < 18; i++) { ctx.fillStyle = hash(i + Math.floor(t * 6)) > .5 ? '#fff' : '#6A6F80'; ctx.fillRect(cx - 40 + (i % 6) * 14, 610 + Math.floor(i / 6) * 20, 10, 10); }
  ctx.strokeStyle = '#555'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, 594); ctx.stroke(); ctx.restore(); }
function sunset(t) { const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#1A1238'); g.addColorStop(.6, '#7A2E5A'); g.addColorStop(1, '#FF8A4A'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, 1400);
  ctx.fillStyle = '#FFD25C'; ctx.shadowColor = '#FFB03B'; ctx.shadowBlur = 80; ctx.beginPath(); ctx.arc(540, 1300, 190, Math.PI, TAU); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#2A1E46'; ctx.fillRect(-60, 1300, W + 120, 400); for (let i = 0; i < 14; i++) { ctx.fillStyle = `rgba(255,190,110,${.35 - i * .02})`; const w = 360 - i * 18 + 20 * Math.sin(t * 2 + i); ctx.fillRect(540 - w / 2, 1320 + i * 26, w, 6); }
  ctx.fillStyle = '#3A2A3A'; ctx.fillRect(-60, 1660, W + 120, 400); }
function cane(x, y, k = 1) { ctx.save(); ctx.strokeStyle = '#8A6A44'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 150 * k); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 4, y - 26, x - 26, y - 16); ctx.stroke(); ctx.restore(); }
const AE = { col: EAC, glow: EA }, AL = { col: LAC, glow: LA };
// S1 — HOOK: both 20, same $200 a month. Question on screen from frame 0.
function s1(t) {
  nightSky(t, '#0A0E1C', '#151A2C'); city(t, 1660, t * 40, .9); lamp(540, 1660, t, 600); road(t, 1660, 0);
  qcard('WHO HAS MORE AT 60?', 300, 1, GOLD, 56);
  chip(540, 450, 'BOTH AGE 20', eo(seg(t, .3, .6)), '#fff', 36);
  const a = figure(300, 1680, 135, POSE.stand(t), AE), b = figure(780, 1680, 135, POSE.stand(t + 1), { ...AL, dir: -1 });
  tag(300, 1130, '1 · STARTS AT 20', EA, eo(seg(t, .2, .5))); tag(780, 1130, '2 · STARTS AT 30', LA, eo(seg(t, .4, .7)));
  hud(540, 800, 900, 300); chip(300, 720, 'PLAN', eo(seg(t, .8, 1.1)), '#fff', 26); big(300, 810, '$200/MO', EA, 60); chip(300, 900, 'AGE 20 → 30', eo(seg(t, 1.2, 1.5)), EA, 28);
  chip(780, 720, 'PLAN', eo(seg(t, 1.0, 1.3)), '#fff', 26); big(780, 810, '$200/MO', LA, 60); chip(780, 900, 'AGE 30 → 60', eo(seg(t, 1.4, 1.7)), LA, 28);
  caption('SAME $200. 8% A YEAR.', 1800, fade(t, 1.8, S.s2, .25), '#fff', 54);
}
// S2 — age 20→30: 1 saves while 2 parties
function s2(t) {
  const a = S.s2, u = eio(seg(t, a + .3, S.s3 - .6)), m = Math.round(u * 120); nightSky(t, '#0B0A14', '#15131F'); party(t, 540, 1080); ground(); divider();
  chip(540, 300, 'AGE ' + (20 + Math.floor(m / 12)), 1, GOLD, 48);
  desk(250, 1660, '#FFE08A'); const p = figure(250, 1660 - 110, 120, POSE.sitDesk(t), AE); ctx.fillStyle = '#2B3142'; ctx.fillRect(200, 1550, 100, 16); ctx.fillRect(240, 1566, 16, 94);
  jar(420, 1660, .1 + .8 * u, EA, ''); tag(270, 1060, '1 · STARTS AT 20', EA, 1);
  const q = figure(810, 1680, 125, POSE.cheer(t * 1.3), AL); tag(810, 1060, '2 · "LATER."', LA, 1);
  hud(540, 560, 980, 260); chip(270, 470, 'INVESTED', 1, '#fff', 26); big(270, 560, fmt(P * m), EA, 60); chip(270, 650, 'NOW WORTH ' + fmt(E(m)), 1, EA, 26);
  chip(810, 470, 'INVESTED', 1, '#fff', 26); big(810, 560, '$0', LA, 60); chip(810, 650, 'SPENT ON FUN', 1, LA, 26);
  caption('10 YEARS. $200 EVERY MONTH.', 1800, fade(t, a + .5, S.s3, .25), '#fff', 50);
}
// S3 — age 30: 1 STOPS forever, 2 starts and pays until 60
function s3(t) {
  const a = S.s3; nightSky(t, '#0A0C16', '#141826'); ground(); divider();
  chip(540, 300, 'AGE 30', 1, GOLD, 48);
  qcard('1 STOPS. FOREVER.', 470, eo(seg(t, a + .3, a + .6)), EA, 50);
  // 1 relaxes in a chair, jar sealed
  ctx.fillStyle = '#3A3550'; ctx.beginPath(); ctx.roundRect(80, 1540, 220, 30, 10); ctx.fill(); ctx.fillRect(90, 1570, 16, 90); ctx.fillRect(276, 1570, 16, 90); ctx.fillRect(80, 1400, 26, 150);
  figure(190, 1660 - 110, 120, POSE.sit(t), AE); jar(425, 1660, .9, EA, ''); chip(425, 1440, 'LOCKED', eo(seg(t, a + .8, a + 1.1)), EA, 24);
  tag(270, 1080, '1 · ADDS $0 MORE', EA, 1);
  const w = seg(t, a + 1.2, a + 2.6); const q = figure(lerp(620, 780, w), 1680, 125, w < 1 && w > 0 ? POSE.walk(t * 7) : POSE.stand(t), { ...AL, dir: 1 }); jar(960, 1660, .05 + .1 * seg(t, a + 2.6, S.s4), LA, '');
  tag(790, 1080, '2 · STARTS NOW', LA, eo(seg(t, a + 1.2, a + 1.5)));
  qcard('2 PAYS $200 UNTIL 60.', 650, eo(seg(t, a + 1.6, a + 1.9)), LA, 44);
  hud(540, 900, 980, 200); chip(270, 850, 'HAS', 1, '#fff', 24); big(270, 930, fmt(E30), EA, 56); chip(810, 850, 'HAS', 1, '#fff', 24); big(810, 930, '$0', LA, 56);
  caption('WHO WINS?', 1800, fade(t, a + 2.6, S.s4, .25), GOLD, 62);
}
// S4 — age 30→60 race on a chart
function s4(t) {
  const a = S.s4, u = eio(seg(t, a + .3, S.s5 - .8)), m = 120 + Math.round(u * 360); nightSky(t, '#090B16', '#131729'); city(t, 1660, 0, .5); ground();
  chip(540, 300, 'AGE ' + (20 + Math.floor(m / 12)), 1, GOLD, 48);
  hud(540, 830, 980, 720); const X0 = 110, Y0 = 1130, CW = 860, CH = 520, MX = Math.max(E60, L60);
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X0 + CW, Y0); ctx.moveTo(X0, Y0); ctx.lineTo(X0, Y0 - CH); ctx.stroke();
  for (const [ag, xx] of [[20, 0], [30, 120], [40, 240], [50, 360], [60, 480]]) { ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.font = '800 24px Montserrat'; ctx.textAlign = 'center'; ctx.fillText(String(ag), X0 + xx / 480 * CW, Y0 + 34); }
  const prog = (m) / 480; chartLine(X0, Y0, CW, CH, i => E(i) / MX, 480, EA, prog, 9); chartLine(X0, Y0, CW, CH, i => L(i) / MX, 480, LA, prog, 9);
  big(300, 520, '1 · ' + fmt(E(m)), EA, 44, 400); big(780, 520, '2 · ' + fmt(L(m)), LA, 44, 400);
  const p = figure(270, 1680, 115, POSE.sit(t), AE); ctx.fillStyle = '#3A3550'; ctx.beginPath(); ctx.roundRect(170, 1570, 200, 26, 10); ctx.fill(); ctx.fillRect(180, 1596, 14, 64); ctx.fillRect(346, 1596, 14, 64);
  const q = figure(810, 1680, 115, POSE.walk(t * 6), { ...AL, dir: -1 });
  tag(270, 1280, '1 · PUT IN ' + fmt(EPUT), EA, 1); tag(810, 1280, '2 · PUT IN ' + fmt(P * (m - 120)), LA, 1);
  caption('MONEY THAT STARTED EARLY KEEPS WORKING.', 1800, fade(t, a + 1.0, S.s5, .25), '#fff', 40);
}
// S5 — age 60 at sunset: the reveal
function s5(t) {
  const a = S.s5; sunset(t); chip(540, 300, 'AGE 60', 1, GOLD, 48);
  const k1 = eo(seg(t, a + .3, a + .7)), k2 = eo(seg(t, a + 1.0, a + 2.4));
  hud(540, 660, 980, 420); chip(270, 520, 'PUT IN', k1, '#fff', 26); big(270, 600, fmt(EPUT), EA, 52); chip(270, 690, 'HAS AT 60', k1, '#fff', 26); big(270, 780, fmt(E60 * k2), EA, 66);
  chip(810, 520, 'PUT IN', k1, '#fff', 26); big(810, 600, fmt(LPUT), LA, 52); chip(810, 690, 'HAS AT 60', k1, '#fff', 26); big(810, 780, fmt(L60 * k2), LA, 66);
  const p = figure(300, 1680, 125, t > a + 2.4 ? POSE.cheer(t) : POSE.stand(t), AE), q = figure(780, 1680, 125, POSE.stand(t), { ...AL, dir: -1 }); cane(q.handF[0], q.handF[1], 1);
  tag(300, 1100 - (t > a + 2.4 ? 90 : 0), '1 · STARTED AT 20', EA, 1); tag(780, 1100, '2 · STARTED AT 30', LA, 1);
  caption('$200/MONTH · 8%/YEAR · NOT ADVICE', 1790, 1, 'rgba(255,255,255,.8)', 30);
  qcard('3× LESS MONEY. +' + fmt(E60 - L60) + '.', 1880, fade(t, a + 2.6, S.s6, .25), GOLD, 40);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,220,140'); spotlight(830, 0, 1460, 240, .1, '200,160,255');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), GOLD, 70);
  caption('AT WHAT AGE DID YOU', 540, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 46); caption('START SAVING? ___', 610, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.cheer(t), { ...AE, alpha: k }); figure(830, 1450, 135, POSE.stand(t), { ...AL, alpha: k, dir: -1 });
  tag(250, 850, 'EARLY', EA, k); tag(830, 870, 'LATE', LA, k);
  chip(250, 750, 'STARTS NOW', eo(seg(t, a + .6, a + 1.0)), EA, 30); chip(830, 770, '"NEXT YEAR"', eo(seg(t, a + .8, a + 1.2)), LA, 30);
  chip(250, 1580, '1', k, EA, 70); chip(830, 1580, '2', k, LA, 70);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(.8, 'pop'); ev(1.0, 'pop'); ev(1.8, 'hit');
ev(S.s2, 'build'); for (let i = 0; i < 12; i++) { ev(S.s2 + .4 + i * .42, 'coin'); } for (let i = 0; i < 10; i++) ev(S.s2 + .3 + i * .5, 'tap');
ev(S.s3 + .3, 'hit'); ev(S.s3 + .8, 'clank'); for (let i = 0; i < 4; i++) ev(S.s3 + 1.2 + i * .33, 'step'); ev(S.s3 + 1.6, 'pop'); ev(S.s3 + 2.6, 'hit');
ev(S.s4, 'rise'); for (let i = 0; i < 14; i++) ev(S.s4 + .4 + i * .35, 'coin');
ev(S.s5 + .3, 'hit'); ev(S.s5 + 1.0, 'rise'); for (let i = 0; i < 8; i++) ev(S.s5 + 1.0 + i * .18, 'coin'); ev(S.s5 + 2.4, 'win'); ev(S.s5 + 2.6, 'hit');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
