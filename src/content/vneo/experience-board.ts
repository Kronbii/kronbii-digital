/**
 * The flight-strip board as the page renders it: each role's projects and
 * writing looked up (only public ones), its review and keep state settled.
 * Server-side, so the project records stay out of the browser's bundle.
 */

import { getArticle, getProject } from '@/content/authority'
import { includeReviewRoutes } from '@/content/authority/visibility'
import { projectImages } from '@/content/v2/record'
import { plain } from '@/content/v3/work'

import {
  kindLabel,
  roles,
  type Media,
  type Role,
  type Thread,
} from './experience'
import { VN, racePhoto, workHref, writingHref } from './site'

export interface BoardLink {
  title: string
  href: string
  image?: { src: string; position?: string }
}

/** A thread as the page draws it: its picture and link settled. */
export interface BoardThread {
  title: string
  line: string
  href?: string
  external?: boolean
  image?: { src: string; alt: string; position?: string }
  /** not public yet: renders only in development or a review preview */
  pending: boolean
}

/** A picture as the gallery draws it. */
export type BoardMedia = Omit<Media, 'state'> & { pending: boolean }

export interface BoardRole extends Omit<
  Role,
  'projects' | 'writing' | 'state' | 'keep' | 'threads' | 'media' | 'draft'
> {
  kindName: string
  /** not public yet: renders only in development or a review preview */
  pending: boolean
  /** on the board (in production, only kept roles are sent at all) */
  kept: boolean
  projects: BoardLink[]
  writing: BoardLink[]
  threads: BoardThread[]
  media: BoardMedia[]
  /** unconfirmed paragraphs: only in development or a review preview */
  draft: string[]
  /** the one line to show, and whether it is still a draft */
  lineShown: string
  linePending: boolean
}

const projectLink = (slug: string): BoardLink | undefined => {
  const p = getProject(slug)
  if (!p || p.state !== 'ready') return undefined
  const raw =
    plain[slug]?.image ??
    projectImages(p).find((m) => !/\.(gif|svg)$/.test(m.src))
  const img = raw ? racePhoto(raw) : undefined
  return {
    title: p.title.split(' — ')[0],
    href: workHref(slug, VN),
    image: img
      ? { src: img.src, position: plain[slug]?.image?.position }
      : undefined,
  }
}

const articleLink = (slug: string): BoardLink | undefined => {
  const a = getArticle(slug)
  return a && a.state === 'ready'
    ? { title: a.title, href: writingHref(slug) }
    : undefined
}

const isLink = (l: BoardLink | undefined): l is BoardLink => !!l

const shows = (state: Thread['state']) =>
  state === 'ready' || (state === 'review' && includeReviewRoutes)

const threadOf = (t: Thread): BoardThread | undefined => {
  if (!shows(t.state)) return undefined
  const p = t.project ? projectLink(t.project) : undefined
  // a thread that names a project that is not public says nothing
  if (t.project && !p) return undefined
  return {
    title: t.title,
    line: t.line,
    href: p?.href ?? t.href,
    external: !p && !!t.href,
    image:
      t.image ??
      (p?.image
        ? { src: p.image.src, alt: '', position: p.image.position }
        : undefined),
    pending: t.state === 'review',
  }
}

/** Every role that may render here, kept or not, in the record's order. */
export function experienceBoard(): BoardRole[] {
  const dev = process.env.NODE_ENV === 'development'
  return roles
    .filter(
      (r) =>
        r.state === 'ready' || (r.state === 'review' && includeReviewRoutes)
    )
    .filter((r) => dev || r.keep !== false)
    .map(({ projects, writing, state, keep, threads, media, draft, ...r }) => ({
      ...r,
      // what is still to settle is a note for development, never sent to a public page
      open: dev ? r.open : undefined,
      draft: includeReviewRoutes ? (draft ?? []) : [],
      lineShown: (includeReviewRoutes && r.lineDraft) || r.line || r.note,
      linePending: !!(includeReviewRoutes && r.lineDraft),
      kindName: kindLabel[r.kind],
      pending: state === 'review',
      kept: keep !== false,
      projects: (projects ?? []).map(projectLink).filter(isLink),
      writing: (writing ?? []).map(articleLink).filter(isLink),
      threads: (threads ?? [])
        .map(threadOf)
        .filter((t): t is BoardThread => !!t),
      media: (media ?? [])
        .filter((m) => shows(m.state))
        .map(({ state: st, ...m }) => ({ ...m, pending: st === 'review' })),
    }))
}

/** Now, as a decimal year, for the timeline's right edge (the build's date on a static page). */
export function nowYear(): number {
  const d = new Date()
  return d.getFullYear() + (d.getMonth() + 0.5) / 12
}
