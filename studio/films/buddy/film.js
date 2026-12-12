// Wordless reel: SOLO vs WITH A BUDDY · same goal (train 3×/week) · 05:00 winter · week 1 → week 3 → month 6 → year 1
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, mix, figure, tag, caption, chip, fade, nightSky, city, road, lamp, snow, vignette, grain, spotlight, boot, gym, barbell, stadium, finishLine, sofa, phoneGlow, qcard } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 9.6, s4: 15.0, s5: 20.4, s6: 26.0 }, DUR = 31.0;
const SO = C.orange, SOC = '#FFE3B8', BU = C.sky, BUC = '#D8EEFF', FR = C.mint, FRC = '#D6FFEF', GOLD = C.gold;
// Plan for both: 3 workouts a week. Solo quits after week 2 (6 workouts). Buddy pair keeps it for 52 weeks.
const PER_WEEK = 3, SOLO_TOTAL = PER_WEEK * 2, BUDDY_TOTAL = PER_WEEK * 52;
console.log('SOLO', SOLO_TOTAL, 'BUDDY', BUDDY_TOTAL);
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function ground(y = 1660, c1 = '#20232F') { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider(k = 1) { ctx.save(); ctx.globalAlpha = .35 * k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function bed(x, y) { ctx.fillStyle = '#2A2634'; ctx.fillRect(x - 210, y, 420, 60); ctx.fillRect(x - 210, y - 120, 28, 240); ctx.fillStyle = '#3A3550'; ctx.fillRect(x - 184, y - 26, 390, 34); ctx.fillStyle = '#CFCAE0'; ctx.beginPath(); ctx.roundRect(x - 180, y - 58, 100, 40, 16); ctx.fill(); }
function door(x, y, open = 0, glow = BU) { ctx.save(); ctx.fillStyle = '#0B0D14'; ctx.fillRect(x - 100, y - 420, 200, 420); const g = ctx.createLinearGradient(x - 100, 0, x + 100, 0); g.addColorStop(0, `rgba(255,220,160,${.5 * open})`); g.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = g; ctx.fillRect(x - 100, y - 420, 200, 420);
  ctx.fillStyle = '#3A2E2A'; ctx.beginPath(); ctx.moveTo(x - 100, y - 420); ctx.lineTo(x - 100 + 200 * (1 - .7 * open), y - 420 + 30 * open); ctx.lineTo(x - 100 + 200 * (1 - .7 * open), y - 30 * open); ctx.lineTo(x - 100, y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#2C2836'; ctx.lineWidth = 12; ctx.strokeRect(x - 100, y - 420, 200, 420); ctx.restore(); }
function win(x, y, t) { ctx.fillStyle = '#0E1630'; ctx.fillRect(x, y, 300, 360); ctx.save(); ctx.beginPath(); ctx.rect(x, y, 300, 360); ctx.clip(); ctx.translate(x, y); ctx.scale(.3, .3); city(t, 1200, 0, .9); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(x, y, 300, 360); ctx.clip(); snow(t, 70, .9, .3); ctx.restore(); ctx.strokeStyle = '#2C2836'; ctx.lineWidth = 14; ctx.strokeRect(x, y, 300, 360); ctx.beginPath(); ctx.moveTo(x + 150, y); ctx.lineTo(x + 150, y + 360); ctx.stroke(); }
function counter(x, y, label, v, col) { chip(x, y, label, 1, '#fff', 26); ctx.save(); ctx.font = '900 70px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.fillText(String(Math.round(v)), x, y + 90); ctx.restore(); }
function hudBox(x, y, w, h) { ctx.fillStyle = 'rgba(8,9,14,.72)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 16); ctx.fill(); }
function halves(t, warm = false) { nightSky(t, '#0A0C16', '#141826'); ctx.fillStyle = 'rgba(255,176,59,.05)'; ctx.fillRect(0, 0, 540, H); ctx.fillStyle = 'rgba(124,200,255,.05)'; ctx.fillRect(540, 0, 540, H); divider(); }
// S1 — HOOK: 05:00, alarm. Left: SOLO in bed. Right: the buddy knocks on the door. Question on screen from frame 0.
function s1(t) {
  halves(t); win(130, 640, t); win(640, 640, t); ground(1660, '#1E1B26');
  qcard('05:00. -12°. WHO GETS UP?', 300, 1, GOLD, 50);
  chip(540, 440, '05:00', 1, C.red, 40);
  bed(270, 1500); const snooze = seg(t, 1.6, 2.0) * (1 - seg(t, 2.2, 2.6)); const mp = POSE.sleep(t); mp.aF = .2 + 2.2 * snooze;
  const a = figure(250, 1500 - 36 + 1.24 * 110, 110, mp, { col: SOC, glow: SO }); tag(270, 1120, '1 · SOLO', SO, eo(seg(t, .2, .5)));
  if (t > 1.6 && t < 2.6) chip(270, 1300, 'SNOOZE', eo(seg(t, 1.6, 1.8)), SO, 30);
  // right: door opens, buddy waves him out
  const op = eo(seg(t, 1.0, 2.0)); door(880, 1660, op);
  const f = figure(lerp(1000, 900, op), 1660, 120, POSE.walk(t * 6 * (1 - op)), { dir: -1, col: FRC, glow: FR, alpha: clamp(op * 2) });
  const b = figure(700, 1660, 130, mix(POSE.stand(t), POSE.cheer(t), seg(t, 2.6, 3.0)), { col: BUC, glow: BU });
  tag(700, 1130 - 90 * seg(t, 2.6, 3.0), '2 · HAS A BUDDY', BU, eo(seg(t, .4, .7)));
  if (op > .3 && t < 2.8) chip(880, 1060, 'KNOCK KNOCK', eo(seg(t, 1.1, 1.3)), FR, 30);
  caption('SAME GOAL: 3 WORKOUTS A WEEK.', 1800, fade(t, .6, S.s2, .25), '#fff', 46);
}
// S2 — WEEK 1: everyone runs in the snow
function s2(t) {
  const a = S.s2; nightSky(t, '#0B1020', '#1A2236'); city(t, 1500, (t - a) * 120, .8); lamp(140, 1660, t); lamp(820, 1660, t, 520, .8); road(t, 1660, (t - a) * 500); snow(t, 120, .7);
  chip(540, 300, 'WEEK 1', 1, GOLD, 46);
  const p = figure(220, 1660, 115, POSE.run(t * 9), { col: SOC, glow: SO }); tag(220, 1170, '1 · SOLO', SO, 1);
  const q = figure(640, 1660, 115, POSE.run(t * 9 + 1), { col: BUC, glow: BU }); const f = figure(860, 1660, 115, POSE.run(t * 9 + 2.2), { col: FRC, glow: FR });
  tag(750, 1170, '2 + BUDDY', BU, 1);
  hudBox(540, 545, 980, 230); counter(270, 480, 'WORKOUTS', Math.min(PER_WEEK, 1 + Math.floor((t - a) / 1.3)), SO); counter(810, 480, 'WORKOUTS', Math.min(PER_WEEK, 1 + Math.floor((t - a) / 1.3)), BU);
  caption('WEEK 1 IS EASY.', 1800, fade(t, a + .4, S.s3, .25), '#fff', 58);
}
// S3 — WEEK 3: blizzard. Solo: "TOO COLD" stays home. Buddy rings again → they go together.
function s3(t) {
  const a = S.s3; halves(t); snow(t, 220, .85, .35);
  chip(540, 300, 'WEEK 3 · -18°', 1, GOLD, 44);
  // left: window + bed, stays in
  win(120, 720, t);
  ground(1660, '#1E1B26'); bed(270, 1500); figure(250, 1500 - 36 + 1.24 * 110, 110, POSE.sleep(t), { col: SOC, glow: SO }); tag(270, 1180, '1 · SOLO', SO, 1);
  chip(270, 1300, '"TOO COLD."', eo(seg(t, a + .6, a + 1.0)), SO, 32);
  // right: two run side by side in the blizzard, one pulls the other
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); city(t, 1660, (t - a) * 160 + 400, .6); road(t, 1660, (t - a) * 520); snow(t, 120, .8, .4); ctx.restore();
  const q = figure(720, 1660, 112, POSE.run(t * 8.5, .9), { col: BUC, glow: BU }), f = figure(905, 1660, 112, POSE.run(t * 8.5 + 1.4, .9), { col: FRC, glow: FR });
  tag(810, 1170, '2 + BUDDY', BU, 1); chip(810, 1300, '"LET\'S GO."', eo(seg(t, a + 1.0, a + 1.4)), FR, 32);
  hudBox(540, 545, 980, 230); counter(270, 480, 'WORKOUTS', SOLO_TOTAL, SO); counter(810, 480, 'WORKOUTS', 6 + Math.min(3, Math.floor((t - a) / 1.6)), BU);
  caption('MOTIVATION LEFT. FRIENDS DON\'T.', 1800, fade(t, a + 1.8, S.s4, .25), '#fff', 46);
}
// S4 — MONTH 6: sofa vs gym, buddy spots the bar
function s4(t) {
  const a = S.s4; halves(t);
  chip(540, 300, 'MONTH 6', 1, GOLD, 46);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); ctx.fillStyle = '#16141C'; ctx.fillRect(0, 0, 540, H); ground(1660, '#1E1B26'); sofa(270, 1660); const p = figure(250, 1660 - 110, 115, POSE.phone(t), { col: SOC, glow: SO }); phoneGlow(p.handF[0], p.handF[1] - 6, .9); ctx.restore();
  tag(270, 1180, '1 · SOLO', SO, 1); chip(270, 1300, 'SCREEN 6H', eo(seg(t, a + .8, a + 1.1)), SO, 30);
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); ctx.translate(540, 0); ctx.scale(.5, 1); gym(t); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(540, 1420, 540, 260); ctx.clip(); ground(1660, '#1C1C22'); ctx.restore();
  const u = .5 + .5 * Math.sin((t - a) * 3.2); const q = figure(760, 1660, 115, POSE.squat(u), { col: BUC, glow: BU }); barbell(q.neck[0] + 4, q.neck[1] + 6, 330, 3);
  figure(950, 1660, 105, POSE.box(t), { dir: -1, col: FRC, glow: FR }); tag(810, 1060, '2 + BUDDY', BU, 1);
  chip(810, 1300, '100 KG', eo(seg(t, a + 1.2, a + 1.5)), BU, 34);
  hudBox(540, 545, 980, 230); counter(270, 480, 'WORKOUTS', SOLO_TOTAL, SO); counter(810, 480, 'WORKOUTS', lerp(9, PER_WEEK * 26, eio(seg(t, a + .2, a + 3.5))), BU);
  caption('SOMEONE IS WAITING FOR YOU.', 1800, fade(t, a + 1.8, S.s5, .25), '#fff', 50);
}
// S5 — YEAR 1: stadium finish, the duo crosses together; solo watches from the stands area
function s5(t) {
  const a = S.s5; stadium(t, { cheer: t > a + 2.2 }); finishLine(620, 960, 1700);
  chip(540, 300, 'YEAR 1', 1, GOLD, 46);
  const u = eo(seg(t, a + .2, a + 2.4)), run = u < 1;
  const q = figure(lerp(250, 760, u), 1580, 120, run ? POSE.run(t * 9) : POSE.cheer(t), { col: BUC, glow: BU }); const f = figure(lerp(100, 910, u), 1580, 120, run ? POSE.run(t * 9 + 1.3) : POSE.cheer(t + .5), { col: FRC, glow: FR });
  tag(lerp(175, 835, u), 1000 - (run ? 0 : 90), '2 + BUDDY', BU, 1);
  const p = figure(170, 1720, 100, POSE.sad(t), { col: SOC, glow: SO, alpha: .9 }); tag(175, 1310, '1 · SOLO', SO, eo(seg(t, a + 2.4, a + 2.8)));
  hudBox(540, 545, 980, 230); counter(270, 480, 'WORKOUTS', SOLO_TOTAL, SO); counter(810, 480, 'WORKOUTS', lerp(PER_WEEK * 26, BUDDY_TOTAL, eio(seg(t, a + .2, a + 2.4))), BU);
  qcard(SOLO_TOTAL + ' VS ' + BUDDY_TOTAL + ' WORKOUTS.', 1770, fade(t, a + 2.6, S.s6, .25), GOLD, 50);
  qcard('SAME GOAL. DIFFERENT CIRCLE.', 1885, fade(t, a + 3.2, S.s6, .25), '#fff', 32);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,200,140'); spotlight(830, 0, 1460, 240, .1, '160,210,255');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), GOLD, 70);
  caption('HOW MANY DAYS A WEEK', 540, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 46); caption('DO YOU TRAIN? 0–7', 610, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 130, POSE.sad(t), { col: SOC, glow: SO, alpha: k }); figure(770, 1450, 125, POSE.cheer(t), { alpha: k, col: BUC, glow: BU }); figure(920, 1450, 110, POSE.cheer(t + .7), { alpha: k, col: FRC, glow: FR, dir: -1 });
  tag(250, 870, 'SOLO', SO, k); tag(840, 860, 'HAS A BUDDY', BU, k);
  chip(250, 770, 'QUITS IN WEEK 3', eo(seg(t, a + .6, a + 1.0)), SO, 28); chip(840, 760, 'GOES TOGETHER', eo(seg(t, a + .8, a + 1.2)), BU, 28);
  chip(250, 1580, '1', k, SO, 70); chip(840, 1580, '2', k, BU, 70);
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
ev(0, 'hit'); ev(.05, 'alarm', { until: 1.8 }); ev(.2, 'tag'); ev(.4, 'tag'); ev(1.6, 'tap'); ev(1.1, 'clank'); ev(1.4, 'clank'); ev(2.6, 'pop');
for (let i = 0; i < 14; i++) ev(S.s2 + .2 + i * .33, 'step'); for (let i = 0; i < 3; i++) ev(S.s2 + i * 1.3, 'coin'); ev(S.s2 + .4, 'hit');
ev(S.s3, 'rain', { until: S.s4 }); ev(S.s3 + .6, 'buzz'); ev(S.s3 + 1.0, 'pop'); for (let i = 0; i < 3; i++) ev(S.s3 + i * 1.6, 'coin'); ev(S.s3 + 1.8, 'hit');
ev(S.s4, 'build'); for (let i = 0; i < 6; i++) ev(S.s4 + .5 + i * .98, 'clank'); ev(S.s4 + 1.2, 'pop'); for (let i = 0; i < 8; i++) ev(S.s4 + .3 + i * .4, 'coin'); ev(S.s4 + 1.8, 'hit');
for (let i = 0; i < 7; i++) ev(S.s5 + .2 + i * .3, 'step'); ev(S.s5 + 2.3, 'win'); ev(S.s5 + 2.6, 'hit');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
