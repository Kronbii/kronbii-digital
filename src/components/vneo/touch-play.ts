'use client'

import { useEffect, type RefObject } from 'react'

import { playIn, restIn } from './play'

/**
 * With no pointer to hover with, the card crossing the middle of the screen
 * comes to colour and plays, and only that one. `key` re-watches a list whose
 * cards change (a filter).
 */
export function useTouchPlay(
  list: RefObject<HTMLElement | null>,
  key?: string
) {
  useEffect(() => {
    const el = list.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) =>
          (e.isIntersecting ? playIn : restIn)(e.target as HTMLElement)
        ),
      { rootMargin: '-42% 0px -42% 0px' }
    )
    el.querySelectorAll<HTMLElement>(':scope > li:not([data-lead])').forEach(
      (li) => io.observe(li)
    )
    return () => io.disconnect()
  }, [list, key])
}
