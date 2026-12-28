import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Case } from '@/components/vneo/case'
import { pageMeta, notFoundMeta } from '@/components/vneo/meta'
import { projectPlate } from '@/content/v2/record'
import { workBySlug, works } from '@/content/v3/work'
import { RACE_PHOTO, racePhoto } from '@/content/vneo/site'

/** Imagen's photographs belong to its client: its card stays the site's. */
const PRIVATE_MEDIA = new Set(['imagen-raw-to-edit-dataset-pipeline'])
/** A project whose first picture is not the one to share: the car's refined photo, not the old one on the bench; the drone, not a plot. */
const CARD_PHOTO: Record<string, string> = {
  'brainiacs-autonomous-race-car': RACE_PHOTO,
  'quadrotor-rotor-fault-recovery':
    '/images/authority/quadrotor-rotor-fault-recovery/recovery-og.jpg',
  'ice-engine-simulator': '/images/authority/ice-engine/engine-cut-og.jpg',
  'see-people-through-a-wall':
    '/images/authority/see-people-through-a-wall/wall-og.jpg',
  'drone-control-bootcamp':
    '/images/authority/drone-control-bootcamp/rig-og.jpg',
  'esp32-barn-door-star-tracker':
    '/images/authority/esp32-barn-door-star-tracker/tracker-og.jpg',
}

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const w = workBySlug(slug)
  if (!w) return notFoundMeta
  const plate = projectPlate(w.project)
  return pageMeta({
    path: `/projects/${slug}`,
    title: w.project.metaTitle,
    description: w.project.metaDescription,
    type: 'article',
    image:
      plate && !PRIVATE_MEDIA.has(slug)
        ? {
            src: CARD_PHOTO[slug] ?? racePhoto(plate).src,
            alt: w.project.title,
          }
        : undefined,
    keywords: w.project.keywords,
  })
}

export default async function VneoProject({ params }: Props) {
  const { slug } = await params
  if (!workBySlug(slug)) notFound()
  return <Case slug={slug} />
}
