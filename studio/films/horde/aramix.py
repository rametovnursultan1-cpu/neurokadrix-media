"""PastSpark Pompeii mix: voice + A-minor Roman bed (pad, plucked lyre arpeggio, low pulse), wind/rumble ambience + foley. usage: titmix.py <film_dir>"""
import json, os, sys
import numpy as np, soundfile as sf
HERE = os.path.abspath(sys.argv[1]); LIB = os.path.abspath(os.path.join(HERE, '../..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
import sfx as S
from scipy.ndimage import uniform_filter1d, maximum_filter1d
SR = S.SR
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']; EV = ev['ev']
N = int((DUR + 2) * SR)
mus = np.zeros((N, 2), np.float32); fol = np.zeros((N, 2), np.float32); vox = np.zeros((N, 2), np.float32); amb = np.zeros((N, 2), np.float32)
rng = np.random.default_rng(7)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
vact = np.zeros(N, np.float32); sil = np.ones(N, np.float32)
for e in EV:
    if e['type'] == 'voice':
        x, _ = sf.read(os.path.join(HERE, 'vo', e['id'] + '.wav'))
        if x.ndim > 1: x = x.mean(1)
        x = S.hp(x, 75); x = S.compress(x / (np.abs(x).max() + 1e-9) * .9, thr=.3, ratio=2.5)
        S.add(vox, x, e['at'], .95, 0); a = int(e['at'] * SR); vact[a:a + len(x)] = 1
    if e['type'] == 'silence': sil[int(e['t'] * SR):int(e['until'] * SR)] = 0
vd = uniform_filter1d(maximum_filter1d(vact, int(.3 * SR)), int(.25 * SR))
sil = uniform_filter1d(sil, int(.08 * SR))
def ks(f, d):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
    return S.lp(out, 3000) * np.exp(-np.arange(n) / SR * 1.0)
_c = {}
def pluck(m, t, v=.15, pan=0):
    if m not in _c: _c[m] = ks(hz(m), 2.2)
    S.add(mus, _c[m] * v, t, 1, pan)
def pad(ms, t, d, v=.035):
    tt = S.t_(d); x = 0
    for m in ms:
        for det in (-.07, .07): x = x + np.sin(2 * np.pi * hz(m + det) * tt) + .3 * np.sin(2 * np.pi * 2 * hz(m + det) * tt)
    x = S.lp(x, 1400) * np.minimum(1, tt / 2.5) * np.minimum(1, (d - tt) / 2.5); S.add(mus, x * v, t, 1, 0)
def pulse(t, v=.4): d = .7; tt = S.t_(d); f = 55 + 30 * np.exp(-tt * 20); S.add(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 5) * v, t, 1, 0)
CH = [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]]  # Dm Bb C A (steppe)
BPM = 72; B = 60 / BPM; bar = 4 * B
ARP = [0, 1, 2, 1, 2, 1, 0, 2]
tl = next((e for e in EV if e['type'] == 'riser'), None)
b = 0; t0 = .3
while t0 + b * bar < DUR - 1:
    tb = t0 + b * bar; ch = CH[(b // 2) % 4]
    if b % 2 == 0: pad([m - 12 for m in ch] + [ch[0]], tb, 2 * bar + 1.2)
    if not (tl and tl['t'] - 1 < tb < tl['t'] + tl['d']):
        for j, k in enumerate(ARP): pluck(ch[k] + 12, tb + j * B / 2, .12 if j % 2 else .16, .25 * (1 if j % 2 else -1))
        pulse(tb, .35); pulse(tb + 2 * B, .22)
    b += 1
if tl:
    a, d = tl['t'], tl['d']
    for i in range(48): pulse(a + d * (i / 48) ** .8, .2 + .3 * i / 48)
    tt = S.t_(d); f = np.linspace(70, 220, len(tt)); S.add(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * (tt / d) ** 2 * .1, a, 1, 0)
    pad([38, 45, 50, 53], a, d + 1, .05)
# wind ambience
d = DUR + 1; tt = S.t_(d); sw = .55 + .45 * np.sin(2 * np.pi * tt / 9.1) * np.sin(2 * np.pi * tt / 4.3 + 1)
S.add(amb, S.bp(S.noise(d), 300, 1200) * sw * .025, 0, 1, -.4); S.add(amb, S.lp(S.noise(d), 500) * (1.1 - sw) * .03, 0, 1, .4)
def swish(d=.4, lo=500, hi=3000): tt = S.t_(d); return S.norm(S.bp(S.noise(d), lo, hi) * np.sin(np.pi * tt / d) ** 1.5) * .6
def bell(m, d=1.4, v=.3):
    tt = S.t_(d); f = hz(m); return sum(a * np.sin(2 * np.pi * f * k * tt) * S.env_exp(d, tau) for k, a, tau in ((1, 1, .8), (2.76, .3, .3), (5.4, .1, .1))) * v
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'pop': S.add(fol, S.pop(1), t, .3, rng.uniform(-.4, .4))
    elif ty == 'tear': S.add(fol, S.norm(S.bp(S.noise(.6), 1200, 7000) * (np.abs(S.noise(.6)) > 1.2) * np.sin(np.pi * S.t_(.6) / .6)), t, .35, -.3)
    elif ty in ('paper', 'paper2'): S.add(fol, swish(.5 if ty == 'paper2' else .8, 1500, 6000), t, .3 if ty == 'paper' else .12, rng.uniform(-.3, .3))
    elif ty == 'whoosh': S.add(fol, S.whoosh(.45, 1), t, .4, 0)
    elif ty == 'rewind': d = .6; f = np.linspace(1400, 200, int(d * SR)); S.add(fol, np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .05 * np.sin(np.pi * S.t_(d) / d), t, 1, 0)
    elif ty == 'slide': d = .6; f = np.linspace(400, 900, int(d * SR)); S.add(fol, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * S.t_(d) / d) * .18, t, 1, .2)
    elif ty in ('ding', 'correct'): S.add(fol, bell(86), t, 1, .2); S.add(fol, bell(93, 1.2, .2), t + .08, 1, -.2)
    elif ty == 'clock': S.add(fol, S.click(.9, 1), t, .35, 0)
    elif ty == 'tick': S.add(fol, S.click(1.3, 1), t, .18, .3)
    elif ty == 'stamp': S.add(fol, S.thump(1, 80), t, .6, 0); S.add(fol, S.clack(1, 1), t, .3, 0)
    elif ty == 'buzz': d = .5; tt = S.t_(d); S.add(fol, S.lp(np.sign(np.sin(2 * np.pi * 150 * tt)), 600) * .18 * (np.sin(2 * np.pi * 8 * tt) > 0), t, 1, .2)
    elif ty == 'boom': S.add(fol, S.thump(1, 50), t, .8, 0); S.add(fol, S.lp(S.noise(.8), 250) * S.env_exp(.8, .2) * .5, t, 1, 0)
    elif ty == 'splash': d = .9; S.add(fol, S.norm(S.bp(S.noise(d), 600, 5000) * S.env_exp(d, .25)) * .35, t, 1, .1)
    elif ty == 'rope': d = 1.2; tt = S.t_(d); S.add(fol, S.bp(S.noise(d), 300, 1500) * (0.5 + 0.5 * np.sin(2 * np.pi * 3 * tt)) * .3, t, 1, -.2)
    elif ty == 'clank': S.add(fol, S.clack(.8, 1), t, .35, rng.uniform(-.3, .3)); S.add(fol, bell(60, .3, .1), t, 1, 0)
    elif ty == 'morse': d = .07; tt = S.t_(d); S.add(fol, np.sin(2 * np.pi * 900 * tt) * .12, t, 1, .3)
    elif ty == 'bell': S.add(fol, bell(84, 1.6, .4), t, 1, -.3); S.add(fol, bell(72, 1.2, .2), t, 1, -.3)
    elif ty == 'ring': d = .8; tt = S.t_(d); S.add(fol, np.sin(2 * np.pi * 1200 * tt) * (np.sin(2 * np.pi * 20 * tt) > 0) * .08, t, 1, .2)
    elif ty == 'horn': d = 2.2; tt = S.t_(d); x = sum(np.sin(2 * np.pi * f * tt) for f in (98, 196, 147)) * np.minimum(1, tt / .2) * np.minimum(1, (d - tt) / .4); S.add(fol, S.lp(x, 900) * .12, t, 1, 0)
    elif ty == 'rumble': d = e.get('d', 2); tt = S.t_(d); x = S.lp(S.noise(d), 90) * np.minimum(1, tt / .5) * np.minimum(1, (d - tt) / .6); S.add(fol, S.norm(x) * .5, t, 1, 0)
    elif ty == 'quake': d = e.get('d', 2); tt = S.t_(d); x = S.lp(S.noise(d), 140) * (0.6 + 0.4 * np.sin(2 * np.pi * 6 * tt)) * np.minimum(1, (d - tt) / .5); S.add(fol, S.norm(x) * .55, t, 1, 0); S.add(fol, S.clack(1, 1), t + .3, .3, .2)
    elif ty == 'patter':
        d = e.get('d', 3); n = int(d * 14)
        for i in range(n): S.add(fol, S.click(1.6 + rng.uniform(-.4, .4), 1), t + rng.uniform(0, d), .07, rng.uniform(-.7, .7))
    elif ty == 'pour': d = e.get('d', 2); tt = S.t_(d); S.add(fol, S.bp(S.noise(d), 400, 2500) * np.sin(np.pi * tt / d) * .12, t, 1, .1)
    elif ty == 'waves': d = e.get('d', 4); tt = S.t_(d); S.add(fol, S.lp(S.noise(d), 700) * (.5 + .5 * np.sin(2 * np.pi * tt / 3)) * np.sin(np.pi * tt / d) * .12, t, 1, -.2)
    elif ty == 'gallop':
        d = e.get('d', 2)
        for i in range(int(d * 6)): S.add(fol, S.thump(1, 120), t + i / 6, .18, .3)
    elif ty == 'crunch': d = 1.4; x = S.lp(S.noise(d), 900) * S.env_exp(d, .5) * (np.abs(S.noise(d)) > .8); S.add(fol, S.norm(x) * .45, t, 1, 0); S.add(fol, S.thump(1, 45), t, .6, 0)
duck = (1 - .62 * vd)[:, None]
out = (mus * .9 * duck + amb + fol * .75) * sil[:, None] + vox
m_ = vact[:len(out)] > 0
rms = lambda x: 20 * np.log10(np.sqrt((x[m_] ** 2).mean()) + 1e-9)
print('voice', round(rms(vox), 1), 'music', round(rms(mus * .9 * duck), 1), 'foley', round(rms(fol * .75), 1))
out = out[:int(DUR * SR)]
out = np.stack([S.limit(out[:, 0], .95), S.limit(out[:, 1], .95)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), out.astype(np.float32), SR)
print('mix ok', round(out.shape[0] / SR, 2))
