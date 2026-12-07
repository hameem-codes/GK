import { WEIGHBRIDGE_DIMS, WEIGHBRIDGE_Y } from './weighbridgeDimensions'

export type InstallationConfig = 'pitless' | 'pittype'

export type WeighbridgePartId =
  | 'main-ibeam'
  | 'cross-ibeam'
  | 'weighing-deck'
  | 'load-cells'
  | 'approach-ramp'
  | 'concrete-pit'
  | 'safety-handrail'
  | 'junction-box'
  | 'foundation-pedestal'

export interface PanelComponentItem {
  id: WeighbridgePartId
  title: string
  subtitle: string
  showMadeInIndia?: boolean
}

export interface CalloutSpec {
  id: WeighbridgePartId
  title: string
  subtitle?: string
  showMadeInIndia?: boolean
  position: [number, number, number]
  labelBias: [number, number]
  cameraTarget: [number, number, number]
}

export const sharedPanelItems: PanelComponentItem[] = [
  {
    id: 'main-ibeam',
    title: 'Main I-Beam (400 mm)',
    subtitle: 'Primary load-bearing structure',
  },
  {
    id: 'cross-ibeam',
    title: 'Cross I-Beam (200 mm)',
    subtitle: 'Secondary support for stability',
  },
  {
    id: 'weighing-deck',
    title: 'Weighing Deck',
    subtitle: 'Heavy-duty anti-skid steel plate',
  },
  {
    id: 'load-cells',
    title: 'Load Cells',
    subtitle: 'High-precision & reliable',
    showMadeInIndia: true,
  },
]

export const configSpecificPanelItem: Record<
  InstallationConfig,
  PanelComponentItem
> = {
  pitless: {
    id: 'approach-ramp',
    title: 'Approach Ramp',
    subtitle: 'Concrete ramps for smooth vehicle movement',
  },
  pittype: {
    id: 'concrete-pit',
    title: 'Concrete Pit',
    subtitle: 'RCC civil structure for in-ground installation',
  },
}

export const bottomConfigDetails: Record<
  InstallationConfig,
  { title: string; description: string }
> = {
  pitless: {
    title: 'Pit-less Configuration',
    description:
      'Above-ground installation with concrete foundation and approach ramps.',
  },
  pittype: {
    title: 'Pit-type Configuration',
    description:
      'In-ground installation with the weighing platform placed inside a concrete pit for a space-efficient setup.',
  },
}

const halfZ = WEIGHBRIDGE_DIMS.mainBeamSpacingZ / 2
const lcMidY = WEIGHBRIDGE_Y.pedestalTop + WEIGHBRIDGE_DIMS.loadCellHeight / 2
const mainBeamMidY =
  WEIGHBRIDGE_Y.loadCellTop + WEIGHBRIDGE_DIMS.mainBeamDepth / 2
const crossBeamMidY =
  WEIGHBRIDGE_Y.mainBeamTop - WEIGHBRIDGE_DIMS.crossBeamDepth / 2

export const calloutsByConfig: Record<InstallationConfig, CalloutSpec[]> = {
  pitless: [
    {
      id: 'safety-handrail',
      title: 'Safety Handrail',
      position: [
        -2.2,
        WEIGHBRIDGE_Y.deckTop + WEIGHBRIDGE_DIMS.handrailHeight,
        -(WEIGHBRIDGE_DIMS.platformWidth / 2 - 0.04),
      ],
      labelBias: [-28, -88],
      cameraTarget: [-1.8, 1.1, -0.6],
    },
    {
      id: 'weighing-deck',
      title: 'Weighing Deck',
      subtitle: '(Anti-skid Steel Plate)',
      position: [0.25, WEIGHBRIDGE_Y.deckTop + 0.02, 0.0],
      labelBias: [20, -118],
      cameraTarget: [0, WEIGHBRIDGE_Y.deckTop, 0],
    },
    {
      id: 'approach-ramp',
      title: 'Approach Ramp',
      subtitle: '(Concrete)',
      position: [
        -(WEIGHBRIDGE_DIMS.platformLength / 2 + WEIGHBRIDGE_DIMS.rampLength * 0.52),
        WEIGHBRIDGE_Y.deckTop * 0.48,
        0.25,
      ],
      labelBias: [-76, -90],
      cameraTarget: [-4.6, 0.4, 0],
    },
    {
      id: 'load-cells',
      title: 'Load Cell Assembly',
      subtitle: '(Made in India)',
      showMadeInIndia: true,
      position: [WEIGHBRIDGE_DIMS.loadCellXPositions[0], lcMidY, halfZ],
      labelBias: [-28, 96],
      cameraTarget: [-2.8, lcMidY, 0.5],
    },
    {
      id: 'junction-box',
      title: 'Junction Box',
      subtitle: '(Signal Summing)',
      position: [-0.45, mainBeamMidY, halfZ + 0.2],
      labelBias: [92, 68],
      cameraTarget: [-0.4, mainBeamMidY, 0.6],
    },
    {
      id: 'cross-ibeam',
      title: 'Cross I-Beam',
      subtitle: '(200 mm)',
      position: [2.2, crossBeamMidY, halfZ],
      labelBias: [148, -26],
      cameraTarget: [1.6, crossBeamMidY, 0.3],
    },
    {
      id: 'main-ibeam',
      title: 'Main I-Beam',
      subtitle: '(400 mm)',
      position: [1.45, mainBeamMidY - 0.04, halfZ + 0.08],
      labelBias: [162, 34],
      cameraTarget: [1.2, mainBeamMidY, 0.5],
    },
    {
      id: 'foundation-pedestal',
      title: 'Foundation Pedestal',
      subtitle: '(Concrete)',
      position: [0.0, WEIGHBRIDGE_DIMS.foundationHeight / 2, halfZ + 0.24],
      labelBias: [135, 92],
      cameraTarget: [0, 0.14, 0.5],
    },
  ],
  pittype: [
    {
      id: 'safety-handrail',
      title: 'Safety Handrail',
      position: [
        -2.2,
        WEIGHBRIDGE_Y.deckTop + WEIGHBRIDGE_DIMS.handrailHeight,
        -(WEIGHBRIDGE_DIMS.platformWidth / 2 - 0.04),
      ],
      labelBias: [-32, -88],
      cameraTarget: [-1.8, 1.1, -0.6],
    },
    {
      id: 'weighing-deck',
      title: 'Weighing Deck',
      subtitle: '(Anti-skid Steel Plate)',
      position: [-1.55, WEIGHBRIDGE_Y.deckTop + 0.02, -0.15],
      labelBias: [52, -124],
      cameraTarget: [0, WEIGHBRIDGE_Y.deckTop, 0],
    },
    {
      id: 'concrete-pit',
      title: 'Concrete Pit',
      subtitle: '(Civil Structure)',
      position: [-3.95, WEIGHBRIDGE_Y.deckTop * 0.52, -1.65],
      labelBias: [-88, 12],
      cameraTarget: [-3.2, 0.45, -0.6],
    },
    {
      id: 'load-cells',
      title: 'Load Cell Assembly',
      subtitle: '(Made in India)',
      showMadeInIndia: true,
      position: [WEIGHBRIDGE_DIMS.loadCellXPositions[0], lcMidY, -halfZ],
      labelBias: [-32, 98],
      cameraTarget: [-2.8, lcMidY, -0.4],
    },
    {
      id: 'junction-box',
      title: 'Junction Box',
      subtitle: '(Signal Summing)',
      position: [-3.12, 0.34, 0.0],
      labelBias: [12, 108],
      cameraTarget: [-3.0, 0.38, 0],
    },
    {
      id: 'main-ibeam',
      title: 'Main I-Beam',
      subtitle: '(400 mm)',
      position: [-2.8, mainBeamMidY - 0.04, halfZ + 0.06],
      labelBias: [168, 12],
      cameraTarget: [-2.6, mainBeamMidY, 0.5],
    },
    {
      id: 'cross-ibeam',
      title: 'Cross I-Beam',
      subtitle: '(200 mm)',
      position: [-3.3, crossBeamMidY - 0.06, halfZ + 0.12],
      labelBias: [172, 74],
      cameraTarget: [-3.0, crossBeamMidY, 0.4],
    },
  ],
}
