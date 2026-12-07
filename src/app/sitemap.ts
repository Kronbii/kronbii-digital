import { type MetadataRoute } from 'next'

import { readyArticles } from '@/content/authority/articles'
import { readyProjects } from '@/content/authority/projects'
import {
  aboutModified,
  articleModified,
  newest,
  projectModified,
} from '@/content/authority/dates'
import { topics } from '@/content/authority/topics'
import { siteConfig } from '@/lib/site'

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
      lastModified: newest([...projectDates, ...articleDates]),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/about`,
      lastModified: aboutModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...readyProjects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: projectModified(project.slug),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...readyArticles.map((article) => ({
      url: `${base}/writing/${article.slug}`,
      lastModified: articleModified(article.slug),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...eligibleTopics.map((topic) => ({
      url: `${base}/topics/${topic.slug}`,
      lastModified: topicDate(topic.slug),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
