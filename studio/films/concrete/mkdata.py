"""mkdata.py — data.js for the concrete film: ORDER (lines used), DURS/ENV by id, LINES"""
import json, numpy as np, soundfile as sf, os
H = os.path.dirname(os.path.abspath(__file__)); L = json.load(open(f'{H}/lines.json'))
CUT = {16, 26, 51, 54, 66, 77}
ORDER = [i for i in range(len(L)) if i not in CUT]; D = {}; E = {}
for i in ORDER:
    x, sr = sf.read(f'{H}/vo/{i}.wav'); x = x if x.ndim == 1 else x.mean(1); D[i] = round(len(x) / sr, 3)
    h = sr // 24; r = np.array([np.sqrt((x[k:k + h] ** 2).mean()) for k in range(0, len(x) - h, h)]); r = np.clip(r / (np.percentile(r, 95) + 1e-9), 0, 1); r[r < .15] = 0; E[i] = [round(float(v), 1) for v in r]
open(f'{H}/data.js', 'w').write('export const ORDER=' + json.dumps(ORDER) + ';\nexport const DURS=' + json.dumps(D) + ';\nexport const ENV=' + json.dumps(E) + ';\nexport const LINES=' + json.dumps({i: L[str(i)] for i in ORDER}, ensure_ascii=False) + ';\n')
print(len(ORDER), round(sum(D.values()), 1))
