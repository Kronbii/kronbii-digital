/**
 * What every page needs in the browser: the bar, the menu, the footer, and where
 * links lead. Nothing else is imported here, so the bar does not bring the project
 * records and every article's text with it; components that run in the browser take
 * their words from here, or are handed them by the page (site.ts re-exports these).
 */

import { siteConfig } from '@/lib/site'

/** Vneo is the site: its pages live at the root. */
export const VN = ''
/** The home page, as a link target. */
export const HOME = '/'

/** Writing opens inside Vneo, with a way back. */
export const writingHref = (slug: string) => `${VN}/writing/${slug}`
export const vneoChrome = {
  brand: 'Rami Kronbi',
  skip: 'Skip to content',
  nav: [
    { label: 'Experience', href: `${HOME}#experience` },
    { label: 'Community', href: `${HOME}#community` },
    { label: 'Projects', href: `${VN}/projects` },
    { label: 'Writing', href: `${VN}/writing` },
    { label: 'About', href: `${VN}/about` },
    { label: 'Contact', href: `${HOME}#sign-off` },
  ],
  /** The burger that holds the nav on a phone. */
  menu: { open: 'Menu', close: 'Close the menu' },
  /** The light and dark toggle (theme.tsx): what a press gives. */
  theme: {
    light: 'Switch to the light look',
    dark: 'Switch to the dark look',
    tag: { light: 'Light', dark: 'Dark' },
  },
  /** The music toggle in the top bar (sound.tsx). */
  sound: {
    on: 'Play the music',
    off: 'Stop the music',
    /** The caption that slides out beside the bars: once when the music starts, and on hover or focus. */
    started: {
      touch: 'Sound on · tap to mute',
      mouse: 'Sound on · click to mute',
    },
    stopped: 'Sound off',
    mute: 'Mute',
    play: 'Play music',
  },
  footer: {
    links: [
      { label: 'Projects', href: '/projects' },
      { label: 'Writing', href: '/writing' },
      { label: 'Topics', href: '/topics' },
      { label: 'About', href: '/about' },
    ],
    copyright: `© 2026 ${siteConfig.name} · ${siteConfig.location}`,
  },
}
