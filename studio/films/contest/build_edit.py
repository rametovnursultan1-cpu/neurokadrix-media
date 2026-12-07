"""Build edit.json + ambience track for THE EMPTY CHAIR.
usage: python3 build_edit.py <clips_dir> [watermark.png]
Clips dir must hold v1.mp4..v15.mp4 and va1/va2/va3.mp4 (AI ambience beds), m1.mp3 (AI score).
"""
import json, os, subprocess, sys
import numpy as np
D = os.path.abspath(sys.argv[1]); WM = sys.argv[2] if len(sys.argv) > 2 else None
FF = os.path.expanduser('~/ff7/ffmpeg'); SR = 48000
# (file, in, out, xfade, audio source: 'self' | bed file, bed gain dB, self gain dB)
SHOTS = [
    ('v1', 0.0, 2.7, 0.0, 'self'), ('v2', 0.2, 3.3, 0.0, 'self'), ('v3', 0.2, 4.6, 0.0, 'va1'),
    ('v4', 0.3, 4.8, 0.0, 'va1'), ('v5', 0.9, 4.2, 0.0, 'self'),
    ('v6', 0.3, 5.0, 0.6, 'va2'), ('v7', 0.3, 4.8, 0.0, 'va2'), ('v8', 0.2, 4.0, 0.0, 'self'),
    ('v9', 0.0, 1.5, 0.6, 'va3'), ('v9', 3.8, 5.0, 0.0, 'va3'), ('v10', 0.2, 5.0, 0.0, 'va3'),
    ('v11', 0.2, 5.0, 0.0, 'self'), ('v12', 0.2, 6.0, 0.0, 'self'),
    ('v13', 0.0, 1.7, 0.0, 'self'), ('v13', 1.8, 3.7, 0.0, 'self'), ('v13', 3.8, 5.0, 0.0, 'self'),
    ('v14', 0.1, 6.0, 0.0, 'self'), ('v15', 0.0, 6.0, 0.0, 'self'),
]
END_BLACK = 12.0

def pcm(f, start=0.0, dur=None):
    a = [FF, '-loglevel', 'error', '-ss', f'{start:.3f}', '-i', f]
    if dur: a += ['-t', f'{dur:.3f}']
    r = subprocess.run(a + ['-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()

starts = []; tl = 0.0
for i, (f, a, b, x, _) in enumerate(SHOTS):
    d = b - a
    if i == 0: starts.append(0.0); tl = d
    else: st = tl - x; starts.append(st); tl = st + d
total = tl + END_BLACK
buf = np.zeros((int(total * SR) + SR, 2), np.float32)
for (f, a, b, x, src), st in zip(SHOTS, starts):
    d = b - a + 0.3  # small overlap tail
    if src == 'self':
        seg = pcm(os.path.join(D, f + '.mp4'), a, d)
    else:
        bed = pcm(os.path.join(D, src + '.mp4'))
        off = int(((st * 7.3) % max(1.0, len(bed) / SR - d)) * SR)  # vary bed offset per shot
        seg = np.resize(bed[off:], (int(d * SR), 2)) * 0.9
    n = len(seg); fade = min(int(0.25 * SR), n // 3)
    if n == 0: continue
    env = np.ones(n, np.float32); env[:fade] = np.linspace(0, 1, fade); env[-fade:] = np.linspace(1, 0, fade)
    p0 = int(st * SR); buf[p0:p0 + n] += seg * env[:, None]
out = os.path.join(D, 'amb.wav')
subprocess.run([FF, '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', out], input=buf.tobytes(), check=True)
E = {"size": [1920, 1080], "fps": 24, "letterbox": None, "grade": "cine", "sharpen": True,
     "shots": [{"file": f + '.mp4', "in": a, "out": b, "xfade": x} for f, a, b, x, _ in SHOTS],
     "cards": [{"text": "THE EMPTY CHAIR", "at": round(tl + 0.6, 2), "dur": 3.4, "pos": "center", "size": 64},
               {"image": "cred1.png", "at": round(tl + 4.3, 2), "dur": 3.2},
               {"image": "cred2.png", "at": round(tl + 7.8, 2), "dur": 4.0}],
     "music": {"file": "m1.mp3", "gain_db": -9, "fade_in": 1.5, "fade_out": 2.5},
     "sfx": [{"file": "amb.wav", "at": 0, "gain_db": 0}],
     "end_black": END_BLACK}
if WM: E["watermark"] = {"file": WM, "x": 0, "y": 0, "w": 1920}
json.dump(E, open(os.path.join(D, 'edit.json'), 'w'), indent=1)
print('timeline', round(tl, 2), 'total', round(total, 2))
for (f, a, b, *_), st in zip(SHOTS, starts): print(f, a, b, '@', round(st, 2))
