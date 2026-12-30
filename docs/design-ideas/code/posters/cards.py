"""
The project cards' posters: cards.py <folder with the frames> [scene ...]
From each loop's frames it writes, in public/images/vneo/projects/, the picture
the card shows (WebP, two widths) and the loop itself (MP4, 12 frames a second),
and in src/content/vneo/project-posters.json their sizes and a first light of
each: a few hundred bytes that stand in the page until the picture is there.
"""
import base64, glob, io, json, os, shutil, subprocess, sys, tempfile
from PIL import Image

# the frame each one rests on
REST = dict(quad=7, wall=4, field=4, hand=12, star=24, tracker=3)
FRAMES = dict(quad=60, wall=36, car=36, field=36, desk=48, thermal=48, imu=48, gauge=60, tracker=48, engine=48, rig=48, star=48,
              home=48, hand=48, road=30, crack=48, aerial=48, pano=48, quest=36, blocks=48, river=48)
root = subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True, check=True, cwd=os.path.dirname(os.path.abspath(__file__))).stdout.strip()
out, book = f'{root}/public/images/vneo/projects', f'{root}/src/content/vneo/project-posters.json'
src, only = sys.argv[1], sys.argv[2:]
os.makedirs(out, exist_ok=True)
cards = json.load(open(book)) if os.path.exists(book) else {}
total = 0
for name, want in FRAMES.items():
    if only and name not in only:
        continue
    f = sorted(glob.glob(f'{src}/{name}-[0-9]*.png'))
    if len(f) != want:
        print(f'{name}: {len(f)} of {want} frames, left out')
        continue
    k = REST.get(name, 0)
    f = f[k:] + f[:k] + [f[k]]                      # it ends on the picture it began with
    im = Image.open(f[0]).convert('RGB')
    w, h = im.size
    widths = [480, 800] if w <= 800 else [480, 800, w]
    for x in widths:
        (im if x == w else im.resize((x, round(h * x / w)), Image.LANCZOS)).save(f'{out}/{name}-{x}.webp', quality=78, method=6)
    b = io.BytesIO()
    im.resize((24, round(24 * h / w)), Image.LANCZOS).save(b, 'WEBP', quality=50, method=6)
    d = tempfile.mkdtemp()
    for i, x in enumerate(f):
        os.symlink(os.path.abspath(x), f'{d}/{i:04d}.png')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '12', '-i', d + '/%04d.png', '-c:v', 'libx264', '-crf', '30', '-preset', 'slow',
                    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', f'{out}/{name}.mp4'], check=True)
    shutil.rmtree(d)
    cards[name] = dict(widths=widths, size=[w, h], light='data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode())
    kb = [os.path.getsize(f'{out}/{name}{e}') // 1024 for e in (*[f'-{x}.webp' for x in widths], '.mp4')]
    total += sum(kb)
    print(name, kb, 'KB')
json.dump(cards, open(book, 'w'), indent=2)
open(book, 'a').write('\n')
print(total, 'KB')
