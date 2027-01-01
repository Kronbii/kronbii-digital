/**
 * The awards on the home page: the ones About lists (about.ts), each led by
 * its place. Nothing here is new; the words are About's and the projects' own.
 */

import { VN, workHref } from './site'

export interface Award {
  /** the place, set large */
  place: string
  what: string
  /** for which work, or with whom */
  forWhat: string
  year: string
  href?: string
}

export const awards = {
  no: 5,
  label: 'Awards',
  title: 'Won along the way.',
  hot: 'way',
  photo: {
    src: '/images/authority/awards/with-trophy.jpg',
    alt: 'Rami Kronbi holding a large trophy in the RHU mechanical engineering lab, in front of a table of competition robots.',
    caption:
      'With one of our competition trophies, in front of the robots that won them.',
  },
  list: [
    {
      place: '4.0',
      what: 'Valedictorian, Rafik Hariri University',
      forWhat: 'With a full master’s scholarship',
      year: '2025',
      href: 'https://www.rhu.edu.lb/media-room/news/rhu-commencement-2025-a-tribute-to-legacy-learning-and-new-beginnings',
    },
    {
      place: '1st',
      what: 'Public Choice, National FYP Demo Day',
      forWhat: 'OmniSign, which I co\u2060-\u2060founded',
      year: '2025',
      href: workHref('omnisign-lebanese-sign-language', VN),
    },
    {
      place: 'Best',
      what: 'Graduating project, RHU engineering jury',
      forWhat: 'Smart Interactive Desk',
      year: '2025',
      href: workHref('posture-aware-classroom-desk', VN),
    },
    {
      place: '3rd',
      what: 'Disaster response engineering, DARE at LAU',
      forWhat: 'Landmine robot',
      year: '2024',
      href: workHref('landmine-detection-extraction-robot', VN),
    },
    {
      place: '2nd',
      what: 'World Robot Olympiad, Future Engineers',
      forWhat: 'Autonomous race car',
      year: '2023',
      href: workHref('brainiacs-autonomous-race-car', VN),
    },
    {
      place: '2nd',
      what: 'ASME EFx, in Lebanon',
      forWhat: 'With Ibrahim and Wassim Ghaddar',
      year: '2023',
      href: 'https://rhu.edu.lb/media-room/news/rhu-achieves-a-glorious-win-in-the-2023-asme-efx-competition',
    },
  ] satisfies Award[] as Award[],
  /** the shelf under them */
  shelf: {
    src: '/images/authority/awards/trophies-shelf.jpg',
    alt: 'A shelf of six trophies in the university’s robotics lab.',
    width: 1396,
    height: 1047,
    caption: 'From the competitions I won at university.',
  },
  all: {
    label: 'Everything on the About page',
    href: `${VN}/about#about-awards`,
  },
}
