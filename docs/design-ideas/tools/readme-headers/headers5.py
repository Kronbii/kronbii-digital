"""
Header options, round 6: mixes of the favourites (contour map, emblem
constellation, type specimen).

    python3 headers5.py [name ...]     (writes h6-*.svg into ../readme-preview/v4/)
"""
import math
import os
import re
import subprocess
import tempfile

import cv2
import numpy as np

from headers import CAPS, LABEL, LINE, NAME, NOW, OUT, SAGE, SERIF, SERIF_TEXT, W, card, mono, text_block
from headers3 import emblem_points, fade_mask, fringe, ink, light, noise
from headers4 import terrain
from card import MARK  # noqa: E402  (headers puts ~/repos/Kronbii on the path)

H = 360


# ---- shared ------------------------------------------------------------------

def emblem_polys(x, y, width, n=24):
    """The emblem's outline as polygons in card space (cubic segments flattened)."""
    s = width / 108
    polys = []
    for sub in re.findall(r'd="([^"]+)"', MARK):
        pts, cur = [], None
        for seg in re.findall(r'[MCLZ][^MCLZ]*', sub):
            nums = [float(v) for v in re.findall(r'-?\d+\.?\d*', seg[1:])]
            if seg[0] in 'ML':
                cur = (nums[0], nums[1])
                pts.append(cur)
            elif seg[0] == 'C':
                for j in range(0, len(nums), 6):
                    p0, p1, p2, p3 = cur, nums[j:j + 2], nums[j + 2:j + 4], nums[j + 4:j + 6]
                    for k in range(1, n + 1):
                        u = k / n
                        pts.append(tuple((1 - u) ** 3 * p0[i] + 3 * (1 - u) ** 2 * u * p1[i] + 3 * (1 - u) * u * u * p2[i] + u ** 3 * p3[i]
                                         for i in range(2)))
                    cur = tuple(p3)
        polys.append(np.array([(x + (px - 8) * s, y + (py - 14) * s) for px, py in pts]))
    return polys


def iso_lines(f, levels, eps=.6, min_len=24, scale=1.0):
    """One SVG path per level band: (level index, path data)."""
    out = []
    for i, lv in enumerate(levels):
        cs, _ = cv2.findContours((f > lv).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        d = []
        for c in cs:
            if cv2.arcLength(c, True) < min_len:
                continue
            c = cv2.approxPolyDP(c, eps, True)[:, 0, :] * scale
            d.append('M' + ' '.join(f'{x:g} {y:g}' for x, y in c) + 'Z')
        out.append((i, ''.join(d)))
    return out


# ---- 1 · The emblem as an island ---------------------------------------------------

def emblem_island(t):
    mask = np.zeros((H, W), np.uint8)
    for p in emblem_polys(628, 26, 300):
        cv2.fillPoly(mask, [np.round(p).astype(np.int32)], 255)
    m = mask.astype(float) / 255
    f = (1.0 * cv2.GaussianBlur(m, (0, 0), 22) + .55 * cv2.GaussianBlur(m, (0, 0), 7)
         + .07 * noise((H, W), 21, scales=(60, 24, 9), weights=(.6, .3, .1)))
    f = cv2.GaussianBlur(f, (0, 0), 1.5)
    lo, hi = np.percentile(f, 62), f.max()
    levels = np.linspace(lo, hi - .03 * (hi - lo), 16)
    bands = iso_lines(f, levels)
    top = ''.join(d for i, d in bands if i >= len(levels) - 2)
    rest = ''.join(d for i, d in bands if i < len(levels) - 2)
    out = (f'<defs>{fade_mask("ef", 500, 660)}</defs><g mask="url(#ef)">'
           f'<path d="{rest}" fill="none" stroke="{ink(t)}" stroke-width=".7" opacity=".55"/></g>'
           + fringe(top, t, 1.6, 0, .9, stroke=1.2)
           + f'<path d="{top}" fill="none" stroke="{t["key"]}" stroke-width="1.2"/>' + text_block(t))
    return card(t, out, LABEL + ' Beside it, contour lines of an island shaped like my emblem, its highest ground ringed in green and magenta.')


# ---- 2 · The name, ringed by contour lines ---------------------------------------------

def name_rings(t):
    h, size, base, cx = 360, 128, 206, W / 2
    name = SERIF.path(NAME, cx, base, size, anchor='middle')
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{h}" viewBox="0 0 {W} {h}">'
           f'<rect width="{W}" height="{h}" fill="#000"/><path d="{name}" fill="#fff"/></svg>')
    with tempfile.TemporaryDirectory() as tmp:
        src, png = os.path.join(tmp, 'n.svg'), os.path.join(tmp, 'n.png')
        open(src, 'w').write(svg)
        subprocess.run(['rsvg-convert', '-o', png, src], check=True)
        mask = cv2.imread(png, cv2.IMREAD_GRAYSCALE)
    dist = cv2.distanceTransform((mask < 128).astype(np.uint8), cv2.DIST_L2, 5)
    dist = dist + 7 * (noise((h, W), 4, scales=(48, 18), weights=(.7, .3)) - .5)   # a little terrain in the falloff
    rings = [9, 17, 26, 36, 48, 62]
    paths = iso_lines(-dist, [-r for r in rings], eps=.7, min_len=40)
    out = []
    for i, d in paths:
        op = .6 - .09 * i
        if i == 0:
            out.append(fringe(d, t, 1.3, 0, .7, stroke=.9) + f'<path d="{d}" fill="none" stroke="{t["key"]}" stroke-width=".9"/>')
        else:
            out.append(f'<path d="{d}" fill="none" stroke="{ink(t)}" stroke-width=".7" opacity="{op:.2f}"/>')
    words = (mono(cx, 40, CAPS, 12, t['key'], ls=2.6, anchor='middle')
             + f'<path d="{SERIF_TEXT.path(LINE, cx, 310, 25, anchor="middle")}" fill="{t["fg"]}"/>'
             + mono(cx, 338, NOW, 13, t['muted'], ls=.4, anchor='middle'))
    body = ''.join(out) + f'<path d="{name}" fill="{ink(t)}"/>' + words
    return card(t, body, LABEL + ' My name rising out of contour lines, like a summit on a map.', h)


# ---- 3 · The emblem constellation, over the contour map ------------------------------

def sky_over_map(t):
    f = terrain()
    levels = np.linspace(f.min() + .05, f.max() - .02, 15)
    lines = ''.join(d for _, d in iso_lines(f, levels, scale=2))
    stars = emblem_points(640, 30, 290)
    rng = np.random.default_rng(5)
    m, g = t['fringe'][1], t['fringe'][0]
    links = 'M' + ' '.join(f'{x:.1f} {y:.1f}' for x, y in stars)
    dots = []
    for x, y in stars:
        r = 1.4 + 2.2 * rng.random() ** 2
        if r > 2.6:
            dots.append(f'<g style="mix-blend-mode:{t["blend"]}" opacity=".8"><circle cx="{x - 1.4:.1f}" cy="{y:.1f}" r="{r + 1:.1f}" fill="{m}"/>'
                        f'<circle cx="{x + 1.4:.1f}" cy="{y:.1f}" r="{r + 1:.1f}" fill="{g}"/></g>')
        dots.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{ink(t)}"/>')
    out = (f'<defs>{fade_mask("mf", 500, 680)}</defs><g mask="url(#mf)">'
           f'<path d="{lines}" fill="none" stroke="{ink(t)}" stroke-width=".7" opacity=".26"/></g>'
           f'<path d="{links}" fill="none" stroke="{t["key"]}" stroke-width=".7" opacity=".85"/>'
           + ''.join(dots) + text_block(t))
    return card(t, out, LABEL + ' Beside it, my emblem traced as a constellation over a faint contour map.')


ALL = [('emblem-island', emblem_island), ('name-rings', name_rings), ('sky-over-map', sky_over_map)]


def main(only=None):
    for name, fn in ALL:
        if only and name not in only:
            continue
        size = 0
        for mode, t in SAGE.items():
            s = fn(t)
            size = max(size, len(s))
            with open(os.path.join(OUT, f'h6-{name}-{mode}.svg'), 'w', encoding='utf-8') as f:
                f.write(s)
        print(f'{name:14s} {size // 1024} KB')


if __name__ == '__main__':
    import sys
    main(sys.argv[1:] or None)
