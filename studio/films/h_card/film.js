// Voiced Short (no interactivity, seamless loop): the first commercial Christmas card (London, 1843) — scandal over children with wine.
// Facts (Smithsonian «The history of the Christmas card», V&A «The first Christmas card», hyperallergic 2020): Henry Cole was swamped by letters
// after the Penny Post (1840); asked his friend, artist John Callcott Horsley, to draw one picture; ≈1 000 printed; central scene: family raising wine glasses,
// children too; side panels: feeding and clothing the poor; text «A Merry Christmas and a Happy New Year to You»; temperance supporters criticised it.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, dust, floor, title, sub, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, bubble, snowfall, wrapLoop, baseEvents } from '../hist-common/kit.js';
import { glow, bokeh, cam, shake, roomBase, windowNight, GOLD } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .22); const E = i => T[i] + DURS[i];
const GREEN = '#2E6A4A', WINE = '#8A1A2A';
function tophat(hx, hy, s) { rr(hx - s * .55, hy - s * .5, s * 1.1, s * .12, s * .05, INK, null); rr(hx - s * .36, hy - s * 1.15, s * .72, s * .7, s * .06, INK, '#3A3040', s * .03); ctx.fillStyle = '#8A2A2A'; ctx.fillRect(hx - s * .36, hy - s * .62, s * .72, s * .1); }
function cole(x, y, s, t, o = {}) { const m = man(x, y, s, t, { col: '#2A2A3A', sleeve: '#1E1E2A', sash: null, belt: null, expr: o.expr ?? 'worried', look: o.look ?? 1, dir: o.dir, arms: o.arms, talk: o.talk, beard: 1 }); tophat(m.head[0], m.head[1], s); return m; }
function glass(x, y, s, fill = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(220,235,255,.5)'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-22, -60); ctx.lineTo(22, -60); ctx.lineTo(14, -18); ctx.lineTo(-14, -18); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = WINE; ctx.beginPath(); ctx.moveTo(-18, -60 + 34 * (1 - fill)); ctx.lineTo(18, -60 + 34 * (1 - fill)); ctx.lineTo(14, -18); ctx.lineTo(-14, -18); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 10); ctx.moveTo(-14, 10); ctx.lineTo(14, 10); ctx.stroke(); ctx.restore(); }
// a tiny family figure for the card panels
function fig(x, y, s, col, t, ph, raise = 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - s * .35, y); ctx.lineTo(x + s * .35, y); ctx.lineTo(x + s * .25, y - s * 1.1); ctx.lineTo(x - s * .25, y - s * 1.1); ctx.closePath(); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y - s * 1.4, s * .32, 0, TAU); ctx.fill();
  if (raise) { const a = -2.2 - Math.sin(t * 4 + ph) * .15 * raise; const hx = x + Math.sin(a) * -s * .7, hy = y - s * 1.0 + Math.cos(a) * s * .7; ctx.strokeStyle = col; ctx.lineWidth = s * .16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + s * .15, y - s * 1.0); ctx.lineTo(hx, hy); ctx.stroke(); glass(hx, hy + s * .05, s * .009 * 1.1); } }
// the card itself: three panels + greeting ribbon. k = scale-in, hl = highlight of the children (0..1)
function card(x, y, s, t, k = 1, hl = 0, drawn = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-400, -250, 820, 540); rr(-410, -270, 820, 540, 12, '#F6EDD6', '#8A6A3A', 8);
  ctx.save(); ctx.beginPath(); ctx.rect(-400, -260, 800 * drawn, 520); ctx.clip();
  // side panels (charity), centre (family toasting)
  rr(-390, -170, 220, 330, 8, '#E8DCC0', '#8A6A3A', 4); rr(170, -170, 220, 330, 8, '#E8DCC0', '#8A6A3A', 4); rr(-150, -200, 300, 380, 8, '#F9E8C8', GREEN, 6);
  fig(-320, 120, 70, '#7A6A5A', t, 1); fig(-230, 120, 60, '#5A7A9A', t, 2); ctx.fillStyle = '#C8A060'; ctx.beginPath(); ctx.ellipse(-275, 40, 30, 14, 0, 0, TAU); ctx.fill();
  fig(240, 120, 70, '#6A5A7A', t, 3); fig(330, 120, 56, '#8A7A5A', t, 4); rr(260, 20, 70, 40, 6, '#A0503A', null);
  rr(-140, 70, 280, 22, 6, '#8A5A34', null); fig(-90, 70, 62, '#2A4A7A', t, 0, 1); fig(0, 70, 66, '#8A2A3A', t, 1.5, 1); fig(90, 70, 58, GREEN, t, 3, 1); fig(-45, 150, 36, '#E8A030', t, 5, 1); fig(48, 150, 34, '#5AA0D0', t, 6, 1);
  if (hl > 0) { ctx.strokeStyle = `rgba(217,72,59,${hl})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(0, 120, 120 + 10 * Math.sin(t * 8), 70, 0, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = '#C8A060'; ctx.font = 'italic 900 24px Montserrat'; ctx.textAlign = 'center'; ctx.fillText('A Merry Christmas and a Happy New Year to You', 0, 225); ctx.restore(); ctx.restore(); }
function letter(x, y, s, rot, a = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = a; rr(-70, -46, 140, 92, 6, '#FFF8EA', INK, 4); ctx.strokeStyle = '#B09070'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-70, -46); ctx.lineTo(0, 6); ctx.lineTo(70, -46); ctx.stroke(); rr(36, -38, 24, 28, 3, RED, null); ctx.restore(); }
function study(t) { roomBase(t, .9); windowNight(680, 380, 300, 420, t, .4); snowfall(t, 30, .4); }
function hook(t, u) { const [sx, sy] = shake(t, 1.0, 22); ctx.save(); cam(1.0 + .07 * eo(u), 540, 1000, sx, sy); sky(t, '#3A0E14', '#5A1A1E', '#1A0608'); bokeh(t, 16, .35); glow(540, 1000, 600, 'rgba(255,200,120,A)', .35); card(540, 980, 1.25, t, 1, seg(t, .6, 1.0));
  const cl = t < 1.0 ? eio(seg(t, 0, 1.0)) : 1 - .15 * Math.sin(seg(t, 1.0, 1.4) * Math.PI); for (const k of [-1, 1]) { ctx.save(); ctx.translate(540 + k * lerp(260, 70, cl), 1820); ctx.rotate(k * -.25 * cl); glass(0, 0, 4.2); ctx.restore(); }
  if (t > 1.0 && t < 1.5) { ctx.strokeStyle = GOLD; ctx.lineWidth = 8; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .35, r0 = 80 + 120 * seg(t, 1.0, 1.5); ctx.beginPath(); ctx.moveTo(540 + Math.cos(a) * r0, 1560 + Math.sin(a) * r0); ctx.lineTo(540 + Math.cos(a) * (r0 + 50), 1560 + Math.sin(a) * (r0 + 50)); ctx.stroke(); } }
  ctx.restore();
  stamp(540, 1380, 'СКАНДАЛ!', pop(t, 1.0), RED, 120, -.1, CREAM); }
function scene(t) {
  if (t < T[1] - .1) { hook(t, seg(t, 0, E(0))); title(t, -.3, 'ПЕРВАЯ ОТКРЫТКА —', 'СКАНДАЛ', 260, { pa: 92, pb: 160 }); chip(540, 1860, 'ЛОНДОН · 1843', pop(t, -.3), AMBER, 54); return; }
  if (t < T[2] - .1) { const u = seg(t, T[1], E(1)); study(t); rr(120, 1500, 840, 60, 10, '#6A4A2A', INK, 6); // letters pile up on the desk and bury Cole
    const n = Math.floor(seg(t, T[1] + .2, E(1)) * 40); for (let i = 0; i < 40; i++) { const k = seg(t, T[1] + .2 + i * .11, T[1] + .5 + i * .11); if (k <= 0) continue; const tx = 260 + hash(i) * 560, ty = 1470 - Math.floor(i / 8) * 55 - hash(i * 3) * 20; letter(tx, lerp(-100, ty, eo(k)), .9, (hash(i * 7) - .5) * .8); }
    cole(540, 1500 + 0, 200, t, { expr: 'worried', look: Math.sin(t * 3), arms: [-2.4 + Math.sin(t * 7) * .3, 2.4 - Math.sin(t * 7) * .3] });
    for (let i = 20; i < 40; i++) { const k = seg(t, T[1] + .2 + i * .11, T[1] + .5 + i * .11); if (k <= 0) continue; letter(330 + hash(i) * 420, lerp(-100, 1440 - (i - 20) * 26, eo(k)), 1, (hash(i * 7) - .5) * .9); }
    chip(540, 1640, 'ГЕНРИ КОУЛ', pop(t, T[1] + .2), CREAM, 54); title(t, T[1] + .1, 'ТОНЕТ', 'В ПИСЬМАХ', 300, { pa: 140, pb: 140 }); return; }
  if (t < T[3] - .1) { const u = seg(t, T[2], E(2)); sky(t, '#1E2A3A', '#3A4A5A', '#141C26'); snowfall(t, 60, .6); // penny post: letters stream through a slot, counter grows
    rr(240, 760, 600, 640, 40, '#C8201E', INK, 10); rr(330, 900, 420, 50, 20, INK, null); txt('POST', 540, 1150, 90, GOLD); txt('1 ПЕННИ', 540, 1270, 60, CREAM);
    for (let i = 0; i < 14; i++) { const v = (t * 1.4 + i / 14) % 1; letter(lerp(1150, 540, v) + Math.sin(i) * 60, lerp(300 + i * 40, 925, v), .7 * (1 - v * .5), (1 - v) * (i % 2 ? .6 : -.6), clamp((1 - v) * 4)); }
    const c = Math.round(lerp(0, 999, eio(seg(t, T[2] + .3, E(2))))); rr(290, 1500, 500, 150, 30, INK, AMBER, 6); txt('✉ ' + c, 540, 1578, 90, CREAM);
    chip(540, 1760, 'ДЕШЁВАЯ ПОЧТА С 1840 ГОДА', pop(t, T[2] + .3), AMBER, 46); title(t, T[2] + .1, 'ОТВЕЧАТЬ', 'НЕКОГДА', 300, { pa: 130, pb: 140 }); return; }
  if (t < T[4] - .1) { const u = seg(t, T[3], E(3)); study(t); // artist draws one picture on an easel
    ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(380, 1700); ctx.lineTo(540, 700); ctx.lineTo(700, 1700); ctx.stroke(); card(540, 1050, .78, t, 1, 0, eio(seg(t, T[3] + .3, E(3) - .3)));
    man(880, 1760, 170, t, { col: '#5A3A6A', sleeve: '#3A2A4A', expr: 'smile', look: -1, dir: -1, arms: [-1.8 + Math.sin(t * 12) * .25, .4] });
    cole(170, 1760, 170, t, { expr: 'smile', look: 1, arms: [.6, -.2] }); chip(540, 1880, 'ХУДОЖНИК ДЖОН ХОРСЛИ', pop(t, T[3] + .5), CREAM, 48); title(t, T[3] + .1, 'ОДНА КАРТИНКА', 'НА ВСЕХ', 300, { pa: 110, pb: 140 }); return; }
  if (t < T[5] - .1) { const u = seg(t, T[4], E(4)); sky(t, '#2A1A10', '#4A2E1A', '#1A0E08'); dust(t, 40); // printing press, stack grows to ≈1000
    const pr = Math.abs(Math.sin(t * 5)); rr(260, 520, 560, 90, 10, '#3A3A44', INK, 6); rr(500, 610, 80, 120 + pr * 100, 6, '#6A6A74', INK, 6); rr(300, 730 + pr * 100, 480, 60, 8, '#4A4A54', INK, 6);
    card(540, 1000, .55, t, 1); for (let i = 0; i < 14; i++) { const k = seg(t, T[4] + .2 + i * .3, T[4] + .5 + i * .3); if (k > 0) card(lerp(540, 700 + (i % 2) * 20, eo(k)), lerp(1000, 1640 - i * 14, eo(k)), .32, t, 1); }
    const c = Math.round(lerp(0, 1000, eio(seg(t, T[4] + .2, E(4) - .3)))); rr(80, 1440, 400, 150, 30, INK, AMBER, 6); txt('≈ ' + c, 280, 1518, 84, CREAM);
    chip(540, 1770, '«ВЕСЁЛОГО РОЖДЕСТВА', pop(t, T[4] + 1.5), GOLD, 44); chip(540, 1870, 'И СЧАСТЛИВОГО НОВОГО ГОДА»', pop(t, T[4] + 1.9), GOLD, 44); title(t, T[4] + .1, 'ОКОЛО 1000', 'ШТУК', 300, { pa: 140, pb: 140 }); return; }
  if (t < T[6] - .1) { const u = seg(t, T[5], E(5)); const rev = T[5] + 2.6; const [sx, sy] = shake(t, rev, 18); ctx.save(); cam(1 + 1.1 * eio(seg(t, T[5], T[5] + 1.6)), 540, 1150, sx, sy); sky(t, '#3A0E14', '#5A1A1E', '#1A0608'); card(540, 1050, 1.1, t, 1, seg(t, rev - .3, rev + .2)); ctx.restore();
    title(t, T[5] + .1, 'И У ДЕТЕЙ —', 'БОКАЛЫ', 300, { pa: 130, pb: 160 }); return; }
  // ending: temperance protest signs, then back to the card (loop to the hook)
  const u = seg(t, T[6], E(6)); sky(t, '#2A1A2A', '#4A2A3A', '#140A14'); snowfall(t, 50, .5);
  for (let i = 0; i < 3; i++) { const x = 190 + i * 320, k = pop(t, T[6] + .2 + i * .3); if (k <= 0) continue; ctx.save(); ctx.translate(x, 1800); ctx.scale(k, k); ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(60, -200); ctx.lineTo(60, -560); ctx.stroke(); man(0, 0, 150, t, { col: ['#3A3A5A', '#5A3A3A', '#3A5A4A'][i], expr: 'angry', look: 0, arms: [-2.6 + Math.sin(t * 6 + i) * .2, .3] }); rr(-80, -700, 280, 150, 10, CREAM, INK, 6); txt(['ТРЕЗВОСТЬ!', 'ПОЗОР!', 'НЕТ ВИНУ!'][i], 60, -625, 40, RED); ctx.restore(); }
  card(540, 820, .95, t, pop(t, T[6] + 2.4)); title(t, T[6] + .1, 'А ОТКРЫТКИ —', 'ТРАДИЦИЯ', 300, { pa: 120, pb: 150 });
}
const { EV, ev } = baseEvents(LINES, T);
ev(0, 'stamp'); ev(.02, 'ding'); ev(1.0, 'stamp'); ev(1.02, 'strike'); for (let i = 0; i < 20; i++) ev(T[1] + .45 + i * .22, 'slide'); for (let i = 0; i < 10; i++) ev(T[2] + .3 + i * .45, 'tick');
ev(T[3] + .3, 'whoosh'); for (let i = 0; i < 14; i++) ev(T[4] + .2 + i * .3, 'snap'); ev(T[4] + 1.5, 'pop'); ev(T[5] + 2.6, 'stamp'); ev(T[5] + 2.62, 'ding'); for (let i = 0; i < 3; i++) ev(T[6] + .2 + i * .3, 'pop'); ev(T[6] + 2.4, 'ding');
EV.sort((a, b) => a.t - b.t);
const render = wrapLoop(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
