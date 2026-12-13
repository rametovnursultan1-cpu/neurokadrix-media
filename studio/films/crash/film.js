// Wordless reel: $1,000 · +50% then −50% = ? · 1 ALL-IN on a hyped coin (1,500 → 750) vs 2 STEADY 8%/year (1,080 → 1,166) · to recover from 750 needs +33%
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, rain, vignette, grain, spotlight, boot, desk, qcard, candles, chartLine, phoneGlow, firework } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 4.6, s3: 10.2, s4: 15.6, s5: 21.0, s6: 26.2 }, DUR = 31.4;
const AL = C.red, ALC = '#FFD0D4', ST = C.mint, STC = '#D6FFEF', GOLD = C.gold;
const P0 = 1000, UP = P0 * 1.5, DOWN = UP * .5, Y1 = P0 * 1.08, Y2 = Y1 * 1.08, NEED = (P0 / DOWN - 1) * 100;
console.log('UP', UP, 'DOWN', DOWN, 'Y1', Y1, 'Y2', Y2.toFixed(2), 'NEED', NEED.toFixed(1));
const fmt = v => '$' + Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
// candle closes: year 1 climbs 1000 → 1500, year 2 falls 1500 → 750 (wiggly but exact at ends)
const N1 = 14, UPV = Array.from({ length: N1 }, (_, i) => i === N1 - 1 ? UP : P0 + (UP - P0) * (i / (N1 - 1)) + (hash(i * 7) - .5) * 120);
const DNV = Array.from({ length: N1 }, (_, i) => i === N1 - 1 ? DOWN : UP + (DOWN - UP) * (i / (N1 - 1)) + (hash(i * 11) - .4) * 130);
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function ground(y = 1660, c1 = '#20232F') { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider() { ctx.save(); ctx.globalAlpha = .3; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function big(x, y, v, col, px = 64, w = 470) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; let s = px; while (ctx.measureText(v).width > w && s > 22) { s -= 2; ctx.font = `900 ${s}px Montserrat`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillText(v, x, y); ctx.restore(); }
function hud(x, y, w, h) { ctx.fillStyle = 'rgba(8,9,14,.78)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 16); ctx.fill(); }
function screen(x, y, w, h, col) { ctx.fillStyle = '#05060A'; ctx.fillRect(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24); ctx.fillStyle = '#0B1020'; ctx.fillRect(x - w / 2, y - h / 2, w, h); const g = ctx.createRadialGradient(x, y, 20, x, y, w); g.addColorStop(0, col.replace(')', ',.18)').replace('rgb', 'rgba')); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - w, y - w, 2 * w, 2 * w);
  ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 2; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2 + i * h / 5); ctx.lineTo(x + w / 2, y - h / 2 + i * h / 5); ctx.stroke(); } }
function chair(x, y) { ctx.fillStyle = '#2B3142'; ctx.fillRect(x - 60, y - 110, 120, 16); ctx.fillRect(x - 8, y - 94, 16, 94); ctx.fillRect(x - 50, y - 6, 100, 8); }
const A = { col: ALC, glow: AL }, B = { col: STC, glow: ST };
function room(t) { nightSky(t, '#0A0C18', '#121628'); city(t, 1250, 0, .5); ctx.fillStyle = '#141826'; ctx.fillRect(-60, 1250, W + 120, 500); ground(); }
// S1 — HOOK: both have $1,000. Question from frame 0.
function s1(t) {
  room(t); qcard('$1,000 → +50% → −50% = ?', 300, 1, GOLD, 52);
  chip(540, 440, 'IS HE BACK TO $1,000?', eo(seg(t, .3, .6)), '#fff', 34);
  screen(540, 820, 820, 380, 'rgb(255,210,92)'); big(540, 760, fmt(P0), GOLD, 120, 700); chip(540, 900, 'SAME MONEY · TWO PLANS', eo(seg(t, .8, 1.1)), '#fff', 28);
  figure(280, 1680, 130, POSE.stand(t), A); figure(800, 1680, 130, POSE.stand(t + 1), { ...B, dir: -1 });
  tag(280, 1150, '1 · ALL-IN COIN', AL, eo(seg(t, .2, .5))); tag(800, 1150, '2 · STEADY 8%', ST, eo(seg(t, .4, .7)));
  caption('ANSWER BEFORE THE END.', 1800, fade(t, 1.6, S.s2, .25), '#fff', 54);
}
// S2 — YEAR 1: coin rockets +50%, steady +8%
function s2(t) {
  const a = S.s2, u = eio(seg(t, a + .3, S.s3 - 1.2)); room(t); divider(); chip(540, 300, 'YEAR 1', 1, GOLD, 48);
  hud(275, 760, 500, 620); candles(55, 1000, 440, 420, UPV, u, 700, 1700); const cur = u < 1 ? UPV[Math.max(0, Math.round(u * N1) - 1)] : UP; big(275, 520, fmt(cur), AL === C.red && u >= 1 ? ST : '#fff', 64, 440);
  chip(275, 1045, '+50%', eo(seg(t, S.s3 - 1.1, S.s3 - .8)), ST, 44);
  hud(805, 760, 500, 620); chartLine(585, 1000, 440, 420, i => (P0 * Math.pow(1.08, i / 12) - 700) / 1000, 12, ST, u, 8); big(805, 520, fmt(P0 + (Y1 - P0) * u), STC, 64, 440); chip(805, 1045, '+8%', eo(seg(t, S.s3 - 1.1, S.s3 - .8)), ST, 44);
  const win = t > S.s3 - 1.1; const p = figure(275, 1680, 115, win ? POSE.cheer(t) : POSE.stand(t), A); if (!win) phoneGlow(p.handF[0], p.handF[1] - 6, .6);
  figure(805, 1680, 115, POSE.stand(t), { ...B, dir: -1 });
  tag(275, 1250 - (win ? 80 : 0), '1 · ALL-IN', AL, 1); tag(805, 1250, '2 · STEADY', ST, 1);
  if (win) { firework(140, 250, S.s3 - 1.0, t, C.gold); firework(410, 220, S.s3 - .6, t, C.mint); }
  caption(win ? '"I\'M A GENIUS."' : 'TO THE MOON?', 1800, fade(t, a + .5, S.s3, .25), win ? AL : '#fff', 56);
}
// S3 — YEAR 2: crash −50% in the rain, steady +8% again
function s3(t) {
  const a = S.s3, u = eio(seg(t, a + .3, S.s4 - 1.2)); room(t); rain(t, 120, .3); divider(); chip(540, 300, 'YEAR 2', 1, GOLD, 48);
  hud(275, 760, 500, 620); candles(55, 1000, 440, 420, DNV, u, 700, 1700); const cur = u < 1 ? DNV[Math.max(0, Math.round(u * N1) - 1)] : DOWN; big(275, 520, fmt(cur), u >= 1 ? AL : '#fff', 64, 440);
  chip(275, 1045, '−50%', eo(seg(t, S.s4 - 1.1, S.s4 - .8)), AL, 44);
  hud(805, 760, 500, 620); chartLine(585, 1000, 440, 420, i => (P0 * Math.pow(1.08, i / 12) - 700) / 1000, 24, ST, .5 + .5 * u, 8); big(805, 520, fmt(Y1 + (Y2 - Y1) * u), STC, 64, 440); chip(805, 1045, '+8%', eo(seg(t, S.s4 - 1.1, S.s4 - .8)), ST, 44);
  const lose = t > a + 2.2; figure(275, 1680, 115, lose ? POSE.sad(t) : POSE.stand(t), A); figure(805, 1680, 115, POSE.stand(t), { ...B, dir: -1 });
  tag(275, 1250, '1 · ALL-IN', AL, 1); tag(805, 1250, '2 · STEADY', ST, 1);
  caption(lose ? '"IT WILL COME BACK…"' : 'THEN THE HYPE ENDED.', 1800, fade(t, a + .5, S.s4, .25), lose ? AL : '#fff', 52);
}
// S4 — the math reveal
function s4(t) {
  const a = S.s4; nightSky(t, '#07080E', '#10131F'); spotlight(540, 0, 1500, 420, .08, '255,210,140'); ground();
  qcard('NOT $1,000.', 300, eo(seg(t, a + .2, a + .5)), AL, 60);
  hud(540, 760, 960, 600); const r1 = eo(seg(t, a + .5, a + .9)), r2 = eo(seg(t, a + 1.1, a + 1.5)), r3 = eo(seg(t, a + 1.8, a + 2.3));
  ctx.save(); ctx.globalAlpha = r1; big(540, 560, '$1,000 + 50% = $1,500', '#fff', 56, 900); ctx.restore();
  ctx.save(); ctx.globalAlpha = r2; big(540, 700, '$1,500 − 50% = $750', '#fff', 56, 900); ctx.restore();
  ctx.save(); ctx.globalAlpha = r3; big(540, 880, fmt(DOWN), AL, 150, 600); ctx.restore(); chip(540, 1000, '−$250 FROM START', r3, AL, 32);
  const p = figure(300, 1680, 125, POSE.sad(t), A); figure(780, 1680, 125, t > a + 2.6 ? POSE.cheer(t) : POSE.stand(t), { ...B, dir: -1 });
  tag(300, 1180, '1 · ' + fmt(DOWN), AL, 1); tag(780, 1180 - (t > a + 2.6 ? 90 : 0), '2 · ' + fmt(Y2), ST, eo(seg(t, a + 2.6, a + 2.9)));
  caption('THE −50% IS TAKEN FROM $1,500.', 1800, fade(t, a + 2.4, S.s5, .25), '#fff', 46);
}
// S5 — the climb back: from $750 he needs +33%
function s5(t) {
  const a = S.s5, u = eio(seg(t, a + .8, S.s6 - 1.4)); nightSky(t, '#0B0A16', '#1A1430');
  // steps: a staircase from 750 up to 1000
  ctx.fillStyle = '#1E2232'; for (let i = 0; i < 6; i++) { ctx.fillRect(160 + i * 135, 1660 - (i + 1) * 70, 135, (i + 1) * 70); ctx.fillStyle = "rgba(255,255,255,.08)"; ctx.fillRect(160 + i * 135, 1660 - (i + 1) * 70, 135, 5); ctx.fillStyle = '#1E2232'; }
  ground(); ctx.fillStyle = GOLD; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(960, 1180); ctx.lineTo(960, 1080); ctx.lineTo(1040, 1110); ctx.lineTo(960, 1140); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(960, 1240); ctx.lineTo(960, 1080); ctx.stroke(); chip(1000, 1030, fmt(P0), 1, GOLD, 32);
  const st = Math.min(5, Math.floor(u * 6)), fx = 225 + u * 620, fy = 1660 - (st + 1) * 70;
  figure(fx, fy, 105, u > 0 && u < 1 ? POSE.walk(t * 6) : POSE.stand(t), A); tag(fx, fy - 420, '1 · ' + fmt(DOWN + (P0 - DOWN) * u), AL, 1);
  qcard('TO GET BACK HE NEEDS', 320, eo(seg(t, a + .2, a + .5)), '#fff', 46); big(540, 470, '+' + Math.round(NEED * eo(seg(t, a + .4, a + 1.2))) + '%', GOLD, 130, 600);
  chip(540, 620, '$750 × 1.33 ≈ $1,000', eo(seg(t, a + 1.2, a + 1.5)), GOLD, 32);
  caption('LOSSES HIT HARDER THAN GAINS.', 1790, fade(t, a + 1.6, S.s6, .25), '#fff', 48);
  caption('SIMPLIFIED MATH · NOT ADVICE', 1870, fade(t, a + 1.6, S.s6, .25), 'rgba(255,255,255,.7)', 28);
}
// S6 — choice + number question
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '255,140,150'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), GOLD, 70);
  caption('HOW MUCH WAS LEFT?', 540, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 46); caption('DID YOU SAY $1,000?', 610, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.sad(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.cheer(t), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'ALL-IN', AL, k); tag(830, 850, 'STEADY', ST, k);
  chip(250, 770, '"TO THE MOON"', eo(seg(t, a + .6, a + 1.0)), AL, 30); chip(830, 750, 'SLOW & SURE', eo(seg(t, a + .8, a + 1.2)), ST, 30);
  chip(250, 1580, '1', k, AL, 70); chip(830, 1580, '2', k, ST, 70);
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
ev(0, 'hit'); ev(.2, 'tag'); ev(.4, 'tag'); ev(.8, 'pop'); ev(1.6, 'hit');
ev(S.s2, 'build'); for (let i = 0; i < 12; i++) ev(S.s2 + .4 + i * .36, 'coin'); ev(S.s3 - 1.1, 'win'); ev(S.s3 - 1.0, 'pop'); ev(S.s3 - .6, 'pop');
ev(S.s3, 'rain', { until: S.s4 }); for (let i = 0; i < 8; i++) ev(S.s3 + .4 + i * .45, 'buzz'); ev(S.s4 - 1.1, 'hit');
ev(S.s4 + .2, 'hit'); ev(S.s4 + .5, 'pop'); ev(S.s4 + 1.1, 'pop'); ev(S.s4 + 1.8, 'hit'); ev(S.s4 + 2.6, 'tag');
ev(S.s5 + .2, 'rise'); for (let i = 0; i < 6; i++) ev(S.s5 + .9 + i * .55, 'step'); ev(S.s5 + 1.2, 'pop');
[S.s2, S.s3, S.s4, S.s5, S.s6].forEach(x => ev(x - .12, 'whoosh'));
ev(S.s6, 'end'); ev(S.s6 + .3, 'tag'); ev(S.s6 + 1.0, 'hit'); ev(S.s6 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
