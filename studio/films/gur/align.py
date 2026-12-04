"""Align script chunks to the voice by pauses; lipsync envelope per frame. Writes timing.json."""
import json, re, numpy as np, soundfile as sf
SEQ = json.load(open('seq.json'))
FPS = 24
out = {'env': {}, 'caps': {}, 'dur': {}}

def chunks(text):
    parts = re.findall(r'[^.,!?;:]+(?:\.\.\.|[.,!?;:])*\s*', text)
    res = []
    for p in parts:
        w = p.strip().split()
        if not w: continue
        strong = bool(re.search(r'[.!?]$', p.strip()))
        n = max(1, int(np.ceil(len(w) / 7))); k = int(np.ceil(len(w) / n))
        for j in range(0, len(w), k):
            res.append([' '.join(w[j:j + k]), strong and j + k >= len(w), j + k >= len(w)])
    return res

for it in SEQ:
    i, text = it['id'], it['text']
    x, sr = sf.read(f'vo/c{i}.wav')
    if x.ndim > 1: x = x.mean(1)
    D = len(x) / sr; out['dur'][i] = round(D, 3)
    h = sr // 100; n = len(x) // h
    db = 20 * np.log10(np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-9)
    sil = db < np.percentile(db, 90) - 30
    gaps = []; k = 0
    while k < n:
        if sil[k]:
            j = k
            while j < n and sil[j]: j += 1
            if j - k >= 12 and k > 0 and j < n: gaps.append(((k + j) / 2 / 100, (j - k) / 100))
            k = j
        else: k += 1
    fh = sr // FPS; nf = len(x) // fh
    e = np.sqrt((x[:nf * fh].reshape(nf, fh) ** 2).mean(1)); e = e / (np.percentile(e, 95) + 1e-9)
    out['env'][i] = [round(float(min(1.2, v)), 2) for v in e]
    C = chunks(text); Lw = np.array([len(c[0]) + 3 for c in C], float); cum = np.cumsum(Lw) / Lw.sum()
    B = len(C) - 1; G = len(gaps); exp = cum[:-1] * D; INF = 1e9
    cost = np.full((B + 1, G + 1), INF); prev = np.zeros((B + 1, G + 1), int); choice = np.zeros((B + 1, G + 1), int)
    cost[0][0] = 0
    for b in range(B):
        strong, clause = C[b][1], C[b][2]
        for g in range(G + 1):
            if cost[b][g] >= INF: continue
            c = cost[b][g] + (3.0 if strong else 1.2 if clause else .15)
            if c < cost[b + 1][g]: cost[b + 1][g] = c; prev[b + 1][g] = g; choice[b + 1][g] = -1
            skipped = 0
            for gg in range(g, G):
                t, glen = gaps[gg]
                c = cost[b][g] + abs(t - exp[b]) + skipped * 2 - (glen * 2 if strong else glen * .8 if clause else 0) + (.6 if not clause else 0)
                if c < cost[b + 1][gg + 1]: cost[b + 1][gg + 1] = c; prev[b + 1][gg + 1] = g; choice[b + 1][gg + 1] = gg
                skipped += glen
    g = int(np.argmin(cost[B])); times = [None] * B
    for b in range(B, 0, -1):
        ch = choice[b][g]; times[b - 1] = gaps[ch][0] if ch >= 0 else None; g = prev[b][g]
    bt = [0.0] + times + [D]
    known = [(j, bt[j]) for j in range(len(bt)) if bt[j] is not None]
    for j in range(len(bt)):
        if bt[j] is None:
            a = max(q for q in known if q[0] < j); c = min(q for q in known if q[0] > j)
            fa = cum[a[0] - 1] if a[0] > 0 else 0; fc = cum[c[0] - 1] if c[0] < len(bt) - 1 else 1
            bt[j] = a[1] + (c[1] - a[1]) * (cum[j - 1] - fa) / max(1e-6, fc - fa)
    out['caps'][i] = [[C[j][0], round(bt[j], 2), round(bt[j + 1], 2)] for j in range(len(C))]
    print(i, round(D, 1), len(C), G)
json.dump(out, open('timing.json', 'w'))
