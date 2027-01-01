import { type MetadataRoute } from 'next'

import { readyArticles } from '@/content/authority/articles'
import { readyProjects } from '@/content/authority/projects'
import {
  aboutModified,
  articleModified,
  newest,
  projectModified,
} from '@/content/authority/dates'
import { answers } from '@/content/authority/answers'
import { arabic } from '@/content/authority/arabic'
import { needs } from '@/content/authority/needs'
import { topics } from '@/content/authority/topics'
import { projectPlate } from '@/content/v2/record'
import { racePhoto } from '@/content/vneo/site'
import { siteConfig } from '@/lib/site'

/** His portrait, in the three shapes search asks for: the picture to show for his name. */
const PORTRAIT = ['1x1', '4x3', '16x9'].map(
  (shape) => `${siteConfig.url}/images/vneo/rami-kronbi-${shape}.jpg`
)
/** A page's own picture, as the page shows it. */
const picture = (media?: Parameters<typeof racePhoto>[0]) =>
  media
    ? { images: [`${siteConfig.url}${encodeURI(racePhoto(media).src)}`] }
    : {}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url

  const eligibleTopics = topics.filter((topic) => {
    const count =
      readyProjects.filter((p) => p.topics.includes(topic.slug)).length +
      readyArticles.filter((a) => a.topics.includes(topic.slug)).length
    return count >= 2
  })

  // Each page's lastmod is when its content last changed
  // (src/content/authority/dates.ts); a list page takes its newest entry's.
  const projectDates = readyProjects.map((p) => projectModified(p.slug))
  const articleDates = readyArticles.map((a) => articleModified(a.slug))
  const topicDate = (slug: string) =>
    newest([
      ...readyProjects
        .filter((p) => p.topics.includes(slug))
        .map((p) => projectModified(p.slug)),
      ...readyArticles
        .filter((a) => a.topics.includes(slug))
        .map((a) => articleModified(a.slug)),
    ])

  return [
    {
      url: base,
      lastModified: newest([...projectDates, ...articleDates, aboutModified]),
      changeFrequency: 'weekly',
      priority: 1,
      images: PORTRAIT,
    },
    {
      url: `${base}/projects`,
      lastModified: newest(projectDates),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/writing`,
      lastModified: newest(articleDates),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${base}/topics`,
      lastModified: newest([
        ...projectDates,
        ...articleDates,
        ...needs.map((n) => n.updated),
      ]),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/about`,
      lastModified: aboutModified,
      changeFrequency: 'monthly',
      priority: 0.7,
      images: PORTRAIT,
    },
    ...readyProjects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: projectModified(project.slug),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      ...picture(projectPlate(project)),
    })),
    ...readyArticles.map((article) => ({
      url: `${base}/writing/${article.slug}`,
      lastModified: articleModified(article.slug),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      ...picture(article.heroMedia),
    })),
    ...eligibleTopics.map((topic) => ({
      url: `${base}/topics/${topic.slug}`,
      lastModified: topicDate(topic.slug),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: `${base}${arabic.path}`,
      lastModified: arabic.updated,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/questions`,
      lastModified: newest(answers.map((a) => a.updated)),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    ...answers.map((a) => ({
      url: `${base}/questions/${a.slug}`,
      lastModified: a.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...needs.map((n) => ({
      url: `${base}/topics/${n.slug}`,
      lastModified: n.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
