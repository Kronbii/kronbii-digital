import { plainText } from '@/components/vneo/inline-text'
import { arabic, readyArticles, readyProjects } from '@/content/authority'
import { about } from '@/content/vneo/about'
import {
  abs,
  care,
  contact,
  credits,
  elsewhere,
  fields,
  intro,
  needs,
  plain,
  questions,
} from '@/lib/llms'

/*
 * llms.txt (https://llmstxt.org/): a short plain-text map of the site for AI
 * assistants and their crawlers. llms-full.txt beside it carries the text of
 * every page.
 */

export const dynamic = 'force-static'

export function GET() {
  return plain([
    ...intro,
    ...contact,
    ...needs,
    ...questions,
    ...care,
    ...fields,
    '## Projects',
    '',
    ...readyProjects.map(
      (p) => `- [${p.title}](${abs(`/projects/${p.slug}`)}): ${p.summary}`
    ),
    '',
    ...credits,
    '## Writing',
    '',
    ...readyArticles.map(
      (a) => `- [${a.title}](${abs(`/writing/${a.slug}`)}): ${a.dek}`
    ),
    '',
    '## About',
    '',
    `- [About](${abs('/about')}): ${about.description}`,
    `- [In Arabic](${abs(arabic.path)}): ${plainText(arabic.answer)}`,
    `- [Full text](${abs('/llms-full.txt')}): every project and write-up in one file.`,
    `- [Writing feed](${abs('/feed.xml')}): every article in full, as RSS.`,
    '',
    ...elsewhere,
  ])
}
