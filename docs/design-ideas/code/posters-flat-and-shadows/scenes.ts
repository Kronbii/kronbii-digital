// @ts-nocheck -- a trial: typed and tidied once Rami has picked a way
/*
 * What stands between the sun and the wall, as flat shapes in red (sun.tsx reads
 * the red as "in the way"). A sheet is 1600 wide, 800 on a phone; heights are
 * thousandths of the panel's own height, so a scene fits any screen.
 */

const R = '#f00'
const up = (g, x, y, k, f, r = 0) => {
  g.save()
  g.translate(x, y)
  g.rotate(r)
  g.scale(k, -k)
  f((d) => g.fill(new Path2D(d), 'evenodd'))
  g.restore()
}
const PLANE =
  'M-330 0Q-300 -34 -200 -38H-52L-170 -132H-112L38 -38H210Q300 -34 344 0Q300 40 210 44H6L-52 110H-88L-50 44H-250L-336 128H-392L-320 6Z'
const TRUCK =
  'M-190 44H176V112H150L120 172H42V222H80V266H-2V222H30V172H10L-14 112H-190Z'
const SAT =
  'M-250 -34h170v72h-170ZM80 -34h170v72h-170ZM-84 -7H84V7H-84ZM-46 -56H46V56H-46ZM-34 -56H34L48 -92H-48Z'
const RING =
  'M-470 0a470 86 0 1 0 940 0a470 86 0 1 0 -940 0M-392 0a392 56 0 1 0 784 0a392 56 0 1 0 -784 0'
const disc = (x, r, y) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
const man = (g, x, y, k, arm = 0) =>
  up(g, x, y, k, (f) => {
    f('M-66 -900V84Q-64 138 -22 146H22Q64 138 66 84V-900Z')
    f('M-14 134h28v34h-28Z')
    f('M-39 196a39 47 0 1 0 78 0a39 47 0 1 0 -78 0')
    if (arm)
      f(
        `M${arm * 30} 126L${arm * 78} 300Q${arm * 86} 330 ${arm * 108} 322Q${arm * 122} 312 ${arm * 112} 286L${arm * 66} 70Z`
      )
  })
const CUP =
  'M-62 100H62Q62 86 60 74Q102 80 96 50Q86 24 46 34Q36 16 18 10V-22H40V-40H-40V-22H-18V10Q-36 16 -46 34Q-86 24 -96 50Q-102 80 -60 74Q-62 86 -62 100ZM62 62Q60 54 54 46Q78 38 82 56Q82 66 62 62ZM-62 62Q-60 54 -54 46Q-78 38 -82 56Q-82 66 -62 62Z'
const gear = (g, x, y, r, n, off = 0) => {
  g.beginPath()
  for (let q = 0; q < n; q++)
    for (const [d, w] of [
      [0, r],
      [0.25, r],
      [0.35, r * 1.2],
      [0.65, r * 1.2],
      [0.75, r],
    ]) {
      const t = off + ((q + d) / n) * 6.2832
      g.lineTo(x + Math.cos(t) * w, y + Math.sin(t) * w)
    }
  g.closePath()
  g.moveTo(x + r * 0.3, y)
  g.arc(x, y, r * 0.3, 0, 7)
  for (let q = 0; q < 5; q++) {
    const a = q * 1.2566 + off
    const X = x + Math.cos(a) * r * 0.62
    const Y = y + Math.sin(a) * r * 0.62
    g.moveTo(X + r * 0.16, Y)
    g.arc(X, Y, r * 0.16, 0, 7)
  }
  g.fill('evenodd')
}

export const SCENES = {
  runway(g, P, y) {
    up(g, P ? 410 : 1120, y(P ? 610 : 400), P ? 1 : 1.32, (f) => f(PLANE), -0.2)
    up(g, P ? 330 : 1240, y(P ? 940 : 900), P ? 1.3 : 1.2, (f) => {
      f(TRUCK)
      f(disc(-110, 40, 40))
      f(disc(106, 40, 40))
    })
  },
  satellite(g, P, y) {
    up(g, P ? 400 : 470, y(P ? 560 : 470), P ? 1.35 : 1.5, (f) => f(SAT), 0.42)
  },
  workshop(g, P, y) {
    up(g, P ? 420 : 1180, y(P ? 960 : 930), P ? 1.9 : 1.8, (f) => {
      f('M-150 60H150V104H96V138H10V104H-10V162H-120V104H-150Z')
      f('M104 104h12v142h38v50h-88v-50h38Z')
      for (const X of [-94, 94]) f(disc(X, 54, 44) + disc(X, 22, 44))
      f('M-90 162Q-70 210 -30 190T40 138')
    })
    gear(g, P ? 230 : 930, y(P ? 560 : 390), P ? 120 : 128, 14)
    gear(
      g,
      P ? 445 : 1166,
      y(P ? 560 : 390) - (P ? 85 : 97),
      P ? 86 : 92,
      10,
      0.12
    )
  },
  night(g, P, y) {
    const [x, h, k] = P ? [430, y(600), 0.62] : [1130, y(390), 0.72]
    g.beginPath()
    g.arc(x, h, 285 * k, 0, 7)
    g.fill()
    g.globalCompositeOperation = 'destination-out'
    up(
      g,
      x,
      h,
      k,
      (f) => f('M-500 0a500 110 0 1 0 1000 0a500 110 0 1 0 -1000 0'),
      -0.3
    )
    g.globalCompositeOperation = 'source-over'
    up(g, x, h, k, (f) => f(RING), -0.3)
    const n = P ? 6 : 7
    for (let i = 0; i < n; i++)
      man(
        g,
        (P ? 0 : 640) +
          ((i + 0.5) * (P ? 800 : 980)) / n +
          ((i * 37) % 40) -
          20,
        y(P ? 915 : 910) + ((i * 53) % 60),
        (P ? 0.92 : 1.05) * (1 + ((i * 29) % 20) / 160),
        [0, 1, 0, -1, 0, 0, 1][i % 7]
      )
  },
  medals(g, P, y) {
    const X = P ? [90, 235, 400, 560, 710] : [760, 905, 1060, 1220, 1375, 1520]
    X.forEach((x, i) =>
      man(
        g,
        x,
        y(P ? 900 : 950) + (i % 2) * 34,
        P ? 1.05 : 1.12,
        [0, 1, 0, 0, -1, 0][i]
      )
    )
    for (const [x, h] of P
      ? [
          [345, 620],
          [598, 640],
        ]
      : [
          [1030, 480],
          [1255, 510],
        ])
      up(g, x, y(h), P ? 1.3 : 1.4, (f) => f(CUP))
  },
  maze(g, P, y) {
    let sd = 40
    const rnd = (n) => (sd = (sd * 16807) % 2147483647) % n
    const N = P ? 7 : 11
    const M = 8
    const open = new Set()
    const key = (...a) => a.join()
    const seen = new Set(['0,0'])
    const st = [[0, 0]]
    while (st.length) {
      const [x, z] = st.at(-1)
      const n = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]
        .map(([a, b]) => [x + a, z + b])
        .filter(
          ([a, b]) => a >= 0 && b >= 0 && a < N && b < M && !seen.has(key(a, b))
        )
      if (!n.length) {
        st.pop()
        continue
      }
      const q = n[rnd(n.length)]
      seen.add(key(...q))
      open.add(key(x, z, ...q)).add(key(...q, x, z))
      st.push(q)
    }
    const u = P ? 90 : 78
    g.save()
    g.translate(P ? 90 : 690, y(P ? 500 : 230))
    g.transform(1, 0.06, -0.12, 1, 60, 0)
    g.strokeStyle = R
    g.lineWidth = 16
    g.lineCap = 'square'
    g.strokeRect(0, 0, N * u, M * u)
    g.beginPath()
    for (let x = 0; x < N; x++)
      for (let z = 0; z < M; z++) {
        if (x < N - 1 && !open.has(key(x, z, x + 1, z))) {
          g.moveTo((x + 1) * u, z * u)
          g.lineTo((x + 1) * u, (z + 1) * u)
        }
        if (z < M - 1 && !open.has(key(x, z, x, z + 1))) {
          g.moveTo(x * u, (z + 1) * u)
          g.lineTo((x + 1) * u, (z + 1) * u)
        }
      }
    g.stroke()
    g.restore()
  },
  /** hello, hanging from two threads */
  ahla(g, P, y, img) {
    const w = P ? 740 : 1360
    const x = P ? 30 : 120
    const top = y(P ? 420 : 300)
    g.drawImage(img, x, top, w, (w * img.height) / img.width)
    g.fillRect(x + w * 0.1345, 0, P ? 3 : 4, top + 40)
    g.fillRect(x + w * 0.966, 0, P ? 3 : 4, top + 30)
  },
}
