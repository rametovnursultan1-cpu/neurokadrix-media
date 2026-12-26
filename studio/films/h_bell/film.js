// Voiced Short (no interactivity, seamless loop): Joya no Kane — 108 strikes of the temple bell on New Year's night in Japan.
// Facts (Wikipedia «Joya no Kane», mlit.go.jp tagengo-db, tokyocheapo): bonshō struck with a hanging wooden log (shumoku); most temples 108 strikes;
// common explanation — 108 worldly desires (bonnō), other explanations exist («говорят»); from Zen temples of Song China, in Japan since the Kamakura period
// (1185–1333) → «в средние века»; some temples ring 107 in the old year and the last after midnight; JOAK (NHK) radio programme from 1927, first live 1929;
// since the late 2010s some temples ring in the daytime because of noise complaints (e.g. Ryukoku-ji, 2 pm since 2021).
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, bubble, snowfall, wrapLoop, baseEvents } from '../hist-common/kit.js';
import { glow, cam, shake, GOLD } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .22); const E = i => T[i] + DURS[i];
const BRONZE = '#6A5A3A', WOOD = '#7A4A2A', ROOF = '#2A2A34';
const HITS = [0, 1.2]; // strikes in the hook
function bell(x, y, s, t, hitT = -9) { const w = Math.max(0, 1 - (t - hitT) * 1.4), sw = t > hitT ? Math.sin((t - hitT) * 18) * 6 * w : 0; ctx.save(); ctx.translate(x + sw, y); ctx.scale(s, s);
  ctx.fillStyle = '#4A3A26'; ctx.fillRect(-20, -330, 40, 60); const g = ctx.createLinearGradient(-200, 0, 200, 0); g.addColorStop(0, '#4A3E26'); g.addColorStop(.4, '#8A7A52'); g.addColorStop(1, '#3A2E1A'); ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-150, -280); ctx.quadraticCurveTo(-160, -320, 0, -320); ctx.quadraticCurveTo(160, -320, 150, -280); ctx.lineTo(190, 200); ctx.lineTo(-190, 200); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(20,14,8,.7)'; ctx.lineWidth = 6; for (const yy of [-180, -40, 120]) { ctx.beginPath(); ctx.moveTo(-170 - (yy + 280) * .07, yy); ctx.lineTo(170 + (yy + 280) * .07, yy); ctx.stroke(); } for (const xx of [-60, 60]) { ctx.beginPath(); ctx.moveTo(xx, -300); ctx.lineTo(xx * 1.2, 200); ctx.stroke(); }
  ctx.fillStyle = 'rgba(20,14,8,.5)'; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(-120 + j * 30, -240 + i * 34, 9, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(60 + j * 30, -240 + i * 34, 9, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#C8A860'; ctx.beginPath(); ctx.arc(-120, 70, 34, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
function rings(x, y, t, hitT, col = '255,220,150') { const u = t - hitT; if (u < 0 || u > 1.6) return; for (let i = 0; i < 3; i++) { const v = u - i * .18; if (v < 0) continue; ctx.strokeStyle = `rgba(${col},${Math.max(0, .8 - v * .55)})`; ctx.lineWidth = 12 - i * 3; ctx.beginPath(); ctx.arc(x, y, 160 + v * 520, 0, TAU); ctx.stroke(); } }
// log (shumoku) on ropes; swing 0..1 (1 = touching the bell)
function log(x, y, sw, len = 520) { const lx = x - len - 40 + sw * 40; ctx.strokeStyle = '#C8B48A'; ctx.lineWidth = 6; for (const k of [.25, .75]) { ctx.beginPath(); ctx.moveTo(x - len * (1 - k) - 40, y - 380); ctx.lineTo(lx + len * k, y); ctx.stroke(); } rr(lx, y - 36, len, 72, 36, WOOD, INK, 6); ctx.fillStyle = '#9A6A3A'; ctx.beginPath(); ctx.ellipse(lx + len, y, 18, 34, 0, 0, TAU); ctx.fill(); return [lx, y]; }
function monk(x, y, s, t, pull) { return man(x, y, s, t, { col: '#3A3A44', sleeve: '#2A2A34', sash: '#C8A040', expr: 'flat', look: 1, arms: [-1.3 - pull * .5, -1.1 - pull * .5] }); }
function belfry(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#5A2A1E'; for (const k of [-1, 1]) ctx.fillRect(k * 330 - 22, -560, 44, 960); ctx.fillStyle = ROOF; ctx.beginPath(); ctx.moveTo(-520, -540); ctx.quadraticCurveTo(0, -640, 520, -540); ctx.lineTo(420, -700); ctx.quadraticCurveTo(0, -820, -420, -700); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#6A2A1E'; ctx.fillRect(-380, -560, 760, 40); ctx.restore(); }
function night(t) { sky(t, '#05081A', '#0E1638', '#1A2448'); for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,255,255,${.3 + .5 * hash(i * 3) * (.6 + .4 * Math.sin(t * 2 + i))})`; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 7) * 900, 1.5 + 2 * hash(i * 9), 0, TAU); ctx.fill(); } ctx.fillStyle = '#F4F2E8'; ctx.beginPath(); ctx.arc(930, 560, 60, 0, TAU); ctx.fill(); floor(1650, '#1A1A24', '#0A0A12'); }
function strikeSw(t, hits) { let sw = 0, last = -9; for (const h of hits) { if (t >= h - .5 && t < h) sw = Math.max(sw, eio(seg(t, h - .5, h))); if (t >= h && t < h + .6) sw = Math.max(sw, 1 - eo(seg(t, h, h + .6))); if (t >= h) last = h; } return { sw, last }; }
function hookScene(t, u, hits) { const { sw, last } = strikeSw(t, hits); const [sx, sy] = shake(t, last, 20); ctx.save(); cam(1.04 + .06 * eo(u), 540, 1100, sx, sy); night(t); snowfall(t, 50, .5); belfry(540, 1300, 1.0); glow(640, 1000, 500, 'rgba(255,200,120,A)', .2 + .4 * Math.max(0, 1 - (t - last))); bell(640, 1130, .95, t, last);
  rings(640, 1130, t, last); log(450, 1160, sw, 420); monk(170, 1720, 210, t, sw); ctx.restore(); }
function counter(n, y = 1560) { rr(340, y - 80, 400, 160, 30, INK, GOLD, 6); txt(n + ' / 108', 540, y, 80, CREAM); }
function scene(t) {
  if (t < T[1] - .1) { hookScene(t, seg(t, 0, E(0)), HITS); title(t, -.3, '108', 'УДАРОВ', 260, { pa: 200, pb: 130 }); counter(t < 1.2 ? 1 : 2, 1580); chip(540, 1860, 'ЯПОНИЯ · НОВОГОДНЯЯ НОЧЬ', pop(t, -.3), AMBER, 50); return; }
  if (t < T[2] - .1) { const u = seg(t, T[1], E(1)), hit = T[1] + 2.4; const { sw } = strikeSw(t, [hit]); const [sx, sy] = shake(t, hit, 16); ctx.save(); cam(1.0, 540, 1000, sx, sy); night(t); // city rooftops under the ring
    belfry(540, 900, .55); bell(600, 770, .5, t, hit); log(510, 790, sw, 210); rings(600, 770, t, hit);
    for (let i = 0; i < 7; i++) { const x = 60 + i * 160, h = 220 + hash(i) * 200; ctx.fillStyle = '#141824'; ctx.fillRect(x - 70, 1700 - h, 140, h); ctx.fillStyle = ROOF; ctx.beginPath(); ctx.moveTo(x - 100, 1700 - h); ctx.quadraticCurveTo(x, 1660 - h - 60, x + 100, 1700 - h); ctx.fill(); ctx.fillStyle = '#FFD87A'; ctx.fillRect(x - 20, 1740 - h + 60, 40, 50); }
    if (t > hit) { const v = seg(t, hit, hit + 1.6); ctx.strokeStyle = `rgba(255,220,150,${.6 * (1 - v)})`; ctx.lineWidth = 10; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(540, 1500, 300 + v * 600 + i * 90, 120 + v * 200 + i * 30, 0, Math.PI, 0); ctx.stroke(); } }
    ctx.restore(); title(t, T[1] + .1, 'УДАР', 'НАД ГОРОДОМ', 300, { pa: 150, pb: 130 }); chip(540, 1820, 'БРЕВНО НА ВЕРЁВКАХ', pop(t, T[1] + .4), CREAM, 50); return; }
  if (t < T[3] - .1) { const u = seg(t, T[2], E(2)); const hits = [T[2] + .6, T[2] + 2.0, T[2] + 3.4]; const { last } = strikeSw(t, hits); night(t); // dark wisps (desires) burst away
    bell(540, 1050, .85, t, last); rings(540, 1050, t, last, '200,220,255');
    for (let i = 0; i < 24; i++) { const born = hits[i % 3]; const v = t > born ? seg(t, born, born + 1.4) : 0; if (v >= 1) continue; const a = hash(i) * TAU, r = 380 + 120 * hash(i * 5) + v * 600; ctx.save(); ctx.globalAlpha = 1 - v; ctx.fillStyle = '#7A5A9A'; ctx.shadowColor = '#FF5A9A'; ctx.shadowBlur = 20; ctx.beginPath(); const x = 540 + Math.cos(a) * r, y = 1050 + Math.sin(a) * r * .9; ctx.ellipse(x, y, 40 + 20 * Math.sin(t * 4 + i), 30, a, 0, TAU); ctx.fill(); ctx.fillStyle = '#FF5A7A'; ctx.beginPath(); ctx.arc(x - 10, y - 4, 5, 0, TAU); ctx.arc(x + 10, y - 4, 5, 0, TAU); ctx.fill(); ctx.restore(); }
    counter(Math.min(108, 3 + hits.filter(h => t >= h).length * 35), 1640); chip(540, 1840, 'ТАК ГОВОРЯТ · ОБЪЯСНЕНИЙ НЕСКОЛЬКО', pop(t, T[2] + .3), CREAM, 40); title(t, T[2] + .1, '108 ЗЕМНЫХ', 'СТРАСТЕЙ', 300, { pa: 130, pb: 150 }); return; }
  if (t < T[4] - .1) { const u = seg(t, T[3], E(3)); sky(t, '#E8D6B0', '#D8C090', '#B89A6A'); // map: China → Japan
    ctx.fillStyle = '#A8B88A'; ctx.strokeStyle = '#5A6A3A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, 700); ctx.lineTo(520, 640); ctx.quadraticCurveTo(640, 900, 560, 1200); ctx.lineTo(420, 1500); ctx.lineTo(-50, 1600); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(880, 760); ctx.quadraticCurveTo(960, 900, 900, 1100); ctx.quadraticCurveTo(820, 1260, 740, 1300); ctx.lineTo(720, 1260); ctx.quadraticCurveTo(820, 1100, 840, 900); ctx.closePath(); ctx.fill(); ctx.stroke();
    txt('КИТАЙ', 240, 1100, 70, '#3A4A2A'); txt('ЯПОНИЯ', 870, 1420, 54, '#3A4A2A'); const k = eio(seg(t, T[3] + .4, T[3] + 2.0)); ctx.strokeStyle = RED; ctx.lineWidth = 14; ctx.setLineDash([30, 20]); ctx.beginPath(); for (let i = 0; i <= 40 * k; i++) { const v = i / 40, x = lerp(380, 800, v), y = lerp(1000, 1050, v) - Math.sin(v * Math.PI) * 220; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
    if (k > .02) { const v = k, x = lerp(380, 800, v), y = lerp(1000, 1050, v) - Math.sin(v * Math.PI) * 220; bell(x, y, .18, t); }
    chip(540, 1700, 'ДЗЕН-ХРАМЫ', pop(t, T[3] + .2), CREAM, 56); title(t, T[3] + .1, 'ИЗ КИТАЯ', 'В СРЕДНИЕ ВЕКА', 300, { pa: 140, pb: 110 }); return; }
  if (t < T[5] - .1) { const u = seg(t, T[4], E(4)); const mid = T[4] + 3.6; const [sx, sy] = shake(t, mid, 22); ctx.save(); cam(1, 540, 1000, sx, sy); night(t); // clock 23:59 → 0:00, 107 then the last
    const cx = 540, cy = 980, m = lerp(-8, 0, eio(seg(t, T[4] + .2, mid))); ctx.fillStyle = '#FFF8EA'; ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(cx, cy, 320, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.beginPath(); ctx.arc(cx + Math.sin(a) * 270, cy - Math.cos(a) * 270, i % 3 ? 8 : 16, 0, TAU); ctx.fill(); }
    const am = m / 60 * TAU, ah = m / 720 * TAU; ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(ah) * 160, cy - Math.cos(ah) * 160); ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = RED; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(am) * 250, cy - Math.cos(am) * 250); ctx.stroke(); ctx.restore();
    if (t > mid) { glow(540, 980, 700, 'rgba(255,210,120,A)', .5 * (1 - seg(t, mid, mid + 1.5))); rings(540, 980, t, mid); }
    counter(t < mid ? Math.round(lerp(98, 107, seg(t, T[4] + .2, mid - .3))) : 108, 1500); stamp(540, 1720, t < mid ? 'СТАРЫЙ ГОД' : 'НОВЫЙ ГОД!', 1, t < mid ? '#8AA0C8' : GOLD, 70, -.05, INK); title(t, T[4] + .1, '107 + 1', '', 300, { pa: 190 }); return; }
  if (t < T[6] - .1) { const u = seg(t, T[5], E(5)); sky(t, '#3A2A1A', '#5A3E24', '#20140C'); glow(540, 1000, 600, 'rgba(255,190,110,A)', .25); // 1920s radio, family listens
    rr(330, 760, 420, 480, 60, '#7A4A24', INK, 10); ctx.fillStyle = '#C8A070'; ctx.beginPath(); ctx.arc(540, 940, 140, Math.PI, 0); ctx.lineTo(680, 1060); ctx.lineTo(400, 1060); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#5A3A1A'; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(420 + i * 48, 860); ctx.lineTo(420 + i * 48, 1050); ctx.stroke(); }
    for (const kx of [460, 620]) { ctx.fillStyle = '#3A2A1A'; ctx.beginPath(); ctx.arc(kx, 1150, 30, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 4; i++) { const v = (t * .8 + i / 4) % 1; ctx.strokeStyle = `rgba(255,220,150,${1 - v})`; ctx.lineWidth = 8; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(540, 960, 260 + v * 260, s > 0 ? -.5 : Math.PI - .5, s > 0 ? .5 : Math.PI + .5); ctx.stroke(); } }
    man(170, 1780, 170, t, { col: '#3A5A7A', expr: 'o', look: 1, arms: [-.3, .2] }); man(910, 1780, 160, t, { col: '#8A3A4A', dir: -1, expr: 'smile', look: 1, arms: [-.3, .2] }); man(760, 1800, 100, t, { col: '#D8A030', dir: -1, expr: 'o', look: 1 });
    chip(540, 620, 'ВСЯ СТРАНА СЛУШАЕТ', pop(t, T[5] + 1.6), GOLD, 54); title(t, T[5] + .1, 'ПО РАДИО', '1920-Е', 300, { pa: 150, pb: 150 }); return; }
  // ending: daytime ringing (neighbours cover ears), then dusk → back to the night hook (loop)
  const u = seg(t, T[6], E(6)), hit = T[6] + .8; const dk = seg(t, T[6] + 2.2, DUR - .4); sky(t, '#8AC0E8', '#BFDDF2', '#E8F2F6'); sun(820, 380, 90); floor(1650, '#B8A888', '#8A7A5A'); belfry(540, 1300, 1.0); const { sw } = strikeSw(t, [hit]); bell(640, 1130, .95, t, hit); rings(640, 1130, t, hit); log(450, 1160, sw, 420); monk(170, 1720, 210, t, sw);
  man(900, 1800, 160, t, { col: '#5A8A4A', dir: -1, expr: 'angry', look: -1, arms: [-2.7, 2.7] }); chip(540, 1860, 'ЗВОНЯТ ДНЁМ — ИЗ-ЗА ШУМА', pop(t, T[6] + .4), RED, 48);
  if (dk > 0) { ctx.fillStyle = `rgba(5,8,26,${dk * .85})`; ctx.fillRect(0, 0, W, H); } title(t, T[6] + .1, 'А СЕЙЧАС —', 'ДНЁМ', 300, { pa: 120, pb: 170 });
}
const { EV, ev } = baseEvents(LINES, T);
ev(0, 'strike'); ev(.02, 'ding'); ev(1.2, 'strike'); ev(1.22, 'ding'); ev(T[1] + 2.4, 'strike'); ev(T[1] + 2.42, 'ding'); for (const h of [.6, 2.0, 3.4]) { ev(T[2] + h, 'strike'); ev(T[2] + h + .02, 'ding'); }
ev(T[3] + .4, 'whoosh'); for (let i = 0; i < 9; i++) ev(T[4] + .3 + i * .36, 'tick'); ev(T[4] + 3.6, 'strike'); ev(T[4] + 3.62, 'ding'); ev(T[5] + 1.6, 'pop'); ev(T[6] + .8, 'strike'); ev(T[6] + .82, 'ding');
EV.sort((a, b) => a.t - b.t);
const render = wrapLoop(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
