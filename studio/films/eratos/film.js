// Wordless ancient-history reel: ~240 BC Eratosthenes (librarian of Alexandria) measures the Earth: at noon on the solstice no shadow at Syene, 7.2° (1/50 of a circle) at Alexandria, 5,000 stadia apart → 250,000 stadia (today 40,075 km at the equator). Sources: APS News 2006.
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, vignette, grain, spotlight, boot, qcard, firework, bubble } from '../stick-common/stick.js';
import { dim, ground, divider, big, hud, flashCut } from '../stick-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.4, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const A = { col: '#FFD0D4', glow: C.red }, B = { col: '#D6FFEF', glow: C.mint }, R = C.red, M = C.mint, G = C.gold, SAND = '#C89A5A';
const ANG = 360 / 50, DIST = 5000, CIRC = DIST * 360 / ANG; // 7.2°, 250,000 stadia
console.log('angle', ANG, 'circ', CIRC);
const n0 = v => Math.round(v).toLocaleString('en-US');
function desert(t, y = 1500) { const g = ctx.createLinearGradient(0, 0, 0, y); g.addColorStop(0, '#120C20'); g.addColorStop(1, '#5A3A2A'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, y + 60);
  const s = ctx.createRadialGradient(540, 520, 10, 540, 520, 300); s.addColorStop(0, 'rgba(255,220,140,.9)'); s.addColorStop(.25, 'rgba(255,190,90,.35)'); s.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = s; ctx.fillRect(240, 220, 600, 600); ctx.fillStyle = '#FFE7A8'; ctx.beginPath(); ctx.arc(540, 520, 60, 0, TAU); ctx.fill();
  const d = ctx.createLinearGradient(0, y, 0, H); d.addColorStop(0, '#6A4A2E'); d.addColorStop(1, '#1A120C'); ctx.fillStyle = d; ctx.fillRect(-60, y, W + 120, H - y + 60); for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(200,150,90,.12)'; ctx.beginPath(); ctx.ellipse(hash(i) * W, y + 40 + i * 60, 260, 26, 0, 0, TAU); ctx.fill(); } }
function stick(x, y, h, sunAng, col = G) { // vertical stick + shadow; sunAng in degrees from vertical
  ctx.save(); ctx.strokeStyle = '#E8D2A6'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); ctx.stroke();
  const L = h * Math.tan(sunAng * Math.PI / 180); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(x + L, y); ctx.lineTo(x, y - h); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); return L; }
function well(x, y, t) { ctx.save(); ctx.fillStyle = '#8A6A4A'; ctx.fillRect(x - 90, y - 70, 180, 70); ctx.fillStyle = '#0A0A10'; ctx.beginPath(); ctx.ellipse(x, y - 70, 90, 22, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = `rgba(255,231,168,${.5 + .2 * Math.sin(t * 4)})`; ctx.shadowColor = G; ctx.shadowBlur = 30; ctx.beginPath(); ctx.ellipse(x, y - 70, 40, 10, 0, 0, TAU); ctx.fill(); ctx.restore(); }
function scroll(x, y, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#F3DFA8'; ctx.fillRect(-40, -26, 80, 52); ctx.fillStyle = '#C8A060'; ctx.fillRect(-48, -30, 10, 60); ctx.fillRect(38, -30, 10, 60); ctx.restore(); }
// S1 — HOOK
function s1(t) {
  desert(t); qcard('240 BC: HOW BIG IS THE EARTH?', 300, 1, G, 50); chip(540, 420, 'HE FOUND OUT WITH A STICK · GUESS ↓', eo(seg(t, 0, .3)), '#fff', 32);
  stick(540, 1500, 360, 20);
  figure(240, 1680, 125, POSE.stand(t), A); const p = figure(840, 1680, 125, POSE.give(.6), { ...B, dir: -1 }); scroll(p.handF[0], p.handF[1], 1);
  tag(240, 1170, '1 · "CAN\'T BE KNOWN"', R, eo(seg(t, .2, .5))); tag(840, 1170, '2 · LIBRARIAN', M, eo(seg(t, .4, .7)));
  caption('TRUE STORY · ALEXANDRIA, EGYPT', 1800, fade(t, 1.2, S.s2, .25), '#fff', 42);
}
// S2 — noon: Syene (no shadow) vs Alexandria (shadow 7.2°)
function s2(t) {
  const a = S.s2; desert(t); divider(380, 1700);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); ctx.strokeStyle = 'rgba(255,231,168,.5)'; ctx.lineWidth = 8; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(270 + i * 30, 600); ctx.lineTo(270 + i * 30, 1420); ctx.stroke(); } well(270, 1500, t); stick(140, 1500, 220, 0); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); ctx.strokeStyle = 'rgba(255,231,168,.5)'; ctx.lineWidth = 8; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(700 + i * 30 + 820 * Math.tan(ANG * Math.PI / 180) * -1, 600); ctx.lineTo(700 + i * 30, 1420); ctx.stroke(); } const L = stick(780, 1500, 360, ANG * eo(seg(t, a + .5, a + 2))); ctx.restore();
  chip(270, 520, 'SYENE · NOON', 1, '#fff', 32); chip(810, 520, 'ALEXANDRIA · NOON', 1, '#fff', 32);
  big(270, 640, 'NO SHADOW', G, 54, 470); big(810, 640, (ANG * eo(seg(t, a + .5, a + 2))).toFixed(1) + '°', M, 90, 470);
  figure(380, 1680, 100, POSE.stand(t), { ...A, alpha: .8 }); figure(960, 1680, 100, POSE.give(.4), { ...B, dir: -1 });
  caption('SAME SUN. SAME MOMENT. DIFFERENT SHADOW.', 1800, fade(t, a + .4, S.s3, .25), '#fff', 40);
}
// S3 — walkers measure the distance with equal steps
function s3(t) {
  const a = S.s3, u = eio(seg(t, a + .3, S.s4 - .7)); desert(t, 1350); hud(540, 650, 760, 200); chip(540, 590, 'SYENE → ALEXANDRIA', 1, '#fff', 30); big(540, 680, n0(DIST * u) + ' STADIA', G, 72, 700);
  ctx.strokeStyle = 'rgba(255,231,168,.5)'; ctx.lineWidth = 6; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(40, 1540); ctx.lineTo(1040, 1540); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < 3; i++) figure(lerp(-80, 900, u) + i * 110, 1660, 95, POSE.walk(t * 6 + i), { col: '#FFF0C8', glow: C.orange });
  for (let i = 0; i < 14; i++) { ctx.fillStyle = 'rgba(255,231,168,.6)'; ctx.fillRect(60 + i * 70, 1610, 30, 8); }
  caption('PROFESSIONAL WALKERS. EQUAL STEPS.', 1800, fade(t, a + .4, S.s4, .25), '#fff', 44);
}
// S4 — the geometry: 7.2° = 1/50 of a circle
function s4(t) {
  const a = S.s4; nightSky(t, '#07080E', '#10131F'); spotlight(540, 0, 1500, 420, .08, '255,210,140'); ground();
  qcard('7.2° = 1/50 OF A CIRCLE', 300, eo(seg(t, a + .1, a + .4)), G, 54);
  const cx = 540, cy = 900, r = 330, sp = eo(seg(t, a + .6, a + 2.6)); ctx.strokeStyle = M; ctx.lineWidth = 6; ctx.shadowColor = M; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke(); ctx.shadowBlur = 0;
  for (let i = 0; i < Math.round(50 * sp); i++) { const ang = -Math.PI / 2 + i * TAU / 50; ctx.strokeStyle = i === 0 ? G : 'rgba(255,255,255,.35)'; ctx.lineWidth = i === 0 ? 8 : 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,210,92,.35)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + TAU / 50); ctx.closePath(); ctx.fill();
  big(540, 1330, '× 50 SLICES', '#fff', 66, 900); chip(540, 1420, 'EACH SLICE = 5,000 STADIA', eo(seg(t, a + 2.8, a + 3.1)), G, 34);
  caption('SO THE WHOLE EARTH = ?', 1800, fade(t, a + .5, S.s5, .25), G, 52);
}
// S5 — reveal
function s5(t) {
  const a = S.s5, u = eo(seg(t, a + .3, a + 2.0)); nightSky(t, '#0B0A16', '#1A1430'); spotlight(540, 0, 1500, 460, .12, '255,220,120'); ground();
  qcard('5,000 × 50 =', 300, 1, G, 60); big(540, 500, n0(CIRC * u) + ' STADIA', G, 96, 980);
  chip(540, 640, 'TODAY: 40,075 KM AT THE EQUATOR', eo(seg(t, a + 2.1, a + 2.4)), M, 34); chip(540, 710, 'STADION LENGTH IS DISPUTED → VERY CLOSE', eo(seg(t, a + 2.5, a + 2.8)), '#fff', 26);
  ctx.strokeStyle = M; ctx.lineWidth = 8; ctx.shadowColor = M; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(540, 1020, 180, 0, TAU); ctx.stroke(); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(92,242,184,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(540, 1020, 180, 60, 0, 0, TAU); ctx.stroke();
  if (u >= 1) { firework(220, 300, a + 2.1, t, C.gold); firework(860, 260, a + 2.4, t, C.mint); }
  figure(280, 1680, 115, POSE.sad(t), A); figure(800, 1680, 115, t > a + 2 ? POSE.cheer(t) : POSE.stand(t), { ...B, dir: -1 });
  tag(800, 1260, '2 · MEASURED THE WORLD', M, eo(seg(t, a + 2, a + 2.3)));
  caption('2,200+ YEARS AGO. NO PLANES. NO SATELLITES.', 1800, fade(t, a + 1.8, S.s6, .25), '#fff', 38);
}
// S6 — choice + question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 400, eo(seg(t, a + .2, a + .6)), G, 70);
  caption('WHAT WAS YOUR GUESS', 520, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 48); caption('FOR THE EARTH? (KM) ↓', 590, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 48);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.stand(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.cheer(t), { ...B, alpha: k, dir: -1 });
  tag(250, 870, '"IMPOSSIBLE"', R, k); tag(830, 850, '"LET\'S MEASURE"', M, k);
  chip(250, 770, 'GUESSES', eo(seg(t, a + .6, a + 1.0)), R, 30); chip(830, 750, 'A STICK + MATH', eo(seg(t, a + .8, a + 1.2)), M, 30);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(1.2, 'pop');
ev(S.s2 + .5, 'rise'); ev(S.s2 + 2, 'pop'); ev(S.s2 + 2.2, 'tag');
for (let i = 0; i < 16; i++) ev(S.s3 + .3 + i * .28, 'step'); ev(S.s3 + 4.6, 'pop');
ev(S.s4 + .1, 'hit'); for (let i = 0; i < 10; i++) ev(S.s4 + .6 + i * .2, 'tap'); ev(S.s4 + 2.8, 'pop');
ev(S.s5 + .1, 'hit'); for (let i = 0; i < 8; i++) ev(S.s5 + .3 + i * .2, 'coin'); ev(S.s5 + 2.1, 'win'); ev(S.s5 + 2.5, 'pop');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
