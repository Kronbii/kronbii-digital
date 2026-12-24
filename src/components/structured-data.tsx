import { siteConfig } from '@/lib/site'

/** The fields, each tied to what the word means, so no reader has to guess. */
const wiki = (name: string, page: string) => ({
  '@type': 'Thing',
  name,
  sameAs: `https://en.wikipedia.org/wiki/${page}`,
})
const FIELDS = [
  wiki('Robotics', 'Robotics'),
  wiki('Computer vision', 'Computer_vision'),
  wiki('Embedded systems', 'Embedded_system'),
  wiki('Unmanned aerial vehicles (drones)', 'Unmanned_aerial_vehicle'),
  wiki('Control systems', 'Control_theory'),
  wiki('Sensor fusion', 'Sensor_fusion'),
  wiki(
    'Simultaneous localization and mapping (SLAM)',
    'Simultaneous_localization_and_mapping'
  ),
  wiki('Edge computing', 'Edge_computing'),
  wiki('Machine learning', 'Machine_learning'),
  wiki('Mechatronics', 'Mechatronics'),
  wiki('Super-resolution imaging', 'Super-resolution_imaging'),
]

/** Pages by others that name Rami: his university's news. */
const RHU_NEWS = 'https://www.rhu.edu.lb/media-room/news'
const PRESS = [
  {
    name: 'RHU Commencement 2025: A tribute to legacy, learning, and new beginnings',
    url: `${RHU_NEWS}/rhu-commencement-2025-a-tribute-to-legacy-learning-and-new-beginnings`,
  },
  {
    name: 'RHU achieves a glorious win in the 2023 ASME EFx Competition',
    url: `${RHU_NEWS}/rhu-achieves-a-glorious-win-in-the-2023-asme-efx-competition`,
  },
]

export function StructuredData() {
  const personId = `${siteConfig.url}/#person`
  const oreyeonId = 'https://www.oreyeon.com/#organization'

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': personId,
      name: siteConfig.name,
      givenName: 'Rami',
      familyName: 'Kronbi',
      alternateName: siteConfig.alternateNames,
      url: siteConfig.url,
      mainEntityOfPage: `${siteConfig.url}/about`,
      email: siteConfig.email,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Engineering work, research collaborations and speaking',
        email: siteConfig.email,
        url: siteConfig.url,
      },
      jobTitle: [
        'Robotics, computer vision & embedded systems engineer',
        'Embedded Systems & Vision Engineer',
      ],
      description: siteConfig.bio,
      image: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/images/vneo/rami-kronbi-1x1.jpg`,
        width: 1200,
        height: 1200,
        caption: 'Rami Kronbi',
      },
      homeLocation: {
        '@type': 'Place',
        name: siteConfig.location,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Beirut',
          addressCountry: 'LB',
        },
      },
      makesOffer: {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Computer-vision and machine-learning development',
          description: siteConfig.freelance,
          provider: { '@id': personId },
        },
      },
      worksFor: [
        {
          '@type': 'Organization',
          '@id': oreyeonId,
          name: 'Oreyeon',
          url: siteConfig.employer.url,
        },
        {
          '@type': 'Organization',
          '@id': siteConfig.chronos.id,
          name: siteConfig.chronos.name,
          url: siteConfig.chronos.url,
        },
        {
          '@type': 'GovernmentOrganization',
          name: siteConfig.cnrsl.name,
          url: siteConfig.cnrsl.url,
        },
      ],
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Rafik Hariri University',
        url: siteConfig.education.url,
      },
      award: 'Nazik Rafik Hariri Graduate Studies Award, 2025',
      subjectOf: PRESS.map((page) => ({
        '@type': 'WebPage',
        ...page,
        publisher: {
          '@type': 'EducationalOrganization',
          name: siteConfig.education.name,
          url: siteConfig.education.url,
        },
      })),
      knowsAbout: [
        ...FIELDS,
        'ROS 2',
        'PX4',
        'Betaflight',
        'PID control',
        'NVIDIA Jetson',
        'TensorRT',
        'PyTorch',
        'OpenCV',
        'Thermal imaging',
        'Sign language recognition',
      ],
      sameAs: [
        siteConfig.socials.github,
        siteConfig.socials.linkedin,
        siteConfig.socials.medium,
        siteConfig.socials.devto,
        siteConfig.socials.substack,
        siteConfig.socials.hashnode,
        siteConfig.socials.researchgate,
        siteConfig.socials.arduinolibraries,
        siteConfig.socials.youtube,
        siteConfig.socials.instagram,
      ],
    },
  ]

  return (
    <>
      {schemas.map((schema) => (
        <script
          key={schema['@id']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  )
}
