# the drawing at half its size, with a trace of grain so the fog has no steps in it. args: in.png out.jpg
import sys, numpy as np
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB').resize((1200, 630), Image.LANCZOS)
a = np.asarray(im).astype(np.float32) + np.random.default_rng(7).normal(0, 1.5, (630, 1200, 1))
Image.fromarray(a.clip(0, 255).round().astype(np.uint8)).save(sys.argv[2], quality=90, subsampling=0, optimize=True, progressive=True)
