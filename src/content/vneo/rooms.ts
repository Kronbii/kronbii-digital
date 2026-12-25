/**
 * In the community, as the home page tells it (rooms.tsx). The same facts
 * `community` in site.ts holds, each said once: the figures of Space Apps sit
 * with Space Apps, and every other entry is a title and one line.
 */

import { community, writingHref } from './site'

export const rooms = {
  no: 4,
  label: 'Community',
  title: 'In the community.',
  hot: 'community',
  lead: {
    title: 'NASA Space Apps Beirut',
    role: 'Lead technical organizer',
    when: '2021 – 2024',
    figures: [
      { value: '4 years', label: 'of bootcamps on NASA data, and mentoring' },
      { value: '250–400', label: 'participants a year' },
      {
        value: '6 times',
        label: 'a team I mentored reached the global top 10',
      },
    ],
    note: 'Space Apps Beirut gave me its Exceptional Volunteering Certification in 2024.',
    go: 'What four years taught me',
    image: community.organizing.image,
    href: community.organizing.href,
  },
  talk: {
    event: 'GDG DevFest Tripoli',
    when: 'December 2025',
    title: community.talk.title,
    note: 'My talk on whether GPT-Vision can fit on small hardware, ending with a live demo.',
    image: community.talk.image,
    href: community.talk.href,
  },
  others: [
    {
      when: 'May 2024',
      title: 'Lebanon’s first IEEE Micromouse',
      note: 'I organized RHU’s robotics competitions, this one included, and mentored a number of its teams.',
      href: community.micromouse.href,
    },
    {
      when: '2021 – 2024',
      title: 'National Physics Day',
      note: 'I founded it, and ran it across four universities: UOB, LAU, AUB and LU.',
      href: community.physics.href,
    },
    {
      when: '2026',
      title: 'Git, GitHub, and the long way into AI',
      note: 'Workshops at the CodewithSerah bootcamp and LAU Byblos, where Tarek AlSaleh wrote the material.',
      href: writingHref('talks-workshops-and-teaching'),
    },
  ],
}
