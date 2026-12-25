import type { Metadata } from 'next'
import Link from 'next/link'

import { JsonLd } from '@/components/v2/json-ld'
import { liveCrumbs, collectionJsonLd } from '@/components/v2/schema'
import { BackButton } from '@/components/vneo/back'
import { pageMeta } from '@/components/vneo/meta'
import { ProjectList } from '@/components/vneo/project-list'
import { allBuilds, builds, groups } from '@/content/vneo/builds'
import { HOME, works } from '@/content/vneo/site'

const copy = {
  title: 'Projects',
  description:
    'Every project Rami Kronbi has published: robots and drones, vision and AI, health, civic, open-source work, and tools, each in one plain sentence with one fact to check.',
  lede: (n: number) =>
    `${n} projects, each in a sentence. Open one for the whole story.`,
}

export const metadata: Metadata = pageMeta({
  path: '/projects',
  title: 'Robotics, drone & computer vision projects — Rami Kronbi',
  description: copy.description,
})

export default function VneoProjects() {
  return (
    <>
      <JsonLd
        data={[
          collectionJsonLd({
            path: '/projects',
            name: 'Projects',
            description: copy.description,
            projects: works.map((w) => w.project),
          }),
          liveCrumbs([
            { label: 'Home', href: '/' },
            { label: 'Projects', href: '/projects' },
          ]),
        ]}
      />
      <section className="v7-index vn-index">
        <div className="vn-backbar">
          <BackButton fallback={HOME} label="Back" />
          <nav className="v7-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href={HOME}>Home</Link>
              </li>
              <li aria-current="page">{copy.title}</li>
            </ol>
          </nav>
        </div>
        <h1 className="v7-index-title" data-lens="">
          {copy.title}
        </h1>
        <p className="v7-more-lede">{copy.lede(works.length)}</p>
        <ProjectList items={allBuilds} groups={groups} all={builds.all} />
      </section>
    </>
  )
}
