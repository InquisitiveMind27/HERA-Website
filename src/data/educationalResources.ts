
export type ResourceCategory =
  | "womens-health"
  | "fertility-science"
  | "ivf-treatment"
  | "financial-resources"
  | "scientific-literature"
  | "support-organizations";

export type ResourceType =
  | "Educational Guide"
  | "Fact Sheet"
  | "Resource Library"
  | "Research Database"
  | "Interactive Tool"
  | "Professional Organization"
  | "Financial Guidance"
  | "Patient Support";

export type ResourceAudience =
  | "Everyone"
  | "Students"
  | "Patients & Families"
  | "Researchers"
  | "Healthcare Professionals";

export interface EducationalResource {
  id: string;
  title: string;
  organization: string;
  description: string;
  category: ResourceCategory;
  type: ResourceType;
  audience: ResourceAudience[];
  url: string;
  keywords: string[];
  featured: boolean;
}

export const resourceCategories: {
  id: ResourceCategory;
  label: string;
  description: string;
}[] = [
  {
    id: "womens-health",
    label: "Women's Health",
    description:
      "Understand reproductive health, menstrual health and common conditions.",
  },
  {
    id: "fertility-science",
    label: "Fertility Science",
    description:
      "Explore fertility, reproductive biology and factors affecting reproduction.",
  },
  {
    id: "ivf-treatment",
    label: "IVF & Treatment",
    description:
      "Learn about assisted reproductive technologies and fertility treatment.",
  },
  {
    id: "financial-resources",
    label: "Financial Resources",
    description:
      "Explore treatment costs, insurance considerations and financial resources.",
  },
  {
    id: "scientific-literature",
    label: "Scientific Literature",
    description:
      "Discover scientific publications, research databases and clinical studies.",
  },
  {
    id: "support-organizations",
    label: "Support & Organizations",
    description:
      "Find educational organizations and reproductive health support resources.",
  },
];

export const educationalResources: EducationalResource[] = [
  // WOMEN'S HEALTH

  {
    id: "owh-reproductive-health",
    title: "Reproductive Health Fact Sheets",
    organization: "Office on Women's Health",
    description:
      "Explore educational fact sheets covering menstrual health, reproductive conditions, menopause and other important women's health topics.",
    category: "womens-health",
    type: "Resource Library",
    audience: ["Everyone", "Students", "Patients & Families"],
    url: "https://womenshealth.gov/patient-materials/health-topic/reproductive-health",
    keywords: [
      "women",
      "menstrual cycle",
      "period",
      "reproductive health",
      "menopause",
      "ovarian cysts",
      "hormones",
    ],
    featured: true,
  },
  {
    id: "who-endometriosis",
    title: "Understanding Endometriosis",
    organization: "World Health Organization",
    description:
      "Learn about endometriosis, its symptoms, effects on reproductive health and approaches to diagnosis and management.",
    category: "womens-health",
    type: "Fact Sheet",
    audience: ["Everyone", "Students", "Patients & Families"],
    url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
    keywords: [
      "endometriosis",
      "pelvic pain",
      "menstruation",
      "infertility",
      "uterus",
    ],
    featured: false,
  },
  {
    id: "medlineplus-pcos",
    title: "Understanding PCOS",
    organization: "MedlinePlus · National Library of Medicine",
    description:
      "An introduction to polycystic ovary syndrome, associated symptoms, hormonal changes and reproductive health considerations.",
    category: "womens-health",
    type: "Educational Guide",
    audience: ["Everyone", "Students", "Patients & Families"],
    url: "https://medlineplus.gov/polycysticovarysyndrome.html",
    keywords: [
      "PCOS",
      "PMOS",
      "ovaries",
      "hormones",
      "ovulation",
      "insulin",
      "irregular periods",
    ],
    featured: false,
  },
  {
    id: "owh-endometriosis",
    title: "Endometriosis Education",
    organization: "Office on Women's Health",
    description:
      "Patient-oriented information about endometriosis, reproductive health effects and available management approaches.",
    category: "womens-health",
    type: "Educational Guide",
    audience: ["Patients & Families", "Everyone"],
    url: "https://womenshealth.gov/a-z-topics/endometriosis",
    keywords: [
      "endometriosis",
      "fertility",
      "pelvic health",
      "pain",
      "treatment",
    ],
    featured: false,
  },

  // FERTILITY SCIENCE

  {
    id: "medlineplus-infertility",
    title: "Understanding Infertility",
    organization: "MedlinePlus · National Library of Medicine",
    description:
      "Learn about infertility, potential contributing factors, reproductive health evaluation and available treatment approaches.",
    category: "fertility-science",
    type: "Educational Guide",
    audience: ["Everyone", "Students", "Patients & Families"],
    url: "https://medlineplus.gov/infertility.html",
    keywords: [
      "infertility",
      "fertility",
      "reproduction",
      "ovulation",
      "sperm",
      "eggs",
    ],
    featured: false,
  },
  {
    id: "asrm-fact-sheets",
    title: "Reproductive Science Learning Library",
    organization: "American Society for Reproductive Medicine",
    description:
      "Browse educational materials about fertility, reproductive biology, embryo development, fertility preservation and treatment.",
    category: "fertility-science",
    type: "Resource Library",
    audience: ["Everyone", "Students", "Patients & Families"],
    url: "https://www.reproductivefacts.org/news-and-publications/fact-sheets-and-infographics/",
    keywords: [
      "fertility",
      "embryology",
      "embryo",
      "ovarian reserve",
      "cryopreservation",
      "fertilization",
      "sperm",
    ],
    featured: true,
  },
  {
    id: "asrm-infographics",
    title: "Reproductive Health Infographics",
    organization: "American Society for Reproductive Medicine",
    description:
      "Visual learning materials explaining reproductive health concepts, fertility conditions and assisted reproductive technologies.",
    category: "fertility-science",
    type: "Resource Library",
    audience: ["Everyone", "Students"],
    url: "https://www.reproductivefacts.org/news-and-publications/infographics/",
    keywords: [
      "visual learning",
      "infographics",
      "fertility",
      "embryo",
      "education",
      "reproduction",
    ],
    featured: false,
  },
  {
    id: "owh-infertility",
    title: "Fertility and Reproductive Health",
    organization: "Office on Women's Health",
    description:
      "Explore factors affecting fertility, infertility evaluation and general information about reproductive treatment.",
    category: "fertility-science",
    type: "Educational Guide",
    audience: ["Everyone", "Patients & Families"],
    url: "https://womenshealth.gov/a-z-topics/infertility",
    keywords: [
      "infertility",
      "ovulation",
      "fertility testing",
      "reproductive health",
    ],
    featured: false,
  },

  // IVF AND TREATMENT

  {
    id: "sart-ivf-guide",
    title: "A Patient's Guide to IVF",
    organization: "Society for Assisted Reproductive Technology",
    description:
      "A structured introduction to the IVF process, patient evaluation, ovarian stimulation, egg retrieval and embryo transfer.",
    category: "ivf-treatment",
    type: "Educational Guide",
    audience: ["Everyone", "Students", "Patients & Families"],
    url: "https://www.sart.org/Patients_Guide",
    keywords: [
      "IVF",
      "ART",
      "egg retrieval",
      "embryo transfer",
      "fertilization",
      "ovarian stimulation",
    ],
    featured: true,
  },
  {
    id: "cdc-art-success-rates",
    title: "Assisted Reproductive Technology Statistics",
    organization: "Centers for Disease Control and Prevention",
    description:
      "Explore reported assisted reproductive technology outcomes and national fertility treatment statistics in the United States.",
    category: "ivf-treatment",
    type: "Research Database",
    audience: [
      "Patients & Families",
      "Students",
      "Researchers",
    ],
    url: "https://www.cdc.gov/art/success-rates/",
    keywords: [
      "IVF",
      "CDC",
      "ART",
      "success rates",
      "statistics",
      "live birth",
      "outcomes",
    ],
    featured: true,
  },
  {
    id: "cdc-interpret-art",
    title: "Interpreting IVF Success Rates",
    organization: "Centers for Disease Control and Prevention",
    description:
      "Understand how assisted reproductive technology outcomes are reported and why different measures of success require careful interpretation.",
    category: "ivf-treatment",
    type: "Educational Guide",
    audience: ["Everyone", "Patients & Families", "Students"],
    url: "https://www.cdc.gov/art/success-rates/interpret.html",
    keywords: [
      "IVF",
      "statistics",
      "success rates",
      "interpretation",
      "embryo transfer",
    ],
    featured: false,
  },
  {
    id: "asrm-ivf-safety",
    title: "Understanding IVF Safety",
    organization: "American Society for Reproductive Medicine",
    description:
      "Educational information about IVF safety, potential treatment risks and important considerations for discussing treatment with healthcare professionals.",
    category: "ivf-treatment",
    type: "Fact Sheet",
    audience: ["Everyone", "Patients & Families"],
    url: "https://www.asrm.org/advocacy-and-policy/fact-sheets-and-one-pagers/just-the-facts-the-safety-of-in-vitro-fertilization-ivf/",
    keywords: [
      "IVF",
      "safety",
      "risks",
      "treatment",
      "OHSS",
    ],
    featured: false,
  },

  // FINANCIAL RESOURCES

  {
    id: "sart-financial-information",
    title: "Financial Considerations for IVF",
    organization: "Society for Assisted Reproductive Technology",
    description:
      "Access the financial information section of SART's patient guide to learn about financial considerations associated with fertility treatment.",
    category: "financial-resources",
    type: "Financial Guidance",
    audience: ["Patients & Families"],
    url: "https://www.sart.org/Patients_Guide",
    keywords: [
      "IVF costs",
      "financial planning",
      "insurance",
      "treatment costs",
      "payment",
    ],
    featured: false,
  },
  {
    id: "resolve-financial-resources",
    title: "Fertility Financial Resources",
    organization: "RESOLVE: The National Infertility Association",
    description:
      "Explore the organization's resources concerning access to fertility care, financial assistance and family-building support. Availability and eligibility may vary.",
    category: "financial-resources",
    type: "Financial Guidance",
    audience: ["Patients & Families"],
    url: "https://resolve.org/",
    keywords: [
      "IVF costs",
      "financial assistance",
      "insurance",
      "grants",
      "affordability",
      "access to care",
    ],
    featured: false,
  },
  {
    id: "healthcare-gov",
    title: "Understanding Health Insurance",
    organization: "HealthCare.gov",
    description:
      "Explore general health insurance information and coverage considerations. Fertility treatment benefits depend on the specific insurance plan.",
    category: "financial-resources",
    type: "Financial Guidance",
    audience: ["Everyone", "Patients & Families"],
    url: "https://www.healthcare.gov/",
    keywords: [
      "health insurance",
      "coverage",
      "benefits",
      "deductible",
      "healthcare costs",
    ],
    featured: false,
  },

  // SCIENTIFIC LITERATURE

  {
    id: "pubmed",
    title: "PubMed Scientific Literature",
    organization: "National Library of Medicine",
    description:
      "Search biomedical publications related to reproductive science, embryology, fertility treatment, computational biology and medical research.",
    category: "scientific-literature",
    type: "Research Database",
    audience: [
      "Students",
      "Researchers",
      "Healthcare Professionals",
    ],
    url: "https://pubmed.ncbi.nlm.nih.gov/",
    keywords: [
      "research",
      "papers",
      "embryology",
      "artificial intelligence",
      "machine learning",
      "scientific literature",
      "publications",
    ],
    featured: true,
  },
  {
    id: "pubmed-central",
    title: "PubMed Central",
    organization: "National Library of Medicine",
    description:
      "Explore a free full-text archive of biomedical and life science publications for deeper scientific learning.",
    category: "scientific-literature",
    type: "Research Database",
    audience: ["Students", "Researchers"],
    url: "https://pmc.ncbi.nlm.nih.gov/",
    keywords: [
      "full text",
      "open access",
      "research",
      "biology",
      "publications",
    ],
    featured: false,
  },
  {
    id: "clinical-trials",
    title: "Clinical Research Database",
    organization: "ClinicalTrials.gov",
    description:
      "Explore registered clinical studies and available study results. Registration does not establish scientific validity or regulatory approval.",
    category: "scientific-literature",
    type: "Research Database",
    audience: [
      "Students",
      "Researchers",
      "Healthcare Professionals",
    ],
    url: "https://www.clinicaltrials.gov/",
    keywords: [
      "clinical trials",
      "research",
      "clinical studies",
      "scientific evidence",
      "validation",
    ],
    featured: false,
  },
  {
    id: "cdc-surveillance",
    title: "National ART Surveillance System",
    organization: "Centers for Disease Control and Prevention",
    description:
      "Learn about the collection and reporting of assisted reproductive technology data in the United States.",
    category: "scientific-literature",
    type: "Research Database",
    audience: ["Students", "Researchers"],
    url: "https://www.cdc.gov/art/php/nass/index.html",
    keywords: [
      "CDC",
      "ART",
      "surveillance",
      "statistics",
      "public health",
      "research data",
    ],
    featured: false,
  },

  // SUPPORT AND ORGANIZATIONS

  {
    id: "resolve-support",
    title: "Infertility Support and Education",
    organization: "RESOLVE: The National Infertility Association",
    description:
      "Explore family-building education, infertility support resources and information about access to reproductive healthcare.",
    category: "support-organizations",
    type: "Patient Support",
    audience: ["Patients & Families", "Everyone"],
    url: "https://resolve.org/",
    keywords: [
      "support",
      "infertility",
      "community",
      "family building",
      "emotional health",
    ],
    featured: false,
  },
  {
    id: "asrm-organization",
    title: "American Society for Reproductive Medicine",
    organization: "ASRM",
    description:
      "Explore professional resources, reproductive medicine research, educational initiatives and scientific practice guidance.",
    category: "support-organizations",
    type: "Professional Organization",
    audience: [
      "Students",
      "Researchers",
      "Healthcare Professionals",
    ],
    url: "https://www.asrm.org/",
    keywords: [
      "ASRM",
      "reproductive medicine",
      "professional society",
      "research",
      "education",
    ],
    featured: false,
  },
  {
    id: "eshre-patient-resources",
    title: "European Reproductive Health Resources",
    organization: "European Society of Human Reproduction and Embryology",
    description:
      "Access patient-oriented educational materials covering reproductive health, fertility preservation and assisted reproduction.",
    category: "support-organizations",
    type: "Resource Library",
    audience: [
      "Everyone",
      "Patients & Families",
      "Students",
    ],
    url: "https://www.eshre.eu/Guidelines-and-Legal/Patients",
    keywords: [
      "ESHRE",
      "embryology",
      "reproductive medicine",
      "fertility preservation",
      "Europe",
    ],
    featured: false,
  },
  {
    id: "reproductive-facts",
    title: "ReproductiveFacts.org",
    organization: "American Society for Reproductive Medicine",
    description:
      "A patient education platform offering reproductive health information, fertility learning materials and family-building resources.",
    category: "support-organizations",
    type: "Resource Library",
    audience: ["Everyone", "Patients & Families"],
    url: "https://www.reproductivefacts.org/",
    keywords: [
      "patient education",
      "fertility",
      "reproductive health",
      "family building",
      "support",
    ],
    featured: false,
  },
];

export const featuredResources = educationalResources.filter(
  (resource) => resource.featured
);

export const resourceStatistics = {
  totalResources: educationalResources.length,
  totalCategories: resourceCategories.length,
  totalOrganizations: new Set(
    educationalResources.map((resource) => resource.organization)
  ).size,
  featuredResources: featuredResources.length,
};

export const resourceSelectionStandards = [
  {
    title: "Credible Sources",
    description:
      "Prioritize established public health agencies, scientific institutions, professional societies and nonprofit organizations.",
  },
  {
    title: "Educational Value",
    description:
      "Select resources that support meaningful understanding of reproductive biology, fertility science and reproductive healthcare.",
  },
  {
    title: "Scientific Responsibility",
    description:
      "Distinguish general educational information, scientific research and individualized medical recommendations.",
  },
  {
    title: "Independent Exploration",
    description:
      "Encourage visitors to consult original sources, examine supporting evidence and discuss personal medical questions with qualified professionals.",
  },
];

export const resourceDisclaimer =
  "HERA provides links to external resources for educational purposes. Inclusion does not imply affiliation, endorsement or independent verification of every claim. External organizations are responsible for their own content, privacy practices and services. Information is not a substitute for professional medical advice.";
