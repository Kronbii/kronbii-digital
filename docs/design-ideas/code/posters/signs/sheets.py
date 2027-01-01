# python3 sheets.py <folder with the drawings> <public/images/vneo/signs>: puts the drawings of each person, and of each letter, side by side
import glob, os, re, sys
from PIL import Image
src, out = sys.argv[1:3]
rows = {}
for f in glob.glob(os.path.join(src, '*.png')):
    m = re.match(r'(.+)-(\d)\.png$', os.path.basename(f))
    if m: rows.setdefault(m[1], []).append((int(m[2]), f))
for name, files in rows.items():
    pics = [Image.open(f).convert('RGBA') for _, f in sorted(files)]
    w, h = pics[0].size
    sheet = Image.new('RGBA', (w * len(pics), h))
    for i, p in enumerate(pics): sheet.paste(p, (i * w, 0))
    sheet.save(os.path.join(out, name + '.webp'), quality=72, method=4)
