
export const embryoStages = [
  {
    day: 'Day 0',
    name: 'Fertilization',
    description:
      'A sperm and egg unite, initiating the process of embryonic development.',
    biology:
      'Fertilization brings together genetic material from the egg and sperm.',
    clinical:
      'In IVF, fertilization takes place in a controlled laboratory environment.',
    cells: 1,
    color: '#d9b5d8',
  },
  {
    day: 'Day 1',
    name: 'Zygote',
    description:
      'The fertilized egg is a single cell called a zygote.',
    biology:
      'Two pronuclei may be visible, representing maternal and paternal genetic material.',
    clinical:
      'Embryologists typically assess whether normal fertilization has occurred.',
    cells: 1,
    color: '#c8a5ce',
  },
  {
    day: 'Day 2',
    name: 'Early Cleavage',
    description:
      'The embryo begins dividing into multiple cells called blastomeres.',
    biology:
      'Cell division occurs without a substantial increase in overall embryo size.',
    clinical:
      'Cell number, symmetry, and fragmentation may be assessed.',
    cells: 4,
    color: '#b99ac7',
  },
  {
    day: 'Day 3',
    name: 'Cleavage-Stage Embryo',
    description:
      'The embryo continues dividing, often reaching approximately eight cells.',
    biology:
      'Embryonic genome activation becomes increasingly important.',
    clinical:
      'Embryologists may evaluate developmental progression and morphology.',
    cells: 8,
    color: '#b38ebc',
  },
  {
    day: 'Day 4',
    name: 'Morula',
    description:
      'Cells compact into a dense multicellular structure called a morula.',
    biology:
      'Cell adhesion and early cellular organization become more pronounced.',
    clinical:
      'Compaction is one indicator of developmental progression.',
    cells: 24,
    color: '#a982b2',
  },
  {
    day: 'Day 5–6',
    name: 'Blastocyst',
    description:
      'A fluid-filled cavity develops alongside distinct cellular populations.',
    biology:
      'The blastocyst contains an inner cell mass, trophectoderm, and blastocoel.',
    clinical:
      'Blastocyst morphology may inform embryo assessment, transfer, and cryopreservation decisions.',
    cells: 60,
    color: '#986681',
  },
]

export const blastocystStructures = [
  {
    id: 'icm',
    name: 'Inner Cell Mass',
    abbreviation: 'ICM',
    description:
      'A cluster of cells within the blastocyst that contributes to development of the embryo proper.',
    importance:
      'The appearance and organization of the inner cell mass are commonly considered during blastocyst grading.',
    color: '#986681',
  },
  {
    id: 'te',
    name: 'Trophectoderm',
    abbreviation: 'TE',
    description:
      'The outer layer of cells surrounding the blastocyst cavity.',
    importance:
      'The trophectoderm contributes to placental development. Its appearance may be assessed during morphology grading.',
    color: '#b99ac7',
  },
  {
    id: 'cavity',
    name: 'Blastocoel',
    abbreviation: 'BC',
    description:
      'The fluid-filled cavity that forms during blastocyst development.',
    importance:
      'Cavity expansion is an important feature of blastocyst development.',
    color: '#b8d9e5',
  },
  {
    id: 'zona',
    name: 'Zona Pellucida',
    abbreviation: 'ZP',
    description:
      'A protective glycoprotein layer surrounding the early embryo.',
    importance:
      'The blastocyst expands and eventually hatches from this surrounding layer before implantation.',
    color: '#d9b5d8',
  },
]

export const fertilizationMethods = [
  {
    id: 'conventional',
    name: 'Conventional IVF',
    description:
      'Eggs and prepared sperm are placed together in a laboratory culture environment.',
    steps: [
      'Eggs are retrieved from the ovaries.',
      'A sperm sample is prepared.',
      'Eggs and sperm are placed together.',
      'Fertilization is assessed by embryologists.',
    ],
    considerations:
      'Suitability depends on sperm characteristics, medical history, and clinical assessment.',
  },
  {
    id: 'icsi',
    name: 'Intracytoplasmic Sperm Injection',
    description:
      'ICSI involves injecting a single sperm directly into a mature egg using specialized laboratory equipment.',
    steps: [
      'Mature eggs are identified.',
      'A sperm cell is selected.',
      'The sperm is injected into the egg.',
      'Fertilization and development are monitored.',
    ],
    considerations:
      'ICSI may be used for certain male-factor infertility cases or other clinical indications. It does not guarantee fertilization or pregnancy.',
  },
]
