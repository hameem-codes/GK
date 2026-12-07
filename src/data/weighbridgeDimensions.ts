/**
 * Central Parametric Dimension System (units: metres).
 *
 * IMPORTANT:
 * - Client-supplied provisional nominal beam depths:
 *   mainBeamDepth = 0.40 m (400 mm)
 *   crossBeamDepth = 0.20 m (200 mm)
 * - Remaining measurements represent a coherent provisional visual scale
 *   until verified fabrication / CAD drawings are supplied.
 */
export const WEIGHBRIDGE_DIMS = {
  // Shared Platform Dimensions
  platformLength: 7.6,
  platformWidth: 2.16,
  deckThickness: 0.06,

  // Anti-skid raised rib strips
  antiSkidStripCount: 24,
  antiSkidStripWidth: 0.052,
  antiSkidStripHeight: 0.016,
  antiSkidStripLaneLength: 0.76,
  antiSkidStripLaneOffsetZ: 0.48,
  antiSkidEndMargin: 0.28,

  // Perimeter yellow edge plates
  edgePlateHeight: 0.1,
  edgePlateThickness: 0.075,
  edgeBoltDiameter: 0.022,
  edgeBoltHeight: 0.014,
  edgeBoltCount: 19,

  // Main Longitudinal I-Beams (Provisional nominal depth: 400 mm)
  mainBeamDepth: 0.4,
  mainBeamFlangeWidth: 0.24,
  mainBeamFlangeThickness: 0.032,
  mainBeamWebThickness: 0.042,
  mainBeamSpacingZ: 1.6, // ±0.80 m from centerline
  mainBeamLength: 7.52,
  stiffenerThickness: 0.036,

  // Secondary Transverse Cross I-Beams (Provisional nominal depth: 200 mm)
  crossBeamDepth: 0.2,
  crossBeamFlangeWidth: 0.14,
  crossBeamFlangeThickness: 0.022,
  crossBeamWebThickness: 0.028,
  crossBeamXPositions: [-3.3, -2.2, -1.1, 0, 1.1, 2.2, 3.3] as const,

  // Load-Cell Assemblies & Foundation Pedestals (4 pairs = 8 or 3 pairs = 6)
  // Using 3 pairs (6 assemblies) matching Reference Image 1 & 2 foreground/mid/rear bays
  loadCellXPositions: [-3.2, 0, 3.2] as const,
  loadCellHeight: 0.22,
  loadCellPlateSize: 0.32,
  loadCellPlateThickness: 0.032,
  loadCellBodyRadius: 0.068,
  loadCellCollarRadius: 0.082,
  loadCellBoltDiameter: 0.026,

  foundationLength: 0.62,
  foundationHeight: 0.2,
  foundationWidth: 0.54,

  // Approach Ramps (Pit-less only)
  rampLength: 2.35,
  rampWidth: 2.16,
  rampToeHeight: 0.065,
  rampRise: 0.88, // matches deck top height (0.20 + 0.22 + 0.40 + 0.06 = 0.88)
  rampYellowEdgeWidth: 0.075,

  // Concrete Inspection Pit (Pit-type only)
  pitLength: 9.8,
  pitWidth: 4.1,
  pitDepth: 0.88, // flush with deck top surface
  pitWallThickness: 0.82,
  pitFloorThickness: 0.1,

  // Safety Handrails
  handrailHeight: 0.62, // above deck surface
  handrailPostRadius: 0.024,
  handrailTopRailRadius: 0.028,
  handrailRuns: [
    { xStart: -3.55, xEnd: -0.42 },
    { xStart: 0.42, xEnd: 3.55 },
  ] as const,

  // Junction Box & Electrical Cables
  junctionBoxWidth: 0.38,
  junctionBoxHeight: 0.28,
  junctionBoxDepth: 0.14,
  cableRadius: 0.016,
} as const

// Derived Elevations (ground y = 0)
export const WEIGHBRIDGE_Y = {
  ground: 0,
  pedestalTop: WEIGHBRIDGE_DIMS.foundationHeight, // 0.20
  loadCellTop:
    WEIGHBRIDGE_DIMS.foundationHeight + WEIGHBRIDGE_DIMS.loadCellHeight, // 0.42
  mainBeamTop:
    WEIGHBRIDGE_DIMS.foundationHeight +
    WEIGHBRIDGE_DIMS.loadCellHeight +
    WEIGHBRIDGE_DIMS.mainBeamDepth, // 0.82
  deckTop:
    WEIGHBRIDGE_DIMS.foundationHeight +
    WEIGHBRIDGE_DIMS.loadCellHeight +
    WEIGHBRIDGE_DIMS.mainBeamDepth +
    WEIGHBRIDGE_DIMS.deckThickness, // 0.88
} as const

export function getSupportPositions(): [number, number, number][] {
  const halfZ = WEIGHBRIDGE_DIMS.mainBeamSpacingZ / 2
  const positions: [number, number, number][] = []
  for (const x of WEIGHBRIDGE_DIMS.loadCellXPositions) {
    positions.push([x, 0, halfZ], [x, 0, -halfZ])
  }
  return positions
}
