export const siteConfig = {
  name: 'Rami Kronbi',
  shortName: 'Rami Kronbi',
  /** Other spellings in print: Rafik Hariri University's news writes "Ramy". Structured data only. */
  alternateNames: ['Ramy Kronbi', 'Kronbii', 'رامي كرنبي'],
  title:
    'Rami Kronbi — Robotics, computer vision & embedded systems engineer in Lebanon',
  description:
    'Rami Kronbi is a robotics, computer vision and embedded systems engineer in Beirut, Lebanon: robots, drones, embedded control and real-time vision, built for the people who use them.',
  url: 'https://ramikronbi.com',
  /** The longer, third-person bio: structured data and llms.txt. */
  bio: 'Rami Kronbi is a robotics, computer vision and embedded systems engineer in Beirut, Lebanon. Since 2024 he has worked as Embedded Systems & Vision Engineer at Oreyeon, building real-time vision for airport runway safety. He studied Mechatronics Engineering at Rafik Hariri University from 2021 to 2025 and graduated as class valedictorian. From 2021 to 2024 he led the technical organisation of NASA Space Apps Beirut. His work spans robotics, embedded control and computer vision, from an autonomous race car and a landmine detection and extraction robot to easyPID, an open-source PID library in the Arduino Library Manager. Rami is a co-founder of OmniSign, also called TwoSign, which recognizes Lebanese Sign Language in real time.',
  email: 'ramykronby@gmail.com',
  phone: '+961 71 170 226',
  location: 'Beirut, Lebanon',
  availability: 'Open to research collaborations and engineering roles',
  /** What the About page says he does for clients: structured data and llms.txt. */
  freelance:
    'Freelance computer-vision and machine-learning development: vision and machine-learning pipelines for clients, since 2025.',
  socials: {
    github: 'https://github.com/Kronbii',
    linkedin: 'https://www.linkedin.com/in/rami-kronbi/',
    medium: 'https://medium.com/@ramikronbi',
    devto: 'https://dev.to/ramikronbi',
    hashnode: 'https://hashnode.com/@kronbii',
    substack: 'https://kronbii.substack.com',
    researchgate: 'https://www.researchgate.net/profile/Rami-Kronbi',
    arduinolibraries: 'https://www.arduinolibraries.info/authors/kronbii',
    youtube: 'https://www.youtube.com/@RamiKronbi',
    instagram: 'https://www.instagram.com/ramikronbi/',
  },
  employer: {
    name: 'Oreyeon',
    url: 'https://www.oreyeon.com/',
  },
  /** The National Council for Scientific Research, where Rami is an R&D engineer. */
  cnrsl: {
    name: 'CNRS-L, the National Council for Scientific Research, Lebanon',
    url: 'https://www.cnrs.edu.lb/',
  },
  /** The engineering lab and startup incubator in Lebanon where Rami is an engineer. */
  chronos: {
    name: 'Chronos',
    url: 'https://chronosleb.com/',
    /** The organisation's ID in chronosleb.com's own structured data. */
    id: 'https://chronosleb.com/#organization',
  },
  education: {
    name: 'Rafik Hariri University',
    url: 'https://www.rhu.edu.lb',
  },
} as const

export type SiteConfig = typeof siteConfig
