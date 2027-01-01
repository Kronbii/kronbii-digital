/**
 * My experience as a flight-strip board: every role I have held, from the
 * jobs and research to the ventures, teaching and community work. The words
 * come from my CV, as the About page already says them.
 *
 * Each role is a strip. `lead` roles are where I work now and get the big
 * strips; the rest are logged under them. Community work (`side`) is only
 * mentioned here, in one line under the board: its home is the Community
 * section. A `review` role renders only in
 * development (or a preview built with AUTHORITY_INCLUDE_REVIEW=1) until its
 * details are settled; `keep: false` takes a role off the board without
 * losing its record.
 */

import type { PublicationState } from '@/content/authority/types'

export type RoleKind =
  | 'work'
  | 'research'
  | 'venture'
  | 'teaching'
  | 'community'
  | 'study'

export const kindLabel: Record<RoleKind, string> = {
  work: 'Work',
  research: 'Research',
  venture: 'Venture',
  teaching: 'Teaching',
  community: 'Community',
  study: 'Study',
}

/**
 * A real picture of the work in a chapter's gallery (experience-work.tsx): a
 * photograph, footage, or the CNRS-L lens over real satellite pictures. New
 * pictures go in as `review` until they are confirmed for the public site.
 */
export interface Media {
  kind: 'photo' | 'video' | 'lens' | 'turntable' | 'stand'
  src?: string
  poster?: string
  /** a still for the filmstrip */
  thumb?: string
  alt: string
  /** what it shows, in a line */
  caption: string
  /** whose picture, or whose imagery */
  credit?: string
  position?: string
  fit?: 'cover' | 'contain'
  /** shown in the statement's picture (several heroes take turns); without any, the first picture is */
  hero?: boolean
  /** a 3D render that tilts with the pointer */
  tilt?: boolean
  /** a lens frame's picture pair and labels (the default is the Hurricane Helene pair) */
  lens?: { input: string; output: string; inLabel: string; outLabel: string }
  /** a turntable's frames: `${base}${000…count-1}${ext}`, and where the same ones are kept small for a phone */
  frames?: { base: string; small?: string; count: number; ext: string }
  state: PublicationState
}

/**
 * One piece of work done in a role: a project page here, an outside page, or
 * just its line. New threads go in as `review` until they are confirmed.
 */
export interface Thread {
  title: string
  line: string
  /** a project on this site: its picture and link come from its record */
  project?: string
  href?: string
  image?: { src: string; alt: string; position?: string }
  state: PublicationState
}

export interface Role {
  /** stable key, for the picker */
  id: string
  /** three letters, the strip's callsign */
  call: string
  org: string
  /** the organization's full name, when the short one needs it */
  orgLong?: string
  role: string
  /** other titles for the same role, to choose between (the picker offers them) */
  roles?: string[]
  kind: RoleKind
  /** in decimal years; unset while the start is not settled */
  from?: number
  /** a decimal year, or still going */
  to: number | 'now'
  /** the dates as printed */
  when: string
  where?: string
  /** one line, the strip's pencil note */
  note: string
  /** more, for the open strip */
  more?: string
  /** people and organizations it was done with */
  with?: string[]
  /** project slugs (only ready ones are shown) */
  projects?: string[]
  /** article slugs (only ready ones are shown) */
  writing?: string[]
  href?: string
  /** where I work now: a chapter of its own */
  lead?: boolean
  /** how its scene is set (places.tsx): a photograph fading into the page, an object standing on it, or three pictures side by side */
  look?: 'photo' | 'object' | 'trio'
  /** the side the picture takes on a wide screen (right unless set) */
  pictureSide?: 'left'
  /** the organization's wordmark, drawn in one colour (a mask): its file, width over height, and a size factor to balance it beside the others */
  logo?: { src: string; ratio: number; size: number }
  /** the impact, as one bold statement (its human word in the accent): the statements take */
  statement?: { text: string; hot: string }
  /** one short line under the statement */
  support?: string
  /** what I do there, in one line: all a visitor has to read */
  line?: string
  /** a better line, not yet confirmed: development and review previews only */
  lineDraft?: string
  /** a chapter's "what I do here", one paragraph each, in my words */
  story?: string[]
  /** more paragraphs, drawn from public sources but not yet confirmed: development and review previews only */
  draft?: string[]
  /** what the work is made of, as short tags */
  areas?: string[]
  /** real pictures of the work, for the chapter's gallery */
  media?: Media[]
  /** the work done here */
  threads?: Thread[]
  /** community work: one small mention under the board, not a strip; the Community section tells it */
  side?: boolean
  state: PublicationState
  /** on the board; false keeps the record but takes it off */
  keep?: boolean
  /** what still has to be settled before it goes public (development only) */
  open?: string
}

export const experience = {
  no: 3,
  label: 'Experience',
  title: 'Where I work.',
  hot: 'work',
  lede: 'The three places I work now, and what I do at each.',
  now: 'Now',
  bays: {
    lead: 'Where I work now',
    rest: 'Before, and alongside',
  },
  /** the index under the chapters, by kind */
  groups: {
    venture: 'Co-founded',
    rest: 'Before',
  },
  chapter: {
    areas: 'What the work is',
    threads: 'Work from here',
    gallery: 'Pictures of the work at',
  },
  /** the statements take (experience-statements.tsx) */
  statements: { about: 'Everything on the About page' },
  /** the switcher take (experience-tabs.tsx) */
  tabs: { next: 'Next:', more: 'More about my work here' },
  /** the reel take (experience-reel.tsx) */
  reel: {
    open: 'See the work',
    pictures: 'pictures',
    prev: 'Previous job',
    next: 'Next job',
    close: 'Close',
    go: 'Show',
  },
  gallery: {
    prev: 'Previous picture',
    next: 'Next picture',
    show: 'Show',
    of: 'of',
  },
  /** what each chapter's scene shows, for screen readers and under it */
  scenes: {
    turn: 'Turn it',
    lens: {
      in: 'Satellite · 50 cm',
      out: 'My model · 20 cm',
      hint: {
        mouse: 'Move the lens anywhere',
        touch: 'Tap anywhere to move the lens',
      },
      caption:
        'Real satellite pictures the model never saw. Imagery: Maxar Open Data Program, CC BY-NC 4.0.',
    },
  },
  chart: {
    label:
      'Every role on a timeline, from the year it started to the year it ended',
    now: 'Now',
  },
  also: {
    label: 'Also, in the community',
    to: 'See the Community section',
  },
  strip: {
    open: 'More',
    close: 'Less',
    with: 'With',
    projects: 'From this role',
    writing: 'Written about it',
    /** the link under a job that has an article */
    how: 'How I ran it',
    site: 'Visit',
    since: 'Since',
  },
}

export const roles: Role[] = [
  {
    id: 'oreyeon',
    call: 'ORY',
    org: 'Oreyeon',
    role: 'Embedded Systems & Vision Engineer',
    kind: 'work',
    from: 2024.6,
    to: 'now',
    when: '2024 – now',
    where: 'Coimbra, Portugal (hybrid)',
    note: 'Real-time vision for airport runway safety.',
    href: 'https://www.oreyeon.com/',
    logo: {
      src: '/images/vneo/logos/oreyeon-eye.svg',
      ratio: 2.181,
      size: 1.3,
    },
    lead: true,
    look: 'photo',
    // only what Oreyeon itself publishes, and never the tools or hardware it uses (Rami, 2026-12-19)
    statement: { text: 'Keeping airport runways safe.', hot: 'runways' },
    support:
      'Real-time vision that finds debris and damage on runways, at airports in Europe and the United States.',
    line: 'I build real-time vision for airport runway safety.',
    story: ['I build real-time vision for airport runway safety.'],
    // Oreyeon's own public description of its system (oreyeon.com), no tools or hardware: 2026-12-19
    draft: [
      'Oreyeon’s Runway Surface Monitoring System finds debris and pavement damage on runways in real time, from the patrol vehicles an airport already has, and turns each find into a located report.',
    ],
    areas: ['Real-time vision', 'Embedded systems', 'Runway safety'],
    media: [
      {
        kind: 'photo',
        src: '/images/authority/oreyeon/patrol-takeoff.webp',
        alt: 'An airport patrol truck carrying Oreyeon’s white sensor unit on its roof, an airliner taking off behind it.',
        caption:
          'Oreyeon’s unit on an airport patrol truck, at work while an airliner takes off behind it.',
        credit: 'Photo: Oreyeon',
        position: '50% 62%',
        state: 'ready',
      },
      {
        kind: 'photo',
        src: '/images/authority/oreyeon/debris-pickup.webp',
        alt: 'A crew member in high-visibility clothing picks up debris from the runway beside a yellow patrol truck with the sensor unit.',
        caption:
          'Found, then picked up: a crew member collects debris beside the patrol truck.',
        credit: 'Photo: Oreyeon',
        state: 'review',
      },
      {
        kind: 'photo',
        src: '/images/authority/oreyeon/unit-runway-view.webp',
        alt: 'Close up, the sensor unit on a vehicle roof, the runway stretching away in front of it.',
        caption:
          'The unit’s view: the runway ahead, scanned as the vehicle drives.',
        credit: 'Photo: Oreyeon',
        position: '60% 50%',
        state: 'review',
      },
      {
        kind: 'photo',
        src: '/images/authority/oreyeon/debris-closeup.webp',
        alt: 'A small metal fragment lying on taxiway pavement, a yellow line curving behind it.',
        caption:
          'What it looks for: a small metal fragment, lying on a taxiway.',
        credit: 'Photo: Oreyeon',
        state: 'review',
      },
      {
        kind: 'photo',
        src: '/images/authority/oreyeon/unit-centreline.webp',
        alt: 'A white patrol truck head-on on the runway centreline, the sensor unit above its cab, a crew member in high-visibility clothing beside it.',
        caption: 'On the runway centreline, before an inspection pass.',
        credit: 'Photo: Oreyeon',
        position: '50% 40%',
        state: 'review',
      },
    ],
    state: 'ready',
  },
  {
    id: 'cnrs-l',
    call: 'CNR',
    org: 'CNRS-L',
    orgLong: 'National Council for Scientific Research, Lebanon',
    role: 'Research and development engineer',
    kind: 'research',
    to: 'now',
    when: 'Now',
    where: 'Lebanon',
    note: 'I build projects for the Lebanese government, for the country’s infrastructure.',
    more: 'CNRS-L is Lebanon’s national council for scientific research, the public body behind the country’s national research centers.',
    href: 'https://www.cnrs.edu.lb/',
    logo: { src: '/images/vneo/logos/cnrs-l.svg', ratio: 1.916, size: 1.55 },
    lead: true,
    look: 'object',
    statement: {
      text: 'Building for the Lebanese government.',
      hot: 'government',
    },
    support:
      'Solutions for Lebanon’s infrastructure, used by the government and across the Arab region.',
    line: 'I build projects for the Lebanese government, used across Lebanon and the Arab region.',
    story: [
      'I build projects for the Lebanese government: solutions for the country’s infrastructure, used by the government and across the Arab region.',
      'My aerial super-resolution work began here, on satellite imagery, and grew into an open tool that sharpens drone and satellite pictures without losing their place on the map.',
    ],
    areas: ['Data analysis', 'Embedded', 'Vision', 'Surveying'],
    media: [
      {
        kind: 'stand',
        hero: true,
        src: '/images/authority/cnrs-l/sprig/sprig.webp',
        thumb: '/images/authority/cnrs-l/sprig/sprig-900.webp',
        alt: 'Field equipment laid out in 3D: a quadcopter, a dish, a camera, a weather station, a small rugged computer, three probes, an antenna, a circuit board and a patch of the Lebanese flag, beside a branch of cedar and its cone.',
        caption: 'Drones, stations, sensors and a branch of cedar',
        state: 'ready',
      },
      {
        hero: true,
        kind: 'lens',
        lens: {
          input: '/images/authority/cnrs-l/beirut-lens-in.webp',
          output: '/images/authority/cnrs-l/beirut-lens-out.webp',
          inLabel: 'Satellite · 50 cm',
          outLabel: 'My model · 10 cm',
        },
        thumb: '/images/authority/cnrs-l/beirut-lens-out.webp',
        alt: 'City blocks in Beirut from a real 50 cm satellite picture; inside the lens, the same ground at 10 cm through my super-resolution model.',
        caption: 'Beirut, sharpened from a real satellite picture',
        credit: 'Imagery: Maxar via OpenAerialMap, CC BY-NC 4.0',
        state: 'review',
      },
      {
        hero: true,
        kind: 'lens',
        thumb: '/images/authority/aerial-super-resolution/lens-helene-out.webp',
        alt: 'A real 50 cm satellite picture, with a lens showing the same ground through my super-resolution model.',
        caption:
          'Real satellite pictures the model never saw, seen through it.',
        credit: 'Imagery: Maxar Open Data Program, CC BY-NC 4.0',
        state: 'ready',
      },
      {
        kind: 'photo',
        src: '/images/authority/aerial-super-resolution/real-compare.webp',
        alt: 'Two real test scenes in five panels each: the 50 cm satellite input, bicubic, pretrained HAT, my model, and the aircraft photo of the same ground.',
        caption:
          'Two real scenes, five ways: the satellite input, two baselines, my model, and an aircraft photo of the same ground.',
        credit: 'Imagery: Maxar Open Data Program, CC BY-NC 4.0, and NOAA',
        fit: 'contain',
        state: 'ready',
      },
      {
        kind: 'photo',
        src: '/images/authority/cnrs-l/beirut-sr.webp',
        alt: 'Dense city blocks in Beirut in three panels: the real 50 cm satellite picture, my trained model at 10 cm, and Real-ESRGAN.',
        caption:
          'Beirut, from a real 50 cm satellite picture: my model beside Real-ESRGAN.',
        credit: 'Imagery: Maxar via OpenAerialMap, CC BY-NC 4.0',
        fit: 'contain',
        state: 'review',
      },
      {
        kind: 'photo',
        src: '/images/authority/cnrs-l/fire-forecast.webp',
        alt: 'A forecast dashboard: Lebanon on a satellite map, coloured from green to purple, with the day’s figures beside it.',
        caption:
          'A daily forecast for the whole country, in English and Arabic',
        credit: 'Map imagery: Esri, Maxar, Earthstar Geographics',
        position: '62% 50%',
        state: 'ready',
      },
    ],
    threads: [
      {
        title: 'Aerial super-resolution',
        line: 'Satellite and drone imagery made sharper, from 50 cm to 20 cm on real satellite pictures.',
        project: 'aerial-super-resolution',
        image: {
          src: '/images/authority/aerial-super-resolution/card.webp',
          alt: 'A real satellite image after Hurricane Helene, split down the middle: the 50 cm input on the left, my model’s 20 cm output on the right.',
        },
        state: 'ready',
      },
    ],
    state: 'ready',
    open: 'Start date, and the other projects that can be named',
  },
  {
    id: 'chronos',
    call: 'CHR',
    org: 'Chronos',
    role: 'Founding Engineer, Programs & Incubation',
    // what Rami does (2026-12-19): runs the programmes, incubates projects, coordinates, and leads the technical work
    roles: [
      'Founding Engineer, Programs & Incubation',
      'Head of Programs & Engineering',
      'Programs & Engineering Lead',
    ],
    kind: 'work',
    // it began as Space² in 2026 (the same place)
    from: 2026,
    to: 'now',
    when: '2026 – now',
    where: 'Lebanon',
    href: 'https://chronosleb.com/',
    note: 'An engineering lab and incubator for Lebanese startups that take on the country’s real problems.',
    more: 'We incubate startups, work beside their founders as engineers, and help them grow working products out of their ideas: products built for Lebanon as it really is, not as we wish it were.',
    with: ['Al Ghad Lana'],
    logo: { src: '/images/vneo/logos/chronos.png', ratio: 3.75, size: 1.05 },
    lead: true,
    look: 'object',
    pictureSide: 'left',
    statement: {
      text: 'Engineering Lebanon’s next products.',
      hot: 'products',
    },
    support:
      'Our lab and incubator turns founders’ ideas into working products. The first is Ishara, a glove that translates sign language.',
    line: 'We incubate startups and work beside their founders as engineers, turning ideas into working products for Lebanon.',
    story: [
      'We incubate startups, work beside their founders as engineers, and help them grow working products out of their ideas: products built for Lebanon as it really is, not as we wish it were.',
    ],
    // from chronosleb.com (its About, Programs, Space and Projects pages), 2026-12-19
    draft: [
      'Chronos is a lab in Beirut, started in 2026 by a founding team of eight engineers and software developers. We build products from university final-year projects and from our own ideas, and take on engineering work whose earnings go back into the lab.',
    ],
    areas: [
      'Incubation',
      'Engineering beside founders',
      'Products for Lebanon',
    ],
    threads: [
      {
        title: 'Sign Language Project',
        line: 'A glove that translates Lebanese Sign Language: the lab’s first product, now a working prototype.',
        href: 'https://chronosleb.com/projects/sign-language/',
        image: {
          src: '/images/authority/chronos/glove/004.avif',
          alt: 'A render of Ishara, the Chronos sign-language glove.',
        },
        state: 'review',
      },
      {
        title: 'Universal IMU control dashboard',
        line: 'My inertial-sensor workbench, open source and now maintained by Chronos.',
        project: 'imu-bench',
        state: 'review',
      },
    ],
    media: [
      {
        kind: 'turntable',
        frames: {
          base: '/images/authority/chronos/glove/',
          small: '/images/authority/chronos/glove/sm/',
          count: 32,
          ext: '.avif',
        },
        thumb: '/images/authority/chronos/glove/000.avif',
        alt: 'A render of Ishara, the Chronos sign-language glove, turning: a dark glove with sensors on the hand and a small wrist screen that reads مرحبا.',
        caption:
          'Ishara, the lab’s first product: a glove that translates Lebanese Sign Language.',
        credit: 'Render: Chronos',
        state: 'ready',
      },
      {
        kind: 'video',
        src: '/images/authority/chronos/lab-printer.mp4',
        poster: '/images/authority/chronos/lab-printer-poster.webp',
        alt: 'Close up, one of the lab’s 3D printers at work, its printhead running along the rail over the build plate.',
        caption: 'One of the lab’s 3D printers at work.',
        credit: 'Footage: Chronos',
        state: 'review',
      },
    ],
    state: 'ready',
    open: 'The startups that can be named',
  },
  {
    id: 'freelance',
    call: 'FRL',
    org: 'Freelance',
    role: 'Machine-learning and computer-vision developer',
    kind: 'work',
    from: 2025,
    to: 'now',
    when: '2025 – now',
    note: 'Vision and machine-learning pipelines for clients.',
    state: 'ready',
    keep: false,
  },
  {
    id: 'bsheel',
    call: 'BSH',
    org: 'Bsheel',
    role: 'Co-founder',
    kind: 'venture',
    from: 2025,
    to: 'now',
    when: '2025 – now',
    note: 'A real-world quest app, live on Google Play and the App Store; I built its AI proof checks.',
    with: ['Razan Hasbini', 'Tayseer Laz'],
    projects: ['bsheel-quest-app'],
    state: 'ready',
  },
  {
    id: 'injaz',
    call: 'INJ',
    org: 'INJAZ Al-Arab',
    role: 'Technical mentor, Company Program',
    kind: 'teaching',
    from: 2026,
    to: 2026.4,
    when: '2026',
    note: 'Took two school healthcare teams from first idea to award-winning prototypes.',
    more: 'LumiScan (Ahliah School), a melanoma-detection device, and Dosely (Saint Joseph School), an elderly-care set of a wearable bracelet, a pillbox, and an app. Both teams won awards: Best Community Impact and Best Healthcare Innovation.',
    writing: ['mentoring-two-healthcare-teams-at-injaz'],
    // a main job since 2026-12-19 (Rami): mentoring that won awards
    lead: true,
    look: 'trio',
    logo: { src: '/images/vneo/logos/injaz.png', ratio: 3.71, size: 1.1 },
    statement: { text: 'Two school teams, two awards.', hot: 'awards' },
    support:
      'I mentored two healthcare teams from their first idea to award-winning prototypes: LumiScan, a melanoma-detection device, and Dosely, for elderly care.',
    media: [
      {
        kind: 'photo',
        src: '/images/authority/injaz/award.jpg',
        alt: 'Rami Kronbi on stage at the INJAZ Lebanon final with two others, each holding an award plaque.',
        caption: 'At the INJAZ Lebanon final',
        position: '50% 30%',
        hero: true,
        state: 'ready',
      },
      // the two teams, as the article and the About page already show them
      {
        kind: 'photo',
        src: '/images/authority/injaz/lumiscan-team.jpg',
        alt: 'The LumiScan team from Ahliah School on stage with their medals.',
        caption: 'LumiScan, Ahliah School',
        position: '60% 50%',
        state: 'ready',
      },
      {
        kind: 'photo',
        src: '/images/authority/injaz/dosely-booth.jpg',
        alt: 'Rami Kronbi with the Dosely team from Saint Joseph School at their booth, their prototypes on the table.',
        caption: 'Dosely, Saint Joseph School',
        position: '40% 40%',
        state: 'ready',
      },
    ],
    state: 'ready',
  },
  {
    id: 'bootcamps',
    call: 'CWS',
    org: 'CodewithSerah and LAU Byblos',
    role: 'Bootcamp sessions and a Git workshop',
    kind: 'teaching',
    from: 2026.05,
    to: 2026.3,
    when: '2026',
    note: '“Git & GitHub” and “The Long Way into AI” at the CodewithSerah bootcamp, then a hands-on Git workshop for the LAU Byblos Software Engineering Club.',
    with: ['Tarek AlSaleh, who wrote the workshop material'],
    writing: ['talks-workshops-and-teaching'],
    side: true,
    state: 'ready',
    keep: false,
  },
  {
    id: 'devfest',
    call: 'GDG',
    org: 'GDG DevFest Tripoli',
    role: 'Speaker',
    kind: 'teaching',
    from: 2025.93,
    to: 2025.93,
    when: 'Dec 2025',
    where: 'GDG North Lebanon',
    note: 'On-device multimodal assistants: can GPT-Vision fit on small hardware?',
    writing: ['talks-workshops-and-teaching'],
    side: true,
    state: 'ready',
    keep: false,
  },
  {
    id: 'nasna',
    call: 'NSN',
    org: 'NASNA',
    role: 'Co-founder and operations lead',
    kind: 'venture',
    from: 2024.75,
    to: 2026.4,
    when: '2024 – 2026',
    note: 'A crisis-response platform connecting displaced families with NGOs, donors, and volunteers.',
    more: 'A crisis-support platform for displaced and war-affected people, with donors, NGOs, sponsors, and volunteers; I led its crisis-response operations and volunteer matching.',
    writing: ['building-technology-around-crisis-response-operations'],
    href: 'https://nasna.world',
    state: 'ready',
  },
  {
    id: 'omnisign',
    call: 'OMS',
    org: 'OmniSign',
    role: 'Co-founder',
    kind: 'venture',
    from: 2025,
    to: 'now',
    when: '2025 – now',
    note: 'Real-time Lebanese Sign Language recognition, on phones and small devices.',
    with: ['Layth Ayache', 'Tayseer Laz'],
    projects: ['omnisign-lebanese-sign-language'],
    state: 'ready',
  },
  {
    id: 'landmine',
    call: 'LMR',
    org: 'Rafik Hariri University',
    role: 'Software lead, landmine detection and extraction robot',
    kind: 'research',
    from: 2024,
    to: 2025.5,
    when: '2024 – 2025',
    where: 'Field-tested with the Lebanese Armed Forces',
    note: 'I led all the software: 2D then 3D LiDAR SLAM, navigation, detection and segmentation, and the arm’s kinematics.',
    projects: ['landmine-detection-extraction-robot'],
    state: 'ready',
    keep: false,
  },
  {
    id: 'evoid',
    call: 'EVD',
    org: 'Evoid',
    role: 'Co-founder',
    kind: 'venture',
    from: 2023,
    to: 2025.9,
    when: '2023 – 2025',
    note: 'Systems engineer and product manager at a small applied computer-vision venture in Beirut.',
    writing: ['what-a-small-vision-venture-taught-me-about-scope'],
    href: 'https://evoid.dev',
    state: 'ready',
    keep: false,
  },
  {
    id: 'rhu-lab',
    call: 'RHU',
    org: 'Rafik Hariri University',
    role: 'Lab assistant and teaching assistant',
    kind: 'teaching',
    from: 2022,
    to: 2025.5,
    when: '2022 – 2025',
    note: 'Ran mechatronics lab sessions and kept the lab’s equipment working.',
    more: 'I prepared and ran mechatronics lab sessions, guided students through the experiments, and helped with teaching and assessment.',
    state: 'ready',
  },
  {
    id: 'rhu-robotics',
    call: 'MMS',
    org: 'Rafik Hariri University',
    role: 'Organizer, robotics competitions',
    kind: 'teaching',
    from: 2022,
    to: 2025.5,
    when: '2022 – 2025',
    note: 'Organized the university’s robotics competitions, including Lebanon’s first IEEE Micromouse.',
    more: 'IEEE Micromouse 2023–2024 was the first in Lebanon, held at RHU in May 2024, where I mentored a number of the teams. I also mentored teams for the World Robot Olympiad and other competitions.',
    href: 'https://www.rhu.edu.lb/media-room/news/rafik-hariri-university-is-set-to-make-history-by-hosting-lebanons-first-ever-micromouse-competition',
    side: true,
    state: 'ready',
    keep: false,
  },
  {
    id: 'vibe',
    call: 'VBE',
    org: 'VIBE',
    role: 'Computer-vision intern',
    kind: 'work',
    from: 2022,
    to: 2023.9,
    when: '2022 – 2023',
    note: 'At a startup, I built emotion recognition on edge hardware to support children with autism.',
    projects: ['emotion-recognition-autism-support'],
    state: 'ready',
    keep: false,
  },
  {
    id: 'space-apps',
    call: 'SAB',
    org: 'NASA Space Apps Beirut',
    role: 'Lead technical organizer and mentor',
    kind: 'community',
    from: 2021.75,
    to: 2024.85,
    when: '2021 – 2024',
    note: 'Technical bootcamps on NASA data and mentoring, for 250–400 participants a year.',
    more: 'Teams I mentored reached the global top 10 six times. I competed too: our team won a Distinctive Team Award in 2021. Space Apps Beirut gave me its Exceptional Volunteering Certification in 2024.',
    writing: ['what-four-years-of-technical-mentoring-taught-me'],
    // community work: its home is the Community section (2026-12-19 rework, after the 2026-11-27 full entry)
    side: true,
    state: 'ready',
  },
  {
    id: 'physics',
    call: 'PHY',
    org: 'RHU Physics & Astronomy Club',
    role: 'Society lead',
    kind: 'community',
    from: 2021.75,
    to: 2024.5,
    when: '2021 – 2024',
    note: 'Founded and led National Physics Day across four universities: UOB, LAU, AUB, and LU.',
    writing: ['turning-physics-outreach-into-a-multi-university-program'],
    side: true,
    state: 'ready',
    keep: false,
  },
  {
    id: 'rhu-degree',
    call: 'BEN',
    org: 'Rafik Hariri University',
    role: 'Bachelor of Mechatronics Engineering',
    kind: 'study',
    from: 2021.6,
    to: 2025.45,
    when: '2021 – 2025',
    note: 'CGPA 4.0/4.0, class valedictorian, and a full scholarship for my master’s.',
    projects: ['posture-aware-classroom-desk', 'brainiacs-autonomous-race-car'],
    href: 'https://www.rhu.edu.lb/media-room/news/rhu-commencement-2025-a-tribute-to-legacy-learning-and-new-beginnings',
    state: 'ready',
    keep: false,
  },
]
