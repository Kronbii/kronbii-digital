// The search and sharing rules, checked on the built site. Run after a
// build (no server needed, no extra packages):
//   npx next build && npm run test:seo
// It reads the prerendered pages in .next/server/app: every page in the
// sitemap exists and has its own title, a description, a canonical URL that
// is its own address, and structured data that parses; robots.txt points to
// the sitemap; the not-found page isn't indexed; the feed and llms.txt (when
// built) link only to the site.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'

const APP = path.resolve(import.meta.dirname, '../.next/server/app')
const SITE = 'https://ramikronbi.com'
const read = (file) => fs.readFileSync(path.join(APP, file), 'utf8')
const exists = (file) => fs.existsSync(path.join(APP, file))

if (!exists('index.html'))
  throw new Error('No build found: run `npx next build` first.')

const sitemap = read('sitemap.xml.body')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
/** The prerendered file for a page address. */
const htmlFor = (url) => {
  const p = new URL(url).pathname.replace(/\/$/, '')
  return p === '' ? 'index.html' : `${p.slice(1)}.html`
}
const meta = (html, name) =>
  html.match(
    new RegExp(`<meta[^>]+(?:name|property)="${name}"[^>]+content="([^"]*)"`)
  )?.[1]

test('the sitemap lists pages on the site, each built once', () => {
  assert.ok(urls.length > 10, `only ${urls.length} URLs`)
  assert.equal(new Set(urls).size, urls.length, 'a URL is listed twice')
  for (const url of urls) {
    assert.ok(url.startsWith(SITE), url)
    assert.ok(exists(htmlFor(url)), `${url} has no built page`)
  }
})

test('every page has its own title and description, and its own canonical URL', () => {
  const titles = new Map()
  for (const url of urls) {
    const html = read(htmlFor(url))
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
    assert.ok(title, `${url}: no title`)
    assert.ok(
      !titles.has(title),
      `${url} and ${titles.get(title)} share "${title}"`
    )
    titles.set(title, url)
    const description = meta(html, 'description')
    assert.ok(
      description && description.length >= 50,
      `${url}: description missing or short`
    )
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(
      canonical?.replace(/\/$/, ''),
      url.replace(/\/$/, ''),
      `${url}: canonical`
    )
    assert.ok(!/noindex/.test(meta(html, 'robots') ?? ''), `${url}: noindex`)
    assert.ok(meta(html, 'og:image'), `${url}: no sharing image`)
  }
})

test('every page has structured data, and all of it parses', () => {
  for (const url of urls) {
    const html = read(htmlFor(url))
    const blocks = [
      ...html.matchAll(
        /<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs
      ),
    ].map((m) => m[1])
    assert.ok(blocks.length > 0, `${url}: no JSON-LD`)
    for (const block of blocks)
      assert.doesNotThrow(() => JSON.parse(block), url)
  }
})

test('robots.txt allows the site and names the sitemap', () => {
  const robots = read('robots.txt.body')
  assert.match(robots, new RegExp(`Sitemap: ${SITE}/sitemap\\.xml`))
  assert.doesNotMatch(robots, /User-Agent: \*\s*\nDisallow: \/\s*$/im)
})

test('the not-found page is not indexed', () => {
  assert.match(read('_not-found.html'), /<meta name="robots" content="noindex/)
})

test('the feed links each article to its page here', () => {
  const feed = read('feed.xml.body')
  const links = [...feed.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g)].map(
    (m) => m[1]
  )
  assert.ok(links.length > 0, 'the feed has no items')
  for (const link of links) assert.ok(link.startsWith(`${SITE}/writing/`), link)
})

test(
  'llms.txt, when built, names the site and links to its pages',
  { skip: !exists('llms.txt.body') },
  () => {
    const text = read('llms.txt.body')
    assert.match(text, /^# Rami Kronbi\n\n> /)
    const own = [...text.matchAll(/\]\((https?:\/\/[^)]+)\)/g)]
      .map((m) => m[1])
      .filter((u) => u.startsWith(SITE))
    assert.ok(own.length > 10, `only ${own.length} links to the site`)
    for (const u of own) {
      const page = htmlFor(u)
      if (!u.endsWith('.xml')) assert.ok(exists(page), `${u} has no built page`)
    }
  }
)
