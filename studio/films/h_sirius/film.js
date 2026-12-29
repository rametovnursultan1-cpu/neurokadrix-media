// Voiced Short (no interactivity, seamless loop): Egyptian New Year was tied to the heliacal rising of Sirius (Sopdet) and the Nile flood.
// Facts (metmuseum.org «Telling Time in Ancient Egypt»; en.wikipedia «Sothic cycle», «Egyptian calendar»): civil calendar of 12 months × 30 days + 5 epagomenal days,
// in use by at least the middle of the Old Kingdom (≈2450 BC); Sopdet reappears at dawn after ≈70 days below the horizon, around the start of the flood (Akhet);
// the true year is ≈365¼ days, so the civil New Year slipped ≈1 day every 4 years; New Year and the rising of Sopdet coincide only once every ≈1460 years.
// New today: «flash-forward» — at 1.6–2.0 s the hook cuts for 0.4 s to the climax frame (1460), then back: an open loop that pays off near the end.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, floor, title, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, wrapLoop, baseEvents, karaoke, flashFwd } from '../hist-common/kit.js';
import { glow, cam, shake, GOLD, starPath } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .2); const E = i => T[i] + DURS[i]; const M = i => T[i] + DURS[i] * .5;
const NILE = '#2A7AB8', NILE2 = '#1A5A90', SAND = '#E8B86A', SAND2 = '#C8904A', SILT = '#2A2018', WHEAT = '#E8C850', LAPIS = '#2A4AA8';
// ---------- props ----------
function sirius(x, y, r, t, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalCompositeOperation = 'lighter'; glow(0, 0, r * 7, 'rgba(140,200,255,A)', .55); glow(0, 0, r * 3, 'rgba(230,245,255,A)', .9);
  ctx.strokeStyle = 'rgba(220,240,255,.85)'; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + t * .3, L = r * (i % 2 ? 3.2 : 5) * (1 + .1 * Math.sin(t * 5 + i)); ctx.lineWidth = r * .22; ctx.beginPath(); ctx.moveTo(-Math.cos(a) * L, -Math.sin(a) * L); ctx.lineTo(Math.cos(a) * L, Math.sin(a) * L); ctx.stroke(); }
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.restore(); }
function stars(t, n = 60, a = 1) { for (let i = 0; i < n; i++) { const x = hash(i * 3) * W, y = hash(i * 5) * 1100, tw = .5 + .5 * Math.sin(t * (2 + 3 * hash(i)) + i); ctx.fillStyle = `rgba(255,250,230,${a * (.25 + .6 * tw * hash(i * 9))})`; ctx.beginPath(); ctx.arc(x, y, 2 + 3 * hash(i * 7), 0, TAU); ctx.fill(); } }
function pyramid(x, y, s, lit = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#3A2A3A'; ctx.beginPath(); ctx.moveTo(-300, 0); ctx.lineTo(0, -280); ctx.lineTo(300, 0); ctx.fill(); ctx.fillStyle = `rgba(255,200,120,${.15 + .5 * lit})`; ctx.beginPath(); ctx.moveTo(0, -280); ctx.lineTo(300, 0); ctx.lineTo(60, 0); ctx.fill(); ctx.restore(); }
function palm(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#4A3020'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(20, -160, -10, -320); ctx.stroke(); ctx.fillStyle = '#1E5A30'; for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .45 + Math.sin(t * 1.5 + i) * .04; ctx.save(); ctx.translate(-10, -320); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(90, 0, 100, 22, .25, 0, TAU); ctx.fill(); ctx.restore(); } ctx.restore(); }
function river(t, lvl, y0 = 1500, col = NILE) { // lvl 0..1: water rises from the riverbed over the banks
  const top = lerp(y0 + 160, y0 - 120, lvl); for (let r = 0; r < 4; r++) { ctx.fillStyle = r % 2 ? col : NILE2; ctx.beginPath(); ctx.moveTo(-60, top + r * 70); for (let x = -60; x <= W + 60; x += 30) ctx.lineTo(x, top + r * 70 + Math.sin(x * .018 + t * 2.4 + r) * 12); ctx.lineTo(W + 60, H + 60); ctx.lineTo(-60, H + 60); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 5; for (let i = 0; i < 8; i++) { const x = (hash(i) * W + t * 60) % W, y = top + 40 + hash(i * 3) * 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y); ctx.stroke(); } return top; }
function priest(x, y, s, t, o = {}) { return man(x, y, s, t, { col: '#F2ECD8', sleeve: '#E2D8B8', sash: '#D8A830', hat: o.hat ?? 'nemes', expr: o.expr ?? 'o', look: o.look ?? -.6, dir: o.dir, arms: o.arms ?? [2.6, -.3], walk: o.walk }); }
function farmer(x, y, s, t, o = {}) { return man(x, y, s, t, { col: o.col ?? '#E8E2D0', sleeve: '#C8A878', belt: '#8A5A2A', expr: o.expr ?? 'smile', look: o.look ?? .3, dir: o.dir, arms: o.arms, walk: o.walk }); }
function nightDesert(t, z = 1, cy = 1000, dawn = 0) { cam(z, 540, cy); sky(t, `rgb(${lerp(8, 40, dawn)},${lerp(8, 30, dawn)},${lerp(30, 70, dawn)})`, `rgb(${lerp(20, 140, dawn)},${lerp(18, 70, dawn)},${lerp(60, 90, dawn)})`, `rgb(${lerp(40, 240, dawn)},${lerp(30, 140, dawn)},${lerp(60, 80, dawn)})`); stars(t, 70, 1 - dawn * .7);
  pyramid(240, 1180, .9, dawn); pyramid(700, 1200, 1.3, dawn); pyramid(1010, 1190, .6, dawn); floor(1180, '#6A4A3A', '#2A1A1A'); }
function bigNum(s, x, y, px, col, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); txt(s, 0, 0, px, col, { stroke: INK }); ctx.restore(); }
function wheel(t, cx, cy, R, mk, starA = -Math.PI / 2, o = {}) { // season ring: Akhet (flood, blue) · Peret (green) · Shemu (gold); `mk` = angle of the civil New Year marker
  const cols = ['#2A7AB8', '#3EA46A', '#E8B030'], names = ['РАЗЛИВ', 'ВСХОДЫ', 'ЖАТВА']; for (let i = 0; i < 3; i++) { ctx.strokeStyle = cols[i]; ctx.lineWidth = 90; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2 + i * TAU / 3 + .02, -Math.PI / 2 + (i + 1) * TAU / 3 - .02); ctx.stroke(); const a = -Math.PI / 2 + (i + .5) * TAU / 3; ctx.save(); ctx.translate(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.rotate(a + Math.PI / 2 + (Math.sin(a) > .2 ? Math.PI : 0)); txt(names[i], 0, 4, 40, CREAM, { stroke: INK }); ctx.restore(); }
  sirius(cx + Math.cos(starA) * (R + 120), cy + Math.sin(starA) * (R + 120), 14, t, o.starK ?? 1);
  ctx.save(); ctx.translate(cx + Math.cos(mk) * R, cy + Math.sin(mk) * R); ctx.rotate(mk + Math.PI / 2); rr(-70, -80, 140, 160, 20, CREAM, INK, 8); txt('1', 0, -18, 64, RED); txt('ГОД', 0, 42, 32, INK); ctx.restore(); }
function cal(t, k30, k5, hl = 0) { // 12 blocks of 30 days + 5 extra gold days
  for (let i = 0; i < 12; i++) { const kk = clamp(k30 * 12 - i); if (kk <= 0) continue; const x = 150 + (i % 4) * 260, y = 680 + Math.floor(i / 4) * 220; ctx.save(); ctx.translate(x, y); ctx.scale(back2(kk), back2(kk)); rr(-115, -95, 230, 190, 18, ['#2A7AB8', '#3EA46A', '#E8B030'][Math.floor(i / 4)], INK, 7); txt('30', 0, 6, 92, CREAM, { stroke: INK }); ctx.restore(); }
  for (let i = 0; i < 5; i++) { const kk = clamp(k5 * 5 - i); if (kk <= 0) continue; const x = 220 + i * 160, y = 1290; ctx.save(); ctx.translate(x, y); ctx.scale(back2(kk), back2(kk)); glow(0, 0, 120, 'rgba(255,210,90,A)', .5 + .3 * hl); rr(-62, -62, 124, 124, 16, GOLD, INK, 7); txt('+1', 0, 4, 58, INK); ctx.restore(); } }
const back2 = u => { u = clamp(u) - 1; return 1 + u * u * (2.8 * u + 1.8); };
function counter(t, t0, t1, a, b) { return Math.round(lerp(a, b, eio(seg(t, t0, t1)))); }
// ---------- hook: the star flares over the pyramids, priest points, the Nile surges at 1.1 s ----------
function hookScene(t) { const hit = 1.1, [sx, sy] = shake(t, hit, 28); ctx.save(); nightDesert(t, 1.06 - .04 * eo(seg(t, 0, 2.5)), 1000, .25); ctx.translate(sx, sy);
  sirius(770, 640, lerp(16, 26, eo(seg(t, 0, .4))), t, 1); if (t < .5) glow(770, 640, 600, 'rgba(200,230,255,A)', 1 - t * 2);
  palm(90, 1500, 1.1, t); palm(1000, 1540, .9, t); const lvl = t < hit ? .15 : .15 + .55 * eo(seg(t, hit, hit + 1.4)); river(t, lvl, 1600);
  priest(400, 1560, 240, t, { arms: [2.75 + Math.sin(t * 3) * .05, -.4], look: .8 }); if (t >= hit && t < hit + .5) glow(540, 1500, 700, 'rgba(160,210,255,A)', 1 - seg(t, hit, hit + .5)); ctx.restore(); }
function climax(t) { ctx.save(); sky(t, '#05061A', '#0E1640', '#1A1030'); stars(t, 80); wheel(t, 540, 1050, 330, -Math.PI / 2, -Math.PI / 2); glow(540, 720, 300, 'rgba(255,255,255,A)', .6); bigNum('1460', 540, 1050, 210, GOLD, 1); txt('ЛЕТ', 540, 1185, 70, CREAM, { stroke: INK }); ctx.restore(); }
function hook0(t) { hookScene(t); title(t, -.3, 'НОВЫЙ ГОД', 'ПО ЗВЕЗДЕ', 270, { pa: 150, pb: 170 }); chip(540, 520, 'ДРЕВНИЙ ЕГИПЕТ', pop(t, -.3), GOLD, 50); }
function scene(t) {
  if (t < T[1] - .1) { if (flashFwd(t, 1.6, 2.0, climax)) return; hook0(t); stamp(820, 980, 'СИРИУС', pop(t, 1.1), '#9AD0FF', 70, .1, INK); return; }
  if (t < T[2] - .1) { const b = t > M(1); // A: 70 days below the horizon (countdown) · B: before dawn the star flashes up, priest raises arms
    ctx.save(); if (!b) { const u = seg(t, T[1], M(1)); nightDesert(t, 1.0, 1000, .1); const d = counter(t, T[1] + .2, M(1) - .1, 70, 1); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(0, 1180, W, 60); sirius(540, lerp(1150, 1260, u), 12, t, .6); rr(290, 700, 500, 220, 30, 'rgba(12,8,24,.8)', '#9AD0FF', 6); bigNum(String(d), 540, 790, 150, '#9AD0FF', 1); txt('ДНЕЙ НЕ ВИДНО', 540, 880, 40, CREAM); }
    else { const u = seg(t, M(1), E(1)); nightDesert(t, 1 + .12 * u, 1000, .35 + .4 * u); sirius(780, lerp(1150, 980, eo(u)), 22, t, 1); priest(330, 1700, 260, t, { arms: [2.9, -2.9 + .2 * Math.sin(t * 6)], expr: 'joy', look: 1 }); chip(540, 720, 'ПЕРЕД РАССВЕТОМ', pop(t, M(1) + .1), GOLD, 54); }
    ctx.restore(); title(t, T[1] + .05, 'ЗВЕЗДА', 'ВЕРНУЛАСЬ', 280, { pa: 180, pb: 170 }); return; }
  if (t < T[3] - .1) { const b = t > M(2); // A: the Nile rises over its banks (water level gauge) · B: black silt left on the fields, farmers sow
    ctx.save(); if (!b) { const u = seg(t, T[2], M(2) + .3); sky(t, '#6AB8E8', '#B8D8E8', '#E8D8B0'); floor(1250, SAND, SAND2); palm(150, 1350, .9, t); palm(930, 1330, 1.0, t); const top = river(t, eo(u), 1450); rr(860, 760, 80, 560, 12, '#F2E2BE', INK, 6); for (let i = 0; i < 6; i++) { ctx.fillStyle = INK; ctx.fillRect(860, 800 + i * 90, 40, 8); } rr(870, Math.max(top, 760), 60, 1320 - Math.max(top, 760), 8, NILE, null); chip(540, 760, 'РАЗЛИВ НИЛА', pop(t, T[2] + .2), '#9AD0FF', 56); }
    else { const u = seg(t, M(2), E(2)); sky(t, '#8AC8E8', '#D8E8E0', '#E8D8B0'); floor(1250, SILT, '#1A140E'); for (let i = 0; i < 18; i++) { const k = clamp(u * 3 - i / 9); if (k <= 0) continue; ctx.strokeStyle = '#3EA46A'; ctx.lineWidth = 8; const x = 60 + i * 56, h = 40 + 90 * k; ctx.beginPath(); ctx.moveTo(x, 1500 + (i % 3) * 60); ctx.lineTo(x + 6, 1500 + (i % 3) * 60 - h); ctx.stroke(); }
      farmer(lerp(200, 520, u), 1800, 190, t, { walk: t * 7, arms: [1.6, -.6] }); farmer(lerp(760, 900, u), 1760, 170, t, { col: '#D8C8A0', walk: t * 7 + 1, dir: -1 }); chip(540, 760, 'ЧЁРНЫЙ ИЛ', pop(t, M(2) + .1), CREAM, 58); }
    ctx.restore(); title(t, T[2] + .05, 'И ПРИШЛА', 'ВОДА', 280, { pa: 170, pb: 210 }); return; }
  if (t < T[4] - .1) { // star → water → harvest, three icons pop with arrows
    ctx.save(); sky(t, '#1A2050', '#3A3A70', '#6A4A4A'); const ic = [[540, 640], [540, 940], [540, 1230]], ks = [pop(t, T[3] + .1), pop(t, T[3] + .9), pop(t, T[3] + 1.7)];
    if (ks[0]) sirius(ic[0][0], ic[0][1], 30 * ks[0], t, 1); if (ks[1]) { ctx.save(); ctx.translate(ic[1][0], ic[1][1]); ctx.scale(ks[1], ks[1]); rr(-150, -90, 300, 180, 40, NILE, INK, 8); for (let r = 0; r < 3; r++) { ctx.strokeStyle = CREAM; ctx.lineWidth = 10; ctx.beginPath(); for (let x = -110; x <= 110; x += 10) ctx.lineTo(x, -40 + r * 40 + Math.sin(x * .06 + t * 4) * 10); ctx.stroke(); } ctx.restore(); }
    if (ks[2]) { ctx.save(); ctx.translate(ic[2][0], ic[2][1]); ctx.scale(ks[2], ks[2]); for (let i = -3; i <= 3; i++) { ctx.strokeStyle = '#C8A030'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(i * 36, 110); ctx.quadraticCurveTo(i * 40, 0, i * 46, -60); ctx.stroke(); ctx.fillStyle = WHEAT; ctx.beginPath(); ctx.ellipse(i * 46, -90, 18, 46, i * .08, 0, TAU); ctx.fill(); } ctx.restore(); }
    for (let i = 0; i < 2; i++) { const k = pop(t, T[3] + .6 + i * .8); if (!k) continue; ctx.save(); ctx.translate(540, 790 + i * 300); ctx.scale(k, k); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(-40, -30); ctx.lineTo(40, -30); ctx.lineTo(0, 30); ctx.fill(); ctx.restore(); }
    chip(250, 640, 'ЗВЕЗДА', ks[0], '#9AD0FF', 46); chip(830, 940, 'ВОДА', ks[1], '#9AD0FF', 46); chip(240, 1230, 'УРОЖАЙ', ks[2], GOLD, 46); ctx.restore(); title(t, T[3] + .05, 'НАЧАЛО', 'ГОДА', 280, { pa: 180, pb: 210 }); return; }
  if (t < T[5] - .1) { // 12 × 30 + 5
    ctx.save(); sky(t, '#2A1A10', '#4A2A18', '#2A160C'); cal(t, seg(t, T[4] + .2, M(4) + .4), seg(t, M(4) + .5, E(4)), 0); const n = Math.min(360, Math.round(12 * 30 * seg(t, T[4] + .2, M(4) + .4))) + Math.round(5 * seg(t, M(4) + .5, E(4)));
    rr(340, 470, 400, 120, 30, 'rgba(12,8,16,.82)', GOLD, 6); txt(`${n} ДНЕЙ`, 540, 532, 68, GOLD); ctx.restore(); title(t, T[4] + .05, '12 × 30', '+ 5', 280, { pa: 190, pb: 200 }); return; }
  if (t < T[6] - .1) { // the real year: 365 + a quarter-day wedge
    ctx.save(); sky(t, '#0A1030', '#1A2050', '#2A1A40'); stars(t, 40, .6); const u = eo(seg(t, T[5] + .3, T[5] + 1.4)); const cx = 540, cy = 1050; ctx.fillStyle = '#E8B030'; ctx.beginPath(); ctx.arc(cx, cy, 300, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.stroke(); txt('365', cx, cy, 160, INK);
    ctx.save(); ctx.translate(cx + 150 * u, cy - 150 * u); ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 300, -Math.PI / 2, -Math.PI / 2 + TAU / 4 * .35); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); stamp(780, 640, '+ ¼ ДНЯ', pop(t, T[5] + 1.3), RED, 90, .1, CREAM); ctx.restore(); title(t, T[5] + .05, 'НАСТОЯЩИЙ', 'ГОД', 280, { pa: 150, pb: 210 }); return; }
  if (t < T[7] - .1) { // drift: the New Year marker slides around the season ring while the years count up
    ctx.save(); sky(t, '#0A1030', '#1A2050', '#2A1A40'); stars(t, 40, .6); const u = seg(t, T[6] + .3, E(6)); const yrs = counter(t, T[6] + .3, E(6), 0, 730); wheel(t, 540, 1020, 330, -Math.PI / 2 - TAU * .5 * eio(u), -Math.PI / 2); bigNum(String(yrs), 540, 985, 170, GOLD, 1); txt('ЛЕТ', 540, 1090, 60, CREAM, { stroke: INK });
    stamp(540, 1165, '1 ДЕНЬ / 4 ГОДА', pop(t, T[6] + .6), RED, 34, -.03, CREAM); ctx.restore(); title(t, T[6] + .05, 'ПРАЗДНИК', 'ПОПЛЫЛ', 280, { pa: 170, pb: 190 }); return; }
  if (t < T[8] - .1) { // 730 → 1460: the marker comes all the way round and meets the star — flash
    ctx.save(); const u = seg(t, T[7] + .1, E(7) - .6), hit = E(7) - .6; const [sx, sy] = shake(t, hit, 24); ctx.translate(sx, sy); sky(t, '#05061A', '#0E1640', '#1A1030'); stars(t, 80); wheel(t, 540, 1050, 330, -Math.PI / 2 - TAU * (.5 + .5 * eio(u)), -Math.PI / 2, { starK: 1 + .6 * pop(t, hit) });
    const n = counter(t, T[7] + .1, hit, 730, 1460); bigNum(String(n), 540, 1050, 210, GOLD, 1); txt('ЛЕТ', 540, 1185, 70, CREAM, { stroke: INK }); if (t > hit && t < hit + .6) glow(540, 720, 700, 'rgba(255,255,255,A)', 1 - seg(t, hit, hit + .6));
    ctx.restore(); title(t, T[7] + .05, 'РАЗ В', '1460 ЛЕТ', 280, { pa: 190, pb: 190 }); return; }
  // ending: A: 3000-year ribbon with only a couple of «meetings» · B: back to the hook frame → loop
  const b = t > M(8) + .2; if (!b) { ctx.save(); sky(t, '#2A1A10', '#4A2A18', '#2A160C'); const u = eo(seg(t, T[8] + .1, T[8] + 1.2)); rr(90, 980, 900 * u, 80, 40, SAND, INK, 6); txt('≈ 3000 ЛЕТ ЕГИПТА', 540, 900, 60, CREAM, { stroke: INK }); for (let i = 0; i < 2; i++) { const k = pop(t, T[8] + 1.2 + i * .5); if (!k) continue; sirius(330 + i * 470, 1020, 22 * k, t, 1); } for (let i = 0; i < 4; i++) pyramid(170 + i * 250, 1330, .55 + .15 * (i % 2), .4); ctx.restore(); title(t, T[8] + .05, 'СЧИТАННЫЕ', 'РАЗЫ', 280, { pa: 150, pb: 210 }); return; }
  hook0(0);
}
function full(t) { scene(t); if (!(t > 1.6 && t < 2.0)) karaoke(t, LINES, T, DURS); }
const { EV, ev } = baseEvents(LINES, T);
ev(0, 'strike'); ev(.02, 'flash'); ev(1.1, 'strike'); ev(1.12, 'whoosh'); ev(1.6, 'flash'); ev(2.0, 'whoosh'); ev(T[1] + .2, 'tick'); ev(M(1), 'flash'); ev(T[2] + .2, 'whoosh'); ev(M(2), 'slide');
for (let i = 0; i < 3; i++) ev(T[3] + .1 + i * .8, 'pop'); for (let i = 0; i < 12; i++) ev(T[4] + .2 + i * (DURS[4] * .5 + .2) / 12, 'snap'); for (let i = 0; i < 5; i++) ev(M(4) + .5 + i * .2, 'pop'); ev(T[5] + 1.3, 'stamp'); ev(T[6] + .6, 'stamp'); ev(T[6] + .3, 'slide');
ev(E(7) - .6, 'strike'); ev(E(7) - .58, 'flash'); ev(T[8] + 1.2, 'pop'); ev(T[8] + 1.7, 'pop'); ev(M(8) + .2, 'whoosh');
EV.sort((a, b) => a.t - b.t);
const render = wrapLoop(full, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
