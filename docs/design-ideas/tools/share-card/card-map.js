/*
 * The picture people see when the site is shared (public/images/vneo/rami-kronbi-share-map.jpg):
 * the first screen, set for a card. It is drawn inside the running site, so its colours,
 * its type and the signature are the site's own. Needs the dev server on :3100 and Playwright.
 *   node docs/design-ideas/tools/share-card/card-map.js <path to playwright> <out.jpg>
 * (card.js made the one before it, with the cedar.)
 */
const [, , pw, out, port = '3100'] = process.argv
const { chromium } = require(pw)

const css = `
  .card { position: fixed; inset: 0; z-index: 9999; width: 1200px; height: 630px; overflow: hidden; background: var(--bg); color: var(--ink); font-family: var(--font-v7-display); }
  [data-vneo] .card svg.vn-first-map { display: block !important; left: 50%; top: 42%; width: 960px; }
  .card p { position: absolute; left: 120px; bottom: 58px; margin: 0; font-size: 34px; font-weight: 520; letter-spacing: -0.015em; }
  /* small in a chat: the words larger than on the page */
  [data-vneo] .card :is(.vn-first-motto, .vn-first-gap) { font-size: 226px; }
  [data-vneo] .card .vn-first-gap { stroke-width: 90; }
  nextjs-portal { display: none !important; }`

;(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome',
    args: ['--renderer-process-limit=1'],
  })
  const p = await b.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  await p.goto(`http://localhost:${port}/`, { waitUntil: 'load' })
  await p.addStyleTag({ content: css })
  await p.evaluate(() => {
    // over the page, in a sheet of its own that has the page's names, so its tokens and fonts apply
    const page = document.querySelector('[data-vneo]')
    const sheet = page.cloneNode(false)
    const card = document.createElement('div')
    card.className = 'card'
    card.append(
      page.querySelector('.vn-first-map').cloneNode(true),
      page.querySelector('.vn-first-does').textContent
        ? Object.assign(document.createElement('p'), {
            textContent: page.querySelector('.vn-first-does').textContent,
          })
        : ''
    )
    sheet.append(card)
    document.body.append(sheet)
  })
  await p.waitForTimeout(600)
  await p.screenshot({ path: out, type: 'jpeg', quality: 90 })
  await b.close()
})()
