import { WEIGHBRIDGE_DIMS, WEIGHBRIDGE_Y } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'

interface CrossIBeamProps {
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

export function CrossIBeam({ selectedPart, onSelect }: CrossIBeamProps) {
  const isSelected = selectedPart === 'cross-ibeam'
  const {
    crossBeamDepth,
    crossBeamFlangeWidth,
    crossBeamFlangeThickness,
    crossBeamWebThickness,
    crossBeamXPositions,
    mainBeamSpacingZ,
    mainBeamWebThickness,
    platformWidth,
  } = WEIGHBRIDGE_DIMS

  const innerSpanZ = mainBeamSpacingZ - mainBeamWebThickness
  const webHeight = crossBeamDepth - crossBeamFlangeThickness * 2
  const centerY = WEIGHBRIDGE_Y.mainBeamTop - crossBeamDepth / 2
  const flangeOffsetY = crossBeamDepth / 2 - crossBeamFlangeThickness / 2

  // Outrigger brackets from outer Main I-beam web to platform edge
  const outriggerSpanZ = (platformWidth - mainBeamSpacingZ) / 2 - 0.06
  const outriggerCenterZ = mainBeamSpacingZ / 2 + outriggerSpanZ / 2 + 0.02

  return (
    <group
      name="cross_ibeam_200mm"
      onClick={(e) => {
        e.stopPropagation()
        onSelect('cross-ibeam')
      }}
    >
      {crossBeamXPositions.map((cx) => (
        <group key={`cross-${cx}`} position={[cx, centerY, 0]}>
          {/* Top Flange (200 mm nominal Cross I-Beam) */}
          <mesh position={[0, flangeOffsetY, 0]} castShadow receiveShadow>
            <boxGeometry
              args={[
                crossBeamFlangeWidth,
                crossBeamFlangeThickness,
                innerSpanZ,
              ]}
            />
            <meshStandardMaterial
              color={isSelected ? '#A45F3A' : '#474c54'}
              metalness={0.62}
              roughness={0.4}
            />
          </mesh>

          {/* Central Web */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[crossBeamWebThickness, webHeight, innerSpanZ]} />
            <meshStandardMaterial
              color={isSelected ? '#b86e47' : '#545a64'}
              metalness={0.56}
              roughness={0.44}
            />
          </mesh>

          {/* Bottom Flange */}
          <mesh position={[0, -flangeOffsetY, 0]} castShadow receiveShadow>
            <boxGeometry
              args={[
                crossBeamFlangeWidth,
                crossBeamFlangeThickness,
                innerSpanZ,
              ]}
            />
            <meshStandardMaterial
              color={isSelected ? '#A45F3A' : '#474c54'}
              metalness={0.62}
              roughness={0.4}
            />
          </mesh>

          {/* Inner Bolted Shear-Clip Brackets connecting to Main I-Beam Webs */}
          {[-1, 1].map((side) => (
            <group
              key={`clip-${side}`}
              position={[0, 0, side * (innerSpanZ / 2 - 0.03)]}
            >
              <mesh castShadow>
                <boxGeometry args={[0.1, webHeight * 0.85, 0.045]} />
                <meshStandardMaterial
                  color="#4d535c"
                  metalness={0.66}
                  roughness={0.38}
                />
              </mesh>
            </group>
          ))}

          {/* Outer Cantilevered Support Brackets supporting yellow deck edge */}
          {[-1, 1].map((side) => (
            <group
              key={`out-${side}`}
              position={[0, 0, side * outriggerCenterZ]}
            >
              <mesh position={[0, flangeOffsetY, 0]} castShadow>
                <boxGeometry
                  args={[
                    crossBeamFlangeWidth * 0.85,
                    crossBeamFlangeThickness,
                    outriggerSpanZ,
                  ]}
                />
                <meshStandardMaterial
                  color={isSelected ? '#A45F3A' : '#353940'}
                  metalness={0.64}
                  roughness={0.4}
                />
              </mesh>
              <mesh castShadow>
                <boxGeometry
                  args={[crossBeamWebThickness, webHeight, outriggerSpanZ]}
                />
                <meshStandardMaterial
                  color={isSelected ? '#b86e47' : '#40454d'}
                  metalness={0.58}
                  roughness={0.45}
                />
              </mesh>
              <mesh position={[0, -flangeOffsetY, 0]} castShadow>
                <boxGeometry
                  args={[
                    crossBeamFlangeWidth * 0.85,
                    crossBeamFlangeThickness,
                    outriggerSpanZ,
                  ]}
                />
                <meshStandardMaterial
                  color={isSelected ? '#A45F3A' : '#353940'}
                  metalness={0.64}
                  roughness={0.4}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  )
}
