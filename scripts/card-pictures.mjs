#!/usr/bin/env node
/**
 * The project cards' pictures: for each one listed in
 * src/content/vneo/card-pictures.json, small copies the size a card is drawn
 * (AVIF, and WebP for a browser without it) in public/images/cards/, and a
 * preview of a few hundred bytes that stands in the page itself, so a card is
 * never empty while its picture is on its way.
 *
 *   node scripts/card-pictures.mjs          all of them
 *   node scripts/card-pictures.mjs <slug>…  some
 *
 * To change a picture, change its `from`, give it a new `name`, and run this.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const list = path.join(root, 'src/content/vneo/card-pictures.json')
const out = path.join(root, 'public/images/cards')

const cards = JSON.parse(await readFile(list, 'utf8'))
const only = process.argv.slice(2)
await mkdir(out, { recursive: true })

let all = 0
for (const [slug, c] of Object.entries(cards)) {
  if (only.length && !only.includes(slug)) continue
  const file = path.join(root, 'public', c.from)
  const { width, height } = await sharp(file).metadata()
  // a card is a third of the page; the first one on the home page is two
  const want = c.lead ? [480, 880, 1400] : [480, 880]
  const widths = [...new Set(want.map((w) => Math.min(w, width)))]
  const name = c.name ?? slug
  for (const w of widths) {
    const im = sharp(file).resize(w)
    const a = await im
      .clone()
      .avif({ quality: 52, effort: 6 })
      .toFile(path.join(out, `${name}-${w}.avif`))
    await im
      .clone()
      .webp({ quality: 74, effort: 6 })
      .toFile(path.join(out, `${name}-${w}.webp`))
    all += a.size
    console.log(
      `${(a.size / 1000).toFixed(0).padStart(4)} KB  ${name}-${w}.avif`
    )
  }
  const tiny = await sharp(file)
    .resize(20)
    .blur(0.6)
    .webp({ quality: 40 })
    .toBuffer()
  cards[slug] = {
    ...c,
    widths,
    size: [width, height],
    preview: `data:image/webp;base64,${tiny.toString('base64')}`,
  }
}
await writeFile(list, `${JSON.stringify(cards, null, 2)}\n`)
console.log(`${(all / 1000).toFixed(0)} KB of AVIF in all`)
