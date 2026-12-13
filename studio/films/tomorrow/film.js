// Wordless reel: count the word "TOMORROW" (answer 9) · 1 DREAMER says it at 15/20/25/30 · 2 DOER practises guitar → plays a stage at 30
import { W, H, TAU, clamp, lerp, seg, eo, eio, hash, init, ctx, C, POSE, figure, tag, caption, chip, fade, nightSky, city, road, lamp, snow, vignette, grain, spotlight, boot, qcard, phoneGlow, bubble, calendarPage, guitar, stickyNote, sofa, bed, tv, desk, chartLine } from '../stick-common/stick.js';
init(document.getElementById('c').getContext('2d'));
const S = { s1: 0, s2: 5.0, s3: 10.0, s4: 15.0, s5: 19.8, s6: 24.4, s7: 28.6 }, DUR = 33.6;
const DR = '#C08CFF', DRC = '#EBDDFF', DO = C.mint, DOC = '#D6FFEF', GOLD = C.gold, WORD = 'TOMORROW';
// every on-screen "TOMORROW" (must match the reveal): [scene, kind]
const HITS = [['15', 'bubble'], ['15', 'note on wall'], ['20', 'bubble'], ['20', 'phone'], ['25', 'bubble'], ['25', 'calendar'], ['30', 'bubble'], ['30', 'tv'], ['30', 'bubble']];
console.log('HITS', HITS.length);
function dim(a) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function ground(y = 1660, c1 = '#211E2A') { const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, c1); g.addColorStop(1, '#0B0C12'); ctx.fillStyle = g; ctx.fillRect(-60, y, W + 120, H - y + 60); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-60, y, W + 120, 5); }
function divider() { ctx.save(); ctx.globalAlpha = .3; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(540, 380); ctx.lineTo(540, 1700); ctx.stroke(); ctx.restore(); }
function big(x, y, v, col, px = 64, w = 470) { ctx.save(); ctx.font = `900 ${px}px Montserrat`; let s = px; while (ctx.measureText(v).width > w && s > 22) { s -= 2; ctx.font = `900 ${s}px Montserrat`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.fillText(v, x, y); ctx.restore(); }
function clipL(f) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); f(); ctx.restore(); }
function clipR(f) { ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); f(); ctx.restore(); }
function room(t, c = '#15131C') { ctx.fillStyle = c; ctx.fillRect(-60, -60, W + 120, H + 120); ctx.fillStyle = '#1C1925'; ctx.fillRect(-60, 1300, W + 120, 400); ground(); }
function stool(x, y = 1660) { ctx.fillStyle = '#2B3142'; ctx.fillRect(x - 60, y - 110, 120, 16); ctx.fillRect(x - 50, y - 94, 14, 94); ctx.fillRect(x + 36, y - 94, 14, 94); }
function player(x, t, s = 110, alpha = 1) { stool(x); const p = figure(x, 1660 - 75, s, POSE.strum(t), { ...B, alpha }); guitar(x + 40, 1660 - 190, s / 110, -1.1); return p; }
const A = { col: DRC, glow: DR }, B = { col: DOC, glow: DO };
function tags(k = 1, l = '1 · DREAMER', r = '2 · DOER', yl = 1150, yr = 1150) { tag(270, yl, l, DR, k); tag(810, yr, r, DO, k); }
function age(t, a, n, y = 300) { chip(540, y, 'AGE ' + n, 1, GOLD, 48); }
// S1 — AGE 15 · HOOK: bubble #1 from frame 0, note #2 on the wall
function s1(t) {
  room(t); divider(); qcard('HOW MANY TIMES WILL YOU SEE THIS WORD?', 300, 1, GOLD, 40); age(t, 0, 15, 430);
  clipL(() => { bed(270, 1560, 440); const p = figure(230, 1560 - 30 + 90, 100, POSE.lieScroll(t), A); phoneGlow(p.handF[0], p.handF[1] - 4, .7); guitar(430, 1380, .8, .35, '#7A5A8A'); ctx.save(); ctx.translate(150, 760); ctx.scale(1.35, 1.35); stickyNote(0, 0, WORD, -.08, '#FFE27A', 16); ctx.restore(); });
  bubble(300, 1060, WORD + '.', 1, DR, 44, -1);
  clipR(() => { player(800, t); });
  tags(eo(seg(t, .2, .6)), '1 · DREAMER', '2 · DOER', 1250, 1180);
  chip(540, 560, 'COUNT EVERY ONE ↓', eo(seg(t, .5, .8)), '#fff', 30);
  caption('SAME DREAM: PLAY ON A STAGE.', 1810, fade(t, 1.6, S.s2, .25), '#fff', 48);
}
// S2 — AGE 20 · dawn: 1 snoozes (bubble #3, phone #4), 2 runs + practises
function s2(t) {
  const a = S.s2; nightSky(t, '#1A1E3A', '#3A2E4A');
  clipL(() => { ctx.fillStyle = '#17141F'; ctx.fillRect(0, 0, 540, H); ctx.fillStyle = '#2A3A6A'; ctx.fillRect(60, 520, 260, 300); ctx.strokeStyle = '#2C2836'; ctx.lineWidth = 14; ctx.strokeRect(60, 520, 260, 300); ground(); bed(270, 1560, 440); figure(200, 1560 - 30 + 90, 100, POSE.sleep(t), A);
    calendarPage(445, 660, '06:00', '⏰', C.red, .7); });
  bubble(250, 1250, WORD + '.', eo(seg(t, a + .4, a + .7)) * (t < a + 2.6 ? 1 : 1 - seg(t, a + 2.6, a + 2.9)), DR, 40, -1);
  const pk = eo(seg(t, a + 2.8, a + 3.1)); if (pk > 0) { ctx.save(); ctx.globalAlpha = pk; ctx.fillStyle = 'rgba(8,9,14,.92)'; ctx.beginPath(); ctx.roundRect(70, 1180, 400, 130, 22); ctx.fill(); ctx.strokeStyle = DR; ctx.lineWidth = 3; ctx.stroke(); ctx.font = '800 26px Montserrat'; ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.textAlign = 'left'; ctx.fillText('REMINDER · GUITAR', 100, 1225); ctx.font = '900 28px Montserrat'; ctx.fillStyle = '#fff'; ctx.fillText('SNOOZED → ' + WORD, 100, 1275); ctx.restore(); }
  clipR(() => { city(t, 1660, t * 120, .7); road(t, 1660, t * 500); const p = figure(810, 1680, 110, POSE.run(t * 11), B); });
  divider(); age(t, a, 20); tags(1, '1 · DREAMER', '2 · 5 KM BEFORE CLASS', 1000, 1000);
  caption('06:00. ONE OF THEM GOT UP.', 1858, fade(t, a + .4, S.s3, .25), '#fff', 50);
}
// S3 — AGE 25: 1 on the sofa (bubble #5, calendar #6), 2 practises nightly, first gig
function s3(t) {
  const a = S.s3; room(t, '#141320'); divider(); age(t, a, 25);
  clipL(() => { calendarPage(400, 720, WORD, '?', DR, .9); sofa(270, 1660); const p = figure(260, 1660 - 75, 110, POSE.phone(t), A); phoneGlow(p.handF[0], p.handF[1] - 6, .8); });
  bubble(270, 1160, WORD + '.', eo(seg(t, a + 1.4, a + 1.7)), DR, 40, -1);
  clipR(() => { player(800, t); ctx.fillStyle = 'rgba(8,9,14,.8)'; ctx.beginPath(); ctx.roundRect(600, 560, 420, 330, 16); ctx.fill(); chip(810, 610, 'HOURS PRACTISED', 1, '#fff', 24); big(810, 720, String(Math.round(lerp(900, 3000, eio(seg(t, a + .3, S.s4 - .5))))), DO, 90, 380); chip(810, 830, 'FIRST GIG: 12 PEOPLE', eo(seg(t, a + 2.5, a + 2.8)), DO, 24); });
  tags(1, '1 · DREAMER', '2 · DOER', 1000, 1180);
  caption('EVERY NIGHT. EVEN WHEN NOBODY CAME.', 1810, fade(t, a + .4, S.s4, .25), '#fff', 42);
}
// S4 — AGE 30: TV shows #8, bubbles #7 and #9; 2 packs for a show
function s4(t) {
  const a = S.s4; room(t, '#131220'); divider(); age(t, a, 30);
  clipL(() => { tv(270, 760, 360, 220, t, '#4F8CFF', 1); ctx.save(); ctx.fillStyle = 'rgba(8,9,14,.75)'; ctx.fillRect(150, 820, 240, 46); ctx.font = '900 26px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('NEXT: ' + WORD, 270, 844); ctx.restore(); sofa(270, 1660); const p = figure(260, 1660 - 75, 110, POSE.phone(t), A); phoneGlow(p.handF[0], p.handF[1] - 6, .6); });
  const b1 = eo(seg(t, a + .4, a + .7)) * (1 - seg(t, a + 2.2, a + 2.5)), b2 = eo(seg(t, a + 2.7, a + 3.0));
  bubble(260, 1180, WORD + '.', b1, DR, 40, -1); bubble(300, 1180, '…' + WORD + '!', b2, DR, 40, -1);
  clipR(() => { const p = figure(810, 1680, 115, POSE.carry(t), B); guitar(870, 1450, .9, .25); ctx.fillStyle = 'rgba(8,9,14,.8)'; ctx.beginPath(); ctx.roundRect(600, 600, 420, 230, 16); ctx.fill(); chip(810, 660, 'TONIGHT', 1, '#fff', 26); big(810, 760, 'SOLD OUT', DO, 64, 380); });
  tags(1, '1 · DREAMER', '2 · DOER', 1000, 1230);
  caption('15 YEARS. SAME SOFA.', 1810, fade(t, a + .4, S.s5, .25), '#fff', 52);
}
// S5 — the stage: 2 plays, 1 watches from the crowd
function s5(t) {
  const a = S.s5; nightSky(t, '#0A0816', '#140E24'); spotlight(540, 0, 1250, 360, .22, '160,255,220'); spotlight(220, 0, 1250, 200, .1, '200,160,255'); spotlight(860, 0, 1250, 200, .1, '255,210,140');
  ctx.fillStyle = '#231C33'; ctx.fillRect(-60, 1250, W + 120, 70); ctx.fillStyle = '#2E2544'; ctx.fillRect(-60, 1240, W + 120, 14);
  stool(540, 1240); figure(540, 1240 - 75, 120, POSE.strum(t * 1.4), B); guitar(584, 1240 - 200, 120 / 110, -1.1);
  for (let i = 0; i < 26; i++) { const x = 20 + i * 42 + 10 * hash(i), y = 1480 + 70 * hash(i * 3) + (i % 2) * 40 - 10 * Math.abs(Math.sin(t * 6 + i)); ctx.fillStyle = '#0B0912'; ctx.beginPath(); ctx.arc(x, y, 30, 0, TAU); ctx.fill(); ctx.fillRect(x - 34, y + 24, 68, 400); }
  figure(220, 1760, 120, POSE.stand(t), { ...A, dir: 1 }); tag(220, 1290 + 40, '1 · IN THE CROWD', DR, eo(seg(t, a + 1.2, a + 1.5)));
  tag(540, 780, '2 · ON THE STAGE', DO, eo(seg(t, a + .4, a + .7))); chip(540, 300, 'AGE 30', 1, GOLD, 48);
  for (let i = 0; i < 6; i++) { const u = ((t - a) * .6 + i / 6) % 1; ctx.fillStyle = `rgba(92,242,184,${.8 * (1 - u)})`; ctx.font = '900 40px Montserrat'; ctx.fillText('♪', 600 + 60 * Math.sin(i * 2 + u * 3), 1000 - u * 400); }
  caption('SAME DREAM. DIFFERENT SIDE OF THE STAGE.', 1850, fade(t, a + .6, S.s6, .25), '#fff', 38);
}
// S6 — the answer: 9
function s6(t) {
  const a = S.s6; nightSky(t, '#07080E', '#10131F'); ground();
  qcard('HOW MANY DID YOU COUNT?', 300, eo(seg(t, a + .1, a + .4)), GOLD, 46);
  const n = Math.min(HITS.length, Math.floor(seg(t, a + .5, a + 2.6) * HITS.length + .001) + (t > a + .5 ? 1 : 0));
  big(540, 600, String(Math.max(0, Math.min(HITS.length, n))), DR, 260, 600);
  const byAge = ['15', '20', '25', '30'].map(g => [g, HITS.filter(h => h[0] === g).length]);
  byAge.forEach(([g, c], i) => chip(i < 2 ? 300 : 780, 920 + (i % 2) * 110, 'AGE ' + g + ' · ' + c + '×', eo(seg(t, a + .6 + i * .4, a + .9 + i * .4)), DR, 32));
  figure(540, 1680, 130, POSE.sad(t), A); tag(540, 1180, '1 · SAID IT ' + HITS.length + ' TIMES', DR, eo(seg(t, a + 2.6, a + 2.9)));
  caption('BUBBLES, PHONE, CALENDAR, NOTE, TV.', 1810, fade(t, a + 1.0, S.s7, .25), '#fff', 42);
}
// S7 — choice + question
function s7(t) {
  const a = S.s7; nightSky(t, '#07080E', '#0E1220'); spotlight(250, 0, 1460, 240, .1, '200,160,255'); spotlight(830, 0, 1460, 240, .1, '140,255,210');
  caption('WHICH ONE ARE YOU?', 420, eo(seg(t, a + .2, a + .6)), GOLD, 70);
  caption('DID YOU COUNT ALL 9?', 540, eo(seg(t, a + 1.3, a + 1.7)), '#fff', 46); caption('WRITE YOUR NUMBER ↓', 610, eo(seg(t, a + 1.4, a + 1.8)), '#fff', 46);
  const k = eo(seg(t, a + .3, a + .8));
  figure(250, 1450, 135, POSE.sad(t), { ...A, alpha: k }); figure(830, 1450, 135, POSE.cheer(t), { ...B, alpha: k, dir: -1 });
  tag(250, 870, 'DREAMER', DR, k); tag(830, 850, 'DOER', DO, k);
  chip(250, 770, '"LATER"', eo(seg(t, a + .6, a + 1.0)), DR, 30); chip(830, 750, 'TODAY', eo(seg(t, a + .8, a + 1.2)), DO, 30);
  chip(250, 1580, '1', k, DR, 70); chip(830, 1580, '2', k, DO, 70);
  caption('COMMENT 1 OR 2 ↓', 1740, eo(seg(t, a + 1.0, a + 1.4)), '#fff', 52);
  const fo = seg(t, DUR - .6, DUR); if (fo > 0) dim(fo);
}
function flashCut(t, x) { const u = (t - x) / .25; if (u < 0 || u > 1) return; dim(1 - Math.abs(u * 2 - 1)); }
const SC = [S.s2, S.s3, S.s4, S.s5, S.s6, S.s7];
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  if (t < S.s2) s1(t); else if (t < S.s3) s2(t); else if (t < S.s4) s3(t); else if (t < S.s5) s4(t); else if (t < S.s6) s5(t); else if (t < S.s7) s6(t); else s7(t);
  for (const x of SC) flashCut(t, x - .12);
  vignette(.35); grain(t, .04);
}
const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
ev(0, 'hit'); ev(.05, 'pop'); ev(.3, 'tag'); ev(.6, 'pop'); ev(1.6, 'hit');
ev(S.s2 + .1, 'alarm', { until: S.s2 + 2.5 }); ev(S.s2 + .4, 'pop'); ev(S.s2 + 2.8, 'pop'); for (let i = 0; i < 8; i++) ev(S.s2 + .3 + i * .55, 'step');
ev(S.s3, 'build'); ev(S.s3 + 1.4, 'pop'); ev(S.s3 + 2.5, 'tag');
ev(S.s4 + .4, 'pop'); ev(S.s4 + 2.7, 'pop'); ev(S.s4 + 1.0, 'hit');
ev(S.s5 + .2, 'win'); ev(S.s5 + .4, 'tag'); ev(S.s5 + 1.2, 'tag');
for (let i = 0; i < 9; i++) ev(S.s6 + .5 + i * (2.1 / 9), 'coin'); ev(S.s6 + .1, 'hit'); ev(S.s6 + 2.6, 'hit');
SC.forEach(x => ev(x - .12, 'whoosh'));
ev(S.s7, 'end'); ev(S.s7 + .3, 'tag'); ev(S.s7 + 1.0, 'hit'); ev(S.s7 + 1.4, 'pop');
window.DUR = DUR; window.EV = EV; window.render = render; window.SECTIONS = S;
boot(render);
