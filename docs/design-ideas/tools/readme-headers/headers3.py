"""
Header options, round 4: no photo. Type, optics and engineering ideas, and
mixes of round 2's lens and letterpress.

    python3 headers3.py [name ...]     (writes h4-*.svg into ../readme-preview/v4/)
"""
import math
import os
import re

import cv2
import numpy as np
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

from headers import (CAPS, LABEL, LINE, NAME, NOW, OUT, SAGE, SERIF, SERIF_TEXT, W, card, esc, mark, mono,
                     text_block)
from card import MARK  # noqa: E402  (headers puts ~/repos/Kronbii on the path)

H = 360


def light(t):
    return t is SAGE['light']


def ink(t):
    return t['ink'] if light(t) else '#e3ebde'


def glyphs(face, s, x, y, size, anchor='start'):
    """Each glyph of s as its own path, with where it sits and its bounds."""
    if anchor == 'middle':
        x -= face.width(s, size) / 2
    k = size / face.upm
    names = [face.cmap[ord(c)] for c in s]
    out, cx = [], 0
    for i, n in enumerate(names):
        tr = (k, 0, 0, -k, x + cx * k, y)
        pen, bp = SVGPathPen(face.glyphs), BoundsPen(face.glyphs)
        face.glyphs[n].draw(TransformPen(pen, tr))
        face.glyphs[n].draw(TransformPen(bp, tr))
        out.append(dict(ch=s[i], d=pen.getCommands(), x=x + cx * k, bounds=bp.bounds))
        cx += face.hmtx[n][0]
        if i + 1 < len(names):
            cx += face.kern.get((n, names[i + 1]), 0)
    return out


def fringe(d, t, dx=2.0, dy=0.0, op=.85, stroke=None):
    m, g = t['fringe'][1], t['fringe'][0]
    if stroke:
        a = f'fill="none" stroke="{m}" stroke-width="{stroke}"'
        b = f'fill="none" stroke="{g}" stroke-width="{stroke}"'
    else:
        a, b = f'fill="{m}"', f'fill="{g}"'
    return (f'<g style="mix-blend-mode:{t["blend"]}" opacity="{op}"><path d="{d}" {a} transform="translate({-dx:g} {-dy:g})"/>'
            f'<path d="{d}" {b} transform="translate({dx:g} {dy:g})"/></g>')


def fade_mask(id_, x0, x1, h=H, reverse=False):
    a, b = ('#fff', '#000') if reverse else ('#000', '#fff')
    return (f'<linearGradient id="{id_}g" gradientUnits="userSpaceOnUse" x1="{x0}" y1="0" x2="{x1}" y2="0">'
            f'<stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
            f'<mask id="{id_}"><rect width="{W}" height="{h}" fill="url(#{id_}g)"/></mask>')


def centred_words(t, caps_y, line_y, now_y, cx=W / 2):
    return (mono(cx, caps_y, CAPS, 12, t['key'], ls=2.6, anchor='middle')
            + f'<path d="{SERIF_TEXT.path(LINE, cx, line_y, 27, anchor="middle")}" fill="{t["fg"]}"/>'
            + mono(cx, now_y, NOW, 13, t['muted'], ls=.4, anchor='middle'))


def ring(cx, cy, r, t, ticks=48, every=6):
    out = [f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="none" stroke="{t["key"]}" stroke-width="1.1"/>']
    for k in range(ticks):
        a = k * math.tau / ticks
        r2 = r + (10 if k % every == 0 else 7)
        out.append(f'<line x1="{cx + (r + 4) * math.cos(a):.1f}" y1="{cy + (r + 4) * math.sin(a):.1f}" '
                   f'x2="{cx + r2 * math.cos(a):.1f}" y2="{cy + r2 * math.sin(a):.1f}" stroke="{t["muted"]}" stroke-width=".8"/>')
    return ''.join(out)


# ---- 1 · Focus pull ------------------------------------------------------------

def focus(t):
    h, size, base, cx = 330, 118, 196, W / 2
    gl = glyphs(SERIF, NAME, cx, base, size, 'middle')
    fi = NAME.index('K') + .5          # focus between K and r
    defs, body = [], []
    for i, g in enumerate(gl):
        if g['bounds'] is None:
            continue
        sig = max(0, abs(i - fi) - 1.0) * .7
        off = .25 + .6 * sig
        f = ''
        if sig > .05:
            defs.append(f'<filter id="b{i}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="{sig:.2f}"/></filter>')
            f = f' filter="url(#b{i})"'
        body.append(f'<g{f}>{fringe(g["d"], t, off)}<path d="{g["d"]}" fill="{t["ink"] if light(t) else ink(t)}"/></g>')
    k, r = gl[NAME.index('K')]['bounds'], gl[NAME.index('K') + 1]['bounds']
    x0, y0, x1, y1 = k[0] - 12, min(k[1], r[1]) - 12, r[2] + 12, max(k[3], r[3]) + 12
    L = 11
    af = (f'<path d="M{x0 + L} {y1}H{x0}V{y1 - L}M{x1 - L} {y1}H{x1}V{y1 - L}M{x0 + L} {y0}H{x0}V{y0 + L}M{x1 - L} {y0}H{x1}V{y0 + L}" '
          f'fill="none" stroke="{t["key"]}" stroke-width="1.3"/>')
    out = (f'<defs>{"".join(defs)}</defs>' + ''.join(body) + af + centred_words(t, 62, 266, 298))
    return card(t, out, LABEL + ' My name in a shallow focus: sharp at the K, softening and splitting into green and magenta toward each end.', h)


# ---- 2 · Chromatic aberration, as an optics diagram ------------------------------

def rays(t):
    ay, lx, lh = 180, 858, 128
    foci = [(668, t['fringe'][0]), (628, t['fringe'][1])]    # green comes to focus nearer the lens
    x_end = 540
    parts = [f'<line x1="{x_end}" y1="{ay}" x2="{W - 16}" y2="{ay}" stroke="{t["muted"]}" stroke-width=".8" stroke-dasharray="2 5"/>']
    lens = (f'<path d="M{lx} {ay - lh}Q{lx + 34} {ay} {lx} {ay + lh}Q{lx - 34} {ay} {lx} {ay - lh}Z" '
            f'fill="{t["key"]}" fill-opacity=".07" stroke="{t["key"]}" stroke-width="1.2"/>')
    beams = []
    for hgt in (-104, -70, -36, 36, 70, 104):
        y = ay + hgt
        lens_edge = lx + 16 * (1 - (hgt / lh) ** 2)
        parts.append(f'<line x1="{W}" y1="{y}" x2="{lens_edge:.1f}" y2="{y}" stroke="{ink(t)}" stroke-width=".9"/>')
        for fx, col in foci:
            tt = (x_end - lx) / (fx - lx)
            beams.append(f'<line x1="{lx}" y1="{y}" x2="{x_end}" y2="{y + tt * (ay - y):.1f}" stroke="{col}" stroke-width="1.1"/>')
    marks = ''.join(f'<circle cx="{fx}" cy="{ay}" r="3" fill="{col}"/>' for fx, col in foci)
    labels = (mono(foci[0][0], ay + 22, 'f', 11, t['muted'], anchor='middle')
              + mono(foci[1][0], ay + 22, "f'", 11, t['muted'], anchor='middle'))
    out = (f'<defs>{fade_mask("rf", x_end, x_end + 120)}</defs>' + parts[0]
           + f'<g mask="url(#rf)"><g style="mix-blend-mode:{t["blend"]}">{"".join(beams)}</g></g>'
           + ''.join(parts[1:]) + lens + marks + labels + text_block(t))
    return card(t, out, LABEL + ' Beside it, a lens diagram: white light splits and comes to focus in two places, green and magenta.')


# ---- 3 · Lens over the letterpress ----------------------------------------------

def lens_letterpress(t):
    h, top = 330, -12
    m, g = t['fringe'][1], t['fringe'][0]
    big, mx, my = 300, W - 300 - 30, 22
    emblem = (f'<g opacity=".16"><g fill="{t["key"]}">{mark(mx, my, big)}</g></g>'
              f'<g style="mix-blend-mode:{t["blend"]}" opacity=".35"><g fill="none" stroke="{m}" stroke-width=".9" transform="translate(-3 0)">{mark(mx, my, big)}</g>'
              f'<g fill="none" stroke="{g}" stroke-width=".9" transform="translate(3 0)">{mark(mx, my, big)}</g></g>')
    base, size = 198 + top, 86
    name = SERIF.path(NAME, 64, base, size)
    kb = glyphs(SERIF, NAME, 64, base, size)[NAME.index('K')]['bounds']
    cx, cy = (kb[0] + kb[2]) / 2 + 4, (kb[1] + kb[3]) / 2
    r, zoom = 35, 1.12
    mag = f'translate({cx:.1f} {cy:.1f}) scale({zoom}) translate({-cx:.1f} {-cy:.1f})'
    lens = (f'<defs><clipPath id="ln"><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r}"/></clipPath></defs>'
            f'<g clip-path="url(#ln)"><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r}" fill="{t["bg"]}"/>'
            f'<g transform="{mag}">{fringe(name, t, 2)}<path d="{name}" fill="{ink(t)}"/></g></g>' + ring(cx, cy, r, t))
    return card(t, emblem + text_block(t, top=top) + lens,
                LABEL + ' A lens over the K of my name; my emblem large and faint behind.', h)


# ---- 4 · Type specimen, dimensioned like a drawing ------------------------------

def specimen(t):
    h, size, base, cx = 360, 128, 214, W / 2
    gl = glyphs(SERIF, NAME, cx, base, size, 'middle')
    o = SERIF.font['OS/2']
    cap, xh = o.sCapHeight * size / SERIF.upm, o.sxHeight * size / SERIF.upm
    ang = SERIF.font['post'].italicAngle
    left = min(g['bounds'][0] for g in gl if g['bounds'])
    right = max(g['bounds'][2] for g in gl if g['bounds'])
    gx0, gx1 = 64, W - 64
    hair = f'stroke="{t["muted"]}" stroke-width=".7"'
    guides = ''.join(f'<line x1="{gx0}" y1="{y:.1f}" x2="{gx1}" y2="{y:.1f}" {hair} opacity=".6"/>'
                     + mono(gx1, y - 5, lab, 9, t['muted'], ls=.6, anchor='end')
                     for y, lab in ((base, 'BASELINE'), (base - xh, 'X-HEIGHT'), (base - cap, 'CAP HEIGHT')))
    # cap height, dimensioned at the left
    dx = left - 30
    dim = (f'<line x1="{dx}" y1="{base - cap:.1f}" x2="{dx}" y2="{base}" stroke="{t["key"]}" stroke-width="1"/>'
           f'<path d="M{dx - 4} {base - cap + 7:.1f}L{dx} {base - cap:.1f}L{dx + 4} {base - cap + 7:.1f}M{dx - 4} {base - 7}L{dx} {base}L{dx + 4} {base - 7}" fill="none" stroke="{t["key"]}" stroke-width="1"/>'
           f'<text transform="translate({dx - 9} {base - cap / 2:.1f}) rotate(-90)" font-family="{FONT}" font-size="9" fill="{t["key"]}" '
           f'text-anchor="middle" letter-spacing=".6">{o.sCapHeight / SERIF.upm:.2f} EM</text>')
    # overall width, dimensioned under the name
    wy = base + 40
    wdim = (f'<line x1="{left:.1f}" y1="{wy}" x2="{cx - 70:.1f}" y2="{wy}" stroke="{t["key"]}" stroke-width="1"/>'
            f'<line x1="{cx + 70:.1f}" y1="{wy}" x2="{right:.1f}" y2="{wy}" stroke="{t["key"]}" stroke-width="1"/>'
            f'<path d="M{left:.1f} {wy - 6}V{wy + 6}M{right:.1f} {wy - 6}V{wy + 6}" stroke="{t["key"]}" stroke-width="1"/>'
            + mono(cx, wy + 3.5, 'NEWSREADER ITALIC', 9, t['key'], ls=1.2, anchor='middle'))
    # the italic angle, through the K's stem
    kg = gl[NAME.index('K')]
    kx = kg['bounds'][0] + 22
    rise = cap + 22
    run = rise * math.tan(math.radians(-ang))
    slant = (f'<line x1="{kx:.1f}" y1="{base + 10}" x2="{kx + run:.1f}" y2="{base - rise:.1f}" stroke="{t["key"]}" stroke-width=".8" stroke-dasharray="3 3"/>'
             f'<line x1="{kx:.1f}" y1="{base + 10}" x2="{kx:.1f}" y2="{base - rise:.1f}" {hair} stroke-dasharray="1 3"/>'
             + mono(kx + run + 6, base - rise + 4, f'{abs(ang):g}°', 9, t['key'], ls=.4))
    letters = ''.join((fringe(g['d'], t, 2.2) if g['ch'] == 'K' else '') + f'<path d="{g["d"]}" fill="{ink(t)}"/>'
                      for g in gl if g['bounds'])
    words = (mono(cx, 52, CAPS, 12, t['key'], ls=2.6, anchor='middle')
             + f'<path d="{SERIF_TEXT.path(LINE, cx, 304, 25, anchor="middle")}" fill="{t["fg"]}"/>'
             + mono(cx, 333, NOW, 13, t['muted'], ls=.4, anchor='middle'))
    return card(t, guides + letters + dim + wdim + slant + words,
                LABEL + ' My name set like a type specimen, with its baseline, x-height, cap height and slant drawn and dimensioned.', h)


FONT = 'ConsolasFallback,Consolas,Menlo,monospace'


# ---- Hairline fields, shared by the cedar -----------------------------------------

def hairline_bands(mask, tone_img, gap, x0, x1, hair, step=2.2):
    """Bands along horizontal lines across [x0, x1]: hairlines outside the mask, swelling with tone inside it."""
    inside, outside = [], []
    y = gap / 2
    hh, ww = mask.shape
    while y < H:
        runs = {True: [[], []], False: [[], []]}

        def close(kind):
            top, bot = runs[kind]
            if len(top) > 1:
                (inside if kind else outside).append('M' + ' '.join(f'{a:.1f} {b:.1f}' for a, b in top + bot[::-1]) + 'Z')
            runs[kind] = [[], []]
        x = x0
        while x <= x1:
            mk = mask[min(int(y), hh - 1), min(int(x), ww - 1)]
            kind = mk > .5
            if not kind and not hair:
                close(True)
            else:
                half = ((.12 + .88 * tone_img[min(int(y), hh - 1), min(int(x), ww - 1)] ** 1.4) * gap * .47) if kind else hair
                close(not kind)
                runs[kind][0].append((x, y - half))
                runs[kind][1].append((x, y + half))
            x += step
        close(True)
        close(False)
        y += gap
    return ''.join(inside), ''.join(outside)


def noise(shape, seed, scales=(64, 24, 9), weights=(.55, .3, .15)):
    rng = np.random.default_rng(seed)
    out = np.zeros(shape)
    for s, w in zip(scales, weights):
        small = rng.random((shape[0] // s + 2, shape[1] // s + 2))
        out += w * cv2.resize(small, (shape[1], shape[0]), interpolation=cv2.INTER_CUBIC)
    return (out - out.min()) / (out.max() - out.min())


# ---- 5 · A cedar in ruled lines ---------------------------------------------------

def cedar_mask():
    m = np.zeros((H, W), np.uint8)
    cx = 792
    rng = np.random.default_rng(3)
    cv2.fillPoly(m, [np.array([(cx - 9, 236), (cx + 9, 236), (cx + 13, H), (cx - 13, H)], np.int32)], 255)
    tiers = 6
    for k in range(tiers):
        y = 52 + k * 37
        w = 30 + k * 24 + rng.uniform(-6, 6)
        th = 13 + k * 3.2
        lean = rng.uniform(-8, 8)
        top, bot = [], []
        for i in range(41):
            u = -1 + i / 20
            x = cx + lean * (1 - u * u) + u * w
            taper = (1 - abs(u) ** 3.5) ** .7
            droop = 9 * u * u
            jag = 2.4 * math.sin(i * 1.7 + k) * (abs(u) > .25)
            top.append((x, y - th * .55 * taper + droop - 3 * (1 - u * u) + jag))
            bot.append((x, y + th * .45 * taper + droop + jag * .6))
        cv2.fillPoly(m, [np.array(top + bot[::-1], np.int32)], 255)
    cv2.fillPoly(m, [np.array([(cx - 10, 52), (cx, 26), (cx + 10, 52)], np.int32)], 255)
    return cv2.GaussianBlur(m.astype(float) / 255, (0, 0), 1.0)


def cedar(t):
    mask = cedar_mask()
    shade = .45 + .45 * noise((H, W), 11)
    # each tier darker underneath
    rows = np.linspace(0, 1, H)[:, None]
    shade = np.clip(shade + .12 * np.sin(rows * 37 * math.pi / 3) * 0, 0, 1)
    tone_img = shade if light(t) else 1 - shade * .6
    inside, outside = hairline_bands(mask, tone_img, 3.4, 520, W, .26, step=3)
    foliage = t['key'] if light(t) else '#b7d3a8'
    out = (f'<defs>{fade_mask("cf", 540, 740)}</defs><g mask="url(#cf)"><path d="{outside}" fill="{t["muted"]}" opacity=".8"/></g>'
           f'<path d="{inside}" fill="{foliage}"/>' + text_block(t))
    return card(t, out, LABEL + ' Beside it, a cedar drawn in ruled lines that swell into its branches.')


# ---- 6 · Step response ---------------------------------------------------------------

def step(t):
    x0, x1, yb, ys = 590, 945, 300, 112
    z, wn = .32, 1.0
    wd = wn * math.sqrt(1 - z * z)
    pts = []
    for i in range(361):
        tt = i / 360 * 22
        y = 1 - math.exp(-z * wn * tt) * (math.cos(wd * tt) + z / math.sqrt(1 - z * z) * math.sin(wd * tt))
        pts.append((x0 + 14 + i / 360 * (x1 - x0 - 14), yb - (yb - ys) * y))
    d = f'M{x0} {yb}H{x0 + 14}' + 'L' + ' '.join(f'{x:.1f} {y:.1f}' for x, y in pts)
    axes = (f'<path d="M{x0} {ys - 40}V{yb}H{x1 + 10}" fill="none" stroke="{t["muted"]}" stroke-width=".8"/>'
            f'<line x1="{x0}" y1="{ys}" x2="{x1 + 10}" y2="{ys}" stroke="{t["muted"]}" stroke-width=".8" stroke-dasharray="2 5"/>'
            + mono(x1 + 10, ys - 8, 'SETPOINT', 9, t['muted'], ls=1, anchor='end')
            + mono(x1 + 10, yb - 8, 'STEP RESPONSE', 9, t['muted'], ls=1, anchor='end'))
    end = pts[-1]
    curve = (fringe(d, t, 0, 1.6, .9, stroke=1.6)
             + f'<path d="{d}" fill="none" stroke="{ink(t)}" stroke-width="1.6" stroke-linejoin="round"/>'
             + f'<circle cx="{end[0]:.1f}" cy="{end[1]:.1f}" r="3.4" fill="{t["key"]}"/>')
    return card(t, axes + curve + text_block(t),
                LABEL + ' Beside it, a control loop\'s step response: it overshoots, rings, and settles on its setpoint.')


# ---- 7 · Contour map ---------------------------------------------------------------

def topo(t):
    hh, ww = H // 2, W // 2
    yy, xx = np.mgrid[0:hh, 0:ww]
    f = .55 * noise((hh, ww), 21, scales=(40, 16, 7), weights=(.6, .3, .1))
    for (px, py, s, a) in ((400, 70, 70, .9), (450, 150, 45, .5), (330, 150, 55, .35)):
        f += a * np.exp(-((xx - px) ** 2 + (yy - py) ** 2) / (2 * s * s))
    f = cv2.GaussianBlur(f, (0, 0), 2)
    levels = np.linspace(f.min() + .05, f.max() - .02, 15)
    lines, top = [], []
    peak = np.unravel_index(np.argmax(f), f.shape)
    px, py = peak[1] * 2, peak[0] * 2
    for i, lv in enumerate(levels):
        cs, _ = cv2.findContours((f > lv).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        for c in cs:
            if cv2.arcLength(c, True) < 30:
                continue
            c = cv2.approxPolyDP(c, .6, True)[:, 0, :] * 2
            d = 'M' + ' '.join(f'{x} {y}' for x, y in c) + 'Z'
            lines.append(d)
            if i >= len(levels) - 4 and cv2.pointPolygonTest(c.reshape(-1, 1, 2).astype(np.int32), (int(px), int(py)), False) >= 0:
                top.append(d)
    peak = np.unravel_index(np.argmax(f), f.shape)
    px, py = peak[1] * 2, peak[0] * 2
    tri = f'<path d="M{px} {py - 6}L{px + 5} {py + 3}L{px - 5} {py + 3}Z" fill="{t["key"]}"/>'
    out = (f'<defs>{fade_mask("tf", 500, 680)}</defs><g mask="url(#tf)">'
           f'<path d="{"".join(lines)}" fill="none" stroke="{ink(t)}" stroke-width=".7" opacity=".55"/></g>'
           + fringe(''.join(top), t, 1.6, 0, .9, stroke=1.2)
           + f'<path d="{"".join(top)}" fill="none" stroke="{t["key"]}" stroke-width="1.2"/>' + tri + text_block(t))
    return card(t, out, LABEL + ' Beside it, contour lines of a hill, its summit ringed in green and magenta.')


# ---- 8 · The emblem as a constellation ------------------------------------------------

def emblem_points(x, y, width):
    s = width / 108
    pts = []
    for seg in re.findall(r'[MCLZ][^MCLZ]*', MARK):
        nums = [float(v) for v in re.findall(r'-?\d+\.?\d*', seg[1:])]
        if seg[0] == 'M':
            cur = (nums[0], nums[1])
            pts.append(cur)
        elif seg[0] == 'C':
            for j in range(0, len(nums), 6):
                p0, p1, p2, p3 = cur, nums[j:j + 2], nums[j + 2:j + 4], nums[j + 4:j + 6]
                mid = tuple(.125 * p0[k] + .375 * p1[k] + .375 * p2[k] + .125 * p3[k] for k in range(2))
                pts += [mid, tuple(p3)]
                cur = tuple(p3)
        elif seg[0] == 'L':
            cur = (nums[0], nums[1])
            pts.append(cur)
    out = []
    for px, py in pts:
        q = (x + (px - 8) * s, y + (py - 14) * s)
        if not out or math.hypot(q[0] - out[-1][0], q[1] - out[-1][1]) > 6:
            out.append(q)
    return out


def constellation(t):
    stars = emblem_points(640, 30, 290)
    rng = np.random.default_rng(5)
    bright = ink(t)
    links = 'M' + ' '.join(f'{x:.1f} {y:.1f}' for x, y in stars)
    dust = ''.join(f'<circle cx="{rng.uniform(470, W - 10):.1f}" cy="{rng.uniform(10, H - 10):.1f}" r="{rng.uniform(.4, 1.1):.2f}" '
                   f'fill="{bright}" opacity="{rng.uniform(.15, .5):.2f}"/>' for _ in range(110))
    m, g = t['fringe'][1], t['fringe'][0]
    dots = []
    for i, (x, y) in enumerate(stars):
        r = 1.4 + 2.2 * rng.random() ** 2
        if r > 2.6:
            dots.append(f'<g style="mix-blend-mode:{t["blend"]}" opacity=".8"><circle cx="{x - 1.4:.1f}" cy="{y:.1f}" r="{r + 1:.1f}" fill="{m}"/>'
                        f'<circle cx="{x + 1.4:.1f}" cy="{y:.1f}" r="{r + 1:.1f}" fill="{g}"/></g>')
        dots.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{bright}"/>')
    out = (f'<defs>{fade_mask("sf", 470, 600)}</defs><g mask="url(#sf)">{dust}</g>'
           f'<path d="{links}" fill="none" stroke="{t["key"]}" stroke-width=".7" opacity=".8"/>' + ''.join(dots) + text_block(t))
    return card(t, out, LABEL + ' Beside it, my emblem traced as a constellation among faint stars.')


# ---- 9 · Print proof ------------------------------------------------------------------

def proof(t):
    h, size, base, cx = 340, 116, 196, W / 2
    name = SERIF.path(NAME, cx, base, size, anchor='middle')
    m, g = t['fringe'][1], t['fringe'][0]
    letters = (f'<g style="mix-blend-mode:{t["blend"]}">'
               f'<path d="{name}" fill="none" stroke="{m}" stroke-width="1.3" transform="translate(-2.6 -1)"/>'
               f'<path d="{name}" fill="none" stroke="{g}" stroke-width="1.3" transform="translate(2.6 1)"/></g>'
               f'<path d="{name}" fill="{ink(t)}" fill-opacity=".06" stroke="{ink(t)}" stroke-width="1.1"/>')

    def target(x, y):
        return (f'<circle cx="{x}" cy="{y}" r="8" fill="none" stroke="{ink(t)}" stroke-width=".8"/>'
                f'<path d="M{x - 14} {y}H{x + 14}M{x} {y - 14}V{y + 14}" stroke="{ink(t)}" stroke-width=".8"/>')

    crops = ''.join(f'<path d="M{x + sx * 6} {y}H{x + sx * 24}M{x} {y + sy * 6}V{y + sy * 24}" stroke="{t["muted"]}" stroke-width=".8"/>'
                    for x, y, sx, sy in ((22, 22, 1, 1), (W - 22, 22, -1, 1), (22, h - 22, 1, -1), (W - 22, h - 22, -1, -1)))
    swatches = ''.join(f'<rect x="{W - 150 + i * 16}" y="{h - 42}" width="12" height="12" fill="{c}"/>'
                       for i, c in enumerate((ink(t), t['key'], g, m, t['muted'], t['edge'])))
    out = (crops + target(52, h / 2) + target(W - 52, h / 2) + swatches + letters
           + centred_words(t, 64, 258, 292))
    return card(t, out, LABEL + ' My name as a print proof: green and magenta outlines out of register, with crop marks, registration targets and a colour bar.', h)


# ---- 10 · Monogram ----------------------------------------------------------------

def monogram(t):
    size = 250
    gl = glyphs(SERIF, 'RK', 0, 0, size)
    left = gl[0]['bounds'][0]
    right = gl[-1]['bounds'][2]
    x = W - 34 - (right - left) - left
    d = SERIF.path('RK', x, 296, size)
    out = (f'<path d="{d}" fill="{t["key"]}" fill-opacity=".08"/>' + fringe(d, t, 2.6, 0, .55, stroke=1)
           + f'<path d="{d}" fill="none" stroke="{t["key"]}" stroke-width="1" opacity=".9"/>' + text_block(t))
    return card(t, out, LABEL + ' Beside it, my initials RK, large and drawn in outline.')


ALL = [('focus', focus), ('rays', rays), ('lens-letterpress', lens_letterpress), ('specimen', specimen),
       ('cedar', cedar), ('step', step), ('topo', topo), ('constellation', constellation), ('proof', proof),
       ('monogram', monogram)]


def main(only=None):
    for name, fn in ALL:
        if only and name not in only:
            continue
        size = 0
        for mode, t in SAGE.items():
            s = fn(t)
            size = max(size, len(s))
            with open(os.path.join(OUT, f'h4-{name}-{mode}.svg'), 'w', encoding='utf-8') as f:
                f.write(s)
        print(f'{name:18s} {size // 1024} KB')


if __name__ == '__main__':
    import sys
    main(sys.argv[1:] or None)
