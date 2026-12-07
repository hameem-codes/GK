export interface Service {
  id: string
  number: string
  title: string
  image: string
  alt: string
  link?: string
}

export const services: Service[] = [
  {
    id: 'sales-installation',
    number: '01',
    title: 'Sales & Installation',
    image: '/assets/services/service-01.webp',
    alt: 'Electronic truck weighbridge installation at an industrial facility with yellow safety markings',
  },
  {
    id: 'amc-maintenance',
    number: '02',
    title: 'AMC & Maintenance',
    image: '/assets/services/service-02.webp',
    alt: 'Industrial technician in a safety helmet servicing a weighbridge electrical control panel',
  },
  {
    id: 'calibration',
    number: '03',
    title: 'Calibration',
    image: '/assets/services/service-03.webp',
    alt: 'Industrial calibration test weights arranged on an electronic weighbridge platform',
  },
  {
    id: 'repairs-spare-parts',
    number: '04',
    title: 'Repairs & Spare Parts',
    image: '/assets/services/service-04.webp',
    alt: 'Close-up of a weighbridge load cell and mechanical mounting assembly',
  },
  {
    id: 'rental-solutions',
    number: '05',
    title: 'Rental Solutions',
    image: '/assets/services/service-05.webp',
    alt: 'Complete truck weighbridge installation with platform and access ramps',
  },
  {
    id: 'modernization-upgrades',
    number: '06',
    title: 'Modernization & Upgrades',
    image: '/assets/services/service-06.webp',
    alt: 'Modern digital weighbridge indicator showing a clear LED weight display',
  },
  {
    id: 'software-automation',
    number: '07',
    title: 'Weighbridge Software & Automation',
    image: '/assets/services/service-07.webp',
    alt: 'Weighbridge monitoring interface displayed on a desktop monitor beside an industrial site',
  },
  {
    id: 'onsite-support',
    number: '08',
    title: 'On-site Support & Technical Assistance',
    image: '/assets/services/service-08.webp',
    alt: 'Field technician in industrial safety clothing inspecting a weighbridge with a truck nearby',
  },
]
