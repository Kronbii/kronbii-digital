import { plainText } from '@/components/vneo/inline-text'
import { answers, readyProjects } from '@/content/authority'
import { hubs, needs as pages, topicHref } from '@/content/vneo/topics'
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

const shortTitle = (title: string) => title.split(' — ')[0]
const projectLink = (slug: string) => {
  const p = readyProjects.find((x) => x.slug === slug)
  return p ? [`[${shortTitle(p.title)}](${abs(`/projects/${p.slug}`)})`] : []
}

export const needs = [
  '## When to write to Rami',
  '',
  'In the words of each page (“I” is Rami):',
  '',
  ...pages.map(
    (n) =>
      `- [${n.title}](${abs(topicHref(n.slug))}): ${n.definition}${
        n.projects.length
          ? ` Related projects: ${n.projects.flatMap(projectLink).join(', ')}.`
          : ''
      }`
  ),
  `- Write to ${siteConfig.email}, with what you want to build, where it has to work, and by when.`,
  '',
]

/** Those pages in full, for llms-full.txt. */
export const needsInFull = [
  '## What Rami can do for you',
  '',
  ...pages.flatMap((n) => [
    `### ${n.title}`,
    '',
    `Page: ${abs(topicHref(n.slug))}`,
    '',
    n.definition,
    '',
    ...n.intro.flatMap((p) => [plainText(p), '']),
    ...n.can.map((c) => `- ${c.what}: ${c.how} (${abs(c.href)})`),
    '',
    ...n.questions.flatMap((x) => [`#### ${x.q}`, '', plainText(x.a), '']),
  ]),
]

const tableRow = (cells: string[]) => `| ${cells.map(plainText).join(' | ')} |`

/** The questions with a page of their own, whole, for llms-full.txt. */
export const answersInFull = [
  '## Questions, answered by Rami',
  '',
  ...answers.flatMap((a) => [
    `### ${a.question}`,
    '',
    `Page: ${abs(`/questions/${a.slug}`)}`,
    '',
    plainText(a.answer),
    '',
    ...a.body.flatMap((b) =>
      b.kind === 'h2'
        ? [`#### ${b.text}`, '']
        : b.kind === 'h3'
          ? [`##### ${b.text}`, '']
          : b.kind === 'list'
            ? [...b.items.map((t) => `- ${plainText(t)}`), '']
            : b.kind === 'table'
              ? [
                  tableRow(b.head),
                  tableRow(b.head.map(() => '---')),
                  ...b.rows.map(tableRow),
                  '',
                ]
              : [plainText(b.text), '']
    ),
    ...(a.sources.length
      ? ['Sources:', ...a.sources.map((s) => `- [${s.label}](${s.href})`), '']
      : []),
  ]),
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
  ...answers.flatMap((a) => [
    `### ${a.question}`,
    '',
    `${plainText(a.answer)} More: ${abs(`/questions/${a.slug}`)}`,
    '',
  ]),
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
