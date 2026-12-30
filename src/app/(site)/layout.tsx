import {
  Bricolage_Grotesque,
  Newsreader,
  Spline_Sans,
  Spline_Sans_Mono,
} from 'next/font/google'
import Link from 'next/link'

import '@/components/v6/scenes.css'
import '@/components/v7/v7.css'
import { NavTrail } from '@/components/vneo/back'
import { Cursor } from '@/components/vneo/cursor'
import { RaMark } from '@/components/vneo/emblem'
import { FRINGE } from '@/components/vneo/fringe'
import { Lens } from '@/components/vneo/lens'
import { Menu } from '@/components/vneo/menu'
import { Sound } from '@/components/vneo/sound'
import { Nav } from '@/components/vneo/nav'
import { Retry } from '@/components/vneo/retry'
import { THEME_SCRIPT, ThemeToggle } from '@/components/vneo/theme'
import '@/components/vneo/go.css'
import '@/components/vneo/cursor.css'
import '@/components/vneo/vneo.css'
import '@/components/vneo/theme.css'
import '@/components/vneo/fringe.css'
import { HOME, vneoChrome } from '@/content/vneo/site'

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-v7-display',
  axes: ['opsz'],
})
const serif = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-v7-serif',
  style: ['italic'],
  // its first words are below the fold: no preload, so the first screen's downloads go first
  preload: false,
})
const mono = Spline_Sans_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-v7-mono',
  preload: false,
})

/** The face of the controls: the mono's own sibling (go.css). */
const ui = Spline_Sans({
  subsets: ['latin'],
  // the one weight labels use: a third of the variable file
  weight: '500',
  display: 'swap',
  variable: '--font-vn-ui',
})

/**
 * The site (Vneo): v7's Sage system (data-v7) carrying what every version
 * contributed (data-vneo), around every page at the root.
 */
export default function VneoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      data-v7=""
      data-vneo=""
      data-fringe={FRINGE ? undefined : 'off'}
      data-lenis-prevent=""
      className={`${display.variable} ${serif.variable} ${mono.variable} ${ui.variable}`}
    >
      {/* here rather than in the root's viewport, which writes it again on every page change */}
      <meta name="theme-color" content="#191914" />
      {/* the look the visitor picked, before anything is painted */}
      <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      <a className="v7-skip" href="#v7-main">
        {vneoChrome.skip}
      </a>
      <header className="v7-top">
        <Link
          href={HOME}
          className="v7-brand vn-brand"
          aria-label={`${vneoChrome.brand}, home`}
        >
          <RaMark />
        </Link>
        <Nav />
        <ThemeToggle />
        <Sound />
        <Menu />
      </header>
      <main id="v7-main">{children}</main>
      <footer className="v7-footer">
        <nav className="vn-footer-nav" aria-label="Site">
          {vneoChrome.footer.links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <p>{vneoChrome.footer.copyright}</p>
      </footer>
      <NavTrail />
      <Retry />
      {FRINGE ? <Lens /> : null}
      <Cursor />
    </div>
  )
}
