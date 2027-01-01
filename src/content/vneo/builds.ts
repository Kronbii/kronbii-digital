/**
 * Every project as a card: its cover, and one line short enough to be read
 * whole at any size (the longer line, in v3/work.ts, stays for the project's
 * own page and for search). In the order they are shown: the first six are the
 * home page's, the first of them set large.
 */

import { works } from '@/content/v3/work'

import cardPictures from './card-pictures.json'
import projectPosters from './project-posters.json'

import { VN, workHref } from './site'

/** The groups people filter by; a project can stand in more than one. */
export type Group = 'machines' | 'vision' | 'people' | 'open'

export const groups: { id: Group; label: string }[] = [
  { id: 'machines', label: 'Robots & drones' },
  { id: 'vision', label: 'Vision & AI' },
  { id: 'people', label: 'For people' },
  { id: 'open', label: 'Open source' },
]

/** Its picture is listed under its slug in card-pictures.json, and made by scripts/card-pictures.mjs. */
export interface Cover {
  /** footage (.mp4) that plays over the picture */
  clip?: string
  position?: string
}

interface Entry {
  slug: string
  /** its poster (project-posters.json; drawn by docs/design-ideas/code/posters), and the part of it to keep where the card is narrow */
  poster?: keyof typeof projectPosters
  at?: string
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
    poster: 'field',
    at: '38% 50%',
    line: 'A rover that finds landmines and clears its own path, for a Lebanese Army initiative. I led all its software.',
    groups: ['machines'],
    cover: { clip: `${m}/landmine/rover-tile.mp4`, position: '50% 70%' },
  },
  {
    slug: 'see-people-through-a-wall',
    poster: 'wall',
    at: '46% 50%',
    line: 'Radar made from four Wi-Fi boards: it finds a person behind a wall. A simulation, worked out wave by wave.',
    groups: ['machines'],
    cover: {
      clip: `${m}/see-people-through-a-wall/wall-tile.mp4`,
      position: '64% 60%',
    },
  },
  {
    slug: 'quadrotor-rotor-fault-recovery',
    poster: 'quad',
    at: '58% 50%',
    line: 'Notices a damaged or lost rotor in a fraction of a second, and keeps flying. In simulation.',
    groups: ['machines'],
    cover: {
      clip: `${m}/quadrotor-rotor-fault-recovery/recovery-tile.mp4`,
      position: '45% 50%',
    },
  },
  {
    slug: 'posture-aware-classroom-desk',
    poster: 'desk',
    at: '54% 50%',
    line: 'Sees how you sit, and adjusts its own height and tilt.',
    groups: ['machines', 'people'],
    cover: { clip: `${m}/smart-desk/demo-tile.mp4` },
  },
  {
    slug: 'brainiacs-autonomous-race-car',
    poster: 'car',
    line: 'Reads the course’s traffic signs and steers itself. Built from scratch in 20 days.',
    groups: ['machines', 'vision'],
    cover: { position: '50% 58%' },
  },
  {
    slug: 'thermal-super-resolution',
    poster: 'thermal',
    at: '40% 50%',
    line: 'Makes low-resolution thermal images sharper, fast enough to run beside the sensor.',
    groups: ['vision'],
    cover: { clip: `${m}/thermal-super-resolution/night-drive-tile.mp4` },
  },
  {
    slug: 'five-inch-carbon-fiber-fpv-drone',
    poster: 'home',
    at: '46% 50%',
    line: 'Designed and built from thrust, weight and current calculations, down to GPS return-to-home.',
    groups: ['machines'],
    cover: { position: '50% 42%' },
  },
  {
    slug: 'omnisign-lebanese-sign-language',
    poster: 'hand',
    at: '56% 50%',
    line: 'Turns Lebanese Sign Language into text from a camera, in real time. I co\u2060-\u2060founded it.',
    groups: ['vision', 'people'],
    cover: {},
  },
  {
    slug: 'aerial-super-resolution',
    poster: 'aerial',
    at: '51% 50%',
    line: 'Sharpens drone and satellite imagery, live on video or across a whole map.',
    groups: ['vision'],
    cover: {},
  },
  {
    slug: '360-spherical-panorama-stitching',
    poster: 'pano',
    line: 'Turns one phone sweep into a 360° panorama you can walk around in a browser.',
    groups: ['vision'],
    cover: { clip: `${m}/spherical-panorama/goat-card.mp4` },
  },
  {
    slug: 'imu-bench',
    poster: 'imu',
    title: 'IMU test bench',
    line: 'See any motion sensor live in 3D, then measure its vibration, noise and alignment.',
    groups: ['open', 'machines'],
    cover: { clip: `${m}/imu-bench/tile-card.mp4`, position: '50% 40%' },
  },
  {
    slug: 'bsheel-quest-app',
    poster: 'quest',
    at: '48% 50%',
    line: 'Pick a quest in the real world, do it, prove it with a photo, earn XP.',
    groups: ['people'],
    cover: { position: '50% 62%' },
  },
  {
    slug: 'emotion-recognition-autism-support',
    poster: 'blocks',
    at: '62% 50%',
    title: 'Emotion recognition for autism support',
    line: 'Reads facial expressions in real time, as a support tool for children with autism.',
    groups: ['vision', 'people'],
    figure: { big: 'Acquired', small: 'the prototype, later on' },
  },
  {
    slug: 'road-speed-audit',
    poster: 'road',
    at: '40% 50%',
    line: 'Measures how fast cars drive from one camera, and how far to trust each number.',
    groups: ['vision'],
    cover: { clip: `${m}/road-speed-audit/a40-card.mp4`, position: '40% 100%' },
  },
  {
    slug: 'fine-crack-tracing-toolkit',
    poster: 'crack',
    at: '55% 50%',
    line: 'Turns a crack mask into measured lines: length, width and branches.',
    groups: ['vision', 'open'],
    cover: {},
  },
  {
    slug: 'upstream-open-source-contributions',
    poster: 'river',
    at: '66% 50%',
    line: 'Bug fixes merged into Betaflight, the firmware that flies FPV drones, and OpenFront.',
    groups: ['open'],
    figure: { big: '3 fixes', small: 'merged by the maintainers' },
  },
  {
    slug: 'easypid-arduino-library',
    poster: 'gauge',
    at: '48% 50%',
    line: 'An Arduino library that keeps a motor, an arm or a reading on target.',
    groups: ['open'],
    figure: { big: '2 releases', small: 'on the Arduino Library Manager' },
  },
  {
    slug: 'pid-light-tracking-robot',
    poster: 'tracker',
    at: '62% 50%',
    line: 'A two-axis robot that turns to follow a light.',
    groups: ['machines'],
    cover: { position: '50% 72%' },
  },
  {
    slug: 'drone-control-bootcamp',
    poster: 'rig',
    at: '46% 50%',
    line: 'Seven evenings, from a simple circuit to a drone that survives losing a propeller. Not yet taught.',
    groups: ['people', 'machines'],
    cover: {
      clip: `${m}/drone-control-bootcamp/rig-tile.mp4`,
      position: '50% 40%',
    },
  },
  {
    slug: 'esp32-barn-door-star-tracker',
    poster: 'star',
    at: '48% 50%',
    line: 'A camera mount that turns with the sky for sharp night photos. Designed, not yet built.',
    groups: ['machines'],
    cover: {
      clip: `${m}/esp32-barn-door-star-tracker/tracker-tile.mp4`,
      position: '46% 40%',
    },
  },
  {
    slug: 'ice-engine-simulator',
    poster: 'engine',
    at: '44% 50%',
    line: 'A MATLAB model of a four-cylinder engine, from its pistons to the car’s gears.',
    groups: ['machines'],
    cover: {
      clip: `${m}/ice-engine/engine-cut-tile.mp4`,
      position: '50% 40%',
    },
  },
]

/** A card's picture: its small copies, and the preview that stands in for it until one arrives. */
export interface CardPicture {
  name: string
  widths: number[]
  size: number[]
  preview: string
}

export interface BuildCard extends Entry {
  title: string
  href: string
  picture?: CardPicture
}

const pictures = cardPictures as Record<
  string,
  Omit<CardPicture, 'name'> & { name?: string }
>
function pictureOf(slug: string): CardPicture | undefined {
  const c = pictures[slug]
  if (!c) return undefined
  const { name = slug, widths, size, preview } = c
  return { name, widths, size, preview }
}

/** Only what is published, in this file's order; one published but not listed here still shows, last, with its longer line. */
const listed = entries.flatMap((e): BuildCard[] => {
  const w = works.find((x) => x.project.slug === e.slug)
  return w
    ? [
        {
          ...e,
          title: e.title ?? w.project.title.split(' — ')[0],
          picture: e.cover && pictureOf(e.slug),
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
  home: allBuilds.slice(0, 6),
  total: allBuilds.length,
  viewAll: 'View all projects',
  all: 'All',
}
