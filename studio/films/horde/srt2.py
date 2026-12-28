"""srt2.py <film_dir> <outdir> — .srt (ru + translations) for films whose lines are keyed by id (lines.json dict, translations.json {lang:{id:text}})"""
import json, re, sys, soundfile as sf
F, O = sys.argv[1], sys.argv[2]
ev = json.load(open(f'{F}/events.json')); at = {e['id']: e['at'] for e in ev['ev'] if e['type'] == 'voice'}
dur = {i: sf.info(f'{F}/vo/{i}.wav').duration for i in at}
langs = {'ru': {str(i): s for i, s in enumerate(json.load(open(f'{F}/lines.json')))}}; langs.update(json.load(open(f'{F}/translations.json')))
def chunks(s, mx=44):
    out = []
    for p in [p.strip() for p in re.split(r'(?<=[.!?…।])\s+', s) if p.strip()]:
        while len(p) > mx:
            cut = max([m.start() for m in re.finditer(r'[,;:—–]\s|\s', p[:mx + 1])] or [mx]); out.append(p[:cut + 1].strip()); p = p[cut + 1:].strip()
        if p: out.append(p)
    return out
fmt = lambda t: '%02d:%02d:%02d,%03d' % (t // 3600, t % 3600 // 60, t % 60, round((t % 1) * 1000) % 1000)
for lg, L in langs.items():
    n = 1; rows = []
    for i in sorted(at, key=lambda k: at[k]):
        cs = chunks(L[i]); tot = sum(len(c) + 4 for c in cs); t = at[i]
        for c in cs: d = dur[i] * (len(c) + 4) / tot; rows.append(f'{n}\n{fmt(t)} --> {fmt(t + d - .02)}\n{c}\n'); n += 1; t += d
    open(f'{O}/horde_{lg}.srt', 'w', encoding='utf-8').write('\n'.join(rows)); print(lg, n - 1)
