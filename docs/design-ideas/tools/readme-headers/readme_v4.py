"""
Draft options for a shorter, still (no animation) profile README.
Writes SVGs and an options page to portfolio-website/tmp/readme-preview/v4/.

    python3 readme_v4.py
"""
import base64
import io
import os
import re
import shutil
import sys

from PIL import Image, ImageOps

KR = os.path.expanduser('~/repos/Kronbii')
SITE = os.path.expanduser('~/repos/portfolio-website')
OUT = os.path.join(SITE, 'tmp/readme-preview/v4')
sys.path.insert(0, KR)
os.chdir(KR)
import parts  # noqa: E402
from card import SAGE, WIDTH, esc, mark  # noqa: E402

FONT = parts.FONT
ADV = parts.ADVANCE
IMG = os.path.join(SITE, 'public/images')

NAME = 'Rami Kronbi'
ROLE = 'Embedded robotics and vision engineer'
LINE = 'I build for society: robotics, embedded systems, computer vision.'
NOW = ['Oreyeon', 'CNRS-L', 'Chronos']

JOBS = [
    dict(org='Oreyeon', full='Airside intelligence · Coimbra, Portugal',
         role='Embedded Systems, Robotics and Vision Engineer', href='https://oreyeon.com', site='oreyeon.com',
         about='An airside intelligence company. Its Runway Surface Monitoring System detects, geolocates and reports '
               'foreign object debris and pavement damage on airport runways in real time.'),
    dict(org='CNRS-L', full='National Council for Scientific Research, Lebanon',
         role='Research Assistant and Development Engineer', href='https://cnrs.edu.lb', site='cnrs.edu.lb',
         about="Lebanon's principal public institution for scientific research, founded in 1962 and working under the "
               "authority of the President of the Council of Ministers. It runs the National Centers for Geophysics, "
               "Marine Sciences, Remote Sensing, and Natural Hazards and Early Warning, and the Lebanese Atomic Energy "
               "Commission, and is Lebanon's contact point for EU research programmes, with partners including the "
               "European Commission, ESA and NASA."),
    dict(org='Chronos', full='Technology and engineering laboratory · Lebanon',
         role='Engineer', href='https://chronosleb.com', site='chronosleb.com',
         about='A technology and engineering laboratory in Lebanon. It builds technical expertise and develops '
               'products that can be manufactured in Lebanon. Develop skills. Build products. Create what stays.'),
]

BUILDS = [
    dict(kicker='Robotics', title='Landmine detection and extraction robot',
         href='https://ramikronbi.com/projects/landmine-detection-extraction-robot',
         photo='authority/landmine/arm-poster.jpg', focus=(0.5, 0.5),
         line='A mine-detection rover with a 6-DoF extraction arm, for a Lebanese Army initiative; I built its autonomy software.'),
    dict(kicker='Computer vision', title='OmniSign',
         href='https://ramikronbi.com/projects/omnisign-lebanese-sign-language',
         photo='authority/omnisign/omnisign-demo-poster.jpg', focus=(0.5, 0.5),
         line='Recognizes Lebanese Sign Language from a camera in real time and turns it into text on phones, the web, and offline devices.'),
    dict(kicker='Robotics · vision', title='BEMO, the smart interactive desk',
         href='https://ramikronbi.com/projects/posture-aware-classroom-desk',
         photo='authority/smart-desk/demo.webp', focus=(0.5, 0.75),
         line='A desk that sees how you sit and adjusts its own height and tilt, with instant light feedback.'),
    dict(kicker='Embedded', title='5-inch carbon-fiber FPV drone',
         href='https://ramikronbi.com/projects/five-inch-carbon-fiber-fpv-drone',
         photo='authority/fpv-drone/og.jpg', focus=(0.5, 0.5),
         line='Designed around thrust, weight and current calculations, and tuned in Betaflight down to GPS and return-to-home.'),
]


def data_uri(im, q=80):
    buf = io.BytesIO()
    im.convert('RGB').save(buf, 'JPEG', quality=q, optimize=True, progressive=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()


def fit(path, w, h, focus=(0.5, 0.5)):
    im = Image.open(os.path.join(IMG, path))
    im.seek(0)
    return ImageOps.fit(im.convert('RGB'), (w, h), Image.LANCZOS, centering=focus)


def duotone(im, dark, light):
    g = ImageOps.autocontrast(ImageOps.grayscale(im), cutoff=1)
    return ImageOps.colorize(g, dark, light)


def text(x, y, s, size, fill, weight=None, anchor='start', ls=None):
    w = f' font-weight="{weight}"' if weight else ''
    a = f' text-anchor="{anchor}"' if anchor != 'start' else ''
    l = f' letter-spacing="{ls}"' if ls else ''
    return f'<text x="{x:g}" y="{y:g}" font-size="{size}" fill="{fill}"{w}{a}{l}>{esc(s)}</text>'


def fringed(x, y, s, size, t, weight='700', d=1.4):
    m, g = t['fringe'][1], t['fringe'][0]
    return (f'<g style="mix-blend-mode:{t["blend"]}" opacity=".85">{text(x - d, y, s, size, m, weight)}'
            f'{text(x + d, y, s, size, g, weight)}</g>{text(x, y, s, size, t["ink"], weight)}')


def fringed_mark(x, y, width, t, d=2):
    m, g = t['fringe'][1], t['fringe'][0]
    return (f'<g style="mix-blend-mode:{t["blend"]}" opacity=".8"><g fill="{m}">{mark(x - d, y, width)}</g>'
            f'<g fill="{g}">{mark(x + d, y, width)}</g></g><g fill="{t["brand"]}">{mark(x, y, width)}</g>')


def svg(w, h, body, label, t=None, frame=True):
    rect = (f'<rect x=".5" y=".5" width="{w - 1}" height="{h - 1}" rx="15" fill="{t["bg"]}" stroke="{t["edge"]}"/>'
            if frame else '')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" '
            f'font-family="{FONT}" role="img" aria-label="{esc(label)}">\n{rect}\n{body}\n</svg>\n')


def save(name, content):
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        f.write(content)


# ---- Headers -------------------------------------------------------------

def header_portrait(t):
    """A: the Sage portrait beside name, role, one line and where I work now."""
    h = 320
    pic = fit('vneo/portrait-sage.webp', 560, 560, (0.45, 0.32))
    uri = data_uri(pic, 78)
    x = 360
    now = '  ·  '.join(NOW)
    body = (f'<defs><clipPath id="p"><rect x="20" y="20" width="280" height="280" rx="10"/></clipPath></defs>'
            f'<image href="{uri}" x="20" y="20" width="280" height="280" clip-path="url(#p)" preserveAspectRatio="xMidYMid slice"/>'
            + fringed(x, 112, NAME, 46, t)
            + text(x, 152, ROLE, 21, t['key'])
            + f'<line x1="{x}" y1="178" x2="{WIDTH - 40}" y2="178" stroke="{t["edge"]}"/>'
            + text(x, 214, 'I build for society.', 19, t['ink'])
            + text(x, 240, 'Robotics, embedded systems, computer vision.', 17, t['fg'])
            + text(x, 282, 'Now', 15, t['muted'], ls='.5')
            + text(x + 52, 282, now, 18, t['ink'], weight='700')
            + f'<g opacity=".9">{fringed_mark(WIDTH - 96, 34, 56, t, 1.5)}</g>')
    return svg(WIDTH, h, body, f'{NAME}. {ROLE}. {LINE} Now at {", ".join(NOW)}.', t)


def header_plate(t):
    """B: a name plate, emblem and type only."""
    h = 220
    body = (fringed_mark(44, 46, 124, t, 2.5)
            + fringed(214, 96, NAME, 56, t)
            + text(216, 138, ROLE, 22, t['key'])
            + text(216, 176, 'I build for society. Robotics, embedded systems, computer vision.', 17, t['fg']))
    return svg(WIDTH, h, body, f'{NAME}. {ROLE}. {LINE}', t)


def header_banner():
    """C: one wide photo banner, the same in light and dark."""
    w, h = WIDTH, 320
    im = Image.open(os.path.join(IMG, 'vneo/rami-kronbi-16x9.jpg')).convert('RGB')
    im = im.crop((0, 30, 1600, 30 + round(1600 * h / w)))
    uri = data_uri(im.resize((w * 2, h * 2), Image.LANCZOS), 76)
    ink, key = '#161a16', '#2f4527'
    x = 640
    body = (f'<defs><clipPath id="b"><rect x="0" y="0" width="{w}" height="{h}" rx="15"/></clipPath></defs>'
            f'<image href="{uri}" x="0" y="0" width="{w}" height="{h}" clip-path="url(#b)" preserveAspectRatio="xMidYMid slice"/>'
            + text(x, 140, NAME, 40, ink, '700')
            + text(x, 176, 'Embedded robotics', 17, key)
            + text(x, 198, 'and vision engineer', 17, key)
            + text(x, 244, 'I build for society.', 15, ink)
            + f'<g fill="{ink}" opacity=".85">{mark(x, 56, 48)}</g>')
    return svg(w, h, body, f'{NAME}. {ROLE}. {LINE}', frame=False)


# ---- Where I work --------------------------------------------------------

def static(s):
    return re.sub(r'<style>.*?</style>\n?', '', s, flags=re.S)


SENTENCE = {
    'Oreyeon': 'Real-time vision for airport runway safety. I work on embedded perception for its Runway '
               'Surface Monitoring System, on NVIDIA Jetson.',
    'CNRS-L': "Lebanon's national council for scientific research, the public body behind its national "
              'research centers. I work on its data analysis, embedded, vision and surveying projects.',
    'Chronos': 'A technology and engineering laboratory in Lebanon. We incubate startups and work beside '
               'their founders as engineers, growing their ideas into working products.',
}


def work_row(i, job, t):
    """One row per employer: number, name, role and link, then two lines on what it is and what I do."""
    lines = parts.wrap(SENTENCE[job['org']], int((WIDTH - 100 - 40) / (14 * ADV)))
    assert len(lines) <= 2, (job['org'], lines)
    h = 92 + 21 * len(lines)
    num = f'{i + 1:02d}'
    m, g = t['fringe'][1], t['fringe'][0]
    idx = lambda fill, dx: text(34 + dx, 50, num, 26, fill, '700')
    body = (f'<g style="mix-blend-mode:{t["blend"]}" opacity=".85">{idx(m, -1)}{idx(g, 1)}</g>{idx(t["brand"], 0)}'
            + text(100, 49, job['org'], 22, t['ink'], '700')
            + text(100 + (len(job['org']) + 2) * 22 * ADV, 48, job['role'], 15, t['key'])
            + text(WIDTH - 34, 48, f'{job["site"]} ↗', 13, t['muted'], anchor='end')
            + f'<line x1="100" y1="66" x2="{WIDTH - 34}" y2="66" stroke="{t["edge"]}"/>'
            + ''.join(text(100, 92 + 21 * k, s, 14, t['fg']) for k, s in enumerate(lines)))
    return svg(WIDTH, h, body, f'{job["org"]}: {job["role"]}. {SENTENCE[job["org"]]}', t)


# ---- What I build --------------------------------------------------------

CARD_W = 480


def build_card(b, t, mode):
    pw, ph = CARD_W, 250
    im = fit(b['photo'], pw * 2, ph * 2, b['focus'])
    if mode == 'duo':
        dark, light = (('#1b2418', '#eef0e6') if t is SAGE['light'] else ('#0b0d0c', '#b7d3a8'))
        im = duotone(im, dark, light)
    uri = data_uri(im, 72)
    lines = parts.wrap(b['line'], int((CARD_W - 48) / (13 * ADV)))
    h = ph + 96 + 20 * 3  # every card as tall as the longest, so rows line up
    body = (f'<defs><clipPath id="c"><rect x="0" y="0" width="{CARD_W}" height="{h}" rx="15"/></clipPath></defs>'
            f'<image href="{uri}" x="0" y="0" width="{pw}" height="{ph}" clip-path="url(#c)" preserveAspectRatio="xMidYMid slice"/>'
            f'<rect x=".5" y=".5" width="{CARD_W - 1}" height="{h - 1}" rx="15" fill="none" stroke="{t["edge"]}"/>'
            + text(24, ph + 34, b['kicker'].upper(), 11, t['key'], ls='1.2')
            + text(24, ph + 62, b['title'], 18, t['ink'], '700')
            + ''.join(text(24, ph + 92 + 20 * k, s, 13, t['fg']) for k, s in enumerate(lines)))
    bg = f'<rect x="0" y="0" width="{CARD_W}" height="{h}" rx="15" fill="{t["bg"]}"/>'
    return svg(CARD_W, h, bg + body, f'{b["title"]}: {b["line"]}', frame=False)


def main():
    os.makedirs(OUT, exist_ok=True)
    for mode, t in SAGE.items():
        save(f'header-portrait-{mode}.svg', header_portrait(t))
        save(f'header-plate-{mode}.svg', header_plate(t))
        for i, job in enumerate(JOBS):
            save(f'work-{job["org"].lower()}-{mode}.svg', static(parts.work_svg(i, job, t)))
            save(f'row-{job["org"].lower()}-{mode}.svg', work_row(i, job, t))
        for i, b in enumerate(BUILDS):
            save(f'build-{i}-duo-{mode}.svg', build_card(b, t, 'duo'))
            save(f'build-{i}-color-{mode}.svg', build_card(b, t, 'color'))
        for name in ('section-where-i-work', 'section-what-i-build'):
            shutil.copy(os.path.join(KR, f'assets/parts/{name}-{mode}.svg'), OUT)
        for link in ('ramikronbi-com', 'linkedin', 'youtube', 'instagram', 'dev', 'medium', 'substack', 'email'):
            shutil.copy(os.path.join(KR, f'assets/parts/link-{link}-{mode}.svg'), OUT)
    save('header-banner.svg', header_banner())
    for f in sorted(os.listdir(OUT)):
        print(f'{os.path.getsize(os.path.join(OUT, f)) // 1024:5d} KB  {f}')


if __name__ == '__main__':
    main()
