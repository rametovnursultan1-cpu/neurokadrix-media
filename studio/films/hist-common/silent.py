"""silent.py <film dir> d0 d1 ... — silent reels (no Higgsfield credits): writes vo/<i>.wav of silence + data.js (DURS, zero ENV, LINES from lines.json)"""
import json, sys, os, numpy as np, soundfile as sf
F = sys.argv[1]; D = [float(x) for x in sys.argv[2:]]; os.makedirs(f'{F}/vo', exist_ok=True)
for i, d in enumerate(D): sf.write(f'{F}/vo/{i}.wav', np.zeros(int(d * 48000)), 48000)
L = json.load(open(f'{F}/lines.json')) if os.path.exists(f'{F}/lines.json') else [''] * len(D)
open(f'{F}/data.js', 'w').write('export const DURS=' + json.dumps(D) + ';\nexport const ENV=' + json.dumps([[0] * int(d * 24) for d in D]) + ';\nexport const LINES=' + json.dumps(L, ensure_ascii=False) + ';\n')
print(F, D, round(sum(D), 1))
