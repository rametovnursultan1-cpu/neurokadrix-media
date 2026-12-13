// Wordless reel: +1 push-up a day · 30 days = 1+2+…+30 = 465 · 1 "FROM JANUARY" (40 + 15, then quits = 55) vs 2 "FROM TODAY" (Dec 14 → Jan 12)
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, snow, vignette, grain, spotlight, boot, qcard, phoneGlow, firework, bubble, calendarPage, mat, stickyNote, sofa } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.4, s4: 15.4, s5: 21.0, s6: 26.4 }, DUR = 31.4;
const JA = C.orange, JAC = '#FFE3B8', TO = C.sky, TOC = '#D8EEFF', GOLD = C.gold;
const DAYS = 30, TOTAL = DAYS * (DAYS + 1) / 2, J1 = 40, J2 = 15, JTOT = J1 + J2, tri = n => n * (n + 1) / 2;
console.log('TOTAL', TOTAL, 'JTOT', JTOT, 'DEC31 total', tri(18));
const dayDate = d => d <= 18 ? 'DEC ' + (13 + d) : 'JAN ' + (d - 18); // day 1 = Dec 14 … day 30 = Jan 12
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function ground(y = 1660, c1 = '#211E2A') { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider() { ctx.save(); ctx.globalAlpha = .3; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function big(x, y, v, col, px = 64, w = 470) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; let s = px; while (ctx.measureText(v).width > w && s > 22) { s -= 2; ctx.font = `900 ${s}px Montserrat`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillText(v, x, y); ctx.restore(); }
function hud(x, y, w, h) { ctx.fillStyle = 'rgba(8,9,14,.78)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 16); ctx.fill(); }
function win(x, y, t, fw = 0) { ctx.fillStyle = '#0E1630'; ctx.fillRect(x, y, 300, 340); ctx.save(); ctx.beginPath(); ctx.rect(x, y, 300, 340); ctx.clip(); ctx.translate(x, y); ctx.scale(.3, .3); city(t, 1130, 0, .9); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(x, y, 300, 340); ctx.clip(); snow(t, 30, .5); ctx.restore(); ctx.strokeStyle = '#2C2836'; ctx.lineWidth = 14; ctx.strokeRect(x, y, 300, 340); ctx.beginPath(); ctx.moveTo(x + 150, y); ctx.lineTo(x + 150, y + 340); ctx.stroke(); }
function room(t) { ctx.fillStyle = '#15131C'; ctx.fillRect(-60, -60, W + 120, H + 120); ctx.fillStyle = '#1C1925'; ctx.fillRect(-60, 1300, W + 120, 400); ground(); }
const A = { col: JAC, glow: JA }, B = { col: TOC, glow: TO };
// push-up rep animation: returns u (0 up, 1 down) for rep cadence
const rep = (t, f = 1.6) => .5 - .5 * Math.cos(t * TAU * f);
function pusher(x, t, f = 1.6, sweat = false) { mat(x - 60, 1662, 380, '#3A2F6A'); return figure(x + 80, 1662, 105, POSE.pushUp(rep(t, f)), { ...B, sweat, time: t }); }
// S1 — HOOK
function s1(t) {
  room(t); win(390, 520, t); calendarPage(860, 690, 'DEC', '13', C.red, .9);
  qcard('+1 PUSH-UP A DAY. 30 DAYS = ?', 300, 1, GOLD, 50); chip(540, 440, '30? 60? COUNT IT.', eo(seg(t, .3, .6)), '#fff', 34);
  sofa(270, 1660); const a = figure(260, 1660 - 75, 110, POSE.phone(t), A); phoneGlow(a.handF[0], a.handF[1] - 6, .8);
  hud(540, 980, 900, 180); big(540, 950, 'DAY 1 = 1 · DAY 2 = 2 · …', '#fff', 44, 820); chip(540, 1030, 'ADD THEM ALL UP', eo(seg(t, .9, 1.2)), GOLD, 28);
  bubble(300, 1300, '"FROM JANUARY 1."', eo(seg(t, 1.0, 1.4)), JA, 32, -1);
  pusher(760, t * .7); chip(780, 1420, 'DAY 1 · 1 REP', eo(seg(t, .6, .9)), TO, 30);
  tag(270, 1170, '1 · FROM JANUARY', JA, eo(seg(t, .2, .5))); tag(780, 1290, '2 · FROM TODAY', TO, eo(seg(t, .4, .7)));
  caption('SAME GOAL. DIFFERENT START.', 1810, fade(t, 1.8, S.s2, .25), '#fff', 50);
}
// S2 — Dec 14 → Dec 31: 2 adds one rep a day, 1 scrolls
function s2(t) {
  const a = S.s2, u = seg(t, a + .2, S.s3 - .6), d = Math.max(1, Math.min(18, 1 + Math.floor(u * 18))); room(t); divider();
  chip(540, 300, dayDate(d), 1, GOLD, 48);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); sofa(270, 1660); const p = figure(260, 1660 - 75, 110, POSE.phone(t), A); phoneGlow(p.handF[0], p.handF[1] - 6, .8); ctx.restore();
  tag(270, 1150, '1 · "JANUARY."', JA, 1);
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); mat(750, 1662, 380, '#3A2F6A'); figure(830, 1662, 105, POSE.pushUp(rep(t, 2.2)), B); ctx.restore();
  tag(810, 1290, '2 · FROM TODAY', TO, 1);
  hud(540, 720, 980, 420); chip(270, 590, 'PUSH-UPS', 1, '#fff', 26); big(270, 700, '0', JA, 110); chip(270, 830, 'SCROLLING', 1, JA, 26);
  chip(810, 590, 'TODAY', 1, '#fff', 26); big(810, 700, String(d), TO, 110); chip(810, 830, 'TOTAL ?', 1, TO, 30);
  caption('+1 REP EVERY DAY.', 1810, fade(t, a + .4, S.s3, .25), '#fff', 56);
}
// S3 — New Year's Eve: 1 writes a big promise, 2 keeps going (day 19)
function s3(t) {
  const a = S.s3; nightSky(t, '#0A0E22', '#1A1638'); city(t, 1300, 0, .8);
  [[200, 520, 0, C.gold], [860, 460, .5, C.red], [540, 620, 1.1, C.mint], [300, 380, 1.9, C.sky], [780, 560, 2.6, C.gold], [520, 420, 3.3, C.red], [180, 640, 4.0, C.mint]].forEach(([x, y, d, c]) => firework(x, y, a + d, t, c));
  ctx.fillStyle = '#16141E'; ctx.fillRect(-60, 1300, W + 120, 400); ground();
  chip(540, 300, '00:00 · JAN 1', 1, GOLD, 48);
  const p = figure(260, 1660, 125, POSE.cheer(t), A); stickyNote(300, 1150, '50 / DAY!', -.06, '#FFE27A', 24);
  tag(270, 960, '1 · "NEW YEAR, NEW ME"', JA, eo(seg(t, a + .3, a + .6)));
  mat(750, 1662, 380, '#3A2F6A'); figure(830, 1662, 105, POSE.pushUp(rep(t, 1.8)), B); chip(800, 1430, 'DAY 19 · 19 REPS', eo(seg(t, a + .5, a + .8)), TO, 28);
  tag(810, 1290, '2 · TOTAL ?', TO, eo(seg(t, a + .6, a + .9)));
  caption('BIG PROMISES. HAPPY NEW YEAR!', 1810, fade(t, a + .5, S.s4, .25), '#fff', 46);
}
// S4 — Jan 1–3: 1 does 40, then 15, then quits; 2 continues to day 30
function s4(t) {
  const a = S.s4, ph = seg(t, a, S.s5), j = ph < .34 ? 1 : ph < .62 ? 2 : 3, d = 18 + Math.min(12, Math.max(1, Math.floor(seg(t, a + .2, S.s5 - .6) * 12) + 1)); room(t); win(-40, 520, t); divider();
  chip(270, 300, 'JAN ' + j, 1, JA, 44); chip(810, 300, 'DAY ' + d, 1, TO, 44);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip();
  if (j < 3) { mat(200, 1662, 380, '#5A3A2A'); figure(280, 1662, 105, POSE.pushUp(rep(t, j === 1 ? 2.6 : 1.2)), { ...A, sweat: true, time: t * 2 }); }
  else figure(270, 1660, 115, POSE.sad(t), A);
  ctx.restore();
  hud(270, 760, 470, 380); chip(270, 630, j === 3 ? 'TODAY' : 'TODAY', 1, '#fff', 26); big(270, 740, j === 1 ? String(J1) : j === 2 ? String(J2) : '0', JA, 110, 400); chip(270, 870, j === 3 ? '"TOO SORE." QUIT.' : j === 1 ? 'GOAL WAS 50' : 'ARMS ON FIRE', 1, j === 3 ? C.red : JA, 26);
  tag(270, j < 3 ? 1290 : 1150, '1 · TOTAL ' + (j === 1 ? J1 : JTOT), JA, 1);
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); mat(750, 1662, 380, '#3A2F6A'); figure(830, 1662, 105, POSE.pushUp(rep(t, 2.4)), B); ctx.restore();
  hud(810, 760, 470, 380); chip(810, 630, 'TODAY', 1, '#fff', 26); big(810, 740, String(d - 0), TO, 110, 400); chip(810, 870, 'TOTAL ?', 1, TO, 30);
  tag(810, 1290, '2 · DAY ' + d, TO, 1);
  caption(j === 3 ? 'JANUARY 3. HE STOPPED.' : 'TOO MUCH, TOO FAST.', 1810, fade(t, a + .3, S.s5, .25), j === 3 ? C.red : '#fff', 50);
}
// S5 — the reveal
function s5(t) {
  const a = S.s5; nightSky(t, '#07080E', '#10131F'); spotlight(540, 0, 1500, 420, .08, '160,210,255'); ground();
  qcard('JAN 12 · DAY 30', 300, eo(seg(t, a + .2, a + .5)), GOLD, 50);
  hud(540, 740, 960, 520); const r1 = eo(seg(t, a + .5, a + 1.0)), r2 = eo(seg(t, a + 1.4, a + 2.4));
  ctx.save(); ctx.globalAlpha = r1; big(540, 560, '1 + 2 + 3 + … + 30 =', '#fff', 60, 900); ctx.restore();
  big(540, 720, String(Math.round(TOTAL * r2)), TO, 170, 700); chip(540, 900, 'PUSH-UPS IN 30 DAYS', r2, TO, 32);
  figure(300, 1680, 125, POSE.sad(t), A); const win2 = t > a + 2.4; figure(780, 1680, 125, win2 ? POSE.cheer(t) : POSE.stand(t), { ...B, dir: -1 });
  tag(300, 1190, '1 · ' + JTOT, JA, eo(seg(t, a + 2.4, a + 2.7))); tag(780, 1190 - (win2 ? 90 : 0), '2 · ' + TOTAL, TO, eo(seg(t, a + 2.4, a + 2.7)));
  caption('ONE MORE THAN YESTERDAY. THAT\'S ALL.', 1810, fade(t, a + 2.6, S.s6, .25), '#fff', 42);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,200,120'); spotlight(830, 0, 1460, 240, .1, '150,210,255');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), GOLD, 70);
  caption('HOW MANY PUSH-UPS', 540, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 46); caption('CAN YOU DO? ___', 610, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.sad(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.cheer(t), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'FROM JANUARY', JA, k); tag(830, 850, 'FROM TODAY', TO, k);
  chip(250, 770, '"NEXT YEAR"', eo(seg(t, a + .6, a + 1.0)), JA, 30); chip(830, 750, '+1 A DAY', eo(seg(t, a + .8, a + 1.2)), TO, 30);
  chip(250, 1580, '1', k, JA, 70); chip(830, 1580, '2', k, TO, 70);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(.6, 'pop'); ev(1.0, 'pop'); ev(1.8, 'hit');
ev(S.s2, 'build'); for (let i = 0; i < 18; i++) ev(S.s2 + .3 + i * (5.2 / 18), 'tap');
for (let i = 0; i < 7; i++) ev(S.s3 + [0, .5, 1.1, 1.9, 2.6, 3.3, 4.0][i], 'pop'); ev(S.s3 + .3, 'hit');
for (let i = 0; i < 14; i++) ev(S.s4 + .3 + i * .38, 'step'); ev(S.s4 + .62 * 5.6, 'hit');
ev(S.s5 + .2, 'hit'); ev(S.s5 + .5, 'pop'); ev(S.s5 + 1.4, 'rise'); for (let i = 0; i < 10; i++) ev(S.s5 + 1.4 + i * .1, 'coin'); ev(S.s5 + 2.4, 'win');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
