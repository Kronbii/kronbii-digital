/*
 * The picture people see when the site is shared (public/images/vneo/rami-kronbi-cedar.jpg):
 * the first screen without anybody in it. It is drawn inside the running site, so its colours,
 * its type and the signature are the site's own. Needs the dev server on :3100 and Playwright.
 *   node docs/design-ideas/tools/share-card/card.js <path to playwright> <out.png>
 */
const path = require('path')
const [, , pw, out, port = '3100'] = process.argv
const { chromium } = require(pw)

const card = `
<style>
  .card { position: fixed; inset: 0; z-index: 9999; width: 1200px; height: 630px; overflow: hidden; background: var(--bg); color: var(--ink);
    --w: 940px; --at: 410px; --fog: color-mix(in oklab, var(--sage) 25%, var(--bg)); font-family: var(--font-v7-display); }
  .card > * { position: absolute; }
  .fog { inset: -20% -10% -10%; background: radial-gradient(56% 62% at 66% 52%, var(--fog) 20%, color-mix(in oklab, var(--fog) 60%, transparent) 60%, transparent 100%); }
  .far, .near { left: var(--at); top: -108px; width: var(--w); height: calc(var(--w) * 1.031); }
  .far { opacity: 0.2; }
  .sign { left: 70px; top: 74px; width: 1040px; }
  .sign svg { display: block; width: 100%; height: auto; overflow: visible; fill: currentColor; }
  .floor { inset: auto 0 0; height: 24%; background: linear-gradient(transparent, var(--bg)); }
  .name { left: 72px; bottom: 142px; font-size: 80px; font-weight: 700; letter-spacing: -0.035em; line-height: 0.95; white-space: nowrap; }
  .what { left: 75px; bottom: 54px; font-size: 32px; font-weight: 550; letter-spacing: -0.015em; line-height: 1.2; }
</style>
<div class="card">
  <div class="fog"></div>
  <img class="far" src="/__card/far.webp">
  <div class="sign"></div>
  <img class="near" src="/__card/cedar.webp">
  <div class="floor"></div>
  <div class="name">Rami Kronbi</div>
  <div class="what">Robotics, vision &amp; embedded<br>systems engineer</div>
</div>`

;(async () => {
  const b = await chromium.launch({ args: ['--renderer-process-limit=1'] })
  const p = await b.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
  })
  await p.route('**/__card/*', (r) =>
    r.fulfill({ path: path.join(__dirname, path.basename(r.request().url())) })
  )
  await p.goto(`http://localhost:${port}/`, { waitUntil: 'load' })
  await p.evaluate((html) => {
    // over the page, in a sheet of its own that has the page's names, so its tokens and fonts apply
    const page = document.querySelector('[data-vneo]')
    const sheet = page.cloneNode(false)
    sheet.innerHTML = html
    const signature = page.querySelector('.vn-sign svg').cloneNode(true)
    signature.querySelectorAll('mask').forEach((m) => m.remove())
    signature.querySelectorAll('path').forEach((d) => d.removeAttribute('mask'))
    sheet.querySelector('.sign').append(signature)
    document.body.append(sheet)
  }, card)
  await p.addStyleTag({ content: 'nextjs-portal{display:none!important}' })
  await p.waitForFunction(
    () =>
      [...document.querySelectorAll('.card img')].every((i) => i.naturalWidth),
    null,
    { timeout: 8000 }
  )
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(400)
  await p.screenshot({ path: out })
  await b.close()
})()
