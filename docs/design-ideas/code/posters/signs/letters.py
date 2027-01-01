# python3 letters.py <src/components/vneo/signs/letters.ts>: the 28 letters and the word salam as drawings, lettered with Thmanyah Serif Display
import json, sys
import cairo, gi
gi.require_version('Pango', '1.0'); gi.require_version('PangoCairo', '1.0')
from gi.repository import Pango, PangoCairo

NAMES = 'alef ba ta tha jim hha kha dal dhal ra zay sin shin sad dad tta zza ain ghain fa qaf kaf lam mim nun ha waw ya'.split()
FONT = 'thmanyah serif display Bold 200'

def path(t):
    c = cairo.Context(cairo.RecordingSurface(cairo.CONTENT_ALPHA, None))
    l = PangoCairo.create_layout(c); l.set_font_description(Pango.FontDescription(FONT)); l.set_text(t, -1); PangoCairo.layout_path(c, l)
    x0, y0, x1, y1 = c.path_extents()
    f = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')
    d = ''.join({0: 'M', 1: 'L', 2: 'C', 3: 'Z'}[k] + ' '.join(f(v - (y0 if i % 2 else x0)) for i, v in enumerate(p)) for k, p in c.copy_path())
    return {'w': round(x1 - x0, 1), 'h': round(y1 - y0, 1), 'd': d}

with open(sys.argv[1], 'w') as out:
    out.write('/* The 28 letters of the Arabic alphabet and the word salam, as drawings (lettered with Thmanyah Serif Display). */\n')
    out.write('export interface Glyph {\n  ch?: string\n  name?: string\n  w: number\n  h: number\n  d: string\n}\n')
    out.write('export const LETTERS: Glyph[] = ' + json.dumps([dict(ch=t, name=n, **path(t)) for n, t in zip(NAMES, 'أبتثجحخدذرزسشصضطظعغفقكلمنهوي')], ensure_ascii=False) + '\n')
    out.write('export const SALAM: Glyph = ' + json.dumps(path('سلام')) + '\n')
