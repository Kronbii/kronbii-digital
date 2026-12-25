import type { Metadata } from 'next'
import Link from 'next/link'

import { JsonLd } from '@/components/v2/json-ld'
import { liveCrumbs } from '@/components/v2/schema'
import { AimShot } from '@/components/vneo/aim'
import { BackButton } from '@/components/vneo/back'
import { CalmShot } from '@/components/vneo/calm'
import { pageMeta } from '@/components/vneo/meta'
import { Say } from '@/components/vneo/say'
import { about, type AboutEntry } from '@/content/vneo/about'
import { whoIAm } from '@/content/vneo/say'
import { HOME } from '@/content/vneo/site'
import { siteConfig } from '@/lib/site'
import { Arrow, Go } from '@/components/vneo/go'
import '@/components/vneo/about.css'

export const metadata: Metadata = pageMeta({
  path: '/about',
  title: 'About Rami Kronbi — robotics & computer vision engineer in Beirut',
  description: about.description,
})

const PERSON = `${siteConfig.url}/#person`
const RHU = {
  '@type': 'EducationalOrganization',
  name: siteConfig.education.name,
  url: siteConfig.education.url,
}
const section = (id: string) =>
  about.sections.find((s) => s.id === id)?.entries ?? []
/** "2023", "2025 – 2026": the year it starts. */
const year = (e: AboutEntry) => e.when.match(/\d{4}/)?.[0]

/** The page is Rami's profile: the site's Person, with the record this page lists. */
const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${siteConfig.url}/about#page`,
  url: `${siteConfig.url}/about`,
  name: `${about.title} — ${siteConfig.name}`,
  description: about.description,
  isPartOf: { '@id': `${siteConfig.url}/#website` },
  mainEntity: {
    '@type': 'Person',
    '@id': PERSON,
    name: siteConfig.name,
    url: siteConfig.url,
    alumniOf: RHU,
    hasOccupation: [
      {
        '@type': 'Occupation',
        name: 'Embedded Systems & Vision Engineer',
        description:
          'At Oreyeon, since 2024: real-time vision for airport runway safety.',
      },
      {
        '@type': 'Occupation',
        name: 'Research and development engineer',
        description:
          'At CNRS-L, the National Council for Scientific Research, Lebanon: data analysis, embedded, vision and surveying projects.',
      },
      {
        '@type': 'Occupation',
        name: 'Engineer',
        description:
          'At Chronos, since 2026: an engineering lab and startup incubator in Lebanon.',
      },
      {
        '@type': 'Occupation',
        name: 'Lab assistant and teaching assistant',
        description: 'At Rafik Hariri University, 2022 – 2025.',
      },
      {
        '@type': 'Occupation',
        name: 'Technical mentor',
        description: 'INJAZ Al-Arab Company Program, 2026.',
      },
    ],
    hasCredential: [
      ...section('education').map((e) => ({
        '@type': 'EducationalOccupationalCredential',
        name: e.what,
        credentialCategory: 'degree',
        recognizedBy: RHU,
      })),
      ...section('certificates')
        .filter((e) => !/^short courses/i.test(e.what))
        .map((e) => ({
          '@type': 'EducationalOccupationalCredential',
          name: e.what,
          credentialCategory: 'certificate',
          ...(e.where
            ? { recognizedBy: { '@type': 'Organization', name: e.where } }
            : {}),
          ...(year(e) ? { dateCreated: year(e) } : {}),
        })),
    ],
    award: section('awards').map((e) =>
      year(e) ? `${e.what} (${year(e)})` : e.what
    ),
  },
}

const external = (href: string) => /^https?:\/\//.test(href)

export default function VneoAbout() {
  return (
    <>
      <JsonLd
        data={[
          profileJsonLd,
          liveCrumbs([
            { label: 'Home', href: '/' },
            { label: about.title, href: '/about' },
          ]),
        ]}
      />
      <section className="v7-index vn-index vn-about">
        <div className="vn-backbar">
          <BackButton fallback={HOME} label="Back" />
          <nav className="v7-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href={HOME}>Home</Link>
              </li>
              <li aria-current="page">{about.title}</li>
            </ol>
          </nav>
        </div>
        <Say
          page
          title={about.title}
          sentence={whoIAm}
          foot={
            <Go href="/ramikronbi-2026.pdf" kind="main">
              My CV (PDF)
            </Go>
          }
        />
        <nav className="vn-tabs vn-ab-jump" aria-label="On this page">
          {about.sections.map((s) => (
            <a key={s.id} href={`#about-${s.id}`}>
              {s.title}
            </a>
          ))}
        </nav>
        {about.sections.map((s) => (
          <section
            key={s.id}
            id={`about-${s.id}`}
            className="vn-about-sec"
            aria-labelledby={`about-${s.id}-h`}
          >
            <h2 id={`about-${s.id}-h`}>{s.title}</h2>
            {s.photos?.length ? (
              <div className="vn-about-photos">
                {s.photos.map((ph) => (
                  <figure key={ph.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={ph.src} alt={ph.alt} loading="lazy" />
                    {ph.caption ? <figcaption>{ph.caption}</figcaption> : null}
                  </figure>
                ))}
              </div>
            ) : null}
            <ol className="vn-about-list">
              {s.entries.map((e) => (
                <li key={e.what}>
                  <span className="vn-about-when">{e.when}</span>
                  <div>
                    <h3>
                      {!e.href ? (
                        e.what
                      ) : external(e.href) ? (
                        <a href={e.href} rel="noopener" target="_blank">
                          {e.what} <Arrow way="out" />
                        </a>
                      ) : (
                        <Link href={e.href}>{e.what}</Link>
                      )}
                    </h3>
                    {e.where ? (
                      <p className="vn-about-where">{e.where}</p>
                    ) : null}
                    {e.note ? <p>{e.note}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
        <figure className="vn-about-shot">
          <CalmShot>
            <AimShot replay={about.emblem.replay} />
          </CalmShot>
          <figcaption>{about.emblem.caption}</figcaption>
        </figure>
      </section>
    </>
  )
}
