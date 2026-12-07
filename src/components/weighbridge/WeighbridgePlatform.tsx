import { useEffect, useMemo } from 'react'
import { WEIGHBRIDGE_DIMS, WEIGHBRIDGE_Y } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'
import { createSilverDeckTexture } from './weighbridgeTextures'

interface WeighbridgePlatformProps {
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

export function WeighbridgePlatform({
  selectedPart,
  onSelect,
}: WeighbridgePlatformProps) {
  const deckTex = useMemo(() => createSilverDeckTexture(), [])

  useEffect(() => {
    return () => {
      deckTex.dispose()
    }
  }, [deckTex])

  const isSelected = selectedPart === 'weighing-deck'
  const {
    platformLength,
    platformWidth,
    deckThickness,
    antiSkidStripCount,
    antiSkidStripWidth,
    antiSkidStripHeight,
    antiSkidStripLaneLength,
    antiSkidStripLaneOffsetZ,
    antiSkidEndMargin,
    edgePlateHeight,
    edgePlateThickness,
    edgeBoltDiameter,
    edgeBoltHeight,
    edgeBoltCount,
  } = WEIGHBRIDGE_DIMS

  const deckCenterY = WEIGHBRIDGE_Y.mainBeamTop + deckThickness / 2
  const halfLen = platformLength / 2
  const halfWid = platformWidth / 2

  const stripPositions = useMemo(() => {
    const usableLen = platformLength - antiSkidEndMargin * 2
    const step = usableLen / (antiSkidStripCount - 1)
    return Array.from(
      { length: antiSkidStripCount },
      (_, i) => -usableLen / 2 + i * step,
    )
  }, [platformLength, antiSkidEndMargin, antiSkidStripCount])

  const boltPositions = useMemo(() => {
    const usable = platformLength - 0.36
    const step = usable / (edgeBoltCount - 1)
    return Array.from({ length: edgeBoltCount }, (_, i) => -usable / 2 + i * step)
  }, [platformLength, edgeBoltCount])

  // Module seam lines (3-module deck: seams at ±1.27 m)
  const moduleSeamsX = [-1.27, 1.27]

  return (
    <group
      name="weighbridge_platform"
      onClick={(e) => {
        e.stopPropagation()
        onSelect('weighing-deck')
      }}
    >
      {/* Main Silver-Grey Steel Weighing Deck Plate */}
      <mesh position={[0, deckCenterY, 0]} castShadow receiveShadow>
        <boxGeometry args={[platformLength, deckThickness, platformWidth]} />
        <meshStandardMaterial
          map={deckTex}
          color={isSelected ? '#d6dee8' : '#c5ccd5'}
          metalness={0.56}
          roughness={0.36}
          emissive={isSelected ? '#A45F3A' : '#000000'}
          emissiveIntensity={isSelected ? 0.14 : 0}
        />
      </mesh>

      {/* Longitudinal center deck plate seam */}
      <mesh position={[0, WEIGHBRIDGE_Y.deckTop + 0.002, 0]}>
        <boxGeometry args={[platformLength - 0.04, 0.004, 0.018]} />
        <meshStandardMaterial color="#707882" metalness={0.62} roughness={0.4} />
      </mesh>

      {/* Transverse modular deck plate seams */}
      {moduleSeamsX.map((sx) => (
        <mesh key={`seam-${sx}`} position={[sx, WEIGHBRIDGE_Y.deckTop + 0.002, 0]}>
          <boxGeometry args={[0.018, 0.004, platformWidth - 0.16]} />
          <meshStandardMaterial color="#707882" metalness={0.62} roughness={0.4} />
        </mesh>
      ))}

      {/* Parallel Raised Anti-Skid Steel Strips */}
      {stripPositions.map((sx, idx) => (
        <group
          key={`strip-${idx}`}
          position={[sx, WEIGHBRIDGE_Y.deckTop + antiSkidStripHeight / 2, 0]}
        >
          <mesh position={[0, 0, antiSkidStripLaneOffsetZ]} castShadow receiveShadow>
            <boxGeometry
              args={[
                antiSkidStripWidth,
                antiSkidStripHeight,
                antiSkidStripLaneLength,
              ]}
            />
            <meshStandardMaterial
              color="#8b949e"
              metalness={0.65}
              roughness={0.34}
            />
          </mesh>
          <mesh position={[0, 0, -antiSkidStripLaneOffsetZ]} castShadow receiveShadow>
            <boxGeometry
              args={[
                antiSkidStripWidth,
                antiSkidStripHeight,
                antiSkidStripLaneLength,
              ]}
            />
            <meshStandardMaterial
              color="#8b949e"
              metalness={0.65}
              roughness={0.34}
            />
          </mesh>
        </group>
      ))}

      {/* Yellow Safety Perimeter Edge Channels + Parametric Bolts */}
      {[-1, 1].map((side) => {
        const pz = side * (halfWid - edgePlateThickness / 2 + 0.01)
        const boltY = WEIGHBRIDGE_Y.deckTop + edgeBoltHeight / 2 + 0.014
        return (
          <group key={`edge-${side}`}>
            {/* Upper perimeter flange plate */}
            <mesh
              position={[0, WEIGHBRIDGE_Y.deckTop - edgePlateHeight / 2 + 0.016, pz]}
              castShadow
              receiveShadow
            >
              <boxGeometry
                args={[platformLength + 0.04, edgePlateHeight, edgePlateThickness]}
              />
              <meshStandardMaterial
                color="#F2B51B"
                metalness={0.22}
                roughness={0.42}
              />
            </mesh>

            {/* Parametric hex bolts along top of yellow perimeter plate */}
            {boltPositions.map((bx) => (
              <mesh key={`eb-${side}-${bx}`} position={[bx, boltY, pz]}>
                <cylinderGeometry
                  args={[
                    edgeBoltDiameter / 2,
                    edgeBoltDiameter / 2,
                    edgeBoltHeight,
                    6,
                  ]}
                />
                <meshStandardMaterial
                  color="#494540"
                  metalness={0.82}
                  roughness={0.28}
                />
              </mesh>
            ))}
          </group>
        )
      })}

      {/* End Yellow Edge Protection Plates + Bolts */}
      {[-1, 1].map((endSign) => {
        const ex = endSign * (halfLen - 0.015)
        return (
          <group key={`endcap-${endSign}`}>
            <mesh
              position={[ex, WEIGHBRIDGE_Y.deckTop - edgePlateHeight / 2 + 0.016, 0]}
              castShadow
            >
              <boxGeometry
                args={[0.045, edgePlateHeight, platformWidth + 0.02]}
              />
              <meshStandardMaterial
                color="#F2B51B"
                metalness={0.22}
                roughness={0.42}
              />
            </mesh>
            {[-0.85, -0.42, 0, 0.42, 0.85].map((bz) => (
              <mesh
                key={`endbolt-${endSign}-${bz}`}
                position={[ex, WEIGHBRIDGE_Y.deckTop + 0.021, bz]}
              >
                <cylinderGeometry
                  args={[
                    edgeBoltDiameter / 2,
                    edgeBoltDiameter / 2,
                    edgeBoltHeight,
                    6,
                  ]}
                />
                <meshStandardMaterial
                  color="#494540"
                  metalness={0.82}
                  roughness={0.28}
                />
              </mesh>
            ))}
          </group>
        )
      })}
    </group>
  )
}
