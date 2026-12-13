"""
Screenshots every header idea for the design library: light on the left, dark
on the right, 1000 px wide, as docs/design-ideas/img/readme-header-<name>.webp.

    python3 backlog_images.py

Run the header scripts first (they write the SVGs into
tmp/readme-preview/v4/). Needs Google Chrome for the screenshots.
"""
import os
import subprocess
import tempfile

from PIL import Image

V4 = os.path.expanduser('~/repos/portfolio-website/tmp/readme-preview/v4')
IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'img')

# (file stem in v4/, image name): every header explored for the profile README, 2026-12-09
IDEAS = [
    ('header-portrait', 'r1-portrait-card'), ('header-plate', 'r1-name-plate'), ('header-banner', 'r1-photo-banner'),
    ('h2-engraving', 'r2-engraving'), ('h2-contours', 'r2-contour-portrait'), ('h2-halftone', 'r2-halftone'),
    ('h2-lens', 'r2-lens'), ('h2-letterpress', 'r2-letterpress'),
    ('h3-engraving-lens', 'r3-engraving-lens'), ('h3-hairlines', 'r3-hairlines'), ('h3-ridgelines', 'r3-ridgelines'),
    ('h3-words', 'r3-word-portrait'), ('h3-circuit', 'r3-circuit'), ('h3-lidar', 'r3-point-cloud'),
    ('h3-photo-lens', 'r3-photo-lens'), ('h3-chroma-engraving', 'r3-chroma-engraving'), ('h3-detected', 'r3-detected'),
    ('h3-one-line', 'r3-one-line'),
    ('h4-focus', 'r4-focus-on-k'), ('h4-rays', 'r4-lens-diagram'), ('h4-specimen', 'r4-type-specimen'),
    ('h4-proof', 'r4-print-proof'), ('h4-lens-letterpress', 'r4-lens-letterpress'), ('h4-cedar', 'r4-cedar'),
    ('h4-step', 'r4-step-response'), ('h4-topo', 'r4-contour-map'), ('h4-constellation', 'r4-emblem-constellation'),
    ('h4-monogram', 'r4-monogram'),
    ('h5-focus-depth', 'r5-focus-fields'), ('h5-focus-society', 'r5-focus-society'), ('h5-kalman', 'r5-sensor-fusion'),
    ('h5-control', 'r5-feedback-loop'), ('h5-pinhole', 'r5-camera-model'), ('h5-quad', 'r5-quadrotor'),
    ('h5-arm', 'r5-arm-kinematics'), ('h5-lidar', 'r5-lidar-scan'), ('h5-survey', 'r5-survey-flight'),
    ('h5-rover', 'r5-rover-route'), ('h5-work-sky', 'r5-project-constellation'), ('h5-orion', 'r5-orion'),
    ('h5-skyplot', 'r5-gnss-skyplot'),
    ('h6-emblem-island', 'r6-emblem-island'), ('h6-name-rings', 'r6-name-summit'), ('h6-sky-over-map', 'r6-constellation-over-map'),
]


def shot(svg, out):
    head = open(svg, encoding='utf-8').read(600)
    vb = [float(v) for v in head.split('viewBox="')[1].split('"')[0].split()]
    w, h = 985, round(985 * vb[3] / vb[2])
    subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--window-size={w},{h}',
                    f'--screenshot={out}', f'file://{svg}'], capture_output=True, check=True)
    return Image.open(out).convert('RGB')


def main():
    os.makedirs(IMG, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for stem, name in IDEAS:
            pair = [f'{V4}/{stem}-light.svg', f'{V4}/{stem}-dark.svg']
            if not os.path.exists(pair[0]):
                pair = [f'{V4}/{stem}.svg']
            ims = [shot(p, os.path.join(tmp, f'{i}.png')) for i, p in enumerate(pair)]
            sheet = Image.new('RGB', (985 * len(ims) + 20 * (len(ims) - 1), ims[0].height), (234, 234, 234))
            for i, im in enumerate(ims):
                sheet.paste(im, (i * (985 + 20), 0))
            sheet = sheet.resize((1000, round(1000 * sheet.height / sheet.width)), Image.LANCZOS)
            out = os.path.join(IMG, f'readme-header-{name}.webp')
            sheet.save(out, 'WEBP', quality=78, method=6)
            print(f'{os.path.getsize(out) // 1024:4d} KB  {os.path.basename(out)}')


if __name__ == '__main__':
    main()
