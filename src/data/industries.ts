import type { LucideIcon } from 'lucide-react'
import { Factory, HardHat, Pickaxe, Recycle, Sprout, Truck } from 'lucide-react'

export interface Industry {
  id: string
  number: string
  title: string
  image: string
  alt: string
  icon: LucideIcon
}

export const industries: Industry[] = [
  {
    id: 'mining-quarrying',
    number: '01',
    title: 'Mining & Quarrying',
    image: '/assets/services/service-06.webp',
    alt: 'Yellow mining dump truck operating inside an open-pit quarry',
    icon: Pickaxe,
  },
  {
    id: 'construction-infrastructure',
    number: '02',
    title: 'Construction & Infrastructure',
    image: '/assets/services/service-05.webp',
    alt: 'Active construction site with a partially completed infrastructure building and tower crane',
    icon: HardHat,
  },
  {
    id: 'manufacturing-process',
    number: '03',
    title: 'Manufacturing & Process Industries',
    image: '/assets/services/service-07.webp',
    alt: 'Industrial processing facility with storage silos and conveyors',
    icon: Factory,
  },
  {
    id: 'logistics-transportation',
    number: '04',
    title: 'Logistics & Transportation',
    image: '/assets/gkay-weighbridge-background.webp',
    alt: 'Commercial heavy-duty truck positioned on an electronic weighbridge at a logistics facility',
    icon: Truck,
  },
  {
    id: 'agriculture-agri-processing',
    number: '05',
    title: 'Agriculture & Agri-Processing',
    image: '/assets/services/service-08.webp',
    alt: 'Green crop fields with grain storage silos and agricultural processing infrastructure',
    icon: Sprout,
  },
  {
    id: 'waste-recycling',
    number: '06',
    title: 'Waste Management & Recycling',
    image: '/assets/services/service-02.webp',
    alt: 'Hydraulic excavator handling scrap materials at an industrial recycling facility',
    icon: Recycle,
  },
]
