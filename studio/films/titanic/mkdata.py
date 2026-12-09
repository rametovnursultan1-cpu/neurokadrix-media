"""Build data.js (DURS, ENV mouth envelope @24fps, LINES) from out/vo/*.wav (copy them to <lemo>/films/titanic/vo before mixing) + lines.json. usage: python3 mkdata.py"""
import json, numpy as np, soundfile as sf
L = json.load(open('lines.json')); D = []; E = []
for i in range(len(L)):
    x, sr = sf.read(f'out/vo/{i}.wav'); x = x if x.ndim == 1 else x.mean(1); D.append(round(len(x) / sr, 3))
    h = sr // 24; r = np.array([np.sqrt((x[k:k + h] ** 2).mean()) for k in range(0, len(x) - h, h)])
    r = np.clip(r / (np.percentile(r, 95) + 1e-9), 0, 1); r[r < .15] = 0; E.append([round(float(v), 1) for v in r])
open('data.js', 'w').write('export const DURS=' + json.dumps(D) + ';\nexport const ENV=' + json.dumps(E) + ';\nexport const LINES=' + json.dumps(L, ensure_ascii=False, indent=0) + ';\n')
print(len(D), round(sum(D), 1))
