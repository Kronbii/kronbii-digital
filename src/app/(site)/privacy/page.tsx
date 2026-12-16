import type { Metadata } from 'next'

import { BackButton } from '@/components/vneo/back'
import { pageMeta } from '@/components/vneo/meta'
import { HOME } from '@/content/vneo/site'
import { siteConfig } from '@/lib/site'

/*
 * The privacy page Google's sign-in screen links to, for the apps Rami builds
 * for himself. It names no app and no address on purpose: those apps keep no
 * pages online, and this page shouldn't point anyone at them. So it is not
 * indexed, and nothing on the site links here (no sitemap, menu or footer).
 * Keep it true to the organiser's code: the Google sign-in, the laptop-only
 * calendar keys, and what assistants can read.
 */

export const metadata: Metadata = {
  ...pageMeta({
    path: '/privacy',
    title: 'Privacy — Rami Kronbi',
    description:
      'What the apps I build for myself do with a Google account signed in to them.',
  }),
  robots: { index: false, follow: true },
}

export default function PrivacyPage() {
  return (
    <article className="vn-article">
      <div className="vn-backbar">
        <BackButton fallback={HOME} />
      </div>
      <header className="vn-article-head">
        <h1 data-lens="">Privacy</h1>
        <p className="vn-article-dek">
          I build a few apps for my own use, like the organiser I keep my tasks,
          meetings and calendar in. One person uses them: me. They aren&rsquo;t
          offered to anyone else, and nobody else can sign in.
        </p>
      </header>
      <div className="vn-article-body">
        <h2>Signing in with Google</h2>
        <p>
          When I connect an assistant to my organiser, I sign in with Google.
          The app asks Google only for my email address, to check that it is me,
          and keeps the account&rsquo;s id so that only that one account can get
          in.
        </p>
        <p>
          It keeps a record of each sign-in and each turned-away attempt: when
          it happened, the rough place, the device and the network address. That
          record is for me, so I can see what connected and disconnect anything
          I don&rsquo;t recognise.
        </p>

        <h2>Google Calendar</h2>
        <p>
          On my laptop, the organiser can connect my Google calendars so I can
          see them beside my meetings. On my personal calendar it can also add,
          move, rename and delete events, and it does that only when I do it in
          the app. My work calendar it only reads.
        </p>

        <h2>What it keeps</h2>
        <p>
          One sign-in key for each connected calendar, encrypted, in the
          database on my laptop. The key never leaves the laptop.
        </p>
        <p>
          No events: they are read from Google each time I open the week. When I
          write notes on an event, its name, time and people are copied into
          that meeting, so the notes keep their context.
        </p>

        <h2>Who sees it</h2>
        <p>
          Only me. Nothing is sold, shared or used for ads. The AI assistants I
          connect to my organiser don&rsquo;t get my Google calendars.
        </p>

        <h2>Removing it</h2>
        <p>
          Disconnecting a calendar in the app deletes its key and tells Google
          to drop it. The access can also be removed at{' '}
          <a href="https://myaccount.google.com/permissions">
            myaccount.google.com/permissions
          </a>
          .
        </p>
        <p>
          Questions:{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
      </div>
    </article>
  )
}
