/**
 * Every project as a card: its cover, and one line short enough to be read
 * whole at any size (the longer line, in v3/work.ts, stays for the project's
 * own page and for search). In the order they are shown: the first six are the
 * home page's, the first of them set large.
 */

import { works } from '@/content/v3/work'

import { VN, workHref } from './site'

/** The groups people filter by; a project can stand in more than one. */
export type Group = 'machines' | 'vision' | 'people' | 'open'

export const groups: { id: Group; label: string }[] = [
  { id: 'machines', label: 'Robots & drones' },
  { id: 'vision', label: 'Vision & AI' },
  { id: 'people', label: 'For people' },
  { id: 'open', label: 'Open source' },
]

export interface Cover {
  /** a picture, or footage (.mp4) with its poster */
  src: string
  poster?: string
  position?: string
}

interface Entry {
  slug: string
  /** the name on the card, where the record's own is too long for one */
  title?: string
  line: string
  groups: Group[]
  cover?: Cover
  /** where no picture tells it: the fact itself, set large */
  figure?: { big: string; small: string }
}

const m = '/images/authority'

const entries: Entry[] = [
  {
    slug: 'landmine-detection-extraction-robot',
    line: 'A rover that finds landmines and clears its own path, for a Lebanese Army initiative. I led all its software.',
    groups: ['machines'],
    cover: {
      src: `${m}/landmine/rover-tile.mp4`,
      poster: `${m}/landmine/rover-tile-poster.webp`,
      position: '50% 70%',
    },
  },
  {
    slug: 'quadrotor-rotor-fault-recovery',
    line: 'Notices a damaged or lost rotor in a fraction of a second, and keeps flying. In simulation.',
    groups: ['machines'],
    cover: {
      src: `${m}/quadrotor-rotor-fault-recovery/rotor-tile.mp4`,
      poster: `${m}/quadrotor-rotor-fault-recovery/rotor-tile-poster.webp`,
      position: '45% 50%',
    },
  },
  {
    slug: 'posture-aware-classroom-desk',
    line: 'Sees how you sit, and adjusts its own height and tilt.',
    groups: ['machines', 'people'],
    cover: {
      src: `${m}/smart-desk/demo-tile.mp4`,
      poster: `${m}/smart-desk/demo-tile-poster.jpg`,
    },
  },
  {
    slug: 'brainiacs-autonomous-race-car',
    line: 'Reads the course’s traffic signs and steers itself. Built from scratch in 20 days.',
    groups: ['machines', 'vision'],
    cover: { src: '/images/vneo/race-refined-crop.jpg', position: '50% 58%' },
  },
  {
    slug: 'thermal-super-resolution',
    line: 'Makes low-resolution thermal images sharper, fast enough to run beside the sensor.',
    groups: ['vision'],
    cover: { src: `${m}/thermal-super-resolution/split-card.webp` },
  },
  {
    slug: 'five-inch-carbon-fiber-fpv-drone',
    line: 'Designed and built from thrust, weight and current calculations, down to GPS return-to-home.',
    groups: ['machines'],
    cover: { src: `${m}/fpv-drone/build.jpg`, position: '50% 52%' },
  },
  {
    slug: 'omnisign-lebanese-sign-language',
    line: 'Turns Lebanese Sign Language into text from a camera, in real time.',
    groups: ['vision', 'people'],
    cover: { src: `${m}/omnisign/omnisign-demo-poster.jpg` },
  },
  {
    slug: 'aerial-super-resolution',
    line: 'Sharpens drone and satellite imagery, live on video or across a whole map.',
    groups: ['vision'],
    cover: { src: `${m}/aerial-super-resolution/card.webp` },
  },
  {
    slug: '360-spherical-panorama-stitching',
    line: 'Turns one phone sweep into a 360° panorama you can walk around in a browser.',
    groups: ['vision'],
    cover: {
      src: `${m}/spherical-panorama/goat.mp4`,
      poster: `${m}/spherical-panorama/goat-poster.jpg`,
    },
  },
  {
    slug: 'imu-bench',
    title: 'IMU test bench',
    line: 'See any motion sensor live in 3D, then measure its vibration, noise and alignment.',
    groups: ['open', 'machines'],
    cover: {
      src: `${m}/imu-bench/tile.mp4`,
      poster: `${m}/imu-bench/tile-poster.jpg`,
      position: '50% 40%',
    },
  },
  {
    slug: 'bsheel-quest-app',
    line: 'Pick a quest in the real world, do it, prove it with a photo, earn XP.',
    groups: ['people'],
    cover: { src: `${m}/bsheel/bsheel-quest-picker.jpg`, position: '50% 62%' },
  },
  {
    slug: 'emotion-recognition-autism-support',
    title: 'Emotion recognition for autism support',
    line: 'Reads facial expressions in real time, as a support tool for children with autism.',
    groups: ['vision', 'people'],
    figure: { big: 'Acquired', small: 'the prototype, later on' },
  },
  {
    slug: 'road-speed-audit',
    line: 'Measures how fast cars drive from one camera, and how far to trust each number.',
    groups: ['vision'],
    cover: {
      src: `${m}/road-speed-audit/a40-tile.mp4`,
      poster: `${m}/road-speed-audit/a40-tile-poster.jpg`,
      position: '40% 100%',
    },
  },
  {
    slug: 'fine-crack-tracing-toolkit',
    line: 'Turns a crack mask into measured lines: length, width and branches.',
    groups: ['vision', 'open'],
    cover: { src: `${m}/fine-crack/hero.jpg` },
  },
  {
    slug: 'upstream-open-source-contributions',
    line: 'Bug fixes merged into Betaflight, the firmware that flies FPV drones, and OpenFront.',
    groups: ['open'],
    figure: { big: '3 fixes', small: 'merged by the maintainers' },
  },
  {
    slug: 'easypid-arduino-library',
    line: 'An Arduino library that keeps a motor, an arm or a reading on target.',
    groups: ['open'],
    figure: { big: '2 releases', small: 'on the Arduino Library Manager' },
  },
  {
    slug: 'pid-light-tracking-robot',
    line: 'A two-axis robot that turns to follow a light.',
    groups: ['machines'],
    cover: {
      src: `${m}/pid-light-tracker/video-two-axis-final-poster.jpg`,
      position: '50% 72%',
    },
  },
  {
    slug: 'drone-control-bootcamp',
    line: 'Seven evenings, from a simple circuit to a drone that survives losing a propeller. Not yet taught.',
    groups: ['people', 'machines'],
    figure: { big: '7 evenings', small: 'ready to teach' },
  },
  {
    slug: 'esp32-barn-door-star-tracker',
    line: 'A camera mount that turns with the sky for sharp night photos. Designed, not yet built.',
    groups: ['machines'],
    cover: { src: `${m}/esp32-barn-door-star-tracker/cad-card.webp` },
  },
  {
    slug: 'ice-engine-simulator',
    line: 'A MATLAB model of a four-cylinder engine, from its pistons to the car’s gears.',
    groups: ['machines'],
    cover: {
      src: `${m}/ice-engine/engine-simulation-poster.jpg`,
      position: '0% 30%',
    },
  },
]

export interface BuildCard extends Entry {
  title: string
  href: string
}

/** Only what is published, in this file's order; one published but not listed here still shows, last, with its longer line. */
const listed = entries.flatMap((e): BuildCard[] => {
  const w = works.find((x) => x.project.slug === e.slug)
  return w
    ? [
        {
          ...e,
          title: e.title ?? w.project.title.split(' — ')[0],
          href: workHref(e.slug, VN),
        },
      ]
    : []
})
const unlisted: BuildCard[] = works
  .filter((w) => !entries.some((e) => e.slug === w.project.slug))
  .map(({ project: p, plain }) => ({
    slug: p.slug,
    title: p.title.split(' — ')[0],
    line: plain.line,
    groups: [],
    href: workHref(p.slug, VN),
  }))

export const allBuilds = [...listed, ...unlisted]

export const builds = {
  no: 6,
  label: 'Projects',
  title: 'Things I build.',
  hot: 'build',
  lede: 'At university, and on my own time.',
  home: allBuilds.slice(0, 6),
  total: allBuilds.length,
  viewAll: 'View all projects',
  all: 'All',
}
