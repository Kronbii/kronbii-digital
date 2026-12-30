"""The site's pictures from the full-size prints: encode.py <folder with the PNGs>.
Also prints each one's first light, for src/components/vneo/poster-light.ts."""
import base64, io, os, sys
from PIL import Image
src, out = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../../public/images/vneo/posters')
os.makedirs(out, exist_ok=True)
for n in sys.argv[2:] or ['ahla', 'night', 'medals', 'workshop', 'beirut']:
    a = Image.open(f'{src}/{n}.png').convert('RGB'); b = Image.open(f'{src}/{n}-tall.png').convert('RGB')
    for im, name, w in [(a, f'{n}-2400', 2400), (a, f'{n}-1600', 1600), (b, f'{n}-tall', 1080)]:
        im = im if im.width == w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        im.save(f'{out}/{name}.webp', quality=72 if w > 2000 else 76, method=6)
        print(name, im.size, os.path.getsize(f'{out}/{name}.webp') // 1024, 'KB')
    for im, size in [(a, (32, 18)), (b, (20, 22))]:
        f = io.BytesIO(); im.resize(size, Image.LANCZOS).save(f, 'WEBP', quality=52, method=6)
        print(n, 'light', base64.b64encode(f.getvalue()).decode())
