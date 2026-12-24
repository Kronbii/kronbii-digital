#!/usr/bin/env node
// When each project, article and the About page last changed, from git, for
// the sitemap's lastmod and the structured data's dateModified. Vercel clones
// only part of the history, so the dates are written to a file and committed
// instead of read at build time. Run it after editing content:
//
//   npm run content:dates            rewrite src/content/authority/dates.json
//   npm run content:dates -- --check say whether it is up to date (exit 1 if not)
//
// A record's date is the last commit that changed its lines (git log -L),
// so editing one article doesn't date every other one. Its published date is
// the day it first stood on main as `ready`, or earlier where a write-up came
// out somewhere else first.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'src/content/authority/dates.json')
const git = (...args) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()

/** The record slugs in a content file, in order (records are indented 2). */
function slugs(file) {
  const text = fs.readFileSync(path.join(ROOT, file), 'utf8')
  return [...text.matchAll(/^ {4}slug: '([^']+)'/gm)].map((m) => m[1])
}

/** The last commit date (YYYY-MM-DD) that changed one record's lines. */
function recordDate(file, slug) {
  const range = `/^    slug: '${slug}'/,/^  },\\?$/:${file}`
  const out = git('log', '-L', range, '-s', '--format=%cs')
  return out.split('\n')[0]
}

/** Write-ups that came out elsewhere before they were here. */
const EARLIER = {
  'ai-should-serve-society': '2026-01-09', // DEV and Medium
}

/** The day each record in a content file was first public: ready, on main. */
function published(file) {
  const first = {}
  const log = git(
    'log',
    '--first-parent',
    '--reverse',
    '--format=%H %cs',
    '--',
    file
  )
  for (const line of log.split('\n')) {
    const [commit, day] = line.split(' ')
    const text = git('show', `${commit}:${file}`)
    for (const [, slug] of text.matchAll(/slug: '([^']+)',\s*state: 'ready'/g))
      first[slug] ??= EARLIER[slug] ?? day
  }
  return Object.fromEntries(
    slugs(file)
      .filter((slug) => first[slug])
      .map((slug) => [slug, first[slug]])
  )
}

/** The last commit date that changed any of these files. */
const filesDate = (...files) => git('log', '-1', '--format=%cs', '--', ...files)

export function dates() {
  const records = (file) =>
    Object.fromEntries(
      slugs(file).map((slug) => [slug, recordDate(file, slug)])
    )
  return {
    projects: records('src/content/authority/projects.ts'),
    articles: records('src/content/authority/articles.ts'),
    published: {
      projects: published('src/content/authority/projects.ts'),
      articles: published('src/content/authority/articles.ts'),
    },
    about: filesDate(
      'src/content/vneo/about.ts',
      'src/app/(site)/about/page.tsx'
    ),
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const next = `${JSON.stringify(dates(), null, 2)}\n`
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : ''
  if (process.argv.includes('--check')) {
    if (next !== current) {
      console.error(
        'src/content/authority/dates.json is out of date: run npm run content:dates'
      )
      process.exit(1)
    }
    console.log('src/content/authority/dates.json is up to date')
  } else {
    fs.writeFileSync(OUT, next)
    console.log(`Wrote ${path.relative(ROOT, OUT)}`)
  }
}
