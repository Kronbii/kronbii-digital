"""A circuit board in the shape of the flag's cedar: its outline, and copper routed from the chip to the tips
of the branches and down the trunk to its contacts, at 45 degrees and never crossing. Writes cedar_board.json."""
import heapq, json, math, os, sys
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
import cedar_shape
K = 800  # pixels to a unit; the board is 2 units tall, middle at 0, up is +y
W, H = int(2.4 * K), int(2.2 * K)
px = lambda x, y: (int(round((x + 1.2) * K)), int(round((1.1 - y) * K)))
m = cedar_shape.mask(K, False, True)
outline = cedar_shape.outlines(m, K, 8)[0]

# ---- routing, on a grid
G = 0.01
gw, gh = int(2.4 / G), int(2.2 / G)
dist = cv2.distanceTransform(m, cv2.DIST_L2, 5) / K
free = np.zeros((gh, gw), bool)
at = lambda i, j: (i * G - 1.2, 1.1 - j * G)
cell = lambda x, y: (int(round((x + 1.2) / G)), int(round((1.1 - y) / G)))
for j in range(gh):
    for i in range(gw):
        p = px(*at(i, j))
        free[j, i] = p[0] < W and p[1] < H and dist[p[1], p[0]] > 0.026
CHIP = (0.0, 0.01, 0.088)  # beside the gap between two branches: half its pins feed the one above, half the one below
i0, j0 = cell(CHIP[0] - 0.105, CHIP[1] + 0.105); i1, j1 = cell(CHIP[0] + 0.105, CHIP[1] - 0.105)
free[j0:j1 + 1, i0:i1 + 1] = False
taken = np.zeros_like(free)
D = [(1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0), (-1, -1), (0, -1), (1, -1)]
near = [[0.12 * max(0, 5 - (dist[min(H - 1, px(*at(i, j))[1]), min(W - 1, px(*at(i, j))[0])] / G)) for i in range(gw)] for j in range(gh)]
def block(i, j, r):
    taken[max(0, j - r):j + r + 1, max(0, i - r):i + r + 1] = True
def route(a, b, first):
    """the straightest way from a to b; `first` is the way it leaves"""
    fr, tk = free.tolist(), taken.tolist()
    q = [(0, 0, (a[0], a[1], first), None)]; seen = {}; c_ = 1
    while q:
        f, g, s, frm = heapq.heappop(q)
        if s in seen: continue
        seen[s] = frm
        i, j, d = s
        if (i, j) == b:
            out = []
            while s: out.append(s[:2]); s = seen[s]
            return out[::-1]
        for t in (d - 1, d, d + 1):
            t %= 8; u, v = i + D[t][0], j + D[t][1]
            if not (0 <= u < gw and 0 <= v < gh) or not fr[v][u]: continue
            if tk[v][u] and (u, v) != b: continue
            if D[t][0] and D[t][1] and (tk[j][u] and tk[v][i]): continue
            L = math.hypot(*D[t]) + (0.9 if t != d else 0) + near[v][u]
            h = max(abs(u - b[0]), abs(v - b[1])) + 0.41 * min(abs(u - b[0]), abs(v - b[1]))
            heapq.heappush(q, (g + L + h, g + L, (u, v, t), s)); c_ += 1
    return None
jobs = []
pads = []
high = set()
PITCH = 2 * G
def mid(x, y):
    i = px(x, 0)[0]; lo, hi = px(0, y + 0.10)[1], px(0, y - 0.10)[1]
    return 1.1 - (lo + int(np.argmax(dist[lo:hi, i]))) / K
def pad(x, y, r=0.019):
    # an inner pad stands high on its branch, so that the lane to the tip can pass under it
    y = mid(x, y) + (0.027 if (x, y) in high else 0)
    i, j = cell(x, y); pads.append((*at(i, j), r)); return i, j
# the roots feed the low branches; the chip's sides the ones beside it, its top the crown
F = 12
fx = lambda k: (k - (F - 1) / 2) * 0.039
for s in (-1, 1):
    for k, (y, x) in enumerate(((-0.55, 0.49), (-0.55, 0.30), (-0.36, 0.76), (-0.36, 0.46))):
        jobs.append((cell(fx(k if s < 0 else F - 1 - k), -0.875), (s * x, y), 6))
        if k % 2: high.add((s * x, y))
    for k in (4, 5):
        jobs.append((cell(CHIP[0] + s * (5.5 - k) * PITCH, CHIP[1] - 0.115), (fx(k if s < 0 else F - 1 - k), -0.875), 2))
    way = 0 if s > 0 else 4
    for dy, x, y in ((0.09, 0.50, 0.065), (0.06, 0.84, 0.065), (-0.03, 0.50, -0.15), (-0.06, 0.84, -0.15)):
        jobs.append((cell(CHIP[0] + s * 0.115, CHIP[1] + dy), (s * x, y), way if dy < 0 else (7 if s > 0 else 5)))
        if x < 0.5: high.add((s * x, y))
    for k, (x, y) in enumerate(((0.70, 0.275), (0.42, 0.275), (0.52, 0.475), (0.32, 0.665))):
        jobs.append((cell(CHIP[0] + s * (4 - k) * PITCH, CHIP[1] + 0.115), (s * x, y), 6))
        if k == 1: high.add((s * x, y))
jobs.append((cell(0, CHIP[1] + 0.115), (0, 0.86), 6))
ends = []
for a, (x, y), way in jobs:
    finger = y < -0.8
    ends.append(cell(x, y) if finger else pad(x, y))
    e = ends[-1]
    block(*e, 1 if finger else 2); block(*a, 1 if a[1] > cell(0, -0.8)[1] else 0)
    if finger: free[e[1], e[0]] = True
best = None
# the lanes nearest the trunk's sides first, and on each branch the farthest pad first
idx = sorted(range(len(jobs)), key=lambda q: (jobs[q][1][1] < -0.8, jobs[q][1][1] > 0.3 and -abs(jobs[q][1][0]), q))
base = taken.copy()
for attempt in range(int(os.environ.get('TRIES', '5'))):
    taken[:] = base; done = {}; bad = []
    for q in idx:
        a, e = jobs[q][0], ends[q]
        i, j = a; free[j, i] = True
        sa = taken[j - 1:j + 2, i - 1:i + 2].copy(); taken[j - 1:j + 2, i - 1:i + 2] = False
        r_ = 1 if jobs[q][1][1] < -0.8 else 2
        sl = taken[e[1] - r_:e[1] + r_ + 1, e[0] - r_:e[0] + r_ + 1].copy(); taken[e[1] - r_:e[1] + r_ + 1, e[0] - r_:e[0] + r_ + 1] = False
        p = route(a, e, jobs[q][2])
        taken[e[1] - r_:e[1] + r_ + 1, e[0] - r_:e[0] + r_ + 1] = sl
        taken[j - 1:j + 2, i - 1:i + 2] |= sa
        if p is None: bad.append(q); continue
        done[q] = p
        for i, j in p[1:]: block(i, j, 1)
        for i, j in p[:1]: taken[j, i] = True
    if best is None or len(done) > len(best): best = done
    if not bad: break
    idx = bad + [q for q in idx if q not in bad]  # those that found no way go first
print("routed", len(best), "of", len(jobs), "tries", attempt + 1, "missing", [jobs[q][1] for q in range(len(jobs)) if q not in best])
traces = []
for q, p in sorted(best.items()):
    keep = [p[0]] + [p[k] for k in range(1, len(p) - 1) if (p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]) != (p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1])] + [p[-1]]
    traces.append([tuple(round(v, 4) for v in at(*c_)) for c_ in keep])
fingers = [round(fx(k), 4) for k in range(F)]
# a fine gold line just inside the edge, and screw holes where no lane arrives
rim = [cedar_shape.outlines((dist > d).astype(np.uint8) * 255, K, 8)[0] for d in (0.0125, 0.0170)]
arrive = {ends[q] for q in best}
holes = [p for p in pads if cell(p[0], p[1]) not in arrive]
pads = [p for p in pads if cell(p[0], p[1]) in arrive]
json.dump(dict(outline=outline, rim=rim, holes=[(round(x, 4), round(y, 4)) for x, y, r in holes], traces=traces, pads=[(round(x, 4), round(y, 4), r) for x, y, r in pads], fingers=fingers, chip=CHIP), open(f"{HERE}/cedar_board.json", "w"))
im = np.zeros((H, W, 3), np.uint8); im[:] = 26
cv2.fillPoly(im, [np.array([px(*p) for p in outline], np.int32)], (44, 90, 22), cv2.LINE_AA)
for t in traces: cv2.polylines(im, [np.array([px(*p) for p in t], np.int32)], False, (90, 160, 60), 7, cv2.LINE_AA)
for x, y, r in pads: cv2.circle(im, px(x, y), int(r * K), (82, 160, 200), -1, cv2.LINE_AA)
for x in fingers: cv2.rectangle(im, px(x - 0.013, -0.875), px(x + 0.013, -0.995), (82, 160, 200), -1)
cv2.rectangle(im, px(-0.088, 0.118), px(0.088, -0.058), (30, 34, 36), -1)
cv2.imwrite(sys.argv[1], cv2.resize(im, None, fx=0.6, fy=0.6, interpolation=cv2.INTER_AREA)); print(len(outline), "points")
