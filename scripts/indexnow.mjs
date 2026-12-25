#!/usr/bin/env node
// Tells the search engines behind IndexNow (Bing, which ChatGPT search and
// Copilot also read, and Yandex, Naver, Seznam) that pages changed, so they
// come back in hours instead of weeks. Google doesn't take part: it reads the
// sitemap. Run it once a change is live:
//
//   npm run indexnow                       every page in the live sitemap
//   npm run indexnow -- /about /topics     only these pages
//   npm run indexnow -- --dry              say what would be sent
//
// The key proves the site is ours: it is the name and the content of a text
// file in public/, so it isn't a secret.
import fs from 'node:fs'
import path from 'node:path'

const SITE = 'https://ramikronbi.com'
const PUBLIC = path.resolve(import.meta.dirname, '../public')
const key = fs
  .readdirSync(PUBLIC)
  .map((f) => f.match(/^([0-9a-f]{32})\.txt$/)?.[1])
  .find(Boolean)
if (!key) throw new Error('No IndexNow key file in public/')

const args = process.argv.slice(2)
const pages = args.filter((a) => a.startsWith('/'))
const get = async (url) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url} answered ${res.status}`)
  return res.text()
}
const live = [
  ...(await get(`${SITE}/sitemap.xml`)).matchAll(/<loc>([^<]+)<\/loc>/g),
].map((m) => m[1])
const urlList = pages.length ? pages.map((p) => new URL(p, SITE).href) : live

console.log(`${urlList.length} pages`)
if (args.includes('--dry')) {
  console.log(urlList.join('\n'))
} else {
  const keyLocation = `${SITE}/${key}.txt`
  if ((await get(keyLocation)).trim() !== key)
    throw new Error(`${keyLocation} isn't live yet: deploy first`)
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key,
      keyLocation,
      urlList,
    }),
  })
  console.log(`IndexNow answered ${res.status} ${res.statusText}`)
  if (!res.ok) process.exit(1)
}
