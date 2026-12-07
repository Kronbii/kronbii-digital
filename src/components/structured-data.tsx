import { siteConfig } from '@/lib/site'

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
      name: 'Rami Kronbi',
      url: siteConfig.url,
      email: siteConfig.email,
      jobTitle: 'Embedded Systems & Vision Engineer',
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
        name: 'Beirut, Lebanon',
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
      knowsAbout: [
        'Robotics',
        'Autonomous Systems',
        'Embedded Systems',
        'Embedded Perception',
        'Computer Vision',
        'Sensor Fusion',
        'Control Systems',
        'Real-Time Systems',
        'Edge Computing',
        'Machine Learning',
        'Mechatronics',
        'TensorRT',
        'PyTorch',
        'OpenCV',
        'Thermal Imaging',
        'Sign Language Recognition',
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
