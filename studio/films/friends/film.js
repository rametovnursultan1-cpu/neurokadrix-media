// Wordless reel: FAKE FRIEND vs REAL FRIEND · party → 2 AM breakdown in the rain → who shows up → you win again → choice
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, mix, figure, tag, caption, chip, fade, nightSky, city, rain, road, lamp, room, spotlight, stadium, vignette, grain, boot, car, balloon, umbrella } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 8.8, s4: 13.4, s5: 18.6, s6: 24.0 }, DUR = 30.5;
const FK = '#FF6B8A', FKC = '#FFC2CF', RL = C.mint, YOU = C.white;
const ground = (y, c1 = '#22263A') => { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, '#0E1018'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); };
function confetti(t, t0, n = 60, cx = 540, cy = 700) { const u0 = t - t0; if (u0 < 0) return; for (let i = 0; i < n; i++) { const ang = hash(i) * TAU, v = 300 + 600 * hash(i * 3), u = (u0 + hash(i * 5) * 2) % 3; ctx.save(); ctx.translate(cx + Math.cos(ang) * v * u * .5, cy + Math.sin(ang) * v * u * .3 + 260 * u * u); ctx.rotate(u * 6 + i); ctx.fillStyle = [C.gold, FK, RL, C.sky][i % 4]; ctx.fillRect(-9, -4, 18, 8); ctx.restore(); } }
function phone(x, y, k, label, col) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#0B0D14'; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 24; ctx.beginPath(); ctx.roundRect(-110, -190, 220, 380, 26); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  ctx.fillStyle = col; ctx.font = '800 28px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, -60); ctx.font = '900 54px Montserrat'; ctx.fillText('✆', 0, 30); ctx.restore(); }
function sofa(x, y) { ctx.fillStyle = '#3A2F3F'; ctx.beginPath(); ctx.roundRect(x - 200, y - 110, 400, 110, 20); ctx.fill(); ctx.fillStyle = '#4A3C50'; ctx.beginPath(); ctx.roundRect(x - 230, y - 170, 60, 170, 18); ctx.roundRect(x + 170, y - 170, 60, 170, 18); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - 200, y - 240, 400, 140, 20); ctx.fill(); }
// S1 — your birthday: everyone is there
function s1(t) {
  nightSky(t, '#1A1030', '#2A1838'); ground(1560, '#2A2038');
  for (let i = 0; i < 7; i++) balloon(90 + i * 150, 560 + 70 * hash(i * 2), [C.gold, FK, RL, C.sky][i % 4], t, .9);
  // garland lights
  for (let i = 0; i < 18; i++) { const x = 30 + i * 60, y = 420 + 40 * Math.sin(i / 17 * Math.PI); ctx.fillStyle = [C.gold, FK, RL][i % 3]; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 20 * (.6 + .4 * Math.sin(t * 5 + i)); ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); } ctx.shadowBlur = 0;
  confetti(t, .3);
  const f = figure(230, 1600, 140, POSE.cheer(t + .3), { col: FKC, glow: FK }), y = figure(540, 1600, 150, POSE.cheer(t), { glow: C.gold }), r = figure(850, 1600, 140, POSE.cheer(t + .7), { dir: -1, glow: RL });
  tag(f.head[0], f.head[1] - 60, 'FAKE FRIEND', FK, eo(seg(t, .4, .7))); tag(y.head[0], y.head[1] - 140, 'YOU', YOU, eo(seg(t, .2, .5))); tag(r.head[0], r.head[1] - 60, 'REAL FRIEND', RL, eo(seg(t, .6, .9)));
  chip(540, 300, 'YOUR BIRTHDAY', fade(t, .1, S.s2, .25), C.gold, 40);
  caption('WHEN YOU WIN,', 1730, fade(t, 1.4, S.s2, .25), '#fff', 56); caption('EVERYONE IS THERE.', 1810, fade(t, 2.2, S.s2, .25), C.gold, 56);
}
// S2 — 02:47, car broke down in the rain; you call
function s2(t) {
  const a = S.s2; nightSky(t, '#070A16', '#121A30'); city(t, 1380, 300, .8); road(t, 1380, 0); lamp(130, 1380, t, 600, .7 + .3 * (Math.sin(t * 23) > -.7)); rain(t, 200, .42, -.3);
  car(720, 1520, 1.1, { col: '#8A93A8', hazard: t });
  ctx.fillStyle = '#3A3F52'; ctx.fillRect(170, 1500, 330, 80); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(170, 1500, 330, 5);
  const y = figure(330, 1580, 140, POSE.phone(t), { glow: C.sky }); ctx.fillStyle = '#9FD4FF'; ctx.shadowColor = '#9FD4FF'; ctx.shadowBlur = 20; ctx.fillRect(y.handF[0] - 10, y.handF[1] - 30, 22, 36); ctx.shadowBlur = 0;
  tag(y.head[0], y.head[1] - 60, 'YOU', YOU, 1);
  chip(540, 300, '02:47 AM', fade(t, a, S.s3, .2), C.red, 44);
  caption('WHEN YOU FALL...', 1760, fade(t, a + .5, S.s3, .25));
  // ringing waves from the phone
  for (let i = 0; i < 3; i++) { const u = ((t - a) * 1.2 + i / 3) % 1; if (t < a + 1.2) break; ctx.strokeStyle = `rgba(124,200,255,${.6 * (1 - u)})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(y.handF[0], y.handF[1] - 12, 40 + u * 140, -1.2, .2); ctx.stroke(); }
  chip(330, 900, 'CALLING...', fade(t, a + 1.2, S.s3, .2), C.sky, 34);
}
// S3 — split: fake friend sees it and ignores; real friend jumps out of bed
function s3(t) {
  const a = S.s3;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); room(t, { wx: 1200 }); ctx.fillStyle = 'rgba(255,120,150,.06)'; ctx.fillRect(0, 0, 540, H);
  sofa(270, 1420); const f = figure(240, 1430, 110, POSE.phone(t), { col: FKC, glow: FK }); tag(270, 1000, 'FAKE FRIEND', FK, 1);
  phone(270, 620, eo(seg(t, a + .3, a + .7)), 'YOU', FK);
  chip(270, 860, 'SEEN', fade(t, a + 1.2, a + 2.4, .15), '#fff', 34); chip(270, 860, 'IGNORED', fade(t, a + 2.5, S.s4, .15), C.red, 34);
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); ctx.translate(540, 0); room(t, { wx: 1200 }); ctx.fillStyle = '#2A2634'; ctx.fillRect(40, 1420, 460, 60);
  phone(270, 620, eo(seg(t, a + .3, a + .7)) * (1 - seg(t, a + 1.6, a + 1.9)), 'YOU', RL);
  const up = eio(seg(t, a + 1.0, a + 1.6)), run = seg(t, a + 1.9, S.s4);
  let p = mix(POSE.sleep(t), POSE.stand(t), up), x = lerp(200, 270, up), yy = lerp(1460 - 36 + 1.24 * 100, 1560, up);
  if (run > 0) { p = POSE.run(t * 12); x = lerp(270, 640, run); yy = 1560; }
  const r = figure(x, yy, 110, p, { glow: RL }); tag(clamp(r.head[0], 175, 400), Math.min(r.head[1], 1300) - 60, 'REAL FRIEND', RL, 1 - seg(t, a + 3.4, S.s4));
  chip(270, 860, 'ON MY WAY', fade(t, a + 1.7, S.s4, .15), RL, 34);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = .5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1760); ctx.stroke(); ctx.restore();
  chip(540, 300, '02:48 AM', 1, C.red, 44);
}
// S4 — real friend arrives with an umbrella; they push the car together
function s4(t) {
  const a = S.s4, arrive = eo(seg(t, a, a + 1.4)), push = seg(t, a + 2.2, S.s5), cam = push * 160;
  nightSky(t, '#070A16', '#121A30'); city(t, 1380, 300 + cam * .4, .8); road(t, 1380, cam); lamp(130 - cam * .8, 1380, t, 600, 1); rain(t, 200, .4, -.3);
  car(760 + push * 140, 1520, 1.1, { col: '#8A93A8', hazard: t });
  if (push <= 0) {
    const y = figure(330, 1580, 140, POSE.sad(t), { glow: C.sky }); tag(y.head[0] + (arrive >= 1 ? 110 : 0), y.head[1] - 60, 'YOU', YOU, 1);
    const rp = arrive < 1 ? POSE.run(t * 12) : POSE.give(.9); const r = figure(lerp(-150, 190, arrive), 1580, 140, rp, { glow: RL });
    if (arrive >= 1) umbrella(r.handF[0] + 70, r.handF[1] - 200, 150, RL);
    tag(r.head[0], r.head[1] - 60 - (arrive >= 1 ? 150 : 90), 'REAL FRIEND', RL, 1);
  } else {
    const ph = t * 4; const y = figure(500 + push * 140, 1580, 130, POSE.push(ph), { glow: C.sky }), r = figure(330 + push * 140, 1580, 130, POSE.push(ph + 1.5), { glow: RL });
    tag(y.head[0] + 60, y.head[1] - 70, 'YOU', YOU, 1); tag(r.head[0] - 70, r.head[1] - 140, 'REAL FRIEND', RL, 1);
  }
  chip(540, 300, '03:15 AM', fade(t, a, S.s5, .2), C.red, 44);
  caption('HE CAME.', 1760, fade(t, a + 1.0, a + 2.4, .25), RL, 72); caption('NO QUESTIONS.', 1760, fade(t, a + 2.6, S.s5 - .1, .25));
}
// S5 — years later you win again: guess who's back with a selfie
function s5(t) {
  const a = S.s5; stadium(t, { cheer: true }); spotlight(540, 0, 1560, 300, .25, '255,230,160');
  confetti(t, a + .4, 70, 540, 900);
  const y = figure(540, 1600, 150, POSE.cheer(t), { glow: C.gold, blur: 80 }); tag(y.head[0], y.head[1] - 140, 'YOU', YOU, 1);
  // medal
  ctx.fillStyle = C.gold; ctx.shadowColor = C.gold; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(y.neck[0] + 6, y.neck[1] + 60, 22, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
  const r = figure(830, 1600, 140, POSE.cheer(t + .5), { dir: -1, glow: RL }); tag(r.head[0], r.head[1] - 60, 'REAL FRIEND', RL, 1);
  const fin = eo(seg(t, a + 2.0, a + 2.8)); if (fin > 0) { const f = figure(lerp(-150, 240, fin), 1600, 140, fin < 1 ? POSE.run(t * 12) : POSE.selfie(t), { col: FKC, glow: FK }); tag(f.head[0], f.head[1] - 60, 'FAKE FRIEND', FK, 1);
    if (fin >= 1) { ctx.fillStyle = '#9FD4FF'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 20; ctx.fillRect(f.handF[0] - 14, f.handF[1] - 28, 28, 44); ctx.shadowBlur = 0; const fl = 1 - seg((t - a - 3.2) % 1.2, 0, .25); if (t > a + 3.2 && fl > 0) { ctx.fillStyle = `rgba(255,255,255,${fl * .55})`; ctx.fillRect(0, 0, W, H); } }
    chip(240, 1700, '"THAT\'S MY BRO!"', fade(t, a + 3.0, S.s6, .2), FK, 32); }
  chip(540, 300, 'YEAR 5', fade(t, a, S.s6, .2), C.gold, 44);
  caption('WHEN YOU WIN AGAIN...', 470, fade(t, a + .2, a + 2.2, .25)); caption('GUESS WHO\'S BACK.', 470, fade(t, a + 2.4, S.s6 - .1, .25), FK);
  vignette(.45);
}
// S6 — the choice
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); rain(t, 50, .12);
  caption('FAKE FRIENDS CLAP', 400, eo(seg(t, a + .2, a + .6)), FKC, 60); caption('WHEN YOU WIN.', 480, eo(seg(t, a + .2, a + .6)), FKC, 60);
  caption('REAL ONES SHOW UP', 590, eo(seg(t, a + 1.0, a + 1.4)), RL, 60); caption('WHEN YOU FALL.', 670, eo(seg(t, a + 1.0, a + 1.4)), RL, 60);
  const k = eo(seg(t, a + 1.8, a + 2.3));
  const f = figure(310, 1450, 140, POSE.selfie(t), { col: FKC, glow: FK, alpha: k }); const r = figure(770, 1450, 140, POSE.stand(t), { alpha: k, glow: RL, dir: -1 });
  tag(f.head[0], f.head[1] - 60, 'FAKE FRIEND', FK, k); tag(r.head[0], r.head[1] - 60, 'REAL FRIEND', RL, k);
  chip(310, 1580, '1', k, FK, 70); chip(770, 1580, '2', k, RL, 70);
  caption('WHICH ONE ARE YOU?', 850, eo(seg(t, a + 2.6, a + 3.0)), C.gold, 70);
  caption('COMMENT 1 OR 2 ↓', 1740, eo(seg(t, a + 3.4, a + 3.8)), '#fff', 52);
  const fo = seg(t, DUR - .6, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); }
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else if (t < S.s6) s5(t); else s6(t);
  for (const x of [S.s2, S.s3, S.s4, S.s5, S.s6]) flashCut(t, x - .12);
  grain(t, .04);
  const f = 1 - seg(t, 0, .2); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
[.3, .6, .9].forEach(x => ev(x, 'pop')); ev(.3, 'win'); ev(1.4, 'hit'); ev(2.2, 'hit');
ev(S.s2, 'rain', { until: S.s5 }); ev(S.s2 + 1.2, 'alarm', { until: S.s3 }); ev(S.s2 + .5, 'hit');
ev(S.s3 + 1.2, 'tap'); ev(S.s3 + 2.5, 'buzz'); ev(S.s3 + 1.0, 'rise'); ev(S.s3 + 1.7, 'tag');
for (let k = 0; k < 6; k++) ev(S.s3 + 1.9 + k * .4, 'step'); for (let k = 0; k < 4; k++) ev(S.s4 + k * .35, 'step');
ev(S.s4 + 1.4, 'tag'); ev(S.s4 + 1.0, 'hit'); ev(S.s4 + 2.2, 'build'); for (let k = 0; k < 6; k++) ev(S.s4 + 2.3 + k * .5, 'clank');
ev(S.s5, 'win'); ev(S.s5 + 2.4, 'hit'); [3.2, 4.4].forEach(x => ev(S.s5 + x, 'tap'));
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .2, 'hit'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 2.6, 'hit'); ev(S.s6 + 3.4, 'tag');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
