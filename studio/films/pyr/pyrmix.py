"""PastSpark pyramids mix: voice + Egyptian (hijaz) bed: drone, oud-like plucks, darbuka/frame drum, wind + foley. usage: pyrmix.py <film_dir>"""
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
rng = np.random.default_rng(11)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
vact = np.zeros(N); sil = np.ones(N)
for e in EV:
    if e['type'] == 'voice':
        x, _ = sf.read(os.path.join(HERE, 'vo', e['id'] + '.wav'))
        if x.ndim > 1: x = x.mean(1)
        x = S.hp(x, 75); x = S.compress(x / (np.abs(x).max() + 1e-9) * .9, thr=.3, ratio=2.5)
        S.add(vox, x, e['at'], .95, 0); a = int(e['at'] * SR); vact[a:a + len(x)] = 1
    if e['type'] == 'silence': sil[int(e['t'] * SR):int(e['until'] * SR)] = 0
vd = uniform_filter1d(maximum_filter1d(vact, int(.3 * SR)), int(.25 * SR))
sil = uniform_filter1d(sil, int(.08 * SR))
def ks(f, d, bright=.5):  # Karplus-Strong pluck (oud-ish)
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * (.994 + .004 * bright)
    return S.lp(out, 3500) * np.exp(-np.arange(n) / SR * 1.2)
_cache = {}
def oud(m, t, v=.18, pan=0):
    if m not in _cache: _cache[m] = ks(hz(m), 1.6)
    S.add(mus, _cache[m] * v, t, 1, pan)
def drone(m, t, d, v=.05):
    tt = S.t_(d); x = sum(a * np.sin(2 * np.pi * hz(m) * k * tt + k) for k, a in ((1, 1), (2, .45), (3, .25), (4, .1)))
    x = S.lp(x, 1200) * np.minimum(1, tt / 2) * np.minimum(1, (d - tt) / 2); S.add(mus, x * v, t, 1, 0)
def dum(t, v=.5): d = .45; tt = S.t_(d); f = 65 + 60 * np.exp(-tt * 30); S.add(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 8) * v, t, 1, 0)
def tek(t, v=.25): d = .12; S.add(mus, S.bp(S.noise(d), 1800, 6000) * S.env_exp(d, .02) * v, t, 1, rng.uniform(-.3, .3))
# hijaz on D: D Eb F# G A Bb C D
SC = [50, 51, 54, 55, 57, 58, 60, 62, 63, 66, 67, 69]
BPM = 96; B = 60 / BPM; bar = 4 * B
PAT = [(0, 'D'), (1, 't'), (1.5, 't'), (2, 'D'), (2.5, 'D'), (3, 't')]
MEL = [[7, 8, 9, 8, 7, 6, 5, 6], [4, 5, 6, 5, 4, 3, 2, 1], [7, 9, 10, 9, 8, 7, 6, 7], [5, 4, 3, 2, 3, 2, 1, 0]]
tl = next((e for e in EV if e['type'] == 'riser'), None)
b = 0; t0 = .4
while t0 + b * bar < DUR - 2:
    tb = t0 + b * bar
    if b % 4 == 0: drone(38, tb, 4 * bar + 1.5, .045); drone(45, tb, 4 * bar + 1.5, .03)
    for q, k in PAT: (dum if k == 'D' else tek)(tb + q * B, .42 if k == 'D' else .22)
    if b % 2 == 1:
        for j, s in enumerate(MEL[(b // 2) % 4]): oud(SC[s] + 12, tb + j * B / 2, .16, .2)
    else:
        for j in (0, 2): oud(SC[0], tb + j * B, .2, -.2)
    b += 1
# timelapse riser: accelerating drums + rising tone
if tl:
    a, d = tl['t'], tl['d']
    for i in range(160):
        x = a + d * (i / 160) ** .7
        if x < a + d: tek(x, .18 + .2 * i / 160)
    tt = S.t_(d); f = np.linspace(110, 440, len(tt)); S.add(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * (tt / d) ** 2 * .12, a, 1, 0)
# wind bed
d = DUR + 1; w = S.lp(S.noise(d), 500) * (0.6 + 0.4 * np.sin(2 * np.pi * .07 * S.t_(d))) * .03; S.add(amb, w, 0, 1, -.3); S.add(amb, S.lp(S.noise(d), 700) * .02, 0, 1, .3)
def swish(d=.4, lo=500, hi=3000): tt = S.t_(d); return S.norm(S.bp(S.noise(d), lo, hi) * np.sin(np.pi * tt / d) ** 1.5) * .6
def bell(m, d=1.4, v=.3):
    tt = S.t_(d); f = hz(m); return sum(a * np.sin(2 * np.pi * f * k * tt) * S.env_exp(d, tau) for k, a, tau in ((1, 1, .8), (2.76, .3, .3), (5.4, .1, .1))) * v
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'pop': S.add(fol, S.pop(1), t, .3, rng.uniform(-.4, .4))
    elif ty == 'tear': S.add(fol, S.norm(S.bp(S.noise(.6), 1200, 7000) * (np.abs(S.noise(.6)) > 1.2) * np.sin(np.pi * S.t_(.6) / .6)), t, .35, -.3)
    elif ty == 'paper': S.add(fol, swish(.8, 1500, 6000), t, .35, .2)
    elif ty == 'whoosh': S.add(fol, S.whoosh(.45, 1), t, .4, 0)
    elif ty == 'rewind': d = .6; f = np.linspace(1400, 200, int(d * SR)); S.add(fol, np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .05 * np.sin(np.pi * S.t_(d) / d), t, 1, 0)
    elif ty == 'slide': d = .6; f = np.linspace(400, 900, int(d * SR)); S.add(fol, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * S.t_(d) / d) * .18, t, 1, .2)
    elif ty == 'strike': S.add(fol, swish(.25, 1500, 6000), t, .45, 0)
    elif ty in ('ding', 'correct'): S.add(fol, bell(86), t, 1, .2); S.add(fol, bell(93, 1.2, .2), t + .08, 1, -.2)
    elif ty == 'clock': S.add(fol, S.click(.9, 1), t, .35, 0)
    elif ty == 'tick': S.add(fol, S.click(1.3, 1), t, .2, .3)
    elif ty == 'stamp': S.add(fol, S.thump(1, 80), t, .6, 0); S.add(fol, S.clack(1, 1), t, .3, 0)
    elif ty == 'buzz': d = .5; tt = S.t_(d); S.add(fol, S.lp(np.sign(np.sin(2 * np.pi * 150 * tt)), 600) * .18 * (np.sin(2 * np.pi * 8 * tt) > 0), t, 1, .2)
    elif ty == 'boom': S.add(fol, S.thump(1, 55), t, .8, 0); S.add(fol, S.lp(S.noise(.5), 300) * S.env_exp(.5, .12) * .5, t, 1, 0)
    elif ty == 'chisel': S.add(fol, S.clack(1.6, 1), t, .35, rng.uniform(-.3, .3)); S.add(fol, bell(96 + rng.integers(0, 3), .25, .08), t, 1, .1)
    elif ty == 'crack': S.add(fol, S.norm(S.hp(S.noise(.35), 800) * S.env_exp(.35, .06)) * .5, t, 1, 0); S.add(fol, S.thump(1, 70), t + .05, .6, 0)
    elif ty == 'splash': d = .9; S.add(fol, S.norm(S.bp(S.noise(d), 800, 6000) * S.env_exp(d, .25)) * .35, t, 1, .1)
    elif ty == 'rope': d = 1.2; tt = S.t_(d); S.add(fol, S.bp(S.noise(d), 300, 1500) * (0.5 + 0.5 * np.sin(2 * np.pi * 3 * tt)) * .3, t, 1, -.2)
duck = (1 - .62 * vd)[:, None]
out = (mus * .55 * duck + amb + fol * .75) * sil[:, None] + vox
m_ = vact[:len(out)] > 0
rms = lambda x: 20 * np.log10(np.sqrt((x[m_] ** 2).mean()) + 1e-9)
print('voice', round(rms(vox), 1), 'music', round(rms(mus * .55 * duck), 1), 'foley', round(rms(fol * .75), 1))
out = out[:int(DUR * SR)]
out = np.stack([S.limit(out[:, 0], .95), S.limit(out[:, 1], .95)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), out.astype(np.float32), SR)
print('mix ok', round(out.shape[0] / SR, 2))
