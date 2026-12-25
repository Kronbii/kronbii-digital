'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { HOME, vneoChrome } from '@/content/vneo/chrome'

import { Go } from './go'

/*
 * The top bar's links, the one you are at underlined: the page you are on, or
 * on the home page the section in the middle of the screen. The last of them,
 * Contact, is what a visitor who is convinced looks for, so it is a button.
 */
export function Nav() {
  const path = usePathname()
  const [section, setSection] = useState<string | null>(null)
  const links = vneoChrome.nav.slice(0, -1)
  const contact = vneoChrome.nav[vneoChrome.nav.length - 1]

  useEffect(() => {
    if (path !== HOME) return
    const ids = links
      .map((n) => n.href.split('#')[1])
      .filter(Boolean)
      // the projects have a page of their own; on the home page their section counts
      .concat('work')
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          const id = e.target.id
          setSection((now) => (e.isIntersecting ? id : now === id ? null : now))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => {
      io.disconnect()
      setSection(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path])

  const here = (href: string): 'page' | 'true' | undefined => {
    const [page, id] = href.split('#')
    if (path === HOME) {
      if (id ? id === section : page === '/projects' && section === 'work')
        return 'true'
      return undefined
    }
    if (id) return undefined
    return path === page || path.startsWith(`${page}/`) ? 'page' : undefined
  }

  return (
    <nav className="v7-nav" aria-label="Primary">
      {links.map((n) => (
        <Link key={n.href} href={n.href} aria-current={here(n.href)}>
          {n.label}
        </Link>
      ))}
      <Go href={contact.href} kind="side" way={null} className="vn-nav-go">
        {contact.label}
      </Go>
    </nav>
  )
}
