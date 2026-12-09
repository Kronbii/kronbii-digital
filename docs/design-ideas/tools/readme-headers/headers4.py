"""
Header options, round 5: no photo, and every picture taken from my own work.
Focus pull without the K, diagrams from robotics, control and vision, contour
maps with a survey flight or a rover's route, and constellations that mean
something (my projects, Orion for the star tracker, a GNSS sky plot).

    python3 headers4.py [name ...]     (writes h5-*.svg into ../readme-preview/v4/)
"""
import heapq
import math
import os

import cv2
import numpy as np

from headers import LABEL, LINE, NAME, NOW, CAPS, OUT, SAGE, SERIF, SERIF_TEXT, W, card, esc, mono, text_block
from headers3 import centred_words, fade_mask, fringe, glyphs, ink, light, noise

H = 360
FONT = 'ConsolasFallback,Consolas,Menlo,monospace'


def col(t):
    """green, magenta"""
    return t['fringe'][0], t['fringe'][1]


def label(x, y, s, t, size=9, anchor='start', fill=None, ls=.8):
    return mono(x, y, s, size, fill or t['muted'], ls=ls, anchor=anchor)


def arrow_head(x, y, ang, size, color):
    a1, a2 = ang + math.radians(150), ang - math.radians(150)
    return (f'<path d="M{x + size * math.cos(a1):.1f} {y + size * math.sin(a1):.1f}L{x:.1f} {y:.1f}'
            f'L{x + size * math.cos(a2):.1f} {y + size * math.sin(a2):.1f}" fill="none" stroke="{color}" stroke-width="1.1"/>')


def arrow(x0, y0, x1, y1, color, w=1.1, head=6, dash=''):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return (f'<line x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}" stroke="{color}" stroke-width="{w}"{d}/>'
            + arrow_head(x1, y1, math.atan2(y1 - y0, x1 - x0), head, color))


def blurred(id_, sig):
    return f'<filter id="{id_}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="{sig}"/></filter>'


# =============================== Focus pull ===============================

def focus_depth(t):
    """The name in focus; my fields float in front of and behind it, out of focus."""
    h, size, base, cx = 340, 116, 190, W / 2
    name = SERIF.path(NAME, cx, base, size, anchor='middle')
    gl = glyphs(SERIF, NAME, cx, base, size, 'middle')
    x0 = min(g['bounds'][0] for g in gl if g['bounds']) - 16
    x1 = max(g['bounds'][2] for g in gl if g['bounds']) + 16
    y0 = min(g['bounds'][1] for g in gl if g['bounds']) - 14
    y1 = max(g['bounds'][3] for g in gl if g['bounds']) + 14
    L = 12
    af = (f'<path d="M{x0 + L:.1f} {y1:.1f}H{x0:.1f}V{y1 - L:.1f}M{x1 - L:.1f} {y1:.1f}H{x1:.1f}V{y1 - L:.1f}'
          f'M{x0 + L:.1f} {y0:.1f}H{x0:.1f}V{y0 + L:.1f}M{x1 - L:.1f} {y0:.1f}H{x1:.1f}V{y0 + L:.1f}" fill="none" stroke="{t["key"]}" stroke-width="1.3"/>')
    # (text, x, y, size, blur, opacity, anchor): behind is small and soft, in front is big and softer
    layers = [('robotics', 70, 64, 30, 1.8, .45, 'start'),
              ('computer vision', W - 60, 312, 32, 2.2, .45, 'end'),
              ('embedded systems', W - 34, 74, 46, 4.2, .32, 'end')]
    defs, words = [], []
    for i, (s, x, y, sz, sig, op, anc) in enumerate(layers):
        d = SERIF.path(s, x - (SERIF.width(s, sz) if anc == 'end' else 0), y, sz)
        defs.append(blurred(f'd{i}', sig))
        words.append(f'<g filter="url(#d{i})" opacity="{op}">{fringe(d, t, .5 * sig + .5)}<path d="{d}" fill="{ink(t)}"/></g>')
    out = (f'<defs>{"".join(defs)}</defs>' + ''.join(words) + f'<path d="{name}" fill="{ink(t)}"/>' + af
           + f'<path d="{SERIF_TEXT.path(LINE, cx, 262, 27, anchor="middle")}" fill="{t["fg"]}"/>'
           + mono(cx, 294, NOW, 13, t['muted'], ls=.4, anchor='middle'))
    return card(t, out, LABEL + ' My name in sharp focus; robotics, embedded systems and computer vision float out of focus in front of and behind it.', h)


def focus_society(t):
    """Focus on the people: the line I build for is sharp, my name softly out of focus."""
    h, cx = 340, W / 2
    name = SERIF.path(NAME, cx, 150, 104, anchor='middle')
    line = SERIF_TEXT.path(LINE, cx, 236, 40, anchor='middle')
    w = SERIF_TEXT.width(LINE, 40)
    x0, x1, y0, y1 = cx - w / 2 - 18, cx + w / 2 + 18, 236 - 40, 236 + 16
    L = 12
    af = (f'<path d="M{x0 + L:.1f} {y1:.1f}H{x0:.1f}V{y1 - L:.1f}M{x1 - L:.1f} {y1:.1f}H{x1:.1f}V{y1 - L:.1f}'
          f'M{x0 + L:.1f} {y0:.1f}H{x0:.1f}V{y0 + L:.1f}M{x1 - L:.1f} {y0:.1f}H{x1:.1f}V{y0 + L:.1f}" fill="none" stroke="{t["key"]}" stroke-width="1.3"/>')
    out = (f'<defs>{blurred("soft", 1.6)}</defs>'
           + mono(cx, 52, CAPS, 12, t['key'], ls=2.6, anchor='middle')
           + f'<g filter="url(#soft)" opacity=".85">{fringe(name, t, 1.6)}<path d="{name}" fill="{ink(t)}"/></g>'
           + f'<path d="{line}" fill="{ink(t)}"/>' + af
           + mono(cx, 300, NOW, 13, t['muted'], ls=.4, anchor='middle'))
    return card(t, out, LABEL + ' The line “I build for society” in sharp focus; my name above it softly out of focus.', h)


# =============================== Diagrams ===============================

def kalman(t):
    """Sensor fusion: a prediction and a measurement, each uncertain, fuse into a sharper estimate."""
    g, m = col(t)
    x0, x1, yb = 580, 950, 292
    mA, sA, mB, sB = 702, 44, 812, 32
    vA, vB = sA * sA, sB * sB
    mF = (mA * vB + mB * vA) / (vA + vB)
    sF = math.sqrt(vA * vB / (vA + vB))
    k = 205 * sF

    def curve(mu, s):
        pts = [(x, yb - k / s * math.exp(-(x - mu) ** 2 / (2 * s * s))) for x in np.arange(x0, x1 + 1, 2)]
        line = 'M' + ' '.join(f'{x:.1f} {y:.1f}' for x, y in pts)
        return line, line + f'L{x1} {yb}L{x0} {yb}Z'

    a, af = curve(mA, sA)
    b, bf = curve(mB, sB)
    f, ff = curve(mF, sF)
    peak = yb - k / sF
    out = (f'<line x1="{x0 - 10}" y1="{yb}" x2="{x1 + 10}" y2="{yb}" stroke="{t["muted"]}" stroke-width=".8"/>'
           f'<g style="mix-blend-mode:{t["blend"]}"><path d="{af}" fill="{g}" opacity=".16"/><path d="{bf}" fill="{m}" opacity=".16"/></g>'
           f'<path d="{a}" fill="none" stroke="{g}" stroke-width="1.5"/><path d="{b}" fill="none" stroke="{m}" stroke-width="1.5"/>'
           f'<path d="{ff}" fill="{ink(t)}" opacity=".06"/><path d="{f}" fill="none" stroke="{ink(t)}" stroke-width="1.8"/>'
           + ''.join(f'<line x1="{mu:.1f}" y1="{yb}" x2="{mu:.1f}" y2="{yb + 8}" stroke="{c}" stroke-width="1.2"/>' for mu, c in ((mA, g), (mB, m), (mF, ink(t))))
           + label(mA - 10, yb + 24, 'PREDICTION', t, anchor='end', fill=g if not light(t) else t['key'])
           + label(mB + 10, yb + 24, 'MEASUREMENT', t, fill=m)
           + label(mF, peak - 12, 'FUSED', t, anchor='middle', fill=ink(t))
           + label(x1 + 10, 46, 'x̂ = x + K(z − x)', t, size=11, anchor='end', ls=.3)
           + text_block(t))
    return card(t, out, LABEL + ' Beside it, sensor fusion: a green prediction and a magenta measurement fuse into one sharper estimate.')


def control_loop(t):
    """A feedback loop, the shape of everything I build: setpoint, controller, plant, sensor."""
    g, m = col(t)
    c = ink(t)
    yf, yb = 150, 246
    sx = 604
    box = lambda x0, y0, w, h, s: (f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="3" fill="{t["bg"]}" stroke="{c}" stroke-width="1.1"/>'
                                   + mono(x0 + w / 2, y0 + h / 2 + 4, s, 11, c, ls=1.5, anchor='middle'))
    out = (arrow(560, yf, sx - 13, yf, c)
           + f'<circle cx="{sx}" cy="{yf}" r="12" fill="{t["bg"]}" stroke="{c}" stroke-width="1.1"/>'
           + f'<path d="M{sx - 6} {yf}H{sx + 6}M{sx} {yf - 6}V{yf + 6}" stroke="{c}" stroke-width="1"/>'
           + arrow(sx + 12, yf, 650, yf, c) + box(650, yf - 22, 78, 44, 'PID')
           + arrow(728, yf, 778, yf, c) + box(778, yf - 22, 92, 44, 'PLANT')
           + arrow(870, yf, 950, yf, c)
           + f'<path d="M915 {yf}V{yb}H{872}" fill="none" stroke="{t["key"]}" stroke-width="1.1"/>' + arrow_head(872, yb, math.pi, 6, t['key'])
           + box(780, yb - 20, 92, 40, 'SENSOR').replace(f'stroke="{c}"', f'stroke="{t["key"]}"', 1)
           + f'<path d="M780 {yb}H{sx}V{yf + 12}" fill="none" stroke="{t["key"]}" stroke-width="1.1"/>' + arrow_head(sx, yf + 12, -math.pi / 2, 6, t['key'])
           + label(566, yf - 10, 'r', t, size=12) + label(626, yf - 10, 'e', t, size=12, fill=m)
           + label(744, yf - 10, 'u', t, size=12) + label(938, yf - 10, 'y', t, size=12, fill=g if not light(t) else t['key'])
           + label(sx - 20, yf + 30, '−', t, size=13) + label(sx + 8, yf - 16, '+', t, size=11)
           + label(915, yb + 32, 'FEEDBACK', t, anchor='end')
           + text_block(t))
    return card(t, out, LABEL + ' Beside it, a feedback loop: setpoint, PID controller, plant and sensor.')


def pinhole(t):
    """The pinhole camera model: a point in the world, its ray, and where it lands on the image."""
    g, m = col(t)
    c = ink(t)
    C = (606, 206)
    px = 712                                         # image plane
    P = (930, 86)
    Q = (900, 286)
    plane = f'M{px - 14} 118L{px + 14} 100L{px + 14} 268L{px - 14} 286Z'
    hit = lambda W_: (px, C[1] + (px - C[0]) / (W_[0] - C[0]) * (W_[1] - C[1]))
    p, q = hit(P), hit(Q)
    out = (f'<line x1="{C[0]}" y1="{C[1]}" x2="958" y2="{C[1]}" stroke="{t["muted"]}" stroke-width=".8" stroke-dasharray="2 5"/>'
           f'<path d="{plane}" fill="{t["key"]}" fill-opacity=".08" stroke="{t["key"]}" stroke-width="1.1"/>'
           f'<line x1="{C[0]}" y1="{C[1]}" x2="{P[0]}" y2="{P[1]}" stroke="{g}" stroke-width="1.1"/>'
           f'<line x1="{C[0]}" y1="{C[1]}" x2="{Q[0]}" y2="{Q[1]}" stroke="{m}" stroke-width="1.1"/>'
           f'<circle cx="{P[0]}" cy="{P[1]}" r="4" fill="{g}"/><circle cx="{Q[0]}" cy="{Q[1]}" r="4" fill="{m}"/>'
           f'<circle cx="{p[0]}" cy="{p[1]:.1f}" r="3" fill="{t["bg"]}" stroke="{g}" stroke-width="1.4"/>'
           f'<circle cx="{q[0]}" cy="{q[1]:.1f}" r="3" fill="{t["bg"]}" stroke="{m}" stroke-width="1.4"/>'
           f'<circle cx="{C[0]}" cy="{C[1]}" r="4" fill="{c}"/>'
           f'<circle cx="{px}" cy="{C[1]}" r="2" fill="{t["key"]}"/>'
           + label(C[0] - 8, C[1] + 22, 'C', t, size=11, anchor='middle')
           + label(P[0] - 4, P[1] - 12, 'P = (X, Y, Z)', t, size=10, anchor='end')
           + label(Q[0] - 4, Q[1] + 22, 'Q', t, size=10, anchor='end')
           + label(px + 26, p[1] - 4, 'p = (u, v)', t, size=10)
           + label(px, 312, 'IMAGE PLANE', t, anchor='middle')
           # focal length, dimensioned under the axis
           + f'<path d="M{C[0]} {C[1] + 46}H{px}M{C[0]} {C[1] + 40}V{C[1] + 52}M{px} {C[1] + 40}V{C[1] + 52}" stroke="{t["muted"]}" stroke-width=".8"/>'
           + label((C[0] + px) / 2, C[1] + 42, 'f', t, size=11, anchor='middle')
           + text_block(t))
    return card(t, out, LABEL + ' Beside it, the pinhole camera model: two points in the world project through the camera centre onto the image plane.')


def quad(t):
    """A quadrotor from above, Betaflight's motor order; green props spin clockwise, magenta counter-clockwise."""
    g, m = col(t)
    c = ink(t)
    cx, cy, arm, rr = 772, 184, 114, 46
    # Betaflight Quad X, props in: 1 rear right CW, 2 front right CCW, 3 rear left CCW, 4 front left CW
    motors = [(1, 45, True), (2, -45, False), (3, 135, False), (4, -135, True)]
    out = [f'<rect x="{cx - 22}" y="{cy - 34}" width="44" height="68" rx="9" fill="{t["bg"]}" stroke="{c}" stroke-width="1.2"/>']
    arms = []
    for n, a, cw in motors:
        r = math.radians(a)
        mx, my = cx + arm * math.cos(r), cy + arm * math.sin(r)
        arms.append(f'<line x1="{cx}" y1="{cy}" x2="{mx:.1f}" y2="{my:.1f}" stroke="{c}" stroke-width="5" stroke-linecap="round"/>')
        colr = g if cw else m
        out.append(f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="{rr}" fill="{colr}" fill-opacity=".07" stroke="{colr}" stroke-width="1.1"/>')
        out.append(f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="8" fill="{t["bg"]}" stroke="{c}" stroke-width="1.3"/>')
        # spin arrow: an arc inside the prop disc
        ra = rr - 9
        s0, s1 = (math.radians(-70), math.radians(40)) if cw else (math.radians(40), math.radians(-70))
        sx, sy = mx + ra * math.cos(s0), my + ra * math.sin(s0)
        ex, ey = mx + ra * math.cos(s1), my + ra * math.sin(s1)
        out.append(f'<path d="M{sx:.1f} {sy:.1f}A{ra} {ra} 0 0 {1 if cw else 0} {ex:.1f} {ey:.1f}" fill="none" stroke="{colr}" stroke-width="1.4"/>')
        tang = s1 + (math.pi / 2 if cw else -math.pi / 2)
        out.append(arrow_head(ex, ey, tang, 6, colr))
        lx, ly = mx + (rr + 14) * math.cos(r), my + (rr + 14) * math.sin(r)
        out.append(label(lx, ly + 4, str(n), t, size=12, anchor='middle', fill=c))
    axes = (arrow(cx, cy, cx, cy - 64, t['key'], 1.1, 6) + label(cx + 8, cy - 56, 'x', t, size=11, fill=t['key'])
            + arrow(cx, cy, cx + 50, cy, t['key'], 1.1, 6) + label(cx + 44, cy + 16, 'y', t, size=11, fill=t['key']))
    body = ''.join(arms) + ''.join(out) + axes + label(cx, H - 14, 'FRONT ↑', t, anchor='middle')
    return card(t, body + text_block(t), LABEL + ' Beside it, a quadrotor from above in Betaflight\'s motor order: green props spin clockwise, magenta counter-clockwise.')


def arm(t):
    """A robot arm's kinematics: links, joint angles, the end effector's frame, its reach."""
    g, m = col(t)
    c = ink(t)
    bx, by = 650, 300
    L = (118, 96, 46)
    th = (math.radians(64), math.radians(-52), math.radians(-46))
    pts = [(bx, by)]
    a = 0
    for li, ti in zip(L, th):
        a += ti
        x, y = pts[-1]
        pts.append((x + li * math.cos(a), y - li * math.sin(a)))
    reach = sum(L)
    out = [f'<path d="M{bx - 40} {by + 10}H{bx + 40}" stroke="{c}" stroke-width="1.2"/>',
           ''.join(f'<line x1="{bx - 36 + i * 9}" y1="{by + 10}" x2="{bx - 44 + i * 9}" y2="{by + 18}" stroke="{t["muted"]}" stroke-width=".8"/>' for i in range(9)),
           f'<path d="M{bx + reach} {by}A{reach} {reach} 0 0 0 {bx + reach * math.cos(math.radians(118)):.1f} {by - reach * math.sin(math.radians(118)):.1f}" '
           f'fill="none" stroke="{t["muted"]}" stroke-width=".8" stroke-dasharray="2 5"/>',
           f'<rect x="{bx - 18}" y="{by - 8}" width="36" height="18" rx="3" fill="{t["bg"]}" stroke="{c}" stroke-width="1.2"/>']
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        out.append(f'<line x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}" stroke="{c}" stroke-width="7" stroke-linecap="round"/>'
                   f'<line x1="{x0:.1f}" y1="{y0:.1f}" x2="{x1:.1f}" y2="{y1:.1f}" stroke="{t["bg"]}" stroke-width="3.6" stroke-linecap="round"/>')
    # joint angle arcs
    a = 0
    names = ('θ₁', 'θ₂', 'θ₃')
    for i, ((x, y), ti) in enumerate(zip(pts[:-1], th)):
        r = 30 - i * 4
        a0, a1 = a, a + ti
        sx, sy = x + r * math.cos(a0), y - r * math.sin(a0)
        ex, ey = x + r * math.cos(a1), y - r * math.sin(a1)
        sweep = 0 if ti > 0 else 1
        ref = f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{x + (r + 12) * math.cos(a0):.1f}" y2="{y - (r + 12) * math.sin(a0):.1f}" stroke="{t["muted"]}" stroke-width=".8" stroke-dasharray="2 3"/>'
        out.append(ref + f'<path d="M{sx:.1f} {sy:.1f}A{r} {r} 0 0 {sweep} {ex:.1f} {ey:.1f}" fill="none" stroke="{t["key"]}" stroke-width="1.1"/>')
        mid = a0 + ti / 2
        out.append(label(x + (r + 13) * math.cos(mid), y - (r + 13) * math.sin(mid) + 4, names[i], t, size=11, anchor='middle', fill=t['key']))
        a = a1
    for x, y in pts[:-1]:
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="7" fill="{t["bg"]}" stroke="{c}" stroke-width="1.3"/>')
    ex, ey = pts[-1]
    out.append(arrow(ex, ey, ex + 34 * math.cos(a), ey - 34 * math.sin(a), g, 1.4, 6))
    out.append(arrow(ex, ey, ex + 34 * math.cos(a + math.pi / 2), ey - 34 * math.sin(a + math.pi / 2), m, 1.4, 6))
    out.append(f'<circle cx="{ex:.1f}" cy="{ey:.1f}" r="3.4" fill="{c}"/>')
    out.append(label(bx + reach - 6, by + 22, 'REACH', t, anchor='end'))
    return card(t, ''.join(out) + text_block(t), LABEL + ' Beside it, a robot arm\'s kinematics: three links, their joint angles, its reach, and its end effector\'s frame.')


def lidar_scan(t):
    """A 2D LiDAR scan: a robot in a room, its rays, the walls they find, an occupancy grid."""
    g, m = col(t)
    room = [(590, 40), (760, 30), (790, 70), (948, 64), (940, 236), (880, 236), (872, 322), (610, 330), (596, 200), (570, 190)]
    box = [(820, 140), (868, 140), (868, 180), (820, 180)]
    walls = list(zip(room, room[1:] + room[:1])) + list(zip(box, box[1:] + box[:1]))
    rx, ry, head = 712, 196, math.radians(-25)

    def cast(a):
        dx, dy = math.cos(a), math.sin(a)
        best = None
        for (x1, y1), (x2, y2) in walls:
            ex, ey = x2 - x1, y2 - y1
            den = dx * ey - dy * ex
            if abs(den) < 1e-9:
                continue
            tt = ((x1 - rx) * ey - (y1 - ry) * ex) / den
            u = ((x1 - rx) * dy - (y1 - ry) * dx) / den
            if tt > 0 and 0 <= u <= 1 and (best is None or tt < best):
                best = tt
        return rx + best * dx, ry + best * dy

    n = 180
    hits = [cast(i * math.tau / n) for i in range(n)]
    cell = 8
    occ = sorted({(int(x // cell), int(y // cell)) for x, y in hits})
    grid = ''.join(f'<rect x="{i * cell}" y="{j * cell}" width="{cell}" height="{cell}" fill="{t["key"]}" opacity=".12"/>' for i, j in occ)
    rays = ''.join(f'M{rx} {ry}L{x:.1f} {y:.1f}' for k, (x, y) in enumerate(hits) if k % 2 == 0)
    dots = ''.join(f'M{x - .9:.1f} {y:.1f}h1.8' for x, y in hits)
    tri = [(rx + 13 * math.cos(head), ry + 13 * math.sin(head)),
           (rx + 8 * math.cos(head + 2.5), ry + 8 * math.sin(head + 2.5)),
           (rx + 8 * math.cos(head - 2.5), ry + 8 * math.sin(head - 2.5))]
    robot = (f'<path d="M{tri[0][0]:.1f} {tri[0][1]:.1f}L{tri[1][0]:.1f} {tri[1][1]:.1f}L{tri[2][0]:.1f} {tri[2][1]:.1f}Z" fill="{m}"/>'
             f'<circle cx="{rx}" cy="{ry}" r="22" fill="none" stroke="{m}" stroke-width=".8" stroke-dasharray="2 3"/>')
    out = (grid + f'<path d="{rays}" stroke="{g}" stroke-width=".5" opacity=".55"/>'
           f'<path d="{dots}" stroke="{ink(t)}" stroke-width="2.2" stroke-linecap="round"/>' + robot + text_block(t))
    return card(t, out, LABEL + ' Beside it, a robot\'s 2D LiDAR scan of a room: its rays, the walls they find, and the occupancy grid they fill.')


# =============================== Contour maps ===============================

def terrain():
    hh, ww = H // 2, W // 2
    yy, xx = np.mgrid[0:hh, 0:ww]
    f = .55 * noise((hh, ww), 21, scales=(40, 16, 7), weights=(.6, .3, .1))
    for (px, py, s, a) in ((400, 70, 70, .9), (450, 150, 45, .5), (330, 150, 55, .35)):
        f += a * np.exp(-((xx - px) ** 2 + (yy - py) ** 2) / (2 * s * s))
    return cv2.GaussianBlur(f, (0, 0), 2)


def contour_paths(f, n=15):
    levels = np.linspace(f.min() + .05, f.max() - .02, n)
    out = []
    for lv in levels:
        cs, _ = cv2.findContours((f > lv).astype(np.uint8), cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
        for c in cs:
            if cv2.arcLength(c, True) < 30:
                continue
            c = cv2.approxPolyDP(c, .6, True)[:, 0, :] * 2
            out.append('M' + ' '.join(f'{x} {y}' for x, y in c) + 'Z')
    return ''.join(out)


def contours_base(t, op=.5):
    return (f'<defs>{fade_mask("tf", 500, 680)}</defs><g mask="url(#tf)">'
            f'<path d="{contour_paths(terrain())}" fill="none" stroke="{ink(t)}" stroke-width=".7" opacity="{op}"/></g>')


def survey(t):
    """A drone's survey flight over the hill: a lawnmower pattern, its waypoints and photo footprints."""
    g, m = col(t)
    cx, cy, ang = 770, 186, math.radians(-14)
    wdt, hgt, lanes = 300, 230, 7

    def rot(x, y):
        x, y = x - cx, y - cy
        return cx + x * math.cos(ang) - y * math.sin(ang), cy + x * math.sin(ang) + y * math.cos(ang)
    pts = []
    for i in range(lanes):
        x = cx - wdt / 2 + i * wdt / (lanes - 1)
        ys = (cy + hgt / 2, cy - hgt / 2) if i % 2 == 0 else (cy - hgt / 2, cy + hgt / 2)
        pts += [rot(x, ys[0]), rot(x, ys[1])]
    path = 'M' + ' '.join(f'{x:.1f} {y:.1f}' for x, y in pts)
    foot = []
    for k in range(6):                 # photo footprints along the third lane
        x = cx - wdt / 2 + 2 * wdt / (lanes - 1)
        y = cy - hgt / 2 + 16 + k * (hgt - 32) / 5
        corners = [rot(x - 22, y - 15), rot(x + 22, y - 15), rot(x + 22, y + 15), rot(x - 22, y + 15)]
        foot.append('M' + ' '.join(f'{a:.1f} {b:.1f}' for a, b in corners) + 'Z')
    home = rot(cx - wdt / 2 - 26, cy + hgt / 2 + 8)
    wps = ''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3" fill="{t["bg"]}" stroke="{m}" stroke-width="1.3"/>' for x, y in pts)
    qx, qy = rot(cx - wdt / 2 + 3 * wdt / (lanes - 1), cy - 30)
    quad = (''.join(f'<circle cx="{qx + dx:.1f}" cy="{qy + dy:.1f}" r="5" fill="{t["bg"]}" stroke="{ink(t)}" stroke-width="1.1"/>'
                    for dx, dy in ((-8, -8), (8, -8), (-8, 8), (8, 8)))
            + f'<path d="M{qx - 8} {qy - 8}L{qx + 8} {qy + 8}M{qx + 8} {qy - 8}L{qx - 8} {qy + 8}" stroke="{ink(t)}" stroke-width="1.6"/>')
    out = (contours_base(t, .42)
           + f'<path d="{"".join(foot)}" fill="{t["key"]}" fill-opacity=".1" stroke="{t["key"]}" stroke-width=".7" opacity=".9"/>'
           + f'<path d="M{home[0]:.1f} {home[1]:.1f}L{pts[0][0]:.1f} {pts[0][1]:.1f}" stroke="{g}" stroke-width="1.2" stroke-dasharray="3 3"/>'
           + f'<path d="{path}" fill="none" stroke="{g}" stroke-width="1.4" stroke-linejoin="round"/>' + wps + quad
           + f'<circle cx="{home[0]:.1f}" cy="{home[1]:.1f}" r="8" fill="{t["bg"]}" stroke="{ink(t)}" stroke-width="1.2"/>'
           + label(home[0], home[1] + 4, 'H', t, size=10, anchor='middle', fill=ink(t), ls=0)
           + text_block(t))
    return card(t, out, LABEL + ' Beside it, a drone\'s survey flight over contour lines: a lawnmower pattern, its waypoints and photo footprints.')


def rover(t):
    """A rover's planned route over the hill: around the steep ground, start to goal."""
    g, m = col(t)
    f = terrain()
    gy, gx = np.gradient(f)
    slope = np.hypot(gx, gy)
    cost = 1 + 900 * slope ** 1.5
    x_min = 290
    start, goal = (160, 300), (40, 470)            # (row, col) at half scale
    hh, ww = f.shape
    dist = {start: 0}
    prev = {}
    pq = [(0, 0, start)]
    steps = [(-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (-1, 1), (1, -1), (1, 1)]
    while pq:
        _, d, (r, c) = heapq.heappop(pq)
        if (r, c) == goal:
            break
        if d > dist[(r, c)]:
            continue
        for dr, dc in steps:
            nr, nc = r + dr, c + dc
            if not (3 <= nr < hh - 3 and x_min <= nc < ww - 6):
                continue
            nd = d + math.hypot(dr, dc) * (cost[r, c] + cost[nr, nc]) / 2
            if nd < dist.get((nr, nc), 1e18):
                dist[(nr, nc)] = nd
                prev[(nr, nc)] = (r, c)
                heapq.heappush(pq, (nd + math.hypot(nr - goal[0], nc - goal[1]), nd, (nr, nc)))
    node, path = goal, [goal]
    while node != start:
        node = prev[node]
        path.append(node)
    path = path[::-1]
    pts = np.array([(c * 2, r * 2) for r, c in path], float)
    pts = cv2.GaussianBlur(pts.reshape(-1, 1, 2), (1, 0), sigmaX=0, sigmaY=6).reshape(-1, 2) if len(pts) > 20 else pts
    pts = pts[::4].tolist() + [pts[-1].tolist()]
    d = 'M' + ' '.join(f'{x:.1f} {y:.1f}' for x, y in pts)
    sx, sy = start[1] * 2, start[0] * 2
    gx_, gy_ = goal[1] * 2, goal[0] * 2
    k = len(pts) // 2
    (ax, ay), (bx, by) = pts[k], pts[k + 2]
    a = math.degrees(math.atan2(by - ay, bx - ax))
    rov = (f'<g transform="translate({ax:.1f} {ay:.1f}) rotate({a:.1f})"><rect x="-10" y="-7" width="20" height="14" rx="2" fill="{t["bg"]}" stroke="{ink(t)}" stroke-width="1.3"/>'
           f'<path d="M-10 -9H10M-10 9H10" stroke="{ink(t)}" stroke-width="2.2"/><path d="M4 0H16" stroke="{m}" stroke-width="1.4"/></g>')
    out = (contours_base(t, .45)
           + fringe(d, t, 0, 1.4, .8, stroke=1.6)
           + f'<path d="{d}" fill="none" stroke="{ink(t)}" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="6 4"/>'
           + f'<circle cx="{sx}" cy="{sy}" r="6" fill="{g}"/>'
           + f'<circle cx="{gx_}" cy="{gy_}" r="9" fill="none" stroke="{m}" stroke-width="1.4"/>'
           + f'<path d="M{gx_ - 14} {gy_}H{gx_ + 14}M{gx_} {gy_ - 14}V{gy_ + 14}" stroke="{m}" stroke-width="1"/>'
           + rov + label(sx + 12, sy + 4, 'START', t) + label(gx_ - 18, gy_ + 4, 'GOAL', t, anchor='end')
           + text_block(t))
    return card(t, out, LABEL + ' Beside it, a rover\'s planned route over contour lines, around the steep ground from start to goal.')


# =============================== Constellations ===============================

def star(x, y, r, t, colour=None, halo=False):
    g, m = col(t)
    s = ''
    if halo:
        s += (f'<g style="mix-blend-mode:{t["blend"]}" opacity=".8"><circle cx="{x - 1.4:.1f}" cy="{y:.1f}" r="{r + 1:.1f}" fill="{m}"/>'
              f'<circle cx="{x + 1.4:.1f}" cy="{y:.1f}" r="{r + 1:.1f}" fill="{g}"/></g>')
    return s + f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{colour or ink(t)}"/>'


def dust(t, n=110, seed=5, x0=470):
    rng = np.random.default_rng(seed)
    return (f'<defs>{fade_mask("sf", x0, x0 + 130)}</defs><g mask="url(#sf)">'
            + ''.join(f'<circle cx="{rng.uniform(x0, W - 10):.1f}" cy="{rng.uniform(10, H - 10):.1f}" r="{rng.uniform(.4, 1.1):.2f}" '
                      f'fill="{ink(t)}" opacity="{rng.uniform(.15, .5):.2f}"/>' for _ in range(n)) + '</g>')


def work_sky(t):
    """My projects as a constellation."""
    S = [('Landmine rover', 640, 92, 3.4, True), ('OmniSign', 720, 58, 2.8, False), ('BEMO', 806, 98, 2.4, False),
         ('FPV drone', 906, 70, 3.0, True), ('easyPID', 850, 176, 2.6, False), ('IMU bench', 760, 214, 2.2, False),
         ('Star tracker', 900, 266, 2.6, False), ('Crack tracing', 664, 270, 2.4, False)]
    links = [(0, 1), (1, 2), (2, 3), (2, 4), (4, 5), (5, 7), (4, 6)]
    pos = {i: (x, y) for i, (_, x, y, _, _) in enumerate(S)}
    lines = ''.join(f'M{pos[a][0]} {pos[a][1]}L{pos[b][0]} {pos[b][1]}' for a, b in links)
    out = [dust(t), f'<path d="{lines}" stroke="{t["key"]}" stroke-width=".7" opacity=".8"/>']
    for name, x, y, r, halo in S:
        out.append(star(x, y, r, t, halo=halo))
        anchor = 'end' if x > 880 else 'start'
        dx = -10 if anchor == 'end' else 10
        above = name in ('OmniSign', 'FPV drone')
        out.append(label(x + dx, y - 10 if above else y + 16, name.upper(), t, size=8.5, anchor=anchor, ls=1))
    return card(t, ''.join(out) + text_block(t), LABEL + ' Beside it, my projects as a constellation: the landmine rover, OmniSign, BEMO, the FPV drone, easyPID, the IMU bench, the star tracker and crack tracing.')


# Orion, from its real coordinates (J2000 right ascension in hours, declination in degrees, magnitude).
ORION = {
    'Betelgeuse': (5.919, 7.407, .5), 'Bellatrix': (5.419, 6.350, 1.64), 'Meissa': (5.586, 9.934, 3.39),
    'Alnitak': (5.679, -1.943, 1.77), 'Alnilam': (5.604, -1.202, 1.69), 'Mintaka': (5.533, -.299, 2.23),
    'Saiph': (5.796, -9.670, 2.09), 'Rigel': (5.242, -8.202, .13), 'Hatysa': (5.591, -5.910, 2.77),
}
M42 = (5.588, -5.390)


def orion(t):
    """Orion, the star tracker's target: the stars where they really are, and the nebula in the sword."""
    g, m = col(t)
    cx, cy, sc = 770, 182, 14.2
    ra0 = 5.58

    def xy(ra, dec):
        return cx - (ra - ra0) * 15 * math.cos(math.radians(dec)) * sc, cy - dec * sc
    P = {k: xy(ra, dec) for k, (ra, dec, _) in ORION.items()}
    links = [('Meissa', 'Betelgeuse'), ('Meissa', 'Bellatrix'), ('Betelgeuse', 'Alnitak'), ('Bellatrix', 'Mintaka'),
             ('Alnitak', 'Alnilam'), ('Alnilam', 'Mintaka'), ('Alnitak', 'Saiph'), ('Mintaka', 'Rigel')]
    lines = ''.join(f'M{P[a][0]:.1f} {P[a][1]:.1f}L{P[b][0]:.1f} {P[b][1]:.1f}' for a, b in links)
    grid = []
    for dec in (-10, 0, 10):
        y = cy - dec * sc
        grid.append(f'<line x1="600" y1="{y:.1f}" x2="950" y2="{y:.1f}" stroke="{t["muted"]}" stroke-width=".6" stroke-dasharray="1 4"/>'
                    + label(950, y - 4, f'{dec:+d}°' if dec else '0°', t, size=8, anchor='end'))
    for ra, lab in ((5.0 + 5 / 6, '5h50m'), (5.5, '5h30m'), (5.0 + 1 / 6, '5h10m')):
        x = cx - (ra - ra0) * 15 * sc
        grid.append(f'<line x1="{x:.1f}" y1="20" x2="{x:.1f}" y2="{H - 20}" stroke="{t["muted"]}" stroke-width=".6" stroke-dasharray="1 4"/>'
                    + label(x, H - 8, lab, t, size=8, anchor='middle'))
    nx, ny = xy(*M42)
    neb = (f'<defs>{blurred("neb", 3.2)}</defs><g filter="url(#neb)" style="mix-blend-mode:{t["blend"]}">'
           f'<ellipse cx="{nx - 1.5:.1f}" cy="{ny:.1f}" rx="7" ry="5" fill="{m}" opacity=".7"/><ellipse cx="{nx + 1.5:.1f}" cy="{ny + 1:.1f}" rx="6" ry="4.5" fill="{g}" opacity=".7"/></g>'
           + label(nx + 14, ny + 4, 'M42', t, size=9, fill=t['key']))
    stars = []
    for k, (ra, dec, mag) in ORION.items():
        x, y = P[k]
        r = max(1.3, 4.4 - .95 * mag)
        colour = m if k == 'Betelgeuse' else (g if k == 'Rigel' else None)
        stars.append(star(x, y, r, t, colour=colour, halo=k in ('Betelgeuse', 'Rigel')))
    names = label(P['Betelgeuse'][0] - 10, P['Betelgeuse'][1] + 4, 'BETELGEUSE', t, size=8, anchor='end') + label(P['Rigel'][0] + 10, P['Rigel'][1] + 4, 'RIGEL', t, size=8)
    out = (dust(t, 90, 9) + ''.join(grid) + f'<path d="{lines}" stroke="{t["key"]}" stroke-width=".7" opacity=".85"/>'
           + neb + ''.join(stars) + names + text_block(t))
    return card(t, out, LABEL + ' Beside it, the constellation Orion at its true positions, with the Orion Nebula, M42, in its sword: the target of my star tracker.')


def skyplot(t):
    """A GNSS sky plot: the satellites a receiver sees, by bearing and elevation."""
    g, m = col(t)
    cx, cy, R = 772, 182, 140
    out = []
    for el in (0, 30, 60):
        r = R * (90 - el) / 90
        out.append(f'<circle cx="{cx}" cy="{cy}" r="{r:.1f}" fill="none" stroke="{t["muted"]}" stroke-width="{1 if el == 0 else .7}" '
                   f'{"" if el == 0 else "stroke-dasharray=\"2 4\""}/>')
        if el:
            out.append(label(cx + 4, cy - r - 3, f'{el}°', t, size=8))
    for az in range(0, 360, 30):
        a = math.radians(az - 90)
        out.append(f'<line x1="{cx}" y1="{cy}" x2="{cx + R * math.cos(a):.1f}" y2="{cy + R * math.sin(a):.1f}" stroke="{t["muted"]}" stroke-width=".5" opacity=".7"/>')
    for s, az in (('N', 0), ('E', 90), ('S', 180), ('W', 270)):
        a = math.radians(az - 90)
        out.append(label(cx + (R + 14) * math.cos(a), cy + (R + 14) * math.sin(a) + 4, s, t, size=10, anchor='middle', fill=ink(t)))
    rng = np.random.default_rng(12)
    sats = []
    for i in range(10):
        az, el = rng.uniform(0, 360), rng.uniform(12, 82)
        gps = i % 3 != 0
        sats.append((('G' if gps else 'E') + f'{rng.integers(2, 32):02d}', az, el, gps))
    for name, az, el, gps in sats:
        colr = g if gps else m
        track = []
        for k in range(9):
            a2, e2 = az - 18 + k * 2.4, max(1, el - 8 + k * 1.2)
            r2 = R * (90 - e2) / 90
            track.append((cx + r2 * math.cos(math.radians(a2 - 90)), cy + r2 * math.sin(math.radians(a2 - 90))))
        x, y = track[-1]
        out.append(f'<path d="M' + ' '.join(f'{a:.1f} {b:.1f}' for a, b in track) + f'" fill="none" stroke="{colr}" stroke-width="1" opacity=".55"/>')
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4.5" fill="{colr}"/>')
        out.append(label(x + 8, y - 6, name, t, size=8.5, fill=ink(t), ls=.3))
    out.append(label(W - 20, H - 14, 'GPS', t, size=9, anchor='end', fill=g) + label(W - 52, H - 14, 'GALILEO', t, size=9, anchor='end', fill=m))
    return card(t, ''.join(out) + text_block(t), LABEL + ' Beside it, a GNSS sky plot: satellites by bearing and elevation, GPS in green and Galileo in magenta.')


ALL = [('focus-depth', focus_depth), ('focus-society', focus_society),
       ('kalman', kalman), ('control', control_loop), ('pinhole', pinhole), ('quad', quad), ('arm', arm), ('lidar', lidar_scan),
       ('survey', survey), ('rover', rover),
       ('work-sky', work_sky), ('orion', orion), ('skyplot', skyplot)]


def main(only=None):
    for name, fn in ALL:
        if only and name not in only:
            continue
        size = 0
        for mode, t in SAGE.items():
            s = fn(t)
            size = max(size, len(s))
            with open(os.path.join(OUT, f'h5-{name}-{mode}.svg'), 'w', encoding='utf-8') as f:
                f.write(s)
        print(f'{name:14s} {size // 1024} KB')


if __name__ == '__main__':
    import sys
    main(sys.argv[1:] or None)
