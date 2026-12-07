import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { notFoundMeta } from '@/components/vneo/meta'

/*
 * Every address no other page matches lands here and shows the site's
 * not-found page (../not-found.tsx) inside the site's layout, with a 404,
 * instead of the framework's bare one. The metadata repeats the not-found
 * page's, so the tab keeps its title once the page has loaded.
 */
export const metadata: Metadata = notFoundMeta

export default function Missing() {
  notFound()
}
