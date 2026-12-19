
export type EmbryoStage =
  | 'zygote'
  | 'four-cell'
  | 'eight-cell'
  | 'morula'
  | 'blastocyst'
  | 'hatching'

export type AnatomyStructure =
  | 'none'
  | 'zona'
  | 'blastomere'
  | 'pronuclei'
  | 'icm'
  | 'te'
  | 'blastocoel'

export interface StageInformation {
  id: EmbryoStage
  day: number
  title: string
  subtitle: string
  description: string
  features: string[]
  structures: AnatomyStructure[]
}

export const embryoStages: StageInformation[] = [
  {
    id: 'zygote',
    day: 1,
    title: 'Zygote',
    subtitle: 'Pronuclear stage',
    description:
      'Following fertilization, the maternal and paternal genetic material may be observed within two pronuclei before the first cell division.',
    features: [
      'Single-cell embryo',
      'Two pronuclei may be visible',
      'Surrounded by the zona pellucida',
    ],
    structures: ['zona', 'pronuclei'],
  },
  {
    id: 'four-cell',
    day: 2,
    title: 'Four-cell embryo',
    subtitle: 'Early cleavage',
    description:
      'The fertilized egg undergoes successive mitotic divisions, producing smaller cells known as blastomeres.',
    features: [
      'Early mitotic divisions',
      'Approximately four blastomeres',
      'Limited increase in overall embryo size',
    ],
    structures: ['zona', 'blastomere'],
  },
  {
    id: 'eight-cell',
    day: 3,
    title: 'Eight-cell embryo',
    subtitle: 'Continued cleavage',
    description:
      'Continued cell division produces additional blastomeres as embryonic development progresses.',
    features: [
      'Approximately eight blastomeres',
      'Continued cellular division',
      'Embryonic genome activation',
    ],
    structures: ['zona', 'blastomere'],
  },
  {
    id: 'morula',
    day: 4,
    title: 'Morula',
    subtitle: 'Cellular compaction',
    description:
      'Blastomeres become increasingly compacted, forming a tightly organized cellular mass.',
    features: [
      'Cellular compaction',
      'Increasing cell-to-cell contact',
      'Early cellular organization',
    ],
    structures: ['zona', 'blastomere'],
  },
  {
    id: 'blastocyst',
    day: 5,
    title: 'Blastocyst',
    subtitle: 'Cellular differentiation',
    description:
      'A fluid-filled cavity develops alongside distinct inner cell mass and trophectoderm populations.',
    features: [
      'Inner cell mass formation',
      'Trophectoderm organization',
      'Blastocoel cavity formation',
    ],
    structures: ['zona', 'icm', 'te', 'blastocoel'],
  },
  {
    id: 'hatching',
    day: 6,
    title: 'Hatching blastocyst',
    subtitle: 'Emergence from the zona pellucida',
    description:
      'An expanding blastocyst may begin emerging through an opening in the zona pellucida.',
    features: [
      'Blastocyst expansion',
      'Opening in the zona pellucida',
      'Partial or complete hatching',
    ],
    structures: ['zona', 'icm', 'te', 'blastocoel'],
  },
]

export const anatomyInformation = {
  none: {
    name: 'Complete embryo',
    description:
      'Explore the overall organization of the developing embryo.',
    color: '#d8b4d8',
  },
  zona: {
    name: 'Zona pellucida',
    description:
      'A glycoprotein layer surrounding the egg and early embryo.',
    color: '#b6a1d8',
  },
  blastomere: {
    name: 'Blastomeres',
    description:
      'Individual cells produced through early embryonic cleavage divisions.',
    color: '#e7a6bd',
  },
  pronuclei: {
    name: 'Pronuclei',
    description:
      'Structures containing maternal and paternal genetic material following fertilization.',
    color: '#9d79d0',
  },
  icm: {
    name: 'Inner cell mass',
    description:
      'A population of cells that contributes to the embryo proper and certain extraembryonic tissues.',
    color: '#a17ad6',
  },
  te: {
    name: 'Trophectoderm',
    description:
      'The outer cellular layer of the blastocyst that contributes to placental development.',
    color: '#e8a0b5',
  },
  blastocoel: {
    name: 'Blastocoel',
    description:
      'The fluid-filled internal cavity of the blastocyst.',
    color: '#91c9db',
  },
}
