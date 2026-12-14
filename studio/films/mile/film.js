// Wordless history reel: 6 May 1954, Oxford — medical student Roger Bannister (45 min training a day) runs the first sub-4 mile, 3:59.4. 46 days later John Landy runs 3:57.9. Hook: how long until the 2nd? Answer 46 days.
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, vignette, grain, spotlight, boot, qcard, calendarPage, firework, stadium, finishLine, bubble, desk } from '../stick-common/stick.js';
import { dim, ground, divider, big, hud, flashCut } from '../stick-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.4, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const A = { col: '#FFD0D4', glow: C.red }, B = { col: '#D6FFEF', glow: C.mint }, R = C.red, M = C.mint, G = C.gold, P = { col: '#DDE8FF', glow: C.sky };
const TIME = 239.4, LANDY = 237.9, DAYS = (Date.UTC(1954, 5, 21) - Date.UTC(1954, 4, 6)) / 864e5; // 6 May → 21 Jun 1954
console.log('days', DAYS);
const clock = s => Math.floor(s / 60) + ':' + (s % 60).toFixed(1).padStart(4, '0');
function stopwatch(x, y, r, s, col = G) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(8,9,14,.9)'; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.fillRect(-18, -r - 34, 36, 26); ctx.shadowBlur = 0;
  const a = (s % 60) / 60 * TAU - Math.PI / 2; ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78); ctx.stroke(); ctx.restore(); big(x, y + r * .45, clock(s), col, r * .42, r * 1.6); }
function track(t, cheer = false) { stadium(t, { cheer }); }
// S1 — HOOK
function s1(t) {
  track(t); dim(.35); qcard('1954: A MILE UNDER 4 MINUTES = "IMPOSSIBLE"', 300, 1, G, 42);
  chip(540, 420, 'HOW LONG UNTIL SOMEONE ELSE DID IT?', eo(seg(t, 0, .3)), '#fff', 32);
  stopwatch(540, 720, 170, 240 + (t % 2) * 0, R); chip(540, 940, 'THE WALL: 4:00.0', eo(seg(t, .4, .7)), R, 32);
  figure(260, 1680, 125, POSE.stand(t), A); figure(820, 1680, 125, POSE.run(t * 9, .4), { ...B, dir: -1 });
  tag(260, 1170, '1 · "IMPOSSIBLE"', R, eo(seg(t, .2, .5))); tag(820, 1170, '2 · MED STUDENT', M, eo(seg(t, .4, .7)));
  caption('TRUE STORY · OXFORD, 1954', 1800, fade(t, 1.2, S.s2, .25), '#fff', 46);
}
// S2 — hospital by day, 45 minutes on the track
function s2(t) {
  const a = S.s2, u = seg(t, a, S.s3); nightSky(t, '#0C1424', '#1A2840'); ground(1660, '#1C2232'); divider();
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); ctx.fillStyle = '#E8EEF6'; ctx.globalAlpha = .08; ctx.fillRect(0, 380, 540, 1300); ctx.globalAlpha = 1;
  ctx.fillStyle = '#2B3346'; ctx.fillRect(60, 1440, 420, 30); ctx.fillRect(70, 1470, 20, 190); ctx.fillRect(450, 1470, 20, 190); ctx.fillStyle = '#C9D6EA'; ctx.fillRect(80, 1410, 380, 30); // hospital bed
  figure(300, 1680, 110, POSE.stand(t), B); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(268, 1420, 64, 10); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); ctx.fillStyle = '#8A3A2E'; ctx.fillRect(540, 1500, 540, 160); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(540, 1560); ctx.lineTo(1080, 1560); ctx.stroke();
  figure(560 + ((t * 260) % 560), 1660, 105, POSE.run(t * 11), B); ctx.restore();
  chip(270, 520, 'DAY: HOSPITAL', 1, '#fff', 34); chip(810, 520, 'TRAINING', 1, M, 34); big(810, 640, Math.round(45 * eo(seg(t, a + .4, a + 2))) + ' MIN / DAY', M, 60, 480);
  tag(300, 1230, '2 · STUDENT', M, 1);
  caption('ONLY 45 MINUTES A DAY.', 1800, fade(t, a + .4, S.s3, .25), '#fff', 52);
}
// S3 — the race: 4 laps with two pacers
function s3(t) {
  const a = S.s3, u = seg(t, a + .2, S.s4 - .3); track(t, true); const lap = Math.min(4, 1 + Math.floor(u * 4));
  chip(540, 300, 'MAY 6, 1954 · LAP ' + lap + ' / 4', 1, G, 40); stopwatch(540, 560, 130, lerp(0, 225, u));
  const ph = t * 12, lead = u < .72 ? 0 : 1;
  figure(lerp(-120, 1180, (u * 4) % 1), 1700, 110, POSE.run(ph + 1), { ...P, alpha: lead ? .5 : 1 }); figure(lerp(-200, 1100, (u * 4) % 1), 1760, 115, POSE.run(ph), B);
  tag(lerp(-200, 1100, (u * 4) % 1), 1330, '2', M, 1); chip(lerp(-120, 1180, (u * 4) % 1), 1250, 'PACER', 1, '#DDE8FF', 24);
  caption(u < .72 ? 'TWO FRIENDS SET THE PACE.' : 'LAST LAP. ALONE.', 1860, fade(t, a + .4, S.s4, .25), '#fff', 48);
}
// S4 — finish 3:59.4
function s4(t) {
  const a = S.s4; track(t, t > a + 1.6); finishLine(700, 960, 1790); const u = eo(seg(t, a + .2, a + 1.5));
  stopwatch(540, 600, 190, lerp(225, TIME, u), u >= 1 ? M : G);
  if (u >= 1) { firework(200, 320, a + 1.6, t, C.gold); firework(880, 280, a + 2.0, t, C.mint); }
  const win = t > a + 1.6; figure(lerp(300, 760, u), 1760, 120, win ? POSE.cheer(t) : POSE.run(t * 12), B); tag(lerp(300, 760, u), 1280 - (win ? 90 : 0), '2 · ' + (win ? clock(TIME) : 'RUNNING'), M, 1);
  qcard(win ? '"IMPOSSIBLE" — BROKEN.' : 'WILL HE MAKE IT?', 300, 1, win ? M : G, 50);
  caption('FIRST MILE UNDER 4 MINUTES.', 1860, fade(t, a + 1.8, S.s5, .25), '#fff', 46);
}
// S5 — 46 days later
function s5(t) {
  const a = S.s5, u = eio(seg(t, a + .3, a + 2.6)); nightSky(t, '#0B0A16', '#1A1430'); spotlight(540, 0, 1500, 460, .12, '255,220,120'); ground();
  qcard('HOW LONG UNTIL THE NEXT ONE?', 300, 1, G, 46); const d = Math.round(DAYS * u);
  calendarPage(540, 600, d < DAYS ? 'DAYS LATER' : 'JUNE 21, 1954', String(d), C.red, 1.6);
  if (u >= 1) { big(540, 900, 'ANOTHER RUNNER: ' + clock(LANDY), M, 52, 940); firework(540, 600, a + 2.7, t, C.mint); }
  figure(300, 1680, 115, POSE.sad(t), A); figure(780, 1680, 115, POSE.run(t * 11), { ...P, dir: -1 });
  tag(300, 1260, '1 · "IMPOSSIBLE"', R, 1);
  caption('ONCE ONE DID IT, OTHERS FOLLOWED.', 1800, fade(t, a + 2.6, S.s6, .25), '#fff', 44);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 400, eo(seg(t, a + .2, a + .6)), G, 70);
  caption('YOUR BEST 1 KM TIME?', 520, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 50); caption('WRITE IT ↓', 590, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.stand(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.run(t * 9, .6), { ...B, alpha: k, dir: -1 });
  tag(250, 870, '"IMPOSSIBLE"', R, k); tag(830, 850, '"LET\'S TRY"', M, k);
  chip(250, 770, 'WAITS', eo(seg(t, a + .6, a + 1.0)), R, 30); chip(830, 750, '45 MIN A DAY', eo(seg(t, a + .8, a + 1.2)), M, 30);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); for (let i = 0; i < 8; i++) ev(.2 + i * .5, 'tap'); ev(1.2, 'pop');
for (let i = 0; i < 16; i++) ev(S.s2 + .3 + i * .3, 'step'); ev(S.s2 + .4, 'pop');
ev(S.s3 + .1, 'gun'); for (let i = 0; i < 26; i++) ev(S.s3 + .3 + i * .19, 'step'); for (let i = 1; i < 4; i++) ev(S.s3 + .2 + i * 1.3, 'tag'); ev(S.s3 + 4.2, 'rise');
ev(S.s4 + .2, 'hit'); for (let i = 0; i < 6; i++) ev(S.s4 + .3 + i * .2, 'step'); ev(S.s4 + 1.6, 'win'); ev(S.s4 + 2.0, 'pop');
ev(S.s5 + .1, 'hit'); for (let i = 0; i < 12; i++) ev(S.s5 + .3 + i * .19, 'tap'); ev(S.s5 + 2.7, 'win');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
