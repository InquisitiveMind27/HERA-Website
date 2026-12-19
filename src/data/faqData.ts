
// ==================================================
// HERA FREQUENTLY ASKED QUESTIONS
// Educational and Scientific Knowledge Center
// ==================================================


// ==================================================
// FAQ CATEGORY TYPES
// ==================================================

export type FAQCategory =
  | "womens-health"
  | "fertility-science"
  | "ivf-treatment"
  | "embryology"
  | "ivf-accessibility"
  | "hera-research"
  | "research-ethics"
  | "platform-guide";


// ==================================================
// FAQ REFERENCE INTERFACE
// ==================================================

export interface FAQReference {
  organization: string;
  url: string;
}


// ==================================================
// FAQ LEARNING PATH INTERFACE
// ==================================================

export interface FAQLearningPath {
  label: string;
  path: string;
}


// ==================================================
// FAQ ENTRY INTERFACE
// ==================================================

export interface FAQEntry {
  id: string;

  category: FAQCategory;

  question: string;

  shortAnswer: string;

  detailedAnswer: string[];

  keywords: string[];

  references: FAQReference[];

  learningPaths: FAQLearningPath[];

  relatedGlossaryTerms: string[];

  featured?: boolean;
}


// ==================================================
// FAQ CATEGORY INTERFACE
// ==================================================

export interface FAQCategoryInfo {
  id: FAQCategory;

  label: string;

  description: string;

  background: string;

  color: string;
}


// ==================================================
// FAQ CATEGORY CONFIGURATION
// ==================================================

export const faqCategories: FAQCategoryInfo[] = [

  {
    id: "womens-health",
    label: "Women's Health",
    description:
      "Reproductive anatomy, hormonal health, menstrual cycles and reproductive health conditions.",
    background: "#f3e4eb",
    color: "#79536f",
  },

  {
    id: "fertility-science",
    label: "Fertility Science",
    description:
      "Fertility, ovarian reserve, fertilization, implantation and reproductive biology.",
    background: "#e4ece3",
    color: "#49624f",
  },

  {
    id: "ivf-treatment",
    label: "IVF Treatment",
    description:
      "Assisted reproductive technologies, IVF procedures, embryo transfer and fertility preservation.",
    background: "#e8e1f1",
    color: "#5d4b79",
  },

  {
    id: "embryology",
    label: "Embryology & Embryo Grading",
    description:
      "Embryo development, blastocyst anatomy, morphology assessment and grading limitations.",
    background: "#e5e5f1",
    color: "#514b78",
  },

  {
    id: "ivf-accessibility",
    label: "IVF Costs & Accessibility",
    description:
      "Treatment expenses, insurance coverage, financial assistance and equitable access.",
    background: "#eee7dc",
    color: "#756044",
  },

  {
    id: "hera-research",
    label: "HERA Scientific Research",
    description:
      "Computational methodology, experimental evaluation, model performance and scientific findings.",
    background: "#e2ebed",
    color: "#42636b",
  },

  {
    id: "research-ethics",
    label: "Research Ethics & Safety",
    description:
      "Responsible computational research, uncertainty, privacy and clinical limitations.",
    background: "#e5e8ef",
    color: "#4e5c78",
  },

  {
    id: "platform-guide",
    label: "Using the HERA Platform",
    description:
      "Educational modules, interactive visualizations, scientific glossary and research tools.",
    background: "#e9deed",
    color: "#59354e",
  },

];


// ==================================================
// EDUCATIONAL DISCLAIMER
// ==================================================

export const faqDisclaimer =
  "The information provided in this knowledge center " +
  "is intended for general educational and research " +
  "purposes. It does not constitute medical advice, " +
  "diagnosis, treatment recommendations or predictions " +
  "of individual reproductive outcomes. Consult a " +
  "qualified healthcare professional for personalized " +
  "medical guidance.";

// ==================================================
// CATEGORY 1: WOMEN'S HEALTH
// ==================================================

export const womensHealthFAQs: FAQEntry[] = [

  // ------------------------------------------------
  // 01. REPRODUCTIVE HEALTH
  // ------------------------------------------------

  {
    id: "what-is-reproductive-health",

    category: "womens-health",

    question: "What is reproductive health?",

    shortAnswer:
      "Reproductive health encompasses physical, mental and social well-being in matters related to the reproductive system throughout life.",

    detailedAnswer: [
      "Reproductive health extends beyond fertility and pregnancy. It includes reproductive anatomy, hormonal function, menstrual health, sexual health, reproductive healthcare and informed decision-making.",

      "Access to accurate scientific information and appropriate healthcare can help individuals better understand their reproductive health and participate in informed discussions with healthcare professionals.",

      "HERA supports reproductive health education through accessible scientific explanations, interactive learning tools and transparent computational research.",
    ],

    keywords: [
      "women's health",
      "reproductive system",
      "well-being",
      "reproductive education",
      "healthcare",
      "fertility",
    ],

    references: [
      {
        organization: "World Health Organization",
        url: "https://www.who.int/health-topics/sexual-health",
      },
      {
        organization: "Office on Women's Health",
        url: "https://womenshealth.gov/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Women's Health",
        path: "/womens-health",
      },
      {
        label: "Discover HERA's Mission",
        path: "/about",
      },
    ],

    relatedGlossaryTerms: [
      "ovary",
      "uterus",
      "menstrual-cycle",
      "infertility",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 02. MENSTRUAL CYCLE
  // ------------------------------------------------

  {
    id: "how-menstrual-cycle-works",

    category: "womens-health",

    question: "How does the menstrual cycle work?",

    shortAnswer:
      "The menstrual cycle is a recurring process regulated by hormones that coordinates ovarian activity and changes in the uterine lining.",

    detailedAnswer: [
      "During the follicular phase, ovarian follicles develop under hormonal regulation. Rising estradiol levels contribute to the growth of the endometrium, the inner lining of the uterus.",

      "A surge in luteinizing hormone typically triggers ovulation, during which an oocyte is released from an ovarian follicle.",

      "During the luteal phase, the corpus luteum produces progesterone and other hormones that support the endometrium. If pregnancy does not occur, hormone levels generally decline and menstruation follows.",

      "Cycle length and ovulation timing vary between individuals and between cycles. A 28-day cycle is an illustrative example rather than a universal biological standard.",
    ],

    keywords: [
      "period",
      "menstruation",
      "cycle",
      "follicular phase",
      "luteal phase",
      "ovulation",
      "hormones",
      "uterine lining",
    ],

    references: [
      {
        organization: "Office on Women's Health",
        url: "https://womenshealth.gov/menstrual-cycle",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/menstruation.html",
      },
    ],

    learningPaths: [
      {
        label: "Explore the Menstrual Cycle",
        path: "/womens-health",
      },
      {
        label: "Understand Fertility Science",
        path: "/fertility",
      },
    ],

    relatedGlossaryTerms: [
      "menstrual-cycle",
      "follicular-phase",
      "luteal-phase",
      "menstruation",
      "ovulation",
      "endometrium",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 03. OVULATION
  // ------------------------------------------------

  {
    id: "what-is-ovulation",

    category: "womens-health",

    question: "What is ovulation?",

    shortAnswer:
      "Ovulation is the release of an oocyte, commonly called an egg, from an ovarian follicle.",

    detailedAnswer: [
      "Ovulation generally occurs in response to a surge in luteinizing hormone after a follicle has developed within the ovary.",

      "Following its release, the oocyte may enter the fallopian tube, where fertilization can occur if viable sperm are present.",

      "Ovulation does not necessarily occur on day 14 of every menstrual cycle. Its timing varies, and some cycles may occur without ovulation.",

      "Menstrual tracking and ovulation prediction tools provide estimates but cannot guarantee that ovulation or pregnancy will occur.",
    ],

    keywords: [
      "egg release",
      "oocyte",
      "fertile window",
      "ovulation timing",
      "LH surge",
      "ovarian follicle",
      "fertility tracking",
    ],

    references: [
      {
        organization: "Office on Women's Health",
        url: "https://womenshealth.gov/menstrual-cycle",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore Women's Health",
        path: "/womens-health",
      },
    ],

    relatedGlossaryTerms: [
      "ovulation",
      "oocyte",
      "ovarian-follicle",
      "lh",
      "fertile-window",
      "anovulation",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 04. POLYCYSTIC OVARY SYNDROME
  // ------------------------------------------------

  {
    id: "what-is-pcos",

    category: "womens-health",

    question: "What is polycystic ovary syndrome (PCOS)?",

    shortAnswer:
      "PCOS is a common hormonal and metabolic condition that can affect ovulation, menstrual regularity and other aspects of health.",

    detailedAnswer: [
      "PCOS may involve irregular or absent ovulation, elevated androgen levels or signs of androgen excess, and characteristic ovarian features. Its presentation varies between individuals.",

      "Some individuals with PCOS experience irregular menstrual cycles, acne, excess facial or body hair, or difficulties with fertility. Insulin resistance and metabolic health concerns may also occur.",

      "Despite its name, PCOS does not require the presence of ovarian cysts. Diagnosis involves clinical evaluation and consideration of other possible causes of symptoms.",

      "Management depends on individual symptoms, metabolic health and reproductive goals. PCOS does not necessarily prevent someone from becoming pregnant.",
    ],

    keywords: [
      "PCOS",
      "polycystic ovary syndrome",
      "irregular periods",
      "androgens",
      "insulin resistance",
      "anovulation",
      "hormonal condition",
    ],

    references: [
      {
        organization: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/polycystic-ovary-syndrome",
      },
      {
        organization: "Office on Women's Health",
        url: "https://womenshealth.gov/a-z-topics/polycystic-ovary-syndrome",
      },
    ],

    learningPaths: [
      {
        label: "Explore Reproductive Health Conditions",
        path: "/womens-health",
      },
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
    ],

    relatedGlossaryTerms: [
      "pcos",
      "anovulation",
      "testosterone",
      "ovarian-follicle",
      "infertility",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 05. ENDOMETRIOSIS
  // ------------------------------------------------

  {
    id: "what-is-endometriosis",

    category: "womens-health",

    question: "What is endometriosis?",

    shortAnswer:
      "Endometriosis is a chronic condition in which tissue similar to the uterine lining grows outside the uterus.",

    detailedAnswer: [
      "Endometriosis can involve inflammation, scar tissue and adhesions affecting pelvic organs and, in some cases, other areas of the body.",

      "Symptoms may include painful menstrual periods, chronic pelvic pain, pain during sexual intercourse and fertility difficulties. Some individuals experience few or no noticeable symptoms.",

      "Endometriosis can affect fertility through several mechanisms, including inflammation and changes in pelvic anatomy. However, having endometriosis does not necessarily mean that pregnancy is impossible.",

      "Diagnosis and management require individualized healthcare evaluation. Treatment approaches depend on symptoms, disease characteristics and reproductive goals.",
    ],

    keywords: [
      "endometriosis",
      "pelvic pain",
      "painful periods",
      "inflammation",
      "adhesions",
      "uterine lining",
      "fertility difficulties",
    ],

    references: [
      {
        organization: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/endometriosis.html",
      },
    ],

    learningPaths: [
      {
        label: "Explore Women's Health",
        path: "/womens-health",
      },
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
    ],

    relatedGlossaryTerms: [
      "endometriosis",
      "endometrium",
      "uterus",
      "infertility",
      "implantation",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 06. OVARIAN RESERVE
  // ------------------------------------------------

  {
    id: "what-is-ovarian-reserve",

    category: "womens-health",

    question: "What is ovarian reserve?",

    shortAnswer:
      "Ovarian reserve refers to the remaining quantity of oocytes within the ovaries and can be assessed indirectly using certain clinical measurements.",

    detailedAnswer: [
      "Ovarian reserve generally declines with age, although the rate of decline varies considerably between individuals.",

      "Anti-Mullerian hormone (AMH) measurements and antral follicle count (AFC) are commonly used to estimate aspects of ovarian reserve and anticipated ovarian response during fertility treatment.",

      "Ovarian reserve measurements primarily provide information about egg quantity and potential response to ovarian stimulation. They do not directly measure egg quality.",

      "A single ovarian reserve measurement cannot reliably predict an individual's ability to conceive naturally or guarantee the outcome of fertility treatment.",
    ],

    keywords: [
      "ovarian reserve",
      "egg count",
      "egg quantity",
      "AMH",
      "AFC",
      "antral follicle count",
      "egg quality",
      "reproductive aging",
    ],

    references: [
      {
        organization: "ASRM Practice Committee (2020)",
        url: "https://www.asrm.org/practice-guidance/practice-committee-documents/testing-and-interpreting-measures-of-ovarian-reserve-a-committee-opinion-2020/",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/lab-tests/anti-mullerian-hormone-test/",
      },
    ],

    learningPaths: [
      {
        label: "Understand Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore Women's Health",
        path: "/womens-health",
      },
    ],

    relatedGlossaryTerms: [
      "ovarian-reserve",
      "diminished-ovarian-reserve",
      "amh",
      "afc",
      "oocyte",
      "ovarian-follicle",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 07. REPRODUCTIVE HORMONES
  // ------------------------------------------------

  {
    id: "role-of-reproductive-hormones",

    category: "womens-health",

    question: "What role do reproductive hormones play?",

    shortAnswer:
      "Reproductive hormones coordinate ovarian function, menstrual cycles, ovulation and physiological changes associated with reproduction.",

    detailedAnswer: [
      "Gonadotropin-releasing hormone (GnRH), produced by the hypothalamus, regulates the release of follicle-stimulating hormone (FSH) and luteinizing hormone (LH) from the pituitary gland.",

      "FSH supports ovarian follicle development, while LH contributes to ovulation and corpus luteum function.",

      "Estrogens, including estradiol, participate in reproductive tissue development and menstrual cycle regulation. Progesterone supports changes in the endometrium following ovulation.",

      "Other hormones, including AMH, prolactin and testosterone, also participate in reproductive physiology. Hormone concentrations must be interpreted in the context of age, cycle timing, medications and individual health.",
    ],

    keywords: [
      "hormones",
      "FSH",
      "LH",
      "GnRH",
      "estrogen",
      "estradiol",
      "progesterone",
      "AMH",
      "prolactin",
      "endocrine system",
    ],

    references: [
      {
        organization: "Office on Women's Health",
        url: "https://womenshealth.gov/menstrual-cycle",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/hormones.html",
      },
    ],

    learningPaths: [
      {
        label: "Explore Hormonal Physiology",
        path: "/womens-health",
      },
      {
        label: "Study Scientific Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "gnrh",
      "fsh",
      "lh",
      "estradiol",
      "estrogen",
      "progesterone",
      "amh",
      "prolactin",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 08. UTERINE FIBROIDS
  // ------------------------------------------------

  {
    id: "what-are-uterine-fibroids",

    category: "womens-health",

    question: "What are uterine fibroids?",

    shortAnswer:
      "Uterine fibroids are generally noncancerous growths that develop from smooth muscle and connective tissue in the uterus.",

    detailedAnswer: [
      "Fibroids vary in size, number and location. They may develop within the uterine wall, toward the uterine cavity or along the outer surface of the uterus.",

      "Some individuals experience heavy menstrual bleeding, pelvic pressure, pain or other symptoms, while others have no noticeable symptoms.",

      "The reproductive effects of fibroids depend partly on their size and location. Fibroids that distort the uterine cavity may be particularly relevant to fertility and implantation.",

      "Not all fibroids require treatment. Clinical evaluation helps determine whether monitoring or another management approach is appropriate.",
    ],

    keywords: [
      "fibroids",
      "leiomyoma",
      "myoma",
      "uterine growth",
      "heavy bleeding",
      "pelvic pressure",
      "uterus",
    ],

    references: [
      {
        organization: "Office on Women's Health",
        url: "https://womenshealth.gov/a-z-topics/uterine-fibroids",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/uterinefibroids.html",
      },
    ],

    learningPaths: [
      {
        label: "Explore Reproductive Health Conditions",
        path: "/womens-health",
      },
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
    ],

    relatedGlossaryTerms: [
      "uterine-fibroid",
      "uterus",
      "myometrium",
      "endometrium",
      "implantation",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 09. PERIMENOPAUSE AND MENOPAUSE
  // ------------------------------------------------

  {
    id: "perimenopause-versus-menopause",

    category: "womens-health",

    question:
      "What is the difference between perimenopause and menopause?",

    shortAnswer:
      "Perimenopause is the transition surrounding the end of reproductive menstrual cycles, while natural menopause is recognized after 12 consecutive months without menstruation when no other cause explains the absence.",

    detailedAnswer: [
      "During perimenopause, ovarian function and reproductive hormone levels fluctuate. Menstrual cycles may become less predictable, and symptoms such as hot flashes or sleep disturbances may occur.",

      "Natural menopause marks the permanent cessation of menstruation resulting from loss of ovarian follicular activity. It is generally identified retrospectively after 12 consecutive months without a menstrual period and without another identifiable cause.",

      "Pregnancy can still occur during the menopausal transition because intermittent ovulation may continue.",

      "Menopause is a normal biological transition, although associated symptoms and health considerations vary. Healthcare professionals can provide individualized guidance.",
    ],

    keywords: [
      "menopause",
      "perimenopause",
      "reproductive aging",
      "hot flashes",
      "irregular periods",
      "ovarian function",
      "hormonal changes",
    ],

    references: [
      {
        organization: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/menopause",
      },
      {
        organization: "Office on Women's Health",
        url: "https://womenshealth.gov/menopause",
      },
    ],

    learningPaths: [
      {
        label: "Explore Women's Health",
        path: "/womens-health",
      },
      {
        label: "Explore Scientific Glossary",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "menopause",
      "perimenopause",
      "ovarian-reserve",
      "estrogen",
      "menstrual-cycle",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 10. REPRODUCTIVE HEALTHCARE
  // ------------------------------------------------

  {
    id: "when-to-seek-reproductive-healthcare",

    category: "womens-health",

    question:
      "When should someone consult a reproductive healthcare professional?",

    shortAnswer:
      "Individuals may benefit from professional evaluation when they experience persistent reproductive health symptoms, menstrual concerns or difficulties with fertility.",

    detailedAnswer: [
      "Persistent pelvic pain, unusually heavy bleeding, prolonged menstrual irregularity or other concerning reproductive health symptoms warrant discussion with a qualified healthcare professional.",

      "For individuals attempting pregnancy through regular unprotected intercourse, fertility evaluation is commonly recommended after 12 months when the female partner is younger than 35, or after 6 months at age 35 or older.",

      "More immediate evaluation may be appropriate for individuals over age 40 or those with known reproductive conditions, irregular or absent menstrual cycles, or other factors associated with infertility.",

      "Sudden severe pelvic pain, fainting, or heavy bleeding accompanied by dizziness may require urgent or emergency medical evaluation.",

      "HERA provides educational information and cannot evaluate symptoms, establish diagnoses or determine an individual's appropriate treatment.",
    ],

    keywords: [
      "doctor",
      "healthcare professional",
      "gynecologist",
      "fertility specialist",
      "reproductive endocrinologist",
      "infertility evaluation",
      "pelvic pain",
      "medical guidance",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "American College of Obstetricians and Gynecologists",
        url: "https://www.acog.org/womens-health",
      },
    ],

    learningPaths: [
      {
        label: "Explore Women's Health",
        path: "/womens-health",
      },
      {
        label: "Find Educational Resources",
        path: "/resources",
      },
    ],

    relatedGlossaryTerms: [
      "infertility",
      "anovulation",
      "pcos",
      "endometriosis",
      "menstrual-cycle",
    ],

    featured: true,
  },

];

// ==================================================
// CATEGORY 2: FERTILITY SCIENCE
// ==================================================

export const fertilityScienceFAQs: FAQEntry[] = [

  // ------------------------------------------------
  // 11. FERTILITY
  // ------------------------------------------------

  {
    id: "what-is-fertility",

    category: "fertility-science",

    question: "What is fertility?",

    shortAnswer:
      "Fertility refers to the biological capacity to reproduce and achieve pregnancy.",

    detailedAnswer: [
      "Human reproduction involves multiple biological processes, including the production of reproductive cells, ovulation, fertilization, embryo development and implantation.",

      "Fertility depends on the coordinated function of reproductive organs, hormones, oocytes, sperm and other physiological processes.",

      "Fertility is not a fixed characteristic. It can change throughout life and may be influenced by age, genetics, reproductive health conditions and environmental factors.",

      "The ability to achieve pregnancy does not guarantee that a pregnancy will result in a live birth.",
    ],

    keywords: [
      "fertility",
      "reproduction",
      "pregnancy",
      "conception",
      "reproductive capacity",
      "reproductive biology",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/infertility.html",
      },
    ],

    learningPaths: [
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore Women's Health",
        path: "/womens-health",
      },
    ],

    relatedGlossaryTerms: [
      "oocyte",
      "sperm",
      "fertilization",
      "implantation",
      "ovulation",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 12. INFERTILITY
  // ------------------------------------------------

  {
    id: "what-is-infertility",

    category: "fertility-science",

    question: "What is infertility?",

    shortAnswer:
      "Infertility is a condition of the reproductive system commonly defined as failure to achieve pregnancy after 12 months or more of regular unprotected sexual intercourse.",

    detailedAnswer: [
      "Infertility may involve female reproductive factors, male reproductive factors, a combination of factors or causes that remain unexplained after evaluation.",

      "Primary infertility describes infertility in someone who has never achieved a pregnancy. Secondary infertility occurs after a previous pregnancy.",

      "Clinical evaluation may be appropriate before 12 months depending on age, medical history, reproductive circumstances and known fertility-related conditions.",

      "Infertility does not necessarily mean that pregnancy is impossible. Available reproductive healthcare options depend on individual circumstances.",
    ],

    keywords: [
      "infertility",
      "subfertility",
      "difficulty conceiving",
      "primary infertility",
      "secondary infertility",
      "unexplained infertility",
      "fertility evaluation",
    ],

    references: [
      {
        organization: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/infertility",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/infertility.html",
      },
    ],

    learningPaths: [
      {
        label: "Understand Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore Assisted Reproduction",
        path: "/ivf",
      },
    ],

    relatedGlossaryTerms: [
      "infertility",
      "anovulation",
      "ovarian-reserve",
      "sperm-motility",
      "art",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 13. AGE AND FERTILITY
  // ------------------------------------------------

  {
    id: "how-age-affects-fertility",

    category: "fertility-science",

    question: "How does age affect fertility?",

    shortAnswer:
      "Age influences reproductive potential through changes in oocyte quantity, oocyte developmental competence and other reproductive processes.",

    detailedAnswer: [
      "The number of remaining ovarian follicles generally decreases with age. The proportion of oocytes with chromosomal abnormalities also tends to increase with advancing reproductive age.",

      "Female fertility generally declines with age, with a more pronounced decline during the later reproductive years. The timing and extent of these changes vary between individuals.",

      "Male reproductive aging may also affect sperm characteristics and certain reproductive outcomes, although its biological pattern differs from ovarian aging.",

      "Age is an important population-level predictor of reproductive outcomes, but it cannot independently determine whether a particular individual will achieve pregnancy or live birth.",
    ],

    keywords: [
      "age",
      "reproductive aging",
      "maternal age",
      "paternal age",
      "egg quality",
      "ovarian reserve",
      "chromosomal abnormalities",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "American College of Obstetricians and Gynecologists",
        url: "https://www.acog.org/womens-health",
      },
    ],

    learningPaths: [
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
      {
        label: "Understand IVF",
        path: "/ivf",
      },
    ],

    relatedGlossaryTerms: [
      "ovarian-reserve",
      "diminished-ovarian-reserve",
      "oocyte",
      "aneuploidy",
      "meiosis",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 14. FERTILE WINDOW
  // ------------------------------------------------

  {
    id: "what-is-fertile-window",

    category: "fertility-science",

    question: "What is the fertile window?",

    shortAnswer:
      "The fertile window is the interval during the menstrual cycle when sexual intercourse is most likely to result in fertilization, generally including the five days before ovulation and the day of ovulation.",

    detailedAnswer: [
      "Sperm may remain viable within the female reproductive tract for several days under favorable physiological conditions.",

      "Following ovulation, an oocyte generally remains capable of fertilization for approximately 12 to 24 hours.",

      "Because sperm and oocytes have different periods of viability, the fertile window includes several days preceding ovulation.",

      "Ovulation timing varies between cycles. Calendar estimates, hormone tests and other tracking methods have limitations and cannot guarantee pregnancy or reliably exclude the possibility of pregnancy.",
    ],

    keywords: [
      "fertile window",
      "ovulation",
      "fertile days",
      "cycle tracking",
      "sperm survival",
      "egg survival",
      "conception timing",
    ],

    references: [
      {
        organization: "Office on Women's Health",
        url: "https://womenshealth.gov/menstrual-cycle",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
      {
        label: "Understand the Menstrual Cycle",
        path: "/womens-health",
      },
    ],

    relatedGlossaryTerms: [
      "fertile-window",
      "ovulation",
      "oocyte",
      "sperm",
      "menstrual-cycle",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 15. FERTILIZATION
  // ------------------------------------------------

  {
    id: "how-fertilization-occurs",

    category: "fertility-science",

    question: "How does fertilization occur?",

    shortAnswer:
      "Fertilization is the biological process through which a sperm and an oocyte unite, initiating the development of a zygote.",

    detailedAnswer: [
      "In natural reproduction, fertilization typically occurs within the fallopian tube after ovulation.",

      "A sperm undergoes physiological changes that enable interaction with the oocyte and its surrounding structures, including the zona pellucida.",

      "Fusion of the sperm and oocyte membranes triggers cellular events that activate the oocyte and help prevent additional sperm from entering.",

      "The maternal and paternal genetic contributions participate in the formation of the first embryonic cell, which subsequently undergoes early developmental divisions.",

      "During IVF, fertilization occurs in a laboratory through conventional insemination or procedures such as intracytoplasmic sperm injection (ICSI).",
    ],

    keywords: [
      "fertilization",
      "conception",
      "sperm",
      "egg",
      "zygote",
      "pronucleus",
      "zona pellucida",
      "ICSI",
    ],

    references: [
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore 3D Embryo Development",
        path: "/embryo-explorer",
      },
      {
        label: "Understand IVF",
        path: "/ivf",
      },
    ],

    relatedGlossaryTerms: [
      "fertilization",
      "oocyte",
      "sperm",
      "zygote",
      "pronucleus",
      "zona-pellucida",
      "icsi",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 16. IMPLANTATION
  // ------------------------------------------------

  {
    id: "what-is-implantation",

    category: "fertility-science",

    question: "What is implantation?",

    shortAnswer:
      "Implantation is the process through which a developing blastocyst attaches to and begins embedding within the uterine lining.",

    detailedAnswer: [
      "Following fertilization, the developing embryo undergoes cellular divisions and may progress to the blastocyst stage.",

      "Before implantation, the blastocyst normally emerges from its surrounding zona pellucida through a process called hatching.",

      "Implantation involves interactions between the blastocyst, particularly its outer trophectoderm cells, and a receptive endometrium.",

      "Successful implantation depends on multiple embryonic and maternal biological factors. Embryo morphology alone cannot determine whether implantation will occur.",

      "In IVF, embryo transfer places an embryo into the uterus. Transfer and implantation are distinct processes, and successful transfer does not guarantee implantation.",
    ],

    keywords: [
      "implantation",
      "blastocyst",
      "uterine lining",
      "endometrium",
      "endometrial receptivity",
      "embryo transfer",
      "hatching",
    ],

    references: [
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore Blastocyst Development",
        path: "/embryo-explorer",
      },
      {
        label: "Understand Embryo Transfer",
        path: "/ivf",
      },
    ],

    relatedGlossaryTerms: [
      "implantation",
      "blastocyst",
      "endometrium",
      "endometrial-receptivity",
      "trophectoderm",
      "hatching",
      "embryo-transfer",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 17. FACTORS AFFECTING FERTILITY
  // ------------------------------------------------

  {
    id: "factors-affecting-fertility",

    category: "fertility-science",

    question: "What factors can affect fertility?",

    shortAnswer:
      "Fertility can be influenced by reproductive anatomy, age, hormonal regulation, genetic factors, medical conditions, sperm characteristics and environmental exposures.",

    detailedAnswer: [
      "Female reproductive factors may include ovulatory disorders, fallopian tube abnormalities, endometriosis, diminished ovarian reserve and certain uterine conditions.",

      "Male reproductive factors may include differences in sperm concentration, motility, morphology, hormonal regulation or reproductive anatomy.",

      "Certain medications, medical treatments, tobacco exposure and other environmental or lifestyle factors may also influence reproductive health.",

      "Fertility difficulties are often multifactorial. In some cases, standard clinical evaluation does not identify a specific underlying cause.",

      "Fertility challenges should not be interpreted as personal failure. Individual reproductive outcomes cannot be explained by lifestyle choices alone.",
    ],

    keywords: [
      "fertility factors",
      "infertility causes",
      "lifestyle",
      "genetics",
      "hormones",
      "environment",
      "male factor",
      "female factor",
    ],

    references: [
      {
        organization: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/infertility",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/infertility.html",
      },
    ],

    learningPaths: [
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore Reproductive Health Conditions",
        path: "/womens-health",
      },
    ],

    relatedGlossaryTerms: [
      "infertility",
      "pcos",
      "endometriosis",
      "ovarian-reserve",
      "anovulation",
      "sperm-motility",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 18. MALE REPRODUCTIVE HEALTH
  // ------------------------------------------------

  {
    id: "male-reproductive-health-and-fertility",

    category: "fertility-science",

    question:
      "How does male reproductive health affect fertility?",

    shortAnswer:
      "Male reproductive health contributes to fertility through sperm production, sperm function, hormonal regulation and the ability to deliver sperm to the reproductive tract.",

    detailedAnswer: [
      "Spermatogenesis is the biological process through which sperm cells develop within the testes.",

      "Semen analysis commonly evaluates characteristics such as semen volume, sperm concentration, motility and morphology.",

      "These measurements provide useful information about reproductive function but do not independently determine whether fertilization or pregnancy will occur.",

      "Male reproductive difficulties may involve hormonal, genetic, anatomical, environmental or other medical factors.",

      "A comprehensive fertility evaluation may include assessment of both reproductive partners when applicable.",
    ],

    keywords: [
      "male fertility",
      "male infertility",
      "sperm count",
      "sperm motility",
      "sperm morphology",
      "semen analysis",
      "testosterone",
      "spermatogenesis",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/lab-tests/semen-analysis/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
      {
        label: "Study Scientific Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "sperm",
      "sperm-motility",
      "spermatogenesis",
      "testis",
      "testosterone",
      "infertility",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 19. EGG QUANTITY AND QUALITY
  // ------------------------------------------------

  {
    id: "egg-quantity-versus-quality",

    category: "fertility-science",

    question:
      "What is the difference between egg quantity and egg quality?",

    shortAnswer:
      "Egg quantity refers to the remaining number of oocytes, while egg quality broadly describes their biological competence to support fertilization and subsequent development.",

    detailedAnswer: [
      "Ovarian reserve measurements, including AMH and antral follicle count, provide indirect information about the remaining follicular pool and anticipated response to ovarian stimulation.",

      "Egg quality is a broader biological concept involving chromosomal integrity, cellular function and developmental competence.",

      "Age is associated with changes in both oocyte quantity and developmental competence, but individuals of the same age may have different reproductive characteristics.",

      "Routine ovarian reserve tests do not directly measure egg quality. There is no single routine test that comprehensively determines the developmental potential of every oocyte.",

      "Embryo appearance and embryo grading are also distinct from direct assessment of oocyte quality or chromosomal status.",
    ],

    keywords: [
      "egg quality",
      "egg quantity",
      "ovarian reserve",
      "AMH",
      "AFC",
      "oocyte competence",
      "chromosomes",
      "developmental potential",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/lab-tests/anti-mullerian-hormone-test/",
      },
    ],

    learningPaths: [
      {
        label: "Understand Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore Embryo Development",
        path: "/embryo-explorer",
      },
    ],

    relatedGlossaryTerms: [
      "oocyte",
      "ovarian-reserve",
      "amh",
      "afc",
      "euploidy",
      "aneuploidy",
      "embryo-morphology",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 20. FERTILITY TESTING LIMITATIONS
  // ------------------------------------------------

  {
    id: "can-fertility-tests-predict-pregnancy",

    category: "fertility-science",

    question:
      "Can fertility tests predict pregnancy success?",

    shortAnswer:
      "Fertility tests can provide information about reproductive function and potential barriers to conception, but no individual test can guarantee pregnancy or live birth.",

    detailedAnswer: [
      "Clinical fertility evaluation may include medical history, hormone measurements, ultrasound imaging, semen analysis and assessment of reproductive anatomy.",

      "Different tests answer different scientific and clinical questions. For example, ovarian reserve measurements may help estimate response to ovarian stimulation, while semen analysis evaluates selected sperm characteristics.",

      "Pregnancy and live birth depend on multiple interacting biological and clinical factors that cannot be captured completely by a single measurement.",

      "Population-level statistics and predictive models describe probabilities under specific conditions. Their results should not be interpreted as certain outcomes for individual patients.",

      "HERA's computational research evaluates embryo morphology classification. It has not been clinically validated to predict implantation, pregnancy or live birth.",
    ],

    keywords: [
      "fertility testing",
      "pregnancy prediction",
      "fertility assessment",
      "AMH test",
      "semen analysis",
      "ultrasound",
      "clinical outcomes",
      "prediction limitations",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/infertility.html",
      },
    ],

    learningPaths: [
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
      {
        label: "Understand HERA Research",
        path: "/research",
      },
      {
        label: "Find Educational Resources",
        path: "/resources",
      },
    ],

    relatedGlossaryTerms: [
      "infertility",
      "amh",
      "afc",
      "sperm-motility",
      "embryo-grading",
      "confidence-calibration",
    ],

    featured: true,
  },

];

// ==================================================
// CATEGORY 3: IVF TREATMENT
// ==================================================

export const ivfTreatmentFAQs: FAQEntry[] = [

  // ------------------------------------------------
  // 21. IN VITRO FERTILIZATION
  // ------------------------------------------------

  {
    id: "what-is-ivf",

    category: "ivf-treatment",

    question: "What is in vitro fertilization (IVF)?",

    shortAnswer:
      "In vitro fertilization is an assisted reproductive technology in which oocytes are fertilized with sperm outside the body in a laboratory.",

    detailedAnswer: [
      "IVF generally involves obtaining oocytes, combining them with sperm under controlled laboratory conditions and monitoring subsequent embryo development.",

      "Embryos that develop sufficiently may be considered for transfer into the uterus or cryopreservation, depending on clinical circumstances.",

      "IVF may be used for various reproductive indications, including certain ovulatory disorders, fallopian tube abnormalities, male reproductive factors and unexplained infertility.",

      "IVF does not guarantee fertilization, embryo development, implantation, pregnancy or live birth. Outcomes depend on multiple biological and clinical factors.",
    ],

    keywords: [
      "IVF",
      "in vitro fertilization",
      "assisted reproduction",
      "fertility treatment",
      "laboratory fertilization",
      "ART",
      "test tube baby",
    ],

    references: [
      {
        organization: "Centers for Disease Control and Prevention",
        url: "https://www.cdc.gov/art/",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Understand IVF Treatment",
        path: "/ivf",
      },
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "art",
      "fertilization",
      "oocyte",
      "embryo-culture",
      "embryo-transfer",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 22. IVF TREATMENT STAGES
  // ------------------------------------------------

  {
    id: "main-stages-of-ivf",

    category: "ivf-treatment",

    question: "What are the main stages of IVF treatment?",

    shortAnswer:
      "A typical IVF treatment pathway includes ovarian stimulation, monitoring, egg retrieval, fertilization, embryo culture and embryo transfer or cryopreservation.",

    detailedAnswer: [
      "Initial clinical evaluation helps healthcare professionals determine an appropriate treatment approach based on medical history and reproductive circumstances.",

      "Ovarian stimulation may be used to encourage the development of multiple follicles. Ultrasound examinations and hormone measurements help monitor ovarian response.",

      "Following final oocyte maturation, oocytes are retrieved and evaluated in the laboratory. Fertilization may be attempted through conventional insemination or ICSI.",

      "Developing embryos are monitored during culture. Depending on clinical circumstances, embryos may be transferred, cryopreserved or considered for genetic testing.",

      "Pregnancy testing and subsequent clinical follow-up occur after embryo transfer. Treatment protocols and timelines vary between individuals and clinics.",
    ],

    keywords: [
      "IVF stages",
      "IVF process",
      "IVF timeline",
      "treatment journey",
      "stimulation",
      "egg retrieval",
      "embryo transfer",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "Society for Assisted Reproductive Technology",
        url: "https://www.sart.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore the IVF Journey",
        path: "/ivf",
      },
      {
        label: "Explore Embryo Development",
        path: "/embryo-explorer",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "ovarian-stimulation",
      "trigger-injection",
      "egg-retrieval",
      "fertilization",
      "embryo-culture",
      "embryo-transfer",
      "cryopreservation",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 23. OVARIAN STIMULATION
  // ------------------------------------------------

  {
    id: "what-is-ovarian-stimulation",

    category: "ivf-treatment",

    question: "What is ovarian stimulation?",

    shortAnswer:
      "Ovarian stimulation uses hormonal medications to encourage ovarian follicle development, often allowing multiple oocytes to mature during an IVF cycle.",

    detailedAnswer: [
      "During many IVF cycles, medications containing or influencing reproductive hormones support the development of multiple ovarian follicles.",

      "Healthcare professionals monitor follicular development using ultrasound and, when appropriate, hormone measurements.",

      "A final maturation medication, sometimes called a trigger injection, may be administered before egg retrieval according to an individualized clinical protocol.",

      "Ovarian response varies between individuals. A greater number of developing follicles does not guarantee that every follicle will yield a mature oocyte or that every oocyte will develop into an embryo.",

      "Ovarian stimulation requires medical supervision because medications can produce side effects and complications, including ovarian hyperstimulation syndrome.",
    ],

    keywords: [
      "ovarian stimulation",
      "fertility medications",
      "gonadotropins",
      "follicle development",
      "FSH",
      "trigger injection",
      "ovarian response",
      "OHSS",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "European Society of Human Reproduction and Embryology",
        url: "https://www.eshre.eu/",
      },
    ],

    learningPaths: [
      {
        label: "Understand IVF Treatment",
        path: "/ivf",
      },
      {
        label: "Explore Reproductive Hormones",
        path: "/womens-health",
      },
    ],

    relatedGlossaryTerms: [
      "ovarian-stimulation",
      "ovarian-follicle",
      "fsh",
      "lh",
      "trigger-injection",
      "ovarian-reserve",
      "amh",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 24. EGG RETRIEVAL
  // ------------------------------------------------

  {
    id: "how-egg-retrieval-works",

    category: "ivf-treatment",

    question: "How does egg retrieval work?",

    shortAnswer:
      "Egg retrieval is a clinical procedure in which oocytes are collected from ovarian follicles for laboratory evaluation and possible fertilization.",

    detailedAnswer: [
      "Egg retrieval is commonly performed using ultrasound-guided aspiration of follicular fluid through a needle.",

      "The procedure generally involves sedation or anesthesia, depending on clinical practice and individual circumstances.",

      "Embryology laboratory personnel examine the collected follicular fluid to identify oocytes and assess relevant characteristics, including maturity when appropriate.",

      "The number of oocytes retrieved may differ from the number of follicles observed during monitoring. Not every retrieved oocyte will be mature or suitable for fertilization.",

      "As with other medical procedures, egg retrieval involves potential risks, including bleeding, infection and complications associated with sedation or anesthesia.",
    ],

    keywords: [
      "egg retrieval",
      "oocyte retrieval",
      "follicular aspiration",
      "ultrasound",
      "egg collection",
      "oocyte maturity",
      "IVF procedure",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "Society for Assisted Reproductive Technology",
        url: "https://www.sart.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore IVF Treatment Stages",
        path: "/ivf",
      },
      {
        label: "Understand Reproductive Anatomy",
        path: "/womens-health",
      },
    ],

    relatedGlossaryTerms: [
      "egg-retrieval",
      "oocyte",
      "ovarian-follicle",
      "ovarian-stimulation",
      "trigger-injection",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 25. CONVENTIONAL IVF AND ICSI
  // ------------------------------------------------

  {
    id: "conventional-ivf-versus-icsi",

    category: "ivf-treatment",

    question:
      "What is the difference between conventional IVF and ICSI?",

    shortAnswer:
      "Conventional IVF involves placing sperm and oocytes together in the laboratory, while ICSI involves injecting a single sperm directly into a mature oocyte.",

    detailedAnswer: [
      "During conventional insemination, prepared sperm are placed with oocytes under controlled laboratory conditions, allowing sperm-oocyte interaction and possible fertilization.",

      "Intracytoplasmic sperm injection, commonly abbreviated ICSI, uses specialized laboratory equipment to introduce a single sperm into the cytoplasm of a mature oocyte.",

      "ICSI may be considered for certain male reproductive factors, previous fertilization difficulties or other clinical indications.",

      "ICSI does not guarantee normal fertilization, embryo development or pregnancy. It also does not eliminate all genetic or developmental risks.",

      "The appropriate fertilization method depends on individual clinical circumstances. ICSI is not necessarily superior to conventional IVF for every patient.",
    ],

    keywords: [
      "ICSI",
      "conventional IVF",
      "intracytoplasmic sperm injection",
      "sperm injection",
      "insemination",
      "male factor infertility",
      "fertilization methods",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "Human Fertilisation and Embryology Authority",
        url: "https://www.hfea.gov.uk/",
      },
    ],

    learningPaths: [
      {
        label: "Explore IVF Fertilization Methods",
        path: "/ivf",
      },
      {
        label: "Understand Fertilization",
        path: "/fertility",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "icsi",
      "fertilization",
      "sperm",
      "oocyte",
      "sperm-motility",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 26. EMBRYO CULTURE
  // ------------------------------------------------

  {
    id: "how-embryos-are-cultured",

    category: "ivf-treatment",

    question: "How are embryos cultured in the laboratory?",

    shortAnswer:
      "Embryo culture involves maintaining developing embryos under controlled laboratory conditions that support early cellular development.",

    detailedAnswer: [
      "Following fertilization, embryos are maintained in specialized culture media within incubators that regulate environmental conditions such as temperature and gas composition.",

      "Embryologists monitor developmental progression, which may include the pronuclear, cleavage, morula and blastocyst stages.",

      "Embryo assessment may involve periodic microscopic observations or time-lapse imaging systems, depending on laboratory equipment and protocols.",

      "Not every fertilized oocyte develops into a blastocyst. Developmental progression varies because of multiple biological and laboratory-related factors.",

      "Morphological observations provide information about visible developmental characteristics but do not independently establish genetic status or future reproductive outcomes.",
    ],

    keywords: [
      "embryo culture",
      "embryology laboratory",
      "incubator",
      "culture media",
      "time-lapse imaging",
      "blastocyst",
      "embryo development",
    ],

    references: [
      {
        organization: "European Society of Human Reproduction and Embryology",
        url: "https://www.eshre.eu/",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore 3D Embryo Development",
        path: "/embryo-explorer",
      },
      {
        label: "Understand IVF Treatment",
        path: "/ivf",
      },
      {
        label: "Explore HERA Scientific Research",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-culture",
      "zygote",
      "pronucleus",
      "cleavage",
      "morula",
      "blastocyst",
      "developmental-arrest",
      "embryo-morphology",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 27. EMBRYO TRANSFER
  // ------------------------------------------------

  {
    id: "what-is-embryo-transfer",

    category: "ivf-treatment",

    question: "What is embryo transfer?",

    shortAnswer:
      "Embryo transfer is a clinical procedure in which one or more embryos are placed into the uterus with the intention of achieving pregnancy.",

    detailedAnswer: [
      "Embryo transfer commonly involves placing an embryo into the uterine cavity using a thin catheter, often with ultrasound guidance.",

      "The timing of transfer depends on embryo development, endometrial preparation and the clinical treatment protocol.",

      "Single embryo transfer can reduce the risk of multiple pregnancy compared with transferring multiple embryos, although individual clinical circumstances influence treatment decisions.",

      "Embryo transfer is distinct from implantation. Following transfer, an embryo must undergo additional biological interactions with the endometrium for implantation to occur.",

      "Neither successful transfer nor a favorable morphological grade guarantees pregnancy or live birth.",
    ],

    keywords: [
      "embryo transfer",
      "uterine transfer",
      "single embryo transfer",
      "transfer catheter",
      "implantation",
      "endometrium",
      "multiple pregnancy",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "Society for Assisted Reproductive Technology",
        url: "https://www.sart.org/",
      },
    ],

    learningPaths: [
      {
        label: "Understand Embryo Transfer",
        path: "/ivf",
      },
      {
        label: "Explore Implantation Science",
        path: "/fertility",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-transfer",
      "implantation",
      "blastocyst",
      "endometrium",
      "endometrial-receptivity",
      "uterus",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 28. FRESH AND FROZEN EMBRYO TRANSFER
  // ------------------------------------------------

  {
    id: "fresh-versus-frozen-embryo-transfer",

    category: "ivf-treatment",

    question:
      "What is the difference between fresh and frozen embryo transfer?",

    shortAnswer:
      "Fresh embryo transfer uses an embryo during the same treatment cycle in which it was created, while frozen embryo transfer uses a previously cryopreserved embryo after warming.",

    detailedAnswer: [
      "A fresh embryo transfer generally occurs within several days after egg retrieval and fertilization, provided the clinical circumstances are appropriate.",

      "Frozen embryo transfer, commonly abbreviated FET, involves warming a previously cryopreserved embryo and transferring it during a subsequent treatment cycle.",

      "Endometrial preparation for frozen embryo transfer may involve monitoring a natural menstrual cycle or using hormonal medications, depending on the clinical protocol.",

      "Cryopreservation may allow embryo transfer to be separated from ovarian stimulation and egg retrieval.",

      "Neither fresh nor frozen embryo transfer is universally preferable. Their relative benefits and risks depend on individual clinical factors and treatment circumstances.",
    ],

    keywords: [
      "fresh embryo transfer",
      "frozen embryo transfer",
      "FET",
      "fresh IVF",
      "frozen embryo",
      "freeze all",
      "endometrial preparation",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "Human Fertilisation and Embryology Authority",
        url: "https://www.hfea.gov.uk/",
      },
    ],

    learningPaths: [
      {
        label: "Explore IVF Treatment Options",
        path: "/ivf",
      },
      {
        label: "Understand IVF Costs",
        path: "/ivf-costs",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-transfer",
      "frozen-embryo-transfer",
      "cryopreservation",
      "vitrification",
      "endometrial-receptivity",
      "implantation",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 29. EMBRYO CRYOPRESERVATION
  // ------------------------------------------------

  {
    id: "how-embryo-freezing-works",

    category: "ivf-treatment",

    question: "How does embryo freezing work?",

    shortAnswer:
      "Embryo cryopreservation uses very low temperatures to preserve embryos for possible future reproductive use.",

    detailedAnswer: [
      "Vitrification is a widely used cryopreservation technique that combines cryoprotective substances with rapid cooling to minimize damaging ice crystal formation.",

      "Cryopreserved embryos are maintained in specialized storage systems at very low temperatures, greatly reducing biological activity.",

      "When an embryo is considered for future transfer, it undergoes a controlled warming process and subsequent laboratory assessment.",

      "Although modern cryopreservation techniques can achieve high survival rates in many settings, not every embryo survives warming or retains the same developmental potential.",

      "Embryo storage also involves consent, financial, legal and ethical considerations that vary by clinic and jurisdiction.",
    ],

    keywords: [
      "embryo freezing",
      "cryopreservation",
      "vitrification",
      "frozen embryos",
      "embryo storage",
      "cryoprotectants",
      "embryo warming",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "Human Fertilisation and Embryology Authority",
        url: "https://www.hfea.gov.uk/",
      },
    ],

    learningPaths: [
      {
        label: "Understand IVF Treatment",
        path: "/ivf",
      },
      {
        label: "Explore IVF Storage Costs",
        path: "/ivf-costs",
      },
    ],

    relatedGlossaryTerms: [
      "cryopreservation",
      "vitrification",
      "blastocyst",
      "frozen-embryo-transfer",
      "fertility-preservation",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 30. PREIMPLANTATION GENETIC TESTING
  // ------------------------------------------------

  {
    id: "what-is-preimplantation-genetic-testing",

    category: "ivf-treatment",

    question:
      "What is preimplantation genetic testing (PGT)?",

    shortAnswer:
      "Preimplantation genetic testing involves analyzing genetic material from sampled embryonic cells to investigate specific genetic or chromosomal characteristics before possible embryo transfer.",

    detailedAnswer: [
      "Preimplantation genetic testing encompasses several approaches, including PGT-A for aneuploidy, PGT-M for certain monogenic conditions and PGT-SR for structural chromosomal rearrangements.",

      "Testing commonly involves obtaining a small sample of trophectoderm cells from a blastocyst through an embryo biopsy procedure.",

      "PGT-A estimates chromosomal copy-number status from the sampled cells. The sample may not perfectly represent every cell within the embryo, particularly when mosaicism is present.",

      "Genetic testing and morphological grading assess different characteristics. An embryo's microscopic appearance cannot independently establish its genetic status.",

      "PGT has technical and clinical limitations. It does not guarantee implantation, pregnancy, live birth or the absence of all genetic conditions.",

      "Whether genetic testing is appropriate depends on individual circumstances and professional clinical or genetic counseling.",
    ],

    keywords: [
      "PGT",
      "PGT-A",
      "PGT-M",
      "PGT-SR",
      "genetic testing",
      "embryo biopsy",
      "aneuploidy",
      "euploidy",
      "mosaicism",
      "chromosomal testing",
    ],

    references: [
      {
        organization: "ASRM Practice Committee (2024) — PGT-A Guidance",
        url: "https://www.asrm.org/practice-guidance/practice-committee-documents/the-use-of-preimplantation-genetic-testing-for-aneuploidy-a-committee-opinion-2024",
      },
      {
        organization: "Human Fertilisation and Embryology Authority",
        url: "https://www.hfea.gov.uk/",
      },
    ],

    learningPaths: [
      {
        label: "Explore IVF Genetic Testing",
        path: "/ivf",
      },
      {
        label: "Explore Scientific Terminology",
        path: "/glossary",
      },
      {
        label: "Understand HERA Research Limitations",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "pgt",
      "pgt-a",
      "embryo-biopsy",
      "chromosome",
      "euploidy",
      "aneuploidy",
      "mosaicism",
      "trophectoderm",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 31. FERTILITY PRESERVATION
  // ------------------------------------------------

  {
    id: "what-is-fertility-preservation",

    category: "ivf-treatment",

    question: "What is fertility preservation?",

    shortAnswer:
      "Fertility preservation encompasses medical approaches intended to maintain the possibility of future biological reproduction.",

    detailedAnswer: [
      "Fertility preservation may involve cryopreservation of oocytes, sperm, embryos or reproductive tissue, depending on individual circumstances.",

      "Individuals may consider fertility preservation before medical treatments that could affect reproductive function, such as certain cancer treatments, or for other personal and reproductive reasons.",

      "Oocyte cryopreservation generally involves collecting and freezing unfertilized oocytes, while embryo cryopreservation involves preserving embryos following fertilization.",

      "Future reproductive outcomes depend on factors such as age at preservation, the biological characteristics of preserved material and subsequent clinical circumstances.",

      "Fertility preservation provides a potential future reproductive option but does not guarantee pregnancy or live birth.",
    ],

    keywords: [
      "fertility preservation",
      "egg freezing",
      "oocyte freezing",
      "sperm freezing",
      "embryo freezing",
      "oncofertility",
      "reproductive preservation",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "National Cancer Institute",
        url: "https://www.cancer.gov/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Assisted Reproduction",
        path: "/ivf",
      },
      {
        label: "Understand Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore Treatment Costs",
        path: "/ivf-costs",
      },
    ],

    relatedGlossaryTerms: [
      "fertility-preservation",
      "cryopreservation",
      "vitrification",
      "oocyte",
      "sperm",
      "ovarian-reserve",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 32. IVF RISKS AND LIMITATIONS
  // ------------------------------------------------

  {
    id: "ivf-risks-and-limitations",

    category: "ivf-treatment",

    question: "What are the risks and limitations of IVF?",

    shortAnswer:
      "IVF involves medical, biological, emotional and financial considerations, and treatment does not guarantee a successful reproductive outcome.",

    detailedAnswer: [
      "Ovarian stimulation may produce medication-related side effects and, in some circumstances, ovarian hyperstimulation syndrome.",

      "Egg retrieval carries procedural risks, including bleeding, infection and complications associated with sedation or anesthesia.",

      "Multiple pregnancy is an important potential complication, particularly when multiple embryos are transferred. Ectopic pregnancy and pregnancy loss may also occur.",

      "Some treatment cycles may not produce mature oocytes, normally fertilized embryos or embryos suitable for transfer. Other cycles may not result in implantation or pregnancy.",

      "IVF may involve substantial financial costs, repeated appointments, emotional stress and uncertainty. Access to treatment and supportive services varies.",

      "Individual risks and potential benefits should be discussed with qualified healthcare professionals. HERA does not recommend treatment protocols or predict individual IVF outcomes.",
    ],

    keywords: [
      "IVF risks",
      "IVF limitations",
      "OHSS",
      "ovarian hyperstimulation syndrome",
      "multiple pregnancy",
      "ectopic pregnancy",
      "pregnancy loss",
      "treatment complications",
      "IVF success",
    ],

    references: [
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
      {
        organization: "Human Fertilisation and Embryology Authority",
        url: "https://www.hfea.gov.uk/",
      },
      {
        organization: "Centers for Disease Control and Prevention",
        url: "https://www.cdc.gov/art/",
      },
    ],

    learningPaths: [
      {
        label: "Understand IVF Treatment",
        path: "/ivf",
      },
      {
        label: "Explore Financial Considerations",
        path: "/ivf-costs",
      },
      {
        label: "Find Educational Resources",
        path: "/resources",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "ovarian-stimulation",
      "egg-retrieval",
      "embryo-transfer",
      "implantation",
      "developmental-arrest",
    ],

    featured: true,
  },

];

// ==================================================
// CATEGORY 4: EMBRYOLOGY AND EMBRYO GRADING
// ==================================================

export const embryologyFAQs: FAQEntry[] = [

  // ------------------------------------------------
  // 33. EARLY EMBRYO DEVELOPMENT
  // ------------------------------------------------

  {
    id: "stages-of-early-embryo-development",

    category: "embryology",

    question:
      "What are the stages of early embryo development?",

    shortAnswer:
      "Early embryo development progresses through several stages, including the zygote, cleavage-stage embryo, morula and blastocyst.",

    detailedAnswer: [
      "Following fertilization, the resulting zygote contains maternal and paternal genetic contributions. Pronuclei may be observed during the early period following fertilization.",

      "During cleavage, the embryo undergoes successive cellular divisions, producing cells called blastomeres without a substantial increase in overall embryo size.",

      "As development progresses, blastomeres undergo compaction and form a structure known as the morula.",

      "The blastocyst stage is characterized by the formation of a fluid-filled cavity, an inner cell mass and an outer layer of trophectoderm cells.",

      "Blastocyst formation commonly occurs around days five to seven following fertilization, although developmental timing varies.",

      "HERA's 3D Embryo Explorer provides simplified educational representations of these developmental stages rather than reconstructions of individual patient embryos.",
    ],

    keywords: [
      "embryo development",
      "day 1",
      "day 2",
      "day 3",
      "day 4",
      "day 5",
      "day 6",
      "zygote",
      "cleavage",
      "morula",
      "blastocyst",
      "embryogenesis",
    ],

    references: [
      {
        organization: "European Society of Human Reproduction and Embryology",
        url: "https://www.eshre.eu/",
      },
      {
        organization: "National Center for Biotechnology Information",
        url: "https://www.ncbi.nlm.nih.gov/books/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Interactive 3D Embryo Development",
        path: "/embryo-explorer",
      },
      {
        label: "Understand Fertility Science",
        path: "/fertility",
      },
    ],

    relatedGlossaryTerms: [
      "zygote",
      "pronucleus",
      "cleavage",
      "blastomere",
      "compaction",
      "morula",
      "blastocyst",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 34. BLASTOCYST
  // ------------------------------------------------

  {
    id: "what-is-a-blastocyst",

    category: "embryology",

    question: "What is a blastocyst?",

    shortAnswer:
      "A blastocyst is an early developmental stage of an embryo characterized by an inner cell mass, trophectoderm and a fluid-filled cavity called the blastocoel.",

    detailedAnswer: [
      "The blastocyst develops following earlier stages of cleavage and compaction.",

      "Its inner cell mass contains cells that contribute to the developing embryo proper and certain extraembryonic tissues.",

      "The trophectoderm forms the outer cellular layer and contributes to fetal components of the placenta during subsequent development.",

      "The blastocoel is a fluid-filled cavity that forms and may expand as blastocyst development progresses.",

      "Blastocysts are commonly assessed during IVF because their visible structural characteristics provide information about developmental progression.",

      "Reaching the blastocyst stage does not guarantee implantation, pregnancy or live birth.",
    ],

    keywords: [
      "blastocyst",
      "day 5 embryo",
      "day 6 embryo",
      "blastocoel",
      "inner cell mass",
      "ICM",
      "trophectoderm",
      "TE",
      "embryo structure",
    ],

    references: [
      {
        organization: "National Center for Biotechnology Information",
        url: "https://www.ncbi.nlm.nih.gov/books/",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore the 3D Blastocyst",
        path: "/embryo-explorer",
      },
      {
        label: "Explore HERA's Blastocyst Research",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "blastocyst",
      "inner-cell-mass",
      "trophectoderm",
      "blastocoel",
      "zona-pellucida",
      "blastocyst-expansion",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 35. INNER CELL MASS
  // ------------------------------------------------

  {
    id: "what-is-inner-cell-mass",

    category: "embryology",

    question: "What is the inner cell mass?",

    shortAnswer:
      "The inner cell mass (ICM) is a group of cells within the blastocyst that contributes to the developing embryo proper and certain extraembryonic tissues.",

    detailedAnswer: [
      "The inner cell mass forms within the blastocyst as early embryonic cells undergo differentiation and organization.",

      "During subsequent development, the inner cell mass gives rise to distinct cellular populations, including the epiblast and primitive endoderm.",

      "The epiblast contributes to the embryo proper, while the primitive endoderm contributes to certain extraembryonic structures.",

      "In morphological blastocyst grading, embryologists may assess the apparent number, organization and compactness of inner cell mass cells.",

      "Microscopic appearance provides morphological information but cannot independently establish cellular function, genetic normality or future reproductive outcomes.",
    ],

    keywords: [
      "inner cell mass",
      "ICM",
      "epiblast",
      "primitive endoderm",
      "cell differentiation",
      "blastocyst anatomy",
      "embryo grading",
    ],

    references: [
      {
        organization: "National Center for Biotechnology Information",
        url: "https://www.ncbi.nlm.nih.gov/books/",
      },
      {
        organization: "European Society of Human Reproduction and Embryology",
        url: "https://www.eshre.eu/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Blastocyst Anatomy",
        path: "/embryo-explorer",
      },
      {
        label: "Study Embryology Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "inner-cell-mass",
      "blastocyst",
      "cell-differentiation",
      "trophectoderm",
      "gardner-grading",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 36. TROPHECTODERM
  // ------------------------------------------------

  {
    id: "what-is-trophectoderm",

    category: "embryology",

    question: "What is the trophectoderm?",

    shortAnswer:
      "The trophectoderm (TE) is the outer cellular layer of the blastocyst that participates in early implantation-related processes and contributes to fetal components of the placenta.",

    detailedAnswer: [
      "The trophectoderm forms an epithelial layer surrounding the blastocyst cavity and inner cell mass.",

      "Trophectoderm cells participate in processes associated with blastocyst expansion and subsequent interactions with the uterine lining.",

      "During later development, trophectoderm-derived cellular lineages contribute to placental structures.",

      "Morphological grading may evaluate the apparent number, organization and cohesiveness of trophectoderm cells.",

      "Trophectoderm cells are also commonly sampled during blastocyst biopsy for preimplantation genetic testing.",

      "Neither trophectoderm appearance nor genetic analysis of a limited cell sample provides a complete assessment of every cell within an embryo.",
    ],

    keywords: [
      "trophectoderm",
      "TE",
      "trophoblast",
      "placenta",
      "blastocyst",
      "implantation",
      "embryo biopsy",
      "PGT",
    ],

    references: [
      {
        organization: "National Center for Biotechnology Information",
        url: "https://www.ncbi.nlm.nih.gov/books/",
      },
      {
        organization: "European Society of Human Reproduction and Embryology",
        url: "https://www.eshre.eu/",
      },
    ],

    learningPaths: [
      {
        label: "Explore 3D Blastocyst Anatomy",
        path: "/embryo-explorer",
      },
      {
        label: "Understand IVF Genetic Testing",
        path: "/ivf",
      },
    ],

    relatedGlossaryTerms: [
      "trophectoderm",
      "blastocyst",
      "inner-cell-mass",
      "blastocoel",
      "implantation",
      "embryo-biopsy",
      "pgt",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 37. BLASTOCYST EXPANSION AND HATCHING
  // ------------------------------------------------

  {
    id: "blastocyst-expansion-and-hatching",

    category: "embryology",

    question:
      "What is blastocyst expansion and hatching?",

    shortAnswer:
      "Blastocyst expansion involves enlargement of the blastocoel cavity, while hatching describes the embryo emerging from its surrounding zona pellucida.",

    detailedAnswer: [
      "During blastocyst development, fluid accumulation within the blastocoel contributes to expansion of the embryo.",

      "As expansion progresses, the surrounding zona pellucida may become thinner.",

      "Hatching occurs when the blastocyst begins emerging through an opening in the zona pellucida and eventually becomes separated from it.",

      "Hatching is normally an important developmental event preceding implantation.",

      "Blastocyst expansion and hatching are dynamic processes. An embryo may temporarily contract and subsequently re-expand.",

      "A single microscopic image captures only one moment in development and cannot fully represent these dynamic biological processes.",
    ],

    keywords: [
      "blastocyst expansion",
      "hatching",
      "expanded blastocyst",
      "hatched blastocyst",
      "zona pellucida",
      "blastocoel",
      "developmental timing",
    ],

    references: [
      {
        organization: "European Society of Human Reproduction and Embryology",
        url: "https://www.eshre.eu/",
      },
      {
        organization: "National Center for Biotechnology Information",
        url: "https://www.ncbi.nlm.nih.gov/books/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Blastocyst Expansion and Hatching",
        path: "/embryo-explorer",
      },
      {
        label: "Explore Scientific Definitions",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "blastocyst-expansion",
      "hatching",
      "blastocoel",
      "zona-pellucida",
      "blastocyst",
      "implantation",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 38. EMBRYO MORPHOLOGY
  // ------------------------------------------------

  {
    id: "what-is-embryo-morphology",

    category: "embryology",

    question: "What is embryo morphology?",

    shortAnswer:
      "Embryo morphology refers to the observable structural and developmental characteristics of an embryo, typically assessed using microscopic imaging.",

    detailedAnswer: [
      "Morphological assessment considers visible characteristics that depend on the developmental stage of the embryo.",

      "For cleavage-stage embryos, observations may include cell number, cellular symmetry and fragmentation.",

      "For blastocysts, assessment commonly considers expansion, inner cell mass appearance and trophectoderm appearance.",

      "Morphological observations can support standardized descriptions and clinical embryo assessment, but they provide an incomplete representation of underlying biological processes.",

      "Embryo morphology is distinct from chromosomal status, metabolic function and individual developmental potential.",

      "HERA investigates computational classification of embryo morphology using microscopic images and dataset-provided reference labels.",
    ],

    keywords: [
      "embryo morphology",
      "embryo appearance",
      "microscopic imaging",
      "fragmentation",
      "blastocyst grading",
      "morphological assessment",
      "image classification",
      "HERA",
    ],

    references: [
      {
        organization: "European Society of Human Reproduction and Embryology",
        url: "https://www.eshre.eu/",
      },
      {
        organization: "American Society for Reproductive Medicine",
        url: "https://www.asrm.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's Scientific Methodology",
        path: "/research",
      },
      {
        label: "Explore Embryo Anatomy",
        path: "/embryo-explorer",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-morphology",
      "embryo-grading",
      "fragmentation",
      "blastocyst-expansion",
      "inner-cell-mass",
      "trophectoderm",
      "image-classification",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 39. GARDNER GRADING SYSTEM
  // ------------------------------------------------

  {
    id: "how-gardner-grading-works",

    category: "embryology",

    question:
      "How does the Gardner embryo grading system work?",

    shortAnswer:
      "The Gardner blastocyst grading system describes blastocyst expansion using a numerical stage and evaluates the inner cell mass and trophectoderm using letter grades.",

    detailedAnswer: [
      "The expansion component commonly uses stages one through six to describe developmental progression from an early blastocyst to a fully hatched blastocyst.",

      "Stage 1 describes an early blastocyst with a cavity occupying less than half of the embryo volume. Stage 2 describes a cavity occupying at least half of the embryo volume.",

      "Stage 3 describes a full blastocyst with a cavity filling the embryo. Stage 4 describes an expanded blastocyst with an enlarged cavity and thinning zona pellucida.",

      "Stage 5 describes a hatching blastocyst, while stage 6 describes a blastocyst that has fully emerged from the zona pellucida.",

      "The first letter commonly describes inner cell mass morphology, while the second letter describes trophectoderm morphology. Letter grades A, B and C represent different observable cellular characteristics.",

      "For example, 4AA describes an expanded blastocyst with A-grade inner cell mass and A-grade trophectoderm morphology under this grading convention.",

      "Laboratories may use modified grading criteria or different assessment practices. A morphological grade does not establish genetic normality or guarantee pregnancy.",

      "HERA's five dataset-provided classification labels must not be interpreted as direct equivalents of the six Gardner expansion stages or complete Gardner grades.",
    ],

    keywords: [
      "Gardner grading",
      "blastocyst grading",
      "4AA",
      "3AB",
      "5AA",
      "embryo grade",
      "expansion stage",
      "ICM grade",
      "TE grade",
      "embryo quality",
    ],

    references: [
      {
        organization: "European Society of Human Reproduction and Embryology",
        url: "https://www.eshre.eu/",
      },
      {
        organization: "Gardner et al. (2000) — Fertility and Sterility",
        url: "https://pubmed.ncbi.nlm.nih.gov/10856474/",
      },
    ],

    learningPaths: [
      {
        label: "Explore Blastocyst Anatomy",
        path: "/embryo-explorer",
      },
      {
        label: "Understand HERA's Classification Research",
        path: "/research",
      },
      {
        label: "Study Scientific Grading Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "gardner-grading",
      "embryo-grading",
      "blastocyst-expansion",
      "inner-cell-mass",
      "trophectoderm",
      "blastocyst",
      "hatching",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 40. GRADING AND PREGNANCY OUTCOMES
  // ------------------------------------------------

  {
    id: "can-embryo-grading-predict-pregnancy",

    category: "embryology",

    question:
      "Can embryo grading predict pregnancy success?",

    shortAnswer:
      "Embryo morphology grades may be associated with reproductive outcomes at a population level, but they cannot independently determine whether an individual embryo will implant or result in a live birth.",

    detailedAnswer: [
      "Morphological grading provides information about visible embryo characteristics and developmental progression.",

      "Research has identified associations between certain morphological characteristics and reproductive outcomes. However, these relationships are probabilistic rather than deterministic.",

      "Embryos with favorable morphology may have chromosomal abnormalities or fail to implant. Embryos with less favorable morphology may still result in successful pregnancies.",

      "Implantation and pregnancy outcomes also depend on factors beyond embryo appearance, including endometrial receptivity, reproductive health and other clinical circumstances.",

      "A model that accurately reproduces morphology labels has not necessarily demonstrated the ability to predict implantation, pregnancy or live birth.",

      "HERA evaluates agreement with dataset-provided morphology classes. Its classification performance must not be interpreted as a clinical pregnancy success rate.",
    ],

    keywords: [
      "embryo grading",
      "pregnancy prediction",
      "implantation success",
      "live birth",
      "embryo quality",
      "clinical outcomes",
      "morphology limitations",
      "HERA accuracy",
    ],

    references: [
      {
        organization: "American Society for Reproductive Medicine",
        url: "https://www.asrm.org/",
      },
      {
        organization: "Human Reproduction (2023) — Blastocyst Quality and Outcomes",
        url: "https://pubmed.ncbi.nlm.nih.gov/37877423/",
      },
    ],

    learningPaths: [
      {
        label: "Understand HERA's Research Limitations",
        path: "/research",
      },
      {
        label: "Explore Fertility Science",
        path: "/fertility",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-grading",
      "embryo-morphology",
      "implantation",
      "endometrial-receptivity",
      "euploidy",
      "aneuploidy",
      "accuracy",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 41. GRADING VARIABILITY
  // ------------------------------------------------

  {
    id: "why-embryologists-disagree-on-grades",

    category: "embryology",

    question:
      "Why do embryologists sometimes disagree on embryo grades?",

    shortAnswer:
      "Embryo grading involves interpretation of visual characteristics, and differences in observation, assessment criteria and image conditions can contribute to grading variability.",

    detailedAnswer: [
      "Morphological assessment requires interpretation of structural features that may not always fall clearly into discrete grading categories.",

      "Differences in training, experience, laboratory protocols and grading conventions can influence how embryologists describe the same embryo.",

      "Microscopic image quality, focal plane, illumination and embryo orientation may affect the visibility of relevant morphological structures.",

      "Embryos are dynamic biological systems. Observations made at different times may capture different developmental characteristics.",

      "Computational approaches may offer reproducible methods of analyzing images, but they can also learn inconsistencies or biases present in their reference labels.",

      "HERA investigates computational morphology classification, but the current study does not establish that HERA outperforms embryologists or reduces real-world interobserver variability.",
    ],

    keywords: [
      "grading variability",
      "interobserver variability",
      "subjectivity",
      "embryologist",
      "grading consistency",
      "annotation",
      "reference labels",
      "observer agreement",
    ],

    references: [
      {
        organization: "European Society of Human Reproduction and Embryology",
        url: "https://www.eshre.eu/",
      },
      {
        organization: "Embryologist Interobserver Agreement Study (2018)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29912521/",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's Research Motivation",
        path: "/research",
      },
      {
        label: "Understand Scientific Classification",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-grading",
      "embryo-morphology",
      "gardner-grading",
      "image-classification",
      "accuracy",
      "confusion-matrix",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 42. COMPUTATIONAL EMBRYO ASSESSMENT
  // ------------------------------------------------

  {
    id: "computational-models-for-embryo-assessment",

    category: "embryology",

    question:
      "Can computational models assist with embryo assessment?",

    shortAnswer:
      "Computational models can analyze microscopic embryo images and investigate patterns associated with morphological reference labels, but their clinical usefulness requires appropriate independent validation.",

    detailedAnswer: [
      "Computer vision methods can extract numerical representations from microscopic images and use these representations to investigate classification tasks.",

      "HERA combines global image information with adaptively localized regional information to study embryo morphology classification.",

      "The research evaluates alternative feature representations, fusion strategies and model configurations through controlled computational experiments.",

      "HERA also investigates confidence calibration, selective classification and image-region sensitivity to better characterize model behavior and limitations.",

      "Computational predictions may be affected by image quality, dataset characteristics, annotation variability and differences between training and deployment environments.",

      "The current HERA research has not established clinical effectiveness, improved pregnancy outcomes or superiority over professional embryologists.",

      "HERA is a research and educational platform, not a clinically validated embryo selection or medical decision-making system.",
    ],

    keywords: [
      "computational embryo assessment",
      "artificial intelligence",
      "AI",
      "machine learning",
      "computer vision",
      "HERA",
      "adaptive localization",
      "feature fusion",
      "uncertainty",
      "selective classification",
    ],

    references: [
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
      {
        organization: "Khosravi et al. (2019) — npj Digital Medicine",
        url: "https://www.nature.com/articles/s41746-019-0096-y",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA Scientific Research",
        path: "/research",
      },
      {
        label: "Explore HERA Research Studio",
        path: "/studio",
      },
      {
        label: "Study Computational Research Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "machine-learning",
      "computer-vision",
      "image-classification",
      "feature-extraction",
      "adaptive-localization",
      "feature-fusion",
      "confidence-calibration",
      "selective-classification",
      "occlusion-sensitivity",
    ],

    featured: true,
  },

];

// ==================================================
// CATEGORY 5: IVF COSTS AND ACCESSIBILITY
// ==================================================

export const ivfAccessibilityFAQs: FAQEntry[] = [

  // ------------------------------------------------
  // 43. IVF TREATMENT COSTS
  // ------------------------------------------------

  {
    id: "how-much-does-ivf-cost",

    category: "ivf-accessibility",

    question: "How much does IVF cost?",

    shortAnswer:
      "IVF costs vary considerably depending on geographic location, clinic pricing, medications, laboratory procedures, insurance coverage and individual treatment requirements.",

    detailedAnswer: [
      "In the United States, IVF can involve substantial out-of-pocket expenses, particularly when fertility treatment is not covered by health insurance.",

      "A clinic's advertised base price may include only selected components of treatment. Medications, diagnostic testing, genetic testing, embryo freezing, storage and subsequent embryo transfers may involve additional charges.",

      "Some individuals undergo more than one treatment cycle, which can increase the total financial cost of pursuing pregnancy.",

      "HERA's IVF Costs page provides an interactive educational calculator that illustrates how different treatment components contribute to an estimated total.",

      "The calculator uses illustrative assumptions rather than real-time clinic quotations. Its estimates should not be interpreted as guaranteed treatment prices.",
    ],

    keywords: [
      "IVF cost",
      "IVF price",
      "fertility treatment cost",
      "out-of-pocket expenses",
      "IVF calculator",
      "treatment expenses",
      "affordability",
    ],

    references: [
      {
        organization: "RESOLVE: The National Infertility Association",
        url: "https://resolve.org/",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore the IVF Cost Calculator",
        path: "/ivf-costs",
      },
      {
        label: "Understand IVF Treatment",
        path: "/ivf",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "art",
      "ovarian-stimulation",
      "egg-retrieval",
      "embryo-transfer",
      "cryopreservation",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 44. VARIATION IN IVF COSTS
  // ------------------------------------------------

  {
    id: "why-ivf-costs-vary",

    category: "ivf-accessibility",

    question:
      "Why do IVF costs vary between clinics and patients?",

    shortAnswer:
      "IVF costs differ because treatment protocols, medication requirements, laboratory services, geographic pricing and insurance arrangements are not identical across patients or clinics.",

    detailedAnswer: [
      "Different clinics may use different pricing structures. Some offer bundled treatment packages, while others charge separately for individual procedures and laboratory services.",

      "Medication requirements may vary according to ovarian response, medical history and the clinical treatment protocol.",

      "Additional procedures, including ICSI, embryo biopsy, preimplantation genetic testing and cryopreservation, may contribute to differences in total treatment costs.",

      "Geographic differences in healthcare pricing, staffing, laboratory infrastructure and operating expenses can also influence clinic charges.",

      "When comparing treatment estimates, it is important to distinguish the advertised base price from the estimated total cost of the proposed treatment pathway.",

      "A higher treatment price does not independently establish better laboratory quality or a greater probability of reproductive success.",
    ],

    keywords: [
      "IVF pricing",
      "clinic comparison",
      "cost variation",
      "medication costs",
      "laboratory fees",
      "treatment packages",
      "fertility clinic",
    ],

    references: [
      {
        organization: "RESOLVE: The National Infertility Association",
        url: "https://resolve.org/",
      },
      {
        organization: "Society for Assisted Reproductive Technology",
        url: "https://www.sart.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore IVF Cost Components",
        path: "/ivf-costs",
      },
      {
        label: "Understand IVF Procedures",
        path: "/ivf",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "icsi",
      "pgt",
      "embryo-biopsy",
      "cryopreservation",
      "ovarian-stimulation",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 45. HEALTH INSURANCE COVERAGE
  // ------------------------------------------------

  {
    id: "does-insurance-cover-ivf",

    category: "ivf-accessibility",

    question: "Does health insurance cover IVF?",

    shortAnswer:
      "Health insurance coverage for IVF varies according to the country, jurisdiction, insurance policy, employer benefits and applicable eligibility requirements.",

    detailedAnswer: [
      "In the United States, some insurance plans provide fertility-related benefits, while others cover only selected diagnostic services or exclude IVF treatment.",

      "State fertility insurance requirements differ in scope, eligibility criteria and the types of insurance plans to which they apply.",

      "Certain employer-sponsored self-funded health plans may not be subject to state insurance benefit mandates because of federal regulatory provisions.",

      "Even when fertility treatment is covered, insurance policies may include deductibles, copayments, coinsurance, treatment limits, network restrictions or prior authorization requirements.",

      "Coverage for medications, genetic testing, embryo storage and fertility preservation may differ from coverage for the IVF procedure itself.",

      "Insurance benefits and legal requirements can change. Individuals should verify current coverage directly with their insurer, employer benefits administrator and healthcare provider.",
    ],

    keywords: [
      "IVF insurance",
      "health insurance",
      "fertility coverage",
      "insurance mandate",
      "employer benefits",
      "deductible",
      "copayment",
      "coinsurance",
      "ERISA",
    ],

    references: [
      {
        organization: "RESOLVE: The National Infertility Association",
        url: "https://resolve.org/",
      },
      {
        organization: "HealthCare.gov",
        url: "https://www.healthcare.gov/",
      },
      {
        organization: "U.S. Department of Labor",
        url: "https://www.dol.gov/agencies/ebsa",
      },
    ],

    learningPaths: [
      {
        label: "Explore IVF Insurance and Financial Considerations",
        path: "/ivf-costs",
      },
      {
        label: "Find Financial Education Resources",
        path: "/resources",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "art",
      "infertility",
      "fertility-preservation",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 46. ADDITIONAL TREATMENT EXPENSES
  // ------------------------------------------------

  {
    id: "additional-ivf-treatment-expenses",

    category: "ivf-accessibility",

    question:
      "What additional expenses can occur during IVF treatment?",

    shortAnswer:
      "Additional IVF expenses may include diagnostic testing, medications, specialized laboratory procedures, embryo freezing, storage, subsequent transfers and indirect treatment-related costs.",

    detailedAnswer: [
      "Before treatment begins, individuals may encounter expenses associated with consultations, hormone testing, ultrasound examinations, semen analysis and other diagnostic evaluations.",

      "During ovarian stimulation, medication costs and monitoring appointments may contribute substantially to overall treatment expenses.",

      "Specialized laboratory procedures, such as ICSI, embryo biopsy and preimplantation genetic testing, may be billed separately from standard IVF services.",

      "Cryopreservation may involve initial freezing charges and recurring storage fees. Frozen embryo transfer may also require additional clinical services and medications.",

      "Indirect expenses may include transportation, accommodation, childcare, time away from work and other logistical requirements.",

      "Not every individual requires every procedure. HERA's cost calculator allows visitors to explore illustrative combinations without recommending particular treatments.",
    ],

    keywords: [
      "additional IVF costs",
      "hidden costs",
      "fertility medications",
      "embryo storage",
      "genetic testing cost",
      "frozen embryo transfer",
      "travel expenses",
      "laboratory charges",
    ],

    references: [
      {
        organization: "RESOLVE: The National Infertility Association",
        url: "https://resolve.org/",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore the Interactive IVF Cost Calculator",
        path: "/ivf-costs",
      },
      {
        label: "Understand IVF Treatment Stages",
        path: "/ivf",
      },
    ],

    relatedGlossaryTerms: [
      "ovarian-stimulation",
      "egg-retrieval",
      "icsi",
      "pgt-a",
      "cryopreservation",
      "frozen-embryo-transfer",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 47. FINANCIAL ASSISTANCE
  // ------------------------------------------------

  {
    id: "fertility-financial-assistance",

    category: "ivf-accessibility",

    question:
      "Are financial assistance programs available for fertility treatment?",

    shortAnswer:
      "Some organizations, employers, clinics and medication manufacturers offer financial assistance or other affordability programs for eligible individuals pursuing fertility treatment.",

    detailedAnswer: [
      "Financial assistance opportunities may include nonprofit grants, employer-sponsored fertility benefits, clinic discount programs and medication assistance programs.",

      "Eligibility requirements vary and may depend on geographic location, household income, medical circumstances, insurance coverage or other program-specific criteria.",

      "Some programs provide assistance for selected treatment components rather than covering the complete cost of IVF.",

      "Financing arrangements and payment plans may spread expenses over time, but they can also involve interest charges, fees and repayment obligations.",

      "Individuals should review program terms, eligibility requirements, application deadlines and potential financial obligations directly with the relevant organization.",

      "HERA provides educational links to financial resources but does not administer grants, determine eligibility or endorse particular financing products.",
    ],

    keywords: [
      "IVF grants",
      "financial assistance",
      "fertility grants",
      "IVF discounts",
      "medication assistance",
      "employer benefits",
      "payment plans",
      "fertility affordability",
    ],

    references: [
      {
        organization: "RESOLVE: The National Infertility Association",
        url: "https://resolve.org/",
      },
      {
        organization: "ASRM Reproductive Facts",
        url: "https://www.reproductivefacts.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore IVF Financial Resources",
        path: "/ivf-costs",
      },
      {
        label: "Browse Educational Resources",
        path: "/resources",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "infertility",
      "art",
      "fertility-preservation",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 48. FERTILITY HEALTHCARE ACCESSIBILITY
  // ------------------------------------------------

  {
    id: "barriers-to-fertility-healthcare",

    category: "ivf-accessibility",

    question:
      "What barriers affect access to fertility healthcare?",

    shortAnswer:
      "Access to fertility healthcare can be limited by financial costs, geographic availability, insurance restrictions, social stigma, information barriers and unequal access to specialized medical services.",

    detailedAnswer: [
      "High treatment expenses and limited insurance coverage may prevent individuals from obtaining diagnostic evaluation or pursuing assisted reproductive treatment.",

      "Specialized fertility clinics may be concentrated in urban areas, creating transportation and scheduling challenges for individuals living in underserved regions.",

      "Language barriers, limited access to understandable scientific information and differences in health literacy can affect participation in informed healthcare discussions.",

      "Social stigma, cultural expectations, discriminatory practices and restrictive eligibility requirements may create additional barriers for some individuals and communities.",

      "Improving accessibility requires attention to healthcare affordability, geographic availability, inclusive policies, patient support and reliable educational information.",

      "HERA contributes to the educational dimension of accessibility by providing scientific explanations and interactive learning resources. It does not directly provide medical treatment or eliminate financial barriers.",
    ],

    keywords: [
      "healthcare accessibility",
      "fertility equity",
      "health disparities",
      "affordability",
      "underserved communities",
      "geographic barriers",
      "health literacy",
      "reproductive justice",
      "inclusive healthcare",
    ],

    references: [
      {
        organization: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/infertility",
      },
      {
        organization: "RESOLVE: The National Infertility Association",
        url: "https://resolve.org/",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's Mission",
        path: "/about",
      },
      {
        label: "Understand IVF Accessibility",
        path: "/ivf-costs",
      },
      {
        label: "Browse Educational Resources",
        path: "/resources",
      },
    ],

    relatedGlossaryTerms: [
      "infertility",
      "ivf",
      "art",
      "fertility-preservation",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 49. INTERPRETING IVF SUCCESS RATES
  // ------------------------------------------------

  {
    id: "how-to-interpret-ivf-success-rates",

    category: "ivf-accessibility",

    question:
      "How should IVF success rates be interpreted?",

    shortAnswer:
      "IVF success rates should be interpreted according to the outcome being measured, the population studied, the treatment characteristics and the denominator used to calculate the reported rate.",

    detailedAnswer: [
      "Fertility treatment statistics may report different outcomes, including fertilization, blastocyst development, implantation, clinical pregnancy and live birth.",

      "A live birth rate per embryo transfer is not directly equivalent to a live birth rate per initiated treatment cycle or intended egg retrieval.",

      "Cumulative live birth rates may include outcomes from multiple embryo transfers associated with a retrieval or treatment period. Definitions and follow-up periods should be examined carefully.",

      "Age, reproductive history, treatment type, use of donor oocytes and other population characteristics can influence reported outcomes.",

      "Differences in patient populations and reporting methods can make direct comparisons between clinics misleading without appropriate context.",

      "Published success rates describe outcomes observed in defined populations and cannot guarantee an individual patient's reproductive outcome.",

      "HERA's embryo morphology classification accuracy is a computational research metric, not an IVF success rate or clinical pregnancy probability.",
    ],

    keywords: [
      "IVF success rate",
      "live birth rate",
      "pregnancy rate",
      "implantation rate",
      "cumulative live birth",
      "clinic statistics",
      "denominator",
      "clinical outcomes",
      "classification accuracy",
    ],

    references: [
      {
        organization: "Centers for Disease Control and Prevention",
        url: "https://www.cdc.gov/art/",
      },
      {
        organization: "Society for Assisted Reproductive Technology",
        url: "https://www.sart.org/",
      },
    ],

    learningPaths: [
      {
        label: "Understand IVF Treatment",
        path: "/ivf",
      },
      {
        label: "Explore IVF Costs and Considerations",
        path: "/ivf-costs",
      },
      {
        label: "Understand HERA's Research Metrics",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "implantation",
      "fertilization",
      "blastocyst",
      "embryo-transfer",
      "accuracy",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 50. HERA IVF COST CALCULATOR
  // ------------------------------------------------

  {
    id: "how-hera-ivf-cost-calculator-works",

    category: "ivf-accessibility",

    question:
      "How does HERA's IVF cost calculator work?",

    shortAnswer:
      "HERA's IVF cost calculator is an interactive educational tool that combines illustrative treatment expenses to demonstrate how different IVF cost components contribute to an estimated total.",

    detailedAnswer: [
      "The calculator presents estimated expenses associated with selected components of an IVF treatment pathway.",

      "Visitors can interact with available calculator controls to explore how changes in selected cost assumptions affect the estimated total.",

      "The tool is intended to improve financial understanding and help visitors recognize that the overall cost of fertility treatment may extend beyond an advertised base procedure price.",

      "Its calculations use illustrative values rather than real-time clinic prices, individualized treatment plans or verified insurance benefit determinations.",

      "The calculator does not determine which medical procedures an individual needs, recommend treatment options or predict reproductive outcomes.",

      "Visitors should obtain individualized cost estimates and insurance information directly from their healthcare providers and insurance administrators.",
    ],

    keywords: [
      "HERA calculator",
      "IVF cost calculator",
      "cost estimator",
      "interactive calculator",
      "financial education",
      "treatment estimate",
      "illustrative costs",
      "HERA platform",
    ],

    references: [
      {
        organization: "HERA IVF Costs and Accessibility",
        url: "/ivf-costs",
      },
    ],

    learningPaths: [
      {
        label: "Open the IVF Cost Calculator",
        path: "/ivf-costs",
      },
      {
        label: "Understand IVF Treatment",
        path: "/ivf",
      },
      {
        label: "Explore HERA's Educational Mission",
        path: "/about",
      },
    ],

    relatedGlossaryTerms: [
      "ivf",
      "art",
      "icsi",
      "cryopreservation",
      "embryo-transfer",
    ],

    featured: true,
  },

];

// ==================================================
// CATEGORY 6: HERA SCIENTIFIC RESEARCH
// ==================================================

export const heraResearchFAQs: FAQEntry[] = [

  // ------------------------------------------------
  // 51. INTRODUCTION TO HERA
  // ------------------------------------------------

  {
    id: "what-is-hera",

    category: "hera-research",

    question: "What is HERA?",

    shortAnswer:
      "HERA, the Human Embryo Recognition Assistant, is a computational research and educational initiative investigating uncertainty-aware classification of human embryo morphology from microscopic images.",

    detailedAnswer: [
      "HERA investigates how computational image analysis can characterize morphological differences among human blastocyst images using dataset-provided reference labels.",

      "Its research architecture combines global image representations with adaptively localized regional representations to investigate complementary visual information.",

      "The project extends beyond conventional classification by examining confidence calibration, selective classification, experimental reproducibility and image-region sensitivity.",

      "HERA also provides an educational platform covering reproductive health, fertility science, IVF, embryo development and computational research.",

      "HERA is an experimental research initiative. It is not a clinically validated diagnostic system, embryo selection system or pregnancy prediction tool.",
    ],

    keywords: [
      "HERA",
      "Human Embryo Recognition Assistant",
      "embryo classification",
      "computational research",
      "computer vision",
      "blastocyst",
      "uncertainty",
      "reproductive health",
    ],

    references: [
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA Scientific Research",
        path: "/research",
      },
      {
        label: "Discover HERA's Mission",
        path: "/about",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-morphology",
      "embryo-grading",
      "image-classification",
      "computer-vision",
      "adaptive-localization",
      "selective-classification",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 52. RESEARCH PROBLEM
  // ------------------------------------------------

  {
    id: "hera-scientific-research-problem",

    category: "hera-research",

    question:
      "What scientific problem does HERA investigate?",

    shortAnswer:
      "HERA investigates how computational models can classify embryo morphology while identifying uncertain predictions and characterizing the limitations of image-based assessment.",

    detailedAnswer: [
      "Embryo morphology assessment involves interpreting visual characteristics that may vary continuously rather than falling naturally into discrete categories.",

      "Microscopic image conditions, embryo orientation, developmental timing and annotation variability can complicate computational classification.",

      "Conventional classifiers generally produce a prediction for every input, even when the available visual information is ambiguous.",

      "HERA investigates whether combining complementary image representations and selectively deferring uncertain predictions can improve classification reliability among retained predictions.",

      "The research also examines which image regions influence model outputs through controlled computational perturbations.",

      "The scientific objective is improved understanding of morphology classification and model uncertainty, rather than prediction of individual clinical reproductive outcomes.",
    ],

    keywords: [
      "research problem",
      "research motivation",
      "embryo grading",
      "classification uncertainty",
      "grading variability",
      "reliability",
      "selective prediction",
      "computer vision",
    ],

    references: [
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
      {
        organization: "Selective Classification for Deep Neural Networks",
        url: "https://arxiv.org/abs/1705.08500",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's Research Motivation",
        path: "/research",
      },
      {
        label: "Understand Embryo Development",
        path: "/embryo-explorer",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-morphology",
      "embryo-grading",
      "image-classification",
      "selective-classification",
      "coverage",
      "selective-risk",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 53. RESEARCH DATASET
  // ------------------------------------------------

  {
    id: "hera-research-dataset",

    category: "hera-research",

    question:
      "What dataset was used to develop HERA?",

    shortAnswer:
      "HERA was developed using a research dataset containing 2,440 microscopic human embryo images organized into five dataset-provided morphology classes.",

    detailedAnswer: [
      "The research dataset contains 2,440 images distributed across five morphology classes.",

      "The images were divided into stratified training, validation and held-out test partitions using a reproducible splitting procedure.",

      "The training partition contains 1,708 images, while the validation and test partitions each contain 366 images, corresponding to a 70%, 15% and 15% division.",

      "The training partition supports model development. The validation partition supports experimental configuration selection, confidence calibration and selective classification development.",

      "The held-out test partition supports final evaluation of the selected research configuration.",

      "The five reference classes are dataset-specific labels and must not be interpreted as direct equivalents of complete Gardner blastocyst grades.",

      "Patient-level independence between partitions has not been established. Consequently, the held-out evaluation should not be interpreted as independent patient-level or external clinical validation.",

      "The public HERA website does not redistribute the original research image dataset.",
    ],

    keywords: [
      "dataset",
      "2440 images",
      "2,440 images",
      "training data",
      "validation data",
      "test data",
      "70 15 15",
      "stratified split",
      "five classes",
      "reference labels",
    ],

    references: [
      {
        organization: "HERA Research Documentation",
        url: "/research",
      },
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
    ],

    learningPaths: [
      {
        label: "Explore Dataset and Experimental Methodology",
        path: "/research",
      },
      {
        label: "Study Research Statistics",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "training-set",
      "validation-set",
      "test-set",
      "image-classification",
      "embryo-morphology",
      "overfitting",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 54. COMPUTATIONAL ARCHITECTURE
  // ------------------------------------------------

  {
    id: "how-hera-architecture-works",

    category: "hera-research",

    question:
      "How does HERA's computational architecture work?",

    shortAnswer:
      "HERA uses a dual-view computational architecture that combines global and regional image representations to classify embryo morphology.",

    detailedAnswer: [
      "The global branch processes the complete microscopic embryo image, preserving broader structural and contextual information.",

      "The regional branch processes an adaptively localized image region intended to retain relevant embryo structures while reducing surrounding background.",

      "The selected architecture uses pretrained DINOv3 representations for the global branch and DINOv2 representations for the regional branch.",

      "Feature preprocessing and dimensionality reduction support the construction of complementary numerical image representations.",

      "The branch representations are combined through feature concatenation and processed by a classification head that produces outputs for five morphology classes.",

      "Additional research components examine confidence calibration, selective classification and image-region sensitivity.",

      "The architecture was selected through comparative experiments rather than assuming that greater architectural complexity would necessarily improve performance.",
    ],

    keywords: [
      "architecture",
      "dual view",
      "dual branch",
      "DINOv2",
      "DINOv3",
      "vision transformer",
      "feature extraction",
      "feature fusion",
      "concatenation",
      "classification head",
    ],

    references: [
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
      {
        organization: "DINOv2 Research Publication",
        url: "https://arxiv.org/abs/2304.07193",
      },
      {
        organization: "DINOv3 Research Publication",
        url: "https://arxiv.org/abs/2508.10104",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's System Architecture",
        path: "/research",
      },
      {
        label: "Study Computational Research Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "vision-transformer",
      "feature-extraction",
      "feature-fusion",
      "adaptive-localization",
      "image-classification",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 55. ADAPTIVE LOCALIZATION
  // ------------------------------------------------

  {
    id: "what-is-hera-adaptive-localization",

    category: "hera-research",

    question:
      "What is adaptive embryo localization?",

    shortAnswer:
      "Adaptive embryo localization is a computational image-processing approach that identifies a candidate embryo-containing region using image-dependent structural information.",

    detailedAnswer: [
      "Microscopic embryo images may contain surrounding background, illumination differences and other visual information that is not directly associated with embryo morphology.",

      "HERA's adaptive localization method examines spatial image structure to identify a candidate region containing relevant embryo information.",

      "Unlike a fixed central crop, the selected region can vary according to the structural characteristics of each image.",

      "The localization procedure includes region selection, contextual padding and fallback behavior when a suitable candidate region cannot be identified.",

      "A preliminary assessment involving 100 images found that the localization procedure retained approximately 72.62% of the original image area on average.",

      "This corresponds to approximately 27.38% average image-area removal. Removed area should not automatically be interpreted as exclusively irrelevant background.",

      "Adaptive localization is not equivalent to pixel-level embryo segmentation or validated identification of individual anatomical structures.",

      "Comparative experiments evaluate whether adaptive localization provides useful information for morphology classification.",
    ],

    keywords: [
      "adaptive localization",
      "embryo localization",
      "regional image",
      "image crop",
      "structure tensor",
      "background reduction",
      "region of interest",
      "ROI",
      "image preprocessing",
    ],

    references: [
      {
        organization: "HERA Research Methodology",
        url: "/research",
      },
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
    ],

    learningPaths: [
      {
        label: "Explore Adaptive Localization Experiments",
        path: "/research",
      },
      {
        label: "Understand Computational Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "adaptive-localization",
      "computer-vision",
      "feature-extraction",
      "image-classification",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 56. GLOBAL AND REGIONAL INFORMATION
  // ------------------------------------------------

  {
    id: "why-hera-combines-global-regional-information",

    category: "hera-research",

    question:
      "Why does HERA combine global and regional image information?",

    shortAnswer:
      "Global and regional image representations may capture complementary morphological information, allowing the classifier to examine both overall embryo context and localized visual structure.",

    detailedAnswer: [
      "The complete image may preserve information about overall embryo shape, expansion, spatial organization and surrounding context.",

      "An adaptively localized region may emphasize embryo-containing structures and reduce the influence of surrounding image areas.",

      "The two representations are not assumed to correspond exclusively to particular anatomical structures. Both branches may encode overlapping or different visual characteristics.",

      "HERA compares global-only, regional-only and combined feature configurations to investigate whether combining representations provides measurable classification benefits.",

      "The research also compares alternative fusion strategies, including fixed fusion, gated fusion, residual gated fusion and feature concatenation.",

      "Experimental findings supported the selection of feature concatenation for the final research architecture.",

      "This result illustrates why architectural decisions should be supported by controlled experiments rather than by assumptions that more complex fusion mechanisms are inherently superior.",
    ],

    keywords: [
      "global branch",
      "regional branch",
      "dual view",
      "feature fusion",
      "feature concatenation",
      "gated fusion",
      "global information",
      "regional information",
      "complementary features",
    ],

    references: [
      {
        organization: "HERA Experimental Results",
        url: "/research",
      },
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
    ],

    learningPaths: [
      {
        label: "Explore Feature Fusion Experiments",
        path: "/research",
      },
      {
        label: "Understand HERA's Architecture",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "feature-fusion",
      "feature-extraction",
      "adaptive-localization",
      "ablation-study",
      "image-classification",
    ],

    featured: false,
  },


  // ------------------------------------------------
  // 57. EXPERIMENTAL RESULTS
  // ------------------------------------------------

  {
    id: "hera-experimental-results",

    category: "hera-research",

    question: "What are HERA's experimental results?",

    shortAnswer:
      "On a held-out test partition of 366 images, HERA achieved 62.30% exact classification accuracy, 94.26% within-one-class accuracy and a quadratic weighted kappa of approximately 0.858.",

    detailedAnswer: [
      "The selected research model correctly classified 228 of the 366 held-out test images according to their dataset-provided reference labels.",

      "Overall exact classification accuracy was 62.30%, balanced accuracy was 60.18% and macro F1 was approximately 0.6022.",

      "Within-one-class accuracy was 94.26%, indicating that most predictions were either exactly correct or differed from the reference label by one class under the dataset's numerical ordering.",

      "Quadratic weighted kappa was approximately 0.8579, while mean absolute class error was approximately 0.4481.",

      "Under the selected uncertainty-aware classification policy, 167 test predictions were retained and 199 were deferred, corresponding to 45.63% coverage.",

      "Among retained predictions, 135 were correct, producing 80.84% retained-prediction accuracy.",

      "The difference between overall accuracy and retained-prediction accuracy was approximately 18.54 percentage points. This improvement applies to the selected subset and does not represent improved accuracy across all 366 images.",

      "Bootstrap analysis was used to characterize image-level statistical uncertainty. Patient-level independence and external clinical generalization have not been established.",

      "These results measure computational agreement with morphology reference labels. They are not pregnancy success rates, clinical diagnostic accuracy or evidence of improved live birth outcomes.",
    ],

    keywords: [
      "results",
      "performance",
      "62.30%",
      "80.84%",
      "94.26%",
      "45.63%",
      "accuracy",
      "balanced accuracy",
      "macro F1",
      "quadratic weighted kappa",
      "QWK",
      "test results",
      "bootstrap",
    ],

    references: [
      {
        organization: "HERA Scientific Results",
        url: "/research",
      },
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
    ],

    learningPaths: [
      {
        label: "Explore Complete Experimental Results",
        path: "/research",
      },
      {
        label: "Understand Statistical Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "accuracy",
      "confusion-matrix",
      "coverage",
      "confidence-interval",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 58. ABLATION STUDIES
  // ------------------------------------------------

  {
    id: "what-are-hera-ablation-studies",

    category: "hera-research",

    question:
      "What are ablation studies, and why are they important?",

    shortAnswer:
      "Ablation studies systematically modify or remove model components to investigate how individual design choices contribute to experimental performance.",

    detailedAnswer: [
      "A model's overall performance does not independently reveal which architectural components or training choices contribute to its behavior.",

      "Ablation experiments compare configurations under controlled experimental conditions, allowing researchers to investigate the effects of selected design changes.",

      "HERA's experimental program includes nine comparative study groups covering feature fusion, residual fusion, localization, hierarchical objectives, regularization, encoder selection, multiscale representations, model capacity and final encoder configurations.",

      "The research dashboard documents 220 experimental run records and 44 configuration summaries across these study groups.",

      "Repeated random-seed experiments help characterize variability associated with model training and experimental configurations.",

      "Some experimental records represent repeated baseline configurations used for comparisons. The number of run records should not be interpreted as the number of entirely distinct model architectures.",

      "Ablation studies supported evidence-based architecture selection, including decisions not to retain certain more complex configurations.",

      "These experiments characterize performance within the investigated dataset and experimental framework rather than establishing universal superiority across clinical environments.",
    ],

    keywords: [
      "ablation study",
      "ablation",
      "220 runs",
      "44 configurations",
      "nine studies",
      "random seeds",
      "experimental design",
      "model comparison",
      "reproducibility",
      "baseline",
    ],

    references: [
      {
        organization: "HERA Ablation Studies",
        url: "/research",
      },
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's Ablation Experiments",
        path: "/research",
      },
      {
        label: "Study Research Methodology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "ablation-study",
      "feature-fusion",
      "adaptive-localization",
      "confusion-matrix",
      "overfitting",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 59. CONFIDENCE CALIBRATION
  // ------------------------------------------------

  {
    id: "what-is-hera-confidence-calibration",

    category: "hera-research",

    question:
      "What is confidence calibration in HERA?",

    shortAnswer:
      "Confidence calibration investigates how closely a model's reported confidence corresponds to its observed classification correctness.",

    detailedAnswer: [
      "A classification model may produce high confidence values even when some of its predictions are incorrect.",

      "Calibration evaluates the relationship between predicted confidence and observed correctness across groups of predictions.",

      "HERA investigates temperature scaling, a post-training calibration technique that adjusts the distribution of model output probabilities without changing the predicted class.",

      "The calibration parameter was fitted using the validation partition and evaluated on the held-out test partition.",

      "On the held-out test partition, expected calibration error decreased from approximately 0.06091 to 0.05562 following temperature scaling.",

      "Negative log-likelihood and Brier score also showed small numerical reductions.",

      "Bootstrap confidence intervals for these calibration metric reductions included zero. Therefore, the results do not establish a statistically conclusive improvement in calibration.",

      "Calibration does not make every prediction correct and does not convert model confidence into a probability of implantation, pregnancy or live birth.",
    ],

    keywords: [
      "confidence calibration",
      "temperature scaling",
      "confidence",
      "probability",
      "ECE",
      "expected calibration error",
      "negative log likelihood",
      "Brier score",
      "reliability diagram",
      "calibration uncertainty",
    ],

    references: [
      {
        organization: "HERA Calibration Experiments",
        url: "/research",
      },
      {
        organization: "On Calibration of Modern Neural Networks",
        url: "https://arxiv.org/abs/1706.04599",
      },
    ],

    learningPaths: [
      {
        label: "Explore Confidence Calibration Results",
        path: "/research",
      },
      {
        label: "Study Calibration Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "confidence-calibration",
      "confidence-interval",
      "accuracy",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 60. UNCERTAINTY-AWARE CLASSIFICATION
  // ------------------------------------------------

  {
    id: "how-hera-handles-uncertain-predictions",

    category: "hera-research",

    question:
      "How does HERA handle uncertain predictions?",

    shortAnswer:
      "HERA investigates selective classification, in which predictions meeting a predefined confidence-based criterion are retained while other predictions are deferred.",

    detailedAnswer: [
      "Conventional classification systems generally produce a class prediction for every input, regardless of the uncertainty associated with that prediction.",

      "Selective classification introduces the possibility of deferring predictions that do not satisfy a predefined acceptance criterion.",

      "HERA compared multiple uncertainty-ranking approaches, including original model confidence, calibrated confidence, predictive entropy, confidence margin and ensemble-based uncertainty.",

      "The selected research policy was developed using validation data and evaluated on the held-out test partition.",

      "Of 366 test predictions, 167 were retained and 199 were deferred. Retained predictions achieved 80.84% accuracy at 45.63% coverage.",

      "The full test partition contained 21 severe classification errors, defined as predictions differing from their reference labels by at least two numerical classes.",

      "Sixteen of these 21 severe errors occurred among deferred predictions. Five severe errors remained among retained predictions.",

      "Selective classification therefore demonstrates a trade-off between retained-prediction accuracy and the proportion of predictions retained.",

      "Deferral is a computational research outcome, not an actual referral to an embryologist or evidence that a clinical review workflow has been implemented.",

      "Neither retained nor deferred predictions should be interpreted as clinical judgments about embryo suitability.",
    ],

    keywords: [
      "uncertainty",
      "selective classification",
      "abstention",
      "deferral",
      "retained predictions",
      "coverage",
      "risk coverage",
      "predictive entropy",
      "confidence margin",
      "severe errors",
    ],

    references: [
      {
        organization: "HERA Uncertainty Experiments",
        url: "/research",
      },
      {
        organization: "Selective Classification for Deep Neural Networks",
        url: "https://arxiv.org/abs/1705.08500",
      },
    ],

    learningPaths: [
      {
        label: "Explore Uncertainty and Selective Classification",
        path: "/research",
      },
      {
        label: "Study Uncertainty Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "selective-classification",
      "coverage",
      "selective-risk",
      "confidence-calibration",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 61. MODEL EXPLAINABILITY
  // ------------------------------------------------

  {
    id: "how-hera-investigates-explainability",

    category: "hera-research",

    question:
      "How does HERA investigate model explainability?",

    shortAnswer:
      "HERA investigates model explainability through occlusion sensitivity and controlled deletion experiments that examine how image-region perturbations influence model outputs.",

    detailedAnswer: [
      "Occlusion sensitivity involves systematically modifying selected image regions and measuring changes in a model's output for a specified class.",

      "HERA examines global and regional branches separately while keeping the other branch's input representation fixed during the corresponding perturbation analysis.",

      "Signed sensitivity visualizations illustrate whether perturbing particular image regions increases or decreases the selected model output.",

      "The explainability study uses 25 selected validation images, with five images from each morphology class.",

      "Controlled deletion experiments compare the effects of removing regions according to their measured importance with alternative deletion orders, including randomized controls.",

      "Across the selected examples, regional branch sensitivity was approximately 31.7% higher on average than global branch sensitivity under the study's mean absolute sensitivity measurement.",

      "These findings characterize model sensitivity under the specified perturbation procedure. They do not establish that the highlighted regions correspond to biologically causal structures.",

      "The selected examples are not a representative clinical validation cohort, and their visualizations should not be used for individual embryo assessment.",
    ],

    keywords: [
      "explainability",
      "interpretability",
      "occlusion sensitivity",
      "heatmap",
      "saliency",
      "deletion experiment",
      "image perturbation",
      "global sensitivity",
      "regional sensitivity",
      "model behavior",
    ],

    references: [
      {
        organization: "HERA Explainability Experiments",
        url: "/research",
      },
      {
        organization: "Visualizing and Understanding Convolutional Networks",
        url: "https://arxiv.org/abs/1311.2901",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's Explainability Results",
        path: "/research",
      },
      {
        label: "Study Explainability Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "occlusion-sensitivity",
      "explainability",
      "feature-extraction",
      "computer-vision",
      "image-classification",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 62. SCIENTIFIC CONTRIBUTIONS AND LIMITATIONS
  // ------------------------------------------------

  {
    id: "hera-scientific-contributions-and-limitations",

    category: "hera-research",

    question:
      "What are HERA's scientific contributions and limitations?",

    shortAnswer:
      "HERA integrates adaptive image localization, dual-view morphology classification, systematic comparative experiments, uncertainty-aware prediction and computational explainability within a unified research framework.",

    detailedAnswer: [
      "The research investigates whether global and adaptively localized regional representations provide complementary information for embryo morphology classification.",

      "Its comparative experimental program evaluates architectural and methodological choices rather than presenting a single model configuration without supporting comparisons.",

      "Selective classification experiments quantify the relationship between retained-prediction accuracy, coverage and classification errors.",

      "Calibration experiments and bootstrap analyses characterize aspects of confidence reliability and statistical uncertainty.",

      "Occlusion sensitivity and controlled deletion experiments investigate how model outputs respond to changes in selected image regions.",

      "The study is limited by its dataset size, dataset-specific reference labels, potential annotation variability and the absence of established patient-level independence between partitions.",

      "The validation partition was used for multiple model-development decisions, which should be considered when interpreting validation results.",

      "External dataset validation, prospective clinical evaluation and direct comparisons with professional embryologists have not been established.",

      "The research does not demonstrate prediction of implantation, pregnancy or live birth, nor does it establish clinical effectiveness or improved patient outcomes.",

      "HERA's public educational platform communicates the research methodology, findings and limitations while keeping private research materials separate from publicly accessible educational content.",
    ],

    keywords: [
      "scientific contribution",
      "research novelty",
      "limitations",
      "external validation",
      "clinical validation",
      "patient independence",
      "research transparency",
      "reproducibility",
      "future research",
      "generalization",
    ],

    references: [
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
    ],

    learningPaths: [
      {
        label: "Explore Complete Scientific Documentation",
        path: "/research",
      },
      {
        label: "Discover HERA's Research Vision",
        path: "/about",
      },
    ],

    relatedGlossaryTerms: [
      "adaptive-localization",
      "feature-fusion",
      "ablation-study",
      "selective-classification",
      "confidence-calibration",
      "occlusion-sensitivity",
      "overfitting",
      "confidence-interval",
    ],

    featured: true,
  },

];

// ==================================================
// CATEGORY 7: RESEARCH ETHICS AND SAFETY
// ==================================================

export const researchEthicsFAQs: FAQEntry[] = [

  // ------------------------------------------------
  // 63. CLINICAL VALIDATION
  // ------------------------------------------------

  {
    id: "is-hera-clinically-validated",

    category: "research-ethics",

    question:
      "Is HERA a clinically validated medical tool?",

    shortAnswer:
      "No. HERA is an experimental computational research and educational platform. It has not been clinically validated for medical diagnosis, embryo selection or reproductive treatment decisions.",

    detailedAnswer: [
      "HERA investigates computational classification of microscopic embryo images using dataset-provided morphology reference labels.",

      "The reported experimental metrics describe classification performance within the investigated research dataset.",

      "Although the research includes held-out test evaluation, comparative experiments and statistical uncertainty analysis, these procedures do not independently establish clinical effectiveness.",

      "Patient-level independence between dataset partitions has not been established, and external clinical validation has not been completed.",

      "HERA does not predict individual implantation probabilities, pregnancy outcomes, genetic status or live birth outcomes.",

      "The platform is not intended to replace professional embryologists, reproductive endocrinologists or other qualified healthcare professionals.",

      "Medical and reproductive treatment decisions should be made with appropriately qualified healthcare professionals.",
    ],

    keywords: [
      "clinical validation",
      "medical device",
      "clinical tool",
      "medical diagnosis",
      "embryo selection",
      "medical advice",
      "research only",
      "clinical limitations",
      "patient safety",
    ],

    references: [
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
      {
        organization: "World Health Organization",
        url: "https://www.who.int/",
      },
    ],

    learningPaths: [
      {
        label: "Understand HERA's Research Limitations",
        path: "/research",
      },
      {
        label: "Explore HERA's Mission and Ethics",
        path: "/about",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-morphology",
      "embryo-grading",
      "image-classification",
      "overfitting",
      "accuracy",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 64. RESEARCH DATA AND PRIVACY
  // ------------------------------------------------

  {
    id: "how-hera-protects-research-data",

    category: "research-ethics",

    question:
      "How does HERA protect research data and privacy?",

    shortAnswer:
      "HERA separates public educational content and aggregate scientific findings from restricted research materials, including original embryo images and trained model files.",

    detailedAnswer: [
      "Human reproductive research involves sensitive biological information that requires careful consideration of privacy, consent and appropriate data governance.",

      "HERA's public-facing educational content is designed to communicate scientific concepts, research methodology and aggregate experimental findings without distributing the original embryo image dataset.",

      "Original research images, trained model weights and confidential implementation parameters are maintained separately from the intended public website deployment.",

      "The research demonstration uses a restricted collection of previously prepared examples in a local research environment.",

      "The public platform does not provide access to the private research backend or unrestricted patient-image processing.",

      "Removing direct personal identifiers does not automatically eliminate every possible privacy or reidentification risk.",

      "Research data use and redistribution must remain consistent with applicable permissions, ethical requirements and institutional policies.",

      "The platform's privacy safeguards do not constitute a formal certification of compliance with healthcare privacy regulations.",
    ],

    keywords: [
      "privacy",
      "research data",
      "data protection",
      "patient privacy",
      "de-identification",
      "data security",
      "private dataset",
      "model weights",
      "confidentiality",
      "data governance",
    ],

    references: [
      {
        organization: "HERA Research Ethics",
        url: "/about",
      },
      {
        organization: "U.S. Department of Health and Human Services",
        url: "https://www.hhs.gov/hipaa/",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's Ethical Principles",
        path: "/about",
      },
      {
        label: "Understand Research Methodology",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "training-set",
      "validation-set",
      "test-set",
      "image-classification",
      "embryo-morphology",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 65. PATIENT IMAGE UPLOADS
  // ------------------------------------------------

  {
    id: "can-users-upload-embryo-images",

    category: "research-ethics",

    question:
      "Can users upload their own embryo images to HERA?",

    shortAnswer:
      "No. HERA does not provide a public patient-image upload feature or live clinical embryo classification service.",

    detailedAnswer: [
      "The public HERA platform is designed for scientific education and communication of experimental research findings.",

      "Visitors can explore reproductive health information, interactive educational models, scientific terminology and aggregate research results.",

      "The platform does not request personal embryo images, medical records, genetic test results or individualized fertility treatment information.",

      "The local Research Studio demonstration uses previously prepared research examples rather than newly submitted patient images.",

      "Restricting image uploads helps maintain a clear separation between experimental research demonstrations and individualized medical assessment.",

      "Visitors should not submit sensitive medical information through public research repositories or other publicly accessible communication channels.",

      "Individuals seeking interpretation of their own embryo images or fertility treatment results should consult their qualified healthcare professionals.",
    ],

    keywords: [
      "upload embryo image",
      "patient upload",
      "image upload",
      "personal embryo",
      "live inference",
      "patient data",
      "medical records",
      "research studio",
      "privacy",
    ],

    references: [
      {
        organization: "HERA Research Ethics",
        url: "/about",
      },
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's Educational Mission",
        path: "/about",
      },
      {
        label: "Explore Public Research Results",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-morphology",
      "embryo-grading",
      "image-classification",
      "computer-vision",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 66. COMPUTATIONAL BIAS
  // ------------------------------------------------

  {
    id: "sources-of-bias-in-embryo-assessment",

    category: "research-ethics",

    question:
      "What are the potential sources of bias in computational embryo assessment?",

    shortAnswer:
      "Computational embryo assessment may be affected by dataset representation, annotation practices, class imbalance, imaging conditions and differences between research and clinical environments.",

    detailedAnswer: [
      "Machine learning models identify patterns within their available training data. These patterns may not represent every population, laboratory environment or clinical circumstance.",

      "Differences in microscopic equipment, image resolution, illumination, focal planes and laboratory protocols can influence the visual characteristics of embryo images.",

      "Reference labels may reflect variation in embryologist assessments or differences in morphological grading conventions.",

      "Class imbalance may cause a classifier to perform differently across morphology categories, particularly when some categories contain fewer training examples.",

      "Dataset selection and the absence of patient-level metadata may limit the ability to evaluate performance across demographic or clinical subgroups.",

      "HERA reports class-level performance, balanced accuracy, macro F1 and confusion matrices to provide information beyond overall classification accuracy.",

      "These evaluations do not establish demographic fairness, eliminate annotation bias or demonstrate equal performance across clinical populations.",

      "Future research would require appropriately governed datasets, subgroup analyses and independent validation to investigate these limitations more thoroughly.",
    ],

    keywords: [
      "algorithmic bias",
      "dataset bias",
      "class imbalance",
      "annotation bias",
      "fairness",
      "healthcare equity",
      "population representation",
      "domain shift",
      "demographic bias",
      "generalization",
    ],

    references: [
      {
        organization: "National Institute of Standards and Technology",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
      },
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
    ],

    learningPaths: [
      {
        label: "Explore Class-Level Research Performance",
        path: "/research",
      },
      {
        label: "Study Statistical Research Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "machine-learning",
      "accuracy",
      "confusion-matrix",
      "overfitting",
      "training-set",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 67. HUMAN OVERSIGHT
  // ------------------------------------------------

  {
    id: "why-human-oversight-matters",

    category: "research-ethics",

    question:
      "Why is human oversight important in computational reproductive research?",

    shortAnswer:
      "Human oversight is important because computational models provide limited representations of biological information and cannot independently account for every medical, ethical and individual circumstance.",

    detailedAnswer: [
      "Computational models may identify statistical patterns that are useful for research but can also produce incorrect, uncertain or misleading outputs.",

      "Professional embryologists and healthcare specialists consider information beyond a single microscopic image, including developmental observations, laboratory conditions and relevant clinical circumstances.",

      "Human oversight can help identify situations in which computational outputs are inconsistent with other available information.",

      "Automation bias occurs when individuals place excessive trust in automated recommendations, potentially overlooking conflicting evidence or uncertainty.",

      "HERA investigates selective classification as a computational mechanism for distinguishing retained predictions from predictions that do not meet an acceptance criterion.",

      "The research demonstrates a mathematical deferral policy, not an implemented clinical human-review workflow.",

      "Any future clinical application would require evaluation of human-computer interaction, appropriate professional oversight, accountability and patient safety.",

      "Computational assistance should not be interpreted as a substitute for professional judgment or informed patient decision-making.",
    ],

    keywords: [
      "human oversight",
      "human in the loop",
      "automation bias",
      "professional judgment",
      "embryologist",
      "clinical accountability",
      "uncertainty",
      "selective classification",
      "human computer interaction",
    ],

    references: [
      {
        organization: "World Health Organization",
        url: "https://www.who.int/publications/i/item/9789240029200",
      },
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
    ],

    learningPaths: [
      {
        label: "Explore Uncertainty-Aware Classification",
        path: "/research",
      },
      {
        label: "Understand HERA's Ethical Commitments",
        path: "/about",
      },
    ],

    relatedGlossaryTerms: [
      "selective-classification",
      "coverage",
      "confidence-calibration",
      "selective-risk",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 68. EXTERNAL VALIDATION
  // ------------------------------------------------

  {
    id: "why-external-validation-is-necessary",

    category: "research-ethics",

    question:
      "Why is external validation necessary before clinical implementation?",

    shortAnswer:
      "External validation evaluates whether a computational model maintains appropriate performance on independent data collected outside its original development environment.",

    detailedAnswer: [
      "A model may perform well on images from its original research dataset while performing differently on images collected using other equipment, protocols or population characteristics.",

      "Held-out test evaluation provides useful evidence about performance on images excluded from model development, but it is not necessarily equivalent to external validation.",

      "Patient-level separation is important when multiple images or observations may originate from the same individual or biological specimen.",

      "HERA's current dataset partitions were constructed at the image level. Patient-level independence has not been established.",

      "External evaluation would ideally investigate performance using appropriately governed datasets from independent laboratories or clinical institutions.",

      "Future clinical evaluation would also need to examine reliability, subgroup performance, workflow integration, potential harms and clinically meaningful outcomes.",

      "Prospective studies may be necessary to determine whether a computational system provides meaningful benefits under real-world conditions.",

      "HERA's current experimental findings do not establish readiness for clinical implementation.",
    ],

    keywords: [
      "external validation",
      "clinical validation",
      "independent dataset",
      "patient-level split",
      "generalization",
      "domain shift",
      "prospective study",
      "multicenter validation",
      "clinical implementation",
    ],

    references: [
      {
        organization: "National Institute of Standards and Technology",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
      },
      {
        organization: "HERA Research Limitations",
        url: "/research",
      },
    ],

    learningPaths: [
      {
        label: "Explore Research Evaluation and Limitations",
        path: "/research",
      },
      {
        label: "Understand Research Statistics",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "overfitting",
      "training-set",
      "validation-set",
      "test-set",
      "confidence-interval",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 69. TRANSPARENCY AND REPRODUCIBILITY
  // ------------------------------------------------

  {
    id: "hera-research-transparency-and-reproducibility",

    category: "research-ethics",

    question:
      "How does HERA promote research transparency and reproducibility?",

    shortAnswer:
      "HERA promotes research transparency through documented experimental methodology, comparative results, statistical evaluation, selected public research materials and explicit discussion of limitations.",

    detailedAnswer: [
      "Scientific transparency requires communicating how research was conducted, how results were evaluated and which limitations affect their interpretation.",

      "HERA documents dataset partition sizes, architectural decisions, comparative experimental configurations and selected aggregate evaluation metrics.",

      "Repeated random-seed experiments help characterize variability across computational training runs.",

      "The research dashboard includes comparative ablation results, classification performance, calibration analysis, uncertainty evaluation and explainability findings.",

      "Bootstrap confidence intervals provide additional information about image-level statistical uncertainty under the specified evaluation procedure.",

      "The public research repository contains selected research documentation, aggregate results and supporting analysis materials.",

      "Restricted datasets, trained model weights and confidential fitted parameters are not included in the intended public release.",

      "Public documentation supports scientific scrutiny but does not independently establish that every experiment can be reproduced using only publicly available materials.",

      "Independent replication and external validation remain important future research objectives.",
    ],

    keywords: [
      "research transparency",
      "reproducibility",
      "scientific integrity",
      "research documentation",
      "GitHub",
      "open science",
      "ablation studies",
      "random seeds",
      "bootstrap",
      "independent replication",
    ],

    references: [
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
      {
        organization: "HERA Scientific Documentation",
        url: "/research",
      },
    ],

    learningPaths: [
      {
        label: "Explore Complete Scientific Documentation",
        path: "/research",
      },
      {
        label: "Learn About HERA's Research Mission",
        path: "/about",
      },
    ],

    relatedGlossaryTerms: [
      "ablation-study",
      "confidence-interval",
      "accuracy",
      "overfitting",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 70. ETHICAL PRINCIPLES
  // ------------------------------------------------

  {
    id: "hera-ethical-principles",

    category: "research-ethics",

    question:
      "What ethical principles guide HERA's research and educational platform?",

    shortAnswer:
      "HERA is guided by scientific integrity, responsible data stewardship, educational accessibility, transparency about uncertainty and respect for individual reproductive autonomy.",

    detailedAnswer: [
      "Scientific integrity requires accurate reporting of experimental methods, findings, uncertainties and limitations without overstating the implications of research results.",

      "Responsible data stewardship involves protecting sensitive research materials and respecting applicable data-use permissions, consent requirements and privacy considerations.",

      "Educational accessibility involves presenting complex reproductive and computational science through understandable explanations, interactive learning tools and supporting references.",

      "Transparency about uncertainty requires acknowledging that computational predictions may be incorrect and that model confidence does not guarantee biological or clinical outcomes.",

      "Respect for reproductive autonomy recognizes that reproductive healthcare decisions involve individual circumstances, informed consent, personal values and professional medical guidance.",

      "Fairness requires investigating potential limitations in dataset representation and model performance without claiming that computational methods automatically eliminate healthcare disparities.",

      "HERA does not assign personal, social or moral value to embryos, patients or reproductive choices based on computational morphology classifications.",

      "These principles guide the project's research and educational design. They do not constitute independent ethical certification, regulatory approval or demonstrated clinical safety.",
    ],

    keywords: [
      "research ethics",
      "bioethics",
      "scientific integrity",
      "responsible AI",
      "reproductive autonomy",
      "informed consent",
      "privacy",
      "fairness",
      "transparency",
      "educational accessibility",
      "patient safety",
    ],

    references: [
      {
        organization: "World Health Organization",
        url: "https://www.who.int/publications/i/item/9789240029200",
      },
      {
        organization: "National Institute of Standards and Technology",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
      },
      {
        organization: "HERA Mission and Ethics",
        url: "/about",
      },
    ],

    learningPaths: [
      {
        label: "Explore HERA's Mission and Ethical Principles",
        path: "/about",
      },
      {
        label: "Understand Scientific Research",
        path: "/research",
      },
      {
        label: "Browse Educational Resources",
        path: "/resources",
      },
    ],

    relatedGlossaryTerms: [
      "embryo-morphology",
      "machine-learning",
      "confidence-calibration",
      "selective-classification",
      "overfitting",
    ],

    featured: true,
  },

];

// ==================================================
// CATEGORY 8: USING THE HERA PLATFORM
// ==================================================

export const platformGuideFAQs: FAQEntry[] = [

  // ------------------------------------------------
  // 71. INTENDED AUDIENCE
  // ------------------------------------------------

  {
    id: "who-is-hera-designed-for",

    category: "platform-guide",

    question: "Who is the HERA platform designed for?",

    shortAnswer:
      "HERA is designed for individuals interested in reproductive health, students, educators, researchers and visitors seeking understandable information about fertility science and computational embryo research.",

    detailedAnswer: [
      "HERA provides educational explanations for visitors with different levels of scientific knowledge and experience.",

      "Individuals interested in reproductive health can explore reproductive anatomy, hormonal regulation, fertility science and assisted reproductive technologies.",

      "Students and educators can use interactive visualizations, scientific definitions and structured learning resources to investigate biological and computational concepts.",

      "Researchers can explore HERA's experimental methodology, comparative studies, statistical findings and documented limitations.",

      "The platform combines introductory explanations with more detailed scientific content to support different learning needs.",

      "HERA is intended for education and research communication. It does not provide individualized medical assessment or treatment recommendations.",
    ],

    keywords: [
      "HERA audience",
      "who can use HERA",
      "students",
      "educators",
      "researchers",
      "patients",
      "beginners",
      "scientific education",
      "reproductive health",
    ],

    references: [
      {
        organization: "HERA Mission and Vision",
        url: "/about",
      },
      {
        organization: "HERA Educational Resources",
        url: "/resources",
      },
    ],

    learningPaths: [
      {
        label: "Discover HERA's Mission",
        path: "/about",
      },
      {
        label: "Begin Exploring Reproductive Health",
        path: "/womens-health",
      },
      {
        label: "Explore Scientific Research",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "fertilization",
      "infertility",
      "ivf",
      "embryo-morphology",
      "machine-learning",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 72. BEGINNING THE LEARNING JOURNEY
  // ------------------------------------------------

  {
    id: "where-to-begin-learning-reproductive-health",

    category: "platform-guide",

    question:
      "Where should I begin learning about reproductive health?",

    shortAnswer:
      "Visitors new to reproductive science can begin with HERA's Women's Health and Fertility Science pages before exploring IVF, embryo development and computational research.",

    detailedAnswer: [
      "The Women's Health page introduces reproductive anatomy, menstrual cycle physiology, hormonal regulation and selected reproductive health conditions.",

      "The Fertility Science page explains foundational reproductive processes, including fertilization, early development and implantation.",

      "The Understanding IVF page introduces assisted reproductive treatment and the major stages of an IVF pathway.",

      "The interactive 3D Embryo Explorer provides simplified visual representations of early embryo development and blastocyst anatomy.",

      "The Scientific Glossary provides beginner-friendly and scientific definitions that can support learning throughout the platform.",

      "Visitors can choose their own learning sequence according to their interests. No prior medical or computational knowledge is required to begin exploring the introductory content.",
    ],

    keywords: [
      "getting started",
      "learning pathway",
      "reproductive health basics",
      "fertility basics",
      "beginner guide",
      "women's health",
      "learn IVF",
      "embryology education",
    ],

    references: [
      {
        organization: "HERA Women's Health",
        url: "/womens-health",
      },
      {
        organization: "HERA Fertility Science",
        url: "/fertility",
      },
    ],

    learningPaths: [
      {
        label: "Start with Women's Health",
        path: "/womens-health",
      },
      {
        label: "Continue to Fertility Science",
        path: "/fertility",
      },
      {
        label: "Explore the Scientific Glossary",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "menstrual-cycle",
      "ovulation",
      "fertilization",
      "implantation",
      "ovarian-reserve",
      "ivf",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 73. INTERACTIVE 3D EMBRYO EXPLORER
  // ------------------------------------------------

  {
    id: "how-to-use-3d-embryo-explorer",

    category: "platform-guide",

    question:
      "How do I use the interactive 3D Embryo Explorer?",

    shortAnswer:
      "The 3D Embryo Explorer allows visitors to investigate simplified representations of early embryo development through an interactive developmental timeline, anatomical labels and visualization controls.",

    detailedAnswer: [
      "Visitors can select different developmental stages to explore representations of the zygote, cleavage-stage embryos, morula, blastocyst and hatching blastocyst.",

      "Interactive camera controls allow supported devices to rotate and zoom into the three-dimensional models.",

      "Available visualization controls include automatic rotation, cutaway views and adjustments to the visibility of selected structures where supported by the developmental model.",

      "The anatomical information panel explains structures such as the zona pellucida, blastocoel, inner cell mass and trophectoderm.",

      "Visitors can use the developmental timeline to compare structural changes across early embryonic development.",

      "Three-dimensional rendering depends on browser and device capabilities. A fallback experience may be displayed when interactive rendering is unavailable.",

      "The models are simplified educational illustrations. They are not patient-specific reconstructions, diagnostic images or simulations of individual embryo development.",
    ],

    keywords: [
      "3D embryo explorer",
      "3D model",
      "interactive embryo",
      "embryo anatomy",
      "rotate",
      "zoom",
      "cutaway",
      "developmental timeline",
      "WebGL",
      "blastocyst model",
    ],

    references: [
      {
        organization: "HERA Interactive 3D Embryo Explorer",
        url: "/embryo-explorer",
      },
      {
        organization: "HERA Scientific Glossary",
        url: "/glossary",
      },
    ],

    learningPaths: [
      {
        label: "Launch the 3D Embryo Explorer",
        path: "/embryo-explorer",
      },
      {
        label: "Understand Embryology Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "zygote",
      "cleavage",
      "morula",
      "blastocyst",
      "inner-cell-mass",
      "trophectoderm",
      "blastocoel",
      "zona-pellucida",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 74. SCIENTIFIC GLOSSARY
  // ------------------------------------------------

  {
    id: "how-to-use-scientific-glossary",

    category: "platform-guide",

    question: "How do I use the Scientific Glossary?",

    shortAnswer:
      "HERA's Scientific Glossary provides searchable scientific terminology with beginner-friendly explanations, detailed scientific definitions, related concepts and supporting educational resources.",

    detailedAnswer: [
      "The glossary contains 120 scientific terms organized into nine interconnected categories spanning reproductive biology, fertility science, embryology, computational research and statistics.",

      "Visitors can search for terminology using scientific names, abbreviations, aliases and related keywords.",

      "Category filters and alphabetical navigation allow visitors to narrow the displayed results according to their learning interests.",

      "Each glossary entry includes a beginner-friendly definition and an expandable scientific explanation.",

      "Related terminology helps visitors discover connections between biological, clinical and computational concepts.",

      "Supporting references and learning pathways provide opportunities to investigate topics in greater detail.",

      "Glossary definitions are intended for scientific education rather than interpretation of individual medical findings.",
    ],

    keywords: [
      "scientific glossary",
      "definitions",
      "terminology",
      "120 terms",
      "nine categories",
      "search glossary",
      "scientific definitions",
      "beginner definitions",
      "related concepts",
      "abbreviations",
    ],

    references: [
      {
        organization: "HERA Scientific Glossary",
        url: "/glossary",
      },
    ],

    learningPaths: [
      {
        label: "Open the Scientific Glossary",
        path: "/glossary",
      },
      {
        label: "Explore Educational Resources",
        path: "/resources",
      },
    ],

    relatedGlossaryTerms: [
      "fertilization",
      "blastocyst",
      "ivf",
      "vision-transformer",
      "confidence-calibration",
      "selective-classification",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 75. BOOKMARKS AND FLASHCARDS
  // ------------------------------------------------

  {
    id: "saving-terms-and-studying-flashcards",

    category: "platform-guide",

    question:
      "Can I save scientific terms and study them later?",

    shortAnswer:
      "Yes. HERA's Scientific Glossary includes a local bookmarking feature and interactive flashcards that allow visitors to organize and review scientific terminology.",

    detailedAnswer: [
      "Visitors can select the Save Term control on glossary entries to add terms to their personal collection of bookmarked terminology.",

      "The saved-terms filter allows visitors to display their bookmarked entries without browsing the entire glossary.",

      "Bookmarks are stored using the browser's local storage when that functionality is available. They are not synchronized through a HERA user account.",

      "Saved terms are generally available when returning to the same website using the same browser profile, provided the browser has retained its local storage data.",

      "The flashcard feature allows visitors to study all terms, featured terms, bookmarked terms or terms from a selected scientific category.",

      "Visitors can choose beginner-friendly or scientific definitions and record whether they recognize a term or need additional practice.",

      "Flashcard session progress is temporary and is intended for self-directed learning rather than formal assessment of scientific proficiency.",

      "Clearing browser storage, changing browser profiles or using certain private browsing settings may remove or prevent access to saved bookmarks.",
    ],

    keywords: [
      "bookmark",
      "save term",
      "saved terms",
      "flashcards",
      "study mode",
      "learning tools",
      "local storage",
      "review terminology",
      "scientific vocabulary",
    ],

    references: [
      {
        organization: "HERA Scientific Glossary",
        url: "/glossary",
      },
    ],

    learningPaths: [
      {
        label: "Explore Glossary Bookmarks and Flashcards",
        path: "/glossary",
      },
      {
        label: "Discover Additional Learning Resources",
        path: "/resources",
      },
    ],

    relatedGlossaryTerms: [
      "fertilization",
      "blastocyst",
      "embryo-grading",
      "image-classification",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 76. SCIENTIFIC RESEARCH DASHBOARD
  // ------------------------------------------------

  {
    id: "how-to-explore-hera-research-results",

    category: "platform-guide",

    question:
      "How do I explore HERA's scientific research results?",

    shortAnswer:
      "HERA's Scientific Research page provides structured explanations, interactive charts, experimental comparisons, statistical findings and research documentation.",

    detailedAnswer: [
      "The research overview introduces the scientific problem, research objectives and computational approach investigated by HERA.",

      "The dataset and architecture sections describe the image partitions, adaptive localization methodology and dual-view classification framework.",

      "The performance section presents aggregate classification results and supporting evaluation metrics.",

      "The ablation section allows visitors to investigate comparative experiments involving architectural configurations and methodological decisions.",

      "The calibration and uncertainty sections examine model confidence, selective classification and the relationship between retained-prediction accuracy and coverage.",

      "The explainability section presents findings from image-region perturbation and controlled deletion experiments.",

      "Statistical uncertainty analysis, research documentation and limitations provide additional context for interpreting the experimental findings.",

      "Visitors should interpret the reported metrics as computational research results rather than clinical success rates or individualized medical predictions.",
    ],

    keywords: [
      "research dashboard",
      "scientific results",
      "interactive charts",
      "research architecture",
      "classification performance",
      "ablation studies",
      "calibration",
      "uncertainty",
      "explainability",
      "bootstrap",
    ],

    references: [
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
    ],

    learningPaths: [
      {
        label: "Explore the Scientific Research Dashboard",
        path: "/research",
      },
      {
        label: "Understand Research Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "ablation-study",
      "accuracy",
      "confusion-matrix",
      "confidence-calibration",
      "selective-classification",
      "occlusion-sensitivity",
      "confidence-interval",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 77. HERA RESEARCH STUDIO
  // ------------------------------------------------

  {
    id: "what-is-hera-research-studio",

    category: "platform-guide",

    question: "What is the HERA Research Studio?",

    shortAnswer:
      "The HERA Research Studio is an educational research interface designed to explain the computational architecture, experimental findings and selected model-behavior demonstrations.",

    detailedAnswer: [
      "The Research Studio provides an interface for understanding how HERA investigates embryo morphology classification and model uncertainty.",

      "Its public-facing content communicates research methodology, architectural concepts and aggregate experimental findings.",

      "A separate local research environment supports exploration of previously prepared research examples, including original and localized image representations, class probabilities and sensitivity visualizations.",

      "The local demonstration includes examples of retained and deferred predictions to illustrate the behavior of the experimental selective classification policy.",

      "The private research examples are not intended to be available through the publicly deployed website.",

      "When the restricted local research service is unavailable, visitors may encounter an unavailable-library message while the public research explanations remain accessible.",

      "The Research Studio does not accept patient-image uploads, perform live clinical inference or provide individualized embryo assessments.",

      "Its demonstrations are intended to communicate experimental model behavior rather than support medical decision-making.",
    ],

    keywords: [
      "Research Studio",
      "HERA Studio",
      "research demonstration",
      "model behavior",
      "heatmaps",
      "class probabilities",
      "retained prediction",
      "deferred prediction",
      "private research examples",
      "research interface",
    ],

    references: [
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
      {
        organization: "HERA Mission and Ethics",
        url: "/about",
      },
    ],

    learningPaths: [
      {
        label: "Explore Scientific Research",
        path: "/research",
      },
      {
        label: "Understand Research Ethics",
        path: "/about",
      },
    ],

    relatedGlossaryTerms: [
      "image-classification",
      "adaptive-localization",
      "feature-fusion",
      "occlusion-sensitivity",
      "confidence-calibration",
      "selective-classification",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 78. RELIABLE EDUCATIONAL RESOURCES
  // ------------------------------------------------

  {
    id: "finding-reliable-reproductive-health-resources",

    category: "platform-guide",

    question:
      "Where can I find reliable reproductive health resources?",

    shortAnswer:
      "HERA's Educational Resources page organizes selected information sources from public health agencies, professional medical organizations, scientific literature databases and reproductive health organizations.",

    detailedAnswer: [
      "The Educational Resources library provides links to organizations and information sources covering reproductive health, fertility science, IVF, financial considerations and scientific research.",

      "Visitors can use the available search and filtering controls to identify resources relevant to their interests.",

      "Public health organizations and professional medical societies provide general educational information and selected clinical guidance.",

      "Scientific literature databases allow visitors to investigate original research publications and reviews, although individual studies require critical interpretation.",

      "When evaluating health information, visitors should consider the source's expertise, publication date, supporting evidence and intended audience.",

      "External resources may change over time, and inclusion in HERA's library does not constitute endorsement of every statement or service provided by an organization.",

      "Individual medical questions should be discussed with qualified healthcare professionals.",
    ],

    keywords: [
      "educational resources",
      "reliable sources",
      "scientific literature",
      "medical information",
      "WHO",
      "CDC",
      "ASRM",
      "PubMed",
      "health literacy",
      "reproductive health resources",
    ],

    references: [
      {
        organization: "HERA Educational Resources",
        url: "/resources",
      },
      {
        organization: "MedlinePlus",
        url: "https://medlineplus.gov/",
      },
    ],

    learningPaths: [
      {
        label: "Browse the Educational Resources Library",
        path: "/resources",
      },
      {
        label: "Explore Scientific Terminology",
        path: "/glossary",
      },
    ],

    relatedGlossaryTerms: [
      "fertilization",
      "infertility",
      "ivf",
      "art",
      "confidence-interval",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 79. STUDENTS AND EDUCATORS
  // ------------------------------------------------

  {
    id: "hera-for-students-and-educators",

    category: "platform-guide",

    question:
      "Can students and educators use HERA as a learning resource?",

    shortAnswer:
      "Yes. HERA is designed to support independent learning and educational exploration of reproductive biology, assisted reproduction, computer vision and scientific research methodology.",

    detailedAnswer: [
      "Biology students can explore reproductive anatomy, hormonal regulation, fertilization and early embryonic development.",

      "The 3D Embryo Explorer can support visual investigation of developmental stages and selected anatomical structures.",

      "The Scientific Glossary provides two levels of explanation, related terminology, bookmarks and interactive flashcards.",

      "Students interested in computer science can investigate image classification, feature extraction, adaptive localization, model uncertainty and explainability.",

      "The Scientific Research page provides an example of comparative experimentation, statistical evaluation and transparent reporting of research limitations.",

      "Educators can use these materials as supplementary learning resources alongside appropriate curricula and independently verified scientific references.",

      "HERA is not an accredited educational course, formal certification program or substitute for professional medical training.",

      "Reuse or redistribution of third-party materials remains subject to applicable copyright and licensing requirements.",
    ],

    keywords: [
      "students",
      "teachers",
      "educators",
      "classroom",
      "STEM education",
      "biology education",
      "computer science",
      "research methodology",
      "independent learning",
      "educational platform",
    ],

    references: [
      {
        organization: "HERA Educational Resources",
        url: "/resources",
      },
      {
        organization: "HERA Scientific Glossary",
        url: "/glossary",
      },
    ],

    learningPaths: [
      {
        label: "Explore Interactive Embryology",
        path: "/embryo-explorer",
      },
      {
        label: "Study Scientific Vocabulary",
        path: "/glossary",
      },
      {
        label: "Investigate Computational Research",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "cell-differentiation",
      "blastocyst",
      "machine-learning",
      "computer-vision",
      "ablation-study",
      "overfitting",
    ],

    featured: true,
  },


  // ------------------------------------------------
  // 80. PROJECT DEVELOPMENT AND FUTURE RESEARCH
  // ------------------------------------------------

  {
    id: "hera-development-and-future-research",

    category: "platform-guide",

    question:
      "Where can I learn more about HERA's development and future research?",

    shortAnswer:
      "Visitors can explore HERA's About page, Scientific Research page and public research repository to learn about the project's development, research objectives, experimental findings and future directions.",

    detailedAnswer: [
      "The About page introduces HERA's mission, educational vision, student research background and guiding ethical principles.",

      "The Scientific Research page documents the computational methodology, comparative experiments, evaluation results and current research limitations.",

      "The public research repository provides selected documentation, aggregate results and supporting research materials.",

      "Potential future research directions include independent dataset validation, improved evaluation of generalization, investigation of annotation variability and further analysis of uncertainty-aware classification.",

      "Additional research could investigate professional embryologist comparisons and human-computer interaction under appropriately governed experimental conditions.",

      "Future educational development may expand scientific explanations, interactive learning resources and accessibility features.",

      "These directions represent potential research and development objectives rather than completed studies, guaranteed capabilities or commitments to clinical deployment.",

      "HERA's continuing mission is to communicate reproductive science and computational research responsibly while acknowledging uncertainty and scientific limitations.",
    ],

    keywords: [
      "HERA development",
      "future research",
      "project roadmap",
      "student researcher",
      "GitHub",
      "research repository",
      "external validation",
      "future directions",
      "HERA mission",
      "scientific development",
    ],

    references: [
      {
        organization: "HERA Mission and Vision",
        url: "/about",
      },
      {
        organization: "HERA Scientific Research",
        url: "/research",
      },
      {
        organization: "HERA Research Repository",
        url: "https://github.com/InquisitiveMind27/HERA",
      },
    ],

    learningPaths: [
      {
        label: "Discover HERA's Development Journey",
        path: "/about",
      },
      {
        label: "Explore Scientific Findings and Future Directions",
        path: "/research",
      },
    ],

    relatedGlossaryTerms: [
      "overfitting",
      "ablation-study",
      "adaptive-localization",
      "confidence-calibration",
      "selective-classification",
      "occlusion-sensitivity",
    ],

    featured: true,
  },

];

// ==================================================
// COMBINED FAQ DATASET
// ==================================================

export const faqEntries: FAQEntry[] = [
  ...womensHealthFAQs,
  ...fertilityScienceFAQs,
  ...ivfTreatmentFAQs,
  ...embryologyFAQs,
  ...ivfAccessibilityFAQs,
  ...heraResearchFAQs,
  ...researchEthicsFAQs,
  ...platformGuideFAQs,
];


// ==================================================
// FEATURED FAQ ENTRIES
// ==================================================

export const featuredFAQs: FAQEntry[] =
  faqEntries.filter(
    (entry) => entry.featured === true
  );


// ==================================================
// GLOBAL FAQ STATISTICS
// ==================================================

export const faqStatistics = {

  totalQuestions: faqEntries.length,

  totalCategories: faqCategories.length,

  totalShortAnswers: faqEntries.filter(
    (entry) => entry.shortAnswer.trim().length > 0
  ).length,

  totalDetailedAnswers: faqEntries.filter(
    (entry) => entry.detailedAnswer.length > 0
  ).length,

  totalAnswerLevels:
    faqEntries.filter(
      (entry) => entry.shortAnswer.trim().length > 0
    ).length +
    faqEntries.filter(
      (entry) => entry.detailedAnswer.length > 0
    ).length,

  featuredQuestions: featuredFAQs.length,

  totalDetailedParagraphs: faqEntries.reduce(
    (total, entry) =>
      total + entry.detailedAnswer.length,
    0
  ),

  totalReferences: faqEntries.reduce(
    (total, entry) =>
      total + entry.references.length,
    0
  ),

  uniqueReferenceLabels: new Set(
    faqEntries.flatMap(
      (entry) =>
        entry.references.map(
          (reference) => reference.organization
        )
    )
  ).size,

  uniqueReferenceURLs: new Set(
    faqEntries.flatMap(
      (entry) =>
        entry.references.map(
          (reference) => reference.url
        )
    )
  ).size,

  totalLearningPathways: faqEntries.reduce(
    (total, entry) =>
      total + entry.learningPaths.length,
    0
  ),

  totalGlossaryConnections: faqEntries.reduce(
    (total, entry) =>
      total + entry.relatedGlossaryTerms.length,
    0
  ),

  uniqueGlossaryTermIds: new Set(
    faqEntries.flatMap(
      (entry) => entry.relatedGlossaryTerms
    )
  ).size,

};


// ==================================================
// CATEGORY STATISTICS
// ==================================================

export const faqCategoryStatistics =
  faqCategories.map((category) => {

    const categoryEntries = faqEntries.filter(
      (entry) => entry.category === category.id
    );

    return {

      ...category,

      questionCount: categoryEntries.length,

      featuredCount: categoryEntries.filter(
        (entry) => entry.featured === true
      ).length,

      referenceCount: categoryEntries.reduce(
        (total, entry) =>
          total + entry.references.length,
        0
      ),

      learningPathCount: categoryEntries.reduce(
        (total, entry) =>
          total + entry.learningPaths.length,
        0
      ),

      glossaryConnectionCount: categoryEntries.reduce(
        (total, entry) =>
          total + entry.relatedGlossaryTerms.length,
        0
      ),

    };

  });


// ==================================================
// FAQ LOOKUP INDEX
// ==================================================

const faqEntryIndex = new Map<string, FAQEntry>(
  faqEntries.map(
    (entry) => [entry.id, entry]
  )
);


// ==================================================
// RETRIEVE FAQ BY ID
// ==================================================

export function getFAQById(
  id: string
): FAQEntry | undefined {

  return faqEntryIndex.get(id);

}


// ==================================================
// RETRIEVE CATEGORY INFORMATION
// ==================================================

export function getFAQCategory(
  categoryId: FAQCategory
): FAQCategoryInfo | undefined {

  return faqCategories.find(
    (category) => category.id === categoryId
  );

}


// ==================================================
// RETRIEVE QUESTIONS BY CATEGORY
// ==================================================

export function getFAQsByCategory(
  categoryId: FAQCategory
): FAQEntry[] {

  return faqEntries.filter(
    (entry) => entry.category === categoryId
  );

}


// ==================================================
// RETRIEVE FEATURED QUESTIONS
// ==================================================

export function getFeaturedFAQs(
  categoryId: FAQCategory | "all" = "all"
): FAQEntry[] {

  if (categoryId === "all") {

    return [...featuredFAQs];

  }

  return featuredFAQs.filter(
    (entry) => entry.category === categoryId
  );

}


// ==================================================
// RETRIEVE RELATED GLOSSARY IDENTIFIERS
// ==================================================

export function getFAQRelatedGlossaryIds(
  faqId: string
): string[] {

  const entry = getFAQById(faqId);

  if (!entry) {

    return [];

  }

  return [
    ...new Set(entry.relatedGlossaryTerms),
  ];

}


// ==================================================
// SEARCH TEXT NORMALIZATION
// ==================================================

export function normalizeFAQText(
  value: string
): string {

  return value

    .normalize("NFD")

    .replace(/[\u0300-\u036f]/g, "")

    .toLowerCase()

    .replace(/['’]/g, "")

    .replace(/[^a-z0-9]+/g, " ")

    .replace(/\s+/g, " ")

    .trim();

}


// ==================================================
// PRECOMPUTED SEARCH INDEX
// ==================================================

const faqSearchIndex = faqEntries.map(
  (entry, originalIndex) => {

    const category = getFAQCategory(
      entry.category
    );

    const normalizedQuestion =
      normalizeFAQText(entry.question);

    const normalizedShortAnswer =
      normalizeFAQText(entry.shortAnswer);

    const normalizedKeywords =
      entry.keywords.map(
        (keyword) => normalizeFAQText(keyword)
      );

    const normalizedCategory =
      normalizeFAQText(category?.label ?? "");

    const normalizedDetailedAnswer =
      normalizeFAQText(
        entry.detailedAnswer.join(" ")
      );

    const normalizedGlossaryTerms =
      entry.relatedGlossaryTerms.map(
        (termId) => normalizeFAQText(termId)
      );

    const normalizedLearningPaths =
      entry.learningPaths.map(
        (path) => normalizeFAQText(path.label)
      );

    const searchableText = [

      normalizedQuestion,

      normalizedShortAnswer,

      normalizedKeywords.join(" "),

      normalizedCategory,

      normalizedDetailedAnswer,

      normalizedGlossaryTerms.join(" "),

      normalizedLearningPaths.join(" "),

    ].join(" ");

    return {

      entry,

      originalIndex,

      normalizedQuestion,

      normalizedShortAnswer,

      normalizedKeywords,

      normalizedCategory,

      normalizedDetailedAnswer,

      normalizedGlossaryTerms,

      normalizedLearningPaths,

      searchableText,

    };

  }
);


// ==================================================
// SEARCH OPTIONS
// ==================================================

export interface FAQSearchOptions {

  query?: string;

  category?: FAQCategory | "all";

  featuredOnly?: boolean;

}


// ==================================================
// RELEVANCE SCORING
// ==================================================

function calculateFAQRelevance(

  indexedEntry: (typeof faqSearchIndex)[number],

  normalizedQuery: string,

  queryTokens: string[]

): number {

  let score = 0;


  // Exact question match

  if (
    indexedEntry.normalizedQuestion ===
    normalizedQuery
  ) {

    score += 200;

  }


  // Exact keyword match

  if (
    indexedEntry.normalizedKeywords.includes(
      normalizedQuery
    )
  ) {

    score += 120;

  }


  // Question begins with the search phrase

  if (
    indexedEntry.normalizedQuestion.startsWith(
      normalizedQuery
    )
  ) {

    score += 80;

  }


  // Search phrase appears in the question

  if (
    indexedEntry.normalizedQuestion.includes(
      normalizedQuery
    )
  ) {

    score += 60;

  }


  // Search phrase appears in a keyword

  if (
    indexedEntry.normalizedKeywords.some(
      (keyword) =>
        keyword.includes(normalizedQuery)
    )
  ) {

    score += 40;

  }


  // Search phrase appears in the short answer

  if (
    indexedEntry.normalizedShortAnswer.includes(
      normalizedQuery
    )
  ) {

    score += 30;

  }


  // Search phrase matches the category

  if (
    indexedEntry.normalizedCategory.includes(
      normalizedQuery
    )
  ) {

    score += 20;

  }


  // Search phrase matches a related glossary term

  if (
    indexedEntry.normalizedGlossaryTerms.some(
      (term) =>
        term.includes(normalizedQuery)
    )
  ) {

    score += 15;

  }


  // Search phrase appears in the detailed answer

  if (
    indexedEntry.normalizedDetailedAnswer.includes(
      normalizedQuery
    )
  ) {

    score += 10;

  }


  // Individual search-token relevance

  for (const token of queryTokens) {

    if (
      indexedEntry.normalizedQuestion
        .split(" ")
        .includes(token)
    ) {

      score += 12;

    } else if (
      indexedEntry.normalizedQuestion.includes(token)
    ) {

      score += 6;

    }

    if (
      indexedEntry.normalizedKeywords.some(
        (keyword) =>
          keyword.split(" ").includes(token)
      )
    ) {

      score += 8;

    }

    if (
      indexedEntry.normalizedShortAnswer
        .split(" ")
        .includes(token)
    ) {

      score += 4;

    }

    if (
      indexedEntry.normalizedDetailedAnswer
        .split(" ")
        .includes(token)
    ) {

      score += 1;

    }

  }

  return score;

}


// ==================================================
// MAIN FAQ SEARCH FUNCTION
// ==================================================

export function searchFAQs(
  options: FAQSearchOptions = {}
): FAQEntry[] {

  const {

    query = "",

    category = "all",

    featuredOnly = false,

  } = options;


  const normalizedQuery =
    normalizeFAQText(query);


  const queryTokens =
    normalizedQuery.length > 0

      ? [
          ...new Set(
            normalizedQuery.split(" ")
          ),
        ]

      : [];


  const matchingEntries = faqSearchIndex.filter(
    (indexedEntry) => {

      const entry = indexedEntry.entry;


      // Category filtering

      if (
        category !== "all" &&
        entry.category !== category
      ) {

        return false;

      }


      // Featured-question filtering

      if (
        featuredOnly &&
        entry.featured !== true
      ) {

        return false;

      }


      // Empty search returns filtered entries

      if (queryTokens.length === 0) {

        return true;

      }


      // Every search token must be present

      return queryTokens.every(
        (token) =>
          indexedEntry.searchableText.includes(
            token
          )
      );

    }
  );


  // Preserve the original educational sequence
  // when no search query is provided.

  if (queryTokens.length === 0) {

    return matchingEntries.map(
      (indexedEntry) => indexedEntry.entry
    );

  }


  // Calculate relevance and rank matching entries.

  return matchingEntries

    .map((indexedEntry) => ({

      entry: indexedEntry.entry,

      originalIndex: indexedEntry.originalIndex,

      score: calculateFAQRelevance(

        indexedEntry,

        normalizedQuery,

        queryTokens

      ),

    }))

    .sort((first, second) => {

      const scoreDifference =
        second.score - first.score;

      if (scoreDifference !== 0) {

        return scoreDifference;

      }

      return (
        first.originalIndex -
        second.originalIndex
      );

    })

    .map((result) => result.entry);

}


// ==================================================
// GROUP FAQ ENTRIES BY CATEGORY
// ==================================================

export interface FAQCategoryGroup {

  category: FAQCategoryInfo;

  entries: FAQEntry[];

}


export function groupFAQsByCategory(
  entries: FAQEntry[] = faqEntries
): FAQCategoryGroup[] {

  return faqCategories

    .map((category) => ({

      category,

      entries: entries.filter(
        (entry) =>
          entry.category === category.id
      ),

    }))

    .filter(
      (group) => group.entries.length > 0
    );

}
