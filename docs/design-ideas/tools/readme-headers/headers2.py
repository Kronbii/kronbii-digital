"""
Header options, round 3: new directions and mixes of round 2.
Same card, same words on the left; the drawing on the right changes.

    python3 headers2.py      (writes h3-*.svg into ../readme-preview/v4/)
"""
import math
import os

import cv2
import numpy as np

from headers import (ART_H, ART_W, ART_X, ART_Y, H, LABEL, LUM, MASK, OUT, PORTRAIT, SAGE, W, card,
                     esc, mono, sample, text_block, tone)

# Card-space mapping from the original portrait's pixels.
CROP_X, CROP_Y = 120, 150
S = ART_H / LUM.shape[0]


def at(ox, oy):
    return ART_X + (ox - CROP_X) * S, ART_Y + (oy - CROP_Y) * S


EYE, NOSE, MOUTH, CHIN, EAR = (at(405, 533), at(264, 634), at(322, 724), at(342, 852), at(692, 616))
HEAD = (*at(240, 190), *at(890, 900))

BLUR3 = cv2.GaussianBlur(LUM, (0, 0), 3)
BLUR6 = cv2.GaussianBlur(LUM, (0, 0), 6)
FORM = cv2.GaussianBlur(LUM, (0, 0), 28)
SOFT = cv2.GaussianBlur(MASK.astype(float), (0, 0), 1.2)
SOFT6 = cv2.GaussianBlur(MASK.astype(float), (0, 0), 6)


def light(t):
    return t is SAGE['light']


def ink(t):
    return t['ink'] if light(t) else '#e3ebde'


def mix(a, b, k):
    a = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join(f'{round(x + (y - x) * k):02x}' for x, y in zip(a, b))


def save(name, t, svg):
    with open(os.path.join(OUT, f'h3-{name}-{"light" if light(t) else "dark"}.svg'), 'w', encoding='utf-8') as f:
        f.write(svg)
    return len(svg)


# ---- Engraved lines, shared ------------------------------------------------

def engrave_d(t, gap=3.3, x0=ART_X, x1=ART_X + ART_W, hair=0.0, step=2.2):
    """Filled bands along horizontal lines, swelling with the portrait's tone; `hair` keeps them going outside it."""
    bands = []
    y = ART_Y + gap / 2
    while y < H:
        top, bot = [], []
        x = x0
        while x <= x1:
            mk = sample(x, y, SOFT)
            inside = mk is not None and mk > .5
            f = sample(x, y, FORM)
            wave = 1.1 * (f - .45) * (mk or 0) if f is not None else 0
            if inside:
                d = tone(t, sample(x, y, BLUR3))
                half = (.08 + .92 * d ** 1.6) * gap * .47
            elif hair:
                half = hair
            else:
                half = None
            if half is not None:
                top.append((x, y + wave - half))
                bot.append((x, y + wave + half))
            elif top:
                bands.append((top, bot))
                top, bot = [], []
            x += step
        if top:
            bands.append((top, bot))
        y += gap
    out = []
    for top, bot in bands:
        if len(top) > 1:
            out.append('M' + ' '.join(f'{px:.1f} {py:.1f}' for px, py in top + bot[::-1]) + 'Z')
    return ''.join(out)


def ring(cx, cy, r, t, ticks=48, every=6, color=None):
    color = color or t['muted']
    out = [f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r}" fill="none" stroke="{t["key"]}" stroke-width="1.1"/>']
    for k in range(ticks):
        a = k * math.tau / ticks
        r2 = r + (10 if k % every == 0 else 7)
        out.append(f'<line x1="{cx + (r + 4) * math.cos(a):.1f}" y1="{cy + (r + 4) * math.sin(a):.1f}" '
                   f'x2="{cx + r2 * math.cos(a):.1f}" y2="{cy + r2 * math.sin(a):.1f}" stroke="{color}" stroke-width=".8"/>')
    return ''.join(out)


# ---- F · Engraving under a lens ---------------------------------------------

def engraving_lens(t):
    d = engrave_d(t)
    cx, cy, r, zoom = EYE[0] + 6, EYE[1] - 2, 44, 1.45
    m, g = t['fringe'][1], t['fringe'][0]
    mag = f'translate({cx:.1f} {cy:.1f}) scale({zoom}) translate({-cx:.1f} {-cy:.1f})'
    body = (f'<defs><clipPath id="lens"><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r}"/></clipPath></defs>'
            f'<path d="{d}" fill="{ink(t)}"/>'
            f'<g clip-path="url(#lens)"><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r}" fill="{t["bg"]}"/>'
            f'<g transform="{mag}"><g style="mix-blend-mode:{t["blend"]}" opacity=".95">'
            f'<path d="{d}" fill="{m}" transform="translate(0 -.9)"/><path d="{d}" fill="{g}" transform="translate(0 .9)"/></g>'
            f'<path d="{d}" fill="{ink(t)}" opacity=".55"/></g></g>'
            + ring(cx, cy, r, t) + text_block(t))
    return card(t, body, LABEL + ' Beside it, my profile as an engraving, with a lens over the eye that splits the lines into green and magenta.')


# ---- G · A field of hairlines that swells into the portrait -------------------

def hairlines(t):
    d = engrave_d(t, gap=3.6, x0=470, x1=W, hair=.28, step=2.4)
    body = (f'<defs><linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="560" y1="0" x2="760" y2="0">'
            f'<stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>'
            f'<mask id="fm"><rect width="{W}" height="{H}" fill="url(#fade)"/></mask></defs>'
            f'<g mask="url(#fm)"><path d="{d}" fill="{ink(t)}"/></g>' + text_block(t))
    return card(t, body, LABEL + ' Beside it, fine ruled lines that swell into my profile.')


# ---- H · Ridgelines ---------------------------------------------------------

def ridgelines(t):
    x0, x1 = 600, W - 24
    gap = 7.5
    rows = []
    y = ART_Y + 26
    while y < H + 30:
        pts = []
        x = x0
        while x <= x1:
            mk = sample(x, y, SOFT6)
            lum = sample(x, y, BLUR6)
            lift = 0
            if mk is not None:
                # the silhouette lifts each line; its light and shade ripple on top
                lift = mk * (7 + 15 * (lum if light(t) else lum) ** 1.2)
            edge = min(1, (x - x0) / 40, (x1 - x) / 40)
            pts.append((x, y - lift * edge))
            x += 2
        rows.append(pts)
        y += gap
    out = []
    for pts in rows:
        line = ' '.join(f'{px:.1f} {py:.1f}' for px, py in pts)
        out.append(f'<path d="M{pts[0][0]:.1f} {H + 2} L{line} L{pts[-1][0]:.1f} {H + 2}Z" fill="{t["bg"]}" stroke="none"/>'
                   f'<path d="M{line}" fill="none" stroke="{ink(t)}" stroke-width="1"/>')
    return card(t, ''.join(out) + text_block(t),
                LABEL + ' Beside it, my profile rising out of rows of lines, like a ridgeline plot.')


# ---- J · A portrait written in words ------------------------------------------

WORDS = 'rami kronbi · i build for society · robotics · embedded systems · computer vision · '


def words(t):
    size, lh = 6.4, 7
    adv = size * .6
    levels = [.12, .3, .5, .72, 1]
    stream = 0
    texts = []
    y = ART_Y + lh
    while y < H + lh:
        x = ART_X
        run = []
        cur = None

        def flush():
            if run:
                texts.append((y, run[:]))
                run.clear()
        while x <= ART_X + ART_W:
            mk = sample(x + adv / 2, y - size / 3, SOFT)
            if mk is not None and mk > .5:
                d = tone(t, sample(x + adv / 2, y - size / 3, BLUR3))
                lv = min(levels, key=lambda v: abs(v - (.12 + .88 * d)))
                ch = WORDS[stream % len(WORDS)]
                stream += 1
                run.append((x, ch, lv))
            else:
                flush()
            x += adv
        flush()
        y += lh
    out = [f'<g font-family="Menlo,Consolas,DejaVu Sans Mono,monospace" font-size="{size}" fill="{ink(t)}" '
           f'font-weight="700" style="white-space:pre">']
    for y, run in texts:
        spans, start = [], 0
        for i in range(1, len(run) + 1):
            if i == len(run) or run[i][2] != run[start][2]:
                s = ''.join(c for _, c, _ in run[start:i])
                spans.append(f'<tspan x="{run[start][0]:.1f}" fill-opacity="{run[start][2]}">{esc(s)}</tspan>')
                start = i
        out.append(f'<text y="{y:.1f}">{"".join(spans)}</text>')
    out.append('</g>')
    return card(t, ''.join(out) + text_block(t),
                LABEL + ' Beside it, my profile written in tiny letters: robotics, embedded systems, computer vision.')


# ---- K · Circuit traces -----------------------------------------------------

def circuit(t):
    small = cv2.resize(MASK.astype(np.uint8) * 255, (ART_W, ART_H), interpolation=cv2.INTER_AREA)
    blur = cv2.GaussianBlur(cv2.resize(LUM, (ART_W, ART_H), interpolation=cv2.INTER_AREA), (0, 0), 5)
    paths = []

    def route(poly):
        pts = [(ART_X + x, ART_Y + y) for x, y in poly]
        out = [pts[0]]
        for (ax, ay), (bx, by) in zip(pts, pts[1:] + pts[:1]):
            dx, dy = bx - ax, by - ay
            k = min(abs(dx), abs(dy))
            out.append((ax + math.copysign(k, dx), ay + math.copysign(k, dy)))
            out.append((bx, by))
        return out

    def trace(binary, eps, min_len):
        cs, _ = cv2.findContours(binary.astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        res = []
        for c in cs:
            if cv2.arcLength(c, True) < min_len:
                continue
            res.append(route([tuple(p) for p in cv2.approxPolyDP(c, eps, True)[:, 0, :].tolist()]))
        return res

    outline = trace(small > 127, 3.5, 60)
    inner = []
    for lv in (.3, .55):
        inner += trace((blur > lv) & (small > 127), 4, 70)
    key = t['key']
    vias = []
    for poly in outline + inner:
        for i, (x, y) in enumerate(poly):
            if i % 9 == 4 and y < H - 6:
                vias.append((x, y))
    d_out = ''.join('M' + ' '.join(f'{x:.1f} {y:.1f}' for x, y in p) for p in outline)
    d_in = ''.join('M' + ' '.join(f'{x:.1f} {y:.1f}' for x, y in p) for p in inner)
    via = ''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.6" fill="{t["bg"]}" stroke="{ink(t)}" stroke-width="1.1"/>'
                  for x, y in vias)
    ex, ey = EYE
    pad = (f'<circle cx="{ex:.1f}" cy="{ey:.1f}" r="4.6" fill="{key}"/>'
           f'<circle cx="{ex:.1f}" cy="{ey:.1f}" r="1.6" fill="{t["bg"]}"/>')
    body = (f'<g fill="none" stroke-linejoin="round" stroke-linecap="round">'
            f'<path d="{d_out}" stroke="{key}" stroke-width="2"/>'
            f'<path d="{d_in}" stroke="{key}" stroke-width="1.1" opacity=".75"/></g>' + via + pad + text_block(t))
    return card(t, body, LABEL + ' Beside it, my profile routed as circuit-board traces, with vias and a pad for the eye.')


# ---- L · LiDAR point cloud ----------------------------------------------------

def lidar(t):
    ox, oy = ART_X - 420, H + 520           # the scanner, far off below left: its rings curve gently
    g, m = t['fringe']
    bins = 6
    near = [[] for _ in range(bins)]
    far = []
    r0 = math.hypot(ART_X - ox, ART_Y - oy) - 30
    r1 = math.hypot(ART_X + ART_W - ox, H - oy) + 30
    r = r1
    ring_i = 0
    while r > r0 - 400:
        a = math.atan2(ART_Y - 40 - oy, ART_X - 60 - ox)
        a_end = math.atan2(H - oy, ART_X + ART_W + 40 - ox)
        da = 2.5 / r
        aa = min(a, a_end)
        while aa <= max(a, a_end):
            x, y = ox + r * math.cos(aa), oy + r * math.sin(aa)
            aa += da
            if not (0 <= y <= H):
                continue
            mk = sample(x, y, SOFT)
            if mk is not None and mk > .5:
                dd = tone(t, sample(x, y, BLUR3))
                near[min(bins - 1, int(dd * bins))].append((x, y, .55 + .75 * dd))
            elif ART_X - 50 < x < ART_X + ART_W + 40 and ring_i % 2 == 0 and int(aa / da) % 3 == 0:
                far.append((x, y))
        r -= 4.4
        ring_i += 1

    def dots(pts, rr=None):
        return ''.join(f'M{x - (rr or q):.1f} {y:.1f}h{2 * (rr or q):.1f}' for x, y, *rest in pts for q in [rest[0] if rest else rr])

    out = [f'<path d="{dots(far, .5)}" stroke="{t["muted"]}" stroke-width="1" stroke-linecap="round" opacity=".35"/>']
    for i, pts in enumerate(near):
        col = mix(m, g, i / (bins - 1))
        out.append(f'<path d="{dots(pts)}" stroke="{col}" stroke-width="1.7" stroke-linecap="round"/>')
    return card(t, ''.join(out) + text_block(t),
                LABEL + ' Beside it, my profile as a lidar point cloud, its scan rings coloured from magenta to green.')


# ---- N · The photo, through a lens --------------------------------------------

def photo_lens(t):
    import base64
    from PIL import Image, ImageOps
    im = Image.open(PORTRAIT).convert('RGB').crop((170, 130, 1070, 1030))
    im = im.resize((560, 560), Image.LANCZOS)
    import io
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=80, optimize=True, progressive=True)
    uri = 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()
    cx, cy, r = W - 190, H / 2, 136
    m, g = t['fringe'][1], t['fringe'][0]
    body = (f'<defs><clipPath id="ph"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath></defs>'
            f'<g style="mix-blend-mode:{t["blend"]}" opacity=".9">'
            f'<circle cx="{cx - 3}" cy="{cy}" r="{r}" fill="none" stroke="{m}" stroke-width="2"/>'
            f'<circle cx="{cx + 3}" cy="{cy}" r="{r}" fill="none" stroke="{g}" stroke-width="2"/></g>'
            f'<image href="{uri}" x="{cx - r}" y="{cy - r}" width="{2 * r}" height="{2 * r}" clip-path="url(#ph)"/>'
            + ring(cx, cy, r + 10, t, ticks=72, every=9) + text_block(t))
    return card(t, body, LABEL + ' Beside it, my portrait seen through a round lens with a green and magenta edge.')


# ---- O · Engraving, printed out of register --------------------------------------

def chroma_engraving(t):
    d = engrave_d(t)
    m, g = t['fringe'][1], t['fringe'][0]
    body = (f'<g style="mix-blend-mode:{t["blend"]}"><path d="{d}" fill="{m}" transform="translate(-1.4 -.8)"/>'
            f'<path d="{d}" fill="{g}" transform="translate(1.4 .8)"/></g>'
            f'<path d="{d}" fill="{ink(t)}" opacity=".82"/>' + text_block(t))
    return card(t, body, LABEL + ' Beside it, my profile as an engraving printed slightly out of register in green and magenta.')


# ---- R · Engraving, seen by a vision model ---------------------------------------

def detected(t):
    d = engrave_d(t)
    x0, y0, x1, y1 = HEAD
    key = t['key']
    L = 16

    def corner(x, y, sx, sy):
        return f'M{x + sx * L:.1f} {y:.1f}H{x:.1f}V{y + sy * L:.1f}'
    box = (f'<path d="{corner(x0, y0, 1, 1)}{corner(x1, y0, -1, 1)}{corner(x0, y1, 1, -1)}{corner(x1, y1, -1, -1)}" '
           f'fill="none" stroke="{key}" stroke-width="1.6"/>'
           f'<rect x="{x0:.1f}" y="{y0:.1f}" width="{x1 - x0:.1f}" height="{y1 - y0:.1f}" fill="none" stroke="{key}" stroke-width=".6" stroke-dasharray="2 4" opacity=".7"/>')
    label = (f'<rect x="{x0:.1f}" y="{y0 - 19:.1f}" width="86" height="15" rx="2" fill="{key}"/>'
             + mono(x0 + 6, y0 - 8, 'person 0.99', 10, t['bg'], ls=.3))
    pts = [EAR, EYE, NOSE, MOUTH, CHIN]
    bones = [(EAR, EYE), (EYE, NOSE), (NOSE, MOUTH), (MOUTH, CHIN), (EAR, CHIN)]
    sk = ''.join(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{key}" stroke-width="1" opacity=".85"/>'
                 for a, b in bones)
    kp = ''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3" fill="{t["bg"]}" stroke="{key}" stroke-width="1.4"/>' for x, y in pts)
    body = f'<path d="{d}" fill="{ink(t)}" opacity=".88"/>' + box + label + sk + kp + text_block(t)
    return card(t, body, LABEL + ' Beside it, my profile as an engraving, boxed and marked with face keypoints the way a vision model sees it.')


# ---- S · One line ---------------------------------------------------------------

def one_line(t, n=1500, seed=7):
    rng = np.random.default_rng(seed)
    pts = []
    while len(pts) < n:
        x = rng.uniform(ART_X, ART_X + ART_W)
        y = rng.uniform(ART_Y, H)
        mk = sample(x, y, SOFT)
        if mk is None or mk < .5:
            continue
        p = .06 + .94 * tone(t, sample(x, y, BLUR3)) ** 1.6
        if rng.uniform() < p:
            pts.append((x, y))
    P = np.array(pts)
    # a short tour: nearest neighbour, then 2-opt over each point's nearest neighbours
    left = np.ones(len(P), bool)
    order = [int(np.argmin(P[:, 1]))]
    left[order[0]] = False
    for _ in range(len(P) - 1):
        d = np.hypot(*(P - P[order[-1]]).T)
        d[~left] = np.inf
        j = int(np.argmin(d))
        order.append(j)
        left[j] = False
    order = np.array(order)
    from scipy.spatial import cKDTree  # noqa
    tree = cKDTree(P)
    nbrs = tree.query(P, 9)[1][:, 1:]
    for _ in range(6):
        pos = np.empty(len(order), int)
        pos[order] = np.arange(len(order))
        improved = False
        for i in range(len(order) - 1):
            a, b = order[i], order[i + 1]
            for c in nbrs[a]:
                j = pos[c]
                if j <= i + 1 or j >= len(order) - 1:
                    continue
                dd = order[j + 1]
                before = np.hypot(*(P[a] - P[b])) + np.hypot(*(P[c] - P[dd]))
                after = np.hypot(*(P[a] - P[c])) + np.hypot(*(P[b] - P[dd]))
                if after < before - 1e-6:
                    order[i + 1:j + 1] = order[i + 1:j + 1][::-1]
                    pos[order] = np.arange(len(order))
                    improved = True
                    break
        if not improved:
            break
    Q = P[order]
    mids = (Q[:-1] + Q[1:]) / 2
    d = f'M{Q[0][0]:.1f} {Q[0][1]:.1f}' + ''.join(
        f'Q{Q[i][0]:.1f} {Q[i][1]:.1f} {mids[i][0]:.1f} {mids[i][1]:.1f}' for i in range(1, len(Q) - 1))
    body = f'<path d="{d}" fill="none" stroke="{ink(t)}" stroke-width=".8" stroke-linejoin="round"/>' + text_block(t)
    return card(t, body, LABEL + ' Beside it, my profile drawn with one continuous line.')


ALL = [('engraving-lens', engraving_lens), ('hairlines', hairlines), ('ridgelines', ridgelines), ('words', words),
       ('circuit', circuit), ('lidar', lidar), ('photo-lens', photo_lens), ('chroma-engraving', chroma_engraving),
       ('detected', detected), ('one-line', one_line)]


def main(only=None):
    for name, fn in ALL:
        if only and name not in only:
            continue
        sizes = [save(name, t, fn(t)) for t in SAGE.values()]
        print(f'{name:18s} {max(sizes) // 1024} KB')


if __name__ == '__main__':
    import sys
    main(sys.argv[1:] or None)
