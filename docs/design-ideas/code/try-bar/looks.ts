'use client'

import { useSyncExternalStore } from 'react'

/*
 * What is being tried on the real pages (development only): the first screen,
 * and the sentence on About and home.
 * Kept in this browser; `?home=mist` in the address wins.
 */

export interface Looks {
  home: string
  about: string
}
const KEY = 'vn-looks-3'
const START: Looks = { home: 'mist', about: 'focus' }

let looks: Looks | null = null
const heard = new Set<() => void>()

function read(): Looks {
  if (looks) return looks
  let kept = {}
  try {
    kept = JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {}
  const asked: Record<string, string> = {}
  new URLSearchParams(location.search).forEach((v, k) => {
    if (k in START) asked[k] = v
  })
  return (looks = { ...START, ...kept, ...asked })
}

export function pick(part: Partial<Looks>) {
  looks = { ...read(), ...part }
  try {
    localStorage.setItem(KEY, JSON.stringify(looks))
  } catch {}
  heard.forEach((f) => f())
  // so a choice can be read from the dev server's own log
  fetch(
    `/__look?${new URLSearchParams({ ...looks } as Record<string, string>)}`
  ).catch(() => {})
}

const listen = (f: () => void) => {
  heard.add(f)
  return () => heard.delete(f)
}
export const useLooks = () => useSyncExternalStore(listen, read, () => START)
