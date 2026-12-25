/**
 * The two sentences with a picture behind each phrase (components/vneo/say.tsx):
 * what I build, on the home page, and who I am, on About. Each phrase leads to
 * what it names and has one picture that shows it: the work itself, a film
 * where moving says more, never my own face (Rami, 2026-12-22).
 */

import { VN, vneo } from './site'

export interface Seen {
  /** the still: what is there before a film starts, and all there is under reduced motion */
  still: string
  film?: string
  alt: string
}
export interface Phrase {
  id: string
  phrase: string
  joiner: string
  href: string
  seen: Seen
}
export interface Sentence {
  lead: string
  phrases: Phrase[]
}

const say = (name: string) => `/images/vneo/say/${name}`
const seen = {
  arm: {
    still: say('arm.webp'),
    film: say('arm.mp4'),
    alt: 'The landmine rover’s arm lifts a red stand-in target clear of the table and swings it round.',
  },
  road: {
    still: say('road.webp'),
    film: say('road.mp4'),
    alt: 'A motorway seen from a bridge, each car boxed with the speed measured from the footage.',
  },
  hands: {
    still: say('hands.webp'),
    alt: 'Twelve photographs of one hand, each making a letter of the Arabic alphabet in Lebanese Sign Language: the data OmniSign learned from.',
  },
  jet: {
    still: say('jet.webp'),
    alt: 'An airliner takes off behind an airport patrol truck carrying Oreyeon’s sensor unit on its roof.',
  },
  desk: {
    still: say('desk.webp'),
    film: say('desk.mp4'),
    alt: 'The Smart Interactive Desk rises on the lawn at Rafik Hariri University, the letters RHU in the hedge behind it.',
  },
  hall: {
    still: say('hall.webp'),
    alt: 'NASA Space Apps in Beirut: tables of teams at their laptops, and someone trying on an astronaut’s helmet.',
  },
} satisfies Record<string, Seen>

const build: Record<string, Seen> = {
  machines: seen.arm,
  vision: seen.road,
  people: seen.hands,
}
/** On the home page: what I build. */
export const whatIBuild: Sentence = {
  lead: vneo.build.lead,
  phrases: vneo.build.groups.map((g) => ({
    id: g.id,
    phrase: g.phrase,
    joiner: g.joiner,
    href: `${VN}/projects?field=${g.id}`,
    seen: build[g.id],
  })),
}

/** On About: who I am. */
export const whoIAm: Sentence = {
  lead: 'I’m an engineer in Beirut. I',
  phrases: [
    {
      id: 'work',
      phrase: 'work at Oreyeon, CNRS-L and Chronos',
      joiner: ',',
      href: '#about-work',
      seen: seen.jet,
    },
    {
      id: 'study',
      phrase: 'graduated valedictorian in mechatronics at RHU',
      joiner: ',',
      href: '#about-education',
      seen: seen.desk,
    },
    {
      id: 'community',
      phrase: 'organized NASA Space Apps Beirut for four years',
      joiner: ', and',
      href: '#about-community',
      seen: seen.hall,
    },
    {
      id: 'ventures',
      phrase: 'co\u2060-\u2060founded NASNA, OmniSign, Bsheel and Evoid',
      joiner: '.',
      href: '#about-community',
      seen: seen.hands,
    },
  ],
}
