'use client'

import { useEffect, useRef, type ReactNode } from 'react'

import { arrive, type Arrival } from './arrive'

const MARK: Arrival[] = [
  { who: '.vn-rule', takes: 2, drawn: true },
  { who: '.vn-sc' },
]
const TITLE: Arrival[] = [
  ...MARK,
  { who: 'h2', at: 0.2, every: 0.12, takes: 1.3, y: 18, words: true },
  { who: '.vn-slate-extra', at: 1.1, y: 12 },
]

/*
 * A section opens like a shot (v4's slate): its scene number comes up, a
 * rule draws across, and the title rises word by word out of a mask, its one
 * human word in the accent. Once, on first sight; under reduced motion the
 * slate is simply there.
 */
export function Slate({
  no,
  label,
  title,
  hot,
  id,
  children,
}: {
  no: number
  label: string
  title: string
  hot: string
  id: string
  children?: ReactNode
}) {
  const root = useRef<HTMLElement>(null)
  const sc = `SC ${String(no).padStart(2, '0')}`

  useEffect(() => arrive(root.current!, TITLE), [])

  const [a, b] = title.split(hot)
  return (
    <header ref={root} className="vn-slate">
      <div className="vn-slate-meta" aria-hidden="true">
        <span className="vn-sc">{sc}</span>
        <span className="vn-slate-label">{label}</span>
        <span className="vn-rule" />
      </div>
      <h2 id={id} data-lens="" suppressHydrationWarning>
        {a}
        <em>{hot}</em>
        {b}
      </h2>
      {children ? <div className="vn-slate-extra">{children}</div> : null}
    </header>
  )
}

/**
 * Just the slate's mark, for a section that brings its own heading: the scene
 * number comes up and the rule draws across, once, on first sight.
 */
export function SlateMark({ no, label }: { no: number; label: string }) {
  const root = useRef<HTMLDivElement>(null)
  const sc = `SC ${String(no).padStart(2, '0')}`

  useEffect(() => arrive(root.current!, MARK), [])

  return (
    <div ref={root} className="vn-slate-meta" aria-hidden="true">
      <span className="vn-sc">{sc}</span>
      <span className="vn-slate-label">{label}</span>
      <span className="vn-rule" />
    </div>
  )
}
