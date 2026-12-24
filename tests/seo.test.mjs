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

/** Every structured-data entry on a page. */
const entries = (html) =>
  [
    ...html.matchAll(
      /<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs
    ),
  ].flatMap((m) => JSON.parse(m[1]))

test('every page says who Rami is, how to reach him, and who else names him', () => {
  for (const url of urls) {
    const person = entries(read(htmlFor(url))).find(
      (e) => e['@type'] === 'Person' && e['@id'] === `${SITE}/#person`
    )
    assert.ok(person, `${url}: no Person`)
    assert.equal(person.name, 'Rami Kronbi')
    assert.match(person.contactPoint?.email ?? '', /@/, `${url}: no contact`)
    assert.ok(person.sameAs.length >= 8, `${url}: profiles missing`)
    assert.ok(person.subjectOf.length > 0, `${url}: no outside source`)
  }
})

test('each project and write-up is signed in its title and dated', () => {
  const works = urls.filter((u) => /\/(projects|writing)\/./.test(u))
  assert.ok(works.length > 30, `only ${works.length} works`)
  for (const url of works) {
    const html = read(htmlFor(url))
    assert.match(html.match(/<title>([^<]*)</)[1], /Rami Kronbi/, url)
    const work = entries(html).find((e) => e.datePublished)
    assert.ok(work, `${url}: no published date`)
    assert.match(work.datePublished, /^20\d\d-\d\d-\d\d$/, url)
    assert.ok(
      work.datePublished <= work.dateModified,
      `${url}: published ${work.datePublished}, changed ${work.dateModified}`
    )
  }
})

test('each field page answers in words and says how to write to him', () => {
  const fields = urls.filter((u) => /\/topics\/./.test(u))
  assert.ok(fields.length >= 8, `only ${fields.length} fields`)
  for (const url of fields) {
    const html = read(htmlFor(url))
    const intro = html.match(/vn-topic-intro">([\s\S]*?)<\/div>/)?.[1] ?? ''
    const words = intro.replace(/<[^>]+>/g, ' ').split(/\s+/).length
    assert.ok(words > 60, `${url}: ${words} words`)
    assert.match(intro, /href="mailto:/, `${url}: no way to write to him`)
  }
})

test('every picture the sitemap names is on the site', () => {
  const PUBLIC = path.resolve(import.meta.dirname, '../public')
  const pictures = [
    ...sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g),
  ].map((m) => decodeURI(m[1]))
  assert.ok(pictures.length > 20, `only ${pictures.length} pictures`)
  for (const p of pictures)
    assert.ok(fs.existsSync(path.join(PUBLIC, p.slice(SITE.length))), p)
})

test('the IndexNow key file holds its own name', () => {
  const PUBLIC = path.resolve(import.meta.dirname, '../public')
  const keys = fs
    .readdirSync(PUBLIC)
    .filter((f) => /^[0-9a-f]{32}\.txt$/.test(f))
  assert.equal(keys.length, 1)
  assert.equal(
    fs.readFileSync(path.join(PUBLIC, keys[0]), 'utf8').trim(),
    keys[0].slice(0, 32)
  )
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
      if (u.endsWith('.xml') || u.endsWith('.txt'))
        assert.ok(exists(`${new URL(u).pathname.slice(1)}.body`), u)
      else assert.ok(exists(htmlFor(u)), `${u} has no built page`)
    }
    assert.match(text, /## Contact\n\n- Email: \S+@\S+/)
  }
)

test('llms-full.txt carries every project and write-up', () => {
  const text = read('llms-full.txt.body')
  for (const url of urls.filter((u) =>
    /\/(projects|writing|topics)\/./.test(u)
  ))
    assert.ok(text.includes(`Page: ${url}\n`), `${url} is missing`)
  assert.doesNotMatch(
    text,
    /\bundefined\b(?!-behaviour)|\[object Object\]|\]\(mailto:/
  )
})
