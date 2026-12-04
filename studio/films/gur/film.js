// "Ask a Caveman" — Gur answers the internet's questions · comic-history cut paper, 16:9
const W = 1920, H = 1080, FPS = 24;
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = t => 1 - Math.pow(1 - clamp(t), 3), eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const back = (t, s = 1.7) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const vnoise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
const TAU = Math.PI * 2;
const INK = '#2B2219', PAPER = '#F1E8D2', CARD = '#F5E9C4', RED = '#C8463A', TABLE = '#7B6A57', YEL = '#F2C14E';

// ---------- assets ----------
const IMGS = {}; const load = (k, src) => new Promise(r => { const im = new Image(); im.onload = () => { IMGS[k] = im; r(); }; im.src = src; });
const ILLU = { 0: 'i12', 1: 'i1', 2: 'i2', 3: 'i3', 4: 'i4', 5: 'i5', 6: 'i6', 7: 'i7', 8: 'i8', 9: 'i9', 10: 'i10', 11: 'i11', 12: 'i12' };
let SEQ, TM, SEGS = [], MODES = [], CAPS = [], FACTS = [], TITLES = [], DUR = 60;
const GAP = .7;

const FACT = {
  20: [[/wrong/, 'EVERYTHING YOU KNOW', 'IS WRONG'], [/about you/, 'THE LAST ANSWER', 'IS ABOUT YOU']],
  0: [[/twenty thousand/, '20,000', 'YEARS AGO'], [/questions you ask/, 'YOUR TOP', 'QUESTIONS']],
  1: [[/ukraine/, 'MAMMOTH-BONE', 'HOUSES · UKRAINE'], [/eighteen thousand/, '~18,000', 'YEARS AGO'], [/caves keep/, 'CAVES', 'PRESERVE THINGS']],
  2: [[/meat was a feast/, 'MEAT', '= A FEAST'], [/we cooked/, 'THE SECRET', 'COOKING'], [/no single/, 'NO SINGLE', 'CAVEMAN DIET']],
  3: [[/one million/, '~1,000,000', 'YEARS OF FIRE'], [/pyrite/, 'FLINT + PYRITE', '= SPARKS'], [/four hundred/, '~400,000', 'YEARS AGO · ENGLAND']],
  4: [[/sixty-six/, '66,000,000', 'YEARS AGO: DINOSAURS'], [/^i lived twenty/, '20,000', 'YEARS AGO: GUR'], [/three thousand times/, 'x 3,300', 'LONGER GAP']],
  5: [[/about thirty/, 'AVERAGE 30?', 'MISLEADING'], [/sixties/, 'ADULTS OFTEN', 'REACHED 60-70+'], [/our library/, 'ELDERS', '= OUR LIBRARY']],
  6: [[/toothpicks/, 'STONE AGE', 'TOOTHPICKS'], [/thirteen thousand/, '~13,000', 'YEARS · ITALY'], [/no sugar/, 'ALMOST', 'NO SUGAR']],
  7: [[/homo sapiens/, 'HOMO SAPIENS', 'SAME SPECIES AS YOU'], [/hyoid/, 'HYOID BONE', 'NEANDERTHALS TOO']],
  8: [[/thirty-five/, '35,000+', 'YEARS · BONE FLUTE'], [/fifty-one/, '51,200+', 'YEARS · SULAWESI'], [/no phones/, 'SAME EVENINGS', 'NO PHONES']],
  9: [[/with needles/, 'BONE NEEDLES', 'WITH AN EYE'], [/take weeks/, 'ONE PARKA', '= WEEKS OF WORK']],
  10: [[/two percent/, '~2%', 'OF YOUR DNA'], [/never fully/, 'THEY NEVER', 'FULLY VANISHED']],
  11: [[/a little bigger/, 'BRAIN SIZE', 'SAME OR BIGGER'], [/better shoes/, 'YOU = ME', '+ BETTER SHOES']],
  21: [[/still coming/, 'THE STRANGEST ANSWER', 'IS STILL COMING']],
  22: [[/four questions/, '4 QUESTIONS', 'LEFT']],
  12: [[/surprised you/, 'WHICH ANSWER', 'SURPRISED YOU?'], [/subscribe/, 'SUBSCRIBE', 'COME BACK TO MY FIRE']],
};

function build() {
  let t = .5;
  for (const s of SEQ) {
    const d = TM.dur[s.id]; const S = { ...s, t0: t, t1: t + d }; SEGS.push(S);
    for (const c of TM.caps[s.id]) CAPS.push({ text: c[0], t0: t + c[1], t1: t + c[2] });
    const used = new Set();
    for (const c of TM.caps[s.id]) for (const f of (FACT[s.id] || [])) if (!used.has(f) && f[0].test(c[0].toLowerCase())) { used.add(f); FACTS.push({ t0: t + c[1], a: f[1], b: f[2], se: t + d }); }
    t += d + GAP;
  }
  DUR = t + 1.6;
  FACTS.sort((a, b) => a.t0 - b.t0); FACTS.forEach((f, i) => { f.t1 = Math.min(f.t0 + 6, f.se + .2, i + 1 < FACTS.length ? FACTS[i + 1].t0 - .1 : 1e9); });
  // layout schedule
  let qn = 0;
  for (const S of SEGS) {
    if (S.kind === 'q') S.qn = ++qn;
    let pat;
    if (S.kind === 'loop') { MODES.push({ t: S.t0 - .4, m: 'gur' }); continue; }
    if (S.kind === 'intro') pat = ['gur', 'two', 'gur', 'two', 'illu', 'gur'];
    else if (S.kind === 'outro') pat = ['two', 'gur', 'two'];
    else { const base = ['illu', 'gur', 'two', 'illu', 'two', 'gur']; const r = qn % 3; pat = ['two', ...base.slice(r), ...base.slice(0, r)]; }
    MODES.push({ t: S.t0 - .4, m: pat[0] });
    let last = S.t0, k = 1;
    for (const c of TM.caps[S.id]) {
      const cs = S.t0 + c[1];
      if (cs - last >= 8.5 && S.t1 - cs > 4.5) { MODES.push({ t: cs - .2, m: pat[k % pat.length] }); k++; last = cs; }
    }
    if (S.kind === 'outro') MODES.push({ t: S.t1 - 9, m: 'illu' });
  }
  MODES.sort((a, b) => a.t - b.t);
}
// ---------- paper texture ----------
const TEX = document.createElement('canvas'); TEX.width = 960; TEX.height = 540;
{ const c = TEX.getContext('2d'), id = c.createImageData(960, 540);
  for (let i = 0; i < 960 * 540; i++) { const x = i % 960, y = (i / 960) | 0; const v = 200 + 40 * (vnoise(x * .05 + vnoise(y * .05) * 3) * .6 + hash(i) * .4); id.data[i * 4] = v; id.data[i * 4 + 1] = v * .97; id.data[i * 4 + 2] = v * .9; id.data[i * 4 + 3] = 255; }
  c.putImageData(id, 0, 0);
  c.strokeStyle = 'rgba(120,100,70,.18)'; c.lineWidth = .7;
  for (let i = 0; i < 900; i++) { const x = hash(i) * 960, y = hash(i + 3) * 540, a = hash(i + 7) * TAU, l = 4 + hash(i + 9) * 14; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a + 1) * l, x + Math.cos(a) * l * 1.6, y + Math.sin(a) * l * 1.6); c.stroke(); }
}
// ---------- modes / panels ----------
const RECT = {
  two: { g: [40, 40, 730, 880], i: [800, 40, 1080, 880], z: 1 },
  illu: { g: [-780, 40, 730, 880], i: [40, 40, 1840, 880], z: 1 },
  gur: { g: [40, 40, 1840, 880], i: [1960, 40, 1080, 880], z: 1.34 },
};
function layout(t) {
  let i = -1; for (let k = 0; k < MODES.length; k++) if (MODES[k].t <= t) i = k;
  if (i < 0) return { g: RECT.gur.g, i: RECT.gur.i, z: RECT.gur.z, mv: 0 };
  const to = RECT[MODES[i].m], from = i > 0 ? RECT[MODES[i - 1].m] : to, p = eio(seg(t, MODES[i].t, MODES[i].t + .55));
  const L = (a, b) => a.map((v, j) => lerp(v, b[j], p));
  return { g: L(from.g, to.g), i: L(from.i, to.i), z: lerp(from.z, to.z, p), mv: p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0 };
}
function segAt(t) { let s = SEGS[0]; for (const S of SEGS) if (t >= S.t0 - GAP * .5) s = S; return s; }
function speaking(t) { for (const S of SEGS) if (t >= S.t0 && t < S.t1) { const e = TM.env[S.id]; const f = Math.floor((t - S.t0) * FPS); return e[clamp(f, 0, e.length - 1)] || 0; } return 0; }
function mouthOpen(t) { // smoothed envelope, held on twos
  const tq = Math.floor(t * 12) / 12; let v = 0, w = 0;
  for (let k = -1; k <= 1; k++) { const a = speaking(tq + k / 24), ww = k ? .5 : 1; v += a * ww; w += ww; }
  return clamp((v / w - .12) * 1.25);
}
// ---------- drawing helpers ----------
function card(x, y, w, h, fill, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  const sh = o.lift ?? 4; ctx.fillStyle = 'rgba(30,20,10,.35)'; ctx.fillRect(-w / 2 + sh * .6, -h / 2 + sh, w, h);
  ctx.fillStyle = '#FBF5E6'; ctx.fillRect(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8);
  ctx.fillStyle = fill; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h);
  if (o.dash) { ctx.setLineDash([10, 8]); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(43,34,25,.45)'; ctx.strokeRect(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18); ctx.setLineDash([]); }
  ctx.restore();
}
function txt(s, x, y, px, col, o = {}) {
  ctx.save(); const isNum = /^[~x0-9]/.test(s) && o.num !== false;
  ctx.font = isNum ? `700 ${px * 1.02}px OldStd` : `${px}px ${o.f || 'Lilita'}`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col;
  if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); ctx.fillText(s, 0, 0); } else ctx.fillText(s, x, y);
  ctx.restore();
}
function fitPx(s, maxW, px, font = 'Lilita') { ctx.font = `${px}px ${font}`; const w = ctx.measureText(s).width; return w > maxW ? px * maxW / w : px; }
function panelFrame(r) {
  const [x, y, w, h] = r;
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.strokeRect(x, y, w, h);
}
// ---------- Gur panel ----------
const FACE = { mx: 450, my: 548, eyes: [[375, 427], [522, 427]] };
function flame(x, y, s, t, k) {
  const tq = Math.floor(t * 12) / 12;
  for (const [col, sc] of [['#C8463A', 1], ['#E8813A', .7], ['#F7CE5B', .42]]) {
    const wid = 85 * s * sc, N = 4; ctx.beginPath(); ctx.moveTo(x - wid, y);
    for (let j = 0; j < N; j++) {
      const a = x - wid + 2 * wid * j / N, b = x - wid + 2 * wid * (j + 1) / N, m = (a + b) / 2;
      const hh = 190 * s * sc * (.5 + .5 * Math.sin(Math.PI * (j + .5) / N)) * (.8 + .4 * vnoise(tq * 3 + j * 2.1 + sc * 7 + k));
      const sw = (vnoise(tq * 2.2 + j * 1.3 + sc * 3) - .5) * 40 * s * sc;
      ctx.quadraticCurveTo(a + (m - a) * .1, y - hh * .6, m + sw, y - hh);
      ctx.quadraticCurveTo(b - (b - m) * .1, y - hh * .5, b, y - (j < N - 1 ? hh * .3 : 0));
    }
    ctx.quadraticCurveTo(x, y + 18 * s * sc, x - wid, y); ctx.closePath();
    ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3 * s; ctx.lineJoin = 'round'; ctx.stroke();
  }
}
function fire(x, y, s, t) {
  // glow
  const fl = .85 + .15 * vnoise(t * 6);
  const g = ctx.createRadialGradient(x, y - 40 * s, 10, x, y - 40 * s, 520 * s); g.addColorStop(0, `rgba(255,170,70,${.33 * fl})`); g.addColorStop(1, 'rgba(255,140,60,0)');
  ctx.fillStyle = g; ctx.fillRect(x - 600 * s, y - 640 * s, 1200 * s, 900 * s);
  // logs
  for (const [a, c] of [[-.25, '#6B4A33'], [.22, '#5A3D2A']]) { ctx.save(); ctx.translate(x, y + 8 * s); ctx.rotate(a); ctx.fillStyle = c; ctx.fillRect(-110 * s, -16 * s, 220 * s, 32 * s); ctx.strokeStyle = INK; ctx.lineWidth = 3 * s; ctx.strokeRect(-110 * s, -16 * s, 220 * s, 32 * s); ctx.fillStyle = '#C9A27A'; ctx.beginPath(); ctx.arc(110 * s, 0, 14 * s, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  flame(x, y, s, t, 0);
  // sparks
  for (let i = 0; i < 10; i++) { const ph = (t * .5 + hash(i)) % 1; const sx = x + (hash(i + 4) - .5) * 120 * s + Math.sin(ph * 6 + i) * 20 * s, sy = y - 80 * s - ph * 340 * s;
    ctx.fillStyle = `rgba(255,${180 + 60 * hash(i)},90,${1 - ph})`; ctx.fillRect(sx, sy, 5 * s, 5 * s); }
}
function gurPanel(r, z, t, L) {
  const [x, y, w, h] = r; if (x > W || x + w < 0) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const s = h / 880, cx = x + w / 2;
  // night sky through the cave mouth
  const sky = ctx.createLinearGradient(0, y, 0, y + h); sky.addColorStop(0, '#1B2340'); sky.addColorStop(1, '#3A3550'); ctx.fillStyle = sky; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 70; i++) { const sx = x + hash(i) * w, sy = y + hash(i + 40) * h * .6; ctx.fillStyle = `rgba(255,248,220,${.35 + .5 * vnoise(t * .7 + i)})`; ctx.fillRect(sx, sy, 3 * s, 3 * s); }
  // distant hills + rock arch (paper layers)
  ctx.fillStyle = '#4C4A5E'; ctx.beginPath(); ctx.moveTo(x, y + h * .72);
  for (let i = 0; i <= 12; i++) ctx.lineTo(x + w * i / 12, y + h * (.62 + .08 * hash(i + 90))); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.fill();
  const rock = (pts, col) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = '#E9DDC2'; ctx.lineWidth = 9 * s; ctx.strokeStyle = '#E9DDC2'; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 3 * s; ctx.strokeStyle = INK; ctx.stroke(); };
  rock([[x - 20, y - 20], [x + w + 20, y - 20], [x + w + 20, y + h * .55], [x + w - w * .08, y + h * .3], [x + w * .78, y + h * .14], [x + w * .5, y + h * .09], [x + w * .22, y + h * .15], [x + w * .07, y + h * .33], [x - 20, y + h * .6]], '#4A372B');
  rock([[x - 20, y + h * .5], [x + w * .1, y + h * .55], [x + w * .16, y + h * .8], [x + w * .12, y + h + 20], [x - 20, y + h + 20]], '#5C4433');
  rock([[x + w + 20, y + h * .45], [x + w * .9, y + h * .52], [x + w * .86, y + h * .78], [x + w * .9, y + h + 20], [x + w + 20, y + h + 20]], '#5C4433');
  ctx.fillStyle = '#6B5240'; ctx.fillRect(x, y + h * .9, w, h * .1);
  // Gur
  const im = IMGS.gur, k = (h * .95 / 1200) * z;
  const fx = cx - (w > 1200 ? w * .08 : 0), fy = y + h * (z > 1.1 ? .36 : .40);
  const sp = L.speak, nod = .012 * Math.sin(t * .9) + .018 * (sp - .3) * Math.sin(t * 2.3);
  const breathe = 1 + .006 * Math.sin(t * 1.6);
  ctx.save(); ctx.translate(fx, y + h); ctx.rotate(nod * .6); ctx.scale(breathe, breathe); ctx.translate(-fx, -(y + h));
  ctx.translate(fx - FACE.eyes[0][0] * k - 73 * k, fy - 430 * k);
  ctx.scale(k, k);
  ctx.drawImage(im, 0, 0);
  // mouth
  const o = L.mouth;
  if (o > .04) {
    const mw = 100 + 18 * o, mh = 10 + 52 * o, mx = FACE.mx, my = FACE.my + mh * .18;
    ctx.beginPath(); ctx.ellipse(mx, my, mw / 2, mh / 2, 0, 0, TAU); ctx.fillStyle = '#3B1610'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = '#F3EAD8'; ctx.fillRect(mx - mw / 2, my - mh / 2, mw, Math.max(6, mh * .26));
    ctx.fillStyle = '#B9534A'; ctx.beginPath(); ctx.ellipse(mx, my + mh * .42, mw * .3, mh * .3, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.beginPath(); ctx.ellipse(mx, my, mw / 2, mh / 2, 0, 0, TAU); ctx.stroke();
  }
  // blink
  const bp = (t + 1.3) % 4.1, bl = bp < .14 ? Math.sin(bp / .14 * Math.PI) : 0;
  if (bl > 0) for (const [ex, ey] of FACE.eyes) {
    ctx.fillStyle = 'rgb(224,172,110)'; const eh = 46 * bl;
    ctx.fillRect(ex - 44, ey - 26, 88, eh + 4);
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex - 40, ey - 24 + eh); ctx.quadraticCurveTo(ex, ey - 14 + eh, ex + 40, ey - 24 + eh); ctx.stroke();
  }
  ctx.restore();
  // firelight on him, then the fire in front
  const fl = .8 + .2 * vnoise(t * 5);
  const fxp = x + w * (w > 1200 ? .80 : .82), fyp = y + h * .985;
  ctx.globalCompositeOperation = 'soft-light';
  const g = ctx.createRadialGradient(fxp, fyp, 20, fxp, fyp, w * .9); g.addColorStop(0, `rgba(255,150,60,${.55 * fl})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.globalCompositeOperation = 'source-over';
  fire(fxp, fyp - 10 * s, s * (w > 1200 ? 1.35 : 1.1), t);
  // paper grain on the panel
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .25; ctx.drawImage(TEX, x, y, w, h); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
  panelFrame(r);
}
// ---------- illustration panel ----------
function illuPanel(r, t, S) {
  const [x, y, w, h] = r; if (x > W || x + w < 0) return;
  const key = ILLU[S.id] ?? ILLU[SEGS.filter(q => q.t0 <= t && ILLU[q.id]).slice(-1)[0]?.id ?? 0];
  const im = IMGS[key]; if (!im) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = PAPER; ctx.fillRect(x, y, w, h);
  const u = seg(t, S.t0, S.t1), dir = (S.id % 2 ? 1 : -1);
  const slap = S.t0 && t >= S.t0 - .4 ? back(seg(t, S.t0 - .4, S.t0 - .1), 1.2) : 1;
  const z = (1.04 + .07 * u) * lerp(1.08, 1, slap);
  const sc = Math.max(w / im.width, h / im.height) * z;
  const dw = im.width * sc, dh = im.height * sc;
  const px = x + (w - dw) / 2 + dir * (dw - w) * .5 * (u - .5), py = y + (h - dh) / 2 - (dh - h) * .3 * (u - .5);
  ctx.drawImage(im, px, py, dw, dh);
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .18; ctx.drawImage(TEX, x, y, w, h); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  // pinned question tag
  if (S.kind === 'q' && t > S.t0 + 3.2) {
    const k = back(seg(t, S.t0 + 3.2, S.t0 + 3.5));
    const label = S.title; ctx.font = '34px Lilita'; const tw = ctx.measureText(label).width + 150;
    ctx.save(); ctx.translate(x + 24 + tw / 2, y + 52); ctx.scale(k, k);
    card(0, 0, tw, 62, CARD, { rot: -.015 }); txt('Q' + S.qn, -tw / 2 + 42, 2, 34, RED); txt(label, 30, 2, 34, INK);
    ctx.restore();
  }
  ctx.restore();
  panelFrame(r);
}
// ---------- overlays ----------
function titleCard(t, S) {
  if (S.kind !== 'q') return;
  const a = t - S.t0; if (a < -.35 || a > 3.4) return;
  const k = back(seg(a, -.35, -.05), 1.4), out = eio(seg(a, 3.0, 3.4));
  const lift = lerp(42, 5, seg(a, -.35, -.05));
  ctx.save(); ctx.translate(W / 2, lerp(250, -250, out)); ctx.scale(lerp(1.15, 1, k), lerp(1.15, 1, k));
  const px = fitPx(S.title, 1300, 96);
  ctx.font = `${px}px Lilita`; const tw = Math.max(700, ctx.measureText(S.title).width + 120);
  card(0, 20, tw, 170, CARD, { lift, rot: -.012, dash: true });
  txt(S.title, 0, 26, px, INK);
  card(-tw / 2 + 140, -78, 250, 66, RED, { lift: lift * .7, rot: -.05 });
  txt('QUESTION ' + S.qn, -tw / 2 + 140, -76, 36, '#FBF5E6', { rot: -.05, num: false });
  ctx.restore();
}
function showTitle(t) { // the show's title on the intro
  const S = SEGS.find(q => q.kind === 'intro'); if (!S) return;
  const a = t - S.t0; if (a < -.3 || a > 4.6) return;
  const k = back(seg(a, -.3, 0), 1.5), out = eio(seg(a, 4.2, 4.6));
  ctx.save(); ctx.translate(W / 2, lerp(150, -300, out)); ctx.scale(lerp(1.08, .9, k), lerp(1.08, .9, k)); ctx.rotate(-.02);
  card(0, 0, 980, 210, YEL, { lift: lerp(40, 6, k), dash: true });
  txt('ASK A CAVEMAN', 0, -14, 118, INK);
  txt('he lived 20,000 years ago', 0, 66, 40, INK, { f: 'FellSC', num: false });
  ctx.restore();
}
function factSlip(t) {
  for (let i = 0; i < FACTS.length; i++) {
    const F = FACTS[i]; if (t < F.t0 || t > F.t1 + .35) continue;
    const k = back(seg(t, F.t0, F.t0 + .28), 1.6), out = eio(seg(t, F.t1, F.t1 + .35));
    const rot = (i % 2 ? .035 : -.03), X = 1520 + (i % 2 ? -30 : 20), Y = 250 + (i % 3) * 30;
    const p1 = fitPx(F.a, 560, /^[~x0-9]/.test(F.a) ? 92 : 70), p2 = fitPx(F.b, 560, 36, 'FellSC');
    ctx.save(); ctx.translate(lerp(X, X + 700, out), Y); ctx.scale(lerp(1.2, 1, k), lerp(1.2, 1, k));
    card(0, 0, 620, 210, '#FBF5E6', { rot, lift: lerp(38, 5, seg(t, F.t0, F.t0 + .25)), dash: true });
    ctx.rotate(rot); txt(F.a, 0, -30, p1, /^[~x0-9]/.test(F.a) ? RED : INK); txt(F.b, 0, 56, p2, INK, { f: 'FellSC', num: false });
    ctx.restore();
  }
}
function captions(t) {
  let C = null; for (const c of CAPS) if (t >= c.t0 && t < c.t1 + .15) C = c;
  if (!C) return;
  const px = fitPx(C.text, 1300, 46);
  ctx.font = `${px}px Lilita`; const w = ctx.measureText(C.text).width + 70;
  card(W / 2, 988, w, 76, CARD, { lift: 3 });
  txt(C.text, W / 2, 991, px, INK, { num: false });
}
function tracker(t) {  // 11 stones: which question we're on
  const S = segAt(t); let cur = 0; for (const q of SEGS) if (q.kind === 'q' && t >= q.t0 - .4) cur = q.qn;
  if (t < SEGS[1].t0 + 5) return;
  const n = 11, x0 = 1610, y0 = 988;
  for (let i = 0; i < n; i++) {
    const done = i < cur, now = i === cur - 1, x = x0 + i * 26;
    const pulse = now ? 1 + .12 * Math.sin(t * 5) : 1;
    ctx.beginPath(); ctx.ellipse(x, y0, 10 * pulse, 8 * pulse, 0, 0, TAU);
    ctx.fillStyle = done ? (now ? RED : INK) : '#CDBF9F'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  }
  txt(cur ? `${cur}/11` : '', x0 - 52, y0 + 1, 28, INK, { num: true });
}
// ---------- render ----------
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  const S = segAt(t), L = layout(t);
  L.speak = speaking(t); L.mouth = mouthOpen(t);
  // shake on slaps
  let sh = 0; for (const S2 of SEGS) if (S2.kind === 'q') { const a = t - (S2.t0 - .05); if (a > 0 && a < .3) sh = Math.max(sh, (1 - a / .3)); }
  for (const F of FACTS) { const a = t - (F.t0 + .25); if (a > 0 && a < .2) sh = Math.max(sh, .5 * (1 - a / .2)); }
  ctx.translate(Math.sin(t * 90) * 7 * sh, Math.cos(t * 77) * 5 * sh);
  // table + page
  ctx.fillStyle = TABLE; ctx.fillRect(-20, -20, W + 40, H + 40);
  ctx.fillStyle = PAPER; ctx.fillRect(14, 14, W - 28, H - 28);
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .35; ctx.drawImage(TEX, -20, -20, W + 40, H + 40); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  illuPanel(L.i, t, S.kind === 'loop' ? SEGS[Math.max(0, SEGS.indexOf(S) - 1)] : S);
  gurPanel(L.g, L.z, t, L);
  showTitle(t); titleCard(t, S); factSlip(t);
  captions(t); tracker(t);
  // vignette + fade in/out
  const v = ctx.createRadialGradient(W / 2, H / 2, 600, W / 2, H / 2, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,10,0,.35)'); ctx.fillStyle = v; ctx.fillRect(-20, -20, W + 40, H + 40);
  const fade = Math.max(1 - seg(t, 0, .6), seg(t, DUR - 1.2, DUR - .1));
  if (fade > 0) { ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(-20, -20, W + 40, H + 40); }
}
// ---------- sound events ----------
function events() {
  const EV = []; const ev = (t, type, x = {}) => EV.push({ t, type, ...x });
  for (const S of SEGS) ev(0, 'voice', { id: String(S.id), at: S.t0 });
  for (const S of SEGS) if (S.kind === 'q') { ev(S.t0 - .1, 'slap'); ev(S.t0 + 3.0, 'whoosh'); ev(S.t0 + 3.25, 'pin'); }
  const I = SEGS.find(q => q.kind === 'intro'); if (I) { ev(I.t0 - .05, 'slap'); ev(I.t0 + 4.2, 'whoosh'); }
  for (const F of FACTS) { ev(F.t0 + .22, 'slap2'); }
  for (let i = 1; i < MODES.length; i++) if (MODES[i].m !== MODES[i - 1].m) ev(MODES[i].t, 'slide');
  for (const S of SEGS) ev(S.t0, 'seg', { kind: S.kind, t1: S.t1 });
  return EV;
}
Promise.all([
  fetch('seq.json').then(r => r.json()).then(j => SEQ = j), fetch('timing.json').then(r => r.json()).then(j => TM = j),
  load('gur', 'img/gur_key.png'), ...Object.values(ILLU).filter((v, i, a) => a.indexOf(v) === i).map(k => load(k, `img/${k}.png`)),
  document.fonts.load('40px Lilita'), document.fonts.load('700 40px OldStd'), document.fonts.load('40px FellSC'),
]).then(() => document.fonts.ready).then(() => {
  build(); window.DUR = DUR; window.EV = events(); window.render = render;
  window.CUES = CAPS.map(c => ({ t0: c.t0, t1: c.t1, text: c.text }));
  render(0); window.READY = true;
});
