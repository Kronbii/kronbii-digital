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
