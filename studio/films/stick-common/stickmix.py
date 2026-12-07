"""Wordless stickman reels: cinematic piano + pads + pulse + rain + foley. usage: stickmix.py <film_dir> [mood: minor|major]"""
import json, os, sys
import numpy as np, soundfile as sf
HERE = os.path.abspath(sys.argv[1]); LIB = os.path.abspath(os.path.join(HERE, '../..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
import sfx as S
SR = S.SR
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']; EV = ev['ev']
MOOD = sys.argv[2] if len(sys.argv) > 2 else 'minor'
N = int((DUR + 2) * SR)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); amb = np.zeros((N, 2))
rng = np.random.default_rng(5)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def piano(m, d=2.4, v=.25):
    tt = S.t_(d); f = hz(m); x = sum(a * np.sin(2 * np.pi * f * k * tt * (1 + .0007 * k * k)) * np.exp(-tt * (1.2 + k * .9)) for k, a in ((1, 1), (2, .45), (3, .22), (4, .1), (5, .05)))
    return x * np.minimum(1, tt / .004) * v
def pad(ms, t, d, v=.05):
    for i, m in enumerate(ms):
        tt = S.t_(d); f = hz(m); x = sum(np.sin(2 * np.pi * f * (1 + dt) * tt + i) for dt in (-.003, 0, .004)) / 3
        x = S.lp(x + .3 * np.sin(2 * np.pi * 2 * f * tt), 1500) * np.minimum(1, tt / 1.2) * np.minimum(1, (d - tt) / 1.0); S.add(mus, x * v, t, 1, (i - 1.5) * .3)
def sub(t, v=.6, f0=45): d = 1.2; tt = S.t_(d); S.add(mus, np.sin(2 * np.pi * (f0 + 40 * np.exp(-tt * 12)) * tt) * np.exp(-tt * 2.5) * v, t, 1, 0)
def tick(t, v=.15): d = .06; S.add(mus, S.hp(S.noise(d), 6000) * S.env_exp(d, .012) * v, t, 1, .3)
PROG = {'minor': [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], 'major': [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]]}[MOOD]
BPM = 84; B = 60 / BPM; bar = 4 * B; nb = int(DUR / bar) + 1
build = sorted([e['t'] for e in EV if e['type'] == 'build'])
tb0 = build[0] if build else DUR * .55
for b in range(nb):
    t0 = .1 + b * bar; c = PROG[b % 4]; inten = 0 if t0 < tb0 else 1
    pad([c[0] - 12] + c, t0, bar + 1.2, .045 + .02 * inten)
    arp = [c[0], c[1], c[2], c[1] + 12, c[2], c[1], c[0] + 12, c[2]]
    for j, m in enumerate(arp): S.add(mus, piano(m + 12, 2.0, .16 if j % 2 == 0 else .1), t0 + j * B / 2, 1, (j % 3 - 1) * .25)
    if inten:
        for q in range(4): sub(t0 + q * B, .35 if q % 2 == 0 else .2, 50); tick(t0 + q * B + B / 2)
for e in EV:
    if e['type'] == 'end': S.add(mus, piano(PROG[0][0], 4, .3), e['t'], 1, 0); S.add(mus, piano(PROG[0][2] + 12, 4, .2), e['t'] + .02, 1, 0); sub(e['t'], .7, 40)
def swish(d=.4, lo=500, hi=3000): tt = S.t_(d); return S.norm(S.bp(S.noise(d), lo, hi) * np.sin(np.pi * tt / d) ** 1.5) * .6
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'rain': d = e['until'] - t; x = S.bp(S.noise(d), 1500, 9000) * .05 + S.lp(S.noise(d), 400) * .03; tt = S.t_(d); x *= np.minimum(1, tt / .6) * np.minimum(1, (d - tt) / .6); S.add(amb, x, t, 1, -.2); S.add(amb, x[::-1].copy(), t, 1, .2)
    elif ty == 'whoosh': S.add(fol, swish(.45, 600, 5000), t - .2, .4, 0)
    elif ty == 'tag': S.add(fol, S.click(1.6, 1), t, .2, .2)
    elif ty == 'hit': sub(t, .5, 55); S.add(fol, S.click(1.0, 1), t, .2, 0)
    elif ty == 'alarm':
        k = 0
        while t + k * .25 < e['until']: d = .12; S.add(fol, np.sign(np.sin(2 * np.pi * 1760 * S.t_(d))) * .05 * np.sin(np.pi * S.t_(d) / d), t + k * .25, 1, .3); k += 1
    elif ty == 'tap': S.add(fol, S.clack(1.2, 1), t, .4, .3)
    elif ty == 'rise': S.add(fol, swish(.6, 300, 2000), t, .3, 0)
    elif ty == 'step': S.add(fol, S.thump(1, 140), t, .25, 0); S.add(fol, S.bp(S.noise(.08), 1500, 6000) * S.env_exp(.08, .02) * .2, t, 1, 0)
    elif ty == 'clank': S.add(fol, S.clack(.7, 1), t, .5, 0); S.add(fol, S.thump(1, 90), t, .4, 0)
    elif ty == 'gun': S.add(fol, S.norm(S.hp(S.noise(.3), 600) * S.env_exp(.3, .05)) * .6, t, 1, 0)
    elif ty == 'win': sub(t, .8, 42); S.add(fol, S.norm(S.bp(S.noise(2.5), 400, 4000) * np.minimum(1, S.t_(2.5) / .3) * np.exp(-S.t_(2.5) * 1.1)) * .35, t, 1, 0)
    elif ty == 'coin': S.add(fol, piano(96 + int(rng.integers(0, 3)), .4, .18), t, 1, rng.uniform(-.4, .4))
    elif ty == 'buzz': d = .4; tt = S.t_(d); S.add(fol, S.lp(np.sign(np.sin(2 * np.pi * 120 * tt)), 700) * .12, t, 1, 0)
    elif ty == 'pop': S.add(fol, S.pop(1), t, .3, rng.uniform(-.3, .3))
out = mus * .8 + amb + fol
out = out[:int(DUR * SR)]
out = np.stack([S.limit(out[:, 0], .95), S.limit(out[:, 1], .95)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), out.astype(np.float32), SR)
print('mix ok', round(out.shape[0] / SR, 2))
