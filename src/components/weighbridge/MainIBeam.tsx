import { WEIGHBRIDGE_DIMS, WEIGHBRIDGE_Y } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'

interface MainIBeamProps {
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

export function MainIBeam({ selectedPart, onSelect }: MainIBeamProps) {
  const isSelected = selectedPart === 'main-ibeam'
  const {
    mainBeamDepth,
    mainBeamFlangeWidth,
    mainBeamFlangeThickness,
    mainBeamWebThickness,
    mainBeamSpacingZ,
    mainBeamLength,
    stiffenerThickness,
    crossBeamXPositions,
  } = WEIGHBRIDGE_DIMS

  const halfZ = mainBeamSpacingZ / 2
  const webHeight = mainBeamDepth - mainBeamFlangeThickness * 2
  const bottomFlangeY = WEIGHBRIDGE_Y.loadCellTop + mainBeamFlangeThickness / 2
  const webCenterY = WEIGHBRIDGE_Y.loadCellTop + mainBeamDepth / 2
  const topFlangeY = WEIGHBRIDGE_Y.mainBeamTop - mainBeamFlangeThickness / 2
  const stiffenerDepth = (mainBeamFlangeWidth - mainBeamWebThickness) / 2

  // Bolted splice plates at module joints (±1.27 m)
  const spliceXs = [-1.27, 1.27]

  return (
    <group
      name="main_ibeam_400mm"
      onClick={(e) => {
        e.stopPropagation()
        onSelect('main-ibeam')
      }}
    >
      {[-halfZ, halfZ].map((z) => {
        const sideSign = z > 0 ? 1 : -1
        return (
          <group key={`main-beam-${z}`} position={[0, 0, z]}>
            {/* Bottom Flange (400 mm nominal I-beam) */}
            <mesh position={[0, bottomFlangeY, 0]} castShadow receiveShadow>
              <boxGeometry
                args={[
                  mainBeamLength,
                  mainBeamFlangeThickness,
                  mainBeamFlangeWidth,
                ]}
              />
              <meshStandardMaterial
                color={isSelected ? '#A45F3A' : '#434850'}
                metalness={0.62}
                roughness={0.38}
              />
            </mesh>

            {/* Recessed Central Web */}
            <mesh position={[0, webCenterY, 0]} castShadow receiveShadow>
              <boxGeometry
                args={[mainBeamLength - 0.04, webHeight, mainBeamWebThickness]}
              />
              <meshStandardMaterial
                color={isSelected ? '#b86e47' : '#535963'}
                metalness={0.56}
                roughness={0.42}
              />
            </mesh>

            {/* Top Flange */}
            <mesh position={[0, topFlangeY, 0]} castShadow receiveShadow>
              <boxGeometry
                args={[
                  mainBeamLength,
                  mainBeamFlangeThickness,
                  mainBeamFlangeWidth,
                ]}
              />
              <meshStandardMaterial
                color={isSelected ? '#A45F3A' : '#434850'}
                metalness={0.62}
                roughness={0.38}
              />
            </mesh>

            {/* End Closing Plates */}
            {[-mainBeamLength / 2, mainBeamLength / 2].map((ex) => (
              <mesh key={`endp-${ex}`} position={[ex, webCenterY, 0]} castShadow>
                <boxGeometry args={[0.032, mainBeamDepth, mainBeamFlangeWidth]} />
                <meshStandardMaterial
                  color="#393e45"
                  metalness={0.64}
                  roughness={0.4}
                />
              </mesh>
            ))}

            {/* Vertical Web Stiffener Plates aligned with Cross Beams & Supports */}
            {crossBeamXPositions.map((rx) => (
              <group key={`stiff-${rx}`} position={[rx, webCenterY, 0]}>
                <mesh
                  position={[
                    0,
                    0,
                    (mainBeamWebThickness / 2 + stiffenerDepth / 2) * sideSign,
                  ]}
                  castShadow
                >
                  <boxGeometry
                    args={[stiffenerThickness, webHeight, stiffenerDepth]}
                  />
                  <meshStandardMaterial
                    color="#484e57"
                    metalness={0.62}
                    roughness={0.42}
                  />
                </mesh>
                <mesh
                  position={[
                    0,
                    0,
                    -(mainBeamWebThickness / 2 + stiffenerDepth / 2) * sideSign,
                  ]}
                  castShadow
                >
                  <boxGeometry
                    args={[stiffenerThickness, webHeight, stiffenerDepth]}
                  />
                  <meshStandardMaterial
                    color="#484e57"
                    metalness={0.62}
                    roughness={0.42}
                  />
                </mesh>
              </group>
            ))}

            {/* Bolted Structural Web Splice Plates (2x4 Bolt Pattern) */}
            {spliceXs.map((sx) => (
              <group
                key={`splice-${sx}`}
                position={[
                  sx,
                  webCenterY,
                  (mainBeamWebThickness / 2 + 0.01) * sideSign,
                ]}
              >
                <mesh castShadow>
                  <boxGeometry args={[0.24, webHeight * 0.78, 0.018]} />
                  <meshStandardMaterial
                    color="#4b515a"
                    metalness={0.65}
                    roughness={0.38}
                  />
                </mesh>
                {[-0.07, -0.025, 0.025, 0.07].map((bx) =>
                  [-0.08, 0, 0.08].map((by) => (
                    <mesh
                      key={`spb-${bx}-${by}`}
                      position={[bx, by, 0.012 * sideSign]}
                      rotation={[Math.PI / 2, 0, 0]}
                    >
                      <cylinderGeometry args={[0.011, 0.011, 0.012, 6]} />
                      <meshStandardMaterial
                        color="#d8b85a"
                        metalness={0.78}
                        roughness={0.3}
                      />
                    </mesh>
                  )),
                )}
              </group>
            ))}
          </group>
        )
      })}
    </group>
  )
}
