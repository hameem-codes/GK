import { useEffect, useMemo } from 'react'
import { WEIGHBRIDGE_DIMS } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'
import { createConcreteSurfaceTexture } from './weighbridgeTextures'

interface FoundationPedestalProps {
  positions: [number, number, number][]
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

export function FoundationPedestal({
  positions,
  selectedPart,
  onSelect,
}: FoundationPedestalProps) {
  const concreteTex = useMemo(() => createConcreteSurfaceTexture(false), [])

  useEffect(() => {
    return () => {
      concreteTex.dispose()
    }
  }, [concreteTex])

  const isSelected = selectedPart === 'foundation-pedestal'
  const { foundationLength, foundationHeight, foundationWidth } =
    WEIGHBRIDGE_DIMS

  return (
    <group
      name="foundation_pedestals"
      onClick={(e) => {
        e.stopPropagation()
        onSelect('foundation-pedestal')
      }}
    >
      {positions.map(([x, _y, z], idx) => (
        <mesh
          key={`ped-${idx}`}
          position={[x, foundationHeight / 2, z]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[foundationLength, foundationHeight, foundationWidth]}
          />
          <meshStandardMaterial
            map={concreteTex}
            color={isSelected ? '#e0cbb8' : '#ffffff'}
            roughness={0.92}
          />
        </mesh>
      ))}
    </group>
  )
}
