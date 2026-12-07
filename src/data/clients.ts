export interface Client {
  id: string
  name: string
  logo: string
  logoSrc?: string
  alt: string
  website?: string
  placeholder?: boolean
}

export const clients: Client[] = [
  {
    id: 'drn-infrastructure',
    name: 'DRN Infrastructure Pvt. Ltd.',
    logo: 'DRN\nINFRASTRUCTURE',
    logoSrc: '/assets/clients/drn.png',
    alt: 'DRN Infrastructure Pvt. Ltd. logo',
  },
  {
    id: 'jmc',
    name: 'JMC Pvt. Ltd.',
    logo: 'JMC\nPROJECTS',
    logoSrc: '/assets/clients/jmc.png',
    alt: 'JMC Projects (India) Ltd. logo',
  },
  {
    id: 'pbi-constructions',
    name: 'PBI Constructions Pvt. Ltd.',
    logo: 'PBI\nCONSTRUCTIONS',
    logoSrc: '/assets/clients/pbi.png',
    alt: 'PBI Constructions Pvt. Ltd. logo',
  },
  {
    id: 'usk-constructions',
    name: 'USK Constructions Pvt. Ltd.',
    logo: 'USK\nCONSTRUCTIONS',
    logoSrc: '/assets/clients/usk.png',
    alt: 'USK Udayshivakumar Infra Limited logo',
  },
  {
    id: 'dpl-constructions',
    name: 'DPL Constructions',
    logo: 'DPL\nCONSTRUCTIONS',
    logoSrc: '/assets/clients/dpl.png',
    alt: 'DPL Construction logo',
  },
]
