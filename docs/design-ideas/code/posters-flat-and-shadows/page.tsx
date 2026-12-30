/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react'

import { SignOff } from '@/components/v2/home/sign-off'
import { Awards } from '@/components/vneo/awards'
import { Builds } from '@/components/vneo/builds'
import { Places } from '@/components/vneo/places'
import { Rooms } from '@/components/vneo/rooms'
import { Say } from '@/components/vneo/say'
import { awards } from '@/content/vneo/awards'
import { builds } from '@/content/vneo/builds'
import { experienceBoard } from '@/content/vneo/experience-board'
import { rooms } from '@/content/vneo/rooms'
import { whatIBuild } from '@/content/vneo/say'
import { vneo } from '@/content/vneo/site'

import { Poster, Shade, type Art } from '../posters/poster'

import { Calm, Thread } from './calm'
import { CALM, type CalmKind } from './kinds'
import { First, type FirstKind } from './firsts'
import { Sun, type SunKind } from './window'
import './brand.css'
import './window.css'

export type PhotoKind = 'whole' | 'framed' | 'shaped'

/** The posters as they were drawn first, or the serious edition (from-zero/posters-serious). */
export type Edition = 'flat' | 'serious'

const AHLA = 'Ahla, hello in Arabic, sailing at sunset'
/** One print of the serious edition; an upright screen has its own. */
function Print({ art }: { art: Art }) {
  const at = `/images/vneo/posters/serious/${art}`
  return (
    <picture className="bp-print">
      <source media="(max-aspect-ratio: 9/10)" srcSet={`${at}-tall.webp`} />
      <img
        src={`${at}-1600.webp`}
        srcSet={`${at}-1600.webp 1600w, ${at}-2400.webp 2400w`}
        sizes="100vw"
        alt={art === 'ahla' ? AHLA : ''}
        loading="lazy"
        decoding="async"
      />
    </picture>
  )
}

/** A poster in the brand's colours; with `dawn` it is its own shadow first (window.tsx). */
function Open({
  art,
  dawn,
  edition,
  children,
}: {
  art: Art
  dawn?: boolean
  edition: Edition
  children?: ReactNode
}) {
  const poster = (
    <div
      className={`bp-open bp-${art} ${dawn ? 'sun-wall' : ''}`}
      data-dawn={dawn ? art : undefined}
      data-shade={dawn ? 'poster' : undefined}
    >
      {dawn ? <Shade name={art} /> : null}
      {edition === 'serious' ? (
        <Print art={art} />
      ) : (
        <Poster
          name={art}
          ink="brand"
          label={art === 'ahla' ? AHLA : undefined}
        />
      )}
      {dawn ? null : children}
    </div>
  )
  if (!dawn) return poster
  return (
    <div className="bp-stage">
      {poster}
      {/* over the light, so that the heading is whole from the start */}
      {children ? <div className="bp-over">{children}</div> : null}
    </div>
  )
}

/** A poster with the part's heading on it; then the part, on the site's own ground. */
function Part({
  art,
  sun,
  edition,
  a,
  hot,
  b,
  children,
}: {
  art: Art
  sun: SunKind
  edition: Edition
  a: string
  hot: string
  b: string
  children: ReactNode
}) {
  return (
    <div className="bp-part" id={`part-${art}`}>
      <Open
        art={art}
        edition={edition}
        dawn={sun === 'first' || sun === 'both'}
      >
        <h2>
          {a}
          <em>{hot}</em>
          {b}
        </h2>
      </Open>
      {sun === 'inside' || sun === 'both' ? (
        <div className="sun-wall">{children}</div>
      ) : (
        children
      )}
    </div>
  )
}

export function BrandPage({
  first,
  photo,
  sun = 'none',
  edition = 'flat',
}: {
  first: FirstKind | CalmKind
  photo: PhotoKind
  sun?: SunKind
  edition?: Edition
}) {
  const parts = (
    <>
      <Part
        art="beirut"
        sun={sun}
        edition={edition}
        a="Where I "
        hot="work"
        b="."
      >
        <Places roles={experienceBoard()} />
      </Part>
      <Part
        art="night"
        sun={sun}
        edition={edition}
        a="In the "
        hot="community"
        b="."
      >
        <Rooms copy={rooms} />
      </Part>
      <Part
        art="medals"
        sun={sun}
        edition={edition}
        a="Won along the "
        hot="way"
        b="."
      >
        <Awards copy={awards} />
        <figure className="bp-cups">
          <img
            src="/images/authority/awards/trophies-shelf.jpg"
            alt="A shelf of trophies in the university’s robotics lab."
            loading="lazy"
          />
          <figcaption>From the competitions I won at university.</figcaption>
        </figure>
      </Part>
      <Part
        art="workshop"
        sun={sun}
        edition={edition}
        a="Things I "
        hot="build"
        b="."
      >
        <Builds copy={builds} />
      </Part>
      <Open
        art="ahla"
        edition={edition}
        dawn={sun === 'first' || sun === 'both'}
      />
    </>
  )
  return (
    <div
      className="bp"
      data-photo={photo}
      data-posters={edition}
      data-sun={sun === 'both' ? 'first inside' : sun}
    >
      {(CALM as readonly string[]).includes(first) ? (
        <Calm kind={first as CalmKind} />
      ) : (
        <First kind={first as FirstKind} />
      )}
      <Say id="build" sentence={whatIBuild} title={vneo.build.title} />
      {sun === 'all' ? <div className="sun-wall">{parts}</div> : parts}
      <SignOff copy={vneo.signOff} warm />
      {first === 'line' ? <Thread /> : null}
      {sun === 'none' ? null : <Sun key={sun} kind={sun} />}
    </div>
  )
}
