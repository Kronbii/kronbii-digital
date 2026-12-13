"""Builds tmp/readme-preview/v4/index.html: every draft option in GitHub light and dark."""
import os

OUT = os.path.expanduser('~/repos/portfolio-website/tmp/readme-preview/v4')
LINKS = ('ramikronbi-com', 'linkedin', 'youtube', 'instagram', 'dev', 'medium', 'substack', 'email')
WORK = ('oreyeon', 'cnrs-l', 'chronos')


def both(fn):
    """fn(mode) -> html for one README column; returns the light and dark columns side by side."""
    return ''.join(f'<div class="gh {m}"><div class="md">{fn(m)}</div></div>' for m in ('light', 'dark'))


def img(name, mode=None, cls=''):
    src = f'{name}-{mode}.svg' if mode else f'{name}.svg'
    return f'<img class="{cls}" src="{src}" alt="">'


def pills(m):
    return '<p align="center">' + ' '.join(img(f'link-{l}', m) for l in LINKS) + '</p>'


def text_header(m):
    return ('<h1 align="center" class="plain">Rami Kronbi</h1>'
            '<p align="center">Embedded robotics and vision engineer. I build for society: robotics, embedded systems, computer vision.</p>'
            '<p align="center"><a>ramikronbi.com</a> · <a>LinkedIn</a> · <a>YouTube</a> · <a>Instagram</a> · <a>DEV</a> · <a>Medium</a> · <a>Substack</a> · <a>Email</a></p>')


def build_list(m):
    return ('<h2>What I build</h2><ul>'
            '<li><a><b>Landmine detection and extraction robot</b></a>: a mine-detection rover with a 6-DoF extraction arm, for a Lebanese Army initiative; I built its autonomy software.</li>'
            '<li><a><b>OmniSign</b></a>: recognizes Lebanese Sign Language from a camera in real time and turns it into text on phones, the web, and offline devices.</li>'
            '<li><a><b>BEMO, the smart interactive desk</b></a>: a desk that sees how you sit and adjusts its own height and tilt, with instant light feedback.</li>'
            '<li><a><b>5-inch carbon-fiber FPV drone</b></a>: designed around thrust, weight and current calculations, and tuned in Betaflight down to GPS and return-to-home.</li>'
            '</ul>')


def cards(kind):
    return lambda m: (img('section-what-i-build', m) + '<p align="center">'
                      + ''.join(img(f'build-{i}-{kind}', m, 'half') + ('<br>' if i == 1 else '') for i in range(4)) + '</p>')


GROUPS = [
    ('Mixes of your favourites (new)', [
        ('A · Your emblem as an island', 'The contour map you loved, but the land is shaped like your emblem: the bird rises out of the terrain, its highest ground ringed in green and magenta.', 'h6-emblem-island'),
        ('B · Your name as the summit', 'The type specimen and the contour map together: your name rises out of contour lines like a peak on a map, the first ring in green and magenta.', 'h6-name-rings'),
        ('C · Constellation over the map', 'The emblem constellation, laid over a faint contour map.', 'h6-sky-over-map'),
    ]),
    ('Finalists from your notes', [
        ('Contour map (round 4)', 'You said it is amazing.', 'h4-topo'),
        ('Emblem constellation (round 4)', 'You said it is the nicest of all.', 'h4-constellation'),
        ('Type specimen (round 4)', 'You said it is very nice.', 'h4-specimen'),
        ('Focus on the people (round 5, B)', 'Nicer than A.', 'h5-focus-society'),
        ('Rover route (round 5)', 'Nicer than the survey.', 'h5-rover'),
        ('Arm kinematics (round 5, E)', 'Nice, maybe too specific.', 'h5-arm'),
        ('LiDAR scan (round 5, F)', 'Nice, maybe too specific.', 'h5-lidar'),
    ]),
]


def shot(k):
    return lambda m: img(k, m)


OPTIONS = [(sec, [(t, why, shot(k)) for t, why, k in opts]) for sec, opts in GROUPS] + [
    ('Picked so far', [
        ('Where I work · one line each, with two lines under it', '',
         lambda m: img('section-where-i-work', m) + '<p align="center">' + '<br>'.join(img(f'row-{w}', m) for w in WORK) + '</p>'),
        ('What I build · photo cards, natural colour', '', cards('color')),
    ]),
]

CSS = """*{box-sizing:border-box}body{margin:0;font:15px/1.5 -apple-system,"Segoe UI",Helvetica,Arial,sans-serif;background:#eaeaea;color:#1f2328}
header.top{padding:28px 32px 8px}header.top h1{margin:0 0 6px;font-size:24px}header.top p{margin:0;color:#59636e;max-width:820px}
h2.sec{margin:36px 32px 0;font-size:20px;border-bottom:1px solid #ccc;padding-bottom:6px}
.opt{margin:18px 32px 0}.opt h3{margin:0;font-size:16px}.opt p.why{margin:2px 0 10px;color:#59636e;max-width:820px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.gh{border:1px solid #d1d9e0;border-radius:6px;padding:20px;min-width:0}
.gh.light{background:#fff;color:#1f2328}.gh.dark{background:#0d1117;color:#f0f6fc;border-color:#3d444d}
.md img{max-width:100%;vertical-align:middle}.md img.half{width:49%;margin:0 .5% 6px}
.md p{margin:0 0 12px}.md a{color:#0969da;text-decoration:none}.dark .md a{color:#4493f8}
.md h1.plain{font-size:2em;margin:0 0 8px;font-weight:600;border-bottom:1px solid #d1d9e0;padding-bottom:.3em}.dark .md h1.plain{border-color:#3d444d}
.md h2{font-size:1.5em;font-weight:600;border-bottom:1px solid #d1d9e0;padding-bottom:.3em;margin:0 0 12px}.dark .md h2{border-color:#3d444d}
.md ul{padding-left:2em;margin:0}.md li{margin:4px 0}"""


def main():
    html = [f'<!doctype html><html><head><meta charset="utf-8"><title>README v4 options</title><style>{CSS}</style></head><body>',
            '<header class="top"><h1>Shorter, still README: finalists</h1><p>Nothing here moves. Each option is shown as it would sit on GitHub, light on the left and dark on the right. Header cards are shown without the link pills, which stay under whichever you pick. Nothing has been pushed.</p></header>']
    for sec, opts in OPTIONS:
        html.append(f'<h2 class="sec">{sec}</h2>')
        for title, why, fn in opts:
            slug = (sec + '-' + title.split(' · ')[0]).lower().replace(' ', '-')
            html.append(f'<section class="opt" id="{slug}"><h3>{title}</h3><p class="why">{why}</p><div class="row">{both(fn)}</div></section>')
    html.append('<div style="height:60px"></div></body></html>')
    with open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(html))


if __name__ == '__main__':
    main()
