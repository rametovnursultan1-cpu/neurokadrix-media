// History reel (voice, RU): the first coins — Lydia, 2nd half of 7th c. BC, electrum stamped with a lion; Croesus: pure gold + silver. Source: World History Encyclopedia.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, sun, dust, floor, vignette, title, sub, chip, man, column, temple, coin, boot, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS); const E = i => T[i] + DURS[i];
function bazaar(t) { sky(t, '#123A44', '#2F7A73', '#E8B46A'); sun(860, 520, 90, '#FFE7A8'); dust(t, 25);
  for (let i = 0; i < 4; i++) { const x = 40 + i * 270; ctx.fillStyle = ['#D9483B', '#F2B33D', '#3E7BC4', '#6A3E7A'][i]; ctx.beginPath(); ctx.moveTo(x, 900); ctx.lineTo(x + 240, 900); ctx.lineTo(x + 210, 980); ctx.lineTo(x + 30, 980); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#5A3A22'; ctx.fillRect(x + 30, 980, 14, 420); ctx.fillRect(x + 196, 980, 14, 420); }
  floor(1380, '#C9955D', '#6A4226'); }
function scales(x, y, tilt) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -380); ctx.stroke(); ctx.rotate(tilt); ctx.strokeStyle = '#E0A040'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-230, -380); ctx.lineTo(230, -380); ctx.stroke();
  for (const sx of [-230, 230]) { ctx.save(); ctx.translate(sx, -380); ctx.rotate(-tilt); ctx.strokeStyle = '#E0A040'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, 130); ctx.moveTo(0, 0); ctx.lineTo(70, 130); ctx.stroke(); ctx.fillStyle = '#E0A040'; ctx.beginPath(); ctx.ellipse(0, 135, 90, 18, 0, 0, Math.PI); ctx.fill(); ctx.strokeStyle = '#D8DDE6'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(0, 115, 34, 14, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { sky(t, '#1A0E2A', '#6A2A4A', '#E07A4A'); dust(t, 40); const r = 280 + 10 * Math.sin(t * 3); coin(540, 860, r, 1, '#F2B33D', { lion: true, flip: t * 1.2 });
    title(t, -.5, 'СКОЛЬКО ЛЕТ', 'ПЕРВОЙ МОНЕТЕ?', 300); chip(300, 1260, '100?', pop(t, .5), CREAM, 56); chip(780, 1260, '1 000?', pop(t, 1.2), CREAM, 56); sub(t, .3, E(0), 'НАЗОВИ ЧИСЛО', [1], 1560); return; }
  if (t < T[2] - .1) { bazaar(t); const tilt = .2 * Math.sin(t * 2.5); scales(540, 1400, tilt);
    man(200, 1600, 200, t, { col: '#D9483B', expr: 'angry', arms: [1.4, -.2], look: 1 }); man(880, 1600, 200, t, { col: '#3E7BC4', expr: 'angry', arms: [1.4, -.2], look: 1, dir: -1, beard: true });
    chip(540, 300, 'ДО МОНЕТ', pop(t, T[1] + .1)); sub(t, T[1] + .1, E(1), 'ВЗВЕШИВАЛИ И СПОРИЛИ', [0], 1760); return; }
  if (t < T[3] - .1) { sky(t, '#1E2A50', '#5A4A8A', '#E89A6A'); sun(540, 560, 110); dust(t, 30); temple(540, 1380, .95, '#F1DDB4', '#C9A97A'); floor(1380, '#B98A5A', '#5A3A22');
    man(540, 1640, 220, t, { col: '#2F8A7A', sash: '#F2B33D', expr: 'joy', arms: [2.6, -.2] }); if (t > T[2] + DURS[2] * .5) title(t, T[2] + DURS[2] * .5, '!', null, 820, { pa: 230, ca: AMBER });
    chip(540, 260, 'ЛИДИЯ · СЕЙЧАС ТУРЦИЯ', pop(t, T[2] + .1)); sub(t, T[2] + .1, E(2), 'ПРИДУМАЛИ ХИТРОСТЬ', [1], 1780); return; }
  if (t < T[4] - .1) { sky(t, '#1A0E1A', '#4A2A2A', '#8A4A2A'); const g = ctx.createRadialGradient(540, 1100, 20, 540, 1100, 600); g.addColorStop(0, 'rgba(255,170,80,.5)'); g.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1200); floor(1380, '#3A2A22', '#1A120E');
    ctx.fillStyle = '#5A5A66'; ctx.fillRect(380, 1180, 320, 200); ctx.fillRect(330, 1150, 420, 50); const hit = (t - T[3]) % 1.1, down = hit < .14;
    coin(540, 1130, 95, 1, '#E8C76A', { lion: t > T[3] + .9 });
    ctx.save(); ctx.translate(760, down ? 920 : 760 - 60 * Math.sin(hit * 3)); ctx.rotate(down ? 0 : -.4); ctx.fillStyle = '#6A3E1E'; ctx.fillRect(-12, -40, 24, 260); ctx.fillStyle = '#8A8A94'; ctx.fillRect(-80, -80, 160, 80); ctx.restore();
    if (down) { ctx.fillStyle = AMBER; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ctx.fillRect(540 + Math.cos(a) * 160, 1130 + Math.sin(a) * 60, 10, 10); } }
    title(t, T[3] + .2, 'ЗОЛОТО + СЕРЕБРО', 'ПЕЧАТЬ = ВЕС ВЕРНЫЙ', 380, { pa: 80, pb: 72 }); sub(t, T[3] + .1, E(3), 'ПЕЧАТЬ СО ЛЬВОМ', [2], 1640); return; }
  if (t < T[5] - .1) { sky(t, '#2A0E3A', '#7A2A5A', '#F2A65A'); sun(540, 700, 160, '#FFE3A0'); dust(t, 50);
    for (let i = 0; i < 26; i++) coin(160 + (i % 9) * 95 + (Math.floor(i / 9) % 2) * 45, 1430 - Math.floor(i / 9) * 50, 52, 1, i % 3 ? '#F2B33D' : '#D8DDE6');
    const p = man(540, 1380, 230, t, { col: '#6A2A7A', sash: '#F2B33D', laurel: true, beard: true, expr: 'joy', arms: [2.7, -.3] }); coin(p.handF[0], p.handF[1] - 40, 70, 1, '#F2B33D');
    title(t, T[4] + DURS[4] * .45, 'БОГАТ,', 'КАК КРЁЗ', 330, { pa: 120, pb: 130 }); sub(t, T[4] + .1, E(4), 'ЧИСТОЕ ЗОЛОТО', [1], 1700); return; }
  if (t < T[6] - .1) { sky(t, '#0E1430', '#26305A', '#3A4A7A'); dust(t, 60, '200,220,255'); const u = eo(seg(t, T[5] + .3, T[5] + 3));
    ctx.strokeStyle = 'rgba(255,243,220,.3)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(120, 1150); ctx.lineTo(960, 1150); ctx.stroke(); ctx.strokeStyle = AMBER; ctx.beginPath(); ctx.moveTo(120, 1150); ctx.lineTo(lerp(120, 960, u), 1150); ctx.stroke(); coin(120, 1150, 50, 1, '#E8C76A', { lion: true }); chip(120, 1260, 'VII ВЕК ДО Н. Э.', 1, AMBER, 32);
    if (u >= 1) { ctx.fillStyle = '#2B3346'; ctx.beginPath(); ctx.roundRect(920, 1080, 80, 140, 14); ctx.fill(); ctx.fillStyle = '#7FE0B0'; ctx.fillRect(932, 1094, 56, 110); chip(900, 1290, '2026', 1, '#7FE0B0', 32); }
    title(t, T[5] + .1, Math.round(2600 * u).toLocaleString('ru-RU') + '+', 'ЛЕТ', 620, { pa: 210, pb: 120, ca: AMBER, cb: CREAM }); sub(t, T[5] + .1, E(5), 'ПЕРВЫМ МОНЕТАМ', [1], 1600); return; }
  bazaar(t); man(300, 1600, 210, t, { col: '#D9483B', expr: 'smile', arms: [.3, -.2] }); const p = man(780, 1600, 210, t, { col: '#3E7BC4', expr: 'joy', arms: [2.5, -.2], dir: -1 }); coin(p.handF[0], p.handF[1] - 30, 50, 1);
  title(t, T[6], 'А КАКОЕ ЧИСЛО', 'НАЗВАЛ ТЫ?', 360, { pa: 100, pb: 120 }); sub(t, T[6] + .3, DUR, 'ПИШИ В КОММЕНТАХ ↓', [0], 1780, 84);
}
function render(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; scene(t); vignette(.4); for (let i = 1; i < T.length; i++) { const u = (t - (T[i] - .2)) / .25; if (u > 0 && u < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - Math.abs(u * 2 - 1)})`; ctx.fillRect(0, 0, W, H); } } const fo = seg(t, DUR - .5, DUR); if (fo > 0) { ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); } }
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
LINES.forEach((_, i) => { ev(0, 'voice', { id: String(i), at: T[i] }); if (i) ev(T[i] - .25, 'whoosh'); ev(T[i] + .2, 'pop'); });
ev(.05, 'stamp'); ev(.5, 'pop'); ev(1.2, 'pop'); ev(T[1] + 1, 'buzz'); ev(T[2] + DURS[2] * .5, 'ding'); for (let i = 0; i < 5; i++) ev(T[3] + i * 1.1, 'strike'); ev(T[4] + DURS[4] * .45, 'correct'); ev(T[5] + 3, 'stamp'); ev(T[6], 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; boot(render);
