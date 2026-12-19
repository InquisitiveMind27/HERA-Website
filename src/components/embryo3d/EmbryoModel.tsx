
import { DoubleSide } from 'three'
import Cell from './Cell'
import BlastocystModel from './BlastocystModel'

import type {
  EmbryoStage,
  AnatomyStructure,
} from '../../data/embryoStages'

interface EmbryoModelProps {
  stage: EmbryoStage
  crossSection: boolean
  zonaOpacity: number
  highlighted: AnatomyStructure
}

type Position = [number, number, number]

const fourCellPositions: Position[] = [
  [0.55, 0.55, 0.55],
  [-0.55, -0.55, 0.55],
  [-0.55, 0.55, -0.55],
  [0.55, -0.55, -0.55],
]

const eightCellPositions: Position[] = []

for (const x of [-0.55, 0.55]) {
  for (const y of [-0.55, 0.55]) {
    for (const z of [-0.55, 0.55]) {
      eightCellPositions.push([x, y, z])
    }
  }
}


const morulaPositions: Position[] = [
  [0, 0, 0],
]

const morulaCellCount = 26
const morulaRadius = 0.94
const goldenAngle = Math.PI * (3 - Math.sqrt(5))

for (let i = 0; i < morulaCellCount; i++) {
  const y = 1 - 2 * (i + 0.5) / morulaCellCount

  const horizontalRadius = Math.sqrt(1 - y * y)

  const angle = goldenAngle * i

  const variation = 1 + 0.035 * Math.sin(i * 2.7)

  morulaPositions.push([
    Math.cos(angle) *
      horizontalRadius *
      morulaRadius *
      variation,

    y * morulaRadius * variation,

    Math.sin(angle) *
      horizontalRadius *
      morulaRadius *
      variation,
  ])
}


export default function EmbryoModel({
  stage,
  crossSection,
  zonaOpacity,
  highlighted,
}: EmbryoModelProps) {
  if (
    stage === 'blastocyst' ||
    stage === 'hatching'
  ) {
    return (
      <BlastocystModel
        hatching={stage === 'hatching'}
        crossSection={crossSection}
        zonaOpacity={zonaOpacity}
        highlighted={highlighted}
      />
    )
  }

  const positions =
    stage === 'four-cell'
      ? fourCellPositions
      : stage === 'eight-cell'
        ? eightCellPositions
        : morulaPositions

const cellRadius =
  stage === 'four-cell'
    ? 0.82
    : stage === 'eight-cell'
      ? 0.62
      : 0.39

  const visiblePositions = positions.filter(
    (position) =>
      !crossSection || position[2] <= 0
  )

  const cellOpacity =
    highlighted === 'zona' ? 0.2 : 1

  return (
    <group>

      {stage === 'zygote' ? (
        <>

          {/* Zygote cytoplasm */}

          <mesh rotation={[0, Math.PI, 0]}>
            <sphereGeometry
              args={[
                1.35,
                64,
                64,
                0,
                crossSection
                  ? Math.PI
                  : Math.PI * 2,
              ]}
            />

            <meshPhysicalMaterial
              color="#e7a6bd"
              transparent
              opacity={
                highlighted === 'pronuclei'
                  ? 0.12
                  : cellOpacity * 0.35
              }
              roughness={0.3}
              depthWrite={false}
              side={DoubleSide}
            />
          </mesh>

          {/* Illustrative polar bodies */}

        <Cell
          position={[0.25, 1.48, 0]}
          radius={0.13}
          color="#d8a7c6"
          showNucleus={false}
          irregularity={0.12}
          seed={201}
          opacity={cellOpacity}
        />

        <Cell
          position={[-0.02, 1.49, -0.08]}
          radius={0.105}
          color="#c99abb"
          showNucleus={false}
          irregularity={0.15}
          seed={202}
          opacity={cellOpacity}
        />

          {/* Two pronuclei */}

          {([-0.43, 0.43]).map((x, index) => (
            <Cell
              key={index}
              position={[x, 0.1, -0.1]}
              radius={0.34}
              color="#9d79d0"
              nucleusColor="#d4b9ec"
              highlighted={
                highlighted === 'pronuclei'
              }
              opacity={cellOpacity}
              showNucleus={false}
            />
          ))}

        </>
      ) : (
        visiblePositions.map((position, index) => (
          <Cell
            key={index}
            position={position}
            radius={cellRadius}
            seed={index + 1}
            irregularity={stage === 'morula' ? 0.1 : 0.07}
            color={
              stage === 'morula'
                ? '#d395b4'
                : '#e7a6bd'
            }
            opacity={cellOpacity}
            highlighted={
              highlighted === 'blastomere'
            }
            showNucleus={false}
          />
        ))
      )}

      {/* Outer zona pellucida */}

      <mesh rotation={[0, Math.PI, 0]}>

        <sphereGeometry
          args={[
            1.8,
            64,
            64,
            0,
            crossSection
              ? Math.PI
              : Math.PI * 2,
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
          roughness={0.15}
          clearcoat={0.7}
          side={DoubleSide}
          depthWrite={false}
        />

      </mesh>

    </group>
  )
}
