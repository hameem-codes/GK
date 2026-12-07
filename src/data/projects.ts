export type ServiceType =
  | 'Installations'
  | 'Modernization'
  | 'Repairs'
  | 'AMC & Maintenance'

export type IndustryType =
  | 'Construction & Infrastructure'
  | 'Mining & Quarrying'
  | 'Manufacturing'
  | 'Logistics & Transportation'
  | 'Agriculture'

export interface ProjectRecord {
  id: string
  name: string
  location: string
  district: string
  state: string
  latitude: number
  longitude: number
  industry: IndustryType
  serviceType: ServiceType
  weighbridgeType: string
  capacity: string
  images: string[]
  description: string
  completionStatus: 'Completed' | 'Ongoing' | 'Scheduled'
  mapsUrl: string
  isDemoRecord?: boolean
}

/**
 * Central typed project data.
 * Currently populated with clearly marked demo/sample records across Karnataka
 * so the owner can replace them with verified G-Kay project records.
 */
export const projects: ProjectRecord[] = [
  {
    id: 'tumakuru-demo',
    name: 'Tumakuru Industrial Site (Sample)',
    location: 'Tumakuru',
    district: 'Tumakuru',
    state: 'Karnataka',
    latitude: 13.3392,
    longitude: 77.114,
    industry: 'Manufacturing',
    serviceType: 'Installations',
    weighbridgeType: 'Electronic Weighbridge',
    capacity: 'Details available on request',
    images: [
      '/assets/gkay-weighbridge-background.webp',
      '/assets/services/service-01.webp',
    ],
    description:
      'Sample installation record demonstrating an electronic weighbridge setup in Tumakuru, Karnataka.',
    completionStatus: 'Completed',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=13.3392,77.114',
    isDemoRecord: true,
  },
  {
    id: 'hassan-demo',
    name: 'Hassan Quarry Site (Sample)',
    location: 'Hassan',
    district: 'Hassan',
    state: 'Karnataka',
    latitude: 13.0033,
    longitude: 76.1004,
    industry: 'Mining & Quarrying',
    serviceType: 'Modernization',
    weighbridgeType: 'Pit-Type Weighbridge',
    capacity: 'Details available on request',
    images: ['/assets/services/service-06.webp'],
    description:
      'Sample modernization record demonstrating digital load-cell and indicator upgrade in Hassan.',
    completionStatus: 'Completed',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=13.0033,76.1004',
    isDemoRecord: true,
  },
  {
    id: 'chitradurga-demo',
    name: 'Chitradurga Unit (Sample)',
    location: 'Chitradurga',
    district: 'Chitradurga',
    state: 'Karnataka',
    latitude: 14.2251,
    longitude: 76.398,
    industry: 'Construction & Infrastructure',
    serviceType: 'Installations',
    weighbridgeType: 'Electronic Weighbridge',
    capacity: 'Details available on request',
    images: ['/assets/services/service-05.webp'],
    description:
      'Sample installation record for an infrastructure material weighing unit in Chitradurga.',
    completionStatus: 'Completed',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=14.2251,76.398',
    isDemoRecord: true,
  },
  {
    id: 'mandya-demo',
    name: 'Mandya Logistics Hub (Sample)',
    location: 'Mandya',
    district: 'Mandya',
    state: 'Karnataka',
    latitude: 12.5218,
    longitude: 76.8951,
    industry: 'Logistics & Transportation',
    serviceType: 'Repairs',
    weighbridgeType: 'Surface Weighbridge',
    capacity: 'Details available on request',
    images: ['/assets/services/service-04.webp'],
    description:
      'Sample repair and calibration service record for a surface-mounted weighbridge in Mandya.',
    completionStatus: 'Completed',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.5218,76.8951',
    isDemoRecord: true,
  },
  {
    id: 'shivamogga-demo',
    name: 'Shivamogga Agri Site (Sample)',
    location: 'Shivamogga',
    district: 'Shivamogga',
    state: 'Karnataka',
    latitude: 13.9299,
    longitude: 75.5681,
    industry: 'Agriculture',
    serviceType: 'AMC & Maintenance',
    weighbridgeType: 'Electronic Weighbridge',
    capacity: 'Details available on request',
    images: ['/assets/services/service-08.webp'],
    description:
      'Sample annual maintenance and periodic calibration record in Shivamogga.',
    completionStatus: 'Completed',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=13.9299,75.5681',
    isDemoRecord: true,
  },
  {
    id: 'bengaluru-demo',
    name: 'Bengaluru Industrial Yard (Sample)',
    location: 'Bengaluru',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    latitude: 12.9716,
    longitude: 77.5946,
    industry: 'Logistics & Transportation',
    serviceType: 'Installations',
    weighbridgeType: 'Pitless Weighbridge',
    capacity: 'Details available on request',
    images: ['/assets/services/service-01.webp'],
    description:
      'Sample pitless electronic weighbridge installation in Bengaluru.',
    completionStatus: 'Completed',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.9716,77.5946',
    isDemoRecord: true,
  },
  {
    id: 'ballari-demo',
    name: 'Ballari Mining Corridor (Sample)',
    location: 'Ballari',
    district: 'Ballari',
    state: 'Karnataka',
    latitude: 15.1394,
    longitude: 76.9214,
    industry: 'Mining & Quarrying',
    serviceType: 'AMC & Maintenance',
    weighbridgeType: 'Heavy-Duty Weighbridge',
    capacity: 'Details available on request',
    images: ['/assets/services/service-02.webp'],
    description:
      'Sample ongoing AMC and technical support record in Ballari.',
    completionStatus: 'Ongoing',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=15.1394,76.9214',
    isDemoRecord: true,
  },
]
