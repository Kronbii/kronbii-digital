import dates from './dates.json'

/*
 * When each page's content last changed (YYYY-MM-DD), from git, written by
 * scripts/content-dates.mjs. Run `npm run content:dates` after editing a
 * project, an article or the About page, and commit dates.json with it.
 */

const projects: Record<string, string> = dates.projects
const articles: Record<string, string> = dates.articles

export const projectModified = (slug: string) => projects[slug]
export const articleModified = (slug: string) => articles[slug]
export const aboutModified = dates.about

/** The newest of these dates, or undefined if none is known. */
export const newest = (list: (string | undefined)[]) =>
  list
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1)
