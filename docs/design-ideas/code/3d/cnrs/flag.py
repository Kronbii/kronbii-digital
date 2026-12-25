"""The Lebanese flag as article 5 of the constitution sets it: red, white, red, the white twice as tall as each red,
a green cedar in the middle a third as wide as the white, touching both reds. 3 wide by 2 high. The cedar is cedar_shape.py's."""
import os, sys
import cv2, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import cedar_shape
W, H = 2400, 1600
f = np.zeros((H, W, 3), np.uint8); f[:] = 255
f[:H // 4] = f[3 * H // 4:] = (43, 32, 206)
m = cedar_shape.mask(1000)
ys, xs = np.nonzero(m)
m = m[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
t = cv2.resize(m, (W // 3, H // 2 + 8), interpolation=cv2.INTER_AREA)
y0, x0 = H // 4 - 4, (W - t.shape[1]) // 2
a = (t / 255.0)[..., None]
f[y0:y0 + t.shape[0], x0:x0 + t.shape[1]] = f[y0:y0 + t.shape[0], x0:x0 + t.shape[1]] * (1 - a) + np.array((60, 110, 10)) * a
cv2.imwrite(f"{HERE}/flag.png", f)
