// @ts-nocheck -- a trial: typed and tidied once Rami has picked a way
/*
 * The travel posters (Rami, 2026-12-29: "I love it"), as strings of flat SVG
 * shapes. Nothing here runs in the browser: the server draws them once. Their
 * colours are the originals; colour.ts turns them into the site's own.
 */

let seed = 11
const rnd = (a = 1, b = 0) => {
  seed = (seed * 16807) % 2147483647
  return b + (a - b) * (seed / 2147483647)
}
const W = 1600,
  H = 800
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`,
  C = (x, y, r, f, z = '') =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${z}/>`,
  R = (x, y, w, h, f, z = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${z}/>`
const poly = (a, f, z = '') =>
  P(
    'M' + a.map((q) => q.map((v) => +v.toFixed(1)).join(' ')).join('L') + 'Z',
    f,
    z
  )
// a ridge: a line of peaks with a lit and a shaded side
const ridge = (peaks, base, lit, dark, snow) => {
  let o = poly([[peaks[0][0], base], ...peaks, [peaks.at(-1)[0], base]], lit)
  for (let i = 1; i < peaks.length - 1; i++) {
    const [x, y] = peaks[i],
      [px, py] = peaks[i - 1],
      [nx, ny] = peaks[i + 1]
    if (y > py || y > ny) continue
    const m = x + (nx - x) * 0.34
    o += poly(
      [
        [x, y],
        [nx, ny],
        [nx + (nx - x) * 0.05, base],
        [x + (nx - x) * 0.42, base],
        [m - 14, y + (base - y) * 0.62],
        [m + 16, y + (base - y) * 0.36],
      ],
      dark
    )
    if (snow) {
      const k = 0.3
      o += poly(
        [
          [x, y],
          [x + (nx - x) * k, y + (ny - y) * k],
          [x + (nx - x) * k * 0.62, y + (ny - y) * k + 6],
          [x + 5, y + (ny - y) * k + 24],
          [x - (x - px) * k * 0.45, y + (py - y) * k * 0.8],
          [x - (x - px) * k, y + (py - y) * k],
        ],
        snow
      )
    }
  }
  return o
}
const waves = (y0, y1, n, f, wide = 220) => {
  let o = ''
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      y = y0 + (y1 - y0) * t ** 1.5,
      w = wide * (0.25 + t) * rnd(1.3, 0.5),
      x = rnd(W + 100, -100),
      h = 1.5 + 5 * t
    o += P(
      `M${x - w} ${y}Q${x - w / 2} ${y - h} ${x} ${y}T${x + w} ${y}Q${x} ${y + h * 1.5} ${x - w} ${y}Z`,
      f
    )
  }
  return o
}

export const beirut = () => {
  // the rocks at Raouche, the mountain behind
  seed = 5
  let o =
    R(-1500, 0, 4600, H, '#f6b73c') +
    R(-1500, 250, 4600, 300, '#f39a3a') +
    C(1130, 250, 168, '#fbe7b2', 'class="rise"')
  o +=
    ridge(
      [
        [-60, 420],
        [70, 330],
        [170, 372],
        [330, 236],
        [470, 330],
        [600, 262],
        [760, 372],
        [900, 318],
        [1060, 398],
        [1230, 338],
        [1390, 410],
        [1680, 360],
      ],
      520,
      '#c96f63',
      '#a5505f',
      '#fbe7b2'
    ) +
    ridge(
      [
        [-60, 480],
        [160, 402],
        [330, 452],
        [520, 390],
        [740, 470],
        [980, 424],
        [1200, 478],
        [1450, 430],
        [1700, 484],
      ],
      540,
      '#8c4562',
      '#733553'
    )
  // the city along the shore
  let x = -20
  while (x < W) {
    const w = rnd(46, 18),
      h = rnd(96, 26) * (0.55 + 0.6 * Math.exp(-(((x - 420) / 420) ** 2)))
    o += R(x, 512 - h, w, h + 10, ['#5a2b4e', '#643055', '#4f2546'][rnd(3) | 0])
    if (rnd() < 0.5) o += R(x + w * 0.6, 512 - h, w * 0.4, h + 10, '#431d3d')
    x += w + rnd(6, -4)
  }
  o +=
    R(-1500, 508, 4600, H, '#1d5c74') +
    R(-1500, 508, 4600, 60, '#2d7685') +
    P(
      'M940 508H1320L1230 560H1290L1180 610H1260L1120 690H1200L1090 800H930L1010 690H940L1040 610H980L1050 560H980Z',
      '#f6c56a',
      'opacity=".9"'
    ) +
    waves(530, 800, 46, '#174b63') +
    waves(540, 800, 20, '#4b95a0', 130)
  // the big rock with its arch, lit from the right
  o +=
    '<!--fg-->' +
    P(
      'M210 706C196 640 214 560 196 470C190 420 206 372 246 352C300 326 420 322 470 346C520 366 540 410 534 470C528 540 556 620 546 706H452C458 640 448 578 412 560C372 544 344 580 342 640C340 670 344 690 344 706Z',
      '#3a1b38'
    ) +
    P(
      'M352 334C410 326 450 336 470 346C520 366 540 410 534 470C528 540 556 620 546 706H502C506 620 486 560 492 480C496 410 470 372 352 334Z',
      '#e0744a'
    ) +
    P(
      'M246 352C300 326 420 322 470 346C440 356 420 352 396 362C350 356 300 372 246 352Z',
      '#7d9a55'
    ) +
    P(
      'M412 560C448 578 458 640 452 706H438C440 650 434 590 398 562Z',
      '#e0744a'
    )
  o +=
    P(
      'M640 712C632 660 648 600 640 540C636 500 664 474 700 476C742 480 760 520 754 560C748 610 772 660 768 712Z',
      '#3a1b38'
    ) +
    P(
      'M700 476C742 480 760 520 754 560C748 610 772 660 768 712H734C738 640 716 600 724 550C728 510 716 490 700 476Z',
      '#e0744a'
    ) +
    P(
      'M176 706C300 694 460 696 580 706C480 722 280 722 176 706ZM610 712C680 704 740 704 800 712C740 722 660 722 610 712Z',
      '#8ec3c0'
    )
  o +=
    `<g class="bob">${P('M1000 668H1130Q1112 700 1090 702H1030Q1010 698 1000 668Z', '#e4502e') + P('M1062 660V540Q1130 600 1126 660Z', '#fff6dd') + P('M1052 660V570Q1010 620 1006 660Z', '#fbe0a6')}</g>` +
    P('M1010 706Q1070 698 1124 706Q1070 716 1010 706Z', '#8ec3c0')
  for (const [a, b, s] of [
    [760, 170, 1],
    [850, 130, 0.7],
    [720, 110, 0.6],
  ])
    o += `<path d="M${a} ${b}q${14 * s} ${-14 * s} ${28 * s} 0q${14 * s} ${-14 * s} ${28 * s} 0" fill="none" stroke="#5a2b4e" stroke-width="${5 * s}" stroke-linecap="round"/>`
  return o
}

export const runway = () => {
  // flat out along the centreline, an airliner just off the ground
  const v = [860, 392]
  let o =
    R(-1500, 0, 4600, H, '#f8d9a0') +
    R(-1500, 120, 4600, 110, '#f7c387') +
    R(-1500, 230, 4600, 90, '#f3a673') +
    R(-1500, 320, 4600, 90, '#ea8463')
  o +=
    ridge(
      [
        [-40, 380],
        [160, 338],
        [320, 366],
        [520, 326],
        [700, 370],
        [960, 340],
        [1180, 372],
        [1400, 330],
        [1660, 372],
      ],
      410,
      '#b45a62',
      '#99475b'
    ) +
    R(-1500, 392, 4600, 408, '#6f8a5c') +
    P(`M-1500 392H3100V430H-1500Z`, '#88a069')
  o +=
    poly(
      [
        [v[0] - 10, v[1]],
        [v[0] + 10, v[1]],
        [1900, 800],
        [-420, 800],
      ],
      '#34394f'
    ) +
    poly(
      [
        [v[0] - 10, v[1]],
        [v[0] - 4, v[1]],
        [300, 800],
        [-420, 800],
      ],
      '#3e445c'
    )
  for (const s of [-1, 1])
    o += poly(
      [
        [v[0] + s * 9, v[1] + 2],
        [v[0] + s * 9.6, v[1] + 2],
        [v[0] + s * 1010, 800],
        [v[0] + s * 950, 800],
      ],
      '#f8ecd0'
    )
  for (let i = 0; i < 9; i++) {
    const a = 1.62 ** i * 5,
      b = a * 1.34,
      f = (t) => v[1] + 2 + t,
      k = 0.055
    o += poly(
      [
        [v[0] - a * k, f(a)],
        [v[0] + a * k, f(a)],
        [v[0] + b * k, f(b)],
        [v[0] - b * k, f(b)],
      ],
      '#f8ecd0'
    )
  }
  for (let i = 0; i < 14; i++)
    for (const s of [-1, 1]) {
      const t = 1.38 ** i * 4.2
      if (t < 420)
        o += C(
          (v[0] + s * t * 2.75).toFixed(1),
          (v[1] + 3 + t * 0.985).toFixed(1),
          (1 + t * 0.017).toFixed(1),
          '#ffe9a8'
        )
    }
  // the airliner, seen from a little below, climbing to the right
  o += '<!--fg-->'
  o += `<g class="fly"><g transform="translate(820 70) rotate(-13)">${P('M40 128C110 96 420 78 560 92C600 96 628 110 640 124C622 140 590 148 540 150C400 158 140 158 40 140Z', '#fff6e2') + P('M40 140C140 158 400 158 540 150C590 148 622 140 640 124C600 134 420 140 40 134Z', '#d9826a') + P('M92 118L20 26H68L176 108Z', '#c2352b') + P('M112 130L30 160L64 164L176 142Z', '#a72a2a') + P('M392 128L250 262L306 262L486 138Z', '#4b4f6b') + P('M392 128L250 262L268 262L430 132Z', '#e9c9a0') + P('M400 100L330 22L364 22L470 98Z', '#b9a7a0') + P('M352 164h56q14 13 0 26h-56q-10 -13 0 -26Z', '#c2352b') + P('M600 108q14 4 22 12l-30 -2q-2 -6 8 -10Z', '#34394f')}${Array.from({ length: 21 }, (_, i) => C(200 + i * 17.5, 116 - i * 0.35, 3, '#34394f')).join('')}</g></g>`
  // the patrol truck, and the small thing it came for
  o += `<g class="drive"><g transform="translate(150 500)">${P('M-14 172H470L500 184H-30Z', '#262a3d') + P('M2 74H196L222 20H326L358 80H444Q466 84 466 108V154H2Z', '#ffc629') + P('M218 78L240 32H276V78Z', '#5b7690') + P('M286 32H320L345 84H286Z', '#5b7690') + P('M240 32H276V52L226 62Z', '#a9c4cc') + R(2, 122, 464, 32, '#e0912a') + R(2, 74, 198, 9, '#a8652a') + R(232, 8, 84, 12, '#e4502e') + R(268, -30, 11, 40, '#34394f') + P('M232 -66H314Q324 -50 314 -32H232Q222 -50 232 -66Z', '#fff6e2') + C(298, -49, 9, '#34394f') + R(446, 94, 20, 14, '#fff1bd')}${[92, 372].map((x) => C(x, 150, 41, '#20243a') + C(x, 150, 18, '#cfc6b4')).join('')}</g></g>`
  o +=
    `<g class="lit">${poly(
      [
        [612, 608],
        [930, 664],
        [1010, 706],
        [612, 622],
      ],
      '#ffe9a8',
      'opacity=".55"'
    )}</g>` +
    P('M952 690l34 -10 8 9 -34 11Z', '#f4f1e6') +
    P('M948 704h54l-12 6h-40Z', '#20243a')
  return o
}

// `country`, Lebanon in steps, stood here: its heights (FABDEM) may not be passed on
export const workshop = () => {
  // a lamp, a bench, something being made
  let o =
    R(-1500, 0, 4600, H, '#7c1622') +
    R(-1500, 610, 4600, 200, '#430c18') +
    `<g class="lit">${P('M930 196L1400 612H330L742 196Z', '#f7d774') + P('M330 612H1400L1460 676H260Z', '#ffe9a3')}</g>`
  const tool = (x, y, s, r = 0) =>
    `<g transform="translate(${x} ${y}) rotate(${r})" fill="#5d0f1b">${s}</g>` // the wall of tools, outside the light
  o +=
    tool(120, 150, '<path d="M0 0h26v150h-26zM-22 -44h70v48h-70z"/>') +
    tool(236, 116, '<path d="M0 0h14v110h-14zM-7 110h28v76h-28z"/>') +
    tool(
      330,
      150,
      '<path d="M-16 -36q-26 40 4 62v120h24v-120q30 -22 4 -62v44h-32z"/>'
    ) +
    tool(1290, 130, '<path d="M0 0h200v26h-200z M0 26h30v110h-30z"/>') +
    tool(1530, 128, '<path d="M0 0h26v170h-26zM-22 -20h70v46h-70z"/>')
  o +=
    '<!--fg-->' +
    P('M836 -10V60', 'none', 'stroke="#2a0710" stroke-width="10"') +
    P('M790 54H882L960 190H712Z', '#2a0710') +
    P('M882 54L960 190H890L846 54Z', '#e4502e') +
    `<g class="lit">${P('M712 190H960Q930 226 836 226T712 190Z', '#fffbe6')}</g>`
  // bench
  o += R(-1500, 676, 4600, 140, '#2a0710') + R(-1500, 664, 4600, 20, '#a8482f')
  // the little rover, wheels up on the bench
  const wheel = (x, y, r) =>
    C(x, y, r, '#2a0710') +
    C(x, y, r * 0.66, '#f4b81f') +
    [0, 60, 120, 180, 240, 300]
      .map(
        (a) =>
          `<ellipse cx="${x + Math.cos((a * Math.PI) / 180) * r * 0.37}" cy="${y + Math.sin((a * Math.PI) / 180) * r * 0.37}" rx="${r * 0.13}" ry="${r * 0.13}" fill="#2a0710"/>`
      )
      .join('') +
    C(x, y, r * 0.11, '#2a0710')
  o += '<!--thing-->'
  o +=
    P('M560 676L1240 676L1330 700H600Z', '#d9a13e', 'class="lit"') +
    R(596, 512, 480, 26, '#e4502e') +
    R(596, 538, 480, 16, '#a72a2a') +
    R(640, 554, 90, 40, '#f4b81f') +
    R(940, 554, 90, 40, '#f4b81f') +
    wheel(684, 588, 80) +
    wheel(986, 588, 80)
  o +=
    R(640, 452, 150, 60, '#1f6d78') +
    R(640, 452, 150, 14, '#2f97a0') +
    [656, 684, 712, 740].map((x) => R(x, 474, 18, 24, '#fbe7b2')).join('') +
    R(830, 470, 120, 42, '#2a0710') +
    R(844, 482, 92, 8, '#e4502e') +
    R(1000, 372, 14, 140, '#2a0710') +
    P('M960 330H1062V384H960Z', '#fff6dd') +
    C(990, 357, 17, '#2a0710') +
    C(1034, 357, 17, '#2a0710') +
    C(995, 352, 5, '#fff6dd') +
    C(1039, 352, 5, '#fff6dd')
  o += `<path d="M790 470C850 420 890 440 900 470M740 452C760 380 960 420 1000 400" fill="none" stroke="#c2352b" stroke-width="7" stroke-linecap="round"/><path d="M770 452C800 400 940 440 1000 430" fill="none" stroke="#1f6d78" stroke-width="7"/>`
  o += '<!--/thing-->'
  // a screwdriver and screws
  o +=
    R(1160, 648, 86, 18, '#1f6d78', 'rx="8"') +
    R(1246, 654, 92, 6, '#2a0710') +
    [420, 452, 500].map((x) => C(x, 660, 6, '#a8482f')).join('')
  // the gear of the name, on the wall in the light
  const teeth = Array.from(
    { length: 8 },
    (_, i) =>
      `<rect x="-15" y="-86" width="30" height="40" transform="rotate(${i * 45})"/>`
  ).join('')
  return (
    o +
    `<g class="lit"><g transform="translate(836 352)" fill="#e9b74b">${teeth}<path fill-rule="evenodd" d="M0 -64A64 64 0 1 1 0 64A64 64 0 1 1 0 -64M0 -34A34 34 0 1 0 0 34A34 34 0 1 0 0 -34"/></g></g>`
  )
}

export const night = () => {
  // a crowd, and a planet coming up
  seed = 77
  let o =
    R(-1500, 0, 4600, H, '#101a4a') +
    R(-1500, 380, 4600, 420, '#1b2766') +
    R(-1500, 520, 4600, 300, '#33307e')
  for (let i = 0; i < 90; i++)
    o += C(
      rnd(W).toFixed(0),
      rnd(520).toFixed(0),
      rnd(3.4, 1).toFixed(1),
      '#ffe9b8'
    )
  o +=
    '<!--fg-->' +
    `<g class="rise">${C(800, 640, 420, '#f2603e') + `<clipPath id="g"><circle cx="800" cy="640" r="420"/></clipPath><g clip-path="url(#g)">${P('M380 420Q800 330 1220 420V470Q800 390 380 480Z', '#f98e4e') + P('M380 520Q800 440 1220 530V552Q800 480 380 560Z', '#f98e4e') + P('M380 330Q800 230 1220 320V352Q800 272 380 372Z', '#fbb45f') + P('M1000 200A420 420 0 0 1 1000 1080A520 520 0 0 0 1000 200Z', '#c93a45') + C(620, 392, 40, '#fbb45f')}</g>`}</g>`
  o += `<g transform="rotate(-15 800 385)">${`<path d="M200 385A600 104 0 0 0 1400 385" fill="none" stroke="#ffe0a0" stroke-width="16"/><path d="M146 388A654 126 0 0 0 1454 388" fill="none" stroke="#f7a85c" stroke-width="7"/>`}</g>`
  const rows = [
    [560, 21, '#3a2f7d'],
    [610, 28, '#2a2466'],
    [672, 37, '#1b1a4e'],
    [752, 50, '#0c1033'],
  ]
  for (const [y, r, f] of rows) {
    for (let x = -r + rnd(r); x < W + r; x += r * rnd(2.6, 2.05)) {
      const k = rnd(1.12, 0.9),
        q = r * k,
        h = y + rnd(r * 0.5, -r * 0.5),
        hair = rnd()
      o +=
        C(x.toFixed(1), h.toFixed(1), q.toFixed(1), f) +
        P(
          `M${x - q * 1.75} ${h + q * 3.6}Q${x - q * 1.75} ${h + q * 1.2} ${x} ${h + q * 1.05}T${x + q * 1.75} ${h + q * 3.6}V820H${x - q * 1.75}Z`,
          f
        )
      if (hair < 0.3)
        o += P(
          `M${x - q * 1.05} ${h}Q${x - q * 1.2} ${h - q * 1.25} ${x} ${h - q * 1.22}T${x + q * 1.05} ${h}L${x + q * 1.15} ${h + q * 1.5}H${x - q * 1.15}Z`,
          f
        )
      else if (hair < 0.42) o += C(x, h - q * 1.15, q * 0.42, f)
      if (rnd() < 0.07)
        o += `<path d="M${x + q * 1.3} ${h + q * 1.7}L${x + q * 1.9} ${h - q * 1.6}" stroke="${f}" stroke-width="${q * 0.55}" stroke-linecap="round"/>`
    }
  }
  return o
}

export const medals = () => {
  // two teams, two awards
  const rays = Array.from({ length: 18 }, (_, i) => {
    const a = (i * 20 * Math.PI) / 180,
      b = ((i * 20 + 10) * Math.PI) / 180
    return poly(
      [
        [800, 430],
        [800 + 1300 * Math.cos(a), 430 + 1300 * Math.sin(a)],
        [800 + 1300 * Math.cos(b), 430 + 1300 * Math.sin(b)],
      ],
      '#f7c948'
    )
  }).join('')
  const medal = (x, y, c, d, e, face, cls) => {
    const r = 142,
      zig = Array.from({ length: 48 }, (_, i) => {
        const a = (i * Math.PI) / 24,
          q = i % 2 ? r : r * 0.92
        return [q * Math.cos(a), q * Math.sin(a)]
      })
    return `<g transform="translate(${x} 0)"><g class="sw ${cls}">${
      poly(
        [
          [-150, -20],
          [-60, -20],
          [34, y - 120],
          [-34, y - 120],
        ],
        c
      ) +
      poly(
        [
          [150, -20],
          [60, -20],
          [-34, y - 120],
          [34, y - 120],
        ],
        d
      ) +
      poly(
        [
          [-116, -20],
          [-94, -20],
          [8, y - 120],
          [-10, y - 120],
        ],
        '#fff6dd'
      ) +
      poly(
        [
          [116, -20],
          [94, -20],
          [-8, y - 120],
          [10, y - 120],
        ],
        '#fff6dd'
      ) +
      R(-44, y - 146, 88, 26, e, 'rx="6"')
    }<g transform="translate(0 ${y})">${poly(zig, e) + C(0, 0, 112, '#fff1c2') + P('M0 -112A112 112 0 0 1 0 112A150 150 0 0 0 0 -112Z', '#f3d48a') + face}</g></g></g>`
  }
  const pill = `<g transform="rotate(-38)">${P('M-74 -32H0V32H-74A32 32 0 0 1 -74 -32Z', '#0f7a72') + P('M0 -32H74A32 32 0 0 1 74 32H0Z', '#e4502e') + P('M-70 -20H60', 'none', 'stroke="#fff6dd" stroke-width="8" stroke-linecap="round" opacity=".7"')}</g>`
  const scan =
    `<path d="M-66 0Q0 -70 66 0Q0 70 -66 0Z" fill="#0f7a72"/>` +
    C(0, 0, 27, '#fff1c2') +
    C(0, 0, 14, '#1d2a52') +
    '<path d="M-78 -52V-78H-52M78 -52V-78H52M-78 52V78H-52M78 52V78H52" fill="none" stroke="#1d2a52" stroke-width="10"/>'
  return (
    R(-1500, 0, 4600, H, '#f4b81f') +
    rays +
    '<!--fg-->' +
    medal(520, 470, '#e4502e', '#b93326', '#d98a1c', pill, '') +
    medal(1080, 540, '#0f7a72', '#0a5a58', '#d98a1c', scan, 'two')
  )
}

export const maze = () => {
  // a maze in long evening light, and one small machine
  const N = 11,
    M = 8
  seed = 40
  const open = new Set(),
    key = (a, b) => a + ',' + b,
    seen = new Set([key(0, 0)]),
    st = [[0, 0]],
    from = {}
  while (st.length) {
    const [x, y] = st.at(-1),
      n = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]
        .map(([a, b]) => [x + a, y + b])
        .filter(
          ([a, b]) => a >= 0 && b >= 0 && a < N && b < M && !seen.has(key(a, b))
        )
    if (!n.length) {
      st.pop()
      continue
    }
    const q = n[rnd(n.length) | 0]
    seen.add(key(...q))
    from[key(...q)] = [x, y]
    open.add(key(x + q[0], y + q[1]))
    st.push(q)
  }
  const s = 70,
    iso = (x, y, z = 0) => [
      800 + (x - y) * s * 0.92 - (N - M) * s * 0.46,
      88 + (x + y) * s * 0.47 - z,
    ],
    hh = 17,
    t = 0.12
  let o =
    R(-1500, 0, 4600, H, '#ef8fa0') +
    poly(
      [
        iso(-0.6, -0.6, -10),
        iso(N + 0.6, -0.6, -10),
        iso(N + 0.6, M + 0.6, -10),
        iso(-0.6, M + 0.6, -10),
      ],
      '#c9546f'
    ) +
    poly(
      [
        iso(-0.3, -0.3),
        iso(N + 0.3, -0.3),
        iso(N + 0.3, M + 0.3),
        iso(-0.3, M + 0.3),
      ],
      '#fff1dc'
    )
  const path = []
  let c = [10, 6]
  while (c) {
    path.unshift(c)
    c = from[key(...c)]
  }
  const pts = path.map(([x, y]) => iso(x + 0.5, y + 0.5)),
    d = 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')
  const walls = []
  const add = (x0, y0, x1, y1) =>
    walls.push([
      Math.min(x0, x1) - t / 2,
      Math.min(y0, y1) - t / 2,
      Math.max(x0, x1) + t / 2,
      Math.max(y0, y1) + t / 2,
    ])
  for (let y = 0; y <= M; y++) {
    let a = null
    for (let x = 0; x <= N; x++) {
      const w =
        x < N && (y === 0 || y === M || !open.has(key(2 * x, 2 * y - 1)))
      if (w && a === null) a = x
      if (!w && a !== null) {
        add(a, y, x, y)
        a = null
      }
    }
  }
  for (let x = 0; x <= N; x++) {
    let a = null
    for (let y = 0; y <= M; y++) {
      const w =
        y < M && (x === 0 || x === N || !open.has(key(2 * x - 1, 2 * y)))
      if (w && a === null) a = y
      if (!w && a !== null) {
        add(x, a, x, y)
        a = null
      }
    }
  }
  const L = [0.62, 0.1]
  for (const [a, b, e, f] of walls)
    o += poly(
      [
        iso(a, b),
        iso(a + L[0], b + L[1]),
        iso(e + L[0], b + L[1]),
        iso(e + L[0], f + L[1]),
        iso(e, f),
        iso(a, f),
      ],
      '#f3c5a4'
    ) // shadows first
  o += `<path d="${d}" pathLength="1" class="trail" fill="none" stroke="#1d2a52" stroke-width="10" stroke-linejoin="round" stroke-dasharray="1"/>`
  // break walls into cells so near ones cover far ones
  const bits = []
  for (const [a, b, e, f] of walls) {
    const lx = e - a > f - b
    const n = Math.max(1, Math.round(lx ? e - a : f - b))
    for (let i = 0; i < n; i++)
      bits.push(
        lx
          ? [a + ((e - a) * i) / n, b, a + ((e - a) * (i + 1)) / n, f]
          : [a, b + ((f - b) * i) / n, e, b + ((f - b) * (i + 1)) / n]
      )
  }
  const box = ([a, b, e, f]) =>
    poly([iso(a, f), iso(e, f), iso(e, f, hh), iso(a, f, hh)], '#b81f3c') +
    poly([iso(e, b), iso(e, f), iso(e, f, hh), iso(e, b, hh)], '#7d1233') +
    poly(
      [iso(a, b, hh), iso(e, b, hh), iso(e, f, hh), iso(a, f, hh)],
      '#e8384a'
    )
  bits.sort((p, q) => p[0] + p[1] + p[2] + p[3] - q[0] - q[1] - q[2] - q[3])
  const end = 10.5 + 6.5
  o += '<!--fg-->'
  o += bits
    .filter((q) => (q[0] + q[1] + q[2] + q[3]) / 2 < end)
    .map(box)
    .join('')
  o += `<g class="run" style="offset-path:path('${d}')"><g transform="scale(1.25) translate(0 -4)">${P('M-26 2L4 -13L28 -1L-2 15Z', '#1d2a52') + P('M-26 2V-9L-2 4V15Z', '#0f1836') + P('M-2 4L28 -12V-1L-2 15Z', '#2b3b70') + P('M-26 -9L4 -24L28 -12L-2 4Z', '#ffc629') + C(17, -11, 4, '#fff') + C(-9, -10, 5, '#1d2a52')}</g></g>`
  return (
    o +
    bits
      .filter((q) => (q[0] + q[1] + q[2] + q[3]) / 2 >= end)
      .map(box)
      .join('')
  )
}

export const things = [
  () => {
    let o =
      R(0, 0, 600, 700, '#f0a03c') +
      C(430, 190, 96, '#fdeabb') +
      ridge(
        [
          [-40, 400],
          [120, 300],
          [260, 372],
          [420, 280],
          [700, 400],
        ],
        460,
        '#c4623f',
        '#a04a38'
      ) +
      R(0, 430, 600, 300, '#7b8a45') +
      P('M0 430Q300 400 600 440V500Q300 450 0 500Z', '#97a352')
    for (let i = 0; i < 26; i++) {
      const y = 470 + (i / 26) ** 1.4 * 220,
        x = (i * 173) % 600,
        k = 0.5 + (y - 470) / 220
      o += P(
        `M${x} ${y}l${-6 * k} ${-26 * k}l${9 * k} ${17 * k}l${3 * k} ${-30 * k}l${7 * k} ${30 * k}l${12 * k} ${-16 * k}l${-8 * k} ${25 * k}Z`,
        '#59682f'
      )
    }
    return (
      o +
      `<g transform="translate(142 452) scale(.74)">${P('M-20 172H330L350 186H-34Z', '#4b5828') + P('M8 104H280Q318 108 318 138T280 174H8Q-26 168 -26 138T8 104Z', '#22252e') + [18, 78, 138, 198, 258].map((x) => C(x + 6, 140, 21, '#6d7078') + C(x + 6, 140, 8, '#22252e')).join('') + R(20, 58, 240, 48, '#d9432b') + R(20, 84, 240, 22, '#a92f25') + R(60, 26, 100, 32, '#22252e')}<path d="M196 58L236 -40L356 -4L392 90" fill="none" stroke="#fdeabb" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/>${C(236, -40, 15, '#22252e') + C(356, -4, 13, '#22252e')}<path d="M392 90l-20 34M392 90l20 34" stroke="#22252e" stroke-width="10" stroke-linecap="round"/>${R(366, 124, 54, 56, '#c2352b') + `<ellipse cx="393" cy="124" rx="27" ry="8" fill="#ef6a4e"/>`}</g>`
    )
  },
  () => {
    // a hand making a letter, with a phone looking at it
    const f = '#f7cfa6',
      g = '#dc9d73'
    let o =
      R(0, 0, 600, 700, '#1f6fb2') +
      C(300, 330, 270, '#2f88cc') +
      P('M-10 700V600Q90 560 190 590L330 700Z', '#163f77')
    const fin = (x, y, w, h, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})">${R(-w / 2, -h, w, h + 40, f, `rx="${w / 2}"`) + P(`M${w * 0.18} ${-h + w * 0.5}V40H${w / 2}V${-h + w / 2}Q${w * 0.5} ${-h + w * 0.2} ${w * 0.18} ${-h + w * 0.5}Z`, g)}</g>`
    o +=
      fin(226, 330, 56, 200, -9) +
      fin(292, 316, 58, 226, -1) +
      P(
        'M198 700V340Q200 290 260 290H360Q414 294 414 350L402 520Q396 570 372 600V700Z',
        f
      ) +
      P(
        'M372 300Q414 300 414 350L402 520Q396 570 372 600V700H338V600Q376 560 380 500Z',
        g
      ) +
      R(320, 306, 50, 116, g, 'rx="25"') +
      R(316, 306, 46, 110, f, 'rx="23"') +
      R(370, 330, 44, 96, g, 'rx="22"') +
      R(366, 330, 40, 90, f, 'rx="20"') +
      `<path d="M214 470Q300 420 372 400" stroke="${g}" stroke-width="54" stroke-linecap="round"/><path d="M210 462Q296 412 368 394" stroke="${f}" stroke-width="48" stroke-linecap="round"/>`
    return (
      o +
      `<g fill="none" stroke="#ffc629" stroke-width="12" stroke-linecap="square"><path d="M120 150V90H180M480 150V90H420M120 560V620H180M480 560V620H420"/></g>`
    )
  },
  () => {
    let o =
      R(0, 0, 600, 700, '#5b3a8c') +
      R(0, 380, 600, 330, '#7a4aa0') +
      R(0, 540, 600, 200, '#a45fae') +
      C(150, 170, 60, '#ffd98a')
    const arm = (x, y, x2, y2) =>
        `<path d="M${x} ${y}L${x2} ${y2}" stroke="#1c1433" stroke-width="22" stroke-linecap="round"/>`,
      prop = (x, y, r) =>
        `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.24}" fill="#ffd98a" opacity=".85"/><ellipse cx="${x}" cy="${y}" rx="${r * 0.6}" ry="${r * 0.13}" fill="#ffefc4"/>` +
        R(x - 11, y, 22, 34, '#1c1433')
    return (
      o +
      `<g class="bob"><g transform="translate(81 80) scale(.73) rotate(-9 300 330)">${arm(300, 330, 130, 270) + arm(300, 330, 470, 270) + arm(300, 340, 170, 420) + arm(300, 340, 430, 420) + prop(130, 240, 104) + prop(470, 240, 104) + R(230, 292, 140, 66, '#1c1433', 'rx="12"') + R(250, 262, 100, 40, '#e4502e', 'rx="6"') + R(250, 284, 100, 18, '#b93326') + prop(170, 390, 122) + R(419, 392, 22, 34, '#1c1433')}</g></g><g transform="translate(420 540) rotate(34) scale(.8)">${P('M0 -8Q50 -34 104 -10Q60 12 0 8Q-50 34 -104 10Q-60 -12 0 -8Z', '#e4502e') + C(0, 0, 12, '#1c1433')}</g>`
    )
  },
]

export const ahla = () => {
  // the word sails
  seed = 9
  return (
    R(-1500, 0, 4600, H, '#ee6a4c') +
    R(-1500, 130, 4600, 150, '#f28455') +
    R(-1500, 280, 4600, 220, '#f7a968') +
    C(800, 470, 250, '#fff0c4', 'class="rise"') +
    R(-1500, 486, 4600, 330, '#17486b') +
    P(
      'M560 486H1040L980 530H1020L930 580H980L880 650H930L850 760H750L790 650H700L760 580H640L700 530H610Z',
      '#f9c98a'
    ) +
    waves(500, 800, 50, '#123a5a') +
    `<!--fg--><g class="bob"><image href="/images/vneo/ahla.webp" x="290" y="236" width="1020" height="261" style="filter:brightness(0) invert(.98) sepia(.12)"/></g>` +
    P('M470 500Q800 520 1140 496Q800 540 470 500Z', '#8fc0c4') +
    waves(560, 800, 16, '#3f7d92', 140)
  )
}

/** A cedar of Lebanon: flat on top, level pads, a thick trunk. */
const cedar = (x, base, s, dark, lit, trunk) => {
  let o = R(x - 7 * s, base - 92 * s, 14 * s, 94 * s, trunk)
  for (const [h, w, dx] of [
    [34, 62, -8],
    [52, 78, 9],
    [70, 66, -5],
    [88, 50, 6],
    [102, 34, 0],
  ]) {
    const y = base - h * s,
      l = x + dx * s - w * s,
      r = x + dx * s + w * s
    o +=
      P(
        `M${l} ${y}Q${x} ${y - 17 * s} ${r} ${y}Q${x} ${y + 9 * s} ${l} ${y}Z`,
        dark
      ) +
      P(
        `M${l + 6 * s} ${y - 2 * s}Q${x} ${y - 17 * s} ${r - 14 * s} ${y - 3 * s}Q${x} ${y - 8 * s} ${l + 6 * s} ${y - 2 * s}Z`,
        lit
      )
  }
  return o
}
/** A pad of needles on a bough. */
const pad = (x, y, w, dark, lit) =>
  P(
    `M${x - w} ${y}Q${x - w * 0.5} ${y - w * 0.3} ${x + w * 0.1} ${y - w * 0.26}T${x + w} ${y}Q${x} ${y + w * 0.17} ${x - w} ${y}Z`,
    dark
  ) +
  P(
    `M${x - w * 0.8} ${y - w * 0.05}Q${x - w * 0.4} ${y - w * 0.28} ${x + w * 0.1} ${y - w * 0.25}T${x + w * 0.8} ${y - w * 0.06}Q${x} ${y - w * 0.13} ${x - w * 0.8} ${y - w * 0.05}Z`,
    lit
  )

/** The first screen as it is, drawn: the cedar at the left, the signature in the open, me at the right. */
export const first = (strokes) => {
  seed = 31
  let sky =
    R(-900, -1400, 3400, 1500, '#16303f') +
    R(-900, 98, 3400, 150, '#1c4350') +
    R(-900, 246, 3400, 140, '#2c5c5c') +
    R(-900, 384, 3400, 110, '#7c8350') +
    R(-900, 492, 3400, 90, '#d6984a') +
    R(-900, 580, 3400, 400, '#f3bf62') +
    C(860, 596, 128, '#fbe7b2', 'class="rise"')
  sky += ridge(
    [
      [-900, 640],
      [-600, 560],
      [-300, 610],
      [-80, 640],
      [90, 560],
      [230, 600],
      [420, 500],
      [590, 588],
      [740, 540],
      [900, 606],
      [1080, 528],
      [1240, 600],
      [1420, 540],
      [1580, 610],
      [1720, 560],
      [2000, 600],
      [2500, 560],
    ],
    760,
    '#c4704f',
    '#94504a',
    '#fbe7b2'
  )
  sky += ridge(
    [
      [-900, 700],
      [-400, 640],
      [-60, 690],
      [180, 634],
      [380, 690],
      [620, 648],
      [860, 700],
      [1100, 652],
      [1330, 700],
      [1540, 646],
      [1760, 700],
      [2500, 650],
    ],
    800,
    '#5f5a4a',
    '#4a4a40'
  )
  let far = '',
    near = ''
  for (let x = -860; x < 2500; x += rnd(170, 104))
    far += cedar(
      x,
      770 + rnd(12, -8),
      rnd(0.95, 0.6),
      '#2f4a3e',
      '#4a6a48',
      '#22312c'
    )
  for (let x = -880; x < 2500; x += rnd(420, 250))
    near += cedar(
      x,
      850 + rnd(10, -6),
      rnd(1.5, 1.1),
      '#1b322c',
      '#35573f',
      '#12211e'
    )
  const ground =
    R(-900, 762, 3400, 140, '#2b4038') +
    far +
    P('M-900 822Q300 786 900 818T2500 806V1700H-900Z', '#182a26') +
    near +
    P('M-900 862Q500 834 1100 856T2500 848V2200H-900Z', '#0e1b19')
  const bark = Array.from({ length: 13 }, (_, i) => {
    const y = -20 + i * 76,
      x = 160 + rnd(78, 8)
    return P(
      `M${x} ${y}q${rnd(9, -9)} 30 ${rnd(5, -5)} ${rnd(74, 44)}l6 -2q3 -36 -2 -70Z`,
      '#1a0f16'
    )
  }).join('')
  const tree = `<g class="ps-tree">${
    P('M196 104Q420 70 650 -30L640 -52Q410 32 190 60Z', '#241520') +
    P(
      'M238 336Q520 300 760 170T1010 -60L988 -70Q900 60 740 146T230 292Z',
      '#241520'
    ) +
    P(
      'M250 296Q520 262 752 148T990 -64L996 -60Q900 66 746 160T248 312Z',
      '#8a4630'
    ) +
    P('M226 276Q500 190 850 -40L838 -52Q480 150 220 232Z', '#241520') +
    pad(560, 26, 120, '#1f4034', '#4f7d45') +
    pad(410, 70, 92, '#24493a', '#5a8a4a') +
    pad(690, 96, 118, '#1f4034', '#5a8a4a') +
    pad(880, 30, 128, '#1b382f', '#4f7d45') +
    pad(560, 214, 104, '#24493a', '#6a9a50') +
    pad(760, 176, 112, '#1f4034', '#5a8a4a') +
    pad(930, 98, 92, '#24493a', '#6a9a50') +
    pad(410, 284, 78, '#1f4034', '#5a8a4a') +
    P(
      'M116 2200L142 420Q150 200 140 -900H282Q276 180 290 380L318 900L340 2200Z',
      '#3a1f28'
    ) +
    P(
      'M232 2200L238 420Q226 200 232 -900H282Q276 180 290 380L318 900L340 2200Z',
      '#7a3b2c'
    ) +
    P(
      'M286 420Q276 200 276 -900H282Q276 180 290 380L318 900L340 2200H326L304 900Z',
      '#e08a4a'
    ) +
    bark
  }</g>`
  const flag =
    R(1322, 690, 40, 26, '#fff6e2') +
    R(1322, 690, 40, 7, '#c2352b') +
    R(1322, 709, 40, 7, '#c2352b') +
    P('M1342 698l7 9h-14Z', '#2f7a3f')
  const me = `<g class="ps-me"><g transform="translate(-52 0)">${
    P('M1290 852H1452L1476 2200H1262Z', '#b79d6c') +
    P('M1384 852H1452L1476 2200H1380Z', '#94794c') +
    P('M1374 985L1400 2200H1342Z', '#0e1b19') +
    P(
      'M1338 642Q1290 652 1262 702L1206 774Q1196 800 1226 804L1290 782L1294 874H1448L1452 784L1498 808Q1528 808 1518 778L1472 702Q1446 652 1396 642Z',
      '#1f2f2e'
    ) +
    P(
      'M1338 642Q1290 652 1262 702L1206 774Q1196 800 1226 804L1234 801Q1212 796 1222 776L1276 706Q1300 662 1344 648Z',
      '#e0a050'
    ) +
    P(
      'M1470 700L1518 778Q1528 808 1498 808L1486 802Q1508 800 1500 780L1456 716Z',
      '#14201f'
    ) +
    P('M1346 596H1390V652H1340Z', '#c98a5e') +
    P('M1336 626Q1368 640 1402 626L1408 656H1328Z', '#101a19') +
    `<ellipse cx="1369" cy="574" rx="37" ry="43" fill="#2a1a1a"/>` +
    P('M1334 578Q1330 612 1350 624Q1340 600 1344 580Z', '#c98a5e') +
    P('M1333 590Q1332 618 1352 628L1356 614Q1344 606 1343 588Z', '#2a1a1a') +
    P('M1346 574q-10 2 -8 14t10 10Z', '#dca074') +
    P('M1322 571l24 1v3l-19 -1 -1 13h-4Z', '#101a19') +
    P('M1332 566Q1338 532 1368 531Q1340 540 1338 572Z', '#e0a050') +
    P('M1352 640q18 -20 36 0l-6 6q-12 -12 -24 0Z', '#7d5a30') +
    R(1300, 640, 138, 226, '#b98f55', 'rx="24"') +
    P(
      'M1404 640H1414Q1438 640 1438 664V842Q1438 866 1414 866H1404Z',
      '#8a6538'
    ) +
    P(
      'M1324 640H1330Q1310 650 1310 670V840Q1310 860 1328 866H1324Q1300 866 1300 842V664Q1300 640 1324 640Z',
      '#f0c27c'
    ) +
    R(1314, 676, 110, 56, '#9c7743', 'rx="6"') +
    flag +
    R(1370, 688, 22, 14, '#2a1a1a') +
    R(1396, 690, 20, 20, '#5b6b45') +
    R(1370, 708, 22, 12, '#d6984a') +
    R(1316, 748, 106, 104, '#c79f62', 'rx="8"') +
    [768, 788, 808, 828].map((y) => R(1322, y, 94, 5, '#8a6538')).join('') +
    R(1364, 742, 9, 30, '#5a3f22') +
    P('M1300 800h-14l-6 60h12Z', '#8a6538') +
    P('M1438 800h14l8 60h-12Z', '#6f4f2a')
  }</g></g>`
  const sign = `<g class="ps-sign"><g transform="translate(346 268) scale(.236)" fill="#fff6dd">${strokes.map((d) => `<path d="${d}"/>`).join('')}</g></g>`
  return sky + sign + ground + tree + me
}
