"""Screenshot h4-* headers with headless Chrome and tile light|dark pairs into contact sheets."""
import os, subprocess, sys
from PIL import Image
V4 = os.path.expanduser('~/repos/portfolio-website/tmp/readme-preview/v4')
SH = sys.argv[1]
PRE = os.environ.get('PRE', 'h4')
names = sys.argv[2:]
for n in names:
    for m in ('light', 'dark'):
        svg = f'{V4}/{PRE}-{n}-{m}.svg'
        h = int(open(svg).read().split('height="')[1].split('"')[0])
        subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--window-size=985,{h}',
                        f'--screenshot={SH}/{PRE}-{n}-{m}.png', f'file://{svg}'], capture_output=True)
for i in range(0, len(names), 2):
    pair = names[i:i + 2]
    ims = [[Image.open(f'{SH}/{PRE}-{n}-{m}.png').convert('RGB') for m in ('light', 'dark')] for n in pair]
    hh = sum(r[0].height for r in ims)
    sheet = Image.new('RGB', (1970, hh), 'white')
    y = 0
    for row in ims:
        sheet.paste(row[0], (0, y)); sheet.paste(row[1], (985, y)); y += row[0].height
    sheet.save(f'{SH}/{PRE}-sheet{i // 2}.png')
    print(f'{SH}/{PRE}-sheet{i // 2}.png', pair)
