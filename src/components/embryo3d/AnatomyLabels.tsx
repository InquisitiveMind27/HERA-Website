
import { Html } from '@react-three/drei'

import type {
  EmbryoStage,
  AnatomyStructure,
} from '../../data/embryoStages'

interface LabelData {
  name: string
  position: [number, number, number]
  structure: AnatomyStructure
  color: string
}

interface Props {
  stage: EmbryoStage
  highlighted: AnatomyStructure
  crossSection: boolean
}

export default function AnatomyLabels({
  stage,
  highlighted,
  crossSection,
}: Props) {

  let labels: LabelData[] = []

  if (
    stage === 'blastocyst' ||
    stage === 'hatching'
  ) {
    labels = [
      {
        name: 'Zona pellucida',
        position: [0, 1.78, 0],
        structure: 'zona',
        color: '#b6a1d8',
      },
      {
        name: 'Inner cell mass',
        position: [-1.05, 0.55, 0.2],
        structure: 'icm',
        color: '#b18cdd',
      },
      {
        name: 'Trophectoderm',
        position: [1.35, -0.75, 0],
        structure: 'te',
        color: '#e8a0b5',
      },
      {
        name: 'Blastocoel',
        position: [0.35, 0, 0.35],
        structure: 'blastocoel',
        color: '#91c9db',
      },
    ]
  } else if (stage === 'zygote') {
    labels = [
      {
        name: 'Zona pellucida',
        position: [0, -1.85, 0],
        structure: 'zona',
        color: '#b6a1d8',
      },
      {
        name: 'Pronuclei',
        position: [0, 0.45, 0.3],
        structure: 'pronuclei',
        color: '#b18cdd',
      },
    ]
  } else {
    labels = [
      {
        name: 'Zona pellucida',
        position: [0, 1.85, 0],
        structure: 'zona',
        color: '#b6a1d8',
      },
      {
        name: 'Blastomeres',
        position: [0.8, -0.5, 0.8],
        structure: 'blastomere',
        color: '#e8a0b5',
      },
    ]
  }

  const visibleLabels = labels.filter((label) => {
    if (
      !crossSection &&
      (
        label.structure === 'icm' ||
        label.structure === 'blastocoel'
      )
    ) {
      return false
    }

    return (
      highlighted === 'none' ||
      highlighted === label.structure
    )
  })

  return (
    <group>
      {visibleLabels.map((label) => (
        <Html
          key={label.name}
          position={label.position}
          center
          style={{
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              borderColor: label.color,
            }}
            className="flex items-center gap-1 md:gap-2 whitespace-nowrap rounded-full border bg-[#171522]/90 px-1.5 py-1 text-[10px] md:px-3 md:py-2 md:text-xs font-semibold text-white shadow-lg"
          >
            <span
              style={{
                backgroundColor: label.color,
              }}
              className="h-1.5 w-1.5 shrink-0 rounded-full md:h-2 md:w-2"
            />

            {label.name}
          </div>
        </Html>
      ))}
    </group>
  )
}
