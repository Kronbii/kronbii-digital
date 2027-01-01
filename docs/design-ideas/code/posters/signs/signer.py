# python3 signer.py <stage.png> <signer.png> <stage.webp>: stands the one who signs on the stage's mark
import sys
from PIL import Image
stage = Image.open(sys.argv[1]).convert('RGBA'); one = Image.open(sys.argv[2]).convert('RGBA')
one = one.crop(one.getbbox()); W, H = stage.size; w, h = one.size
# the soles stand where the shadow begins: (.170, -.056) of the stage's height from its middle
stage.alpha_composite(one, (round(W / 2 + .170 * H - w * .47), round(H / 2 + .056 * H - h + 6)))
stage.convert('RGB').save(sys.argv[3], quality=84, method=6)
