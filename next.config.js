/** @type {import('next').NextConfig} */
const nextConfig = {
  // `next dev` only: let a phone, iPad or Mac on the same network (or on Tailscale)
  // open the dev server by this laptop's address; without it Next refuses the
  // dev scripts to them and the page loads with none of its motion
  allowedDevOrigins: ['192.168.0.236', '100.81.4.28'],
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // pictures, clips and music keep for a day on the visitor's side, and for a month
  // while a newer one is looked for: a second visit draws them at once. A file that
  // changes gets a new name, or a returning visitor may see the old one for a day.
  async headers() {
    return ['images', 'audio', 'models'].map((d) => ({
      source: `/${d}/:path*`,
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=86400, stale-while-revalidate=2592000',
        },
      ],
    }))
  },
  // the site was reviewed at /vneo before it became the site: those links land on its pages
  async redirects() {
    return [
      { source: '/vneo', destination: '/', permanent: true },
      { source: '/vneo/:path*', destination: '/:path*', permanent: true },
      // the old share picture, for link previews that still ask for it
      {
        source: '/images/vneo/rami-kronbi-card.jpg',
        destination: '/images/vneo/rami-kronbi-share.jpg',
        permanent: true,
      },
      // a topic taken off the site
      { source: '/topics/local-first-software', destination: '/topics', permanent: true },
      // the satellite project grew into aerial (drone and satellite) super-resolution
      {
        source: '/projects/satellite-image-super-resolution',
        destination: '/projects/aerial-super-resolution',
        permanent: true,
      },
      // projects taken off the site whose write-ups stay
      ...[
        ['basira-retinal-screening', 'designing-a-council-of-models-for-retinal-screening'],
        ['evoid-applied-vision-venture', 'what-a-small-vision-venture-taught-me-about-scope'],
        ['imagen-raw-to-edit-dataset-pipeline', 'why-color-science-comes-before-the-model'],
        ['water-shooting-robot', 'a-first-mechatronic-loop-without-a-pump'],
      ].map(([p, w]) => ({ source: `/projects/${p}`, destination: `/writing/${w}`, permanent: true })),
      // projects and write-ups taken off the site
      ...[
        'multilingual-medical-prescription-ocr',
        'lebanese-motorcycle-theory-trainer',
        'local-first-ai-support-triage',
        'ree-personal-finance-tracker',
        'juno',
        'hantawatch-outbreak-dashboard',
        'lumiscan-lesion-dashboard',
        'daleel-lebanese-election-information',
        'runway-inspection-uav',
      ].map((p) => ({ source: `/projects/${p}`, destination: '/projects', permanent: true })),
      ...[
        'extracting-medicine-names-from-multilingual-prescriptions',
        'building-an-adaptive-motorcycle-theory-trainer-for-lebanon',
        'building-a-local-first-ai-support-triage-council',
        'designing-an-offline-first-personal-finance-desktop-app',
        'rebuilding-my-finance-app-around-local-first-sync',
        'building-an-outbreak-dashboard-from-public-sources',
        'making-tenant-isolation-the-only-path',
        'designing-election-information-for-verifiability',
      ].map((w) => ({ source: `/writing/${w}`, destination: '/writing', permanent: true })),
    ]
  },
}

module.exports = nextConfig
