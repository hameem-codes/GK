import { Component, Suspense, useEffect, useRef, useState } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from '@react-three/drei'
import { Maximize2, Minus, Plus, RotateCcw, RotateCw } from 'lucide-react'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import {
  calloutsByConfig,
  type CalloutSpec,
  type InstallationConfig,
  type WeighbridgePartId,
} from '../../data/weighbridgeConfig'
import { ComponentHotspot, type ProjectedCallout } from './ComponentHotspot'
import { PitlessWeighbridgeModel } from './PitlessWeighbridgeModel'
import { PitTypeWeighbridgeModel } from './PitTypeWeighbridgeModel'

interface WeighbridgeSceneProps {
  config: InstallationConfig
  selectedPart: WeighbridgePartId | null
  onSelectPart: (id: WeighbridgePartId) => void
  prefersReducedMotion: boolean
}

const CAMERA_PRESETS: Record<
  InstallationConfig,
  { pos: THREE.Vector3; target: THREE.Vector3 }
> = {
  pitless: {
    pos: new THREE.Vector3(-6.9, 3.3, 7.65),
    target: new THREE.Vector3(-0.35, 0.35, 0.0),
  },
  pittype: {
    pos: new THREE.Vector3(-6.65, 1.72, 2.85),
    target: new THREE.Vector3(-0.85, 0.42, 0.0),
  },
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(_err: Error, _info: ErrorInfo) {}
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

function CalloutProjector({
  callouts,
  onProject,
}: {
  callouts: CalloutSpec[]
  onProject: (map: Record<string, ProjectedCallout>) => void
}) {
  const { camera, size } = useThree()
  const vecRef = useRef(new THREE.Vector3())
  const lastHashRef = useRef('')

  useFrame(() => {
    const w = size.width
    const h = size.height
    if (w === 0 || h === 0) return

    const compact = w < 560
    const padX = compact ? 64 : 96
    const padY = 28
    const bottomSafe = 74
    const minW = compact ? 105 : 148
    const minH = compact ? 34 : 44

    const items: ProjectedCallout[] = callouts.map((c) => {
      vecRef.current.set(c.position[0], c.position[1] - 0.34, c.position[2])
      vecRef.current.project(camera)
      const ax = (vecRef.current.x * 0.5 + 0.5) * w
      const ay = (-vecRef.current.y * 0.5 + 0.5) * h
      const scale = compact ? 0.62 : 1
      const lx = THREE.MathUtils.clamp(
        ax + c.labelBias[0] * scale,
        padX,
        w - padX,
      )
      const ly = THREE.MathUtils.clamp(
        ay + c.labelBias[1] * scale,
        padY,
        h - bottomSafe,
      )

      return {
        id: c.id,
        ax,
        ay,
        lx,
        ly,
        visible: vecRef.current.z < 1,
      }
    })

    // Pairwise collision avoidance
    for (let iter = 0; iter < 5; iter++) {
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i]
          const b = items[j]
          const dx = b.lx - a.lx
          const dy = b.ly - a.ly
          const ox = minW - Math.abs(dx)
          const oy = minH - Math.abs(dy)
          if (ox > 0 && oy > 0) {
            if (oy < ox) {
              const push = oy * 0.55
              const sign = dy >= 0 ? 1 : -1
              a.ly = THREE.MathUtils.clamp(
                a.ly - sign * push,
                padY,
                h - bottomSafe,
              )
              b.ly = THREE.MathUtils.clamp(
                b.ly + sign * push,
                padY,
                h - bottomSafe,
              )
            } else {
              const push = ox * 0.55
              const sign = dx >= 0 ? 1 : -1
              a.lx = THREE.MathUtils.clamp(a.lx - sign * push, padX, w - padX)
              b.lx = THREE.MathUtils.clamp(b.lx + sign * push, padX, w - padX)
            }
          }
        }
      }
    }

    const hash = items
      .map(
        (p) =>
          `${p.id}:${Math.round(p.ax)},${Math.round(p.ay)},${Math.round(p.lx)},${Math.round(p.ly)}`,
      )
      .join('|')

    if (hash !== lastHashRef.current) {
      lastHashRef.current = hash
      const map: Record<string, ProjectedCallout> = {}
      items.forEach((p) => {
        map[p.id] = p
      })
      onProject(map)
    }
  })

  return null
}

function CameraGlide({
  controlsRef,
  targetGoal,
  posGoal,
  onDone,
  prefersReducedMotion,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>
  targetGoal: THREE.Vector3 | null
  posGoal: THREE.Vector3 | null
  onDone: () => void
  prefersReducedMotion: boolean
}) {
  useFrame((_, delta) => {
    const controls = controlsRef.current
    if (!controls || (!targetGoal && !posGoal)) return
    const step = prefersReducedMotion ? 1 : Math.min(1, delta * 5)
    let finished = true

    if (targetGoal) {
      controls.target.lerp(targetGoal, step)
      if (controls.target.distanceTo(targetGoal) > 0.02) finished = false
    }
    if (posGoal) {
      controls.object.position.lerp(posGoal, step)
      if (controls.object.position.distanceTo(posGoal) > 0.03) finished = false
    }

    controls.update()
    if (finished) onDone()
  })

  return null
}

function SceneFallback({
  callouts,
  selectedPart,
  onSelectPart,
}: {
  callouts: CalloutSpec[]
  selectedPart: WeighbridgePartId | null
  onSelectPart: (id: WeighbridgePartId) => void
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#EDE6DC]">
      <img
        src="/assets/gkay-weighbridge-background.webp"
        alt="G-Kay electronic weighbridge"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#292522]/25" aria-hidden="true" />
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
        {callouts.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelectPart(c.id)}
            className={`rounded-lg border px-2.5 py-1 font-sans text-xs font-semibold ${
              selectedPart === c.id
                ? 'border-[#A45F3A] bg-[#40291D] text-white'
                : 'border-[#292522]/15 bg-white/95 text-[#292522]'
            }`}
          >
            {c.title}
          </button>
        ))}
      </div>
    </div>
  )
}

export function WeighbridgeScene({
  config,
  selectedPart,
  onSelectPart,
  prefersReducedMotion,
}: WeighbridgeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const [webglReady, setWebglReady] = useState(true)
  const [projected, setProjected] = useState<Record<string, ProjectedCallout>>(
    {},
  )
  const [targetGoal, setTargetGoal] = useState<THREE.Vector3 | null>(null)
  const [posGoal, setPosGoal] = useState<THREE.Vector3 | null>(null)

  const callouts = calloutsByConfig[config]
  const activePreset = CAMERA_PRESETS[config]

  useEffect(() => {
    setPosGoal(activePreset.pos.clone())
    setTargetGoal(activePreset.target.clone())
  }, [config])

  useEffect(() => {
    try {
      const c = document.createElement('canvas')
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl')
      if (!gl) setWebglReady(false)
    } catch {
      setWebglReady(false)
    }
  }, [])

  const handleSelectCallout = (id: WeighbridgePartId) => {
    onSelectPart(id)
    const spec = callouts.find((c) => c.id === id)
    if (spec) {
      setTargetGoal(
        new THREE.Vector3(
          spec.cameraTarget[0] * 0.4,
          spec.cameraTarget[1] * 0.85,
          spec.cameraTarget[2] * 0.4,
        ),
      )
      setPosGoal(null)
    }
  }

  const handleZoom = (factor: number) => {
    const controls = controlsRef.current
    if (!controls) return
    setTargetGoal(null)
    setPosGoal(null)
    const cam = controls.object
    const offset = cam.position.clone().sub(controls.target)
    offset.multiplyScalar(factor)
    const dist = offset.length()
    if (dist >= 4.2 && dist <= 15) {
      cam.position.copy(controls.target).add(offset)
      controls.update()
    }
  }

  const handleReset = () => {
    setPosGoal(activePreset.pos.clone())
    setTargetGoal(activePreset.target.clone())
  }

  const handleFullscreen = () => {
    if (!containerRef.current) return
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.()
    } else {
      document.exitFullscreen?.()
    }
  }

  const fallback = (
    <SceneFallback
      callouts={callouts}
      selectedPart={selectedPart}
      onSelectPart={onSelectPart}
    />
  )

  if (!webglReady) {
    return (
      <div className="relative h-[400px] w-full sm:h-[470px] lg:h-[520px]">
        {fallback}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[400px] w-full overflow-hidden rounded-2xl bg-[#F7F0E9] sm:h-[470px] lg:h-[520px]"
    >
      <SceneErrorBoundary fallback={fallback}>
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#6D655E]">
              Loading 3D Configuration...
            </div>
          }
        >
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{
              position: [
                CAMERA_PRESETS.pitless.pos.x,
                CAMERA_PRESETS.pitless.pos.y,
                CAMERA_PRESETS.pitless.pos.z,
              ],
              fov: 36,
            }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.05,
            }}
          >
            <color attach="background" args={['#F7F0E9']} />

            {/* Procedural Studio Environment */}
            <Environment resolution={256}>
              <Lightformer
                form="rect"
                intensity={2.4}
                color="#fffaf2"
                position={[0, 6, 2]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[12, 5, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.15}
                color="#f7efe4"
                position={[-6, 3, 5]}
                rotation={[0, Math.PI / 3, 0]}
                scale={[7, 4, 1]}
              />
              <Lightformer
                form="rect"
                intensity={0.95}
                color="#eef3f8"
                position={[6, 4, -5]}
                rotation={[0, -Math.PI * 0.75, 0]}
                scale={[8, 4, 1]}
              />
            </Environment>

            <ambientLight intensity={0.48} />
            <directionalLight
              position={[-6, 9, 6]}
              intensity={1.35}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
              shadow-camera-left={-6.5}
              shadow-camera-right={6.5}
              shadow-camera-top={4.5}
              shadow-camera-bottom={-4.5}
            />
            <directionalLight position={[6, 5, -4]} intensity={0.5} />
            <directionalLight position={[2, 2.5, 8]} intensity={0.55} />
            {config === 'pittype' && (
              <pointLight
                position={[-4.1, 0.35, 0.1]}
                intensity={1.1}
                distance={6.5}
                color="#fff6ec"
              />
            )}

            {/* Exclusive Configuration Rendering (never render both at once) */}
            {config === 'pitless' ? (
              <PitlessWeighbridgeModel
                selectedPart={selectedPart}
                onSelect={handleSelectCallout}
              />
            ) : (
              <PitTypeWeighbridgeModel
                selectedPart={selectedPart}
                onSelect={handleSelectCallout}
              />
            )}

            <ContactShadows
              position={[0, -0.345, 0]}
              opacity={0.34}
              scale={16}
              blur={2.2}
              far={4}
            />

            <OrbitControls
              ref={controlsRef}
              target={[
                CAMERA_PRESETS.pitless.target.x,
                CAMERA_PRESETS.pitless.target.y,
                CAMERA_PRESETS.pitless.target.z,
              ]}
              enablePan={false}
              enableDamping={!prefersReducedMotion}
              dampingFactor={0.07}
              minDistance={4.2}
              maxDistance={15}
              minPolarAngle={0.2}
              maxPolarAngle={Math.PI / 2 - 0.06}
              onStart={() => {
                setTargetGoal(null)
                setPosGoal(null)
              }}
            />

            <CalloutProjector callouts={callouts} onProject={setProjected} />

            <CameraGlide
              controlsRef={controlsRef}
              targetGoal={targetGoal}
              posGoal={posGoal}
              onDone={() => {
                setTargetGoal(null)
                setPosGoal(null)
              }}
              prefersReducedMotion={prefersReducedMotion}
            />
          </Canvas>
        </Suspense>
      </SceneErrorBoundary>

      {/* 3D-to-Screen Callout Labels */}
      <ComponentHotspot
        callouts={callouts}
        projected={projected}
        selectedPart={selectedPart}
        onSelect={handleSelectCallout}
      />

      {/* Interactive Viewer Controls */}
      <div className="pointer-events-none absolute inset-x-4 bottom-2.5 z-20 flex items-center justify-between gap-2">
        <div className="hidden w-28 sm:block" aria-hidden="true" />

        <div className="inline-flex items-center gap-2 rounded-full bg-[#F7F0E9]/85 px-3 py-1 font-sans text-[11px] font-medium text-[#5C534C]">
          <RotateCw className="h-3 w-3 text-[#6D655E]" aria-hidden="true" />
          <span>Drag to rotate</span>
          <span className="opacity-40">|</span>
          <span>Scroll to zoom</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1 rounded-lg border border-[#292522]/12 bg-white/95 p-1 shadow-sm">
          <button
            type="button"
            onClick={() => handleZoom(0.84)}
            aria-label="Zoom in"
            className="flex h-7 w-7 items-center justify-center rounded text-[#292522] hover:bg-[#F7F0E9]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(1.18)}
            aria-label="Zoom out"
            className="flex h-7 w-7 items-center justify-center rounded text-[#292522] hover:bg-[#F7F0E9]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset camera"
            title="Reset camera"
            className="flex h-7 w-7 items-center justify-center rounded text-[#292522] hover:bg-[#F7F0E9]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Toggle fullscreen"
            className="flex h-7 w-7 items-center justify-center rounded text-[#292522] hover:bg-[#F7F0E9]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
