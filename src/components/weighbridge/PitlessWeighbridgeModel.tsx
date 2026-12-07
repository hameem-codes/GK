import { getSupportPositions, WEIGHBRIDGE_DIMS } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'
import { ConcreteRamp } from './ConcreteRamp'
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

export function PitlessWeighbridgeModel({
  selectedPart,
  onSelect,
}: ModelProps) {
  const supportPositions = getSupportPositions()
  const halfZ = WEIGHBRIDGE_DIMS.mainBeamSpacingZ / 2

  return (
    <group name="pitless_configuration" position={[0, -0.34, 0]}>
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
      <JunctionBox
        position={[-0.45, 0.62, halfZ + 0.2]}
        selectedPart={selectedPart}
        onSelect={onSelect}
      />
      <ElectricalCables config="pitless" />
      <SafetyHandrail selectedPart={selectedPart} onSelect={onSelect} />
      <ConcreteRamp selectedPart={selectedPart} onSelect={onSelect} />
    </group>
  )
}
