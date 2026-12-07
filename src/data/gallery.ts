export interface GalleryItem {
  id: string
  indexLabel: string
  title: string
  caption: string
  alt: string
  src: string
  featured?: boolean
}

/**
 * Central gallery data array.
 * Replace `src`, `title`, `caption`, or `alt` here to update Section 05 — Our Gallery.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'weighbridge-installations',
    indexLabel: '01',
    title: 'WEIGHBRIDGE INSTALLATIONS',
    caption: 'Heavy-duty electronic weighbridge installation with steel deck and pitless ramp access.',
    alt: 'Truck positioned on a G-Kay electronic weighbridge installation',
    src: '/assets/gkay-weighbridge-background.webp',
    featured: true,
  },
  {
    id: 'technical-service',
    indexLabel: '02',
    title: 'TECHNICAL SERVICE',
    caption: 'On-site electrical diagnostics, junction box servicing, and load cell inspection.',
    alt: 'Technician servicing weighbridge control panel and electrical wiring',
    src: '/assets/services/service-04.webp',
  },
  {
    id: 'calibration',
    indexLabel: '03',
    title: 'CALIBRATION',
    caption: 'Precision dead-weight calibration ensuring certified accuracy across full capacity.',
    alt: 'Certified calibration test weights placed on a weighbridge deck',
    src: '/assets/services/service-03.webp',
  },
  {
    id: 'fabrication',
    indexLabel: '04',
    title: 'FABRICATION',
    caption: 'Custom structural steel fabrication engineered for high-tonnage industrial loads.',
    alt: 'Welder fabricating heavy structural steel beams for a weighbridge',
    src: '/assets/services/service-05.webp',
  },
  {
    id: 'weighing-systems',
    indexLabel: '05',
    title: 'WEIGHING SYSTEMS',
    caption: 'Digital weight indicators and automated terminal software for fast vehicle throughput.',
    alt: 'Digital weighbridge indicator displaying weight reading in kilograms',
    src: '/assets/services/service-01.webp',
  },
]
