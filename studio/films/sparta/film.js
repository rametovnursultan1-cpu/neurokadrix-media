// Wordless ancient-history reel: Thermopylae, August 480 BC — ≈6,000–7,000 Greeks incl. 300 Spartans under Leonidas hold the narrow pass 3 days; a local (Ephialtes) shows the Persians a mountain path; most Greeks are sent away, a rearguard stays. Source: World History Encyclopedia. No gore: shields only.
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, vignette, grain, spotlight, boot, qcard, calendarPage } from '../stick-common/stick.js';
import { dim, ground, divider, big, hud, flashCut } from '../stick-common/kit.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.0, s4: 15.4, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const A = { col: '#FFD0D4', glow: C.red }, B = { col: '#D6FFEF', glow: C.mint }, R = C.red, M = C.mint, G = C.gold, BRONZE = '#E0A040';
function pass(t, dusk = 0) { const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, dusk ? '#1A1030' : '#0E1428'); g.addColorStop(1, dusk ? '#6A3A3A' : '#3A4A6A'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, 1400);
  ctx.fillStyle = '#1C1A22'; ctx.beginPath(); ctx.moveTo(-60, 300); ctx.lineTo(260, 380); ctx.lineTo(380, 760); ctx.lineTo(420, 1300); ctx.lineTo(-60, 1300); ctx.closePath(); ctx.fill(); // cliffs left
  ctx.fillStyle = '#16304A'; ctx.beginPath(); ctx.moveTo(760, 1300); ctx.lineTo(820, 900); ctx.lineTo(W + 60, 860); ctx.lineTo(W + 60, 1300); ctx.closePath(); ctx.fill(); // sea right
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(160,200,255,.2)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 820; x < W + 40; x += 20) ctx.lineTo(x, 920 + i * 60 + 6 * Math.sin(x / 30 + t * 2 + i)); ctx.stroke(); }
  const d = ctx.createLinearGradient(0, 1300, 0, H); d.addColorStop(0, '#3A3028'); d.addColorStop(1, '#14100C'); ctx.fillStyle = d; ctx.fillRect(-60, 1300, W + 120, H); }
function shield(x, y, r = 46, col = BRONZE, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, r * .7, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#7A2A1A'; ctx.beginPath(); ctx.moveTo(0, -r * .45); ctx.lineTo(r * .4, r * .35); ctx.lineTo(-r * .4, r * .35); ctx.closePath(); ctx.fill(); ctx.restore(); }
function hoplite(x, y, s, t, o = {}) { const p = figure(x, y, s, o.pose ?? POSE.stand(t + x), { ...(o.cfg ?? B), dir: o.dir ?? 1, alpha: o.alpha }); shield(p.handF[0] + (o.dir ?? 1) * 6, p.handF[1] - s * .2, s * .48, BRONZE, o.alpha ?? 1); return p; }
function crowd(t, n, x0, y, k = 1) { for (let i = 0; i < n; i++) { const x = x0 + (i % 14) * 52 + 10 * Math.sin(t * 2 + i), yy = y - Math.floor(i / 14) * 40; ctx.fillStyle = `rgba(255,120,110,${.35 * k})`; ctx.beginPath(); ctx.arc(x, yy - 44, 10, 0, TAU); ctx.fill(); ctx.fillRect(x - 3, yy - 34, 6, 34); } }
// S1 — HOOK
function s1(t) {
  pass(t); qcard('480 BC: 300 SPARTANS. HOW MANY DAYS?', 300, 1, G, 46); chip(540, 420, 'THEY HELD THE PASS FOR… GUESS ↓', eo(seg(t, 0, .3)), '#fff', 32);
  crowd(t, 56, 560, 1240, 1); chip(840, 1000, 'HUGE PERSIAN ARMY', eo(seg(t, .5, .8)), R, 28);
  figure(220, 1700, 120, POSE.stand(t), A); hoplite(560, 1700, 130, t, { dir: 1 }); hoplite(760, 1700, 120, t, { dir: 1, alpha: .7 });
  tag(220, 1200, '1 · RUNS', R, eo(seg(t, .2, .5))); tag(560, 1160, '2 · HOLDS THE LINE', M, eo(seg(t, .4, .7)));
  caption('TRUE STORY · THERMOPYLAE, GREECE', 1830, fade(t, 1.2, S.s2, .25), '#fff', 40);
}
// S2 — the shield wall: your shield covers your friend
function s2(t) {
  const a = S.s2; pass(t); calendarPage(540, 560, 'DAY', '1', C.red, .9);
  for (let i = 0; i < 6; i++) hoplite(140 + i * 160, 1700, 110, t, { dir: 1 });
  const k = eo(seg(t, a + 1, a + 1.6)); ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = G; ctx.lineWidth = 5; ctx.setLineDash([10, 8]); for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(140 + i * 160, 1330); ctx.quadraticCurveTo(60 + i * 160, 1250, 140 + (i - 1) * 160 + 40, 1330); ctx.stroke(); } ctx.restore();
  qcard('A NARROW PASS: CLIFFS + SEA', 300, 1, '#fff', 44); chip(540, 1120, 'EACH SHIELD ALSO COVERS THE MAN ON THE LEFT', k, G, 28);
  caption('NOBODY STANDS ALONE.', 1830, fade(t, a + .4, S.s3, .25), '#fff', 52);
}
// S3 — wave after wave, the line holds
function s3(t) {
  const a = S.s3, u = seg(t, a, S.s4), push = Math.abs(Math.sin(t * 2.2)); pass(t); calendarPage(540, 560, 'DAY', '2', C.red, .9);
  crowd(t, 70, 470 + push * 40, 1560, 1);
  for (let i = 0; i < 4; i++) hoplite(90 + i * 85, 1700, 110, t, { dir: 1, pose: POSE.give(.5) });
  chip(540, 820, 'WAVE AFTER WAVE', 1, R, 36); chip(540, 900, 'THE LINE HOLDS', eo(seg(t, a + 1.5, a + 1.8)), M, 36);
  caption('DAY 2. STILL STANDING.', 1830, fade(t, a + .4, S.s4, .25), '#fff', 52);
}
// S4 — a local shows the secret mountain path
function s4(t) {
  const a = S.s4, u = eo(seg(t, a + .6, a + 3.6)); pass(t, 1); qcard('THEN… A SECRET MOUNTAIN PATH', 300, 1, R, 44);
  ctx.strokeStyle = R; ctx.lineWidth = 7; ctx.shadowColor = R; ctx.shadowBlur = 16; ctx.setLineDash([18, 12]); ctx.beginPath(); const pts = [[900, 1250], [700, 820], [420, 520], [180, 700], [120, 1250]]; const n = Math.max(1, Math.round(u * (pts.length - 1) * 10));
  ctx.moveTo(...pts[0]); for (let i = 1; i <= n; i++) { const f = i / 10, j = Math.min(pts.length - 1, Math.ceil(f)), q = f - (j - 1); ctx.lineTo(lerp(pts[j - 1][0], pts[j][0], clamp(q)), lerp(pts[j - 1][1], pts[j][1], clamp(q))); } ctx.stroke(); ctx.setLineDash([]); ctx.shadowBlur = 0;
  figure(900, 1700, 110, POSE.give(.9), { col: '#E6D6FF', glow: '#C08CFF', dir: -1 }); tag(900, 1220, 'A LOCAL MAN', '#C08CFF', 1);
  for (let i = 0; i < 3; i++) hoplite(160 + i * 140, 1700, 110, t, { dir: 1 });
  caption('THE PERSIANS GOT BEHIND THEM.', 1830, fade(t, a + 1.6, S.s5, .25), '#fff', 46);
}
// S5 — day 3: most sent home, rearguard stays
function s5(t) {
  const a = S.s5, u = eo(seg(t, a + .3, a + 2.4)); pass(t, 1); calendarPage(540, 560, 'DAY', '3', C.red, 1.2);
  for (let i = 0; i < 6; i++) figure(lerp(520, 420, u) - i * 75, 1700, 90, POSE.walk(t * 6 + i), { col: '#DDE8FF', glow: C.sky, alpha: .6 });
  for (let i = 0; i < 4; i++) hoplite(620 + i * 120, 1700, 115, t, { dir: -1 });
  qcard('THEY HELD FOR 3 DAYS', 300, eo(seg(t, a + .2, a + .5)), G, 56); chip(540, 840, 'MOST WERE SENT HOME', eo(seg(t, a + 1, a + 1.3)), '#DDE8FF', 32); chip(540, 920, 'A REARGUARD STAYED', eo(seg(t, a + 1.8, a + 2.1)), M, 32);
  caption('≈ 7,000 GREEKS · 300 OF THEM SPARTANS', 1830, fade(t, a + 2.2, S.s6, .25), '#fff', 40);
}
// S6 — choice
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 400, eo(seg(t, a + .2, a + .6)), G, 70);
  caption('DID YOU GUESS 3 DAYS?', 520, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 48); caption('WRITE YOUR NUMBER ↓', 590, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.walk(t * 4), { ...A, alpha: k }); hoplite(830, 1450, 135, t, { dir: -1, alpha: k });
  tag(250, 870, 'RUNS', R, k); tag(830, 850, 'HOLDS THE LINE', M, k);
  chip(250, 770, 'SAVES HIMSELF', eo(seg(t, a + .6, a + 1.0)), R, 30); chip(830, 750, 'COVERS A FRIEND', eo(seg(t, a + .8, a + 1.2)), M, 30);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(.5, 'clank'); ev(1.2, 'pop');
for (let i = 0; i < 6; i++) ev(S.s2 + .3 + i * .15, 'clank'); ev(S.s2 + 1.1, 'tag');
for (let i = 0; i < 9; i++) ev(S.s3 + .3 + i * .55, 'clank'); ev(S.s3 + 1.5, 'pop');
ev(S.s4 + .1, 'hit'); ev(S.s4 + .6, 'rise'); ev(S.s4 + 1.6, 'buzz');
ev(S.s5 + .2, 'hit'); for (let i = 0; i < 8; i++) ev(S.s5 + .3 + i * .3, 'step'); ev(S.s5 + 1.8, 'tag');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
