
import { Canvas, useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import { PerspectiveCamera } from 'three'
import { OrbitControls } from '@react-three/drei'

import EmbryoModel from './EmbryoModel'
import AnatomyLabels from './AnatomyLabels'

import type {
  EmbryoStage,
  AnatomyStructure,
} from '../../data/embryoStages'

// Fit the model to the actual canvas width, including expanded view.
function ResponsiveCamera() {
  const { camera, size } = useThree()

  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return
    const aspect = size.width / Math.max(size.height, 1)
    camera.fov = size.width < 480
      ? Math.max(48, Math.min(70, 2 * Math.atan(Math.tan(25 * Math.PI / 180) / Math.max(aspect, 0.1)) * 180 / Math.PI))
      : 42
    camera.updateProjectionMatrix()
  }, [camera, size.width, size.height])

  return null
}

interface SceneProps {
  stage: EmbryoStage
  autoRotate: boolean
  crossSection: boolean
  zonaOpacity: number
  highlighted: AnatomyStructure
  resetKey: number
  showLabels: boolean
}

export default function EmbryoScene({
  stage,
  autoRotate,
  crossSection,
  zonaOpacity,
  highlighted,
  resetKey,
  showLabels,
}: SceneProps) {
  return (
    <div className="relative h-[360px] sm:h-[480px] overflow-hidden rounded-3xl bg-[#171522] md:h-[580px]">

      <Canvas
        key={resetKey}
        camera={{
          position: [0, 0, 6.5],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: false,
        }}
        fallback={
          <p className="p-8 text-white">
            This browser does not support the
            required 3D graphics environment.
          </p>
        }
      >

        <ResponsiveCamera />

        <color
          attach="background"
          args={['#171522']}
        />

        <ambientLight intensity={1.4} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2.0}
          color="#fff1f8"
        />

        <directionalLight
          position={[-4, 2, -3]}
          intensity={1.2}
          color="#b6b7ff"
        />

        <pointLight
          position={[0, -4, 3]}
          intensity={4}
          color="#d99ab5"
        />

        <EmbryoModel
          stage={stage}
          crossSection={crossSection}
          zonaOpacity={zonaOpacity}
          highlighted={highlighted}
        />

        {showLabels && (
          <AnatomyLabels
            key={stage}
            stage={stage}
            highlighted={highlighted}
            crossSection={crossSection}
          />
        )}

        <OrbitControls
          enablePan={false}
          enableZoom
          enableRotate
          enableDamping
          dampingFactor={0.08}
          autoRotate={autoRotate}
          autoRotateSpeed={0.8}
          minDistance={3.5}
          maxDistance={10}
        />

      </Canvas>

      <div className="pointer-events-none absolute left-3 top-3 md:left-5 md:top-5">

        <p className="text-xs font-semibold tracking-widest text-[#b9a7ce]">
          HERA · 3D VISUALIZATION
        </p>

        <p className="mt-2 text-xs text-white/50">
          Procedural educational model
        </p>

      </div>

      <div className="pointer-events-none absolute bottom-3 left-2 right-2 md:bottom-5 md:left-5 md:right-5 flex justify-center">

        <p className="rounded-full bg-black/30 px-3 py-2 text-center text-[11px] text-white/70 md:px-5 md:py-3 md:text-xs">
          Drag to rotate · Scroll or pinch to zoom
        </p>

      </div>

    </div>
  )
}
