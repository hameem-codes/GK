import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { WEIGHBRIDGE_DIMS, WEIGHBRIDGE_Y } from '../../data/weighbridgeDimensions'
import type { InstallationConfig } from '../../data/weighbridgeConfig'

interface ElectricalCablesProps {
  config: InstallationConfig
}

export function ElectricalCables({ config }: ElectricalCablesProps) {
  const { cableRadius, mainBeamSpacingZ, junctionBoxHeight } = WEIGHBRIDGE_DIMS
  const halfZ = mainBeamSpacingZ / 2
  const lcY = WEIGHBRIDGE_Y.pedestalTop + WEIGHBRIDGE_DIMS.loadCellHeight / 2

  const cableGeometries = useMemo(() => {
    if (config === 'pitless') {
      // Side-mounted Junction Box at [-0.45, 0.62, halfZ + 0.2]
      const jbX = -0.45
      const jbY = 0.62 - junctionBoxHeight / 2 - 0.02
      const jbZ = halfZ + 0.2

      return [
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(-3.2, lcY, halfZ),
            new THREE.Vector3(-1.9, lcY + 0.04, halfZ + 0.08),
            new THREE.Vector3(jbX - 0.2, jbY - 0.14, jbZ - 0.04),
            new THREE.Vector3(jbX - 0.1, jbY, jbZ),
          ]),
          28,
          cableRadius,
          8,
          false,
        ),
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.0, lcY, halfZ),
            new THREE.Vector3(-0.18, lcY + 0.03, halfZ + 0.12),
            new THREE.Vector3(jbX - 0.033, jbY - 0.12, jbZ - 0.02),
            new THREE.Vector3(jbX - 0.033, jbY, jbZ),
          ]),
          22,
          cableRadius,
          8,
          false,
        ),
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(3.2, lcY, halfZ),
            new THREE.Vector3(1.5, lcY + 0.04, halfZ + 0.08),
            new THREE.Vector3(jbX + 0.14, jbY - 0.14, jbZ - 0.03),
            new THREE.Vector3(jbX + 0.033, jbY, jbZ),
          ]),
          30,
          cableRadius,
          8,
          false,
        ),
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([
            new THREE.Vector3(0.0, lcY, -halfZ),
            new THREE.Vector3(-0.3, lcY + 0.12, 0.0),
            new THREE.Vector3(jbX + 0.1, jbY - 0.14, halfZ + 0.08),
            new THREE.Vector3(jbX + 0.1, jbY, jbZ),
          ]),
          28,
          cableRadius,
          8,
          false,
        ),
      ]
    }

    // Pit-type: Junction Box inside front cutaway pit cavity at [-3.12, 0.40, 0.0] rotated -90° around Y
    const jbX = -3.12
    const jbY = 0.4 - junctionBoxHeight / 2 - 0.02

    return [
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-3.2, lcY, -halfZ),
          new THREE.Vector3(-3.16, 0.14, -0.45),
          new THREE.Vector3(jbX, 0.14, -0.15),
          new THREE.Vector3(jbX, jbY, -0.1),
        ]),
        22,
        cableRadius,
        8,
        false,
      ),
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-3.2, lcY, halfZ),
          new THREE.Vector3(-3.16, 0.14, 0.45),
          new THREE.Vector3(jbX, 0.14, 0.15),
          new THREE.Vector3(jbX, jbY, 0.1),
        ]),
        22,
        cableRadius,
        8,
        false,
      ),
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.0, lcY, halfZ),
          new THREE.Vector3(-1.4, 0.16, 0.42),
          new THREE.Vector3(jbX + 0.14, 0.14, 0.08),
          new THREE.Vector3(jbX, jbY, 0.033),
        ]),
        26,
        cableRadius,
        8,
        false,
      ),
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.0, lcY, -halfZ),
          new THREE.Vector3(-1.4, 0.16, -0.42),
          new THREE.Vector3(jbX + 0.14, 0.14, -0.08),
          new THREE.Vector3(jbX, jbY, -0.033),
        ]),
        26,
        cableRadius,
        8,
        false,
      ),
    ]
  }, [config, cableRadius, halfZ, lcY, junctionBoxHeight])

  useEffect(() => {
    return () => {
      cableGeometries.forEach((g) => g.dispose())
    }
  }, [cableGeometries])

  return (
    <group name="electrical_cables">
      {cableGeometries.map((geo, idx) => (
        <mesh key={`cable-${config}-${idx}`} geometry={geo} castShadow>
          <meshStandardMaterial
            color="#1c1b19"
            roughness={0.72}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}
