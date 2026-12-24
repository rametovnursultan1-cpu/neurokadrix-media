"""Shared mixer for the psy reels: cool-jazz bed + foley + voice. usage: psymix.py <film_dir> [key]"""
import json, os, sys
import numpy as np, soundfile as sf
HERE = os.path.abspath(sys.argv[1]); LIB = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
sys.path.insert(0, os.path.join(LIB, 'core', 'audio'))
import sfx as S, pluck as P
from scipy.ndimage import uniform_filter1d, maximum_filter1d
SR = S.SR
ev = json.load(open(os.path.join(HERE, 'events.json'))); DUR = ev['dur']; EV = ev['ev']
KEY = int(sys.argv[2]) if len(sys.argv) > 2 else 0
MODE = sys.argv[3] if len(sys.argv) > 3 else 'jazz'
N = int((DUR + 2) * SR)
mus = np.zeros((N, 2)); fol = np.zeros((N, 2)); vox = np.zeros((N, 2)); tun = np.zeros((N, 2)); tmask = np.zeros(N)
rng = np.random.default_rng(4)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
vact = np.zeros(N); sil = np.ones(N)
for e in EV:
    if e['type'] == 'voice':
        x, _ = sf.read(os.path.join(HERE, 'vo', e['id'] + '.wav'))
        if x.ndim > 1: x = x.mean(1)
        x = S.hp(x, 80); x = S.compress(x / (np.abs(x).max() + 1e-9) * .9, thr=.3, ratio=2.5)
        S.add(vox, x, e['at'], .95, 0); a = int(e['at'] * SR); vact[a:a + len(x)] = 1
    if e['type'] == 'silence': sil[int(e['t'] * SR):int(e['until'] * SR)] = 0
vd = uniform_filter1d(maximum_filter1d(vact, int(.25 * SR)), int(.15 * SR))
sil = uniform_filter1d(sil, int(.05 * SR))

def vibe(m, d=2.0, v=.6):
    f = hz(m); tt = S.t_(d)
    x = sum(a * np.sin(2 * np.pi * f * k * tt) * S.env_exp(d, tau) for k, a, tau in [(1, 1, .8), (3.98, .25, .22), (9.9, .07, .07)])
    return x * (1 + .25 * np.sin(2 * np.pi * 5.5 * tt)) * v
def chord(ms, t, d=1.8, v=.25): [S.add(mus, vibe(m + KEY, d, v), t + i * .015, 1, (i - 2) * .1) for i, m in enumerate(ms)]
def bass(m, t, v=.75): S.add(mus, P.pluck('upright_bass_pizz', m + KEY, 1.0, vel=v), t, .8, .05)
def brush(t, v=.5): d = .15; x = S.bp(S.noise(d), 2500, 9000) * np.minimum(1, S.t_(d) / .03) * S.env_exp(d, .05); S.add(mus, x, t, .09 * v, -.25)
def snap(t, v=.6): d = .06; x = S.bp(S.noise(d), 1500, 4200) * S.env_exp(d, .008); S.add(mus, S.norm(x) * v * .4, t, 1, .35)
B = .5
prog = [([53, 57, 60, 64], [41, 45, 48, 52]), ([52, 55, 59, 62], [40, 43, 47, 50]), ([50, 53, 57, 60, 64], [38, 41, 45, 48]), ([55, 59, 62, 65], [43, 47, 50, 53])]
def saw(f, d):
    tt = S.t_(d); return sum(np.sin(2 * np.pi * f * k * tt + k) / k for k in range(1, 9))
def pad(ms, t, d, v=.07):
    for i, m in enumerate(ms):
        f = hz(m + KEY); x = (saw(f, d) + saw(f * 1.006, d)) * .5; x = S.lp(x, 1400)
        tt = S.t_(d); env = np.minimum(1, tt / .6) * np.minimum(1, (d - tt) / .8); S.add(mus, x * env * v, t, 1, (i - 1.5) * .3)
def sbass(m, t, d=.22, v=.5):
    f = hz(m + KEY); tt = S.t_(d); x = S.lp(saw(f, d), 500) * np.exp(-tt * 6); S.add(mus, x * v, t, 1, 0)
def hat(t, v=.3): d = .05; S.add(mus, S.hp(S.noise(d), 7000) * S.env_exp(d, .01) * v, t, 1, .3)
def kick(t, v=.8): d = .3; tt = S.t_(d); S.add(mus, np.sin(2 * np.pi * (50 + 90 * np.exp(-tt * 25)) * tt) * np.exp(-tt * 9) * v, t, 1, 0)
t0 = .2; bar = 4 * B; b = 0
if MODE == 'synth':
    sp = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 60], [55, 59, 62, 67]]
    while t0 + b * bar < DUR - 1.2:
        tb = t0 + b * bar; c = sp[b % 4]
        pad(c, tb, bar + .3)
        for i in range(8): sbass(c[0] - 24, tb + i * B / 2, .2, .3 if i % 2 == 0 else .2)
        for i in range(8): hat(tb + i * B / 2 + B / 4, .25)
        for q in range(4): kick(tb + q * B, .55 if q % 2 == 0 else .35)
        b += 1
    pad([57, 64, 69, 72], DUR - 2.2, 3.0, .14)
if MODE == 'xmas':  # festive waltz: celesta melody, pizz bass, soft chords, sleigh bells (original tune)
    WB = .42; wbar = 3 * WB
    def cel(m, t, v=.5, d=1.4):
        f = hz(m + KEY); tt = S.t_(d); x = (np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * f * 4 * tt) * np.exp(-tt * 9) + .12 * np.sin(2 * np.pi * f * 2.76 * tt)) * S.env_exp(d, .45); S.add(mus, x * v, t, .55, rng.uniform(-.3, .3))
    def jingle(t, v=.5):
        d = .18; x = S.hp(S.noise(d), 6500) * S.env_exp(d, .05) * (1 + .6 * np.sin(2 * np.pi * 38 * S.t_(d))); S.add(mus, x * v * .25, t, 1, .25)
    xp = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]]
    mel = [[76, 79, 84], [81, 76, 72], [77, 81, 84], [83, 79, 74], [76, 79, 84], [84, 81, 76], [77, 74, 71], [72, 76, 79]]
    while t0 + b * wbar < DUR - 1.4:
        tb = t0 + b * wbar; c = xp[b % 4]
        bass(c[0] - 12, tb, .7)
        for q in (1, 2): chord(c[1:], tb + q * WB, .5, .09)
        for q, m in enumerate(mel[b % 8]): cel(m, tb + q * WB, .38 if q else .48)
        for q in range(6): jingle(tb + q * WB / 2, .9 if q % 2 == 0 else .5)
        b += 1
    for i, m in enumerate([72, 76, 79, 84, 88]): cel(m, DUR - 1.8 + i * .07, .45, 2.2)
    chord([48, 52, 55, 60], DUR - 1.8, 2.5, .2); bass(36, DUR - 1.8, .9)
while MODE == 'jazz' and t0 + b * bar < DUR - 1.2:
    tb = t0 + b * bar; c, walk = prog[b % 4]
    chord(c, tb + .05, 1.6, .22); chord(c, tb + 2.5 * B, .7, .12)
    for q in range(4): bass(walk[q], tb + q * B)
    for i in range(8): brush(tb + (i // 2) * B + (i % 2) * B * .6, .6 if i % 2 == 0 else .35)
    for q in (1, 3): snap(tb + q * B)
    b += 1
if MODE == 'jazz': chord([48, 52, 55, 59, 62], DUR - 1.6, 2.5, .3); bass(36, DUR - 1.6, .9)

def swish(d=.4, lo=500, hi=3000): tt = S.t_(d); return S.norm(S.bp(S.noise(d), lo, hi) * np.sin(np.pi * tt / d) ** 1.5) * .6
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'pop': S.add(fol, S.pop(1), t, .32, rng.uniform(-.4, .4))
    elif ty == 'wipe': S.add(fol, swish(.42), t, .55, -.3)
    elif ty == 'iris': d = .45; tt = S.t_(d); S.add(fol, S.norm(S.bp(S.noise(d), 1500, 7000) * (tt / d) ** 2) * .5, t, 1, 0)
    elif ty == 'slide': d = .6; f = np.linspace(500, 1100, int(d * SR)); S.add(fol, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * S.t_(d) / d) * .22, t, 1, .2)
    elif ty == 'fall': d = .7; f = np.linspace(1200, 300, int(d * SR)); S.add(fol, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * S.t_(d) / d) * .2, t, 1, -.2)
    elif ty == 'growl': d = .9; tt = S.t_(d); x = S.lp(S.noise(d), 400) * (1 + .8 * np.sin(2 * np.pi * 22 * tt)) * np.sin(np.pi * tt / d); S.add(fol, S.norm(x) * .6, t, 1, 0)
    elif ty == 'alarm':
        for k in range(3): d = .25; S.add(fol, np.sign(np.sin(2 * np.pi * 880 * S.t_(d))) * .12 * np.sin(np.pi * S.t_(d) / d), t + k * .3, 1, 0)
    elif ty == 'buzz': d = .5; tt = S.t_(d); S.add(fol, S.lp(np.sign(np.sin(2 * np.pi * 150 * tt)), 600) * .2 * (np.sin(2 * np.pi * 8 * tt) > 0), t, 1, .2)
    elif ty == 'run':
        for k in range(10): S.add(fol, S.click(1.6, 1), t + k * .18, .12, -.6 + k * .12)
    elif ty == 'shrink': d = .7; f = np.linspace(900, 300, int(d * SR)); S.add(fol, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * S.t_(d) / d) * .2, t, 1, 0)
    elif ty == 'strike': S.add(fol, swish(.25, 1500, 6000), t, .45, 0)
    elif ty in ('ding', 'correct'): S.add(fol, vibe(84 + KEY, 1.4, .35), t, 1, .2); S.add(fol, vibe(91 + KEY, 1.4, .25), t + .08, 1, -.2)
    elif ty == 'send': S.add(fol, S.whoosh(.6, 1), t, .5, .3)
    elif ty == 'tick': S.add(fol, S.click(1.2, 1), t, .2, .3)
    elif ty == 'clock': S.add(fol, S.click(.9, 1), t, .35, 0)
    elif ty == 'flash': S.add(fol, S.click(2.0, 1), t, .1, rng.uniform(-.5, .5))
    elif ty == 'stamp': S.add(fol, S.thump(1, 80), t, .6, 0); S.add(fol, S.clack(1, 1), t, .3, 0)
    elif ty == 'whoosh': S.add(fol, S.whoosh(.45, 1), t, .4, 0)
    elif ty == 'neon':
        S.add(fol, S.click(1.8, 1), t, .25, rng.uniform(-.4, .4))
        d = .45; tt = S.t_(d); hm = S.bp(np.sign(np.sin(2 * np.pi * 120 * tt)), 200, 3000) * np.exp(-tt * 5) * (.6 + .4 * (np.sin(2 * np.pi * 31 * tt) > 0)); S.add(fol, hm * .05, t, 1, 0)
    elif ty == 'snap': S.add(fol, S.clack(1.2, 1), t, .5, 0); S.add(fol, swish(.3, 2000, 8000), t, .3, 0)
    elif ty == 'blink': S.add(fol, S.click(1.4, 1), t, .2, 0)
    elif ty == 'scan': d = .9; f = np.linspace(300, 1800, int(d * SR)); S.add(fol, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * S.t_(d) / d) * .1, t, 1, 0)
    elif ty == 'lock': d = .08; S.add(fol, np.sin(2 * np.pi * 2400 * S.t_(d)) * S.env_exp(d, .02) * .25, t, 1, rng.uniform(-.5, .5))
    elif ty == 'beep': d = .12; S.add(fol, np.sin(2 * np.pi * 1000 * S.t_(d)) * np.minimum(1, (d - S.t_(d)) / .02) * .2, t, 1, 0)
    elif ty == 'step': S.add(fol, S.thump(1, 120), t, .35, 0)
    elif ty == 'tune':  # public-domain melodies: jingle (Jingle Bells chorus, 1857), silent (Silent Night, 1818)
        TUNES = {'jingle': (.27, [(76,1),(76,1),(76,2),(76,1),(76,1),(76,2),(76,1),(79,1),(72,1.5),(74,.5),(76,4),(77,1),(77,1),(77,1.5),(77,.5),(77,1),(76,1),(76,1),(76,.5),(76,.5),(76,1),(74,1),(74,1),(76,1),(74,2),(79,2)]),
                 'silent': (.36, [(67,1.5),(69,.5),(67,1),(64,3),(67,1.5),(69,.5),(67,1),(64,3),(74,2),(74,1),(71,3),(72,2),(72,1),(67,3)])}
        u, notes = TUNES[e.get('tune', 'jingle')]; tc = t; harm = e.get('inst', 'harm') == 'harm'
        for m, d in notes:
            dd = d * u; f = hz(m); tt = S.t_(dd + .15)
            if harm: x = S.bp(sum(np.sin(2 * np.pi * f * k * tt * (1 + .004 * np.sin(2 * np.pi * 5 * tt))) / k ** 1.2 for k in range(1, 7)), 300, 4000) * np.minimum(1, tt / .03) * np.minimum(1, np.maximum(0, (dd + .1 - tt) / .1))
            else: x = (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * f * 2 * tt)) * np.minimum(1, tt / .08) * np.minimum(1, np.maximum(0, (dd + .1 - tt) / .15))
            S.add(tun, S.norm(x) * .22, tc, 1, 0); a0 = int(tc * SR); tmask[a0:a0 + len(tt)] = 1; tc += dd

duck = ((1 - .6 * vd) * (1 - .75 * uniform_filter1d(tmask, int(.3 * SR))))[:, None]
out = (mus * .45 * duck + fol * .75) * sil[:, None] + vox + tun * (1 - .45 * vd)[:, None]
m_ = vact[:len(out)] > 0
rms = lambda x: 20 * np.log10(np.sqrt((x[m_] ** 2).mean()) + 1e-9)
print('voice', round(rms(vox), 1), 'music', round(rms(mus * .45 * duck), 1), 'foley', round(rms(fol * .75), 1))
out = out[:int(DUR * SR)]
out = np.stack([S.limit(out[:, 0], .95), S.limit(out[:, 1], .95)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), out.astype(np.float32), SR)
print('mix ok', round(out.shape[0] / SR, 2))
