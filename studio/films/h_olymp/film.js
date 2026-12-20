// History reel (voice, RU): first ancient Olympics, by tradition 776 BC (Hippias' list). Only event: the stadion footrace, one stade ≈192 m at Olympia. Winner Coroebus of Elis, said to be a cook/baker. Prize: olive wreath (kotinos). Other events added in later Games. Answer: 1.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, temple, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const OLIVE = '#6A8A3A', OLIVE2 = '#9AB85A', SAND = '#E8CC8A', SKY = '#3A8AD8';
const COLS = ['#D9483B', '#3E7BC4', '#E8A23A', '#7A4AA8', '#2E9A6A'];
function hills(t) { sky(t, '#2A70C8', '#7AB8EE', '#D8ECF8'); sun(860, 380, 90, '#FFF6D0'); ctx.fillStyle = '#7AA05A'; ctx.beginPath(); ctx.moveTo(-80, 1050); ctx.quadraticCurveTo(250, 820, 560, 980); ctx.quadraticCurveTo(820, 860, 1160, 1000); ctx.lineTo(1160, 1200); ctx.lineTo(-80, 1200); ctx.fill(); }
function oliveTree(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#6A5038'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-20, -90, 10, -170); ctx.stroke(); for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? OLIVE : OLIVE2; ctx.beginPath(); ctx.ellipse(Math.cos(i * 1.1) * 70, -220 + Math.sin(i * 1.7) * 40 + Math.sin(t * 2 + i) * 3, 80, 55, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
function track(t, y0 = 1150) { floor(y0, SAND, '#C8A060'); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(540 - 120 - i * 10, y0); ctx.lineTo(540 - 900 + i * 360, H + 80); ctx.stroke(); } ctx.fillStyle = '#9AB85A'; ctx.fillRect(-80, y0 - 40, W + 160, 40); }
function wreath(x, y, r, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); for (let i = 0; i < 22; i++) { const a = Math.PI * (.6 + i / 21 * 1.8); ctx.save(); ctx.translate(Math.cos(a) * r, Math.sin(a) * r); ctx.rotate(a + .7); ctx.fillStyle = i % 2 ? OLIVE : OLIVE2; ctx.beginPath(); ctx.ellipse(0, 0, r * .28, r * .11, 0, 0, TAU); ctx.fill(); ctx.restore(); } ctx.restore(); }
function pot(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#B8602A'; ctx.beginPath(); ctx.ellipse(0, 0, 110, 80, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2A1A10'; ctx.fillRect(-90, -70, 180, 24); for (let i = 0; i < 3; i++) { ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 8; ctx.beginPath(); const sx = -40 + i * 40; ctx.moveTo(sx, -90); ctx.quadraticCurveTo(sx + 20 * Math.sin(t * 3 + i), -140, sx, -190 - 20 * ((t * .8 + i * .3) % 1)); ctx.stroke(); } ctx.restore(); }
function bigNum(x, y, s, k, px = 420) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = `900 ${px}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = px / 10; ctx.strokeText(s, 0, 0); ctx.fillStyle = AMBER; ctx.fillText(s, 0, 0); ctx.restore(); }
function scene(t) {
  // 0 hook — runners sprinting toward camera
  if (t < T[1] - .1) { hills(t); oliveTree(120, 1150, .9, t); oliveTree(960, 1130, .8, t); track(t); dust(t, 40, '255,235,190');
    for (let i = 0; i < 3; i++) { const ph = t * 12 + i * 1.7, z = .9 + .25 * ((t * .15 + i * .3) % 1), x = 300 + i * 240, y = 1500 + i * 40 - (i === 1 ? 60 : 0); man(x, y, 190 * z, t, { col: COLS[i], expr: i === 1 ? 'angry' : 'o', walk: ph, look: 0, bend: .9 }); }
    title(t, -.5, 'ПЕРВАЯ', 'ОЛИМПИАДА', 240, { pa: 120, pb: 130, cb: AMBER }); chip(540, 450, 'СКОЛЬКО ВИДОВ СПОРТА?', pop(t, -.3), CREAM, 54);
    chip(220, 650, '1?', pop(t, 1.0), CREAM, 80); chip(540, 650, '5?', pop(t, 1.4), CREAM, 80); chip(860, 650, '20?', pop(t, 1.8), CREAM, 80); sub(t, -.3, E(0), 'НАЗОВИ ЧИСЛО', [1], 1830, 96); return; }
  // 1 Olympia, 776 BC by tradition
  if (t < T[2] - .1) { const d = DURS[1]; hills(t); const z = 1 + seg(t, T[1], E(1)) * .08; ctx.save(); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-540, -1200); temple(540, 1250, .9); oliveTree(120, 1350, 1, t); oliveTree(980, 1330, .9, t); ctx.restore(); floor(1250, '#C8B07A', '#A08850');
    man(330, 1650, 170, t, { col: '#F2F2F2', sash: '#3E7BC4', beard: true, expr: 'smile', arms: [2.2, -.1], look: 1 }); man(760, 1660, 160, t, { col: '#E8A23A', expr: 'o', look: -1, dir: -1 });
    chip(540, 300, 'ОЛИМПИЯ · ГРЕЦИЯ', pop(t, T[1] + .1), CREAM, 58); chip(540, 450, '776 Г. ДО Н. Э.', pop(t, T[1] + d * .4), AMBER, 70); chip(540, 580, 'ПО ПРЕДАНИЮ', pop(t, T[1] + d * .3), '#BFE4FF', 40); sub(t, T[1] + .1, E(1), 'ПЕРВЫЕ ИГРЫ', [1], 1850, 96); return; }
  // 2 the stadion: 192 m counter
  if (t < T[3] - .1) { const d = DURS[2], u = seg(t, T[2] + .3, E(2)); hills(t); track(t, 1050); const m = Math.round(192 * u);
    ctx.fillStyle = '#C8A060'; ctx.fillRect(-80, 1650, W + 160, 30); ctx.fillStyle = RED; ctx.fillRect(lerp(40, 1000, u) - 8, 1640, 16, 50);
    for (let i = 0; i < 4; i++) man(lerp(120 - i * 60, 900 - i * 110, clamp(u)), 1330 + i * 95, 150, t, { col: COLS[i], walk: t * 12 + i, expr: 'o', bend: .9, look: 1 });
    ctx.save(); ctx.translate(540, 560); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-260, -110, 520, 220, 36); ctx.fill(); ctx.strokeStyle = AMBER; ctx.lineWidth = 8; ctx.stroke(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = AMBER; ctx.font = '900 130px Montserrat'; ctx.fillText(m + ' М', 0, -10); ctx.fillStyle = CREAM; ctx.font = '900 40px Montserrat'; ctx.fillText('ДЛИНА ЗАБЕГА', 0, 75); ctx.restore();
    chip(540, 300, 'СТАДИОН', pop(t, T[2] + .1), CREAM, 64); sub(t, T[2] + .1, E(2), 'ОКОЛО 192 МЕТРОВ', [1, 2], 1850, 96); return; }
  // 3 Coroebus wins — a cook
  if (t < T[4] - .1) { const d = DURS[3], c = t > T[3] + d * .5; hills(t);
    if (!c) { track(t, 1050); const u = eo(seg(t, T[3], T[3] + d * .45)); ctx.fillStyle = CREAM; ctx.fillRect(820, 1150, 14, 500); man(lerp(300, 760, u), 1500, 200, t, { col: '#D9483B', walk: t * 12, expr: 'joy', arms: u > .9 ? [3, -3] : undefined, bend: .9 }); man(lerp(200, 560, u), 1560, 170, t, { col: '#3E7BC4', walk: t * 12 + 1, expr: 'worried', bend: .9 }); chip(540, 330, 'ПОБЕДИТЕЛЬ!', pop(t, T[3] + d * .3), AMBER, 64); }
    else { floor(1250, '#C8B07A', '#A08850'); ctx.fillStyle = '#8A6A4A'; ctx.fillRect(600, 1380, 420, 30); pot(800, 1300, .9, t); const m = man(380, 1650, 220, t, { col: '#D9483B', belt: CREAM, expr: 'joy', arms: [2.2, -.2], look: 1 }); ctx.strokeStyle = '#8A6A4A'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(m.handF[0], m.handF[1]); ctx.lineTo(m.handF[0] + 40, m.handF[1] - 120); ctx.stroke(); ctx.fillStyle = '#8A6A4A'; ctx.beginPath(); ctx.ellipse(m.handF[0] + 46, m.handF[1] - 135, 26, 18, 0, 0, TAU); ctx.fill();
      chip(540, 330, 'КОРЕБ ИЗ ЭЛИДЫ', pop(t, T[3] + d * .5), AMBER, 60); chip(780, 1000, 'ПОВАР?', pop(t, T[3] + d * .7), CREAM, 64); }
    sub(t, T[3] + .1, E(3), c ? 'ГОВОРЯТ, ПОВАР' : 'ПОБЕЖДАЕТ КОРЕБ', [1], 1850, 96); return; }
  // 4 olive wreath, not gold
  if (t < T[5] - .1) { const d = DURS[4]; hills(t); floor(1250, '#C8B07A', '#A08850'); oliveTree(150, 1300, 1, t); const hd = man(540, 1700, 260, t, { col: '#D9483B', expr: 'joy', arms: [.4, -.4], look: 0 }).head;
    const f = eo(seg(t, T[4] + .2, T[4] + d * .6)); wreath(hd[0], lerp(300, hd[1] - 40, f), 140, 1);
    ctx.save(); ctx.translate(860, 700); const k = pop(t, T[4] + .1); ctx.scale(k, k); ctx.fillStyle = '#F2B33D'; ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.fill(); ctx.strokeStyle = RED; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(90, 90); ctx.moveTo(90, -90); ctx.lineTo(-90, 90); ctx.stroke(); ctx.restore();
    chip(860, 850, 'НЕ ЗОЛОТО', pop(t, T[4] + .2), RED, 44); chip(540, 330, 'НАГРАДА', pop(t, T[4] + .1), CREAM, 64); sub(t, T[4] + .1, E(4), 'ВЕНОК ИЗ ОЛИВЫ', [2], 1850, 100); return; }
  // 5 reveal: 1
  const d = DURS[5]; sky(t, '#F2A65A', '#F8C88A', '#FFE8B8'); sun(540, 760, 260, '#FFF0C0'); floor(1450, SAND, '#C8A060'); bigNum(540, 700, '1', pop(t, T[5] + .1)); chip(540, 260, 'ОТВЕТ', pop(t, T[5]), RED, 64);
  chip(540, 1030, 'ТОЛЬКО БЕГ НА 1 СТАДИЙ', pop(t, T[5] + d * .2), AMBER, 50); wreath(540, 1400, 150, pop(t, T[5] + d * .3));
  chip(540, 1170, 'ОСТАЛЬНОЕ — ПОЗЖЕ', pop(t, T[5] + d * .38), CREAM, 44); title(t, T[5] + d * .55, 'А КАКОЕ ЧИСЛО', 'НАЗВАЛ ТЫ?', 1680, { pa: 84, pb: 104 }); sub(t, T[5] + d * .65, DUR, 'ПИШИ В КОММЕНТАХ ↓', [0], 1850, 76);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); ctx.globalAlpha = 1; vignette(.35); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(1.0, 'pop'); ev(1.4, 'pop'); ev(1.8, 'pop'); for (let i = 0; i < 12; i++) ev(.3 + i * .3, 'step'); for (let i = 0; i < 14; i++) ev(T[2] + .3 + i * .33, 'step'); ev(T[3] + DURS[3] * .45, 'correct'); ev(T[4] + DURS[4] * .6, 'ding'); ev(T[5] + .1, 'stamp'); ev(T[5] + .6, 'correct');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
