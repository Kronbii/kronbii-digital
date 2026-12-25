'use client'

import type { ReactNode } from 'react'

import { useLooks, type Looks } from './looks'

/** Shows the one being tried; each is already drawn by the server. */
export function Switch({
  of,
  now,
  tries,
}: {
  of: keyof Looks
  now: ReactNode
  tries: Record<string, ReactNode>
}) {
  const id = useLooks()[of]
  return <>{tries[id] ?? now}</>
}
