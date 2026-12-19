
import { useMemo } from 'react'
import {
  DoubleSide,
  Quaternion,
  Vector3,
  Euler,
} from 'three'

import Cell from './Cell'

import type {
  AnatomyStructure,
} from '../../data/embryoStages'

interface BlastocystProps {
  hatching?: boolean
  crossSection?: boolean
  zonaOpacity?: number
  highlighted?: AnatomyStructure
}

type Position = [number, number, number]

function sphericalPositions(
  count: number,
  radius: number
): Position[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))

  return Array.from({ length: count }, (_, index) => {
    const y = 1 - 2 * (index + 0.5) / count
    const horizontalRadius = Math.sqrt(1 - y * y)
    const angle = goldenAngle * index

    const variation =
      1 + 0.018 * Math.sin(index * 2.3)

    return [
      Math.cos(angle) *
        horizontalRadius *
        radius *
        variation,

      y * radius * variation,

      Math.sin(angle) *
        horizontalRadius *
        radius *
        variation,
    ]
  })
}

function cellRotation(
  position: Position
): Position {
  const normal = new Vector3(...position).normalize()

  const quaternion = new Quaternion()
    .setFromUnitVectors(
      new Vector3(0, 0, 1),
      normal
    )

  const euler = new Euler()
    .setFromQuaternion(quaternion)

  return [euler.x, euler.y, euler.z]
}

export default function BlastocystModel({
  hatching = false,
  crossSection = false,
  zonaOpacity = 0.2,
  highlighted = 'none',
}: BlastocystProps) {

  const radius = hatching ? 1.48 : 1.35

  const outerCells = useMemo(
    () => sphericalPositions(150, radius),
    [radius]
  )

  const innerCells = useMemo(() => {
    const cells: Position[] = [
      [-0.78, 0.32, -0.15],
    ]

    const goldenAngle =
      Math.PI * (3 - Math.sqrt(5))

    for (let i = 0; i < 38; i++) {
      const y = 1 - 2 * (i + 0.5) / 38

      const horizontalRadius =
        Math.sqrt(1 - y * y)

      const angle = goldenAngle * i

      const r =
        0.37 + 0.045 * Math.sin(i * 2.8)

      cells.push([
        -0.78 +
          Math.cos(angle) *
          horizontalRadius * r,

        0.32 + y * r,

        -0.15 +
          Math.sin(angle) *
          horizontalRadius * r,
      ])
    }

    return cells
  }, [])

  function getOpacity(
    structure: AnatomyStructure
  ) {
    if (
      highlighted === 'none' ||
      highlighted === structure
    ) {
      return 1
    }

    return 0.15
  }

function deformPosition(
  position: Position
): Position {
  if (!hatching) return position

  const [x, y, z] = position

  const direction = Math.max(0, x / radius)

  const protrusion =
    0.48 * Math.pow(direction, 3)

  const narrowing =
    1 - 0.12 * Math.pow(direction, 2)

  return [
    x + protrusion,
    y * narrowing,
    z * narrowing,
  ]
}

  const visibleOuterCells = outerCells.filter(
    (position) =>
      !crossSection || position[2] <= 0
  )

  return (
    <group>

      {/* Blastocoel cavity */}

      <mesh
        rotation={[0, Math.PI, 0]}
      >
        <sphereGeometry
          args={[
            radius * 0.89,
            48,
            48,
            0,
            crossSection
              ? Math.PI
              : Math.PI * 2,
          ]}
        />

        <meshPhysicalMaterial
          color="#91c9db"
          transparent
          opacity={
            highlighted === 'blastocoel'
              ? 0.48
              : highlighted === 'none'
                ? 0.18
                : 0.035
          }
          roughness={0.35}
          depthWrite={false}
          side={DoubleSide}
          emissive="#508caa"
          emissiveIntensity={
            highlighted === 'blastocoel'
              ? 0.3
              : 0.06
          }
        />
      </mesh>

      {/* Trophectoderm cellular layer */}

      {visibleOuterCells.map((position, index) => (
        <Cell
          key={`te-${index}`}
          position={deformPosition(position)}
          radius={hatching ? 0.275 : 0.255}
          scale={
            hatching
              ? [1.18, 1.18, 0.52]
              : [1.1, 1.1, 0.48]
            }
          rotation={cellRotation(position)}
          color={
            index % 3 === 0
              ? '#dfa0b7'
              : index % 3 === 1
                ? '#e8b0c3'
                : '#d995b0'
          }
          opacity={getOpacity('te')}
          highlighted={highlighted === 'te'}
          showNucleus={false}
          irregularity={0.075}
          seed={index + 1}
        />
      ))}

      {/* Inner cell mass */}

      {innerCells.map((position, index) => (
        <Cell
          key={`icm-${index}`}
          position={position}
          radius={
            0.145 +
            0.018 * Math.sin(index * 2.1)
          }
          color={
            index % 3 === 0
              ? '#a17ad6'
              : index % 3 === 1
                ? '#b18cdd'
                : '#9470c4'
          }
          opacity={getOpacity('icm')}
          highlighted={highlighted === 'icm'}
          showNucleus={false}
          irregularity={0.09}
          seed={index + 101}
        />
      ))}

      {/* Zona pellucida */}

      <mesh
        rotation={
          hatching
            ? [0, 0, -Math.PI / 2]
            : [0, Math.PI, 0]
        }
      >
        <sphereGeometry
          args={[
            1.67,
            64,
            48,
            0,
            crossSection
              ? Math.PI
              : Math.PI * 2,
            hatching ? 0.72 : 0,
            hatching
              ? Math.PI - 0.72
              : Math.PI,
          ]}
        />

        <meshPhysicalMaterial
          color="#b6a1d8"
          transparent
          opacity={
            highlighted === 'zona'
              ? 0.55
              : zonaOpacity
          }
          roughness={0.28}
          clearcoat={0.3}
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>

    </group>
  )
}
