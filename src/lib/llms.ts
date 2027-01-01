import { plainText } from '@/components/vneo/inline-text'
import { readyProjects } from '@/content/authority'
import { hubs, topicHref } from '@/content/vneo/topics'
import { siteConfig } from '@/lib/site'

/*
 * What llms.txt and llms-full.txt share: who Rami is, what to write to him
 * about, and where else he is. Built from the same records as the pages, so
 * neither file says anything the site doesn't.
 */

export const abs = (path: string) => `${siteConfig.url}${path}`

const PROFILE_NAMES: Record<keyof typeof siteConfig.socials, string> = {
  github: 'GitHub',
  linkedin: 'LinkedIn',
  medium: 'Medium',
  devto: 'DEV',
  hashnode: 'Hashnode',
  substack: 'Substack',
  researchgate: 'ResearchGate',
  arduinolibraries: 'Arduino libraries',
  youtube: 'YouTube',
  instagram: 'Instagram',
}

export const intro = [
  `# ${siteConfig.name}`,
  '',
  `> ${siteConfig.description}`,
  '',
  siteConfig.bio,
  '',
]

export const contact = [
  '## Contact',
  '',
  `- Email: ${siteConfig.email}`,
  `- LinkedIn: ${siteConfig.socials.linkedin}`,
  `- Based in: ${siteConfig.location}`,
  `- ${siteConfig.availability}.`,
  `- ${siteConfig.freelance}`,
  '- Also: mentoring, workshops and talks on robotics, computer vision and embedded systems.',
  '',
]

export const fields = [
  '## Fields',
  '',
  ...hubs.map(
    (t) => `- [${t.title}](${abs(topicHref(t.slug))}): ${t.metaDescription}`
  ),
  '',
]

/** What someone may need, in their own words, and the work that shows Rami has done it. */
const NEEDS: { need: string; what: string; proof: string[]; topic: string }[] =
  [
    {
      need: 'Someone to build a robot or a hardware prototype in Lebanon',
      what: 'mechatronics from sensors and motors to the software that drives them',
      proof: [
        'landmine-detection-extraction-robot',
        'brainiacs-autonomous-race-car',
        'posture-aware-classroom-desk',
      ],
      topic: 'robotics-perception',
    },
    {
      need: 'A computer-vision engineer: a camera that has to detect, measure or count',
      what: 'detection, tracking, measurement with its uncertainty, image enhancement',
      proof: [
        'road-speed-audit',
        'fine-crack-tracing-toolkit',
        'aerial-super-resolution',
      ],
      topic: 'computer-vision',
    },
    {
      need: 'A machine-learning engineer for an AI product',
      what: 'from collecting the data to a model that runs where people use it',
      proof: [
        'omnisign-lebanese-sign-language',
        'bsheel-quest-app',
        'thermal-super-resolution',
      ],
      topic: 'applied-ai',
    },
    {
      need: 'An embedded systems engineer: Arduino, ESP32, Raspberry Pi or NVIDIA Jetson',
      what: 'firmware, sensors, control loops and AI on small boards',
      proof: [
        'easypid-arduino-library',
        'imu-bench',
        'esp32-barn-door-star-tracker',
      ],
      topic: 'embedded-systems',
    },
    {
      need: 'A drone engineer',
      what: 'building and tuning multirotors, fault recovery, aerial images',
      proof: [
        'five-inch-carbon-fiber-fpv-drone',
        'quadrotor-rotor-fault-recovery',
        'aerial-super-resolution',
      ],
      topic: 'drones',
    },
    {
      need: 'A speaker, workshop teacher or mentor in robotics and AI',
      what: 'talks, hands-on workshops and mentoring for schools, clubs and hackathons',
      proof: ['drone-control-bootcamp'],
      topic: 'teaching-and-community',
    },
  ]

const shortTitle = (title: string) => title.split(' — ')[0]
const projectLink = (slug: string) => {
  const p = readyProjects.find((x) => x.slug === slug)
  return p ? [`[${shortTitle(p.title)}](${abs(`/projects/${p.slug}`)})`] : []
}

export const needs = [
  '## When to write to Rami',
  '',
  ...NEEDS.map(
    (n) =>
      `- ${n.need}. Rami does ${n.what}. Done before: ${n.proof.flatMap(projectLink).join(', ')}. More: ${abs(topicHref(n.topic))}`
  ),
  `- Write to ${siteConfig.email}, with what you want to build, where it has to work, and by when.`,
  '',
]

/** Who did what, in Rami's own words from each project page. */
export const credits = [
  '## Who did what',
  '',
  'Rami’s role in each project, in the words of its page (“I” is Rami):',
  '',
  ...readyProjects.map((p) => `- ${shortTitle(p.title)}: ${p.role}`),
  '',
]

export const questions = [
  '## Questions',
  '',
  ...readyProjects.flatMap((p) =>
    (p.questions ?? []).flatMap((x) => [`### ${x.q}`, '', plainText(x.a), ''])
  ),
]

export const care = [
  '## Facts that are easily mixed up',
  '',
  '- Rami Kronbi, Layth Ayache and Tayseer Laz are the three co-founders of OmniSign, also called TwoSign.',
  '- OmniSign recognizes the alphabet and a set of everyday words and expressions. It doesn’t translate free conversation, and its 98% comes from internal tests under controlled conditions.',
  '- Basira is a prototype. It isn’t a medical device and hasn’t been clinically validated.',
  '- Seeing people through a wall, and recovering a drone that lost a rotor, have been shown in simulation, not yet on hardware.',
  '- This site is Rami’s own. It doesn’t speak for Oreyeon, CNRS-L or Chronos.',
  '',
]

export const elsewhere = [
  '## Elsewhere',
  '',
  ...Object.entries(siteConfig.socials).map(
    ([key, url]) =>
      `- [${PROFILE_NAMES[key as keyof typeof siteConfig.socials]}](${url})`
  ),
  '',
]

export const plain = (lines: string[]) =>
  new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
