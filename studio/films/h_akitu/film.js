// Voiced Short (no interactivity, seamless loop): Babylonian New Year (Akitu, month Nisannu) — the high priest slapped the king.
// Facts (livius.org «Akitu»; ancient-origins after Jerusalem Post): festival 4–11 Nisannu (spring), king enters Esagila (Marduk's temple),
// lays down weapons, crown and sceptre; declares he has not sinned; the šešgallu strikes his cheek; tears = the god is favourable;
// king gets the insignia back and rules another year.
// New today: every voice line has TWO visual beats (A → B at mid-line), so the picture changes every ≈2 s.
import { DURS, LINES } from './data.js';
import { W, H, TAU, init, ctx, clamp, lerp, seg, eo, eio, hash, timeline, pop, sky, dust, floor, title, chip, man, AMBER, CREAM, INK, RED } from '../hist-common/hist.js';
import { rr, txt, stamp, bubble, wrapLoop, baseEvents } from '../hist-common/kit.js';
import { glow, cam, shake, GOLD } from '../xmas-common/xk.js';
init(document.getElementById('c').getContext('2d'));
const { T, DUR } = timeline(DURS, .2); const E = i => T[i] + DURS[i]; const M = i => T[i] + DURS[i] * .5;
const LAPIS = '#1F3F8F', LAPIS2 = '#14296A', BRICK = '#C98A4A', ROBE = '#8A2A6A', PRIEST = '#E8E0CC';
// ---------- props ----------
function crown(x, y, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s / 100, s / 100); // tall Mesopotamian royal cap with gold bands
  ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(42, 0); ctx.lineTo(32, -78); ctx.lineTo(-32, -78); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#B8202A'; ctx.fillRect(-40, -22, 80, 12); ctx.fillRect(-35, -58, 70, 10); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.moveTo(-10, -78); ctx.lineTo(0, -102); ctx.lineTo(10, -78); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function sceptre(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 100, s / 100); ctx.strokeStyle = '#8A5A20'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, -80); ctx.stroke(); ctx.fillStyle = GOLD; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -92, 18, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
function sword(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 100, s / 100); rr(-6, -90, 12, 110, 4, '#C8D0DA', INK, 4); rr(-24, 18, 48, 10, 4, GOLD, INK, 4); rr(-6, 28, 12, 26, 4, '#6A3A1A', null); ctx.restore(); }
// king = man + beard + royal cap; tilt rotates around the feet (for the slap); tears from the eyes
function king(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt ?? 0); const m = man(0, 0, s, t, { col: ROBE, sleeve: '#6A1A4A', sash: GOLD, belt: GOLD, beard: 1, expr: o.expr ?? 'smile', look: o.look ?? .3, dir: o.dir ?? 1, arms: o.arms, walk: o.walk, talk: o.talk });
  const hr = s * .46; if (o.crown ?? 1) crown(m.head[0], m.head[1] - hr * .6, s * .62, o.crown ?? 1);
  if (o.tears > 0) { const d = o.dir ?? 1; for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { const v = ((t * 1.3 + i * .25 + (k > 0 ? .12 : 0)) % 1); const ex = m.head[0] + d * (hr * .12 + k * hr * .36), ey = m.head[1] - hr * .05 + v * hr * 1.6; ctx.globalAlpha = o.tears * (1 - v * .6); ctx.fillStyle = '#7FD0FF'; ctx.beginPath(); ctx.moveTo(ex, ey - hr * .18); ctx.quadraticCurveTo(ex + hr * .12, ey, ex, ey + hr * .1); ctx.quadraticCurveTo(ex - hr * .12, ey, ex, ey - hr * .18); ctx.fill(); ctx.globalAlpha = 1; } }
  ctx.restore(); return m; }
function priest(x, y, s, t, o = {}) { const m = man(x, y, s, t, { col: PRIEST, sleeve: '#CFC6B0', sash: '#3A6AC4', expr: o.expr ?? 'flat', look: o.look ?? -.5, dir: o.dir ?? -1, arms: o.arms, walk: o.walk, beard: 1 });
  const hr = s * .46; ctx.fillStyle = '#F4EEDD'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(m.head[0], m.head[1] - hr * .7, hr * .85, hr * .38, 0, Math.PI, TAU); ctx.fill(); ctx.stroke(); return m; }
// glazed-brick wall (Ishtar gate style) with striding lions and dragons
function brickWall(t, y0 = 0, y1 = H, sc = 1) { ctx.fillStyle = LAPIS; ctx.fillRect(-80, y0, W + 160, y1 - y0); ctx.strokeStyle = 'rgba(0,0,30,.35)'; ctx.lineWidth = 3; for (let y = y0; y < y1; y += 46 * sc) { ctx.beginPath(); ctx.moveTo(-80, y); ctx.lineTo(W + 80, y); ctx.stroke(); for (let x = ((y / (46 * sc)) % 2) * 45 * sc - 80; x < W + 80; x += 90 * sc) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 46 * sc); ctx.stroke(); } } }
function beast(x, y, s, t, col = '#E8B840') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = '#6A4A10'; ctx.lineWidth = 3; const st = Math.sin(t * 4) * 6; ctx.beginPath(); ctx.ellipse(0, 0, 70, 28, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(72, -18, 24, 0, TAU); ctx.fill(); ctx.stroke(); for (const lx of [-45, -25, 30, 50]) { ctx.fillRect(lx + (lx > 0 ? st : -st), 18, 10, 34); } ctx.beginPath(); ctx.moveTo(-68, -6); ctx.quadraticCurveTo(-100, -40, -86, -60); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); }
function gate(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = LAPIS2; ctx.fillRect(-460, -900, 920, 900); ctx.save(); ctx.beginPath(); ctx.rect(-460, -900, 920, 900); ctx.clip(); ctx.translate(-540, -900); brickWall(t, 0, 900, .9); ctx.restore();
  for (let i = -2; i <= 2; i++) { if (i === 0) continue; beast(i * 170, -620, .9, t + i, i % 2 ? '#E8B840' : '#F2E2C0'); beast(i * 170, -300, .9, t + i * 2, i % 2 ? '#F2E2C0' : '#E8B840'); }
  ctx.fillStyle = '#0A0A1A'; ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-150, -380); ctx.arc(0, -380, 150, Math.PI, 0); ctx.lineTo(150, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 12; ctx.stroke();
  ctx.fillStyle = GOLD; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-400 + i * 100, -860, 22, 0, TAU); ctx.fill(); } ctx.restore(); }
// golden Marduk statue (simple silhouette), glow g 0..1
function marduk(x, y, s, t, g = 0) { if (g > 0) glow(x, y - s * 2.2, s * 3.2, 'rgba(255,210,90,A)', .7 * g); const m = man(x, y, s, t, { col: '#D9A441', sleeve: '#B8842A', sash: '#F2D27A', beard: 1, expr: g > .5 ? 'smile' : 'flat', look: 0, arms: [.9, -.9] }); crown(m.head[0], m.head[1] - s * .28, s * .66); ctx.strokeStyle = GOLD; ctx.lineWidth = s * .08; ctx.beginPath(); ctx.moveTo(m.handF[0], m.handF[1] - s * .6); ctx.lineTo(m.handF[0], m.handF[1] + s * .5); ctx.stroke(); }
function temple(t, z = 1, cy = 1100) { ctx.save(); cam(z, 540, cy); sky(t, '#2A1A40', '#3A2450', '#140C20'); ctx.fillStyle = '#4A3060'; for (let i = 0; i < 4; i++) { const x = 90 + i * 300; rr(x - 50, 400, 100, 1300, 10, '#5A3A70', INK, 6); } floor(1640, '#6A4A3A', '#2A1A14'); marduk(540, 1580, 260, t, .35 + .15 * Math.sin(t * 2)); ctx.restore(); dust(t, 30, '255,220,150'); }
function hookScene(t) { const [sx, sy] = shake(t, .12, 30), [sx2, sy2] = shake(t, 1.1, 22); ctx.save(); cam(1.05 + .05 * eo(seg(t, 0, 2.5)), 540, 1150, sx + sx2, sy + sy2); sky(t, '#1A2A6A', '#2A3F8F', '#0E1640'); brickWall(t, 0, 1640); floor(1640, '#7A5A3A', '#3A2A1A');
  for (let i = -1; i <= 1; i += 2) beast(540 + i * 330, 760, 1.1, t + i, i > 0 ? '#E8B840' : '#F2E2C0');
  const hit = seg(t, 0, .14), tilt = -(hit < 1 ? .25 * eo(hit) : .25 * Math.exp(-(t - .14) * 2.5) * Math.cos((t - .14) * 9));
  const capOff = seg(t, 1.1, 1.8); king(470, 1700, 300, t, { tilt, expr: t < 1.1 ? 'o' : 'worried', look: -1, crown: capOff > 0 ? 0 : 1, arms: [.3, -.3] });
  const sw = t < .14 ? lerp(2.5, 1.5, eo(t / .14)) : 1.5 - 1.2 * seg(t, .14, .7); priest(860, 1700, 290, t, { arms: [sw, .3], expr: 'angry' });
  if (capOff > 0) { const cx = lerp(470, 160, eo(capOff)), cy = lerp(1060, 1560, capOff * capOff) - Math.sin(capOff * Math.PI) * 260; ctx.save(); ctx.translate(cx, cy); ctx.rotate(-capOff * 5); crown(0, 0, 190); ctx.restore(); }
  if (t < .5) { ctx.save(); ctx.globalAlpha = 1 - seg(t, .1, .5); ctx.translate(640, 1080); ctx.fillStyle = '#FFF3A0'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = i % 2 ? 60 : 150 + 40 * seg(t, 0, .2); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore(); }
function scene(t) {
  if (t < T[1] - .1) { hookScene(t); title(t, -.3, 'ЦАРЯ —', 'ПО ЛИЦУ!', 270, { pa: 130, pb: 170 }); chip(540, 1840, 'ВАВИЛОН · НОВЫЙ ГОД', pop(t, -.3), AMBER, 52); stamp(780, 620, 'ХЛОП!', pop(t, 1.1), RED, 110, .14, CREAM); return; }
  if (t < T[2] - .1) { const b = t > M(1); // A: Ishtar gate in spring flowers · B: calendar tiles 1→8 days
    ctx.save(); cam(1 + .08 * eio(seg(t, T[1], E(1))), 540, 1100); sky(t, '#5AA0E0', '#9AD0F0', '#F0E0B0'); floor(1500, '#D8B880', '#A88050'); gate(540, 1500, .95, t);
    for (let i = 0; i < 26; i++) { const x = hash(i) * W, k = pop(t, T[1] + .1 + hash(i * 3) * 1.4); if (k <= 0) continue; ctx.fillStyle = ['#FF6A8A', '#FFD45A', '#FFFFFF'][i % 3]; ctx.beginPath(); ctx.arc(x, 1560 + hash(i * 5) * 300, 14 * k, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 7; i++) { const ph = t * 6 + i; man(lerp(-150, 1250, ((t - T[1]) * .16 + i / 7) % 1), 1820, 120, t, { col: ['#3E7BC4', '#C44A3E', '#3EA46A', '#C4A43E'][i % 4], walk: ph, expr: 'joy' }); }
    ctx.restore();
    if (b) { const n = Math.min(8, 1 + Math.floor(seg(t, M(1), E(1) - .2) * 8)); rr(110, 560, 860, 300, 30, 'rgba(18,12,20,.85)', AMBER, 6); for (let i = 0; i < 8; i++) { const k = i < n ? pop(t, M(1) + i * .22, .25) : 0; ctx.save(); ctx.translate(190 + i * 100, 690); ctx.scale(k, k); rr(-42, -52, 84, 104, 12, i < n ? GOLD : '#333', INK, 4); txt(String(i + 4), 0, 0, 52, INK); ctx.restore(); } txt('ДНИ НИСАНА', 540, 810, 44, CREAM); }
    else chip(540, 680, 'МЕСЯЦ НИСАН · ВЕСНА', pop(t, T[1] + .15), CREAM, 54);
    title(t, T[1] + .05, 'ПРАЗДНИК', 'АКИТУ', 280, { pa: 120, pb: 170 }); return; }
  if (t < T[3] - .1) { const b = t > M(2); // A: king walks to the temple, drops crown + sword at the door · B: zoom on huge Marduk, tiny king
    if (!b) { const u = seg(t, T[2], M(2)); sky(t, '#F0B060', '#E08A50', '#5A2A30'); floor(1600, '#B88A5A', '#6A4A2A'); ctx.fillStyle = BRICK; ctx.fillRect(620, 520, 520, 1080); ctx.fillStyle = '#1A0E10'; ctx.beginPath(); ctx.moveTo(700, 1600); ctx.lineTo(700, 1050); ctx.arc(840, 1050, 140, Math.PI, 0); ctx.lineTo(980, 1600); ctx.closePath(); ctx.fill(); txt('ХРАМ МАРДУКА', 850, 680, 44, INK);
      const kx = lerp(180, 640, u), dropC = seg(t, T[2] + .9, T[2] + 1.4), dropS = seg(t, T[2] + 1.3, T[2] + 1.8); king(kx, 1700, 250, t, { walk: t * 7, crown: dropC > 0 ? 0 : 1, look: 1, expr: 'flat' });
      if (dropC > 0) crown(lerp(kx - 20, 330, eo(dropC)), lerp(1070, 1650, dropC * dropC), 110); if (dropS > 0) sword(lerp(330, 460, eo(dropS)), lerp(1300, 1640, dropS * dropS), 110, lerp(0, 1.5, dropS));
      else ctx.globalAlpha = 1; }
    else { const u = seg(t, M(2), E(2)); temple(t, 1 + .35 * eio(u), 1150); king(540, 1760, 120, t, { crown: 0, look: 0, expr: 'worried', walk: t * 6 }); chip(540, 1860, 'ОДИН', pop(t, M(2) + .1), CREAM, 54); }
    title(t, T[2] + .05, 'БЕЗ КОРОНЫ', 'И ОРУЖИЯ', 280, { pa: 120, pb: 130 }); return; }
  if (t < T[4] - .1) { const b = t > M(3); temple(t, 1.05, 1150); // A: crown + sceptre float from king to priest · B: oath bubble
    const u = seg(t, T[3] + .2, M(3)); king(330, 1720, 260, t, { crown: 0, look: 1, expr: b ? 'worried' : 'o', arms: b ? [3.0 + Math.sin(t * 3) * .08, -.2] : [.6, -.2], talk: b ? Math.abs(Math.sin(t * 10)) : 0 });
    priest(800, 1720, 260, t, { arms: [.9, -.3], look: -1 });
    const px = 700, py = 1480; crown(lerp(300, px, eo(u)), lerp(1300, py, eo(u)) - Math.sin(u * Math.PI) * 200, 120); sceptre(lerp(420, px + 90, eo(seg(t, T[3] + .5, M(3)))), lerp(1400, py + 70, eo(seg(t, T[3] + .5, M(3)))), 120, .3);
    if (b) bubble(380, 860, -1, pop(t, M(3)), 'Я НЕ ГРЕШИЛ!', INK, 64);
    title(t, T[3] + .05, 'ЖРЕЦ ЗАБИРАЕТ', 'ЗНАКИ ВЛАСТИ', 280, { pa: 100, pb: 110 }); return; }
  if (t < T[5] - .1) { const hitT = M(4) + .1, b = t > hitT; const [sx, sy] = shake(t, hitT, 34); // A: wind-up, camera pushes in · B: impact
    ctx.save(); cam(1.1 + .35 * eio(seg(t, T[4], hitT)), 600, 1150, sx, sy); temple(t, 1, 1150);
    const tilt = b ? -(.32 * Math.exp(-(t - hitT) * 2) * Math.cos((t - hitT) * 8) + .1) : 0; king(430, 1720, 280, t, { crown: 0, look: 1, expr: b ? 'worried' : 'o', tilt });
    const sw = b ? 1.5 - 1.2 * seg(t, hitT, hitT + .6) : lerp(-.3, -2.6, eio(seg(t, T[4], hitT - .15))) ; priest(820, 1720, 280, t, { arms: [sw, .2], expr: 'angry', look: -1 });
    if (b && t < hitT + .5) { ctx.save(); ctx.globalAlpha = 1 - seg(t, hitT + .1, hitT + .5); ctx.translate(560, 1080); ctx.fillStyle = '#FFF3A0'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = i % 2 ? 70 : 190; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.restore(); if (b) stamp(540, 700, 'ХЛЕСЬ!', pop(t, hitT), RED, 140, -.12, CREAM);
    title(t, T[4] + .05, 'СО ВСЕЙ', 'СИЛЫ', 280, { pa: 130, pb: 170 }); return; }
  if (t < T[6] - .1) { const b = t > M(5); // A: huge close-up, tears roll · B: statue lights up, sun rises, «удачный год»
    if (!b) { ctx.save(); cam(2.2 + .2 * eio(seg(t, T[5], M(5))), 540, 1180); sky(t, '#2A1A40', '#3A2450', '#140C20'); king(540, 1700, 300, t, { crown: 0, look: 0, expr: 'o', tears: seg(t, T[5] + .3, T[5] + .9) }); ctx.restore(); chip(540, 1680, 'СЛЁЗЫ = ХОРОШИЙ ЗНАК', pop(t, T[5] + .9), '#7FD0FF', 50); }
    else { const u = seg(t, M(5), E(5)); sky(t, lerp(0, 1, u) > .5 ? '#F0A050' : '#3A2450', '#F0C070', '#5A2A30'); glow(540, 1000, 900, 'rgba(255,220,120,A)', .6 * u); floor(1640, '#6A4A3A', '#2A1A14'); marduk(540, 1600, 300, t, u); king(220, 1750, 150, t, { crown: 0, tears: .6, expr: 'smile', look: 1 }); priest(880, 1750, 150, t, { look: -1, expr: 'smile' });
      for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + t * .4; ctx.strokeStyle = `rgba(255,230,150,${.5 * u})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(540 + Math.cos(a) * 420, 900 + Math.sin(a) * 420); ctx.lineTo(540 + Math.cos(a) * 520, 900 + Math.sin(a) * 520); ctx.stroke(); }
      stamp(540, 1880, 'ГОД БУДЕТ УДАЧНЫМ', pop(t, M(5) + .6), GOLD, 64, -.05, INK); }
    title(t, T[5] + .05, 'НУЖНЫ', 'СЛЁЗЫ', 280, { pa: 130, pb: 170 }); return; }
  // ending: A: crown goes back on, crowd cheers · B: back at the blue wall (same as the hook) → loop
  const b = t > M(6); if (!b) { const u = seg(t, T[6], M(6)); sky(t, '#F0B060', '#F0C880', '#8A5A3A'); floor(1640, '#B88A5A', '#6A4A2A');
    for (let i = 0; i < 9; i++) man(80 + i * 115, 1900, 110, t, { col: ['#3E7BC4', '#C44A3E', '#3EA46A'][i % 3], expr: 'joy', arms: [-2.6 + Math.sin(t * 8 + i) * .3, -.2] });
    king(540, 1640, 280, t, { crown: 0, expr: 'joy', look: 0 }); crown(540, lerp(500, 1036, eo(u)), 172); }
  else { const u = seg(t, M(6), E(6)); ctx.save(); cam(1.05, 540, 1150); sky(t, '#1A2A6A', '#2A3F8F', '#0E1640'); brickWall(t, 0, 1640); floor(1640, '#7A5A3A', '#3A2A1A'); for (let i = -1; i <= 1; i += 2) beast(540 + i * 330, 760, 1.1, t + i, i > 0 ? '#E8B840' : '#F2E2C0');
    king(470, 1700, 300, t, { expr: 'smile', look: -1, arms: [.3, -.3] }); priest(860, 1700, 290, t, { arms: [lerp(.3, 2.5, eio(u)), .3], expr: 'angry' }); ctx.restore(); chip(540, 1840, 'ВАВИЛОН · НОВЫЙ ГОД', pop(t, M(6)), AMBER, 52); title(t, M(6), 'ЦАРЯ —', 'ПО ЛИЦУ!', 270, { pa: 130, pb: 170 }); return; }
  title(t, T[6] + .05, 'ЕЩЁ ГОД', 'У ВЛАСТИ', 280, { pa: 130, pb: 140 });
}
const { EV, ev } = baseEvents(LINES, T);
ev(0, 'strike'); ev(.02, 'stamp'); ev(1.1, 'whoosh'); ev(1.12, 'stamp'); for (let i = 0; i < 8; i++) ev(M(1) + i * .22, 'tick'); for (let i = 0; i < 6; i++) ev(T[2] + i * .4, 'step');
ev(T[2] + 1.0, 'fall'); ev(T[2] + 1.45, 'fall'); ev(T[3] + .3, 'whoosh'); ev(M(3), 'pop'); ev(M(4) + .1, 'strike'); ev(M(4) + .12, 'stamp'); ev(M(5), 'ding'); ev(M(5) + .6, 'stamp'); ev(T[6] + .6, 'ding'); ev(M(6) + .3, 'whoosh');
EV.sort((a, b) => a.t - b.t);
const render = wrapLoop(scene, T, DUR); window.DUR = DUR; window.EV = EV; window.render = render;
Promise.all([document.fonts.load('900 60px Montserrat')]).then(() => document.fonts.ready).then(() => { render(0); window.READY = true; });
