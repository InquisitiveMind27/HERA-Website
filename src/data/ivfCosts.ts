
export interface CostItem {
  id: string
  name: string
  description: string
  price: number
  quantity: number
  enabled: boolean
  color: string
}

export const defaultCosts: CostItem[] = [
  {
    id: 'consultation',
    name: 'Consultation and testing',
    description: 'Initial evaluation and fertility testing.',
    price: 1000,
    quantity: 1,
    enabled: true,
    color: '#986681',
  },
  {
    id: 'retrieval',
    name: 'IVF retrieval and laboratory services',
    description: 'Egg retrieval and standard laboratory services.',
    price: 12000,
    quantity: 1,
    enabled: true,
    color: '#805b7b',
  },
  {
    id: 'medications',
    name: 'Stimulation medications',
    description: 'Medication expenses for ovarian stimulation.',
    price: 4000,
    quantity: 1,
    enabled: true,
    color: '#b99ac7',
  },
  {
    id: 'icsi',
    name: 'ICSI',
    description: 'Additional charge if not included in the IVF package.',
    price: 1500,
    quantity: 1,
    enabled: false,
    color: '#c6a16c',
  },
  {
    id: 'pgt',
    name: 'Preimplantation genetic testing',
    description: 'Illustrative additional testing expense.',
    price: 4000,
    quantity: 1,
    enabled: false,
    color: '#8baac4',
  },
  {
    id: 'freezing',
    name: 'Embryo cryopreservation',
    description: 'Additional embryo freezing expenses.',
    price: 1500,
    quantity: 1,
    enabled: true,
    color: '#83b3a6',
  },
  {
    id: 'storage',
    name: 'Embryo storage',
    description: 'Annual storage expenses.',
    price: 600,
    quantity: 1,
    enabled: true,
    color: '#649b91',
  },
  {
    id: 'fresh',
    name: 'Fresh embryo transfer',
    description: 'Separate charge if not included in the base package.',
    price: 2500,
    quantity: 1,
    enabled: false,
    color: '#b76e79',
  },
  {
    id: 'frozen',
    name: 'Frozen embryo transfer',
    description: 'Separate frozen transfer treatment expenses.',
    price: 4000,
    quantity: 1,
    enabled: true,
    color: '#7596a9',
  },
  {
    id: 'other',
    name: 'Additional expenses',
    description: 'Travel, appointments, or other expenses.',
    price: 500,
    quantity: 1,
    enabled: false,
    color: '#a69b8e',
  },
]

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)

export const calculateTotal = (items: CostItem[]) =>
  items.reduce(
    (total, item) =>
      total + (item.enabled ? item.price * item.quantity : 0),
    0
  )

export interface InsuranceSettings {
  eligiblePercent: number
  deductible: number
  coinsurance: number
  benefitLimit: number
}

export const defaultInsurance: InsuranceSettings = {
  eligiblePercent: 0,
  deductible: 0,
  coinsurance: 20,
  benefitLimit: 20000,
}

export function calculateInsurance(
  total: number,
  settings: InsuranceSettings
) {
  const eligible =
    total * settings.eligiblePercent / 100

  const noncovered = total - eligible

  const deductiblePaid = Math.min(
    eligible,
    settings.deductible
  )

  const remainingEligible = Math.max(
    0,
    eligible - deductiblePaid
  )

  const potentialInsurancePayment =
    remainingEligible * (1 - settings.coinsurance / 100)

  const insurancePayment = Math.min(
    potentialInsurancePayment,
    settings.benefitLimit
  )

  const patientPayment = total - insurancePayment

  return {
    eligible,
    noncovered,
    deductiblePaid,
    insurancePayment,
    patientPayment,
  }
}

export function calculateFinancing(
  principal: number,
  annualRate: number,
  months: number
) {
  const monthlyRate = annualRate / 100 / 12

  const monthlyPayment =
    monthlyRate === 0
      ? principal / months
      : principal * monthlyRate /
        (1 - Math.pow(1 + monthlyRate, -months))

  const totalPayment = monthlyPayment * months

  return {
    monthlyPayment,
    totalPayment,
    totalInterest: Math.max(0, totalPayment - principal),
  }
}

export const financialResources = [
  {
    name: 'RESOLVE: The National Infertility Association',
    description:
      'Information about fertility insurance, financial barriers, advocacy, and support.',
    url: 'https://resolve.org/',
    category: 'Financial education and advocacy',
  },
  {
    name: 'Baby Quest Foundation',
    description:
      'Information about fertility treatment grant programs and application requirements.',
    url: 'https://babyquestfoundation.org/',
    category: 'Grant resources',
  },
  {
    name: 'The Cade Foundation',
    description:
      'Family-building support and fertility grant information.',
    url: 'https://cadefoundation.org/',
    category: 'Grant resources',
  },
  {
    name: 'ASRM Reproductive Facts',
    description:
      'Educational information about reproductive medicine and treatment options.',
    url: 'https://www.reproductivefacts.org/',
    category: 'Medical education',
  },
  {
    name: 'Society for Assisted Reproductive Technology',
    description:
      'Fertility clinic information and assisted reproductive technology resources.',
    url: 'https://www.sart.org/',
    category: 'Clinic information',
  },
  {
    name: 'Consumer Financial Protection Bureau',
    description:
      'Educational resources about borrowing, interest, credit, and financial decisions.',
    url: 'https://www.consumerfinance.gov/',
    category: 'Financial literacy',
  },
]
