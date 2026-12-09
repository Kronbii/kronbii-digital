"""
Header options for the still README, round 2: elegant, creative, calm.
Each is a 985-wide card in Sage light and dark. The name is set in Newsreader
italic (the site's serif), turned into outlines so GitHub shows it as drawn.

    python3 headers.py        (writes into ../readme-preview/v4/)
"""
import math
import os
import sys

import cv2
import numpy as np
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.expanduser('~/repos/portfolio-website/tmp/readme-preview/v4')   # git-ignored; served by the readme-preview launch entry
KR = os.path.expanduser('~/repos/Kronbii')
sys.path.insert(0, KR)
from card import SAGE, esc, mark  # noqa: E402

W, H = 985, 360
MONO = 'ConsolasFallback,Consolas,Menlo,monospace'
PORTRAIT = os.path.expanduser('~/repos/portfolio-website/public/images/vneo/portrait-sage.webp')

NAME = 'Rami Kronbi'
CAPS = 'EMBEDDED ROBOTICS  ·  VISION'
LINE = 'I build for society.'
NOW = 'Oreyeon  ·  CNRS-L  ·  Chronos'


# ---- Type as outlines ----------------------------------------------------

class Face:
    def __init__(self, path, wght, opsz):
        f = TTFont(path)
        self.font = instantiateVariableFont(f, {'wght': wght, 'opsz': opsz})
        self.upm = self.font['head'].unitsPerEm
        self.cmap = self.font.getBestCmap()
        self.glyphs = self.font.getGlyphSet()
        self.hmtx = self.font['hmtx']
        self.kern = self._pairs()

    def _pairs(self):
        """Pair kerning from GPOS (PairPos formats 1 and 2, through Extension lookups)."""
        out = {}
        gpos = self.font['GPOS'].table
        for lookup in gpos.LookupList.Lookup:
            for st in lookup.SubTable:
                if lookup.LookupType == 9:
                    st = st.ExtSubTable
                if getattr(st, 'LookupType', lookup.LookupType) != 2 and lookup.LookupType not in (2, 9):
                    continue
                if not hasattr(st, 'Format') or not hasattr(st, 'Coverage'):
                    continue
                cov = st.Coverage.glyphs
                if st.Format == 1:
                    for g1, ps in zip(cov, st.PairSet):
                        for r in ps.PairValueRecord:
                            v = getattr(r.Value1, 'XAdvance', 0) if r.Value1 else 0
                            if v:
                                out.setdefault((g1, r.SecondGlyph), v)
                elif st.Format == 2:
                    c1, c2 = st.ClassDef1.classDefs, st.ClassDef2.classDefs
                    seconds = {}
                    for g, c in c2.items():
                        seconds.setdefault(c, []).append(g)
                    for g1 in cov:
                        rec = st.Class1Record[c1.get(g1, 0)]
                        for ci, r2 in enumerate(rec.Class2Record):
                            v = getattr(r2.Value1, 'XAdvance', 0) if r2.Value1 else 0
                            if v and ci in seconds:
                                for g2 in seconds[ci]:
                                    out.setdefault((g1, g2), v)
        return out

    def width(self, s, size, track=0):
        names = [self.cmap[ord(c)] for c in s]
        u = sum(self.hmtx[n][0] for n in names)
        u += sum(self.kern.get(p, 0) for p in zip(names, names[1:]))
        return u * size / self.upm + track * (len(s) - 1)

    def path(self, s, x, y, size, track=0, anchor='start'):
        """SVG path data for s, baseline at y."""
        if anchor == 'middle':
            x -= self.width(s, size, track) / 2
        k = size / self.upm
        names = [self.cmap[ord(c)] for c in s]
        pen = SVGPathPen(self.glyphs)
        cx = 0
        for i, n in enumerate(names):
            tp = TransformPen(pen, (k, 0, 0, -k, x + cx * k, y))
            self.glyphs[n].draw(tp)
            cx += self.hmtx[n][0]
            if i + 1 < len(names):
                cx += self.kern.get((n, names[i + 1]), 0)
            cx += track / k
        return pen.getCommands()


ITALIC = os.path.join(KR, 'fonts/newsreader-italic.woff2')     # bundled with the README repo
SERIF = Face(ITALIC, 340, 72)
SERIF_TEXT = Face(ITALIC, 380, 24)


def mono(x, y, s, size, fill, ls=0, anchor='start', weight=None):
    a = f' text-anchor="{anchor}"' if anchor != 'start' else ''
    w = f' font-weight="{weight}"' if weight else ''
    return (f'<text x="{x:g}" y="{y:g}" font-family="{MONO}" font-size="{size}" fill="{fill}" '
            f'letter-spacing="{ls}"{a}{w}>{esc(s)}</text>')


def card(t, body, label, h=H):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{h}" viewBox="0 0 {W} {h}" role="img" '
            f'aria-label="{esc(label)}">\n'
            f'<defs><clipPath id="card"><rect x="0" y="0" width="{W}" height="{h}" rx="15"/></clipPath></defs>\n'
            f'<rect x=".5" y=".5" width="{W - 1}" height="{h - 1}" rx="15" fill="{t["bg"]}"/>\n'
            f'<g clip-path="url(#card)">{body}</g>\n'
            f'<rect x=".5" y=".5" width="{W - 1}" height="{h - 1}" rx="15" fill="none" stroke="{t["edge"]}"/>\n</svg>\n')


LABEL = f'{NAME}. Embedded robotics and vision engineer. {LINE} Now at Oreyeon, CNRS-L and Chronos.'


def text_block(t, x=64, top=0):
    """The left-hand words shared by the portrait headers."""
    return (mono(x + 2, 118 + top, CAPS, 12, t['key'], ls=2.6)
            + f'<path d="{SERIF.path(NAME, x, 198 + top, 86)}" fill="{t["ink"]}"/>'
            + f'<line x1="{x + 2}" y1="{232 + top}" x2="{x + 120}" y2="{232 + top}" stroke="{t["key"]}" stroke-width="1.2"/>'
            + f'<path d="{SERIF_TEXT.path(LINE, x + 1, 274 + top, 27)}" fill="{t["fg"]}"/>'
            + mono(x + 2, 306 + top, NOW, 13, t['muted'], ls=.4))


# ---- The portrait, cut out -----------------------------------------------

def portrait():
    im = cv2.imread(PORTRAIT)
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
    s, v = hsv[..., 1].astype(float), hsv[..., 2].astype(float)
    m = ((s < 40) | (v < 90)).astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m)
    m = (lab == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])).astype(np.uint8) * 255
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    m = np.zeros_like(m)
    cv2.drawContours(m, cnts, -1, 255, -1)
    gray = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    gray = cv2.createCLAHE(clipLimit=2.2, tileGridSize=(8, 8)).apply(gray)
    lum = gray.astype(float) / 255
    # head and shoulders: crop below the hair, keep the full width of the shoulders
    y0, y1, x0, x1 = 150, 1500, 120, 1200
    return lum[y0:y1, x0:x1], (m[y0:y1, x0:x1] > 127)


LUM, MASK = portrait()
# Where the bust sits on the card: right-hand side, flush with the bottom edge.
ART_H = 352
ART_W = round(ART_H * LUM.shape[1] / LUM.shape[0])
ART_X, ART_Y = W - ART_W - 40, H - ART_H


def sample(px, py, img):
    """img at card point (px, py), or None outside the art box."""
    u = (px - ART_X) / ART_W * img.shape[1]
    v = (py - ART_Y) / ART_H * img.shape[0]
    if not (0 <= u < img.shape[1] and 0 <= v < img.shape[0]):
        return None
    return img[int(v), int(u)]


def tone(t, lum):
    """How much ink a point gets: darkness on light cards, light on dark ones."""
    lum = min(max((lum - .04) / .9, 0), 1)
    return (1 - lum) if t is SAGE['light'] else lum


# ---- A · Engraving ----------------------------------------------------------

def engraving(t):
    blur = cv2.GaussianBlur(LUM, (0, 0), 3)
    form = cv2.GaussianBlur(LUM, (0, 0), 28)
    mask = cv2.GaussianBlur(MASK.astype(float), (0, 0), 1.2)
    gap = 3.3
    bands = []
    y = ART_Y + gap / 2
    while y < H:
        top, bot = [], []
        x = ART_X
        while x <= ART_X + ART_W:
            mk = sample(x, y, mask)
            if mk is not None and mk > .5:
                d = tone(t, sample(x, y, blur))
                half = (.08 + .92 * d ** 1.6) * gap * .47
                wave = 1.1 * (sample(x, y, form) - .45)  # lines bend a little with the form, like an etching
                top.append((x, y + wave - half))
                bot.append((x, y + wave + half))
            elif top:
                bands.append((top, bot))
                top, bot = [], []
            x += 2.2
        if top:
            bands.append((top, bot))
        y += gap
    d = []
    for top, bot in bands:
        if len(top) < 2:
            continue
        pts = top + bot[::-1]
        d.append('M' + ' '.join(f'{px:.1f} {py:.1f}' for px, py in pts) + 'Z')
    ink = t['ink'] if t is SAGE['light'] else '#e3ebde'
    art = f'<path d="{"".join(d)}" fill="{ink}"/>'
    return card(t, art + text_block(t), LABEL + ' Beside it, my profile as an engraving.')


# ---- B · Contour lines ------------------------------------------------------

def contours(t):
    small = cv2.resize(LUM, (ART_W * 2, ART_H * 2), interpolation=cv2.INTER_AREA)
    mask = cv2.resize(MASK.astype(np.uint8), (ART_W * 2, ART_H * 2), interpolation=cv2.INTER_NEAREST)
    blur = cv2.GaussianBlur(small, (0, 0), 6)
    sx = ART_W / small.shape[1]
    paths = []

    def trace(binary, eps=.8):
        cs, _ = cv2.findContours(binary.astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        out = []
        for c in cs:
            if cv2.arcLength(c, True) < 90:
                continue
            c = cv2.approxPolyDP(c, eps, True)[:, 0, :]
            out.append('M' + ' '.join(f'{ART_X + px * sx:.1f} {ART_Y + py * sx:.1f}' for px, py in c) + 'Z')
        return ''.join(out)

    levels = np.linspace(.25, .75, 5)
    for lv in levels:
        paths.append(trace((blur > lv) & (mask > 0)))
    edge = trace(mask > 0, 1.2)
    stroke = t['ink'] if t is SAGE['light'] else '#dfe7da'
    m, g = t['fringe'][1], t['fringe'][0]
    lines = ''.join(paths)
    art = (f'<g fill="none" stroke-linejoin="round" stroke-width=".9">'
           f'<g style="mix-blend-mode:{t["blend"]}" opacity=".7"><path d="{edge}" stroke="{m}" transform="translate(-2 0)" stroke-width="1.3"/>'
           f'<path d="{edge}" stroke="{g}" transform="translate(2 0)" stroke-width="1.3"/></g>'
           f'<path d="{lines}" stroke="{stroke}" opacity=".7" stroke-width=".8"/>'
           f'<path d="{edge}" stroke="{stroke}" stroke-width="1.3"/></g>')
    return card(t, art + text_block(t), LABEL + ' Beside it, my profile drawn as contour lines, like a map.')


# ---- C · Misregistered halftone --------------------------------------------

def halftone(t):
    blur = cv2.GaussianBlur(LUM, (0, 0), 4)
    mask = cv2.GaussianBlur(MASK.astype(float), (0, 0), 2)
    step = 7
    dots = []
    row = 0
    y = ART_Y
    while y < H + step:
        x = ART_X + (step / 2 if row % 2 else 0)
        while x <= ART_X + ART_W:
            mk = sample(x, y, mask)
            if mk is not None and mk > .35:
                d = tone(t, sample(x, y, blur)) * min(1, mk * 1.4)
                r = step * .54 * max(d, .02) ** .85
                if r > .35:
                    dots.append((x, y, r))
            x += step
        y += step * .866
        row += 1

    def layer(dx, dy, fill, scale=1):
        d = ''.join(f'M{x + dx - r * scale:.1f} {y + dy:.1f}a{r * scale:.2f} {r * scale:.2f} 0 1 0 {2 * r * scale:.2f} 0'
                    f'a{r * scale:.2f} {r * scale:.2f} 0 1 0 {-2 * r * scale:.2f} 0' for x, y, r in dots)
        return f'<path d="{d}" fill="{fill}"/>'

    m, g = t['fringe'][1], t['fringe'][0]
    ink = t['ink'] if t is SAGE['light'] else '#e3ebde'
    art = (f'<g style="mix-blend-mode:{t["blend"]}" opacity=".75">{layer(-2, -.5, m)}{layer(2, .5, g)}</g>'
           + layer(0, 0, ink, .82))
    return card(t, art + text_block(t), LABEL + ' Beside it, my profile in halftone dots printed slightly out of register, green and magenta.')


# ---- D · Lens (type only) -------------------------------------------------

def lens(t):
    h = 350
    size = 116
    cx = W / 2
    base = 196
    name = SERIF.path(NAME, cx, base, size, anchor='middle')
    # the lens sits over "Kr": find where the K starts
    left = cx - SERIF.width(NAME, size) / 2
    lx = left + SERIF.width('Rami ', size) + SERIF.width('K', size) / 2 + 4
    ly, r = base - 38, 64
    zoom = 1.1
    m, g = t['fringe'][1], t['fringe'][0]
    mag = f'translate({lx:.1f} {ly:.1f}) scale({zoom}) translate({-lx:.1f} {-ly:.1f})'
    inside = (f'<g clip-path="url(#lens)"><circle cx="{lx:.1f}" cy="{ly:.1f}" r="{r}" fill="{t["bg"]}"/>'
              f'<g transform="{mag}"><g style="mix-blend-mode:{t["blend"]}" opacity=".9">'
              f'<path d="{name}" fill="{m}" transform="translate(-2.2 0)"/><path d="{name}" fill="{g}" transform="translate(2.2 0)"/></g>'
              f'<path d="{name}" fill="{t["ink"]}"/></g></g>')
    ticks = ''.join(
        f'<line x1="{lx + (r + 6) * math.cos(a):.1f}" y1="{ly + (r + 6) * math.sin(a):.1f}" '
        f'x2="{lx + (r + (11 if k % 6 == 0 else 8)) * math.cos(a):.1f}" y2="{ly + (r + (11 if k % 6 == 0 else 8)) * math.sin(a):.1f}" '
        f'stroke="{t["muted"]}" stroke-width=".8"/>'
        for k in range(48) for a in [k * math.tau / 48])
    ring = (f'<circle cx="{lx:.1f}" cy="{ly:.1f}" r="{r}" fill="none" stroke="{t["key"]}" stroke-width="1.2"/>' + ticks)
    body = (f'<defs><clipPath id="lens"><circle cx="{lx:.1f}" cy="{ly:.1f}" r="{r}"/></clipPath></defs>'
            + mono(cx, 64, CAPS, 12, t['key'], ls=2.6, anchor='middle')
            + f'<path d="{name}" fill="{t["ink"]}"/>' + inside + ring
            + f'<path d="{SERIF_TEXT.path(LINE, cx, 286, 27, anchor="middle")}" fill="{t["fg"]}"/>'
            + mono(cx, 318, NOW, 13, t['muted'], ls=.4, anchor='middle'))
    return card(t, body, LABEL + ' A lens over my name splits it into green and magenta.', h)


# ---- E · Emblem, letterpress ------------------------------------------------

def letterpress(t):
    h = 330
    m, g = t['fringe'][1], t['fringe'][0]
    big = 300
    mx, my = W - big - 30, 22
    emblem = (f'<g opacity=".16"><g fill="{t["key"]}">{mark(mx, my, big)}</g></g>'
              f'<g style="mix-blend-mode:{t["blend"]}" opacity=".35"><g fill="none" stroke="{m}" stroke-width=".9" transform="translate(-3 0)">{mark(mx, my, big)}</g>'
              f'<g fill="none" stroke="{g}" stroke-width=".9" transform="translate(3 0)">{mark(mx, my, big)}</g></g>')
    body = emblem + text_block(t, top=-12)
    return card(t, body, LABEL + ' Behind it, my emblem, an archer\'s bird, large and faint.', h)


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, fn in (('engraving', engraving), ('contours', contours), ('halftone', halftone),
                     ('lens', lens), ('letterpress', letterpress)):
        for mode, t in SAGE.items():
            s = fn(t)
            with open(os.path.join(OUT, f'h2-{name}-{mode}.svg'), 'w', encoding='utf-8') as f:
                f.write(s)
        print(f'{name:12s} {len(s) // 1024} KB')


if __name__ == '__main__':
    main()
