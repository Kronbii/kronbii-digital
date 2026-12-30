'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

import { Optic } from '@/components/v7/optic'
import type { Award, awards } from '@/content/vneo/awards'

import { arrive } from './arrive'
import { copies } from './pictures'
import { Opening } from './poster'
import { Eye } from './go'
import './awards.css'

/*
 * The awards: the place each one took, set large, what it was and which work
 * won it, every line opening that work; beside them the photograph with the
 * trophy, fading into the page the way the first screen does.
 */

const external = (href: string) => /^https?:\/\//.test(href)

function Line({ a }: { a: Award }) {
  const inner = (
    <>
      <b className="vn-aw-place fx">{a.place}</b>
      <span className="vn-aw-what">
        <strong>{a.what}</strong>
        <span>
          {a.forWhat} <i aria-hidden="true">·</i> <time>{a.year}</time>
        </span>
      </span>
      {a.href ? <Eye way={external(a.href) ? 'out' : 'right'} /> : null}
    </>
  )
  return (
    <li>
      {!a.href ? (
        <div className="vn-aw-line">{inner}</div>
      ) : external(a.href) ? (
        <a
          className="vn-aw-line vn-has-eye"
          href={a.href}
          target="_blank"
          rel="noopener"
        >
          {inner}
        </a>
      ) : (
        <Link className="vn-aw-line vn-has-eye" href={a.href}>
          {inner}
        </Link>
      )}
    </li>
  )
}

export function Awards({ copy: c }: { copy: typeof awards }) {
  const root = useRef<HTMLElement>(null)

  // once, on first sight: the photograph up out of its colour split, then the places one after another
  useEffect(
    () =>
      arrive(
        root.current!,
        [
          { who: '.vn-aw-pic', takes: 2 },
          { who: '.vn-aw-place', at: 0.3, every: 0.18, y: 12, blur: 8 },
          { who: '.vn-aw-what', at: 0.5, every: 0.18, y: 8 },
        ],
        { mark: '.vn-aw-body', margin: '-25%' }
      ),
    []
  )

  return (
    <section
      ref={root}
      id="awards"
      className="vn-aw"
      aria-labelledby="awards-h"
    >
      <Opening art="medals" title={c.title} hot={c.hot} id="awards-h" />
      <div className="vn-aw-body">
        <figure className="vn-aw-fig">
          <div className="vn-aw-pic">
            <Optic
              className="vn-aw-fill"
              src={c.photo.src}
              {...copies(c.photo.src, '44vw')}
              position="52% 40%"
            />
            <span className="v7-vh">{c.photo.alt}</span>
          </div>
          <figcaption>{c.photo.caption}</figcaption>
        </figure>
        <ul className="vn-aw-list">
          {c.list.map((a) => (
            <Line key={a.what} a={a} />
          ))}
        </ul>
      </div>
      <figure className="vn-aw-shelf">
        <Image
          src={c.shelf.src}
          alt={c.shelf.alt}
          width={c.shelf.width}
          height={c.shelf.height}
          sizes="100vw"
        />
        <figcaption>{c.shelf.caption}</figcaption>
      </figure>
    </section>
  )
}
