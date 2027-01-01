/** ready: public. review: a draft, local builds only. hold: kept in the record, never rendered. */
export type PublicationState = 'ready' | 'review' | 'hold'

export interface AuthorityMedia {
  /** A picture, or footage that plays like an animated one (an .mp4, with a `poster`). */
  src: string
  poster?: string
  alt: string
  caption?: string
  credit?: string
  width?: number
  height?: number
  /** On a project page: the title of the step it is shown under. */
  step?: string
}

export interface AuthoritySource {
  label: string
  href: string
  kind: 'repository' | 'demo' | 'documentation' | 'article' | 'institution' | 'listing' | 'cv' | 'video'
  note?: string
}

export interface ArticleParagraph {
  kind: 'p'
  text: string
}

export interface ArticleHeading {
  kind: 'h2' | 'h3'
  text: string
}

/** A picture inside an article's body: a path under /images, its alt text, and an optional caption. */
export interface ArticleFigure {
  kind: 'figure'
  src: string
  alt: string
  caption?: string
}

/**
 * A paragraph's text may carry inline links as [label](/path) or
 * [label](https://…); the reader renders them, and every other use
 * (metadata, JSON-LD, RSS descriptions, counts) keeps the label alone.
 */
/** A short code listing, shown as written. */
export interface ArticleCode {
  kind: 'code'
  lang: string
  text: string
}

export type ArticleBlock = ArticleParagraph | ArticleHeading | ArticleFigure | ArticleCode

export interface AuthorityBreadcrumb {
  label: string
  href: string
}

export interface ProjectAnswer {
  what: string
  problem: string
  how: string
  role: string
}

export interface ProjectStage {
  step: string
  title: string
  detail: string
}

export interface ProjectMeasurement {
  label: string
  value: string
  context?: string
}

/** A question people ask, in their words, and its answer. The answer stands on its own and may carry inline links. */
export interface Question {
  q: string
  a: string
}

/** Who founded a project and who worked on it, for structured data and llms.txt. */
export interface ProjectTeam {
  /** The project's own name, and the others it goes by. */
  name: string
  alternateNames?: string[]
  /** `me: true` is Rami. */
  founders: { name: string; role: string; url?: string; me?: true }[]
  members?: { name: string; role: string }[]
  award?: string
  sameAs?: string[]
}

export interface ProjectRecord {
  slug: string
  state: PublicationState
  title: string
  metaTitle: string
  metaDescription: string
  summary: string
  role: string
  form: 'artifact' | 'diagram'
  hero:
    | { kind: 'image'; media: AuthorityMedia }
    | { kind: 'gallery'; items: AuthorityMedia[] }
    | { kind: 'diagram'; diagramId: string; caption: string; alt: string }
  answer: ProjectAnswer
  stages: ProjectStage[]
  measurements?: ProjectMeasurement[]
  limits: string[]
  media?: AuthorityMedia[]
  /** Real footage: the first leads the page, the rest join the media section. MP4, muted, with a poster frame. */
  videos?: { src: string; poster: string; alt: string; caption?: string; step?: string }[]
  diagramIds?: string[]
  sources: AuthoritySource[]
  articleSlug: string
  topics: string[]
  schemaType: 'SoftwareSourceCode' | 'CreativeWork'
  team?: ProjectTeam
  questions?: Question[]
  /** The button that writes to Rami about this project: its words, and the line under the questions. */
  contact?: { button: string; line: string }
  keywords: string[]
}

export interface ArticleRecord {
  slug: string
  state: PublicationState
  title: string
  metaTitle: string
  metaDescription: string
  dek: string
  body: ArticleBlock[]
  sources: AuthoritySource[]
  projectSlug: string
  topics: string[]
  heroMedia?: AuthorityMedia
  keywords: string[]
}

export interface TopicRecord {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  definition: string
  /** A few paragraphs of my own on how the work in this field connects, under the definition. */
  intro?: string[]
  questions: string[]
  reviewMentions?: string[]
}

/** A page for somebody who needs something done: what I can do, where I did it, and how to write to me. */
export interface NeedRecord {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  /** The answer, in the words people search with. */
  definition: string
  /** One short line for the list on /topics. */
  line: string
  intro: string[]
  mail: { button: string; subject: string }
  /** What I can do, each with the page that shows it done. */
  can: { what: string; how: string; href: string }[]
  /** Shown as cards. */
  projects: string[]
  photo?: { src: string; alt: string; caption: string }
  questions: Question[]
  topics: string[]
  /** The day its words last changed (YYYY-MM-DD). */
  updated: string
}

/** A small table in an answer: on a phone each row stacks under its first cell. */
export interface AnswerTable {
  kind: 'table'
  head: string[]
  rows: string[][]
}

/** One question people ask, on a page of its own (/questions/…), answered in its first lines. */
export interface AnswerRecord {
  slug: string
  /** The page's title, as somebody would type it. */
  question: string
  metaTitle: string
  metaDescription: string
  /** The answer itself, before anything else. */
  answer: string
  body: (ArticleParagraph | ArticleHeading | ArticleList | AnswerTable)[]
  sources: AuthoritySource[]
  topics: string[]
  /** The day it was first public, and the day its words last changed (YYYY-MM-DD). */
  published: string
  updated: string
}

export interface ArticleList {
  kind: 'list'
  items: string[]
}

/** The one page in Arabic (/ar). */
export interface ArabicPage extends Pick<
  AnswerRecord,
  'metaTitle' | 'metaDescription' | 'answer' | 'body' | 'published' | 'updated'
> {
  path: string
  title: string
  /** The words before the date. */
  by: string
}
