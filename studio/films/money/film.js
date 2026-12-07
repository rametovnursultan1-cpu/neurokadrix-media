// Wordless reel: SPENDER vs SAVER · same salary, 10 years later · glowing stickmen
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, mix, figure, tag, caption, chip, fade, nightSky, city, rain, vignette, grain, spotlight, boot } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.4, s3: 11.0, s4: 18.0, s5: 24.0 }, DUR = 30.5;
const SP = C.red, SV = C.mint, SPC = '#FFC9CF', GOLD = C.gold;
// FV of 30 000 ₸/month for 10 years at 10%/year (monthly compounding) = 6 145 250 ₸; contributions 3 600 000 ₸
const r = .1 / 12, FV = m => 30000 * (Math.pow(1 + r, m) - 1) / r;
const fmt = v => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸';
function coin(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s * Math.max(.15, Math.abs(Math.cos(rot))), s); ctx.shadowColor = GOLD; ctx.shadowBlur = 18; ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = '#B8860B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 18, 0, TAU); ctx.stroke(); ctx.fillStyle = '#B8860B'; ctx.font = '900 24px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('₸', 0, 1); ctx.restore(); }
function ground(t, y = 1640) { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#22263A'); g.addColorStop(1, '#0E1018'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider(k = 1) { ctx.save(); ctx.globalAlpha = .35 * k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function coinRain(t, t0, x0, x1, n = 24, yEnd = 1300) { for (let i = 0; i < n; i++) { const u = (t - t0 - hash(i) * .8) / 1.1; if (u < 0 || u > 1) continue; coin(lerp(x0, x1, hash(i * 3)), lerp(250, yEnd, eio(u)), .8, t * 8 + i); } }
function item(x, y, kind, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = '#fff'; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.shadowColor = SP; ctx.shadowBlur = 20;
  if (kind === 'coffee') { ctx.beginPath(); ctx.moveTo(-34, -40); ctx.lineTo(34, -40); ctx.lineTo(26, 44); ctx.lineTo(-26, 44); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-40, -40); ctx.lineTo(40, -40); ctx.stroke(); }
  if (kind === 'shoe') { ctx.beginPath(); ctx.moveTo(-60, 30); ctx.lineTo(-56, -20); ctx.lineTo(-10, -20); ctx.quadraticCurveTo(10, 10, 60, 14); ctx.lineTo(60, 30); ctx.closePath(); ctx.stroke(); }
  if (kind === 'phone') { ctx.beginPath(); ctx.roundRect(-30, -56, 60, 112, 12); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 40, 5, 0, TAU); ctx.fill(); }
  if (kind === 'bag') { ctx.beginPath(); ctx.roundRect(-44, -20, 88, 70, 10); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -20, 22, Math.PI, TAU); ctx.stroke(); }
  ctx.restore(); }
function jar(x, y, fill, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = 'rgba(92,242,184,.12)'; ctx.strokeStyle = SV; ctx.lineWidth = 6; ctx.shadowColor = SV; ctx.shadowBlur = 20; ctx.beginPath(); ctx.roundRect(-80, -120, 160, 200, 30); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
  for (let i = 0; i < Math.floor(fill * 14); i++) coin(-45 + (i % 4) * 30, 55 - Math.floor(i / 4) * 30, .55, 0); ctx.fillStyle = SV; ctx.fillRect(-60, -140, 120, 18); ctx.restore(); }
// S1 — payday
function s1(t) {
  nightSky(t, '#0B0F1E', '#161C30'); city(t, 1640, t * 15, .9); ground(t); spotlight(300, 0, 1500, 260, .16); spotlight(780, 0, 1500, 260, .16);
  coinRain(t, .6, 200, 400); coinRain(t, .6, 680, 880);
  const sp = figure(300, 1660, 165, POSE.stand(t), { col: SPC, glow: SP }), sv = figure(780, 1660, 165, POSE.stand(t + 1), { dir: -1, glow: SV });
  const val = fmt(lerp(0, 300000, eo(seg(t, .8, 2.2))));
  tag(sp.head[0], sp.head[1] - 120, 'SPENDER', SP, eo(seg(t, .3, .6)), val); tag(sv.head[0], sv.head[1] - 120, 'SAVER', SV, eo(seg(t, .5, .8)), val);
  chip(540, 300, 'PAYDAY', fade(t, .1, S.s2, .25), GOLD, 44);
  caption('SAME SALARY.', 560, fade(t, 2.3, S.s2, .25));
}
// S2 — first month: spender buys, saver puts 10% aside
function s2(t) {
  const a = S.s2; nightSky(t, '#0B0F1E', '#161C30'); city(t, 1640, 60 + t * 15, .9); ground(t); divider();
  // spender: items pop one by one, balance falls to 0
  const buys = [['coffee', 2000, .4], ['shoe', 60000, 1.4], ['bag', 38000, 2.4], ['phone', 200000, 3.4]];
  let bal = 300000; buys.forEach(([k, p, dt], i) => { const kk = eo(seg(t, a + dt, a + dt + .3)) * (1 - seg(t, a + dt + .75, a + dt + .95)); if (t > a + dt) bal -= p * eo(seg(t, a + dt, a + dt + .5)); item(270, 640, k, kk * 1.3); if (kk > .5) { ctx.save(); ctx.font = '900 44px Montserrat'; ctx.textAlign = 'center'; ctx.fillStyle = SP; ctx.shadowColor = SP; ctx.shadowBlur = 16; ctx.fillText('−' + fmt(p), 270, 760); ctx.restore(); } });
  const happy = Math.sin(t * 6) > 0; const sp = figure(270, 1660, 160, t < a + 4.6 ? POSE.cheer(t) : POSE.sad(t), { col: SPC, glow: SP });
  tag(270, sp.head[1] - 170, 'SPENDER', SP, 1, fmt(Math.max(0, bal)));
  // saver: coins into jar, then a fraction stays
  const put = seg(t, a + .8, a + 3.2); for (let i = 0; i < 6; i++) { const u = clamp((t - a - .8 - i * .35) / .5); if (u <= 0 || u >= 1) continue; coin(lerp(760, 920, u), lerp(1300, 1460, u) - Math.sin(u * Math.PI) * 120, .7, t * 9); }
  jar(920, 1560, put * .3);
  const sv = figure(720, 1660, 160, put > 0 && put < 1 ? POSE.give(Math.abs(Math.sin(t * 5))) : POSE.stand(t), { glow: SV });
  tag(720, sv.head[1] - 170, 'SAVER', SV, 1, fmt(300000 - 30000 * eo(put)));
  chip(880, 1340, '10% → INVEST', fade(t, a + .8, S.s3, .25), SV, 30);
  chip(540, 300, 'MONTH 1', fade(t, a, S.s3, .25), '#fff', 40);
}
// S3 — years fly: saver's chart rises, spender loops payday → 0
function s3(t) {
  const a = S.s3, u = seg(t, a + .3, S.s4 - .5), months = Math.round(u * 120);
  nightSky(t, '#0B0F1E', '#161C30'); city(t, 1640, 200 + t * 30, .8); ground(t); divider(.6);
  chip(540, 300, 'YEAR ' + Math.max(1, Math.ceil(months / 12)), fade(t, a, S.s4, .25), GOLD, 46);
  // chart on the saver side
  ctx.save(); ctx.translate(600, 990); ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(420, 0); ctx.moveTo(0, 0); ctx.lineTo(0, -520); ctx.stroke();
  ctx.strokeStyle = SV; ctx.lineWidth = 9; ctx.shadowColor = SV; ctx.shadowBlur = 24; ctx.beginPath(); for (let m = 0; m <= months; m++) { const x = m / 120 * 420, y = -FV(m) / FV(120) * 500; m ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 4; ctx.shadowBlur = 0; ctx.setLineDash([12, 10]); ctx.beginPath(); for (let m = 0; m <= months; m++) { const x = m / 120 * 420, y = -30000 * m / FV(120) * 500; m ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  const sv = figure(760, 1660, 150, POSE.walk(t * 7), { glow: SV }); tag(sv.head[0], sv.head[1] - 150, 'SAVER', SV, 1, fmt(FV(months)));
  // spender: each "month" coins come and go
  const ph = ((t - a) * 2.2) % 1; for (let i = 0; i < 5; i++) { const uu = clamp(ph * 2 - i * .1); if (uu > 0 && uu < 1) coin(260 + (i - 2) * 40, lerp(500, 1250, uu), .7, t * 9); }
  for (let i = 0; i < 4; i++) { const uu = clamp(ph * 2 - 1 - i * .1); if (uu > 0 && uu < 1) item(260 + (i - 1.5) * 90, lerp(1250, 620, uu), ['coffee', 'shoe', 'phone', 'bag'][i], .7); }
  const sp = figure(270, 1660, 150, Math.floor((t - a) * 2.2) % 2 ? POSE.cheer(t) : POSE.stand(t), { col: SPC, glow: SP }); tag(sp.head[0], sp.head[1] - 150, 'SPENDER', SP, 1, fmt(ph < .5 ? 300000 * (ph * 2) : 300000 * (2 - ph * 2)));
  caption('10 YEARS.', 520, fade(t, a + .2, a + 2.4, .25));
}
// S4 — result
function stack(x, y, h, t) { const n = Math.floor(h / 22); for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(x + Math.sin(i * 1.7) * 4, y - i * 22); ctx.shadowColor = GOLD; ctx.shadowBlur = 12; ctx.fillStyle = i % 2 ? '#F2C14E' : GOLD; ctx.beginPath(); ctx.ellipse(0, 0, 110, 22, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#B8860B'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); } }
function s4(t) {
  const a = S.s4; nightSky(t, '#0A0D18', '#141A2C'); ground(t); spotlight(760, 0, 1500, 300, .3, '200,255,230');
  const hgt = 620 * eo(seg(t, a + .3, a + 2.2)); stack(760, 1500, hgt, t);
  const sv = figure(760, 1500 - hgt, 120, t > a + 2.2 ? POSE.cheer(t) : POSE.stand(t), { glow: GOLD, blur: 70 }); tag(760, sv.head[1] - 120, 'SAVER', SV, 1, fmt(FV(120) * eo(seg(t, a + .3, a + 2.2))));
  const sp = figure(270, 1500, 120, POSE.sad(t), { col: SPC, glow: SP }); tag(270, sp.head[1] - 120, 'SPENDER', SP, 1, '0 ₸');
  chip(270, 1640, 'DEBT', fade(t, a + 1.6, S.s5, .25), SP, 30);
  chip(540, 300, 'YEAR 10', fade(t, a, S.s5, .25), GOLD, 46);
  chip(540, 1780, '30 000 ₸ / MONTH · 10% / YEAR', fade(t, a + 2.4, S.s5, .25), 'rgba(255,255,255,.8)', 28);
  for (let i = 0; i < 40; i++) { const u = (t - a - 2.2); if (u < 0 || u > 2.5) break; const ang = hash(i) * TAU, v = 300 + 500 * hash(i * 3); coin(760 + Math.cos(ang) * v * u * .5, 800 + Math.sin(ang) * v * u * .4 + 500 * u * u, .6, t * 6 + i); }
  vignette(.5);
}
// S5 — the choice
function s5(t) {
  const a = S.s5; nightSky(t, '#07080E', '#0E1220');
  caption('SAME SALARY.', 420, eo(seg(t, a + .2, a + .6)), '#fff', 68); caption('DIFFERENT FUTURE.', 520, eo(seg(t, a + 1.0, a + 1.4)), GOLD, 68);
  const k = eo(seg(t, a + 1.8, a + 2.3));
  const sp = figure(330, 1380, 140, POSE.sad(t), { col: SPC, glow: SP, alpha: k }), sv = figure(750, 1380, 140, POSE.stand(t), { glow: SV, alpha: k });
  tag(sp.head[0], sp.head[1] - 60, 'SPENDER', SP, k); tag(sv.head[0], sv.head[1] - 60, 'SAVER', SV, k);
  chip(330, 1520, '1', k, SP, 70); chip(750, 1520, '2', k, SV, 70);
  caption('WHICH ONE ARE YOU?', 760, eo(seg(t, a + 2.6, a + 3.0)), C.gold, 70);
  caption('COMMENT 1 OR 2 ↓', 1700, eo(seg(t, a + 3.4, a + 3.8)), '#fff', 52);
  const f = seg(t, DUR - .6, DUR); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); }
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else s5(t);
  for (const x of [S.s2, S.s3, S.s4, S.s5]) flashCut(t, x - .12);
  grain(t, .04);
  const f = 1 - seg(t, 0, .2); if (f > 0) { ctx.fillStyle = `rgba(0,0,0,${f})`; ctx.fillRect(0, 0, W, H); }
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
[S.s2, S.s3, S.s4, S.s5].forEach(x => ev(x - .12, 'whoosh'));
ev(.3, 'tag'); ev(.5, 'tag'); for (let i = 0; i < 14; i++) ev(.8 + i * .09, 'coin'); ev(2.3, 'hit');
[.4, 1.4, 2.4, 3.4].forEach(d => { ev(S.s2 + d, 'pop'); ev(S.s2 + d + .1, 'buzz'); });
for (let i = 0; i < 6; i++) ev(S.s2 + 1.1 + i * .35, 'coin');
for (let i = 0; i < 14; i++) ev(S.s3 + .3 + i * .45, 'tag');
ev(S.s3, 'build'); ev(S.s4 + .3, 'hit'); for (let i = 0; i < 12; i++) ev(S.s4 + .3 + i * .16, 'coin'); ev(S.s4 + 2.2, 'win');
ev(S.s5, 'end'); ev(S.s5 + .2, 'hit'); ev(S.s5 + 1.0, 'hit'); ev(S.s5 + 2.6, 'hit'); ev(S.s5 + 3.4, 'tag');
window.DUR = DUR; window.EV = EV; window.render = render;
boot(render);
