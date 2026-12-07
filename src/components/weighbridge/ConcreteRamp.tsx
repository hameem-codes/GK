import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { WEIGHBRIDGE_DIMS, WEIGHBRIDGE_Y } from '../../data/weighbridgeDimensions'
import type { WeighbridgePartId } from '../../data/weighbridgeConfig'
import { createConcreteSurfaceTexture } from './weighbridgeTextures'

interface ConcreteRampProps {
  selectedPart: WeighbridgePartId | null
  onSelect: (id: WeighbridgePartId) => void
}

const GROOVE_FRACTIONS = [0.14, 0.25, 0.36, 0.47, 0.58, 0.69, 0.8, 0.9]

export function ConcreteRamp({ selectedPart, onSelect }: ConcreteRampProps) {
  const concreteTex = useMemo(() => createConcreteSurfaceTexture(false), [])

  const {
    platformLength,
    rampLength,
    rampWidth,
    rampToeHeight,
    rampYellowEdgeWidth,
  } = WEIGHBRIDGE_DIMS
  const rampTopY = WEIGHBRIDGE_Y.deckTop

  const rampGeo = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.lineTo(rampLength, 0)
    shape.lineTo(rampLength, rampTopY)
    shape.lineTo(0, rampToeHeight)
    shape.closePath()

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: rampWidth - 0.02,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    })
    geo.translate(0, 0, -(rampWidth - 0.02) / 2)
    return geo
  }, [rampLength, rampTopY, rampToeHeight, rampWidth])

  useEffect(() => {
    return () => {
      concreteTex.dispose()
      rampGeo.dispose()
    }
  }, [concreteTex, rampGeo])

  const isSelected = selectedPart === 'approach-ramp'
  const halfPlatform = platformLength / 2
  const outerX = halfPlatform + rampLength
  const slopeAngle = Math.atan2(rampTopY - rampToeHeight, rampLength)
  const slopeLen = Math.hypot(rampLength, rampTopY - rampToeHeight)
  const stripeOffsetZ = rampWidth / 2 - rampYellowEdgeWidth / 2 - 0.015

  return (
    <group
      name="approach_ramps"
      onClick={(e) => {
        e.stopPropagation()
        onSelect('approach-ramp')
      }}
    >
      {/* Foreground Left Approach Ramp */}
      <group name="approach_ramp_left">
        <mesh
          geometry={rampGeo}
          position={[-outerX, 0, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={concreteTex}
            color={isSelected ? '#e0cbb8' : '#ffffff'}
            roughness={0.9}
          />
        </mesh>

        {/* Transverse traction grooves along sloped driving surface */}
        {GROOVE_FRACTIONS.map((t) => {
          const gx = -(halfPlatform + rampLength * (1 - t))
          const gy = rampToeHeight + (rampTopY - rampToeHeight) * t + 0.013
          return (
            <mesh
              key={`l-groove-${t}`}
              position={[gx, gy, 0]}
              rotation={[0, 0, slopeAngle]}
            >
              <boxGeometry args={[0.022, 0.005, rampWidth - 0.24]} />
              <meshStandardMaterial color="#8f877d" roughness={0.95} />
            </mesh>
          )
        })}

        {[-stripeOffsetZ, stripeOffsetZ].map((sz) => (
          <group key={`l-edge-${sz}`}>
            <mesh
              position={[
                -(halfPlatform + rampLength / 2),
                (rampTopY + rampToeHeight) / 2 + 0.012,
                sz,
              ]}
              rotation={[0, 0, slopeAngle]}
            >
              <boxGeometry
                args={[slopeLen - 0.02, 0.014, rampYellowEdgeWidth]}
              />
              <meshStandardMaterial color="#F2B51B" roughness={0.52} />
            </mesh>
            {/* Vertical yellow toe face */}
            <mesh position={[-outerX - 0.008, rampToeHeight / 2 + 0.004, sz]}>
              <boxGeometry
                args={[0.02, rampToeHeight + 0.012, rampYellowEdgeWidth]}
              />
              <meshStandardMaterial color="#F2B51B" roughness={0.52} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Background Right Approach Ramp */}
      <group name="approach_ramp_right">
        <mesh
          geometry={rampGeo}
          position={[outerX, 0, 0]}
          rotation={[0, Math.PI, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={concreteTex}
            color={isSelected ? '#e0cbb8' : '#ffffff'}
            roughness={0.9}
          />
        </mesh>

        {GROOVE_FRACTIONS.map((t) => {
          const gx = halfPlatform + rampLength * (1 - t)
          const gy = rampToeHeight + (rampTopY - rampToeHeight) * t + 0.013
          return (
            <mesh
              key={`r-groove-${t}`}
              position={[gx, gy, 0]}
              rotation={[0, 0, -slopeAngle]}
            >
              <boxGeometry args={[0.022, 0.005, rampWidth - 0.24]} />
              <meshStandardMaterial color="#8f877d" roughness={0.95} />
            </mesh>
          )
        })}

        {[-stripeOffsetZ, stripeOffsetZ].map((sz) => (
          <mesh
            key={`r-edge-${sz}`}
            position={[
              halfPlatform + rampLength / 2,
              (rampTopY + rampToeHeight) / 2 + 0.012,
              sz,
            ]}
            rotation={[0, 0, -slopeAngle]}
          >
            <boxGeometry args={[slopeLen - 0.02, 0.014, rampYellowEdgeWidth]} />
            <meshStandardMaterial color="#F2B51B" roughness={0.52} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
