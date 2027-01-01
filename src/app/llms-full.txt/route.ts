import { plainText } from '@/components/vneo/inline-text'
import {
  readyArticles,
  readyProjects,
  type ArticleBlock,
} from '@/content/authority'
import { articlePublished } from '@/content/authority/dates'
import { about } from '@/content/vneo/about'
import { hubs, topicHref } from '@/content/vneo/topics'
import {
  abs,
  answersInFull,
  care,
  contact,
  elsewhere,
  intro,
  needs,
  needsInFull,
  plain,
} from '@/lib/llms'

/*
 * llms-full.txt: the text of the site in one plain file, for an assistant
 * that would rather read once than crawl: the About record, the fields, every
 * project and every write-up, each under its own address.
 */

export const dynamic = 'force-static'

const links = (sources: { label: string; href: string }[]) =>
  sources.length
    ? ['Links:', ...sources.map((s) => `- [${s.label}](${s.href})`), '']
    : []

function block(b: ArticleBlock): string[] {
  switch (b.kind) {
    case 'h2':
      return [`#### ${b.text}`, '']
    case 'h3':
      return [`##### ${b.text}`, '']
    case 'code':
      return ['```' + b.lang, b.text, '```', '']
    case 'figure':
      return [`(Picture: ${b.alt})`, '']
    default:
      return [plainText(b.text), '']
  }
}

export function GET() {
  return plain([
    ...intro,
    ...contact,
    ...needs,
    ...care,
    '## About',
    '',
    `Page: ${abs('/about')}`,
    '',
    ...about.sections.flatMap((s) => [
      `### ${s.title}`,
      '',
      ...s.entries.map(
        (e) =>
          `- ${e.when}: ${[e.what, e.where].filter(Boolean).join(', ')}${e.note ? `. ${e.note}` : ''}`
      ),
      '',
    ]),
    '## Fields',
    '',
    ...hubs.flatMap((t) => [
      `### ${t.title}`,
      '',
      `Page: ${abs(topicHref(t.slug))}`,
      '',
      t.definition,
      '',
      ...(t.intro ?? []).flatMap((p) => [plainText(p), '']),
    ]),
    ...needsInFull,
    ...answersInFull,
    '## Projects',
    '',
    ...readyProjects.flatMap((p) => [
      `### ${p.title}`,
      '',
      `Page: ${abs(`/projects/${p.slug}`)}`,
      '',
      p.summary,
      '',
      `What it is: ${p.answer.what}`,
      `The problem: ${p.answer.problem}`,
      `How it works: ${p.answer.how}`,
      `Rami’s part: ${p.answer.role}`,
      '',
      ...p.stages.map((s) => `- ${s.title}: ${s.detail}`),
      '',
      ...(p.measurements?.length
        ? [
            'Measured:',
            ...p.measurements.map(
              (m) =>
                `- ${m.label}: ${m.value}${m.context ? ` (${m.context})` : ''}`
            ),
            '',
          ]
        : []),
      ...(p.limits.length
        ? ['Limits:', ...p.limits.map((l) => `- ${l}`), '']
        : []),
      ...(p.questions?.length
        ? [
            'Questions:',
            '',
            ...p.questions.flatMap((x) => [
              `#### ${x.q}`,
              '',
              plainText(x.a),
              '',
            ]),
          ]
        : []),
      ...links(p.sources),
    ]),
    '## Writing',
    '',
    ...readyArticles.flatMap((a) => [
      `### ${a.title}`,
      '',
      `Page: ${abs(`/writing/${a.slug}`)}`,
      ...(articlePublished(a.slug)
        ? [`Published: ${articlePublished(a.slug)}`]
        : []),
      '',
      a.dek,
      '',
      ...a.body.flatMap(block),
      ...links(a.sources),
    ]),
    ...elsewhere,
  ])
}
