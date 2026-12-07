"""Render end-credit PNGs (transparent, 1920x1080) in the festival style: small spaced label + bold name."""
import sys, os
from PIL import Image, ImageDraw, ImageFont
OUT = sys.argv[1]; W, H = 1920, 1080
MS = '/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf'
def font(sz, wt):
    f = ImageFont.truetype(MS, sz)
    try: f.set_variation_by_axes([wt])
    except Exception: pass
    return f
def spaced(t, n=2): return (' ' * (n - 1)).join(t) if n > 1 else t
def page(blocks, fn, foot=None):
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    items = []
    for lab, name in blocks:
        items.append((spaced(lab.upper(), 1), font(19, 500), 230, 14)); items.append((name.upper(), font(44, 700), 255, 46))
    if foot:
        for ln in foot: items.append((ln, font(18, 400), 200, 6))
    th = sum(f.getbbox(t)[3] + g for t, f, _, g in items); y = (H - th) / 2
    for t, f, a, g in items:
        bb = d.textbbox((0, 0), t, font=f); d.text(((W - (bb[2] - bb[0])) / 2, y), t, font=f, fill=(255, 255, 255, a)); y += bb[3] + g
    im.save(os.path.join(OUT, fn))
page([('Directed by', 'Rametov Nursultan')], 'cred1.png')
page([('Images & video generated on', 'Higgsfield Cinema Studio'), ('Original score generated on', 'Higgsfield · ElevenLabs Music')], 'cred2.png',
     foot=['', 'All characters are fictional and were generated entirely with artificial intelligence.', 'No real person’s face, voice or likeness was used.'])
print('ok')
