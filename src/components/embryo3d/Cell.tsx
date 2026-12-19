
import { useMemo, useEffect } from 'react'
import { SphereGeometry } from 'three'

interface CellProps {
  position?: [number, number, number]
  radius?: number
  color?: string
  nucleusColor?: string
  opacity?: number
  highlighted?: boolean
  showNucleus?: boolean
  scale?: [number, number, number]
  rotation?: [number, number, number]
  irregularity?: number
  seed?: number
}

export default function Cell({
  position = [0, 0, 0],
  radius = 0.4,
  color = '#d99ab5',
  nucleusColor = '#8965b5',
  opacity = 1,
  highlighted = false,
  showNucleus = true,
  scale = [1, 1, 1],
  rotation = [0, 0, 0],
  irregularity = 0.06,
  seed = 1,
}: CellProps) {

  const geometry = useMemo(() => {
    const sphere = new SphereGeometry(radius, 32, 24)

    const vertices = sphere.attributes.position

    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i)
      const y = vertices.getY(i)
      const z = vertices.getZ(i)

      const nx = x / radius
      const ny = y / radius
      const nz = z / radius

      const variation =
        Math.sin(nx * 5 + seed) *
        Math.cos(ny * 4 + seed * 0.7) *
        Math.sin(nz * 5 + seed * 0.3)

      const factor = 1 + variation * irregularity

      vertices.setXYZ(
        i,
        x * factor,
        y * factor,
        z * factor
      )
    }

    vertices.needsUpdate = true
    sphere.computeVertexNormals()
    sphere.computeBoundingSphere()

    return sphere
  }, [radius, irregularity, seed])

  useEffect(() => {
    return () => geometry.dispose()
  }, [geometry])

  return (
    <group
      position={position}
      scale={scale}
      rotation={rotation}
    >

      {/* Organic cytoplasmic surface */}

      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={color}
          roughness={0.58}
          metalness={0}
          clearcoat={0.15}
          clearcoatRoughness={0.5}
          transparent={opacity < 1}
          opacity={opacity}
          depthWrite={opacity >= 1}
          emissive={highlighted ? color : '#000000'}
          emissiveIntensity={highlighted ? 0.3 : 0}
        />
      </mesh>

      {/* Subtle membrane */}

      <mesh
        geometry={geometry}
        scale={[1.018, 1.018, 1.018]}
      >
        <meshPhysicalMaterial
          color={color}
          transparent
          opacity={opacity * 0.09}
          roughness={0.4}
          depthWrite={false}
        />
      </mesh>

      {/* Illustrative nucleus */}

      {showNucleus && opacity > 0 && (
        <mesh
          position={[
            radius * 0.15,
            radius * 0.1,
            radius * 0.15,
          ]}
        >
          <sphereGeometry
            args={[radius * 0.34, 24, 24]}
          />

          <meshPhysicalMaterial
            color={nucleusColor}
            roughness={0.55}
            transparent={opacity < 1}
            opacity={opacity}
            depthWrite={opacity >= 1}
          />
        </mesh>
      )}

    </group>
  )
}
