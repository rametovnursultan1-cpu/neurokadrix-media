// History reel (voice, RU): Issyk Golden Man (Kazakhstan). Issyk kurgan ~50 km east of Almaty, excavated 1969 by K. A. Akishev; kurgan robbed in antiquity, robbers missed a side burial; Saka warrior; >4 000 gold items (Vokrug Sveta); "more than 2 000 years" (Saka period); national symbol (gov.kz MFA: "Golden Warrior of the Kazakh Steppe").
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const GOLD = '#F2B83A', GOLD2 = '#FFE38A';
function sparkle(x, y, r, t, ph = 0) { const a = .5 + .5 * Math.sin(t * 6 + ph); if (a < .2) return; ctx.save(); ctx.translate(x, y); ctx.rotate(t + ph); ctx.fillStyle = `rgba(255,248,210,${a})`; ctx.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .25 : r; ctx.lineTo(Math.cos(i * TAU / 8) * rr, Math.sin(i * TAU / 8) * rr); } ctx.fill(); ctx.restore(); }
function mountains(y, c, snow = true, seed = 0) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-80, H); const P = []; for (let i = 0; i <= 8; i++) { const x = -80 + i * 155, py = y - 180 - 160 * hash(i + seed); P.push([x, py]); } ctx.lineTo(-80, y); for (let i = 0; i < P.length; i++) { ctx.lineTo(P[i][0], P[i][1]); if (i < P.length - 1) ctx.lineTo((P[i][0] + P[i + 1][0]) / 2, y - 40 - 40 * hash(i * 3 + seed)); } ctx.lineTo(W + 80, y); ctx.lineTo(W + 80, H); ctx.fill();
  if (snow) { ctx.fillStyle = '#F4F6FF'; for (const [x, py] of P) { ctx.beginPath(); ctx.moveTo(x, py); ctx.lineTo(x - 48, py + 60); ctx.lineTo(x - 18, py + 48); ctx.lineTo(x, py + 66); ctx.lineTo(x + 20, py + 46); ctx.lineTo(x + 48, py + 60); ctx.closePath(); ctx.fill(); } } }
// Golden warrior: man() + gold plaques + tall pointed hat. k = how much gold is "on" (0..1)
function goldMan(x, y, s, t, o = {}) { const k = o.k ?? 1; const p = man(x, y, s, t, { col: k > .5 ? '#C8862A' : '#8A5A3A', belt: GOLD, expr: o.expr ?? 'flat', arms: o.arms ?? [.35, -.25], look: o.look ?? .2, ...o });
  const [hx, hy] = p.head, hr = s * .46; ctx.save();
  // plaques on tunic
  const n = Math.round(42 * k); for (let i = 0; i < n; i++) { const r = Math.floor(i / 6), c = i % 6, px = x + (c - 2.5) * s * .13 * (1 + r * .03), py = y - s * 1.82 + r * s * .17; ctx.fillStyle = (i + Math.floor(t * 3)) % 9 === 0 ? GOLD2 : GOLD; ctx.save(); ctx.translate(px, py); ctx.rotate(Math.PI / 4); ctx.fillRect(-s * .04, -s * .04, s * .08, s * .08); ctx.restore(); }
  // boots
  if (k > .3) { ctx.fillStyle = GOLD; for (const kk of [-1, 1]) { ctx.beginPath(); ctx.ellipse(x + kk * s * .16 + s * .1, y - s * .05, s * .22, s * .12, 0, 0, TAU); ctx.fill(); } }
  // tall pointed hat
  if (o.hat !== false) { ctx.fillStyle = '#B02A2A'; ctx.strokeStyle = INK; ctx.lineWidth = s * .03; ctx.beginPath(); ctx.moveTo(hx - hr * .95, hy - hr * .45); ctx.lineTo(hx + hr * .1, hy - hr * 3.4); ctx.lineTo(hx + hr * .95, hy - hr * .45); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (k > .1) { ctx.fillStyle = GOLD; for (let i = 0; i < 5; i++) { const u = i / 5; ctx.beginPath(); ctx.moveTo(hx + hr * .1 + (-.6 + u * 1.2) * hr * .9, hy - hr * .6); ctx.lineTo(hx + hr * .1 + (-.6 + u * 1.2) * hr * .5, hy - hr * 2.6); ctx.lineWidth = hr * .1; ctx.strokeStyle = GOLD; ctx.stroke(); }
      ctx.beginPath(); ctx.arc(hx + hr * .1, hy - hr * 3.4, hr * .2, 0, TAU); ctx.fill(); } }
  ctx.restore(); if (k > .5) for (let i = 0; i < 6; i++) sparkle(x + (hash(i) - .5) * s * 1.1, y - s * (.4 + 2.6 * hash(i * 5)), s * .09, t, i * 1.7);
  return p; }
function night(t) { sky(t, '#060A1E', '#14203E', '#2A2A48'); for (let i = 0; i < 50; i++) { ctx.fillStyle = `rgba(255,250,220,${.4 + .4 * Math.sin(t * 2 + i)})`; ctx.beginPath(); ctx.arc(hash(i) * W, hash(i * 3) * 900, 2 + 2 * hash(i * 7), 0, TAU); ctx.fill(); } }
function steppe(t) { sky(t, '#5AA0D8', '#A8D4EE', '#F4E2B0'); sun(860, 380, 80, '#FFF4C8'); mountains(1100, '#6A7EA8', true, 2); mountains(1200, '#4A6088', false, 7); floor(1180, '#C8B060', '#8A7A3A'); }
function kurgan(x, y, w, h, col = '#9A8A48') { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, w, h, 0, Math.PI, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 6; ctx.stroke(); }
function shovel(hand, t, ph = 0) { const [x, y] = hand, a = -.6 + .3 * Math.sin(t * 5 + ph); ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, 120); ctx.stroke(); ctx.fillStyle = '#8A9AA8'; ctx.beginPath(); ctx.roundRect(-24, 110, 48, 60, 10); ctx.fill(); ctx.restore(); }
function counter(x, y, v, k = 1, hide = false, label = 'ЗОЛОТЫХ ИЗДЕЛИЙ') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-330, -120, 660, 240, 40); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.stroke();
  ctx.font = '900 44px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = CREAM; ctx.fillText(label, 0, -62); ctx.font = '900 130px Montserrat'; ctx.fillStyle = GOLD2; ctx.fillText(hide ? '? ? ?' : v, 0, 40); ctx.restore(); }
function scene(t) {
  // 0 — hook
  if (t < T[1] - .1) { night(t); const gl = ctx.createRadialGradient(540, 1050, 50, 540, 1050, 620); gl.addColorStop(0, 'rgba(255,200,90,.55)'); gl.addColorStop(1, 'rgba(255,200,90,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 300, W, 1500); floor(1500, '#3A2A2A', '#1A1218');
    const z = 1 + .06 * eo(seg(t, 0, DURS[0])); ctx.save(); ctx.translate(540, 1560); ctx.scale(z, z); ctx.translate(-540, -1560); goldMan(540, 1560, 265, t, { k: 1, expr: 'flat', arms: [.5, -.4] }); ctx.restore();
    title(t, -.5, 'ЗОЛОТОЙ', 'ЧЕЛОВЕК', 220, { pa: 130, pb: 140, ca: GOLD2, cb: CREAM }); chip(540, 400, 'СКОЛЬКО НА НЁМ ЗОЛОТА?', pop(t, .3), AMBER, 46);
    chip(200, 1660, '100?', pop(t, .6), CREAM, 64); chip(540, 1660, '1 000?', pop(t, 1.0), CREAM, 64); chip(880, 1660, '4 000?', pop(t, 1.4), CREAM, 64); sub(t, -.3, E(0), 'НАЗОВИ ЧИСЛО', [1], 1820, 92); return; }
  // 1 — 1969, kurgan near Almaty, diggers
  if (t < T[2] - .1) { steppe(t); kurgan(540, 1380, 520, 230); const d = DURS[1];
    const a = man(330, 1520, 170, t, { col: '#3E7BC4', expr: 'smile', arms: [1.2, .4], look: .5 }); shovel(a.handF, t); const b = man(760, 1540, 175, t, { col: '#2F8A7A', expr: 'o', arms: [1.4, .2], look: -.5, dir: -1 }); shovel(b.handF, t, 1.5);
    for (let i = 0; i < 10; i++) { const u = ((t * .9 + i * .1) % 1); ctx.fillStyle = `rgba(150,120,60,${1 - u})`; ctx.beginPath(); ctx.arc(420 + i * 30 + u * 40, 1380 - u * 160 + u * u * 200, 10, 0, TAU); ctx.fill(); }
    chip(540, 260, 'КАЗАХСТАН · 1969', pop(t, T[1] + .1), AMBER, 60); chip(540, 400, '50 КМ ОТ АЛМАТЫ', pop(t, T[1] + d * .35), CREAM, 46);
    chip(540, 640, 'КУРГАН ИССЫК', pop(t, T[1] + d * .7), GOLD2, 50); sub(t, T[1] + .1, E(1), 'РАСКОПКИ КУРГАНА', [1], 1780, 96); return; }
  // 2 — cross-section: looted centre, missed side tomb
  if (t < T[3] - .1) { sky(t, '#2A3A5A', '#4A5A7A', '#6A7A8A'); floor(760, '#8A6A3A', '#4A321E'); ctx.fillStyle = '#9A8A48'; ctx.beginPath(); ctx.ellipse(540, 760, 560, 260, 0, Math.PI, TAU); ctx.fill(); const d = DURS[2];
    for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(40,24,12,.25)'; ctx.beginPath(); ctx.arc(hash(i) * W, 800 + hash(i * 3) * 1100, 6 + 10 * hash(i * 5), 0, TAU); ctx.fill(); }
    // central chamber (empty, looted)
    ctx.fillStyle = '#2A1A10'; ctx.beginPath(); ctx.roundRect(330, 960, 420, 280, 20); ctx.fill(); ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 10; ctx.stroke();
    const lk = seg(t, T[2] + .2, T[2] + d * .4); ctx.strokeStyle = '#2A1A10'; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(470, 560); ctx.lineTo(lerp(470, 520, lk), lerp(560, 960, lk)); ctx.stroke();
    if (lk > .9) { ctx.save(); ctx.translate(540, 1100); ctx.scale(pop(t, T[2] + d * .4), pop(t, T[2] + d * .4)); ctx.strokeStyle = RED; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(90, 90); ctx.moveTo(90, -90); ctx.lineTo(-90, 90); ctx.stroke(); ctx.restore(); chip(540, 900, 'ПУСТО', pop(t, T[2] + d * .45), RED, 44); }
    // side chamber glowing
    const gk = seg(t, T[2] + d * .55, T[2] + d * .8); ctx.fillStyle = '#2A1A10'; ctx.beginPath(); ctx.roundRect(640, 1380, 330, 190, 20); ctx.fill(); if (gk > 0) { const g = ctx.createRadialGradient(805, 1475, 10, 805, 1475, 260); g.addColorStop(0, `rgba(255,210,100,${.9 * gk})`); g.addColorStop(1, 'rgba(255,210,100,0)'); ctx.fillStyle = g; ctx.fillRect(500, 1220, 620, 520); for (let i = 0; i < 6; i++) sparkle(700 + i * 40, 1440 + 40 * Math.sin(i), 18, t, i); }
    chip(805, 1660, 'БОКОВАЯ ГРОБНИЦА', pop(t, T[2] + d * .6), GOLD2, 40); title(t, T[2] + .1, 'ГРАБИТЕЛИ', 'НЕ ЗАМЕТИЛИ', 330, { pa: 110, pb: 100 }); sub(t, T[2] + .1, E(2), 'ОГРАБЛЕН В ДРЕВНОСТИ', [1, 2], 1820, 84); return; }
  // 3 — costume reveal
  if (t < T[4] - .1) { night(t); const d = DURS[3]; const g = ctx.createRadialGradient(540, 1000, 60, 540, 1000, 700); g.addColorStop(0, 'rgba(255,190,80,.5)'); g.addColorStop(1, 'rgba(255,190,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 200, W, 1600); floor(1560, '#3A2A2A', '#1A1218');
    const k = seg(t, T[3] + d * .25, T[3] + d * .75); goldMan(540, 1540, 330, t, { k, expr: k > .5 ? 'smile' : 'flat', arms: [.6, -.5], hat: t > T[3] + d * .7 });
    const L = [['ОДЕЖДА', 230, 980, .25], ['ПОЯС', 860, 1180, .4], ['САПОГИ', 230, 1480, .55], ['КОЛПАК', 860, 560, .72]]; for (const [s, x, y, a] of L) chip(x, y, s, pop(t, T[3] + d * a), GOLD2, 46);
    chip(540, 230, 'САКСКИЙ ВОИН', pop(t, T[3] + .1), AMBER, 56); sub(t, T[3] + .1, E(3), 'ЗОЛОТЫЕ БЛЯШКИ', [0, 1], 1800, 100); return; }
  // 4 — Akishev counts every piece (answer hidden)
  if (t < T[5] - .1) { sky(t, '#3A2A3A', '#6A4A4A', '#8A6A5A'); floor(1250, '#6A4A32', '#3A2418'); const d = DURS[4];
    man(300, 1580, 250, t, { col: '#F1E6D0', sleeve: '#F1E6D0', expr: 'o', arms: [1.9, 1.6], look: 1, beard: false }); ctx.fillStyle = '#8A5A32'; ctx.fillRect(140, 1250, 800, 40); ctx.fillRect(180, 1290, 30, 300); ctx.fillRect(870, 1290, 30, 300);
    for (let i = 0; i < 24; i++) { const c = i % 8, r = Math.floor(i / 8), x = 520 + c * 46, y = 1170 + r * 26; const on = t > T[4] + .3 + i * .12; ctx.fillStyle = on ? GOLD : 'rgba(242,184,58,.25)'; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillRect(-12, -12, 24, 24); ctx.restore(); if (on && t < T[4] + .5 + i * .12) sparkle(x, y, 24, t, i); }
    counter(540, 470, '', pop(t, T[4] + .3), true); chip(540, 220, 'КЕМАЛЬ АКИШЕВ', pop(t, T[4] + .1), AMBER, 56); chip(540, 1660, 'СЧИТАЮТ КАЖДУЮ', pop(t, T[4] + d * .5), CREAM, 44);
    sub(t, T[4] + .1, E(4), 'ДОСТАЛИ И ПОСЧИТАЛИ', [2], 1800, 88); return; }
  // 5 — 2000+ years, symbol of Kazakhstan
  if (t < T[6] - .1) { const d = DURS[5]; sky(t, '#1A6AB8', '#3A9AD8', '#F2D27A'); sun(540, 1020, 220, '#FFE27A', 'rgba(255,220,120,.4)'); ctx.save(); ctx.translate(540, 1020); ctx.rotate(t * .1); ctx.fillStyle = 'rgba(255,226,122,.35)'; for (let i = 0; i < 32; i++) { ctx.rotate(TAU / 32); ctx.fillRect(250, -8, 200, 16); } ctx.restore();
    floor(1520, '#2A6AA8', '#1A3A68'); ctx.fillStyle = '#E8D8B0'; ctx.fillRect(360, 1490, 360, 60); goldMan(540, 1490, 260, t, { k: 1, expr: 'smile', arms: [2.6, -.3] });
    const yrs = Math.round(2000 * eo(seg(t, T[5] + .2, T[5] + d * .5))); chip(540, 300, (yrs >= 2000 ? '2 000+' : yrs.toLocaleString('ru-RU')) + ' ЛЕТ', pop(t, T[5] + .2), GOLD2, 80);
    title(t, T[5] + d * .55, 'СИМВОЛ', 'КАЗАХСТАНА', 520, { pa: 110, pb: 110, ca: CREAM, cb: GOLD2 }); sub(t, T[5] + .1, E(5), 'БОЛЬШЕ 2 000 ЛЕТ', [1, 2], 1780, 96); return; }
  // 6 — reveal
  night(t); const u = seg(t, T[6] + .1, T[6] + 2.2); for (let i = 0; i < 70; i++) { const x = hash(i) * W, y = ((hash(i * 3) * H + (t - T[6]) * (300 + 300 * hash(i * 5))) % (H + 100)) - 50; ctx.fillStyle = i % 3 ? GOLD : GOLD2; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + i); ctx.fillRect(-9, -9, 18, 18); ctx.restore(); }
  floor(1560, '#3A2A2A', '#1A1218'); goldMan(540, 1540, 250, t, { k: 1, expr: 'joy', arms: [2.6, -2.4] });
  const v = Math.round(4000 * eio(u)); counter(540, 470, (u >= 1 ? '4 000+' : v.toLocaleString('ru-RU')), pop(t, T[6]));
  if (u >= 1) chip(540, 680, 'БОЛЬШЕ 4 000!', pop(t, T[6] + 2.2), AMBER, 60); title(t, T[6] + DURS[6] * .5, 'А КАКОЕ ЧИСЛО', 'НАЗВАЛ ТЫ?', 1640, { pa: 84, pb: 104 }); sub(t, T[6] + DURS[6] * .62, DUR, 'ПИШИ В КОММЕНТАХ ↓', [0], 1840, 76);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(.6, 'pop'); ev(1.0, 'pop'); ev(1.4, 'pop'); for (let i = 0; i < 8; i++) ev(T[1] + .4 + i * .7, 'step'); ev(T[2] + DURS[2] * .4, 'stamp'); ev(T[2] + DURS[2] * .6, 'scan'); for (let i = 0; i < 4; i++) ev(T[3] + DURS[3] * (.25 + i * .16), 'pop'); for (let i = 0; i < 24; i += 2) ev(T[4] + .3 + i * .12, 'tick'); for (let i = 0; i < 12; i++) ev(T[6] + .1 + i * .17, 'tick'); ev(T[6] + 2.2, 'correct');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
