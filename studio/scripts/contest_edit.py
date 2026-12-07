"""Assemble a contest film from generated shots + AI audio.
usage: python3 contest_edit.py edit.json out.mp4
edit.json = {
  "size": [1920, 1080], "fps": 24, "letterbox": 2.39,          # letterbox optional (null = none)
  "grade": "cine",                                              # cine | warm | cold | none
  "shots": [{"file": "s01.mp4", "in": 0.3, "out": 4.6, "xfade": 0.4, "speed": 1.0}, ...],
  "cards": [{"text": "LINE", "at": 2.0, "dur": 2.5, "pos": "center"|"lower"}],   # optional titles
  "music": {"file": "music.mp3", "gain_db": -6, "fade_in": 1, "fade_out": 3},
  "sfx": [{"file": "boom.wav", "at": 12.3, "gain_db": -3}],
  "voice": [{"file": "v1.mp3", "at": 5.0, "gain_db": 0}],
  "end_black": 1.0
}
Output: H.264 High, AAC 320k, loudness -14 LUFS, faststart.
"""
import json, subprocess, sys, os, shutil
FF = shutil.which('ffmpeg') if not os.path.exists(os.path.expanduser('~/ff7/ffmpeg')) else os.path.expanduser('~/ff7/ffmpeg')
FP = FF.replace('ffmpeg', 'ffprobe')
E = json.load(open(sys.argv[1])); OUT = sys.argv[2]; base = os.path.dirname(os.path.abspath(sys.argv[1]))
W, H = E.get('size', [1920, 1080]); FPS = E.get('fps', 24)
GR = {'cine': 'eq=contrast=1.06:saturation=0.92,curves=preset=medium_contrast,colorbalance=rs=.03:bs=-.03:rh=-.02:bh=.04',
      'warm': 'eq=contrast=1.05:saturation=1.05,colorbalance=rs=.06:bs=-.05', 'cold': 'eq=contrast=1.05:saturation=.9,colorbalance=rs=-.04:bs=.06', 'none': 'null'}[E.get('grade', 'cine')]
SH = ',unsharp=5:5:0.5:5:5:0.0' if E.get('sharpen') else ''
p = lambda f: f if os.path.isabs(f) else os.path.join(base, f)
args = [FF, '-y', '-loglevel', 'error']; fc = []; prev = None; tl = 0.0
for i, s in enumerate(E['shots']):
    args += ['-i', p(s['file'])]
    d = (s['out'] - s['in']) / s.get('speed', 1.0)
    fc.append(f"[{i}:v]trim={s['in']}:{s['out']},setpts=(PTS-STARTPTS)/{s.get('speed', 1.0)},scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},fps={FPS}{SH},format=yuv420p,setsar=1,settb=AVTB[v{i}]")
    if prev is None: prev, tl = f'v{i}', d
    else:
        x = s.get('xfade', 0.0)
        if x > 0: fc.append(f"[{prev}][v{i}]xfade=transition=fade:duration={x}:offset={tl - x:.3f}[c{i}]"); tl += d - x
        else: fc.append(f"[{prev}][v{i}]concat=n=2:v=1:a=0[c{i}]"); tl += d
        prev = f'c{i}'
eb = E.get('end_black', 1.0)
fc.append(f"[{prev}]settb=AVTB,tpad=stop_mode=add:stop_duration={eb}:color=black,{GR}[g]"); tl += eb; prev = 'g'
if E.get('letterbox'):
    bh = int((H - W / E['letterbox']) / 2); fc.append(f"[{prev}]drawbox=x=0:y=0:w={W}:h={bh}:color=black:t=fill,drawbox=x=0:y={H - bh}:w={W}:h={bh}:color=black:t=fill[lb]"); prev = 'lb'
font = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
for lf in [os.path.expanduser('~/lemo-opuscar/films/psy-common/fonts/Montserrat.ttf'), os.path.expanduser('~/lemo-opuscar/films/gur/fonts/Montserrat.ttf')]:
    if os.path.exists(lf): font = lf; break
from PIL import Image, ImageDraw, ImageFont
n = len(E['shots']); cardIn = []
for j, c in enumerate(E.get('cards', [])):
    if c.get('image'):
        fn = p(c['image']); args += ['-loop', '1', '-t', str(c['dur']), '-i', fn]; k = n; n += 1
        fc.append(f"[{k}:v]format=rgba,scale={W}:{H},fade=t=in:st=0:d=0.6:alpha=1,fade=t=out:st={c['dur'] - 0.6}:d=0.6:alpha=1,setpts=PTS+{c['at']}/TB[ci{j}]")
        fc.append(f"[{prev}][ci{j}]overlay=eof_action=pass:enable='between(t,{c['at']},{c['at'] + c['dur']})'[t{j}]"); prev = f't{j}'
        continue
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = ImageFont.truetype(font, c.get('size', 54))
    try: f.set_variation_by_axes([800])
    except Exception: pass
    bb = d.textbbox((0, 0), c['text'], font=f); tw, th = bb[2] - bb[0], bb[3] - bb[1]
    y = (H - th) / 2 if c.get('pos', 'center') == 'center' else H * .80
    d.text(((W - tw) / 2 + 3, y + 3), c['text'], font=f, fill=(0, 0, 0, 160)); d.text(((W - tw) / 2, y), c['text'], font=f, fill=(255, 255, 255, 255))
    fn = os.path.join(base, f'_card{j}.png'); im.save(fn)
    args += ['-loop', '1', '-t', str(c['dur']), '-i', fn]; k = n; n += 1
    fc.append(f"[{k}:v]format=rgba,fade=t=in:st=0:d=0.5:alpha=1,fade=t=out:st={c['dur'] - 0.5}:d=0.5:alpha=1,setpts=PTS+{c['at']}/TB[ci{j}]")
    fc.append(f"[{prev}][ci{j}]overlay=eof_action=pass:enable='between(t,{c['at']},{c['at'] + c['dur']})'[t{j}]"); prev = f't{j}'
wm = E.get('watermark')
if wm:
    args += ['-loop', '1', '-t', f'{tl:.3f}', '-i', p(wm['file'])]; k = n; n += 1
    ww = wm.get('w', W)
    fc.append(f"[{k}:v]format=rgba,scale={ww}:-1,colorchannelmixer=aa={wm.get('opacity', 1.0)}[wmk]")
    fc.append(f"[{prev}][wmk]overlay=x={wm.get('x', 0)}:y={wm.get('y', 0)}:eof_action=repeat[wmo]"); prev = 'wmo'
aud = []
def addA(f, at, gdb, extra=''):
    global n
    args.extend(['-i', p(f)]); k = n; n += 1
    fc.append(f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo{extra},volume={gdb}dB,adelay={int(at * 1000)}|{int(at * 1000)}[a{k}]"); aud.append(f'a{k}')
if E.get('music'):
    m = E['music']; addA(m['file'], m.get('at', 0), m.get('gain_db', -6), f",afade=t=in:d={m.get('fade_in', 1)},afade=t=out:st={max(0, tl - m.get('fade_out', 3) - m.get('at', 0))}:d={m.get('fade_out', 3)}")
for s in E.get('sfx', []): addA(s['file'], s['at'], s.get('gain_db', -3))
for v in E.get('voice', []): addA(v['file'], v['at'], v.get('gain_db', 0))
if aud: fc.append(''.join(f'[{a}]' for a in aud) + f"amix=inputs={len(aud)}:normalize=0:duration=longest,apad,atrim=0:{tl:.3f},loudnorm=I=-14:TP=-1.5:LRA=11[aout]")
else: fc.append(f"anullsrc=r=48000:cl=stereo,atrim=0:{tl:.3f}[aout]")
args += ['-filter_complex', ';'.join(fc), '-map', f'[{prev}]', '-map', '[aout]', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', '-t', f'{tl:.3f}', OUT]
subprocess.run(args, check=True)
print('ok', OUT, round(tl, 2), 's')
