// Voiced Short (no interactivity, seamless loop): 46 BC — the 445-day "year of confusion".
// Facts: the pre-Julian Roman calendar ≈355 days, intercalation decided by the pontifices, abused for political ends (terms of office / elections);
// the calendar drifted from the seasons; Caesar added 23 + 67 = 90 days to 46 BC (445 days); the Julian calendar started 1 Jan 45 BC
// (amusingplanet.com/2021/07/46-bc-445-day-year, iflscience, penelope.uchicago.edu Encyclopaedia Romana). Julian calendar used until 1582
// in Catholic Europe (>1 600 years), in Russia until February 1918.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, title, sub, chip, man, temple, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, bubble, snowfall, wrapLoop, baseEvents } from '../hist-common/kit.js';
import { glow, cam, shake, GOLD } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .24); const E = i => T[i] + DURS[i];
const TOGA = '#F4EEE2', PURP = '#7A2A6A';
// big rolling day counter (odometer)
function counter(x, y, n, s = 1, col = GOLD) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const str = String(Math.floor(n)).padStart(3, ' '); rr(-330, -170, 660, 340, 40, INK, col, 10);
  for (let i = 0; i < 3; i++) { const cx = -200 + i * 200; rr(cx - 85, -130, 170, 260, 20, '#241A28', null); const ch = str[i]; if (ch !== ' ') { txt(ch, cx, 0, 200, CREAM); } }
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(-300, -130, 600, 100); ctx.restore(); txt('ДНЕЙ', x, y + 230 * s, 70 * s, col, { stroke: INK }); }
function calPage(x, y, s, top, big, k = 1, col = RED, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-150, -170, 320, 380); rr(-160, -190, 320, 380, 16, '#FFF8EA', INK, 8); rr(-160, -190, 320, 74, 16, col, INK, 8); txt(top, 0, -152, top.length > 8 ? 30 : 40, '#FFF8EA'); txt(big, 0, 30, big.length > 3 ? 90 : 170, INK); ctx.restore(); }
function roman(x, y, s, t, o = {}) { return man(x, y, s, t, { col: o.col ?? TOGA, sash: o.sash ?? PURP, sleeve: '#D8CFC0', laurel: o.laurel, expr: o.expr ?? 'flat', look: o.look ?? 1, dir: o.dir, arms: o.arms, walk: o.walk, talk: o.talk }); }
function forum(t) { sky(t, '#F7B567', '#F4D29A', '#E7B57A'); sun(830, 420, 90); temple(540, 1380, .9); floor(1380, '#D9B27E', '#B98A58'); dust(t, 25); }
function hookScene(t, u) { const [sx, sy] = shake(t, 1.15, 24); ctx.save(); cam(1.04 + .06 * eo(u), 540, 1100, sx, sy); forum(t);
  // pages of extra days fly out of the calendar stack
  for (let i = 0; i < 7; i++) { const v = ((t * .8 + i / 7) % 1); calPage(860 + Math.sin(i * 3 + v * 4) * 90, 1560 - v * 1150, .5, 'ДЕНЬ', String(356 + i * 13), clamp(v * 6) * clamp((1 - v) * 6), i % 2 ? RED : '#3A5A8A', Math.sin(v * 5 + i) * .6); }
  rr(760, 1560, 220, 120, 14, '#8A5A34', INK, 8); txt('ДНИ', 870, 1622, 50, CREAM); roman(250, 1830, 200, t, { expr: 'o', look: 1, arms: [-1.9 + Math.sin(t * 6) * .2, 1.4] }); ctx.restore();
  const n = t < 1.15 ? lerp(355, 444, eio(seg(t, 0, 1.15))) : 445; counter(540, 960, n, 1.0, t > 1.15 ? AMBER : GOLD); }
function scene(t) {
  if (t < T[1] - .1) { hookScene(t, seg(t, 0, E(0))); title(t, -.3, '1 ГОД =', '445 ДНЕЙ', 260, { pa: 130, pb: 170 }); chip(540, 1860, 'РИМ · 46 ГОД ДО Н. Э.', pop(t, -.3), AMBER, 50); return; }
  if (t < T[2] - .1) { const u = seg(t, T[1], E(1)); // summer month, but snow — the calendar has drifted
    sky(t, '#8AA6C8', '#C9D6E4', '#EEF2F6'); ctx.save(); cam(1 + .06 * eio(u), 540, 1200); ctx.fillStyle = '#F4F7FB'; ctx.fillRect(-80, 1450, W + 160, 600);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#5A7A4A'; ctx.beginPath(); ctx.arc(120 + i * 220, 1460, 70, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(120 + i * 220, 1440, 60, Math.PI, 0); ctx.fill(); }
    roman(700, 1700, 220, t, { expr: 'worried', look: -1, dir: -1, arms: [-.6 + Math.sin(t * 9) * .15, .9] }); calPage(300, 1080, 1.25, 'ПО КАЛЕНДАРЮ', 'ЛЕТО', pop(t, T[1] + .1), '#3A8A4A', -.06 + Math.sin(t * 2) * .02);
    snowfall(t, 110, .9); ctx.restore(); stamp(540, 1620 - 80, 'А НА УЛИЦЕ — ЗИМА', pop(t, T[1] + 1.6), '#2A5A9A', 56, -.06, '#FFFFFF'); title(t, T[1] + .1, 'КАЛЕНДАРЬ', 'СБИЛСЯ', 300, { pa: 130, pb: 150 }); return; }
  if (t < T[3] - .1) { const u = seg(t, T[2], E(2)); forum(t); // priest slides extra pages in; an election urn
    roman(330, 1780, 240, t, { col: '#E9E0F0', sash: '#C83A3A', expr: 'smile', look: 1, arms: [-1.4 + Math.sin(t * 8) * .3, .4] });
    for (let i = 0; i < 4; i++) { const k = seg(t, T[2] + .4 + i * .6, T[2] + .9 + i * .6); calPage(lerp(420, 740 + (i % 2) * 40, eo(k)), lerp(1180, 1000 + i * 30, eo(k)), .95, '+ ДНИ', '+' + [5, 10, 22, 23][i], k > 0 ? 1 : 0, RED, (i - 1.5) * .08); }
    const kb = pop(t, T[2] + 2.4); if (kb > 0) { ctx.save(); ctx.translate(820, 1560); ctx.scale(kb, kb); rr(-150, -120, 300, 240, 16, '#8A5A34', INK, 8); ctx.fillStyle = INK; ctx.fillRect(-80, -128, 160, 16); txt('ВЫБОРЫ', 0, 10, 50, CREAM); ctx.restore(); const v = (t * 1.5) % 1; calPage(820, 1400 - v * 200, .3, '', '✓', 1 - v, '#3A8A4A'); }
    chip(540, 1860, 'РЕШАЛИ ЖРЕЦЫ-ПОНТИФИКИ', pop(t, T[2] + .2), AMBER, 48); title(t, T[2] + .1, 'ЛИШНИЕ ДНИ —', 'КАК ХОТЕЛИ', 300, { pa: 120, pb: 130 }); return; }
  if (t < T[4] - .1) { const u = seg(t, T[3], E(3)); sky(t, '#4A1A3A', '#7A2A4A', '#2A0E1E'); glow(540, 900, 700, 'rgba(255,190,110,A)', .3); // Caesar + year bar 355 → 445
    roman(250, 1300, 260, t, { col: TOGA, sash: PURP, laurel: 1, expr: 'angry', look: 1, arms: [-2.0, .3], talk: Math.abs(Math.sin(t * 9)) * (t < E(3) ? 1 : 0) });
    const x0 = 140, bw = 800, a = seg(t, T[3] + 1.3, T[3] + 2.3), b = seg(t, T[3] + 2.6, T[3] + 3.8), tot = 355 + 23 * eo(a) + 67 * eo(b), sc = bw / 445;
    rr(x0, 1500, 355 * sc, 120, 20, '#3A5A8A', INK, 6); if (a > 0) rr(x0 + 355 * sc, 1500, 23 * sc * eo(a), 120, 8, AMBER, INK, 6); if (b > 0) rr(x0 + 378 * sc, 1500, 67 * sc * eo(b), 120, 8, RED, INK, 6);
    txt('355', x0 + 355 * sc / 2, 1560, 64, CREAM); if (a > .5) txt('+23', x0 + 366 * sc, 1430, 50, AMBER, { stroke: INK }); if (b > .5) txt('+67', x0 + 411 * sc, 1680, 54, RED, { stroke: INK });
    txt(Math.round(tot) + ' ДНЕЙ', 540, 1820, 90, CREAM, { stroke: INK }); title(t, T[3] + .1, 'ЦЕЗАРЬ:', '+90 ДНЕЙ', 300, { pa: 130, pb: 160 });
    bubble(700, 1000, -1, pop(t, T[3] + .5), 'ИСПРАВИТЬ\nВСЁ РАЗОМ!', INK, 54); return; }
  if (t < T[5] - .1) { const u = seg(t, T[4], E(4)); const [sx, sy] = shake(t, T[4] + 1.6, 18); ctx.save(); cam(1 + .08 * eo(u), 540, 1100, sx, sy); sky(t, '#1A2A4A', '#E89A5A', '#F7D08A'); sun(540, 1250 - 300 * eo(u), 130); temple(540, 1500, .95, '#F6E6C8', '#C9A97A'); floor(1500, '#D9B27E', '#B98A58'); ctx.restore();
    calPage(540, 900, 1.5, 'ЯНВАРЬ', '1', pop(t, T[4] + .1), RED, Math.sin(t * 2) * .02); chip(540, 1230, '45 ГОД ДО Н. Э.', pop(t, T[4] + .6), GOLD, 56);
    stamp(540, 1700, 'НОВЫЙ КАЛЕНДАРЬ', pop(t, T[4] + 1.6), GOLD, 80, -.06, INK); chip(540, 1860, '365 ДНЕЙ · РАЗ В 4 ГОДА +1', pop(t, T[4] + 2.6), CREAM, 48); title(t, T[4] + .1, '1 ЯНВАРЯ', '', 300, { pa: 150 }); return; }
  if (t < T[6] - .1) { const u = seg(t, T[5], E(5)); sky(t, '#0E1630', '#1A2648', '#0A0E20'); dust(t, 40, '200,220,255'); // years roll −45 → 1918
    const yr = Math.round(lerp(-45, 1918, eio(seg(t, T[5] + .2, T[5] + 3.4)))); const lbl = yr < 0 ? (-yr) + ' ДО Н. Э.' : yr + ' ГОД';
    for (let i = 0; i < 5; i++) calPage(540 + (i - 2) * 26, 1060 + i * 16, 1.05, 'ЮЛИАНСКИЙ', '', 1, '#3A5A8A', (i - 2) * .04); txt(String(Math.abs(yr)), 540, 1110, 150, INK); txt(yr < 0 ? 'ДО Н. Э.' : 'Н. Э.', 540, 1240, 44, '#5A4A3A');
    rr(140, 1460, 800, 40, 20, '#241A38', null); rr(140, 1460, 800 * eio(seg(t, T[5] + .2, T[5] + 3.4)), 40, 20, AMBER, null); chip(540, 1580, lbl, 1, AMBER, 56);
    stamp(540, 1760, 'РОССИЯ — ДО 1918', pop(t, T[5] + 3.4), RED, 72, -.07, CREAM); title(t, T[5] + .1, '1600+', 'ЛЕТ', 300, { pa: 190, pb: 120 }); return; }
  // ending: back to the forum — the counter rolls up again into the hook frame (loop)
  const u = seg(t, T[6], E(6)); hookScene(t - T[6], u); title(t, T[6] + .1, 'САМЫЙ ДЛИННЫЙ', 'ГОД', 260, { pa: 110, pb: 170 });
}
const { EV, ev } = baseEvents(LINES, T);
ev(0, 'stamp'); ev(.02, 'strike'); for (let i = 0; i < 10; i++) ev(i * .11, 'tick'); ev(1.15, 'strike'); ev(1.2, 'ding'); ev(T[1] + 1.6, 'stamp');
for (let i = 0; i < 4; i++) ev(T[2] + .4 + i * .6, 'slide'); ev(T[2] + 2.4, 'pop'); ev(T[3] + .5, 'pop'); ev(T[3] + 1.3, 'slide'); ev(T[3] + 2.6, 'slide'); ev(T[3] + 3.8, 'ding');
ev(T[4] + 1.6, 'stamp'); ev(T[4] + 2.6, 'pop'); for (let i = 0; i < 14; i++) ev(T[5] + .2 + i * .23, 'tick'); ev(T[5] + 3.4, 'stamp'); for (let i = 0; i < 10; i++) ev(T[6] + i * .11, 'tick'); ev(T[6] + 1.15, 'strike');
EV.sort((a, b) => a.t - b.t);
const render = wrapLoop(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
