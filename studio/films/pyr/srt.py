"""Make .srt files for the pyramids film from events.json voice times + vo durations. usage: srt.py <film_dir> <outdir>"""
import json, os, re, sys, soundfile as sf
F, O = sys.argv[1], sys.argv[2]
ev = json.load(open(f'{F}/events.json'))
at = {int(e['id']): e['at'] for e in ev['ev'] if e['type'] == 'voice'}
dur = {i: sf.info(f'{F}/vo/{i}.wav').duration for i in at}
langs = {'ru': json.load(open(f'{F}/lines.json'))}
if os.path.exists(f'{F}/translations.json'): langs.update(json.load(open(f'{F}/translations.json')))
def chunks(s, mx=44):
    parts = [p.strip() for p in re.split(r'(?<=[.!?…।])\s+', s) if p.strip()]; out = []
    for p in parts:
        while len(p) > mx:
            cut = max([m.start() for m in re.finditer(r'[,;:—–]\s|\s', p[:mx + 1])] or [mx])
            out.append(p[:cut + 1].strip()); p = p[cut + 1:].strip()
        if p: out.append(p)
    return out
fmt = lambda t: '%02d:%02d:%02d,%03d' % (t // 3600, t % 3600 // 60, t % 60, round((t % 1) * 1000) % 1000)
for lg, L in langs.items():
    n = 1; rows = []
    for i in sorted(at):
        cs = chunks(L[i]); tot = sum(len(c) + 4 for c in cs); t = at[i]
        for c in cs:
            d = dur[i] * (len(c) + 4) / tot; rows.append(f'{n}\n{fmt(t)} --> {fmt(t + d - .02)}\n{c}\n'); n += 1; t += d
    open(f'{O}/pyramids_{lg}.srt', 'w', encoding='utf-8').write('\n'.join(rows))
    print(lg, n - 1)
