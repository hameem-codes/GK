import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { WEIGHBRIDGE_DIMS } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'

interface JunctionBoxProps {
  position: [number, number, number]
  rotationY?: number
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

export function JunctionBox({
  position,
  rotationY = 0,
  selectedPart,
  onSelect,
}: JunctionBoxProps) {
  const { junctionBoxWidth, junctionBoxHeight, junctionBoxDepth } =
    WEIGHBRIDGE_DIMS

  const boxGeo = useMemo(() => {
    const w = junctionBoxWidth
    const h = junctionBoxHeight
    const r = 0.022
    const shape = new THREE.Shape()
    shape.moveTo(-w / 2 + r, -h / 2)
    shape.lineTo(w / 2 - r, -h / 2)
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r)
    shape.lineTo(w / 2, h / 2 - r)
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2)
    shape.lineTo(-w / 2 + r, h / 2)
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r)
    shape.lineTo(-w / 2, -h / 2 + r)
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2)

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: junctionBoxDepth,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    })
    geo.translate(0, 0, -junctionBoxDepth / 2)
    return geo
  }, [junctionBoxWidth, junctionBoxHeight, junctionBoxDepth])

  useEffect(() => {
    return () => {
      boxGeo.dispose()
    }
  }, [boxGeo])

  const isSelected = selectedPart === 'junction-box'
  const glandXs = [-0.1, -0.033, 0.033, 0.1]

  return (
    <group
      name="junction_box"
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation()
        onSelect('junction-box')
      }}
    >
      {/* Stand-off Mounting Brackets */}
      {[-0.12, 0.12].map((bx) => (
        <mesh key={`jb-brk-${bx}`} position={[bx, 0, -0.095]}>
          <boxGeometry args={[0.034, 0.18, 0.13]} />
          <meshStandardMaterial
            color="#35383e"
            metalness={0.65}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Main Enclosure Body */}
      <mesh geometry={boxGeo} castShadow>
        <meshStandardMaterial
          color={isSelected ? '#A45F3A' : '#c8c5be'}
          metalness={0.42}
          roughness={0.38}
        />
      </mesh>

      {/* Front Cover Lid */}
      <mesh position={[0, 0, junctionBoxDepth / 2 + 0.014]}>
        <boxGeometry
          args={[junctionBoxWidth - 0.04, junctionBoxHeight - 0.04, 0.014]}
        />
        <meshStandardMaterial
          color={isSelected ? '#c67a50' : '#dad7d0'}
          metalness={0.32}
          roughness={0.34}
        />
      </mesh>

      {/* 4 Corner Lid Fastening Screws */}
      {[-junctionBoxWidth * 0.36, junctionBoxWidth * 0.36].map((sx) =>
        [-junctionBoxHeight * 0.34, junctionBoxHeight * 0.34].map((sy) => (
          <mesh
            key={`jb-sc-${sx}-${sy}`}
            position={[sx, sy, junctionBoxDepth / 2 + 0.024]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.009, 0.009, 0.01, 8]} />
            <meshStandardMaterial
              color="#7a7770"
              metalness={0.85}
              roughness={0.25}
            />
          </mesh>
        )),
      )}

      {/* 4 Bottom Compression Cable Glands */}
      {glandXs.map((gx, idx) => (
        <mesh
          key={`gland-${idx}`}
          position={[gx, -junctionBoxHeight / 2 - 0.02, 0]}
        >
          <cylinderGeometry args={[0.016, 0.018, 0.044, 12]} />
          <meshStandardMaterial
            color="#242220"
            metalness={0.35}
            roughness={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}
