"""The cedar of Lebanon, for the flag and for the board: a thick trunk, and wide flat shelves of foliage that
reach out level, each made of a few overlapping pads. `mask(k, fine)` draws it k pixels to a unit, 2 units tall."""
import math, random
import cv2, numpy as np
W_, H_ = 2.4, 2.2
# a shelf: the height of its underside, how far it reaches left and right. An old cedar is flat on top and widest at its middle.
REACH = [(0.815, 0.22, 0.26), (0.64, 0.46, 0.42), (0.435, 0.64, 0.70), (0.235, 0.86, 0.81), (0.025, 0.95, 0.98), (-0.19, 1.00, 0.95), (-0.40, 0.83, 0.90), (-0.585, 0.60, 0.56)]


def _pads():
    """each shelf as a few overlapping pads: (middle, half width, how high it domes)"""
    rnd = random.Random(7)
    out = []
    for y, l, r in REACH:
        pads = []
        for s, a in ((-1, l), (1, r)):
            j = lambda k: 1 + rnd.uniform(-k, k)
            if a > 0.3:
                w = max(0.13, a * 0.27) * j(0.06)
                pads.append((s * (a - w), w, 0.088 * j(0.08)))
            if a > 0.5:
                pads.append((s * a * 0.47 * j(0.05), a * 0.27, 0.118 * j(0.08)))
            if a > 0.3:
                pads.append((s * min(a * 0.24, 0.17), min(a * 0.62, 0.30), 0.150 * j(0.05)))
            else:
                pads.append((s * a * 0.42, a * 0.58, 0.085 if s < 0 else 0.102))
        if y > 0.8:
            pads.append((-0.03, 0.115, 0.145))
        out.append((y, pads))
    return out


SHELVES = _pads()


def mask(K, fine=True, fingers=False):
    m = np.zeros((int(H_ * K), int(W_ * K)), np.uint8)
    px = lambda x, y: (int(round((x + W_ / 2) * K)), int(round((H_ / 2 - y) * K)))
    rnd = random.Random(11)
    for y0, pads in SHELVES:
        for c, a, h in pads:
            ph, n = rnd.uniform(0, 6), max(3, round(a * 17))
            q = np.linspace(-1, 1, 90)
            c, a, h = (c, a, h) if fine else (c, a * 1.06, h * 1.24)  # a board cannot be cut as fine, so its branches are fuller
            e, f = (2.7, 0.66) if fine else (3.2, 0.60)  # blunt at its ends
            tuft = (0.016 if fine else 0.0)
            # a low dome above; below, the shelf bends down a little toward its end and hangs in small tufts
            top = [(c + a * t, y0 + h * (1 - abs(t) ** e) ** f + tuft * 0.8 * abs(math.sin(n * 1.3 * t + ph)) * (1 - t * t)) for t in q]
            sag = lambda x: (-0.030 if fine else -0.012) * (abs(x) / 1.0) ** 1.6
            low = [(c + a * t, y0 - (0.012 + tuft * abs(math.sin(n * 1.57 * t + ph))) * (1 - t ** 4)) for t in q[::-1]]
            cv2.fillPoly(m, [np.array([px(x, y + sag(x)) for x, y in top + low], np.int32)], 255)
    # the trunk: broad, a little wider down, gripping the ground
    side = [(0.075, 0.70), (0.105, 0.35), (0.132, 0.0), (0.155, -0.35), (0.172, -0.60), (0.183, -0.70), (0.196, -0.78), (0.215, -0.84), (0.235, -0.89), (0.285, -0.93), (0.35, -0.96), (0.42, -0.98), (0.42, -0.99)]
    if fingers:
        side = side[:7] + [(0.215, -0.82), (0.295, -0.86), (0.295, -1.02)]
    cv2.fillPoly(m, [np.array([px(-x, y) for x, y in side] + [px(x, y) for x, y in side[::-1]], np.int32)], 255)
    el = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * int(r * K) + 1,) * 2)
    r = (0.006, 0.005) if fine else (0.020, 0.020)
    m = cv2.morphologyEx(cv2.morphologyEx(m, cv2.MORPH_CLOSE, el(r[0])), cv2.MORPH_OPEN, el(r[1]))
    # no pinholes between the shelves
    n, lab, st, _ = cv2.connectedComponentsWithStats(255 - m, connectivity=4)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] < (0.045 * K) ** 2: m[lab == i] = 255
    return (cv2.GaussianBlur(m, (0, 0), K * (0.0025 if fine else 0.007)) > 127).astype(np.uint8) * 255


def outlines(m, K, smooth, keep=0.35):
    """its edges as smooth closed lines, in units; the outside one first"""
    cs, tree = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    out = []
    for c in sorted(cs, key=len, reverse=True):
        if cv2.contourArea(c) < (0.012 * K) ** 2 * 3: continue
        c = c[:, 0, :].astype(float); w = int(3 * smooth)
        if len(c) < 2 * w: continue
        k = np.exp(-0.5 * (np.arange(-w, w + 1) / smooth) ** 2); k /= k.sum()
        c = np.stack([np.convolve(np.r_[c[-w:, i], c[:, i], c[:w, i]], k, "valid") for i in (0, 1)], 1)
        c = cv2.approxPolyDP(c.astype(np.float32)[:, None], keep, True)[:, 0]
        out.append([(round(float(p[0]) / K - W_ / 2, 4), round(H_ / 2 - float(p[1]) / K, 4)) for p in c])
    return out


if __name__ == "__main__":
    import sys
    a = mask(500); b = mask(500, False, True)
    f = np.zeros((1100, 1650, 3), np.uint8); f[:] = 255
    red = (43, 32, 210); f[:275] = red; f[825:] = red
    s = 550 / 2.0 / 500 * 0.985
    t = cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); h, w = t.shape
    y0, x0 = 550 - h // 2, 825 - w // 2
    al = (t / 255.0)[..., None]; f[y0:y0 + h, x0:x0 + w] = f[y0:y0 + h, x0:x0 + w] * (1 - al) + np.array((64, 116, 8)) * al
    g = np.zeros((*b.shape, 3), np.uint8); g[:] = 26; g[b > 0] = (44, 90, 22)
    cv2.imwrite(sys.argv[1], np.hstack([cv2.resize(f, (1500, 1000), interpolation=cv2.INTER_AREA), cv2.resize(g, (int(1000 * g.shape[1] / g.shape[0]), 1000), interpolation=cv2.INTER_AREA)]))
