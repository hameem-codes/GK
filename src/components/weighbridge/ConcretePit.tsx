import { useEffect, useMemo } from 'react'
import { WEIGHBRIDGE_DIMS, WEIGHBRIDGE_Y } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'
import { createConcreteSurfaceTexture } from './weighbridgeTextures'

interface ConcretePitProps {
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

export function ConcretePit({ selectedPart, onSelect }: ConcretePitProps) {
  const concreteTex = useMemo(() => createConcreteSurfaceTexture(false), [])

  useEffect(() => {
    return () => {
      concreteTex.dispose()
    }
  }, [concreteTex])

  const isSelected = selectedPart === 'concrete-pit'
  const wallColor = isSelected ? '#e0cbb8' : '#ffffff'
  const { pitDepth, pitFloorThickness, platformWidth } = WEIGHBRIDGE_DIMS

  const pitTopY = WEIGHBRIDGE_Y.deckTop
  const halfDeckZ = platformWidth / 2
  const grateOffsetZ = halfDeckZ + 0.08
  const wallStartZ = halfDeckZ + 0.16

  return (
    <group
      name="concrete_pit"
      onClick={(e) => {
        e.stopPropagation()
        onSelect('concrete-pit')
      }}
    >
      {/* Pit Concrete Floor (flush with front cutaway x = -4.15 to +4.85) */}
      <mesh position={[0.35, -pitFloorThickness / 2, 0]} receiveShadow>
        <boxGeometry args={[9.0, pitFloorThickness, 4.7]} />
        <meshStandardMaterial
          map={concreteTex}
          color={wallColor}
          roughness={0.92}
        />
      </mesh>

      {/* Left Concrete Retaining Wall & Surrounding Slab (cutaway at x = -4.15) */}
      <mesh
        position={[0.35, pitDepth / 2, -(wallStartZ + 0.55)]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[9.0, pitDepth, 1.1]} />
        <meshStandardMaterial
          map={concreteTex}
          color={wallColor}
          roughness={0.9}
        />
      </mesh>

      {/* Right Wide Concrete Apron Slab (cutaway at x = -3.05 so front-right Load Cell & 400mm I-Beam are exposed!) */}
      <mesh
        position={[0.9, pitDepth / 2, wallStartZ + 0.62]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[7.9, pitDepth, 1.24]} />
        <meshStandardMaterial
          map={concreteTex}
          color={wallColor}
          roughness={0.9}
        />
      </mesh>

      {/* Far-End Concrete Approach Slab (flush with platform deck at y = 0.88) */}
      <mesh position={[4.35, pitDepth / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.0, pitDepth, 2.48]} />
        <meshStandardMaterial
          map={concreteTex}
          color={wallColor}
          roughness={0.9}
        />
      </mesh>

      {/* Perimeter Steel Drainage Grating Channels */}
      <mesh position={[0.25, pitTopY - 0.01, -grateOffsetZ]} receiveShadow>
        <boxGeometry args={[8.1, 0.02, 0.14]} />
        <meshStandardMaterial
          color="#363a40"
          metalness={0.62}
          roughness={0.45}
        />
      </mesh>
      <mesh position={[0.9, pitTopY - 0.01, grateOffsetZ]} receiveShadow>
        <boxGeometry args={[7.8, 0.02, 0.14]} />
        <meshStandardMaterial
          color="#363a40"
          metalness={0.62}
          roughness={0.45}
        />
      </mesh>
    </group>
  )
}
