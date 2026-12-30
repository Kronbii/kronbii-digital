import { useId } from 'react'

import * as art from './drawings'
import { recolour, type Ink } from './colour'
import { SIGNATURE } from '../signature-strokes'

/*
 * One drawing, filling whatever holds it. On a tall screen the same drawing
 * stands smaller, its top and bottom colours carried on (posters.css); `tall`
 * says how small, which x stays in the middle and which edge it holds.
 */
/** A name of its own for the planet's outline: the same drawing can be on a page twice. */
const own = (svg: string, id: string) =>
  svg.replaceAll('id="g"', `id="${id}"`).replaceAll('url(#g)', `url(#${id})`)

const bare = (svg: string, without?: 'front' | 'thing') =>
  without === 'front'
    ? svg.split('<!--fg-->')[0]
    : without === 'thing'
      ? svg.replace(/<!--thing-->[\s\S]*?(<!--\/thing-->|$)/, '')
      : svg

const ARTS = {
  first: [
    () => art.first(SIGNATURE.strokes.map((s) => s.d)),
    '#16303f',
    '#0e1b19',
    [1, 800, 0],
    900,
  ],
  beirut: [art.beirut, '#f6b73c', '#1d5c74', [0.52, 720, 520], 800],
  runway: [art.runway, '#f8d9a0', '#34394f', [0.45, 800, 470], 800],
  workshop: [art.workshop, '#7c1622', '#2a0710', [0.84, 838, 0], 800],
  night: [art.night, '#101a4a', '#0c1033', [0.62, 800, 800], 800],
  medals: [art.medals, '#f4b81f', '#f4b81f', [0.5, 800, 0], 800],
  maze: [art.maze, '#ef8fa0', '#ef8fa0', [0.4, 800, 380], 800],
  ahla: [art.ahla, '#ee6a4c', '#17486b', [0.42, 800, 460], 800],
} as const
export type Art = keyof typeof ARTS

export function Poster({
  name,
  ink,
  className = '',
  label,
  view,
  without,
}: {
  name: Art
  ink: Ink
  className?: string
  label?: string
  /** another part of the drawing: x y width height */
  view?: string
  /** the drawing without what stands in it: a photograph takes the place */
  without?: 'front' | 'thing'
}) {
  const id = `p${useId().replace(/\W/g, '')}`
  const [draw, top, low, [k, x, y], high] = ARTS[name]
  const inner = `<rect x="-1500" y="-2400" width="4600" height="2402" fill="${top}"/><rect x="-1500" y="${high - 2}" width="4600" height="2400" fill="${low}"/>${bare(draw(), without)}`
  return (
    <svg
      className={`ps ps-${name} ${className}`}
      data-ps=""
      viewBox={view ?? `0 0 1600 ${high}`}
      preserveAspectRatio={`xMid${name === 'night' || name === 'first' ? 'YMax' : 'YMid'} slice`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={
        {
          '--tx': `${800 - x * k}px`,
          '--ty': `${y * (1 - k)}px`,
          '--k': k,
        } as React.CSSProperties
      }
      dangerouslySetInnerHTML={{
        __html: `<g class="ps-art">${own(recolour(inner, ink), id)}</g>`,
      }}
    />
  )
}

/** Only what stands in front, all in one tone: the shadow of the same drawing, in the same place. */
export function Shade({ name }: { name: Art }) {
  const [draw, , , [k, x, y], high] = ARTS[name]
  const id = `s${useId().replace(/\W/g, '')}`
  const front = draw().split('<!--fg-->').slice(1).join('')
  return (
    <svg
      className={`ps-shade ps-${name}`}
      viewBox={`0 0 1600 ${high}`}
      preserveAspectRatio={`xMid${name === 'night' ? 'YMax' : 'YMid'} slice`}
      aria-hidden="true"
      style={
        {
          '--tx': `${800 - x * k}px`,
          '--ty': `${y * (1 - k)}px`,
          '--k': k,
        } as React.CSSProperties
      }
      dangerouslySetInnerHTML={{
        __html: `<g class="ps-art">${own(front, id)
          .replace(/ class="[^"]*"/g, '')
          .replace(/ opacity="[^"]*"/g, ' opacity="0"')
          .replace(/#[0-9a-f]{6}\b/gi, '#000000')}</g>`,
      }}
    />
  )
}

const SMALL = art.things as (() => string)[]
export function SmallPoster({ i, ink }: { i: number; ink: Ink }) {
  return (
    <svg
      data-ps=""
      className="ps"
      viewBox="0 0 600 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: recolour(SMALL[i](), ink) }}
    />
  )
}
