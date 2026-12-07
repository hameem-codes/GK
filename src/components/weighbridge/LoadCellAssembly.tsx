import { WEIGHBRIDGE_DIMS, WEIGHBRIDGE_Y } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'

interface LoadCellAssemblyProps {
  positions: [number, number, number][]
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

export function LoadCellAssembly({
  positions,
  selectedPart,
  onSelect,
}: LoadCellAssemblyProps) {
  const isSelected = selectedPart === 'load-cells'
  const {
    loadCellHeight,
    loadCellPlateSize,
    loadCellPlateThickness,
    loadCellBodyRadius,
    loadCellCollarRadius,
    loadCellBoltDiameter,
  } = WEIGHBRIDGE_DIMS

  const baseY = WEIGHBRIDGE_Y.pedestalTop
  const boltOffset = loadCellPlateSize * 0.34
  const boltR = loadCellBoltDiameter / 2
  const bodyHeight = loadCellHeight - loadCellPlateThickness * 2

  return (
    <group
      name="load_cell_assemblies"
      onClick={(e) => {
        e.stopPropagation()
        onSelect('load-cells')
      }}
    >
      {positions.map(([x, _y, z], idx) => (
        <group key={`lc-${idx}`} position={[x, baseY, z]}>
          {/* Lower Steel Base Plate anchored to Foundation Pedestal */}
          <mesh
            position={[0, loadCellPlateThickness / 2, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry
              args={[loadCellPlateSize, loadCellPlateThickness, loadCellPlateSize]}
            />
            <meshStandardMaterial
              color={isSelected ? '#A45F3A' : '#2e3136'}
              metalness={0.74}
              roughness={0.34}
            />
          </mesh>

          {/* 4 Corner Anchor Hex Bolts + Washers on Lower Plate */}
          {[-boltOffset, boltOffset].map((bx) =>
            [-boltOffset, boltOffset].map((bz) => (
              <mesh
                key={`lb-${bx}-${bz}`}
                position={[bx, loadCellPlateThickness + 0.01, bz]}
                castShadow
              >
                <cylinderGeometry args={[boltR, boltR, 0.02, 6]} />
                <meshStandardMaterial
                  color="#d6d2ca"
                  metalness={0.86}
                  roughness={0.24}
                />
              </mesh>
            )),
          )}

          {/* Lower Load Cup */}
          <mesh
            position={[0, loadCellPlateThickness + 0.018, 0]}
            castShadow
          >
            <cylinderGeometry
              args={[loadCellCollarRadius, loadCellCollarRadius * 1.12, 0.036, 24]}
            />
            <meshStandardMaterial
              color={isSelected ? '#d4824f' : '#c0c4ca'}
              metalness={0.85}
              roughness={0.24}
            />
          </mesh>

          {/* Brushed Stainless-Steel Compression Sensor Body */}
          <mesh position={[0, loadCellHeight / 2, 0]} castShadow>
            <cylinderGeometry
              args={[loadCellBodyRadius, loadCellBodyRadius, bodyHeight, 24]}
            />
            <meshStandardMaterial
              color={isSelected ? '#f2a26b' : '#e2e5ea'}
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>

          {/* Strain-Gauge Sealing Ring */}
          <mesh position={[0, loadCellHeight / 2, 0]} castShadow>
            <cylinderGeometry
              args={[loadCellCollarRadius, loadCellCollarRadius, 0.03, 24]}
            />
            <meshStandardMaterial
              color={isSelected ? '#A45F3A' : '#9aa0a8'}
              metalness={0.8}
              roughness={0.28}
            />
          </mesh>

          {/* Upper Load Cup */}
          <mesh
            position={[0, loadCellHeight - loadCellPlateThickness - 0.018, 0]}
            castShadow
          >
            <cylinderGeometry
              args={[loadCellCollarRadius * 1.12, loadCellCollarRadius, 0.036, 24]}
            />
            <meshStandardMaterial
              color={isSelected ? '#d4824f' : '#c0c4ca'}
              metalness={0.85}
              roughness={0.24}
            />
          </mesh>

          {/* Upper Saddle Plate bolted to Main I-Beam Bottom Flange */}
          <mesh
            position={[0, loadCellHeight - loadCellPlateThickness / 2, 0]}
            castShadow
          >
            <boxGeometry
              args={[
                loadCellPlateSize * 0.92,
                loadCellPlateThickness,
                loadCellPlateSize * 0.92,
              ]}
            />
            <meshStandardMaterial
              color={isSelected ? '#A45F3A' : '#2e3136'}
              metalness={0.74}
              roughness={0.34}
            />
          </mesh>

          {/* 4 Upper Saddle Hex Bolts */}
          {[-boltOffset * 0.85, boltOffset * 0.85].map((bx) =>
            [-boltOffset * 0.85, boltOffset * 0.85].map((bz) => (
              <mesh
                key={`ub-${bx}-${bz}`}
                position={[
                  bx,
                  loadCellHeight - loadCellPlateThickness - 0.01,
                  bz,
                ]}
              >
                <cylinderGeometry args={[boltR, boltR, 0.02, 6]} />
                <meshStandardMaterial
                  color="#d6d2ca"
                  metalness={0.86}
                  roughness={0.24}
                />
              </mesh>
            )),
          )}
        </group>
      ))}
    </group>
  )
}
