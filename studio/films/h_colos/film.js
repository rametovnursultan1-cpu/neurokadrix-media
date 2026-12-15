// History reel (voice, RU): the Colosseum — commissioned by Vespasian c. AD 70–72 on the site of Nero's Golden House (its lake), ~10 years, 80 entrance arches, 50,000+ spectators, dedicated by Titus in AD 80 with 100 days of games (Cassius Dio, Suetonius). Source: History.com. No gore.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, column, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
const STONE = '#EBD3A4', SHADE = '#B8925E', PURP = '#6A2A7A';
const EMP = { col: PURP, sash: AMBER, laurel: true, beard: true };
// facade: centre x, ground y, width, k = built fraction (0..1, bottom→top)
function colo(x, y, w, k = 1, t = 0) { const h = w * .62, tiers = 4; ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2 - 20, y - h * k - 4, w + 40, h * k + 8); ctx.clip();
  ctx.fillStyle = STONE; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2 + w * .03, y - h); ctx.lineTo(x + w / 2 - w * .03, y - h); ctx.lineTo(x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.stroke();
  const th = h / tiers; for (let r = 0; r < tiers; r++) { const yy = y - r * th; ctx.fillStyle = SHADE; ctx.fillRect(x - w / 2 + 6, yy - 10, w - 12, 10); if (r === 3) { for (let i = 0; i < 10; i++) { ctx.fillStyle = SHADE; ctx.fillRect(x - w / 2 + w * (.08 + i * .088), yy - th * .7, w * .03, th * .3); } continue; }
    const n = 8; for (let i = 0; i < n; i++) { const ax = x - w / 2 + w * (i + .5) / n, aw = w / n * .62, ah = th * .62; ctx.fillStyle = r === 0 ? '#3A2418' : '#5A3A28'; ctx.beginPath(); ctx.moveTo(ax - aw / 2, yy - 14); ctx.lineTo(ax - aw / 2, yy - ah + aw / 2); ctx.arc(ax, yy - ah + aw / 2, aw / 2, Math.PI, 0); ctx.lineTo(ax + aw / 2, yy - 14); ctx.closePath(); ctx.fill(); ctx.fillStyle = STONE; ctx.fillRect(ax + w / n / 2 - w * .012, yy - th + 10, w * .024, th - 24); } }
  ctx.restore(); }
function city(t, warm = 0) { sky(t, warm ? '#2A1A4A' : '#2A6AB0', warm ? '#C0506A' : '#7AB8E0', warm ? '#F8B060' : '#F6E2B0'); sun(820, 420, 90, '#FFF2C8'); dust(t, 25);
  ctx.fillStyle = warm ? '#8A4A5A' : '#9AA8B8'; for (let i = 0; i < 7; i++) { const x = i * 170 - 30, h = 160 + 90 * hash(i); ctx.fillRect(x, 1150 - h, 140, h); ctx.beginPath(); ctx.moveTo(x - 10, 1150 - h); ctx.lineTo(x + 70, 1150 - h - 50); ctx.lineTo(x + 150, 1150 - h); ctx.fill(); }
  ctx.fillStyle = '#2E6A3A'; for (let i = 0; i < 5; i++) { const x = 90 + i * 230; ctx.beginPath(); ctx.ellipse(x, 1060, 30, 110, 0, 0, TAU); ctx.fill(); } floor(1150, '#D8B27A', '#8A6A42'); }
function crowdTop(t, k) { ctx.save(); ctx.translate(540, 1050); for (let ring = 0; ring < 9; ring++) { const rx = 230 + ring * 38, ry = 150 + ring * 30, n = 36 + ring * 7; for (let i = 0; i < n; i++) { if (hash(i * 13 + ring * 7) > k) continue; const a = i * TAU / n + ring * .2; ctx.fillStyle = ['#D9483B', '#3E7BC4', '#F2B33D', CREAM, '#2F8A7A'][(i + ring) % 5]; ctx.beginPath(); ctx.arc(Math.cos(a) * rx, Math.sin(a) * ry - 6 * Math.abs(Math.sin(t * 6 + i)), 9, 0, TAU); ctx.fill(); } } ctx.restore(); }
function arena(t, k) { sky(t, '#1E3A6A', '#5A8AC0', '#E8C890'); ctx.save(); ctx.translate(540, 1050); ctx.fillStyle = SHADE; ctx.beginPath(); ctx.ellipse(0, 0, 600, 440, 0, 0, TAU); ctx.fill(); ctx.fillStyle = STONE; ctx.beginPath(); ctx.ellipse(0, 0, 560, 410, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = SHADE; ctx.lineWidth = 5; for (let r = 0; r < 9; r++) { ctx.beginPath(); ctx.ellipse(0, 0, 230 + r * 38, 150 + r * 30, 0, 0, TAU); ctx.stroke(); } ctx.fillStyle = '#E8C47A'; ctx.beginPath(); ctx.ellipse(0, 0, 210, 130, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); crowdTop(t, k); }
function cal(x, y, n, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = CREAM; ctx.beginPath(); ctx.roundRect(-150, -160, 300, 320, 24); ctx.fill(); ctx.fillStyle = RED; ctx.beginPath(); ctx.roundRect(-150, -160, 300, 90, [24, 24, 0, 0]); ctx.fill(); ctx.fillStyle = CREAM; ctx.font = '900 50px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ДЕНЬ', 0, -114); ctx.fillStyle = INK; ctx.font = '900 150px Montserrat'; ctx.fillText(String(n), 0, 50); ctx.restore(); }
function petals(t, t0) { for (let i = 0; i < 50; i++) { const u = t - t0 - hash(i) * 2; if (u < 0) continue; const x = (hash(i * 3) * W + 40 * Math.sin(u * 2 + i)), y = -40 + u * (220 + 120 * hash(i * 5)); if (y > H) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 3 + i); ctx.fillStyle = ['#D9483B', '#F2B33D', CREAM][i % 3]; ctx.fillRect(-10, -6, 20, 12); ctx.restore(); } }
function scene(t) {
  if (t < T[1] - .1) { city(t, 1); colo(540, 1350, 960, 1, t); petals(t, -2); floor(1350, '#C8955A', '#6A4226');
    title(t, -.5, 'СКОЛЬКО ДНЕЙ', 'ДЛИЛСЯ ПРАЗДНИК?', 290); chip(220, 1470, '1?', pop(t, .5), CREAM, 64); chip(540, 1470, '7?', pop(t, 1), CREAM, 64); chip(860, 1470, '30?', pop(t, 1.5), CREAM, 64);
    chip(540, 520, 'КОЛИЗЕЙ · ОТКРЫТИЕ', pop(t, .2), AMBER, 44); sub(t, -.3, E(0), 'НАЗОВИ ЧИСЛО', [1], 1680, 92); return; }
  if (t < T[2] - .1) { city(t); const d = DURS[1]; ctx.strokeStyle = 'rgba(80,50,30,.5)'; ctx.setLineDash([24, 18]); ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(620, 1300, 340 * eo(seg(t, T[1] + d * .4, T[1] + d * .8)), 90, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    man(220, 1640, 230, t, { ...EMP, expr: 'joy', arms: [2.2, -.2], look: 1 }); chip(620, 1300, 'ЗДЕСЬ БУДЕТ АРЕНА', pop(t, T[1] + d * .7), AMBER, 40);
    chip(540, 260, 'РИМ · ≈ 70 Г. Н. Э.', pop(t, T[1] + .1), AMBER, 52); sub(t, T[1] + .1, E(1), 'ИМПЕРАТОР ВЕСПАСИАН', [1], 1800, 84); return; }
  if (t < T[3] - .1) { city(t); const u = eio(seg(t, T[2] + .2, E(2)));
    ctx.fillStyle = '#C8A050'; ctx.fillRect(560, 760, 460, 380); ctx.fillStyle = '#E8C27A'; for (let i = 0; i < 5; i++) ctx.fillRect(590 + i * 88, 820, 40, 320); ctx.fillStyle = '#F2B33D'; ctx.beginPath(); ctx.moveTo(540, 760); ctx.lineTo(790, 620); ctx.lineTo(1040, 760); ctx.fill();
    ctx.fillStyle = '#7A5A3A'; ctx.beginPath(); ctx.ellipse(400, 1380, 360, 140, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#3E8AC4'; ctx.beginPath(); ctx.ellipse(400, 1380, 340 * (1 - .9 * u), 125 * (1 - .9 * u), 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(220,240,255,.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(400, 1380, (80 + i * 60) * (1 - .9 * u), (30 + i * 22) * (1 - .9 * u), 0, 0, TAU); ctx.stroke(); }
    chip(790, 560, 'ДВОРЕЦ НЕРОНА', pop(t, T[2] + .1), CREAM, 44); chip(400, 1160, 'ПРУД', pop(t, T[2] + .4), '#8AD0FF', 44); sub(t, T[2] + .1, E(2), 'НА МЕСТЕ ПРУДА', [2], 1780); return; }
  if (t < T[4] - .1) { city(t); const u = seg(t, T[3] + .2, E(3) + .2); colo(540, 1350, 960, eio(u), t); floor(1350, '#C8955A', '#6A4226');
    const ky = 1350 - 960 * .62 * eio(u); ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(960, 1350); ctx.lineTo(960, ky - 120); ctx.lineTo(760, ky - 120); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(780, ky - 120); ctx.lineTo(780, ky - 40); ctx.stroke(); ctx.fillStyle = STONE; ctx.fillRect(750, ky - 40, 60, 40);
    for (let i = 0; i < 3; i++) man(200 + i * 330, 1600, 130, t, { col: ['#D9483B', '#3E7BC4', '#2F8A7A'][i], expr: 'flat', walk: t * 6 + i, look: 1 });
    chip(270, 260, Math.round(lerp(70, 80, clamp(u * 1.1))) + ' Г.', pop(t, T[3] + .1), AMBER, 60); chip(780, 260, Math.round(80 * clamp(u * 1.3)) + ' АРОК', pop(t, T[3] + .1), CREAM, 52);
    sub(t, T[3] + .1, E(3), 'ПОЧТИ 10 ЛЕТ СТРОЙКИ', [1, 2], 1790, 84); return; }
  if (t < T[5] - .1) { const u = eo(seg(t, T[4] + .2, E(4) - .4)); arena(t, u); title(t, T[4] + .1, Math.round(50000 * u).toLocaleString('ru-RU') + '+', 'ЗРИТЕЛЕЙ', 300, { pa: 150, pb: 100, ca: AMBER });
    sub(t, T[4] + .1, E(4), 'ВСЕ ВЛЕЗЛИ', [1], 1720); return; }
  if (t < T[6] - .1) { city(t, 1); colo(540, 1350, 960, 1, t); floor(1350, '#C8955A', '#6A4226'); const d = DURS[5], c = seg(t, T[5] + d * .55, E(5) + .2);
    man(250, 1640, 220, t, { ...EMP, beard: false, expr: 'joy', arms: [2.7, -.3], look: 1 }); chip(250, 1240, 'ТИТ', pop(t, T[5] + .4), AMBER, 44); chip(540, 260, '80 Г. Н. Э.', pop(t, T[5] + .1), AMBER, 56);
    if (c > 0) { cal(760, 900, Math.max(1, Math.round(100 * eio(c))), pop(t, T[5] + d * .55)); petals(t, T[5] + d * .55); } if (c >= 1) title(t, E(5) + .2, '100 ДНЕЙ!', null, 520, { pa: 150, ca: AMBER });
    sub(t, T[5] + .1, E(5), 'ИГРЫ НА ОТКРЫТИИ', [0], 1800, 84); return; }
  city(t, 1); colo(540, 1350, 960, 1, t); floor(1350, '#C8955A', '#6A4226'); petals(t, T[6] - 3); cal(540, 800, 100, 1);
  const p = man(820, 1660, 200, t, { col: '#D9483B', expr: 'joy', arms: [2.6, -.2], dir: -1 }); man(260, 1660, 200, t, { col: '#3E7BC4', expr: 'o', arms: [.3, -.2], look: 1 });
  title(t, T[6], 'А КАКОЕ ЧИСЛО', 'НАЗВАЛ ТЫ?', 330, { pa: 100, pb: 120 }); sub(t, T[6] + .3, DUR, 'ПИШИ В КОММЕНТАХ ↓', [0], 1830, 80);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(.5, 'pop'); ev(1, 'pop'); ev(1.5, 'pop'); ev(T[2] + .4, 'fall'); for (let i = 0; i < 10; i++) ev(T[3] + .3 + i * .55, 'step'); ev(T[4] + .2, 'scan'); for (let i = 0; i < 10; i++) ev(T[5] + DURS[5] * .55 + i * .2, 'tick'); ev(E(5) + .2, 'correct'); ev(T[6], 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
