"""mkdata.py <film dir> — data.js: DURS, ENV (mouth @24fps) from vo/*.wav + LINES from lines.json"""
import json, sys, os, numpy as np, soundfile as sf
F = sys.argv[1]; L = json.load(open(f'{F}/lines.json')); D = []; E = []
for i in range(len(L)):
    x, sr = sf.read(f'{F}/vo/{i}.wav'); x = x if x.ndim == 1 else x.mean(1); D.append(round(len(x) / sr, 3))
    h = sr // 24; r = np.array([np.sqrt((x[k:k + h] ** 2).mean()) for k in range(0, len(x) - h, h)]); r = np.clip(r / (np.percentile(r, 95) + 1e-9), 0, 1); r[r < .15] = 0; E.append([round(float(v), 1) for v in r])
open(f'{F}/data.js', 'w').write('export const DURS=' + json.dumps(D) + ';\nexport const ENV=' + json.dumps(E) + ';\nexport const LINES=' + json.dumps(L, ensure_ascii=False) + ';\n')
print(F, D, round(sum(D), 1))
