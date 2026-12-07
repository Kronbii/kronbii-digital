export const siteConfig = {
  name: 'Rami Kronbi',
  shortName: 'Rami Kronbi',
  title: 'Rami Kronbi | Robotics, Vision & Embedded Systems Engineer',
  description:
    'Rami Kronbi is a robotics, vision & embedded systems engineer in Beirut: robots, embedded control, and real-time computer vision, built for the people who use them.',
  url: 'https://ramikronbi.com',
  email: 'ramykronby@gmail.com',
  location: 'Beirut, Lebanon',
  availability: 'Open to research collaborations and engineering roles',
  socials: {
    github: 'https://github.com/Kronbii',
    linkedin: 'https://www.linkedin.com/in/rami-kronbi/',
    medium: 'https://medium.com/@ramikronbi',
    devto: 'https://dev.to/ramikronbi',
    hashnode: 'https://hashnode.com/@kronbii',
    substack: 'https://kronbii.substack.com',
    researchgate: 'https://www.researchgate.net/profile/Rami-Kronbi',
    arduinolibraries: 'https://www.arduinolibraries.info/authors/kronbii',
  },
  employer: {
    name: 'Oreyeon',
    url: 'https://www.oreyeon.com/',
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
