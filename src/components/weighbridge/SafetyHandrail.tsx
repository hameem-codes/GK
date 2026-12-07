import { WEIGHBRIDGE_DIMS, WEIGHBRIDGE_Y } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'

interface SafetyHandrailProps {
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

function HandrailRun({
  xStart,
  xEnd,
  z,
  sideSign,
  isLeftBay,
  isSelected,
}: {
  xStart: number
  xEnd: number
  z: number
  sideSign: number
  isLeftBay: boolean
  isSelected: boolean
}) {
  const length = xEnd - xStart
  const segLen = length / 3
  const postXs = [xStart + 0.04, (xStart + xEnd) / 2, xEnd - 0.04]
  const baseY = WEIGHBRIDGE_Y.deckTop
  const topY = baseY + WEIGHBRIDGE_DIMS.handrailHeight
  const postR = WEIGHBRIDGE_DIMS.handrailPostRadius
  const railR = WEIGHBRIDGE_DIMS.handrailTopRailRadius

  // Match reference: outer post is yellow, center post is yellow/white, inner aisle post is white
  const getPostColor = (idx: number) => {
    if (isSelected) return '#A45F3A'
    if (isLeftBay) return idx === 2 ? '#f4f2ee' : '#F2B51B'
    return idx === 0 ? '#f4f2ee' : '#F2B51B'
  }

  return (
    <group>
      {/* Vertical posts with side-mounted bolted L-brackets */}
      {postXs.map((px, idx) => (
        <group key={`post-${idx}`} position={[px, baseY, z]}>
          {/* Mounting bracket on perimeter edge */}
          <mesh position={[0, -0.02, 0.025 * sideSign]} castShadow>
            <boxGeometry args={[0.08, 0.08, 0.05]} />
            <meshStandardMaterial
              color={getPostColor(idx)}
              metalness={0.25}
              roughness={0.38}
            />
          </mesh>
          {/* Vertical stanchion post */}
          <mesh
            position={[0, WEIGHBRIDGE_DIMS.handrailHeight / 2, 0]}
            castShadow
          >
            <cylinderGeometry
              args={[postR, postR, WEIGHBRIDGE_DIMS.handrailHeight, 12]}
            />
            <meshStandardMaterial
              color={getPostColor(idx)}
              metalness={0.25}
              roughness={0.38}
            />
          </mesh>
        </group>
      ))}

      {/* Single top horizontal rail painted in industrial Yellow / Black / White bands */}
      <mesh
        position={[xStart + segLen * 0.5, topY, z]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[railR, railR, segLen, 14]} />
        <meshStandardMaterial
          color={
            isSelected ? '#A45F3A' : isLeftBay ? '#F2B51B' : '#f4f2ee'
          }
          metalness={0.22}
          roughness={0.36}
        />
      </mesh>
      <mesh
        position={[(xStart + xEnd) / 2, topY, z]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[railR, railR, segLen, 14]} />
        <meshStandardMaterial color="#222120" metalness={0.3} roughness={0.42} />
      </mesh>
      <mesh
        position={[xEnd - segLen * 0.5, topY, z]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[railR, railR, segLen, 14]} />
        <meshStandardMaterial
          color={
            isSelected ? '#A45F3A' : isLeftBay ? '#f4f2ee' : '#F2B51B'
          }
          metalness={0.22}
          roughness={0.36}
        />
      </mesh>
    </group>
  )
}

export function SafetyHandrail({
  selectedPart,
  onSelect,
}: SafetyHandrailProps) {
  const isSelected = selectedPart === 'safety-handrail'
  const edgeZ = WEIGHBRIDGE_DIMS.platformWidth / 2 - 0.035

  return (
    <group
      name="safety_handrails"
      onClick={(e) => {
        e.stopPropagation()
        onSelect('safety-handrail')
      }}
    >
      {WEIGHBRIDGE_DIMS.handrailRuns.map((run, idx) => (
        <group key={`hr-pair-${idx}`}>
          <HandrailRun
            xStart={run.xStart}
            xEnd={run.xEnd}
            z={-edgeZ}
            sideSign={-1}
            isLeftBay={idx === 0}
            isSelected={isSelected}
          />
          <HandrailRun
            xStart={run.xStart}
            xEnd={run.xEnd}
            z={edgeZ}
            sideSign={1}
            isLeftBay={idx === 0}
            isSelected={isSelected}
          />
        </group>
      ))}
    </group>
  )
}
