import { getSupportPositions } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'
import { ConcretePit } from './ConcretePit'
import { CrossIBeam } from './CrossIBeam'
import { ElectricalCables } from './ElectricalCables'
import { FoundationPedestal } from './FoundationPedestal'
import { JunctionBox } from './JunctionBox'
import { LoadCellAssembly } from './LoadCellAssembly'
import { MainIBeam } from './MainIBeam'
import { SafetyHandrail } from './SafetyHandrail'
import { WeighbridgePlatform } from './WeighbridgePlatform'

interface ModelProps {
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

export function PitTypeWeighbridgeModel({
  selectedPart,
  onSelect,
}: ModelProps) {
  const supportPositions = getSupportPositions()

  return (
    <group name="pittype_configuration" position={[0, -0.34, 0]}>
      <ConcretePit selectedPart={selectedPart} onSelect={onSelect} />
      <WeighbridgePlatform selectedPart={selectedPart} onSelect={onSelect} />
      <MainIBeam selectedPart={selectedPart} onSelect={onSelect} />
      <CrossIBeam selectedPart={selectedPart} onSelect={onSelect} />
      <FoundationPedestal
        positions={supportPositions}
        selectedPart={selectedPart}
        onSelect={onSelect}
      />
      <LoadCellAssembly
        positions={supportPositions}
        selectedPart={selectedPart}
        onSelect={onSelect}
      />
      {/* Vertical drop mounting bracket + Pit-type Junction Box facing cutaway opening */}
      <mesh position={[-3.04, 0.58, 0]} castShadow>
        <boxGeometry args={[0.04, 0.24, 0.12]} />
        <meshStandardMaterial color="#383c42" metalness={0.65} roughness={0.4} />
      </mesh>
      <JunctionBox
        position={[-3.12, 0.4, 0.0]}
        rotationY={-Math.PI / 2}
        selectedPart={selectedPart}
        onSelect={onSelect}
      />
      <ElectricalCables config="pittype" />
      <SafetyHandrail selectedPart={selectedPart} onSelect={onSelect} />
    </group>
  )
}
