import { readyArticles, readyProjects } from '@/content/authority'
import { about } from '@/content/vneo/about'
import { siteConfig } from '@/lib/site'

/*
 * llms.txt (https://llmstxt.org/): a short plain-text map of the site for AI
 * assistants and their crawlers. It is built from the same records as the
 * pages, so it says nothing the site doesn't.
 */

export const dynamic = 'force-static'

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

export function GET() {
  const abs = (path: string) => `${siteConfig.url}${path}`
  const text = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    siteConfig.bio,
    '',
    '## Projects',
    '',
    ...readyProjects.map(
      (p) => `- [${p.title}](${abs(`/projects/${p.slug}`)}): ${p.summary}`
    ),
    '',
    '## Writing',
    '',
    ...readyArticles.map(
      (a) => `- [${a.title}](${abs(`/writing/${a.slug}`)}): ${a.dek}`
    ),
    '',
    '## About',
    '',
    `- [About](${abs('/about')}): ${about.description}`,
    `- [Writing feed](${abs('/feed.xml')}): every article in full, as RSS.`,
    '',
    '## Elsewhere',
    '',
    ...Object.entries(siteConfig.socials).map(
      ([key, url]) =>
        `- [${PROFILE_NAMES[key as keyof typeof siteConfig.socials]}](${url})`
    ),
    '',
  ].join('\n')
  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
