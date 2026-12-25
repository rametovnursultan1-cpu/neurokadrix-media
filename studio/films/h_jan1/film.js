// Voiced Short (no interactivity, seamless loop): 1 January was a working day in the USSR.
// Facts: from 1929 the holiday days off at New Year were abolished (gw2ru / calend.ru); the New Year tree returned in 1935 (Postyshev letter 28.12.1935,
// see h_elka), but 1 January stayed a working day; decree of the Presidium of the Supreme Soviet of 23.12.1947 made 1 January a day off (calend.ru);
// 2 January became a day off only in 1992 (calend.ru). "Почти двадцать лет" = 1929/30 → 1947.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, dust, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, bubble, snowfall, firework, wrapLoop, baseEvents } from '../hist-common/kit.js';
import { glow, bokeh, cam, shake, fir, roomBase, windowNight, kid, GOLD } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .28); const E = i => T[i] + DURS[i];
const COAT = '#3A4A3A', SRED = '#C8201E';
function ushanka(hx, hy, s) { ctx.fillStyle = '#5A3A2A'; ctx.strokeStyle = INK; ctx.lineWidth = s * .03; ctx.beginPath(); ctx.ellipse(hx, hy - s * .3, s * .52, s * .32, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); rr(hx - s * .56, hy - s * .36, s * 1.12, s * .2, s * .08, '#7A5A44', INK, s * .03); for (const k of [-1, 1]) rr(hx + k * s * .48 - s * .1, hy - s * .25, s * .2, s * .42, s * .08, '#7A5A44', INK, s * .03); ctx.fillStyle = SRED; ctx.beginPath(); ctx.arc(hx, hy - s * .27, s * .06, 0, TAU); ctx.fill(); }
function worker(x, y, s, t, o = {}) { const m = man(x, y, s, t, { col: COAT, sleeve: '#2A3A2A', belt: INK, expr: o.expr ?? 'flat', look: o.look ?? 1, dir: o.dir, arms: o.arms, walk: o.walk }); ushanka(m.head[0], m.head[1], s); return m; }
function street(t) { sky(t, '#0A1022', '#1A2648', '#3A4A72'); ctx.fillStyle = '#141A30'; ctx.fillRect(560, 820, 480, 760); for (const cx of [640, 760, 900]) { ctx.fillRect(cx - 26, 520, 52, 320); for (let i = 0; i < 6; i++) { const u = (t * .25 + i / 6) % 1; ctx.fillStyle = `rgba(200,210,230,${.35 * (1 - u)})`; ctx.beginPath(); ctx.arc(cx + u * 140 + Math.sin(u * 5) * 20, 500 - u * 380, 30 + u * 70, 0, TAU); ctx.fill(); } ctx.fillStyle = '#141A30'; }
  ctx.fillStyle = '#FFD87A'; for (let i = 0; i < 12; i++) if (hash(i * 5) > .35) ctx.fillRect(600 + (i % 4) * 110, 900 + Math.floor(i / 4) * 160, 50, 70); rr(640, 1380, 320, 200, 8, '#2A2A3A', '#8A8A9A', 6); txt('ЗАВОД', 800, 1430, 44, '#FFD87A');
  ctx.fillStyle = '#E8ECF4'; ctx.fillRect(0, 1560, W, 400); for (let i = 0; i < 18; i++) { ctx.strokeStyle = ['#FF5A5A', '#FFD45A', '#5AC8FF', '#7CFF8A'][i % 4]; ctx.lineWidth = 6; ctx.beginPath(); const x0 = hash(i) * W, y0 = 1600 + hash(i * 3) * 300; ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + 30, y0 - 20, x0 + 40, y0 + 25, x0 + 70, y0); ctx.stroke(); } }
function tearCal(x, y, s, day, mon, red = true, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-150, -170, 320, 380); rr(-160, -190, 320, 380, 16, '#FFF8EA', INK, 8); rr(-160, -190, 320, 70, 16, red ? SRED : '#3A5A8A', INK, 8); txt(mon, 0, -152, 40, '#FFF8EA'); txt(String(day), 0, 30, 190, red ? SRED : INK); ctx.restore(); }
function alarm(x, y, s, t, ring = 1) { const sh = ring ? Math.sin(t * 70) * 10 * ring : 0; ctx.save(); ctx.translate(x + sh, y); ctx.rotate(ring ? Math.sin(t * 50) * .06 : 0); ctx.scale(s, s); for (const k of [-1, 1]) { ctx.fillStyle = '#C8C8D0'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(k * 110, -150, 55, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = SRED; ctx.beginPath(); ctx.arc(0, 0, 170, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFF8EA'; ctx.beginPath(); ctx.arc(0, 0, 135, 0, TAU); ctx.fill(); ctx.fillStyle = INK; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.beginPath(); ctx.arc(Math.sin(a) * 110, -Math.cos(a) * 110, 7, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(7 / 12 * TAU) * 60, -Math.cos(7 / 12 * TAU) * 60); ctx.stroke(); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -100); ctx.stroke(); ctx.restore();
  if (ring) for (let i = 0; i < 3; i++) { const u = (t * 3 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - u; ctx.strokeStyle = GOLD; ctx.lineWidth = 8; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(x, y, (200 + u * 140) * s, sd > 0 ? -.6 : Math.PI - .6, sd > 0 ? .2 : Math.PI + .2); ctx.stroke(); } ctx.restore(); } }
function decree(x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); rr(-330, -420, 660, 840, 10, '#F6EEDA', '#8A7A5A', 6); txt('УКАЗ', 0, -330, 80, INK); txt('ПРЕЗИДИУМА', 0, -250, 40, '#5A4A3A'); txt('ВЕРХОВНОГО СОВЕТА СССР', 0, -200, 34, '#5A4A3A'); ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 6; i++) ctx.fillRect(-260, -120 + i * 50, i % 2 ? 380 : 520, 14); txt('23 ДЕКАБРЯ 1947', 0, 260, 50, SRED); ctx.restore(); }
// hook frame (loop target): New Year's morning — snow, streamers on the ground, a worker walking to the factory
function morning(t, u) { const [sx, sy] = shake(t, 1.0, 18); ctx.save(); cam(1.0 + .08 * eo(u), 540, 1300, sx, sy); street(t); snowfall(t, 70, .7);
  worker(lerp(250, 360, u), 1760, 260, t, { expr: 'worried', look: 1, walk: t * 7, arms: [Math.sin(t * 7) * .5, -Math.sin(t * 7) * .5] }); if (t > 1.0) { const k = seg(t, 1.0, 2.2); ctx.fillStyle = `rgba(240,240,250,${.8 * (1 - k)})`; ctx.beginPath(); ctx.arc(980, 1340 - k * 200, 40 + k * 120, 0, TAU); ctx.fill(); } ctx.restore();
  tearCal(860, 700, .8, 1, 'ЯНВАРЬ', true, 1); }
function scene(t) {
  if (t < T[1] - .1) { morning(t, seg(t, 0, E(0))); title(t, -.3, '1 ЯНВАРЯ —', 'НА РАБОТУ', 260, { pa: 130, pb: 140 }); chip(540, 1850, 'ГУДОК ЗАВОДА · СССР', pop(t, 1.0), AMBER, 50); return; }
  if (t < T[2] - .1) { const u = seg(t, T[1], E(1)); sky(t, '#2A1410', '#4A2418', '#1A0A08'); dust(t, 30, '255,220,170'); ctx.save(); cam(1.0 + .08 * eio(u), 540, 1100); tearCal(540, 1100, 1.6, 1, 'ЯНВАРЬ', true, pop(t, T[1]));
    const st = seg(t, T[1] + 1.4, T[1] + 1.8); if (st > 0) { txt('ВЫХОДНОЙ', 540, 1520, 90, '#5A4A3A'); ctx.strokeStyle = SRED; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(300, 1520); ctx.lineTo(lerp(300, 780, st), 1520); ctx.stroke(); } ctx.restore();
    stamp(540, 1720, 'БУДНИЙ ДЕНЬ', pop(t, T[1] + 3.2), SRED, 100, -.08, '#FFF3DC'); chip(540, 150, 'КОНЕЦ 1920-х', pop(t, T[1]), CREAM, 56); title(t, T[1] + .2, 'ВЫХОДНОЙ', 'ОТМЕНИЛИ', 330, { pa: 130, pb: 130 }); return; }
  if (t < T[3] - .1) { const u = seg(t, T[2], E(2)); roomBase(t); windowNight(720, 480, 260, 380, t, .6); bokeh(t, 12, .3); fir(400, 1600, .9, t, { lights: eo(seg(t, T[2] + .4, T[2] + 1.2)), deco: 1, star: 5 });
    for (let i = 0; i < 3; i++) kid(640 + i * 150, 1820, 150, t, ['#E0303E', '#2A7AD8', '#E8B030'][i], i); for (let i = 0; i < 3; i++) firework(850, 600, seg(t, T[2] + 2.5 + i * .8, T[2] + 3.6 + i * .8), 120, ['#FFD45A', '#FF5A5A', '#5AC8FF'][i]);
    chip(540, 150, '1935', pop(t, T[2]), GOLD, 64); title(t, T[2] + .2, 'ЁЛКУ', 'ВЕРНУЛИ', 330, { pa: 140, pb: 140 }); sub(t, T[2] + 2.4, E(2), 'НОЧЬЮ — ПРАЗДНИК', [2], 1880, 70); return; }
  if (t < T[4] - .1) { const g = T[3] + 1.9; if (t < g) { sky(t, '#060812', '#0E1224', '#04060C'); windowNight(100, 420, 300, 420, t, .5); alarm(600, 1150, 1.5, t, 1); title(t, T[3] + .1, '7:00', 'БУДИЛЬНИК', 300, { pa: 150, pb: 110 }); }
    else { street(t); snowfall(t, 80, .8); for (let i = 0; i < 4; i++) worker(140 + i * 150 + (t - g) * 60, 1780, 170, t, { expr: 'worried', look: 1, walk: t * 7 + i, arms: [Math.sin(t * 7 + i) * .5, -Math.sin(t * 7 + i) * .5] }); title(t, g, 'МОРОЗ', 'И ПРОХОДНАЯ', 300, { pa: 140, pb: 110 }); }
    return; }
  if (t < T[5] - .1) { const u = seg(t, T[4], E(4)); sky(t, '#1A1410', '#2A2018', '#0E0A08'); const yr = Math.round(lerp(1930, 1947, eio(seg(t, T[4] + .2, E(4) - .2)))); for (let i = 0; i < 4; i++) tearCal(540 + (i - 1.5) * 18, 1150 + i * 14, 1.25, 1, 'ЯНВАРЬ ' + (yr - 3 + i), true, 1);
    rr(290, 1560, 500, 150, 30, INK, AMBER, 6); txt(String(yr), 540, 1640, 110, CREAM); title(t, T[4] + .1, 'ПОЧТИ', '20 ЛЕТ', 330, { pa: 130, pb: 170 }); return; }
  if (t < T[6] - .1) { const u = seg(t, T[5], E(5)); const rev = T[5] + 3.3; const [sx, sy] = shake(t, rev, 20); ctx.save(); cam(1.0 + .06 * eo(u), 540, 1100, sx, sy); sky(t, '#3A1210', '#5A1A14', '#1A0806'); glow(540, 1000, 700, 'rgba(255,200,120,A)', .25); decree(540, 1080, 1.05, pop(t, T[5] + .1)); ctx.restore();
    stamp(540, 1200, '1 ЯНВАРЯ — ВЫХОДНОЙ!', pop(t, rev), SRED, 64, -.08, '#FFF3DC'); for (let i = 0; i < 3; i++) firework(200 + i * 340, 520 + (i % 2) * 120, seg(t, rev + i * .3, rev + 1.3 + i * .3), 130, ['#FFD45A', '#FF5A5A', '#5AC8FF'][i]); title(t, T[5] + .1, 'УКАЗ', '23.12.1947', 250, { pa: 130, pb: 110 }); return; }
  // ending: 2 January — the alarm rings again; the loop fades back to the New Year's morning walk
  const u = seg(t, T[6], E(6)); sky(t, '#060812', '#0E1224', '#04060C'); windowNight(660, 420, 300, 420, t, .5); tearCal(330, 1000, 1.1, 2, 'ЯНВАРЬ', false, pop(t, T[6] + .1)); alarm(560, 1520, .9, t, t > T[6] + 1.0 ? 1 : 0);
  title(t, T[6] + .1, '2 ЯНВАРЯ —', 'РАБОЧИЙ', 250, { pa: 120, pb: 140 }); chip(540, 1850, 'ДО 1992 ГОДА', pop(t, T[6] + 2.0), AMBER, 56);
}
const { EV, ev } = baseEvents(LINES, T);
ev(0, 'stamp'); ev(.02, 'strike'); ev(1.0, 'alarm'); ev(T[1] + 1.4, 'strike'); ev(T[1] + 3.2, 'stamp'); ev(T[2] + .4, 'ding'); for (let i = 0; i < 3; i++) ev(T[2] + 2.5 + i * .8, 'pop');
ev(T[3], 'alarm'); ev(T[3] + .6, 'alarm'); ev(T[3] + 1.9, 'whoosh'); for (let i = 0; i < 12; i++) ev(T[4] + .3 + i * .25, 'tick'); ev(T[5] + 3.3, 'stamp'); ev(T[5] + 3.4, 'ding'); ev(T[6] + 1.0, 'alarm'); ev(T[6] + 2.0, 'pop');
EV.sort((a, b) => a.t - b.t);
const render = wrapLoop(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
