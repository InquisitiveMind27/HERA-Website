
export interface HealthCondition {
  id: string
  title: string
  subtitle: string
  description: string
  symptoms: string[]
  fertilityImpact: string
  management: string
  color: string
}

export const healthConditions: HealthCondition[] = [
  {
    id: 'pcos',
    title: 'Polycystic Ovary Syndrome',
    subtitle: 'PCOS',
    description:
      'PCOS is a hormonal condition that can affect ovulation, metabolism, and reproductive health.',
    symptoms: [
      'Irregular menstrual cycles',
      'Acne or excess hair growth',
      'Difficulty with ovulation',
      'Metabolic changes',
    ],
    fertilityImpact:
      'Irregular or absent ovulation can make conception more difficult. Many individuals with PCOS can conceive naturally or with appropriate treatment.',
    management:
      'Management may include lifestyle support, medications, and fertility treatment under medical supervision.',
    color: '#f3e4eb',
  },
  {
    id: 'endometriosis',
    title: 'Endometriosis',
    subtitle: 'Reproductive and pelvic health',
    description:
      'Endometriosis occurs when tissue similar to the uterine lining grows outside the uterus.',
    symptoms: [
      'Painful menstrual periods',
      'Chronic pelvic pain',
      'Pain during intercourse',
      'Possible difficulty conceiving',
    ],
    fertilityImpact:
      'Inflammation, scar tissue, and changes in pelvic anatomy may affect fertility.',
    management:
      'Treatment options may include pain management, hormonal therapy, surgery, or fertility care depending on individual circumstances.',
    color: '#eae3f4',
  },
  {
    id: 'fibroids',
    title: 'Uterine Fibroids',
    subtitle: 'Uterine health',
    description:
      'Fibroids are noncancerous growths that develop in or around the muscular wall of the uterus.',
    symptoms: [
      'Heavy menstrual bleeding',
      'Pelvic pressure',
      'Frequent urination',
      'Sometimes no symptoms',
    ],
    fertilityImpact:
      'Certain fibroids, particularly those that distort the uterine cavity, may interfere with implantation or pregnancy.',
    management:
      'Treatment depends on symptoms, fibroid location, size, and reproductive goals.',
    color: '#e4efed',
  },
  {
    id: 'ovarian-reserve',
    title: 'Diminished Ovarian Reserve',
    subtitle: 'Egg quantity and reproductive aging',
    description:
      'Diminished ovarian reserve describes a reduction in the remaining quantity of eggs in the ovaries.',
    symptoms: [
      'Often no noticeable symptoms',
      'Possible reduced response to ovarian stimulation',
      'Sometimes identified during fertility testing',
    ],
    fertilityImpact:
      'A lower ovarian reserve may affect the number of eggs retrieved during IVF. Ovarian reserve tests alone do not determine egg quality or natural conception potential.',
    management:
      'A fertility specialist may assess ovarian reserve using AMH, antral follicle count, and other clinical information.',
    color: '#f4ebdc',
  },
  {
    id: 'tubal-factor',
    title: 'Tubal Factor Infertility',
    subtitle: 'Fallopian tube health',
    description:
      'Blocked or damaged fallopian tubes may interfere with the movement of eggs, sperm, or embryos.',
    symptoms: [
      'Often no noticeable symptoms',
      'Possible history of pelvic infection',
      'Possible history of pelvic surgery',
    ],
    fertilityImpact:
      'Tubal damage may prevent fertilization or increase the risk of ectopic pregnancy.',
    management:
      'Depending on the condition, treatment may involve surgery or assisted reproductive technology such as IVF.',
    color: '#e4e9f3',
  },
  {
    id: 'unexplained',
    title: 'Unexplained Infertility',
    subtitle: 'Complex reproductive factors',
    description:
      'Unexplained infertility is diagnosed when standard fertility evaluations do not identify a clear cause.',
    symptoms: [
      'Difficulty conceiving',
      'No clear cause on standard testing',
      'Often no additional symptoms',
    ],
    fertilityImpact:
      'Reproduction involves many biological processes that cannot all be measured through routine fertility testing.',
    management:
      'A fertility specialist may discuss expectant management, IUI, IVF, or other appropriate options.',
    color: '#f1e6e1',
  },
]

export const cyclePhases = [
  {
    name: 'Menstruation',
    days: 'Approximately days 1–5',
    description:
      'The uterine lining sheds when pregnancy has not occurred.',
    hormones:
      'Estrogen and progesterone are relatively low.',
    fertility:
      'A new menstrual cycle begins.',
    color: '#b76e79',
  },
  {
    name: 'Follicular Phase',
    days: 'Approximately days 1–13',
    description:
      'Ovarian follicles develop and the uterine lining begins to rebuild. This phase overlaps with menstruation.',
    hormones:
      'FSH supports follicle development, while estrogen generally rises.',
    fertility:
      'A dominant follicle may develop in preparation for ovulation.',
    color: '#9b83bd',
  },
  {
    name: 'Ovulation',
    days: 'Around day 14 in a 28-day example',
    description:
      'A mature egg is released from an ovarian follicle.',
    hormones:
      'A surge in luteinizing hormone helps trigger ovulation.',
    fertility:
      'The fertile window includes the days before and around ovulation.',
    color: '#649b91',
  },
  {
    name: 'Luteal Phase',
    days: 'Approximately days 15–28',
    description:
      'The corpus luteum produces hormones that support the uterine lining.',
    hormones:
      'Progesterone rises and later falls if pregnancy does not occur.',
    fertility:
      'The uterine lining prepares for possible implantation.',
    color: '#c6a16c',
  },
]

export const anatomyStructures = [
  {
    id: 'ovaries',
    name: 'Ovaries',
    description:
      'The ovaries contain follicles and produce reproductive hormones, including estrogen and progesterone.',
    role:
      'An egg may be released from an ovary during ovulation.',
  },
  {
    id: 'tubes',
    name: 'Fallopian Tubes',
    description:
      'The fallopian tubes connect the region near the ovaries to the uterus.',
    role:
      'Fertilization typically occurs within a fallopian tube.',
  },
  {
    id: 'uterus',
    name: 'Uterus',
    description:
      'The uterus is a muscular organ that can support a developing pregnancy.',
    role:
      'An embryo may implant within its inner lining.',
  },
  {
    id: 'endometrium',
    name: 'Endometrium',
    description:
      'The endometrium is the inner lining of the uterus.',
    role:
      'It changes throughout the menstrual cycle and supports implantation.',
  },
  {
    id: 'cervix',
    name: 'Cervix',
    description:
      'The cervix is the lower portion of the uterus.',
    role:
      'It connects the uterus to the vagina and produces cervical mucus.',
  },
]

export const healthResources = [
  {
    title: 'NIH — National Institute of Child Health and Human Development',
    description: 'Research and education about reproductive health.',
    url: 'https://www.nichd.nih.gov/',
  },
  {
    title: 'Office on Women’s Health',
    description: 'Women’s health and reproductive health information.',
    url: 'https://womenshealth.gov/',
  },
  {
    title: 'ASRM — Reproductive Facts',
    description: 'Patient education about fertility and reproductive medicine.',
    url: 'https://www.reproductivefacts.org/',
  },
  {
    title: 'CDC — Reproductive Health',
    description: 'Public health information and reproductive health resources.',
    url: 'https://www.cdc.gov/reproductive-health/',
  },
]
