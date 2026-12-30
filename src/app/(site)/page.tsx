import type { Metadata } from 'next'
import { Suspense } from 'react'

import { SignOff } from '@/components/v2/home/sign-off'
import { JsonLd } from '@/components/v2/json-ld'
import { Awards } from '@/components/vneo/awards'
import { Builds } from '@/components/vneo/builds'
import { First } from '@/components/vneo/first'
import { Near } from '@/components/vneo/near'
import { pageMeta } from '@/components/vneo/meta'
import { Places } from '@/components/vneo/places'
import { Poster } from '@/components/vneo/poster'
import { Rooms } from '@/components/vneo/rooms'
import { Say } from '@/components/vneo/say'
import { awards } from '@/content/vneo/awards'
import { builds } from '@/content/vneo/builds'
import { experienceBoard } from '@/content/vneo/experience-board'
import { rooms } from '@/content/vneo/rooms'
import { whatIBuild } from '@/content/vneo/say'
import { vneo } from '@/content/vneo/site'
import { siteConfig } from '@/lib/site'
import '@/components/vneo/home.css'

export const metadata: Metadata = pageMeta({
  path: '/',
  title: vneo.meta.title,
  description: vneo.meta.description,
})

/**
 * The home page as a WebPage about Rami, its primary image his portrait: the
 * picture search should show for the site, in the three shapes it asks for.
 */
const portrait = (shape: string, width: number, height: number) => ({
  '@type': 'ImageObject',
  url: `${siteConfig.url}/images/vneo/rami-kronbi-${shape}.jpg`,
  width,
  height,
  caption: 'Rami Kronbi',
})
const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${siteConfig.url}/#webpage`,
  url: siteConfig.url,
  name: vneo.meta.title,
  description: vneo.meta.description,
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  about: { '@id': `${siteConfig.url}/#person` },
  primaryImageOfPage: portrait('1x1', 1200, 1200),
  image: [
    portrait('1x1', 1200, 1200),
    portrait('4x3', 1200, 900),
    portrait('16x9', 1600, 900),
  ],
}

export default function Vneo() {
  const c = vneo
  const roles = experienceBoard()
  return (
    <div className="vn-home">
      <JsonLd data={[homeJsonLd]} />
      <First copy={c.hero} />
      {/* each section hydrates as its own unit, so that the page answers between them */}
      <Suspense>
        <Say id="build" sentence={whatIBuild} title={c.build.title} />
      </Suspense>
      <Suspense>
        <Places roles={roles} />
      </Suspense>
      <Suspense>
        <Rooms copy={rooms} />
      </Suspense>
      <Suspense>
        <Awards copy={awards} />
      </Suspense>
      <Suspense>
        <Builds copy={builds} />
      </Suspense>

      {/* hello, before the way to write to me */}
      <div className="vn-hello">
        <div className="vn-poster">
          <Poster art="ahla" />
        </div>
      </div>
      <Near className="vn-signoff">
        <SignOff copy={c.signOff} warm />
      </Near>
    </div>
  )
}
