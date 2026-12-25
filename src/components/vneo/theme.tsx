'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

import { vneoChrome } from '@/content/vneo/chrome'

/*
 * Light and dark. Dark is the site's own; light is a soft sage grey, never
 * white (theme.css). The choice is the visitor's, kept on their device and set
 * on <html> before the first paint by THEME_SCRIPT. The new look opens out of
 * the button in a square, the shape of every control.
 */

const KEY = 'vn-theme'
type Theme = 'dark' | 'light'

/** Runs before anything is painted, so a page never flashes the other look. */
export const THEME_SCRIPT = `try{if(localStorage.getItem('${KEY}')==='light')document.documentElement.dataset.theme='light'}catch(e){}`

/** The phone's own bar, in the page's colour. */
function tintBar() {
  const page = getComputedStyle(document.documentElement)
    .getPropertyValue('--page')
    .trim()
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', page)
}

const listeners = new Set<() => void>()
const read = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'

function put(t: Theme) {
  const root = document.documentElement
  if (t === 'light') root.dataset.theme = 'light'
  else delete root.dataset.theme
  try {
    localStorage.setItem(KEY, t)
  } catch {}
  tintBar()
  // the sign-off's shader reads its colour again
  window.dispatchEvent(new Event('v3-theme'))
  listeners.forEach((l) => l())
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    read,
    () => 'dark' as Theme
  )
  // where the page was made in the browser instead (a wrong address), the script never ran
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === 'light' && read() !== 'light')
        put('light')
    } catch {}
    tintBar()
  }, [])
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  const flip = (e: React.MouseEvent<HTMLButtonElement>) => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !document.startViewTransition) return put(next)
    const b = e.currentTarget.getBoundingClientRect()
    const root = document.documentElement
    root.style.setProperty('--flip-x', `${b.left + b.width / 2}px`)
    root.style.setProperty('--flip-y', `${b.top + b.height / 2}px`)
    root.dataset.flip = ''
    const done = () => delete root.dataset.flip
    document
      .startViewTransition(() => flushSync(() => put(next)))
      .finished.then(done, done)
  }

  return (
    <button
      type="button"
      className="vn-icon vn-theme"
      onClick={flip}
      aria-label={vneoChrome.theme[next]}
      data-lock={vneoChrome.theme.tag[next]}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <g className="vn-theme-sun">
          <circle cx="10" cy="10" r="3.4" />
          <path d="M10 2.2v1.9M10 15.9v1.9M2.2 10h1.9M15.9 10h1.9M4.5 4.5l1.3 1.3M14.2 14.2l1.3 1.3M4.5 15.5l1.3-1.3M14.2 5.8l1.3-1.3" />
        </g>
        <path
          className="vn-theme-moon"
          d="M16.2 11.9A6.6 6.6 0 0 1 8.1 3.8a6.6 6.6 0 1 0 8.1 8.1Z"
        />
      </svg>
    </button>
  )
}
