"""Ask a Caveman mix: voice + ambient tribal bed + fire crackle + paper foley. usage: mix.py <film_dir>"""
import json, os, sys
import numpy as np, soundfile as sf
HERE = os.path.abspath(sys.argv[1]); LIB = os.path.abspath(os.path.join(HERE, '../..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
import sfx as S
from scipy.ndimage import uniform_filter1d, maximum_filter1d
SR = S.SR
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']; EV = ev['ev']
N = int((DUR + 2) * SR)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); vox = np.zeros((N, 2)); amb = np.zeros((N, 2))
rng = np.random.default_rng(7)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
vact = np.zeros(N)
for e in EV:
    if e['type'] == 'voice':
        x, _ = sf.read(os.path.join(HERE, 'vo', 'c' + e['id'] + '.wav'))
        if x.ndim > 1: x = x.mean(1)
        x = S.hp(x, 70); x = S.compress(x / (np.abs(x).max() + 1e-9) * .9, thr=.3, ratio=2.5)
        S.add(vox, x, e['at'], .95, 0); a = int(e['at'] * SR); vact[a:a + len(x)] = 1
vd = uniform_filter1d(maximum_filter1d(vact, int(.3 * SR)), int(.25 * SR))
# --- music: drone pads + frame drum + sparse flute, 4 chords x 8 s ---
def tone(f, d, harm=((1, 1), (2, .3), (3, .12))):
    tt = S.t_(d); return sum(a * np.sin(2 * np.pi * f * k * tt + k) for k, a in harm)
def pad(ms, t, d, v=.05):
    for i, m in enumerate(ms):
        tt = S.t_(d); x = (tone(hz(m), d) + tone(hz(m) * 1.004, d)) * .5
        env = np.minimum(1, tt / 2.0) * np.minimum(1, (d - tt) / 2.0); S.add(mus, S.lp(x, 1800) * env * v, t, 1, (i - 1) * .35)
def drum(t, v=.5, low=True):
    d = .5; tt = S.t_(d); f = (70 if low else 140) + 50 * np.exp(-tt * 30)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * (7 if low else 14)) + S.bp(S.noise(d), 300, 1800) * np.exp(-tt * 30) * .3
    S.add(mus, x * v, t, 1, rng.uniform(-.2, .2))
def flute(m, t, d, v=.09):
    tt = S.t_(d); f = hz(m) * (1 + .006 * np.sin(2 * np.pi * 5 * tt) * np.minimum(1, tt / .4))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .25 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    x += S.bp(S.noise(d), hz(m) * .8, hz(m) * 3) * .08
    env = np.minimum(1, tt / .15) * np.minimum(1, (d - tt) / .4); S.add(mus, x * env * v, t, 1, .25)
CH = [[45, 52, 57, 60], [43, 50, 55, 62], [41, 48, 53, 57], [43, 50, 55, 59]]
MEL = [[69, 72, 74, 72], [67, 69, 71, 67], [65, 69, 72, 69], [67, 71, 74, 71]]
t0 = .3; bar = 8.0; b = 0; BEAT = 60 / 80
while t0 + b * bar < DUR - 2:
    tb = t0 + b * bar; pad(CH[b % 4], tb, bar + 2.2)
    for q in range(int(bar / BEAT)):
        tq = tb + q * BEAT
        drum(tq, .42 if q % 4 == 0 else .2, True) if q % 2 == 0 else drum(tq + BEAT * .5, .12, False)
    if b % 2 == 1:
        for j, m in enumerate(MEL[b % 4]): flute(m, tb + 1 + j * 1.6, 1.5)
    b += 1
# --- fire crackle bed ---
d = DUR + 1; base = S.lp(S.noise(d), 600) * .015
cr = np.zeros(len(base))
for k in range(int(d * 9)):
    p = int(rng.uniform(0, d - .05) * SR); L = int(rng.uniform(.002, .012) * SR); cr[p:p + L] += rng.uniform(.05, .4) * rng.choice([-1, 1]) * np.exp(-np.arange(L) / (L / 4 + 1))
cr = S.hp(cr, 1500) * .5 + base
S.add(amb, cr, 0, 1, -.2)
# --- foley ---
def swish(d=.4, lo=500, hi=3000): tt = S.t_(d); return S.norm(S.bp(S.noise(d), lo, hi) * np.sin(np.pi * tt / d) ** 1.5) * .6
def slap(v=1):
    a = S.norm(S.hp(S.noise(.05), 2500) * S.env_exp(.05, .006)) * .8
    bdy = S.norm(S.bp(S.noise(.12), 300, 2500) * S.env_exp(.12, .03)) * .6
    th = S.thump(1, 70); n = max(len(bdy), len(th)); o = np.zeros(n); o[:len(a)] += a; o[:len(bdy)] += bdy; o[:len(th)] += th * .5; return o
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'slap': S.add(fol, slap(), t, .6, 0)
    elif ty == 'slap2': S.add(fol, slap(), t, .38, .25)
    elif ty == 'whoosh': S.add(fol, swish(.4, 800, 5000), t, .35, 0)
    elif ty == 'slide': S.add(fol, swish(.55, 400, 2500), t, .28, -.2)
    elif ty == 'pin': S.add(fol, S.click(1.4, 1), t, .25, -.3)
duck = (1 - .55 * vd)[:, None]
out = mus * .7 * duck + amb * 2.2 + fol * .8 + vox
m_ = vact[:len(out)] > 0
rms = lambda x: 20 * np.log10(np.sqrt((x[m_] ** 2).mean()) + 1e-9)
print('voice', round(rms(vox), 1), 'music', round(rms(mus * .7 * duck), 1), 'amb', round(rms(amb * 2.2), 1), 'foley', round(rms(fol * .8), 1))
out = out[:int(DUR * SR)]
out = np.stack([S.limit(out[:, 0], .95), S.limit(out[:, 1], .95)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), out.astype(np.float32), SR)
print('mix ok', round(out.shape[0] / SR, 2))
