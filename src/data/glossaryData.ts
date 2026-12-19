
export type GlossaryCategory =
  | "reproductive-anatomy"
  | "hormones-physiology"
  | "reproductive-health"
  | "fertility-science"
  | "embryology"
  | "ivf-treatment"
  | "genetics-cell-biology"
  | "computational-research"
  | "research-statistics";

export interface GlossaryTerm {
  id: string;
  term: string;
  abbreviation?: string;
  pronunciation?: string;
  category: GlossaryCategory;
  beginnerDefinition: string;
  scientificDefinition: string;
  aliases: string[];
  keywords: string[];
  relatedTerms: string[];
  learningPath: string;
  reference: {
    organization: string;
    url: string;
  };
  featured?: boolean;
}

export const glossaryCategories: {
  id: GlossaryCategory;
  label: string;
  description: string;
  background: string;
  color: string;
}[] = [
  {
    id: "reproductive-anatomy",
    label: "Reproductive Anatomy",
    description:
      "Structures and organs involved in human reproduction.",
    background: "#f3e4eb",
    color: "#79536f",
  },
  {
    id: "hormones-physiology",
    label: "Hormones & Physiology",
    description:
      "Hormonal regulation and reproductive biological processes.",
    background: "#e9deed",
    color: "#59354e",
  },
  {
    id: "reproductive-health",
    label: "Reproductive Health",
    description:
      "Conditions and concepts affecting reproductive well-being.",
    background: "#f4e4e0",
    color: "#80554d",
  },
  {
    id: "fertility-science",
    label: "Fertility Science",
    description:
      "Biological processes involved in human fertility.",
    background: "#e4ece3",
    color: "#49624f",
  },
  {
    id: "embryology",
    label: "Embryology",
    description:
      "Early human development and embryo morphology.",
    background: "#e5e5f1",
    color: "#514b78",
  },
  {
    id: "ivf-treatment",
    label: "IVF & Treatment",
    description:
      "Assisted reproductive technologies and treatment terminology.",
    background: "#e8e1f1",
    color: "#5d4b79",
  },
  {
    id: "genetics-cell-biology",
    label: "Genetics & Cell Biology",
    description:
      "Genetic information, cellular structures and cell division.",
    background: "#e2ebed",
    color: "#42636b",
  },
  {
    id: "computational-research",
    label: "Computational Research",
    description:
      "Machine learning, computer vision and computational methodology.",
    background: "#eee7dc",
    color: "#756044",
  },
  {
    id: "research-statistics",
    label: "Research & Statistics",
    description:
      "Scientific evaluation, statistical analysis and research interpretation.",
    background: "#e5e8ef",
    color: "#4e5c78",
  },
];

// ==================================================
// CATEGORY 1 — REPRODUCTIVE ANATOMY
// ==================================================

export const anatomyTerms: GlossaryTerm[] = [
  {
    id: "ovary",
    term: "Ovary",
    pronunciation: "OH-vuh-ree",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "An organ that contains immature egg cells and produces hormones involved in reproduction.",
    scientificDefinition:
      "A reproductive gonad containing ovarian follicles that support oocyte development and produce hormones, including estradiol and progesterone.",
    aliases: ["Ovaries", "Female gonad"],
    keywords: ["eggs", "hormones", "follicles"],
    relatedTerms: [
      "oocyte",
      "ovarian-follicle",
      "ovulation",
      "estradiol",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/",
    },
    featured: true,
  },
  {
    id: "uterus",
    term: "Uterus",
    pronunciation: "YOO-tuh-rus",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "A muscular reproductive organ where an embryo may implant and a pregnancy can develop.",
    scientificDefinition:
      "A hollow muscular pelvic organ composed of an inner endometrial lining, a muscular myometrium and an outer perimetrium. It supports implantation and gestation.",
    aliases: ["Womb"],
    keywords: ["pregnancy", "implantation", "uterine"],
    relatedTerms: [
      "endometrium",
      "myometrium",
      "cervix",
      "implantation",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/",
    },
  },
  {
    id: "fallopian-tube",
    term: "Fallopian Tube",
    pronunciation: "fuh-LOH-pee-un",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "A tube that helps transport an egg toward the uterus and is the usual location of fertilization.",
    scientificDefinition:
      "A paired muscular reproductive duct with ciliated epithelial cells and smooth muscle that contribute to gamete and early embryo transport. Fertilization typically occurs in its ampullary region.",
    aliases: ["Uterine tube", "Oviduct"],
    keywords: ["fertilization", "egg transport", "tubal"],
    relatedTerms: [
      "ovary",
      "fimbriae",
      "fertilization",
      "uterus",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/",
    },
  },
  {
    id: "endometrium",
    term: "Endometrium",
    pronunciation: "en-doh-MEE-tree-um",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "The inner lining of the uterus that changes throughout the menstrual cycle and can support embryo implantation.",
    scientificDefinition:
      "A hormonally responsive uterine mucosa consisting of epithelial, stromal, glandular and vascular components. Its functional layer undergoes cyclical proliferation, differentiation and shedding.",
    aliases: ["Uterine lining"],
    keywords: ["menstruation", "implantation", "uterus"],
    relatedTerms: [
      "uterus",
      "progesterone",
      "estradiol",
      "implantation",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "Office on Women's Health",
      url: "https://womenshealth.gov/",
    },
    featured: true,
  },
  {
    id: "myometrium",
    term: "Myometrium",
    pronunciation: "my-oh-MEE-tree-um",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "The thick muscular layer of the uterus that helps produce uterine contractions.",
    scientificDefinition:
      "The middle uterine wall layer composed predominantly of smooth muscle cells that generate contractions during menstruation and labor.",
    aliases: ["Uterine muscle layer"],
    keywords: ["uterus", "muscle", "contractions"],
    relatedTerms: [
      "uterus",
      "endometrium",
      "perimetrium",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/",
    },
  },
  {
    id: "perimetrium",
    term: "Perimetrium",
    pronunciation: "peh-rih-MEE-tree-um",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "The outer covering of the uterus where it is covered by the abdominal lining.",
    scientificDefinition:
      "The outer serosal layer covering portions of the uterus, consisting of mesothelium and underlying connective tissue continuous with the visceral peritoneum.",
    aliases: ["Uterine serosa"],
    keywords: ["uterus", "outer layer", "serosa"],
    relatedTerms: [
      "uterus",
      "myometrium",
      "endometrium",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "cervix",
    term: "Cervix",
    pronunciation: "SUR-viks",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "The lower part of the uterus that connects the uterine cavity to the vagina.",
    scientificDefinition:
      "The inferior portion of the uterus containing the cervical canal, glandular epithelium and fibromuscular connective tissue. Cervical mucus changes in response to reproductive hormones.",
    aliases: ["Uterine cervix"],
    keywords: ["cervical mucus", "uterus", "reproduction"],
    relatedTerms: [
      "uterus",
      "vagina",
      "estradiol",
      "progesterone",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/",
    },
  },
  {
    id: "vagina",
    term: "Vagina",
    pronunciation: "vuh-JY-nuh",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "A flexible muscular canal extending from the cervix to the external genital opening.",
    scientificDefinition:
      "A fibromuscular reproductive canal lined primarily by nonkeratinized stratified squamous epithelium that connects the cervix with the external genital region.",
    aliases: ["Vaginal canal"],
    keywords: ["reproductive tract", "cervix", "anatomy"],
    relatedTerms: [
      "cervix",
      "uterus",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/",
    },
  },
  {
    id: "ovarian-follicle",
    term: "Ovarian Follicle",
    pronunciation: "oh-VAIR-ee-un FOL-ih-kul",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "A structure inside the ovary that contains and supports a developing egg cell.",
    scientificDefinition:
      "An ovarian functional unit containing an oocyte surrounded by supporting somatic cells. Developing follicles include granulosa and theca cell populations that contribute to oocyte maturation and hormone production.",
    aliases: ["Follicle"],
    keywords: ["egg", "oocyte", "ovary", "maturation"],
    relatedTerms: [
      "ovary",
      "oocyte",
      "granulosa-cell",
      "theca-cell",
      "fsh",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
    featured: true,
  },
  {
    id: "corpus-luteum",
    term: "Corpus Luteum",
    pronunciation: "KOR-pus LOO-tee-um",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "A temporary structure that forms in the ovary after ovulation and produces hormones that help prepare the uterine lining.",
    scientificDefinition:
      "A transient endocrine structure formed from luteinized granulosa and theca cells following ovulation. It secretes progesterone and estradiol during the luteal phase.",
    aliases: ["Yellow body"],
    keywords: ["progesterone", "luteal phase", "ovulation"],
    relatedTerms: [
      "ovarian-follicle",
      "ovulation",
      "progesterone",
      "luteal-phase",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "fimbriae",
    term: "Fimbriae",
    pronunciation: "FIM-bree-ee",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "Finger-like projections near the end of a fallopian tube that help guide a released egg into the tube.",
    scientificDefinition:
      "Fringe-like projections of the infundibulum of the uterine tube that assist in collecting the ovulated cumulus-oocyte complex.",
    aliases: ["Tubal fimbriae"],
    keywords: ["egg transport", "fallopian tube", "ovulation"],
    relatedTerms: [
      "fallopian-tube",
      "ovary",
      "ovulation",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "granulosa-cell",
    term: "Granulosa Cell",
    pronunciation: "gran-yoo-LOH-suh",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "A supporting cell in an ovarian follicle that helps an egg develop and contributes to hormone production.",
    scientificDefinition:
      "A follicular somatic cell that supports oocyte development and responds to follicle-stimulating hormone. Granulosa cells express aromatase, which converts androgen precursors into estrogens.",
    aliases: ["Granulosa cells"],
    keywords: ["follicle", "estrogen", "aromatase", "FSH"],
    relatedTerms: [
      "ovarian-follicle",
      "theca-cell",
      "fsh",
      "estradiol",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "theca-cell",
    term: "Theca Cell",
    pronunciation: "THEE-kuh",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "A cell in the outer region of a developing ovarian follicle that helps produce hormone precursors.",
    scientificDefinition:
      "A follicular somatic cell located within the thecal layers. Steroidogenic theca interna cells respond to luteinizing hormone and produce androgen precursors used by granulosa cells for estrogen synthesis.",
    aliases: ["Theca cells", "Thecal cell"],
    keywords: ["androgen", "LH", "follicle", "steroids"],
    relatedTerms: [
      "granulosa-cell",
      "ovarian-follicle",
      "lh",
      "estradiol",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "testis",
    term: "Testis",
    pronunciation: "TES-tis",
    category: "reproductive-anatomy",
    beginnerDefinition:
      "A reproductive organ that produces sperm cells and hormones such as testosterone.",
    scientificDefinition:
      "A male gonad containing seminiferous tubules that support spermatogenesis and interstitial Leydig cells that produce testosterone.",
    aliases: ["Testicle", "Testes", "Male gonad"],
    keywords: ["sperm", "testosterone", "male fertility"],
    relatedTerms: [
      "sperm",
      "spermatogenesis",
      "testosterone",
      "meiosis",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/",
    },
  },
];

// ==================================================
// CATEGORY 2 — HORMONES & PHYSIOLOGY
// ==================================================

export const hormoneTerms: GlossaryTerm[] = [
  {
    id: "fsh",
    term: "Follicle-Stimulating Hormone",
    abbreviation: "FSH",
    pronunciation: "FOL-ih-kul STIM-yoo-lay-ting",
    category: "hormones-physiology",
    beginnerDefinition:
      "A hormone that helps ovarian follicles develop and supports sperm production.",
    scientificDefinition:
      "A glycoprotein hormone secreted by the anterior pituitary gland in response to gonadotropin-releasing hormone. FSH stimulates granulosa cell activity in ovarian follicles and supports spermatogenesis through Sertoli cells.",
    aliases: ["FSH", "Follitropin"],
    keywords: [
      "follicle",
      "pituitary",
      "egg maturation",
      "sperm production",
      "gonadotropin",
    ],
    relatedTerms: [
      "lh",
      "gnrh",
      "ovarian-follicle",
      "granulosa-cell",
      "estradiol",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/",
    },
    featured: true,
  },
  {
    id: "lh",
    term: "Luteinizing Hormone",
    abbreviation: "LH",
    pronunciation: "LOO-tee-in-eye-zing",
    category: "hormones-physiology",
    beginnerDefinition:
      "A hormone whose mid-cycle increase helps trigger ovulation and that also supports testosterone production.",
    scientificDefinition:
      "An anterior pituitary glycoprotein hormone that stimulates ovarian theca cell steroidogenesis, triggers ovulation through the mid-cycle LH surge and supports corpus luteum function. In the testes, LH stimulates Leydig cell testosterone production.",
    aliases: ["LH", "Lutropin"],
    keywords: [
      "ovulation",
      "LH surge",
      "pituitary",
      "testosterone",
      "gonadotropin",
    ],
    relatedTerms: [
      "fsh",
      "gnrh",
      "ovulation",
      "theca-cell",
      "corpus-luteum",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/luteinizing-hormone-lh-levels-test/",
    },
    featured: true,
  },
  {
    id: "amh",
    term: "Anti-Mullerian Hormone",
    abbreviation: "AMH",
    pronunciation: "AN-tee myoo-LAIR-ee-un",
    category: "hormones-physiology",
    beginnerDefinition:
      "A hormone measured as one indicator of the remaining pool of ovarian follicles. It does not directly measure egg quality or guarantee fertility.",
    scientificDefinition:
      "A member of the transforming growth factor beta superfamily produced by granulosa cells of preantral and small antral ovarian follicles. Serum AMH is used as a biomarker of ovarian reserve and anticipated ovarian response to stimulation.",
    aliases: [
      "AMH",
      "Anti-Müllerian hormone",
      "Mullerian inhibiting substance",
    ],
    keywords: [
      "ovarian reserve",
      "fertility testing",
      "follicles",
      "ovarian stimulation",
    ],
    relatedTerms: [
      "ovarian-reserve",
      "ovarian-follicle",
      "granulosa-cell",
      "fsh",
      "ovarian-stimulation",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/anti-mullerian-hormone-test/",
    },
    featured: true,
  },
  {
    id: "estradiol",
    term: "Estradiol",
    abbreviation: "E2",
    pronunciation: "es-truh-DY-ol",
    category: "hormones-physiology",
    beginnerDefinition:
      "A major form of estrogen that helps regulate reproductive development, the menstrual cycle and growth of the uterine lining.",
    scientificDefinition:
      "A biologically active estrogen synthesized primarily by ovarian granulosa cells during the reproductive years. Estradiol regulates endometrial proliferation and participates in feedback mechanisms controlling gonadotropin secretion.",
    aliases: ["E2", "17-beta estradiol"],
    keywords: [
      "estrogen",
      "uterine lining",
      "follicular phase",
      "hormonal feedback",
    ],
    relatedTerms: [
      "estrogen",
      "granulosa-cell",
      "endometrium",
      "fsh",
      "follicular-phase",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/estrogen-levels-test/",
    },
  },
  {
    id: "estrogen",
    term: "Estrogen",
    pronunciation: "ES-truh-jen",
    category: "hormones-physiology",
    beginnerDefinition:
      "A group of hormones involved in reproductive development, menstrual cycle regulation and bone health.",
    scientificDefinition:
      "A class of steroid hormones, including estradiol, estrone and estriol, that act through estrogen receptors to regulate reproductive tissues, skeletal maintenance and other physiological functions.",
    aliases: ["Estrogens", "Oestrogen"],
    keywords: [
      "steroid hormone",
      "estradiol",
      "menstrual cycle",
      "reproductive development",
    ],
    relatedTerms: [
      "estradiol",
      "progesterone",
      "endometrium",
      "menstrual-cycle",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/estrogen-levels-test/",
    },
  },
  {
    id: "progesterone",
    term: "Progesterone",
    pronunciation: "proh-JES-tuh-rohn",
    category: "hormones-physiology",
    beginnerDefinition:
      "A hormone that helps prepare and maintain the uterine lining for possible implantation and pregnancy.",
    scientificDefinition:
      "A steroid hormone produced primarily by the corpus luteum after ovulation and later by the placenta during pregnancy. Progesterone promotes secretory differentiation of the estrogen-primed endometrium.",
    aliases: ["P4"],
    keywords: [
      "luteal phase",
      "implantation",
      "pregnancy",
      "uterine lining",
    ],
    relatedTerms: [
      "corpus-luteum",
      "endometrium",
      "luteal-phase",
      "implantation",
      "estradiol",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/progesterone-test/",
    },
    featured: true,
  },
  {
    id: "testosterone",
    term: "Testosterone",
    pronunciation: "tes-TOS-tuh-rohn",
    category: "hormones-physiology",
    beginnerDefinition:
      "A hormone involved in reproductive development, sperm production, muscle maintenance and other biological functions.",
    scientificDefinition:
      "An androgenic steroid hormone produced predominantly by testicular Leydig cells, with additional production in the ovaries and adrenal glands. Testosterone acts through androgen receptors and supports spermatogenesis and reproductive physiology.",
    aliases: ["Androgen hormone"],
    keywords: [
      "androgen",
      "sperm",
      "male fertility",
      "steroid hormone",
    ],
    relatedTerms: [
      "testis",
      "lh",
      "spermatogenesis",
      "sperm",
      "theca-cell",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/testosterone-levels-test/",
    },
  },
  {
    id: "gnrh",
    term: "Gonadotropin-Releasing Hormone",
    abbreviation: "GnRH",
    pronunciation: "goh-NAD-oh-TROH-pin",
    category: "hormones-physiology",
    beginnerDefinition:
      "A hormone released by the brain that signals the pituitary gland to produce hormones involved in reproduction.",
    scientificDefinition:
      "A hypothalamic decapeptide released in pulses into the hypophyseal portal circulation. GnRH stimulates anterior pituitary gonadotrophs to synthesize and secrete FSH and LH.",
    aliases: ["GnRH", "Gonadorelin"],
    keywords: [
      "hypothalamus",
      "pituitary",
      "FSH",
      "LH",
      "hormonal regulation",
    ],
    relatedTerms: [
      "fsh",
      "lh",
      "estradiol",
      "testosterone",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "hcg",
    term: "Human Chorionic Gonadotropin",
    abbreviation: "hCG",
    pronunciation: "kor-ee-ON-ik goh-NAD-oh-TROH-pin",
    category: "hormones-physiology",
    beginnerDefinition:
      "A hormone produced during pregnancy that helps maintain early progesterone production and is detected by pregnancy tests.",
    scientificDefinition:
      "A glycoprotein hormone produced primarily by placental syncytiotrophoblast cells following implantation. hCG activates LH receptors to support corpus luteum function during early pregnancy.",
    aliases: ["hCG", "Pregnancy hormone"],
    keywords: [
      "pregnancy test",
      "implantation",
      "corpus luteum",
      "progesterone",
      "trigger injection",
    ],
    relatedTerms: [
      "implantation",
      "corpus-luteum",
      "progesterone",
      "lh",
      "trigger-injection",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/pregnancy-test/",
    },
  },
  {
    id: "prolactin",
    term: "Prolactin",
    abbreviation: "PRL",
    pronunciation: "proh-LAK-tin",
    category: "hormones-physiology",
    beginnerDefinition:
      "A hormone that supports breast milk production. Unusually high levels can interfere with normal reproductive hormone regulation.",
    scientificDefinition:
      "A peptide hormone secreted by anterior pituitary lactotroph cells under predominantly inhibitory dopaminergic regulation. Elevated prolactin can suppress hypothalamic GnRH activity and disrupt gonadotropin secretion.",
    aliases: ["PRL", "Lactogenic hormone"],
    keywords: [
      "pituitary",
      "lactation",
      "hyperprolactinemia",
      "hormonal regulation",
    ],
    relatedTerms: [
      "gnrh",
      "fsh",
      "lh",
      "ovulation",
      "infertility",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/prolactin-levels/",
    },
  },
  {
    id: "menstrual-cycle",
    term: "Menstrual Cycle",
    pronunciation: "MEN-stroo-ul SY-kul",
    category: "hormones-physiology",
    beginnerDefinition:
      "A recurring series of hormonal and reproductive changes that prepares the body for a possible pregnancy.",
    scientificDefinition:
      "A coordinated sequence of ovarian and endometrial changes regulated by the hypothalamic-pituitary-ovarian axis. The ovarian cycle includes follicular development, ovulation and the luteal phase, while the endometrium undergoes corresponding cyclical changes.",
    aliases: ["Monthly cycle", "Reproductive cycle"],
    keywords: [
      "period",
      "ovulation",
      "hormones",
      "menstruation",
      "cycle phases",
    ],
    relatedTerms: [
      "follicular-phase",
      "luteal-phase",
      "ovulation",
      "menstruation",
      "endometrium",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "Office on Women's Health",
      url: "https://womenshealth.gov/menstrual-cycle",
    },
    featured: true,
  },
  {
    id: "follicular-phase",
    term: "Follicular Phase",
    pronunciation: "fuh-LIK-yoo-lur",
    category: "hormones-physiology",
    beginnerDefinition:
      "The part of the ovarian cycle before ovulation, when follicles develop and estrogen levels generally increase.",
    scientificDefinition:
      "The ovarian cycle phase beginning on the first day of menstruation and ending with ovulation. FSH supports follicular recruitment and development, while increasing estradiol promotes endometrial proliferation.",
    aliases: ["Preovulatory phase"],
    keywords: [
      "follicle development",
      "estrogen",
      "FSH",
      "menstrual cycle",
    ],
    relatedTerms: [
      "menstrual-cycle",
      "ovarian-follicle",
      "fsh",
      "estradiol",
      "ovulation",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "Office on Women's Health",
      url: "https://womenshealth.gov/menstrual-cycle",
    },
  },
  {
    id: "luteal-phase",
    term: "Luteal Phase",
    pronunciation: "LOO-tee-ul",
    category: "hormones-physiology",
    beginnerDefinition:
      "The part of the ovarian cycle after ovulation, when progesterone helps prepare the uterine lining for possible implantation.",
    scientificDefinition:
      "The postovulatory ovarian cycle phase characterized by corpus luteum formation and progesterone secretion. In the absence of pregnancy-associated hormonal support, corpus luteum regression leads to declining steroid hormone concentrations and subsequent menstruation.",
    aliases: ["Postovulatory phase"],
    keywords: [
      "progesterone",
      "corpus luteum",
      "implantation",
      "menstrual cycle",
    ],
    relatedTerms: [
      "menstrual-cycle",
      "ovulation",
      "corpus-luteum",
      "progesterone",
      "menstruation",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "Office on Women's Health",
      url: "https://womenshealth.gov/menstrual-cycle",
    },
  },
  {
    id: "menstruation",
    term: "Menstruation",
    pronunciation: "men-stroo-AY-shun",
    category: "hormones-physiology",
    beginnerDefinition:
      "The shedding of part of the uterine lining, resulting in menstrual bleeding.",
    scientificDefinition:
      "A physiological process involving breakdown and shedding of the functional endometrial layer, typically following withdrawal of progesterone and estradiol after corpus luteum regression in a nonpregnant ovulatory cycle.",
    aliases: ["Period", "Menses", "Menstrual bleeding"],
    keywords: [
      "period",
      "endometrium",
      "uterine lining",
      "menstrual cycle",
    ],
    relatedTerms: [
      "menstrual-cycle",
      "endometrium",
      "progesterone",
      "estradiol",
      "follicular-phase",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "Office on Women's Health",
      url: "https://womenshealth.gov/menstrual-cycle",
    },
  },
];

// ==================================================
// CATEGORY 3 — REPRODUCTIVE HEALTH
// ==================================================

export const reproductiveHealthTerms: GlossaryTerm[] = [
  {
    id: "pcos",
    term: "Polycystic Ovary Syndrome",
    abbreviation: "PCOS",
    pronunciation: "pol-ee-SIS-tik",
    category: "reproductive-health",
    beginnerDefinition:
      "A hormonal condition that can affect ovulation, menstrual regularity, androgen levels and metabolic health.",
    scientificDefinition:
      "A heterogeneous endocrine and metabolic disorder associated with ovulatory dysfunction, clinical or biochemical hyperandrogenism and, in some individuals, polycystic ovarian morphology. Diagnostic criteria depend on age and clinical context, and other causes must be excluded.",
    aliases: ["PCOS", "Polycystic ovarian syndrome"],
    keywords: [
      "irregular periods",
      "androgens",
      "insulin resistance",
      "ovulation",
      "hormones",
    ],
    relatedTerms: [
      "ovulation",
      "anovulation",
      "testosterone",
      "ovarian-follicle",
      "infertility",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "World Health Organization",
      url: "https://www.who.int/news-room/fact-sheets/detail/polycystic-ovary-syndrome",
    },
    featured: true,
  },
  {
    id: "endometriosis",
    term: "Endometriosis",
    pronunciation: "en-doh-mee-tree-OH-sis",
    category: "reproductive-health",
    beginnerDefinition:
      "A condition in which tissue similar to the uterine lining grows outside the uterus and may cause pain, inflammation or fertility difficulties.",
    scientificDefinition:
      "A chronic disease characterized by endometrium-like tissue outside the uterus, associated with inflammatory responses, fibrosis and variable clinical manifestations. Endometriosis may affect reproductive function through anatomical, inflammatory and other mechanisms.",
    aliases: ["Endometriotic disease"],
    keywords: [
      "pelvic pain",
      "inflammation",
      "menstrual pain",
      "infertility",
    ],
    relatedTerms: [
      "endometrium",
      "uterus",
      "adenomyosis",
      "infertility",
      "menstruation",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "World Health Organization",
      url: "https://www.who.int/news-room/fact-sheets/detail/endometriosis",
    },
    featured: true,
  },
  {
    id: "infertility",
    term: "Infertility",
    pronunciation: "in-fer-TIL-ih-tee",
    category: "reproductive-health",
    beginnerDefinition:
      "A condition involving difficulty achieving pregnancy. It can involve female reproductive factors, male reproductive factors, both or unexplained causes.",
    scientificDefinition:
      "A disease of the male or female reproductive system commonly defined by failure to achieve pregnancy after 12 months or more of regular unprotected sexual intercourse. Clinical evaluation may be appropriate earlier depending on age, medical history and individual circumstances.",
    aliases: ["Fertility difficulties"],
    keywords: [
      "fertility",
      "conception",
      "reproductive health",
      "male infertility",
      "female infertility",
    ],
    relatedTerms: [
      "ovulation",
      "fertilization",
      "ovarian-reserve",
      "anovulation",
      "ivf",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "World Health Organization",
      url: "https://www.who.int/news-room/fact-sheets/detail/infertility",
    },
    featured: true,
  },
  {
    id: "ovarian-reserve",
    term: "Ovarian Reserve",
    pronunciation: "oh-VAIR-ee-un ree-ZURV",
    category: "reproductive-health",
    beginnerDefinition:
      "A term describing the remaining supply of egg cells in the ovaries. It does not directly describe egg quality or the likelihood of pregnancy.",
    scientificDefinition:
      "The remaining ovarian follicle and oocyte pool. Clinical biomarkers such as anti-Mullerian hormone and antral follicle count provide indirect estimates of ovarian reserve and can help predict response to ovarian stimulation.",
    aliases: ["Remaining ovarian follicle pool"],
    keywords: [
      "egg quantity",
      "AMH",
      "follicles",
      "reproductive aging",
      "fertility assessment",
    ],
    relatedTerms: [
      "amh",
      "afc",
      "ovarian-follicle",
      "diminished-ovarian-reserve",
      "oocyte",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "ASRM Practice Committee (2020)",
      url: "https://www.asrm.org/practice-guidance/practice-committee-documents/testing-and-interpreting-measures-of-ovarian-reserve-a-committee-opinion-2020/",
    },
    featured: true,
  },
  {
    id: "diminished-ovarian-reserve",
    term: "Diminished Ovarian Reserve",
    abbreviation: "DOR",
    category: "reproductive-health",
    beginnerDefinition:
      "A condition in which the remaining egg supply or expected ovarian response is lower than anticipated, often compared with others of a similar age.",
    scientificDefinition:
      "A clinical concept describing reduced ovarian reserve or reduced anticipated response to ovarian stimulation. Assessment may involve AMH, antral follicle count and other clinical information. Diminished ovarian reserve does not necessarily imply an inability to conceive.",
    aliases: ["DOR", "Reduced ovarian reserve"],
    keywords: [
      "low AMH",
      "egg quantity",
      "ovarian response",
      "fertility assessment",
    ],
    relatedTerms: [
      "ovarian-reserve",
      "amh",
      "afc",
      "fsh",
      "ovarian-stimulation",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
  },
  {
    id: "anovulation",
    term: "Anovulation",
    pronunciation: "an-ov-yoo-LAY-shun",
    category: "reproductive-health",
    beginnerDefinition:
      "The absence of egg release from an ovary during a reproductive cycle.",
    scientificDefinition:
      "The failure of ovulation to occur during an ovarian cycle. Anovulation may result from disturbances in hypothalamic, pituitary or ovarian function and can contribute to irregular menstrual bleeding and infertility.",
    aliases: ["Absent ovulation"],
    keywords: [
      "irregular periods",
      "egg release",
      "ovulatory dysfunction",
      "hormones",
    ],
    relatedTerms: [
      "ovulation",
      "pcos",
      "fsh",
      "lh",
      "infertility",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
  },
  {
    id: "adenomyosis",
    term: "Adenomyosis",
    pronunciation: "ad-eh-noh-my-OH-sis",
    category: "reproductive-health",
    beginnerDefinition:
      "A condition in which tissue similar to the uterine lining is present within the muscular wall of the uterus.",
    scientificDefinition:
      "A uterine disorder characterized by endometrial glands and stroma within the myometrium, often accompanied by surrounding smooth muscle changes. Clinical manifestations may include heavy menstrual bleeding and pelvic pain.",
    aliases: ["Uterine adenomyosis"],
    keywords: [
      "uterine muscle",
      "pelvic pain",
      "heavy bleeding",
      "menstrual health",
    ],
    relatedTerms: [
      "myometrium",
      "endometrium",
      "uterus",
      "endometriosis",
      "menstruation",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "uterine-fibroid",
    term: "Uterine Fibroid",
    pronunciation: "FY-broyd",
    category: "reproductive-health",
    beginnerDefinition:
      "A usually noncancerous growth made primarily of muscle and connective tissue that develops in or around the uterus.",
    scientificDefinition:
      "A benign smooth muscle neoplasm of the uterus, also known as a leiomyoma. Its potential effects on bleeding, pelvic symptoms and reproductive function depend partly on its size, number and anatomical location.",
    aliases: [
      "Leiomyoma",
      "Myoma",
      "Uterine fibroids",
    ],
    keywords: [
      "uterine growth",
      "heavy bleeding",
      "smooth muscle",
      "benign tumor",
    ],
    relatedTerms: [
      "uterus",
      "myometrium",
      "endometrium",
      "implantation",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/uterinefibroids.html",
    },
  },
  {
    id: "primary-ovarian-insufficiency",
    term: "Primary Ovarian Insufficiency",
    abbreviation: "POI",
    category: "reproductive-health",
    beginnerDefinition:
      "A condition in which ovarian function becomes impaired before age 40. Ovarian activity may still occur intermittently.",
    scientificDefinition:
      "A condition characterized by loss or impairment of ovarian activity before age 40, associated with menstrual disturbances and elevated gonadotropin concentrations. Ovarian function may fluctuate, distinguishing POI from permanent menopause.",
    aliases: [
      "POI",
      "Premature ovarian insufficiency",
    ],
    keywords: [
      "ovarian function",
      "reproductive aging",
      "estrogen",
      "irregular periods",
    ],
    relatedTerms: [
      "ovarian-reserve",
      "fsh",
      "estradiol",
      "menopause",
      "infertility",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/primaryovarianinsufficiency.html",
    },
  },
  {
    id: "menopause",
    term: "Menopause",
    pronunciation: "MEN-oh-pawz",
    category: "reproductive-health",
    beginnerDefinition:
      "A natural life stage marking the end of menstrual cycles due to declining ovarian follicular activity.",
    scientificDefinition:
      "Natural menopause is the permanent cessation of menstruation resulting from loss of ovarian follicular activity. It is generally identified retrospectively after 12 consecutive months without menstruation when no other physiological or pathological cause is present.",
    aliases: ["Natural menopause"],
    keywords: [
      "reproductive aging",
      "estrogen",
      "menstrual cycles",
      "ovarian function",
    ],
    relatedTerms: [
      "perimenopause",
      "ovarian-reserve",
      "estradiol",
      "fsh",
      "menstruation",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "World Health Organization",
      url: "https://www.who.int/news-room/fact-sheets/detail/menopause",
    },
  },
  {
    id: "perimenopause",
    term: "Perimenopause",
    pronunciation: "peh-ree-MEN-oh-pawz",
    category: "reproductive-health",
    beginnerDefinition:
      "The transition around menopause, during which hormone levels and menstrual patterns may change.",
    scientificDefinition:
      "The reproductive transition beginning with characteristic changes in menstrual cycles and ovarian endocrine function and extending through the first year after the final menstrual period. Hormone concentrations and ovulatory activity may fluctuate during this transition.",
    aliases: ["Menopausal transition"],
    keywords: [
      "menopause",
      "hormonal changes",
      "irregular cycles",
      "reproductive aging",
    ],
    relatedTerms: [
      "menopause",
      "estradiol",
      "fsh",
      "menstrual-cycle",
      "ovarian-reserve",
    ],
    learningPath: "/womens-health",
    reference: {
      organization: "Office on Women's Health",
      url: "https://womenshealth.gov/menopause",
    },
  },
  {
    id: "afc",
    term: "Antral Follicle Count",
    abbreviation: "AFC",
    pronunciation: "AN-trul FOL-ih-kul",
    category: "reproductive-health",
    beginnerDefinition:
      "The number of small ovarian follicles visible during an ultrasound examination, used as one indicator of ovarian reserve.",
    scientificDefinition:
      "An ultrasound-based assessment of small antral follicles in the ovaries. AFC is used alongside clinical information and other biomarkers to estimate ovarian reserve and anticipated response to ovarian stimulation. It is not a direct measurement of egg quality.",
    aliases: ["AFC", "Antral follicle assessment"],
    keywords: [
      "ultrasound",
      "ovarian reserve",
      "follicle count",
      "fertility assessment",
    ],
    relatedTerms: [
      "ovarian-reserve",
      "amh",
      "ovarian-follicle",
      "diminished-ovarian-reserve",
      "ovarian-stimulation",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
  },
];

// ==================================================
// CATEGORY 4 — FERTILITY SCIENCE
// ==================================================

export const fertilityTerms: GlossaryTerm[] = [
  {
    id: "oocyte",
    term: "Oocyte",
    pronunciation: "OH-oh-site",
    category: "fertility-science",
    beginnerDefinition:
      "A female reproductive cell that develops within an ovarian follicle and may participate in fertilization.",
    scientificDefinition:
      "A female germ cell undergoing development and meiotic maturation. In humans, the secondary oocyte is typically arrested at metaphase II when ovulated and completes meiosis II following fertilization.",
    aliases: ["Egg cell", "Egg"],
    keywords: [
      "female gamete",
      "egg maturation",
      "ovary",
      "meiosis",
    ],
    relatedTerms: [
      "ovary",
      "ovarian-follicle",
      "meiosis",
      "fertilization",
      "oogenesis",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
  {
    id: "sperm",
    term: "Sperm",
    pronunciation: "SPURM",
    category: "fertility-science",
    beginnerDefinition:
      "A male reproductive cell that carries genetic information and can participate in fertilization.",
    scientificDefinition:
      "A specialized haploid male gamete consisting of a head containing the nucleus and acrosome, a mitochondrial midpiece and a flagellum that supports motility.",
    aliases: ["Spermatozoon", "Sperm cell"],
    keywords: [
      "male gamete",
      "fertilization",
      "motility",
      "genetic material",
    ],
    relatedTerms: [
      "testis",
      "spermatogenesis",
      "gamete",
      "fertilization",
      "chromosome",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/",
    },
  },
  {
    id: "gamete",
    term: "Gamete",
    pronunciation: "GAM-eet",
    category: "fertility-science",
    beginnerDefinition:
      "A reproductive cell, such as a sperm or egg cell, that contributes genetic information during fertilization.",
    scientificDefinition:
      "A specialized reproductive cell carrying a haploid chromosome complement. The union of male and female gametes during fertilization establishes a new diploid genetic complement.",
    aliases: ["Reproductive cell", "Sex cell"],
    keywords: [
      "haploid",
      "reproduction",
      "egg",
      "sperm",
      "chromosomes",
    ],
    relatedTerms: [
      "oocyte",
      "sperm",
      "meiosis",
      "fertilization",
      "zygote",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "ovulation",
    term: "Ovulation",
    pronunciation: "ov-yoo-LAY-shun",
    category: "fertility-science",
    beginnerDefinition:
      "The release of an egg cell from an ovarian follicle during a reproductive cycle.",
    scientificDefinition:
      "The physiological process in which a mature ovarian follicle ruptures and releases a cumulus-oocyte complex. Ovulation is normally initiated by the mid-cycle luteinizing hormone surge.",
    aliases: ["Egg release"],
    keywords: [
      "LH surge",
      "fertile window",
      "ovary",
      "menstrual cycle",
    ],
    relatedTerms: [
      "lh",
      "ovarian-follicle",
      "oocyte",
      "corpus-luteum",
      "fertile-window",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "Office on Women's Health",
      url: "https://womenshealth.gov/menstrual-cycle",
    },
    featured: true,
  },
  {
    id: "fertilization",
    term: "Fertilization",
    pronunciation: "fur-tih-lih-ZAY-shun",
    category: "fertility-science",
    beginnerDefinition:
      "The biological process in which a sperm and an egg unite, initiating the development of a new embryo.",
    scientificDefinition:
      "A coordinated sequence of gamete interactions involving sperm-oocyte membrane fusion, oocyte activation, completion of maternal meiosis II and establishment of the zygote's genetic complement.",
    aliases: ["Fertilisation"],
    keywords: [
      "sperm",
      "egg",
      "zygote",
      "embryo development",
    ],
    relatedTerms: [
      "oocyte",
      "sperm",
      "gamete",
      "zygote",
      "pronucleus",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
  {
    id: "implantation",
    term: "Implantation",
    pronunciation: "im-plan-TAY-shun",
    category: "fertility-science",
    beginnerDefinition:
      "The process in which a developing blastocyst attaches to and begins embedding within the uterine lining.",
    scientificDefinition:
      "A coordinated interaction between a developmentally competent blastocyst and receptive endometrium involving apposition, adhesion and trophoblast invasion. Implantation requires complex cellular, molecular and hormonal interactions.",
    aliases: ["Embryo implantation"],
    keywords: [
      "blastocyst",
      "uterine lining",
      "endometrial receptivity",
      "pregnancy",
    ],
    relatedTerms: [
      "blastocyst",
      "endometrium",
      "progesterone",
      "endometrial-receptivity",
      "trophectoderm",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
  {
    id: "gametogenesis",
    term: "Gametogenesis",
    pronunciation: "gam-ee-toh-JEN-eh-sis",
    category: "fertility-science",
    beginnerDefinition:
      "The biological process through which reproductive cells develop and mature.",
    scientificDefinition:
      "The differentiation and maturation of germ cells into reproductive gametes through coordinated processes involving cell proliferation, meiosis and cellular specialization. It encompasses oogenesis and spermatogenesis.",
    aliases: ["Gamete formation"],
    keywords: [
      "germ cells",
      "meiosis",
      "reproductive cells",
      "cell development",
    ],
    relatedTerms: [
      "gamete",
      "oogenesis",
      "spermatogenesis",
      "meiosis",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "oogenesis",
    term: "Oogenesis",
    pronunciation: "oh-oh-JEN-eh-sis",
    category: "fertility-science",
    beginnerDefinition:
      "The process through which female reproductive cells develop and mature.",
    scientificDefinition:
      "The developmental process through which female germ cells become oocytes. Human oogenesis begins before birth and involves prolonged meiotic arrest, follicular development and subsequent meiotic maturation.",
    aliases: ["Oocyte development", "Egg formation"],
    keywords: [
      "female germ cell",
      "oocyte maturation",
      "meiosis",
      "ovarian follicle",
    ],
    relatedTerms: [
      "oocyte",
      "gametogenesis",
      "meiosis",
      "ovarian-follicle",
      "ovulation",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "spermatogenesis",
    term: "Spermatogenesis",
    pronunciation: "spur-mat-oh-JEN-eh-sis",
    category: "fertility-science",
    beginnerDefinition:
      "The biological process through which sperm cells are produced and develop within the testes.",
    scientificDefinition:
      "A regulated developmental process occurring within the seminiferous tubules, involving spermatogonial proliferation, meiotic division of spermatocytes and differentiation of haploid spermatids into spermatozoa.",
    aliases: ["Sperm production", "Sperm formation"],
    keywords: [
      "male fertility",
      "testis",
      "meiosis",
      "sperm development",
    ],
    relatedTerms: [
      "sperm",
      "testis",
      "gametogenesis",
      "testosterone",
      "fsh",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "fertile-window",
    term: "Fertile Window",
    category: "fertility-science",
    beginnerDefinition:
      "The days during a reproductive cycle when intercourse may result in pregnancy, generally including the five days before ovulation and the day of ovulation.",
    scientificDefinition:
      "An interval of potential conception determined by sperm survival within the reproductive tract and the limited period of oocyte viability following ovulation. Its timing varies between individuals and reproductive cycles.",
    aliases: ["Fertility window"],
    keywords: [
      "ovulation timing",
      "conception",
      "menstrual cycle",
      "fertility awareness",
    ],
    relatedTerms: [
      "ovulation",
      "menstrual-cycle",
      "oocyte",
      "sperm",
      "fertilization",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "Office on Women's Health",
      url: "https://womenshealth.gov/menstrual-cycle",
    },
  },
  {
    id: "endometrial-receptivity",
    term: "Endometrial Receptivity",
    category: "fertility-science",
    beginnerDefinition:
      "The condition of the uterine lining when it is biologically prepared to support possible embryo implantation.",
    scientificDefinition:
      "A temporally regulated functional state of the endometrium involving hormonal signaling, epithelial and stromal differentiation, molecular communication and other biological changes that may support blastocyst attachment and implantation.",
    aliases: ["Uterine receptivity"],
    keywords: [
      "implantation window",
      "uterine lining",
      "progesterone",
      "endometrium",
    ],
    relatedTerms: [
      "endometrium",
      "implantation",
      "progesterone",
      "luteal-phase",
      "blastocyst",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "sperm-motility",
    term: "Sperm Motility",
    pronunciation: "moh-TIL-ih-tee",
    category: "fertility-science",
    beginnerDefinition:
      "The ability of sperm cells to move, including their ability to move forward effectively.",
    scientificDefinition:
      "A functional characteristic of spermatozoa assessed through movement patterns, commonly categorized as progressive motility, nonprogressive motility and immotility. Motility is one of several parameters evaluated in semen analysis.",
    aliases: ["Sperm movement"],
    keywords: [
      "semen analysis",
      "progressive motility",
      "male fertility",
      "sperm function",
    ],
    relatedTerms: [
      "sperm",
      "spermatogenesis",
      "fertilization",
      "infertility",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "MedlinePlus",
      url: "https://medlineplus.gov/lab-tests/semen-analysis/",
    },
  },
];

// ==================================================
// CATEGORY 5 — EMBRYOLOGY
// ==================================================

export const embryologyTerms: GlossaryTerm[] = [
  {
    id: "zygote",
    term: "Zygote",
    pronunciation: "ZY-goht",
    category: "embryology",
    beginnerDefinition:
      "The single cell formed following fertilization, representing the earliest stage of embryo development.",
    scientificDefinition:
      "A fertilized single-cell developmental stage containing maternal and paternal genetic contributions. The zygote undergoes cellular and molecular changes before its first mitotic cleavage division.",
    aliases: ["Fertilized egg", "One-cell embryo"],
    keywords: [
      "day 1",
      "fertilization",
      "single cell",
      "early development",
    ],
    relatedTerms: [
      "fertilization",
      "pronucleus",
      "cleavage",
      "oocyte",
      "mitosis",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
  {
    id: "pronucleus",
    term: "Pronucleus",
    pronunciation: "proh-NOO-klee-us",
    category: "embryology",
    beginnerDefinition:
      "A temporary nucleus containing genetic material from either the egg or sperm following fertilization.",
    scientificDefinition:
      "A transient nuclear structure containing the maternal or paternal haploid genome within a fertilized oocyte. Pronuclear formation precedes nuclear envelope breakdown and chromosome organization during the first mitotic division.",
    aliases: ["Pronuclei", "PN"],
    keywords: [
      "2PN",
      "fertilization assessment",
      "maternal genome",
      "paternal genome",
    ],
    relatedTerms: [
      "zygote",
      "fertilization",
      "chromosome",
      "nucleus",
      "cleavage",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "cleavage",
    term: "Cleavage",
    pronunciation: "KLEE-vij",
    category: "embryology",
    beginnerDefinition:
      "The early cell divisions that increase the number of cells in a developing embryo.",
    scientificDefinition:
      "A sequence of mitotic divisions during early embryonic development that partitions the original zygote cytoplasm into progressively smaller blastomeres without substantial overall growth of the embryo during the initial divisions.",
    aliases: ["Cleavage division", "Embryonic cleavage"],
    keywords: [
      "cell division",
      "day 2",
      "day 3",
      "four-cell embryo",
      "eight-cell embryo",
    ],
    relatedTerms: [
      "zygote",
      "blastomere",
      "mitosis",
      "morula",
      "compaction",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
  {
    id: "blastomere",
    term: "Blastomere",
    pronunciation: "BLAS-toh-meer",
    category: "embryology",
    beginnerDefinition:
      "One of the individual cells produced during the early divisions of an embryo.",
    scientificDefinition:
      "A cell generated by cleavage divisions of the zygote. Blastomeres undergo changes in cell adhesion, polarity and developmental potential as the preimplantation embryo progresses toward compaction and lineage differentiation.",
    aliases: ["Cleavage-stage cell", "Blastomeres"],
    keywords: [
      "embryonic cell",
      "cleavage",
      "cell number",
      "cell symmetry",
    ],
    relatedTerms: [
      "cleavage",
      "zygote",
      "compaction",
      "morula",
      "fragmentation",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "morula",
    term: "Morula",
    pronunciation: "MOR-yoo-luh",
    category: "embryology",
    beginnerDefinition:
      "An early embryo consisting of a compact cluster of cells before a fluid-filled cavity develops.",
    scientificDefinition:
      "A preimplantation developmental stage characterized by a compacted multicellular structure that generally forms around day four of human development. Cellular polarization and organization precede blastocyst cavity formation.",
    aliases: ["Morula-stage embryo"],
    keywords: [
      "day 4",
      "compact embryo",
      "cell cluster",
      "preimplantation",
    ],
    relatedTerms: [
      "blastomere",
      "cleavage",
      "compaction",
      "blastocyst",
      "cell-differentiation",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
  {
    id: "compaction",
    term: "Compaction",
    pronunciation: "kom-PAK-shun",
    category: "embryology",
    beginnerDefinition:
      "The process in which early embryo cells become more tightly connected, forming a compact structure.",
    scientificDefinition:
      "A developmental process involving increased intercellular adhesion, changes in blastomere shape and cellular polarization. Compaction contributes to the organization of the morula and subsequent embryonic lineage differentiation.",
    aliases: ["Embryonic compaction"],
    keywords: [
      "cell adhesion",
      "morula",
      "cell polarity",
      "development",
    ],
    relatedTerms: [
      "blastomere",
      "morula",
      "cleavage",
      "cell-differentiation",
      "blastocyst",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "blastocyst",
    term: "Blastocyst",
    pronunciation: "BLAS-toh-sist",
    category: "embryology",
    beginnerDefinition:
      "An early developmental stage in which an embryo forms a fluid-filled cavity and distinct groups of cells. It commonly develops around five to six days after fertilization.",
    scientificDefinition:
      "A preimplantation embryonic stage characterized by an inner cell mass, an outer trophectoderm epithelium and a fluid-filled blastocoel. Blastocyst formation involves coordinated cellular differentiation, epithelial organization and cavity expansion.",
    aliases: ["Blastocyst-stage embryo"],
    keywords: [
      "day 5",
      "day 6",
      "embryo morphology",
      "ICM",
      "trophectoderm",
      "blastocoel",
    ],
    relatedTerms: [
      "morula",
      "inner-cell-mass",
      "trophectoderm",
      "blastocoel",
      "blastocyst-expansion",
      "hatching",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
    featured: true,
  },
  {
    id: "inner-cell-mass",
    term: "Inner Cell Mass",
    abbreviation: "ICM",
    category: "embryology",
    beginnerDefinition:
      "A group of cells inside a blastocyst that contributes to the developing embryo and certain supporting tissues.",
    scientificDefinition:
      "A population of cells within the blastocyst that differentiates into epiblast and primitive endoderm lineages. The epiblast gives rise to the embryo proper, while primitive endoderm contributes to extraembryonic supporting structures.",
    aliases: ["ICM", "Embryoblast"],
    keywords: [
      "blastocyst anatomy",
      "epiblast",
      "primitive endoderm",
      "embryonic lineage",
      "morphology",
    ],
    relatedTerms: [
      "blastocyst",
      "trophectoderm",
      "blastocoel",
      "cell-differentiation",
      "embryo-grading",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
  {
    id: "trophectoderm",
    term: "Trophectoderm",
    abbreviation: "TE",
    pronunciation: "troh-fek-toh-durm",
    category: "embryology",
    beginnerDefinition:
      "The outer layer of cells surrounding a blastocyst that contributes to the fetal portion of the placenta and other supporting tissues.",
    scientificDefinition:
      "The outer epithelial lineage of the preimplantation blastocyst. Trophectoderm cells participate in blastocoel formation and subsequently give rise to trophoblast lineages involved in implantation and placental development.",
    aliases: ["TE", "Outer blastocyst cell layer"],
    keywords: [
      "placenta",
      "blastocyst anatomy",
      "outer cells",
      "implantation",
      "embryo grading",
    ],
    relatedTerms: [
      "blastocyst",
      "inner-cell-mass",
      "blastocoel",
      "implantation",
      "embryo-grading",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
  {
    id: "blastocoel",
    term: "Blastocoel",
    pronunciation: "BLAS-toh-seel",
    category: "embryology",
    beginnerDefinition:
      "The fluid-filled cavity inside a blastocyst.",
    scientificDefinition:
      "An internal cavity formed during blastocyst development through coordinated epithelial barrier formation, ion transport and fluid accumulation. Its enlargement contributes to blastocyst expansion.",
    aliases: ["Blastocyst cavity", "Blastocoele"],
    keywords: [
      "fluid-filled cavity",
      "blastocyst anatomy",
      "cavitation",
      "expansion",
    ],
    relatedTerms: [
      "blastocyst",
      "trophectoderm",
      "inner-cell-mass",
      "blastocyst-expansion",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
  },
  {
    id: "zona-pellucida",
    term: "Zona Pellucida",
    abbreviation: "ZP",
    pronunciation: "ZOH-nuh peh-LOO-sih-duh",
    category: "embryology",
    beginnerDefinition:
      "A protective outer coating surrounding an egg cell and the early embryo before hatching.",
    scientificDefinition:
      "An extracellular glycoprotein matrix surrounding the mammalian oocyte and early preimplantation embryo. It participates in fertilization-related interactions and provides structural protection during early development.",
    aliases: ["ZP", "Zona"],
    keywords: [
      "outer coating",
      "glycoprotein",
      "egg protection",
      "hatching",
    ],
    relatedTerms: [
      "oocyte",
      "fertilization",
      "blastocyst",
      "hatching",
      "blastocyst-expansion",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
  {
    id: "blastocyst-expansion",
    term: "Blastocyst Expansion",
    category: "embryology",
    beginnerDefinition:
      "The enlargement of a blastocyst as fluid accumulates inside its cavity and its outer coating becomes thinner.",
    scientificDefinition:
      "A developmental process involving enlargement of the blastocoel through regulated fluid transport, accompanied by changes in trophectoderm organization and thinning of the zona pellucida. Expansion is one characteristic assessed in conventional blastocyst morphology grading.",
    aliases: ["Embryo expansion", "Expansion stage"],
    keywords: [
      "blastocoel",
      "expanded blastocyst",
      "morphology",
      "zona thinning",
    ],
    relatedTerms: [
      "blastocyst",
      "blastocoel",
      "zona-pellucida",
      "hatching",
      "embryo-grading",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
  },
  {
    id: "hatching",
    term: "Blastocyst Hatching",
    pronunciation: "HATCH-ing",
    category: "embryology",
    beginnerDefinition:
      "The process in which a blastocyst emerges from its surrounding zona pellucida before implantation can occur.",
    scientificDefinition:
      "The emergence of a blastocyst through an opening in the zona pellucida, facilitated by developmental changes involving expansion, mechanical forces and localized modification of the surrounding glycoprotein matrix.",
    aliases: ["Hatching", "Embryo hatching"],
    keywords: [
      "day 6",
      "zona pellucida",
      "expanded blastocyst",
      "implantation",
    ],
    relatedTerms: [
      "blastocyst",
      "zona-pellucida",
      "blastocyst-expansion",
      "implantation",
      "assisted-hatching",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
    featured: true,
  },
  {
    id: "fragmentation",
    term: "Embryo Fragmentation",
    category: "embryology",
    beginnerDefinition:
      "The presence of small pieces of cellular material between or around cells in an early embryo.",
    scientificDefinition:
      "A morphological observation involving cytoplasmic fragments, commonly lacking nuclei, associated with blastomeres during cleavage-stage development. Fragmentation may be considered alongside other characteristics during morphological assessment.",
    aliases: ["Cytoplasmic fragmentation", "Fragmentation"],
    keywords: [
      "cleavage-stage embryo",
      "cell fragments",
      "morphology",
      "embryo assessment",
    ],
    relatedTerms: [
      "blastomere",
      "cleavage",
      "embryo-morphology",
      "embryo-grading",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "ESHRE",
      url: "https://www.eshre.eu/",
    },
  },
  {
    id: "embryo-morphology",
    term: "Embryo Morphology",
    pronunciation: "mor-FOL-oh-jee",
    category: "embryology",
    beginnerDefinition:
      "The observable appearance and structural characteristics of a developing embryo.",
    scientificDefinition:
      "The assessment of visually observable embryonic characteristics, including developmental stage, cellular organization, fragmentation, blastocyst expansion and the appearance of the inner cell mass and trophectoderm. Morphology does not directly establish chromosomal status or guarantee reproductive outcomes.",
    aliases: ["Embryonic morphology", "Morphological characteristics"],
    keywords: [
      "embryo images",
      "visual assessment",
      "cell structure",
      "HERA",
      "classification",
    ],
    relatedTerms: [
      "embryo-grading",
      "blastocyst",
      "inner-cell-mass",
      "trophectoderm",
      "image-classification",
      "aneuploidy",
    ],
    learningPath: "/research",
    reference: {
      organization: "ESHRE",
      url: "https://www.eshre.eu/",
    },
    featured: true,
  },
  {
    id: "embryo-grading",
    term: "Embryo Grading",
    category: "embryology",
    beginnerDefinition:
      "A structured method of describing and categorizing embryos based on observable developmental characteristics.",
    scientificDefinition:
      "A morphological assessment process using defined criteria appropriate to the embryo's developmental stage. Blastocyst grading commonly considers expansion, inner cell mass appearance and trophectoderm appearance. Grading systems vary and do not independently determine genetic status or pregnancy outcomes.",
    aliases: ["Morphological grading", "Embryo quality assessment"],
    keywords: [
      "Gardner grading",
      "morphology",
      "blastocyst grading",
      "embryology laboratory",
      "HERA",
    ],
    relatedTerms: [
      "embryo-morphology",
      "gardner-grading",
      "blastocyst-expansion",
      "inner-cell-mass",
      "trophectoderm",
      "image-classification",
    ],
    learningPath: "/research",
    reference: {
      organization: "ESHRE",
      url: "https://www.eshre.eu/",
    },
    featured: true,
  },
  {
    id: "gardner-grading",
    term: "Gardner Grading System",
    category: "embryology",
    beginnerDefinition:
      "A commonly used blastocyst grading system that describes expansion and the appearance of two major cell populations.",
    scientificDefinition:
      "A morphological blastocyst assessment framework combining a numerical expansion stage, commonly ranging from 1 to 6, with letter-based assessments of the inner cell mass and trophectoderm, commonly A through C. Laboratory adaptations and interpretation may vary.",
    aliases: [
      "Gardner scale",
      "Gardner blastocyst grading",
      "Gardner and Schoolcraft grading",
    ],
    keywords: [
      "4AA",
      "3AB",
      "5BB",
      "expansion grade",
      "ICM grade",
      "TE grade",
    ],
    relatedTerms: [
      "embryo-grading",
      "embryo-morphology",
      "blastocyst-expansion",
      "inner-cell-mass",
      "trophectoderm",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "Gardner et al. (2000) — Fertility and Sterility",
      url: "https://pubmed.ncbi.nlm.nih.gov/10856474/",
    },
  },
  {
    id: "developmental-arrest",
    term: "Embryonic Developmental Arrest",
    category: "embryology",
    beginnerDefinition:
      "A situation in which an embryo stops progressing through its expected developmental stages.",
    scientificDefinition:
      "The cessation of observable embryonic developmental progression, potentially associated with genetic, cellular, metabolic or environmental factors. Developmental arrest is distinct from temporary developmental delay, and its underlying cause cannot necessarily be determined from morphology alone.",
    aliases: ["Embryo arrest", "Developmental arrest"],
    keywords: [
      "developmental progression",
      "cell division",
      "embryo culture",
      "developmental delay",
    ],
    relatedTerms: [
      "cleavage",
      "morula",
      "blastocyst",
      "embryo-morphology",
      "aneuploidy",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/",
    },
  },
];

// ==================================================
// CATEGORY 6 — IVF & TREATMENT
// ==================================================

export const ivfTerms: GlossaryTerm[] = [
  {
    id: "ivf",
    term: "In Vitro Fertilization",
    abbreviation: "IVF",
    pronunciation: "in VEE-troh",
    category: "ivf-treatment",
    beginnerDefinition:
      "A fertility treatment in which eggs are collected and fertilized with sperm in a laboratory. Resulting embryos may be transferred to the uterus or frozen for future use.",
    scientificDefinition:
      "An assisted reproductive procedure involving oocyte retrieval, extracorporeal fertilization, embryo culture and potential embryo transfer or cryopreservation. Fertilization may be performed through conventional insemination or intracytoplasmic sperm injection.",
    aliases: ["IVF", "In vitro fertilisation"],
    keywords: [
      "fertility treatment",
      "assisted reproduction",
      "laboratory fertilization",
      "embryo transfer",
    ],
    relatedTerms: [
      "art",
      "icsi",
      "ovarian-stimulation",
      "egg-retrieval",
      "embryo-culture",
      "embryo-transfer",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
    featured: true,
  },
  {
    id: "art",
    term: "Assisted Reproductive Technology",
    abbreviation: "ART",
    category: "ivf-treatment",
    beginnerDefinition:
      "A group of fertility procedures involving the handling of eggs or embryos outside the body to assist reproduction.",
    scientificDefinition:
      "A category of reproductive technologies involving the laboratory handling of human oocytes or embryos for reproductive purposes. Under the CDC definition, ART includes IVF and related procedures but excludes treatments involving only sperm handling, such as intrauterine insemination.",
    aliases: ["ART", "Assisted reproductive technologies"],
    keywords: [
      "fertility treatment",
      "IVF",
      "reproductive medicine",
      "laboratory procedures",
    ],
    relatedTerms: [
      "ivf",
      "icsi",
      "embryo-transfer",
      "cryopreservation",
      "pgt",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "Centers for Disease Control and Prevention",
      url: "https://www.cdc.gov/art/",
    },
    featured: true,
  },
  {
    id: "icsi",
    term: "Intracytoplasmic Sperm Injection",
    abbreviation: "ICSI",
    pronunciation: "in-truh-sy-toh-PLAZ-mik",
    category: "ivf-treatment",
    beginnerDefinition:
      "A laboratory fertilization technique in which a single sperm cell is injected directly into an egg cell.",
    scientificDefinition:
      "A micromanipulation technique involving the introduction of an individual spermatozoon into the cytoplasm of a mature oocyte using a specialized injection micropipette. ICSI facilitates fertilization but does not guarantee normal embryo development.",
    aliases: ["ICSI", "Sperm microinjection"],
    keywords: [
      "male infertility",
      "micromanipulation",
      "sperm injection",
      "laboratory fertilization",
    ],
    relatedTerms: [
      "ivf",
      "fertilization",
      "oocyte",
      "sperm",
      "pronucleus",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
    featured: true,
  },
  {
    id: "ovarian-stimulation",
    term: "Ovarian Stimulation",
    category: "ivf-treatment",
    beginnerDefinition:
      "The use of fertility medications to encourage ovarian follicles to develop during a treatment cycle.",
    scientificDefinition:
      "A medically supervised process using hormonal medications to promote follicular development. In IVF, controlled ovarian stimulation commonly aims to support the development of multiple follicles for oocyte retrieval, with monitoring of ovarian response.",
    aliases: [
      "Controlled ovarian stimulation",
      "COS",
      "Ovarian hyperstimulation",
    ],
    keywords: [
      "fertility medication",
      "follicle development",
      "gonadotropins",
      "IVF cycle",
    ],
    relatedTerms: [
      "fsh",
      "lh",
      "ovarian-follicle",
      "ovarian-reserve",
      "trigger-injection",
      "egg-retrieval",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
  },
  {
    id: "trigger-injection",
    term: "Trigger Injection",
    category: "ivf-treatment",
    beginnerDefinition:
      "A medication administered at a carefully planned time to promote the final maturation of egg cells before retrieval.",
    scientificDefinition:
      "A pharmacological intervention used to induce final oocyte maturation during an assisted reproductive treatment cycle. Depending on the treatment protocol, triggering may involve human chorionic gonadotropin, a GnRH agonist or a combination of agents.",
    aliases: [
      "Trigger shot",
      "Final maturation trigger",
      "Ovulation trigger",
    ],
    keywords: [
      "hCG",
      "GnRH agonist",
      "egg maturation",
      "IVF medication",
    ],
    relatedTerms: [
      "hcg",
      "gnrh",
      "lh",
      "ovarian-stimulation",
      "egg-retrieval",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
  },
  {
    id: "egg-retrieval",
    term: "Egg Retrieval",
    abbreviation: "OPU",
    category: "ivf-treatment",
    beginnerDefinition:
      "A medical procedure used to collect egg cells from ovarian follicles for fertility treatment or preservation.",
    scientificDefinition:
      "A clinical procedure involving aspiration of follicular fluid to recover cumulus-oocyte complexes, commonly performed using transvaginal ultrasound guidance following ovarian stimulation and final oocyte maturation.",
    aliases: [
      "Oocyte retrieval",
      "Ovum pick-up",
      "Follicular aspiration",
    ],
    keywords: [
      "egg collection",
      "ultrasound",
      "follicular fluid",
      "IVF procedure",
    ],
    relatedTerms: [
      "oocyte",
      "ovarian-follicle",
      "ovarian-stimulation",
      "trigger-injection",
      "ivf",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "Society for Assisted Reproductive Technology",
      url: "https://www.sart.org/",
    },
    featured: true,
  },
  {
    id: "embryo-culture",
    term: "Embryo Culture",
    category: "ivf-treatment",
    beginnerDefinition:
      "The process of maintaining developing embryos in a carefully controlled laboratory environment before transfer or freezing.",
    scientificDefinition:
      "The maintenance of preimplantation embryos in specialized culture media and controlled environmental conditions, including temperature, gas composition and pH, to support developmental progression outside the reproductive tract.",
    aliases: [
      "In vitro embryo culture",
      "Embryonic culture",
    ],
    keywords: [
      "embryology laboratory",
      "incubator",
      "culture medium",
      "blastocyst development",
    ],
    relatedTerms: [
      "ivf",
      "fertilization",
      "cleavage",
      "blastocyst",
      "embryo-grading",
      "developmental-arrest",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ESHRE",
      url: "https://www.eshre.eu/",
    },
  },
  {
    id: "embryo-transfer",
    term: "Embryo Transfer",
    abbreviation: "ET",
    category: "ivf-treatment",
    beginnerDefinition:
      "A procedure in which an embryo is placed into the uterus with the aim of achieving implantation and pregnancy.",
    scientificDefinition:
      "An assisted reproductive procedure involving placement of one or more embryos into the uterine cavity using a transfer catheter. Embryo transfer is distinct from implantation, which is a subsequent biological process that may or may not occur.",
    aliases: ["ET", "Uterine embryo transfer"],
    keywords: [
      "IVF procedure",
      "transfer catheter",
      "uterus",
      "implantation",
    ],
    relatedTerms: [
      "ivf",
      "implantation",
      "endometrium",
      "endometrial-receptivity",
      "frozen-embryo-transfer",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "Society for Assisted Reproductive Technology",
      url: "https://www.sart.org/",
    },
    featured: true,
  },
  {
    id: "frozen-embryo-transfer",
    term: "Frozen Embryo Transfer",
    abbreviation: "FET",
    category: "ivf-treatment",
    beginnerDefinition:
      "A fertility procedure in which a previously frozen embryo is warmed and transferred into the uterus.",
    scientificDefinition:
      "An embryo transfer procedure using an embryo that has undergone cryopreservation and subsequent warming. Endometrial preparation may involve a natural, modified natural or medication-supported treatment cycle.",
    aliases: [
      "FET",
      "Frozen-thawed embryo transfer",
      "Frozen-warmed embryo transfer",
    ],
    keywords: [
      "frozen embryo",
      "warming",
      "endometrial preparation",
      "IVF",
    ],
    relatedTerms: [
      "embryo-transfer",
      "cryopreservation",
      "vitrification",
      "endometrial-receptivity",
      "progesterone",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
  },
  {
    id: "cryopreservation",
    term: "Cryopreservation",
    pronunciation: "kry-oh-prez-er-VAY-shun",
    category: "ivf-treatment",
    beginnerDefinition:
      "The preservation of biological material, such as eggs, sperm or embryos, at extremely low temperatures for potential future use.",
    scientificDefinition:
      "A preservation process involving controlled exposure to low temperatures and, where appropriate, cryoprotective agents to minimize cellular damage and maintain biological material during long-term storage.",
    aliases: ["Cryogenic preservation", "Reproductive cell freezing"],
    keywords: [
      "egg freezing",
      "embryo freezing",
      "sperm freezing",
      "fertility preservation",
      "liquid nitrogen",
    ],
    relatedTerms: [
      "vitrification",
      "fertility-preservation",
      "oocyte",
      "blastocyst",
      "frozen-embryo-transfer",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
    featured: true,
  },
  {
    id: "vitrification",
    term: "Vitrification",
    pronunciation: "vit-rih-fih-KAY-shun",
    category: "ivf-treatment",
    beginnerDefinition:
      "A cryopreservation technique that uses rapid cooling and protective solutions to minimize damaging ice crystal formation.",
    scientificDefinition:
      "A cryopreservation method involving cryoprotective agents and rapid cooling to achieve a glass-like, noncrystalline state. Carefully controlled warming is also important for maintaining cellular integrity.",
    aliases: [
      "Ultrarapid cryopreservation",
      "Vitrification freezing",
    ],
    keywords: [
      "rapid cooling",
      "cryoprotectants",
      "ice crystals",
      "embryo freezing",
      "oocyte freezing",
    ],
    relatedTerms: [
      "cryopreservation",
      "oocyte",
      "blastocyst",
      "fertility-preservation",
      "frozen-embryo-transfer",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ESHRE",
      url: "https://www.eshre.eu/",
    },
  },
  {
    id: "fertility-preservation",
    term: "Fertility Preservation",
    category: "ivf-treatment",
    beginnerDefinition:
      "Medical approaches intended to preserve reproductive options for possible future use.",
    scientificDefinition:
      "A collection of reproductive medicine strategies that may include cryopreservation of oocytes, sperm, embryos or reproductive tissue. Approaches depend on individual clinical circumstances, and preservation does not guarantee a future pregnancy.",
    aliases: ["Reproductive preservation"],
    keywords: [
      "egg freezing",
      "sperm banking",
      "embryo freezing",
      "reproductive options",
      "oncofertility",
    ],
    relatedTerms: [
      "cryopreservation",
      "vitrification",
      "ovarian-reserve",
      "egg-retrieval",
      "ivf",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
  },
  {
    id: "pgt",
    term: "Preimplantation Genetic Testing",
    abbreviation: "PGT",
    category: "ivf-treatment",
    beginnerDefinition:
      "Laboratory testing of genetic material from embryos created through IVF before a possible embryo transfer.",
    scientificDefinition:
      "A group of genetic testing approaches applied to samples obtained from preimplantation embryos. Categories include PGT-A for aneuploidy, PGT-M for monogenic disorders and PGT-SR for structural chromosomal rearrangements. Testing has technical and biological limitations and does not guarantee a healthy pregnancy.",
    aliases: ["PGT", "Preimplantation genetic analysis"],
    keywords: [
      "genetic testing",
      "chromosomes",
      "embryo biopsy",
      "PGT-A",
      "PGT-M",
      "PGT-SR",
    ],
    relatedTerms: [
      "pgt-a",
      "embryo-biopsy",
      "chromosome",
      "aneuploidy",
      "ivf",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ASRM Reproductive Facts",
      url: "https://www.reproductivefacts.org/",
    },
    featured: true,
  },
  {
    id: "pgt-a",
    term: "Preimplantation Genetic Testing for Aneuploidy",
    abbreviation: "PGT-A",
    category: "ivf-treatment",
    beginnerDefinition:
      "A genetic screening approach that evaluates whether sampled embryo cells show an abnormal number of chromosomes.",
    scientificDefinition:
      "A preimplantation genetic testing approach that assesses chromosomal copy-number patterns in sampled embryonic cells, commonly obtained from the trophectoderm. Sampling limitations, mosaicism and technical uncertainty can affect interpretation, and results do not necessarily establish the chromosomal status of every embryonic cell.",
    aliases: [
      "PGT-A",
      "Preimplantation aneuploidy screening",
    ],
    keywords: [
      "chromosomal screening",
      "aneuploidy",
      "euploidy",
      "mosaicism",
      "genetic testing",
    ],
    relatedTerms: [
      "pgt",
      "aneuploidy",
      "euploidy",
      "mosaicism",
      "embryo-biopsy",
      "trophectoderm",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ASRM Practice Committee (2024)",
      url: "https://www.asrm.org/practice-guidance/practice-committee-documents/the-use-of-preimplantation-genetic-testing-for-aneuploidy-a-committee-opinion-2024",
    },
    featured: true,
  },
  {
    id: "embryo-biopsy",
    term: "Embryo Biopsy",
    pronunciation: "BY-op-see",
    category: "ivf-treatment",
    beginnerDefinition:
      "A specialized laboratory procedure in which a small sample of cells is collected from an embryo for genetic testing.",
    scientificDefinition:
      "A micromanipulation procedure used to obtain biological material for preimplantation genetic testing. Contemporary blastocyst-stage biopsy commonly involves sampling several trophectoderm cells while aiming to avoid disruption of the inner cell mass.",
    aliases: [
      "Blastocyst biopsy",
      "Trophectoderm biopsy",
    ],
    keywords: [
      "genetic testing",
      "cell sampling",
      "micromanipulation",
      "trophectoderm",
    ],
    relatedTerms: [
      "pgt",
      "pgt-a",
      "trophectoderm",
      "inner-cell-mass",
      "blastocyst",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "ESHRE",
      url: "https://www.eshre.eu/",
    },
  },
  {
    id: "assisted-hatching",
    term: "Assisted Hatching",
    abbreviation: "AH",
    category: "ivf-treatment",
    beginnerDefinition:
      "A laboratory technique that creates an opening in or thins part of the embryo's outer coating to assist its emergence.",
    scientificDefinition:
      "A micromanipulation technique involving modification of the zona pellucida through mechanical, chemical or laser-based methods. Evidence of clinical benefit varies, and assisted hatching is not established as beneficial for every IVF patient.",
    aliases: [
      "AH",
      "Laser-assisted hatching",
    ],
    keywords: [
      "zona pellucida",
      "laser",
      "embryo hatching",
      "IVF laboratory",
    ],
    relatedTerms: [
      "hatching",
      "zona-pellucida",
      "blastocyst",
      "implantation",
      "ivf",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "American Society for Reproductive Medicine",
      url: "https://www.asrm.org/",
    },
  },
];

// ==================================================
// CATEGORY 7 — GENETICS & CELL BIOLOGY
// ==================================================

export const geneticsTerms: GlossaryTerm[] = [
  {
    id: "dna",
    term: "Deoxyribonucleic Acid",
    abbreviation: "DNA",
    pronunciation: "dee-OK-see-ry-boh-noo-KLEE-ik",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "A molecule that carries genetic information used in the development, functioning and reproduction of living organisms.",
    scientificDefinition:
      "A nucleic acid composed of nucleotide sequences containing adenine, thymine, cytosine and guanine. DNA typically forms a double-helical structure and stores genetic information that can be replicated and expressed through cellular molecular processes.",
    aliases: ["DNA", "Genetic material"],
    keywords: [
      "genetics",
      "nucleotides",
      "double helix",
      "heredity",
      "genome",
    ],
    relatedTerms: [
      "gene",
      "chromosome",
      "nucleus",
      "mitosis",
      "meiosis",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/Deoxyribonucleic-Acid-DNA",
    },
    featured: true,
  },
  {
    id: "gene",
    term: "Gene",
    pronunciation: "JEEN",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "A segment of genetic information that contributes to biological functions and inherited characteristics.",
    scientificDefinition:
      "A genomic sequence whose expression produces a functional RNA molecule or, through RNA intermediates, a protein product. Gene activity is influenced by regulatory sequences, cellular context and molecular signaling.",
    aliases: ["Genetic unit"],
    keywords: [
      "inheritance",
      "DNA",
      "gene expression",
      "protein",
      "RNA",
    ],
    relatedTerms: [
      "dna",
      "chromosome",
      "nucleus",
      "cell-differentiation",
      "pgt",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/Gene",
    },
  },
  {
    id: "chromosome",
    term: "Chromosome",
    pronunciation: "KROH-muh-sohm",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "An organized structure containing DNA and associated proteins. Most human body cells contain 46 chromosomes arranged in 23 pairs.",
    scientificDefinition:
      "A cellular structure composed of DNA associated with proteins, including histones in eukaryotic nuclear chromosomes. Chromosomes organize genetic material and facilitate its replication, regulation and segregation during cell division.",
    aliases: ["Chromosomes"],
    keywords: [
      "DNA",
      "23 pairs",
      "46 chromosomes",
      "genetic information",
      "chromosomal inheritance",
    ],
    relatedTerms: [
      "dna",
      "gene",
      "nucleus",
      "aneuploidy",
      "euploidy",
      "meiosis",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/Chromosome",
    },
    featured: true,
  },
  {
    id: "nucleus",
    term: "Nucleus",
    pronunciation: "NOO-klee-us",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "A structure inside most human cells that contains the majority of the cell's genetic information.",
    scientificDefinition:
      "A membrane-bound organelle containing the nuclear genome of eukaryotic cells. The nucleus supports DNA replication, transcription, RNA processing and regulation of gene expression through organized molecular and structural mechanisms.",
    aliases: ["Cell nucleus", "Nuclei"],
    keywords: [
      "organelle",
      "DNA",
      "chromosomes",
      "nuclear envelope",
      "genetic material",
    ],
    relatedTerms: [
      "dna",
      "chromosome",
      "gene",
      "pronucleus",
      "mitosis",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/Nucleus",
    },
  },
  {
    id: "mitosis",
    term: "Mitosis",
    pronunciation: "my-TOH-sis",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "A process in which a cell divides its duplicated chromosomes between two daughter nuclei, usually followed by division into two cells.",
    scientificDefinition:
      "A form of eukaryotic nuclear division involving chromosome condensation, spindle-mediated alignment and segregation of sister chromatids. Mitosis generally preserves chromosome number and is commonly followed by cytokinesis.",
    aliases: ["Mitotic division"],
    keywords: [
      "cell division",
      "daughter cells",
      "chromosome segregation",
      "embryo development",
    ],
    relatedTerms: [
      "chromosome",
      "nucleus",
      "cleavage",
      "blastomere",
      "meiosis",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/Mitosis",
    },
    featured: true,
  },
  {
    id: "meiosis",
    term: "Meiosis",
    pronunciation: "my-OH-sis",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "A specialized form of cell division that reduces chromosome number and contributes to the formation of reproductive cells.",
    scientificDefinition:
      "A specialized division process involving one round of DNA replication followed by two successive nuclear divisions. Homologous chromosomes undergo pairing, recombination and segregation during meiosis I, while sister chromatids generally separate during meiosis II.",
    aliases: ["Meiotic division", "Reduction division"],
    keywords: [
      "gamete formation",
      "chromosome reduction",
      "genetic recombination",
      "egg",
      "sperm",
    ],
    relatedTerms: [
      "gamete",
      "oogenesis",
      "spermatogenesis",
      "haploidy",
      "chromosome",
      "aneuploidy",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/Meiosis",
    },
    featured: true,
  },
  {
    id: "haploidy",
    term: "Haploidy",
    pronunciation: "HAP-loy-dee",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "The condition of having one complete set of chromosomes. Human reproductive gametes normally contain 23 chromosomes.",
    scientificDefinition:
      "A chromosomal state characterized by a single complete chromosome complement, represented as n. In humans, normal haploid gametes contain 23 chromosomes and contribute one chromosome set during fertilization.",
    aliases: ["Haploid", "Haploid chromosome number"],
    keywords: [
      "n",
      "23 chromosomes",
      "gametes",
      "meiosis",
      "chromosome set",
    ],
    relatedTerms: [
      "diploidy",
      "gamete",
      "meiosis",
      "chromosome",
      "fertilization",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/haploid",
    },
  },
  {
    id: "diploidy",
    term: "Diploidy",
    pronunciation: "DIP-loy-dee",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "The condition of having two complete sets of chromosomes. Most human body cells normally contain 46 chromosomes.",
    scientificDefinition:
      "A chromosomal state characterized by two complete chromosome complements, represented as 2n. In typical human diploid cells, one chromosome set originates from each biological parent.",
    aliases: ["Diploid", "Diploid chromosome number"],
    keywords: [
      "2n",
      "46 chromosomes",
      "23 pairs",
      "chromosome complement",
      "somatic cells",
    ],
    relatedTerms: [
      "haploidy",
      "chromosome",
      "fertilization",
      "zygote",
      "euploidy",
    ],
    learningPath: "/fertility",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/Diploid",
    },
  },
  {
    id: "euploidy",
    term: "Euploidy",
    pronunciation: "YOO-ploy-dee",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "A chromosome condition involving complete chromosome sets. In IVF discussions, a euploid result generally indicates an expected chromosome copy-number pattern in the tested sample.",
    scientificDefinition:
      "A chromosomal state in which chromosome number corresponds to an exact multiple of the haploid complement. In human preimplantation genetic testing, a euploid classification generally refers to a copy-number profile consistent with the expected diploid complement within the limitations of the assay.",
    aliases: ["Euploid", "Euploid chromosome status"],
    keywords: [
      "chromosome number",
      "diploid",
      "PGT-A",
      "chromosomal assessment",
      "genetic screening",
    ],
    relatedTerms: [
      "aneuploidy",
      "diploidy",
      "chromosome",
      "pgt-a",
      "mosaicism",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "American Society for Reproductive Medicine",
      url: "https://www.asrm.org/",
    },
    featured: true,
  },
  {
    id: "aneuploidy",
    term: "Aneuploidy",
    pronunciation: "AN-yoo-ploy-dee",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "A chromosome condition in which one or more individual chromosomes are present in an extra or missing copy.",
    scientificDefinition:
      "A numerical chromosomal abnormality involving gain or loss of individual chromosomes rather than complete chromosome sets. Aneuploidy may arise through chromosome segregation errors during meiotic or mitotic divisions. It cannot be reliably established from embryo morphology alone.",
    aliases: [
      "Aneuploid",
      "Numerical chromosome abnormality",
    ],
    keywords: [
      "extra chromosome",
      "missing chromosome",
      "trisomy",
      "monosomy",
      "PGT-A",
    ],
    relatedTerms: [
      "chromosome",
      "euploidy",
      "meiosis",
      "mitosis",
      "mosaicism",
      "pgt-a",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/Aneuploidy",
    },
    featured: true,
  },
  {
    id: "mosaicism",
    term: "Mosaicism",
    pronunciation: "moh-ZAY-ih-siz-um",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "The presence of two or more genetically different cell populations originating from the same fertilized egg.",
    scientificDefinition:
      "A biological condition involving genetically distinct cell populations derived from a single zygote. Chromosomal mosaicism may arise through postzygotic chromosome segregation errors. In preimplantation genetic testing, an intermediate copy-number result may suggest mosaicism but can also reflect sampling or technical factors.",
    aliases: ["Genetic mosaicism", "Chromosomal mosaicism"],
    keywords: [
      "mixed cell populations",
      "chromosomal variation",
      "PGT-A",
      "embryo biopsy",
      "genetic heterogeneity",
    ],
    relatedTerms: [
      "aneuploidy",
      "euploidy",
      "mitosis",
      "pgt-a",
      "embryo-biopsy",
    ],
    learningPath: "/ivf",
    reference: {
      organization: "National Human Genome Research Institute",
      url: "https://www.genome.gov/genetics-glossary/Mosaicism",
    },
    featured: true,
  },
  {
    id: "cell-differentiation",
    term: "Cell Differentiation",
    pronunciation: "dif-er-en-shee-AY-shun",
    category: "genetics-cell-biology",
    beginnerDefinition:
      "The process through which cells develop specialized structures and functions.",
    scientificDefinition:
      "A regulated developmental process involving changes in gene expression, signaling pathways, chromatin organization and cellular behavior that establish specialized cell identities. During early embryonic development, differentiation contributes to the formation of distinct cellular lineages.",
    aliases: [
      "Cellular differentiation",
      "Cell specialization",
    ],
    keywords: [
      "cell lineage",
      "gene expression",
      "development",
      "specialized cells",
      "embryology",
    ],
    relatedTerms: [
      "gene",
      "blastomere",
      "morula",
      "blastocyst",
      "inner-cell-mass",
      "trophectoderm",
    ],
    learningPath: "/embryo-explorer",
    reference: {
      organization: "NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/",
    },
    featured: true,
  },
];

// ==================================================
// CATEGORY 8 — COMPUTATIONAL RESEARCH
// ==================================================

export const computationalTerms: GlossaryTerm[] = [
  {
    id: "machine-learning",
    term: "Machine Learning",
    abbreviation: "ML",
    category: "computational-research",
    beginnerDefinition:
      "A computational approach in which algorithms learn patterns from data to perform tasks such as classification or prediction.",
    scientificDefinition:
      "A field of computational science concerned with algorithms that learn statistical relationships from data and apply learned representations or decision functions to new observations. Generalization depends on data quality, experimental design and the characteristics of the evaluation population.",
    aliases: ["ML", "Statistical learning"],
    keywords: [
      "artificial intelligence",
      "training",
      "prediction",
      "classification",
      "algorithms",
    ],
    relatedTerms: [
      "deep-learning",
      "image-classification",
      "feature-extraction",
      "overfitting",
      "validation-set",
    ],
    learningPath: "/research",
    reference: {
      organization: "Google Machine Learning Education",
      url: "https://developers.google.com/machine-learning?hl=en",
    },
    featured: true,
  },
  {
    id: "deep-learning",
    term: "Deep Learning",
    abbreviation: "DL",
    category: "computational-research",
    beginnerDefinition:
      "A type of machine learning that uses neural networks with multiple layers to learn complex patterns from data.",
    scientificDefinition:
      "A machine learning approach based on multilayer neural network architectures that learn hierarchical or distributed representations through optimization. Deep learning models can process complex data modalities, including images, text and biological measurements.",
    aliases: ["DL", "Deep neural networks"],
    keywords: [
      "neural network",
      "representation learning",
      "artificial intelligence",
      "model training",
    ],
    relatedTerms: [
      "machine-learning",
      "vision-transformer",
      "feature-extraction",
      "computer-vision",
      "image-classification",
    ],
    learningPath: "/research",
    reference: {
      organization: "Deep Learning Textbook",
      url: "https://www.deeplearningbook.org/",
    },
  },
  {
    id: "computer-vision",
    term: "Computer Vision",
    abbreviation: "CV",
    category: "computational-research",
    beginnerDefinition:
      "A field of computing that develops methods for analyzing and interpreting images and videos.",
    scientificDefinition:
      "A computational discipline concerned with extracting, representing and interpreting information from visual data. Common tasks include image classification, object detection, segmentation, localization and visual representation learning.",
    aliases: ["CV", "Computational vision"],
    keywords: [
      "image analysis",
      "visual computing",
      "microscopy",
      "image processing",
      "medical imaging",
    ],
    relatedTerms: [
      "image-classification",
      "vision-transformer",
      "adaptive-localization",
      "feature-extraction",
      "deep-learning",
    ],
    learningPath: "/research",
    reference: {
      organization: "Stanford University CS231n",
      url: "https://cs231n.stanford.edu/",
    },
    featured: true,
  },
  {
    id: "image-classification",
    term: "Image Classification",
    category: "computational-research",
    beginnerDefinition:
      "A computational task in which a model assigns an image to one or more predefined categories.",
    scientificDefinition:
      "A supervised or otherwise learned visual recognition task involving the mapping of image representations to categorical outputs. Classification performance is evaluated against reference labels using metrics appropriate to the task and dataset.",
    aliases: [
      "Visual classification",
      "Image recognition",
    ],
    keywords: [
      "class labels",
      "prediction",
      "embryo images",
      "morphology classification",
      "HERA",
    ],
    relatedTerms: [
      "computer-vision",
      "machine-learning",
      "embryo-morphology",
      "feature-extraction",
      "accuracy",
      "confusion-matrix",
    ],
    learningPath: "/research",
    reference: {
      organization: "Stanford University CS231n",
      url: "https://cs231n.stanford.edu/",
    },
    featured: true,
  },
  {
    id: "vision-transformer",
    term: "Vision Transformer",
    abbreviation: "ViT",
    category: "computational-research",
    beginnerDefinition:
      "A neural network architecture that analyzes images using representations of image regions and attention mechanisms.",
    scientificDefinition:
      "A transformer-based visual architecture that commonly divides an image into patches, converts them into token embeddings and processes relationships among tokens through self-attention and feed-forward layers. Vision transformers can learn representations for downstream visual recognition tasks.",
    aliases: ["ViT", "Visual transformer"],
    keywords: [
      "DINOv2",
      "DINOv3",
      "self-attention",
      "image patches",
      "visual encoder",
      "embeddings",
    ],
    relatedTerms: [
      "deep-learning",
      "computer-vision",
      "feature-extraction",
      "feature-fusion",
      "image-classification",
    ],
    learningPath: "/research",
    reference: {
      organization: "Dosovitskiy et al. — Vision Transformer",
      url: "https://arxiv.org/abs/2010.11929",
    },
    featured: true,
  },
  {
    id: "feature-extraction",
    term: "Feature Extraction",
    category: "computational-research",
    beginnerDefinition:
      "The process of converting raw data, such as an image, into numerical representations that a computational model can analyze.",
    scientificDefinition:
      "A computational transformation that maps input data into a feature space intended to capture relevant statistical or structural information. Features may be manually designed or learned through pretrained or task-specific neural network encoders.",
    aliases: [
      "Representation extraction",
      "Visual feature extraction",
      "Embedding extraction",
    ],
    keywords: [
      "embeddings",
      "feature vectors",
      "DINOv2",
      "DINOv3",
      "encoder",
      "representation learning",
    ],
    relatedTerms: [
      "vision-transformer",
      "feature-fusion",
      "deep-learning",
      "adaptive-localization",
      "image-classification",
    ],
    learningPath: "/research",
    reference: {
      organization: "Oquab et al. — DINOv2",
      url: "https://arxiv.org/abs/2304.07193",
    },
    featured: true,
  },
  {
    id: "adaptive-localization",
    term: "Adaptive Localization",
    category: "computational-research",
    beginnerDefinition:
      "An image-processing approach that identifies a relevant region of an image and adjusts the selected region according to the image's characteristics.",
    scientificDefinition:
      "An image-dependent localization approach that estimates a region of interest using computational analysis of visual structures. In HERA, adaptive localization uses image-derived structural information to generate a regional view for feature extraction. The selected region is not equivalent to an independently validated biological segmentation.",
    aliases: [
      "Adaptive region localization",
      "Region-of-interest localization",
      "Adaptive cropping",
    ],
    keywords: [
      "ROI",
      "structure tensor",
      "regional image",
      "image cropping",
      "embryo localization",
      "HERA",
    ],
    relatedTerms: [
      "computer-vision",
      "feature-extraction",
      "feature-fusion",
      "embryo-morphology",
      "ablation-study",
    ],
    learningPath: "/research",
    reference: {
      organization: "HERA Scientific Research",
      url: "/research",
    },
    featured: true,
  },
  {
    id: "feature-fusion",
    term: "Feature Fusion",
    category: "computational-research",
    beginnerDefinition:
      "The process of combining information from multiple computational representations to support a model's prediction.",
    scientificDefinition:
      "A representation integration strategy that combines feature vectors or feature maps obtained from different inputs, encoders or processing branches. Fusion may involve concatenation, weighting, attention or learned projections. In HERA, global and localized regional image representations are combined for morphology classification.",
    aliases: [
      "Representation fusion",
      "Multibranch feature fusion",
      "Feature integration",
    ],
    keywords: [
      "global features",
      "regional features",
      "concatenation",
      "dual-view architecture",
      "hybrid model",
      "HERA",
    ],
    relatedTerms: [
      "feature-extraction",
      "adaptive-localization",
      "vision-transformer",
      "image-classification",
      "ablation-study",
    ],
    learningPath: "/research",
    reference: {
      organization: "HERA Scientific Research",
      url: "/research",
    },
    featured: true,
  },
  {
    id: "explainability",
    term: "Model Explainability",
    abbreviation: "XAI",
    category: "computational-research",
    beginnerDefinition:
      "Methods that help researchers investigate which information may influence a computational model's predictions.",
    scientificDefinition:
      "A collection of analytical approaches intended to characterize or communicate aspects of model behavior, including feature attribution, perturbation-based sensitivity analysis and interpretable representations. Explanations are method-dependent and do not necessarily establish biological causation or clinical validity.",
    aliases: [
      "Explainable artificial intelligence",
      "Explainable AI",
      "XAI",
      "Model interpretation",
    ],
    keywords: [
      "heatmap",
      "feature attribution",
      "interpretability",
      "model transparency",
      "sensitivity analysis",
      "HERA",
    ],
    relatedTerms: [
      "occlusion-sensitivity",
      "image-classification",
      "feature-extraction",
      "adaptive-localization",
      "machine-learning",
    ],
    learningPath: "/research",
    reference: {
      organization: "NIST — Four Principles of Explainable AI",
      url: "https://doi.org/10.6028/NIST.IR.8312",
    },
    featured: true,
  },
  {
    id: "occlusion-sensitivity",
    term: "Occlusion Sensitivity",
    category: "computational-research",
    beginnerDefinition:
      "A technique that covers or replaces small regions of an image and measures how the model's prediction changes.",
    scientificDefinition:
      "A perturbation-based model analysis method that systematically modifies selected input regions and measures resulting changes in a model output, such as a class logit or predicted probability. Occlusion sensitivity maps describe responses to the chosen perturbation procedure rather than independently established biological importance.",
    aliases: [
      "Occlusion analysis",
      "Occlusion sensitivity mapping",
      "Perturbation-based attribution",
    ],
    keywords: [
      "heatmap",
      "image masking",
      "perturbation",
      "model sensitivity",
      "deletion analysis",
      "HERA",
    ],
    relatedTerms: [
      "explainability",
      "image-classification",
      "computer-vision",
      "feature-fusion",
      "embryo-morphology",
    ],
    learningPath: "/research",
    reference: {
      organization: "Zeiler and Fergus — Visualizing and Understanding Convolutional Networks",
      url: "https://arxiv.org/abs/1311.2901",
    },
    featured: true,
  },
  {
    id: "confidence-calibration",
    term: "Confidence Calibration",
    category: "computational-research",
    beginnerDefinition:
      "The process of assessing or adjusting a model's confidence scores so that they better reflect how frequently its predictions are correct.",
    scientificDefinition:
      "The assessment or adjustment of probabilistic predictions to improve agreement between predicted probabilities and observed outcome frequencies. Calibration can be evaluated using reliability diagrams, expected calibration error and proper scoring rules. Calibration does not necessarily improve classification accuracy or guarantee reliable confidence estimates for every individual prediction.",
    aliases: [
      "Probability calibration",
      "Model calibration",
      "Predictive calibration",
    ],
    keywords: [
      "temperature scaling",
      "reliability diagram",
      "confidence score",
      "expected calibration error",
      "uncertainty",
      "HERA",
    ],
    relatedTerms: [
      "selective-classification",
      "accuracy",
      "image-classification",
      "validation-set",
      "test-set",
    ],
    learningPath: "/research",
    reference: {
      organization: "Guo et al. — On Calibration of Modern Neural Networks",
      url: "https://arxiv.org/abs/1706.04599",
    },
    featured: true,
  },
  {
    id: "selective-classification",
    term: "Selective Classification",
    category: "computational-research",
    beginnerDefinition:
      "A prediction approach in which a model retains some predictions and abstains from others according to a predefined decision rule.",
    scientificDefinition:
      "A classification framework incorporating a selection function that determines whether a model prediction is retained or deferred. Performance is characterized through the relationship between coverage and selective risk. In HERA, uncertainty-based deferral is evaluated as a research strategy rather than a deployed clinical review system.",
    aliases: [
      "Classification with abstention",
      "Selective prediction",
      "Reject-option classification",
      "Uncertainty-based deferral",
    ],
    keywords: [
      "abstention",
      "coverage",
      "selective risk",
      "uncertainty",
      "deferred predictions",
      "risk-coverage curve",
      "HERA",
    ],
    relatedTerms: [
      "confidence-calibration",
      "coverage",
      "selective-risk",
      "accuracy",
      "image-classification",
    ],
    learningPath: "/research",
    reference: {
      organization: "Geifman and El-Yaniv — Selective Classification for Deep Neural Networks",
      url: "https://arxiv.org/abs/1705.08500",
    },
    featured: true,
  },
];

// ==================================================
// CATEGORY 9 — RESEARCH & STATISTICS
// ==================================================

export const statisticsTerms: GlossaryTerm[] = [
  {
    id: "training-set",
    term: "Training Set",
    category: "research-statistics",
    beginnerDefinition:
      "The portion of a dataset used to teach a machine learning model to recognize patterns.",
    scientificDefinition:
      "A subset of observations used to estimate model parameters through an optimization or learning procedure. Data-dependent preprocessing transformations should also be fitted using appropriate training data to prevent information leakage from evaluation datasets.",
    aliases: [
      "Training data",
      "Training dataset",
      "Training split",
    ],
    keywords: [
      "model training",
      "optimization",
      "dataset split",
      "learning",
      "data leakage",
      "HERA",
    ],
    relatedTerms: [
      "validation-set",
      "test-set",
      "machine-learning",
      "overfitting",
      "feature-extraction",
    ],
    learningPath: "/research",
    reference: {
      organization: "Google Machine Learning Education",
      url: "https://developers.google.com/machine-learning?hl=en",
    },
    featured: true,
  },
  {
    id: "validation-set",
    term: "Validation Set",
    category: "research-statistics",
    beginnerDefinition:
      "A separate portion of a dataset used to evaluate and refine a model during its development.",
    scientificDefinition:
      "A subset of observations reserved for model development decisions, including architecture selection, hyperparameter tuning, checkpoint selection and other configuration choices. Repeated use of validation data may introduce selection bias, so validation performance should not be treated as independent final evaluation.",
    aliases: [
      "Validation data",
      "Validation dataset",
      "Validation split",
    ],
    keywords: [
      "model selection",
      "hyperparameters",
      "checkpoint selection",
      "experimental design",
      "calibration",
      "HERA",
    ],
    relatedTerms: [
      "training-set",
      "test-set",
      "overfitting",
      "ablation-study",
      "confidence-calibration",
    ],
    learningPath: "/research",
    reference: {
      organization: "Google Machine Learning Education",
      url: "https://developers.google.com/machine-learning?hl=en",
    },
    featured: true,
  },
  {
    id: "test-set",
    term: "Test Set",
    category: "research-statistics",
    beginnerDefinition:
      "A portion of a dataset reserved for evaluating a model after its development decisions have been completed.",
    scientificDefinition:
      "A held-out subset of observations intended to estimate the performance of a finalized model and evaluation procedure. Valid interpretation requires avoiding test-driven model selection and accounting for potential dependencies, dataset limitations and differences between evaluation and deployment populations.",
    aliases: [
      "Test data",
      "Testing dataset",
      "Held-out test set",
      "Test split",
    ],
    keywords: [
      "final evaluation",
      "held-out data",
      "generalization",
      "model performance",
      "experimental design",
      "HERA",
    ],
    relatedTerms: [
      "training-set",
      "validation-set",
      "accuracy",
      "confidence-interval",
      "confusion-matrix",
    ],
    learningPath: "/research",
    reference: {
      organization: "Google Machine Learning Education",
      url: "https://developers.google.com/machine-learning?hl=en",
    },
    featured: true,
  },
  {
    id: "overfitting",
    term: "Overfitting",
    category: "research-statistics",
    beginnerDefinition:
      "A situation in which a model learns patterns that are too specific to its training data and performs less effectively on new data.",
    scientificDefinition:
      "A generalization failure in which a learned model captures sample-specific variation, noise or incidental relationships that do not reliably extend to the target population. Overfitting may be investigated through held-out evaluation, learning curves and appropriate experimental controls.",
    aliases: ["Model overfitting"],
    keywords: [
      "generalization",
      "training accuracy",
      "validation accuracy",
      "regularization",
      "model complexity",
    ],
    relatedTerms: [
      "training-set",
      "validation-set",
      "test-set",
      "machine-learning",
      "deep-learning",
    ],
    learningPath: "/research",
    reference: {
      organization: "Google Machine Learning Education",
      url: "https://developers.google.com/machine-learning?hl=en",
    },
  },
  {
    id: "accuracy",
    term: "Classification Accuracy",
    category: "research-statistics",
    beginnerDefinition:
      "The proportion of predictions that match their reference labels.",
    scientificDefinition:
      "A classification performance metric calculated as the number of correctly classified observations divided by the total number of evaluated observations. Overall accuracy may obscure differences between classes, particularly in imbalanced datasets, and should be interpreted alongside complementary performance metrics.",
    aliases: [
      "Accuracy",
      "Overall accuracy",
      "Classification accuracy score",
    ],
    keywords: [
      "correct predictions",
      "performance metric",
      "classification",
      "balanced accuracy",
      "macro F1",
      "HERA",
    ],
    relatedTerms: [
      "image-classification",
      "confusion-matrix",
      "test-set",
      "confidence-interval",
      "selective-risk",
    ],
    learningPath: "/research",
    reference: {
      organization: "Scikit-learn Documentation",
      url: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.accuracy_score.html",
    },
    featured: true,
  },
  {
    id: "confusion-matrix",
    term: "Confusion Matrix",
    category: "research-statistics",
    beginnerDefinition:
      "A table showing how often a model predicts each category compared with the corresponding reference category.",
    scientificDefinition:
      "A contingency matrix summarizing classification outcomes across reference and predicted classes. Diagonal entries represent correct classifications, while off-diagonal entries represent classification errors. Matrix orientation should be explicitly identified when interpreting results.",
    aliases: [
      "Classification confusion matrix",
      "Classification error matrix",
    ],
    keywords: [
      "classification errors",
      "reference labels",
      "predicted labels",
      "class performance",
      "misclassification",
      "HERA",
    ],
    relatedTerms: [
      "accuracy",
      "image-classification",
      "test-set",
      "selective-risk",
      "embryo-grading",
    ],
    learningPath: "/research",
    reference: {
      organization: "Scikit-learn Documentation",
      url: "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html",
    },
    featured: true,
  },
  {
    id: "ablation-study",
    term: "Ablation Study",
    category: "research-statistics",
    beginnerDefinition:
      "An experiment that removes, replaces or changes parts of a computational system to investigate how those parts affect performance.",
    scientificDefinition:
      "A controlled experimental comparison designed to assess the contribution of individual model components, methodological choices or configurations. Meaningful interpretation requires consistent evaluation conditions and consideration of experimental variability, component interactions and model selection effects.",
    aliases: [
      "Ablation analysis",
      "Component ablation",
      "Architecture ablation",
    ],
    keywords: [
      "controlled experiment",
      "model comparison",
      "architecture",
      "experimental configuration",
      "random seeds",
      "HERA",
    ],
    relatedTerms: [
      "feature-fusion",
      "adaptive-localization",
      "validation-set",
      "accuracy",
      "confidence-interval",
    ],
    learningPath: "/research",
    reference: {
      organization: "HERA Scientific Research",
      url: "/research",
    },
    featured: true,
  },
  {
    id: "confidence-interval",
    term: "Confidence Interval",
    abbreviation: "CI",
    category: "research-statistics",
    beginnerDefinition:
      "A range calculated from observed data that helps communicate uncertainty around a statistical estimate.",
    scientificDefinition:
      "An interval constructed using a statistical procedure designed to contain a target population parameter at a specified long-run frequency under appropriate assumptions. A 95 percent confidence interval does not imply a 95 percent probability that a fixed parameter lies within one particular calculated interval. Bootstrap methods may estimate intervals through repeated resampling of observed data.",
    aliases: [
      "CI",
      "Statistical confidence interval",
    ],
    keywords: [
      "95 percent confidence interval",
      "bootstrap",
      "resampling",
      "statistical uncertainty",
      "sampling variability",
      "HERA",
    ],
    relatedTerms: [
      "accuracy",
      "test-set",
      "ablation-study",
      "coverage",
      "selective-risk",
    ],
    learningPath: "/research",
    reference: {
      organization: "NIST Engineering Statistics Handbook",
      url: "https://www.itl.nist.gov/div898/handbook/",
    },
    featured: true,
  },
  {
    id: "coverage",
    term: "Prediction Coverage",
    category: "research-statistics",
    beginnerDefinition:
      "The proportion of evaluated predictions that a selective classification system retains rather than defers.",
    scientificDefinition:
      "In selective classification, coverage is the fraction of evaluated observations accepted by the selection function. Empirical coverage is calculated as the number of retained predictions divided by the total number of evaluated observations. Coverage should be interpreted jointly with selective risk or selective accuracy.",
    aliases: [
      "Coverage",
      "Selective coverage",
      "Prediction retention rate",
    ],
    keywords: [
      "retained predictions",
      "deferred predictions",
      "abstention",
      "risk-coverage curve",
      "selective classification",
      "HERA",
    ],
    relatedTerms: [
      "selective-classification",
      "selective-risk",
      "accuracy",
      "confidence-calibration",
      "test-set",
    ],
    learningPath: "/research",
    reference: {
      organization: "Geifman and El-Yaniv — Selective Classification for Deep Neural Networks",
      url: "https://arxiv.org/abs/1705.08500",
    },
    featured: true,
  },
  {
    id: "selective-risk",
    term: "Selective Risk",
    category: "research-statistics",
    beginnerDefinition:
      "The error rate among predictions that a selective classification system chooses to retain.",
    scientificDefinition:
      "The expected prediction loss conditional on acceptance by a selective classification function. Under zero-one classification loss, empirical selective risk equals the number of incorrect retained predictions divided by the total number of retained predictions, or one minus selective accuracy. Selective risk is undefined when no predictions are retained.",
    aliases: [
      "Selective error rate",
      "Retained prediction error rate",
    ],
    keywords: [
      "selective accuracy",
      "classification error",
      "risk-coverage tradeoff",
      "AURC",
      "abstention",
      "HERA",
    ],
    relatedTerms: [
      "coverage",
      "selective-classification",
      "accuracy",
      "confidence-calibration",
      "confusion-matrix",
    ],
    learningPath: "/research",
    reference: {
      organization: "Geifman and El-Yaniv — Selective Classification for Deep Neural Networks",
      url: "https://arxiv.org/abs/1705.08500",
    },
    featured: true,
  },
];

// ==================================================
// UNIFIED GLOSSARY DATASET
// ==================================================

export const glossaryTerms: GlossaryTerm[] = [
  ...anatomyTerms,
  ...hormoneTerms,
  ...reproductiveHealthTerms,
  ...fertilityTerms,
  ...embryologyTerms,
  ...ivfTerms,
  ...geneticsTerms,
  ...computationalTerms,
  ...statisticsTerms,
].sort((a, b) => a.term.localeCompare(b.term, "en"));


// ==================================================
// FEATURED TERMINOLOGY
// ==================================================

export const featuredGlossaryTerms = glossaryTerms.filter(
  (term) => term.featured === true
);


// ==================================================
// GLOSSARY STATISTICS
// ==================================================

export const glossaryStatistics = {
  totalTerms: glossaryTerms.length,

  totalCategories: glossaryCategories.length,

  totalDefinitions: glossaryTerms.length * 2,

  featuredTerms: featuredGlossaryTerms.length,

  totalReferenceOrganizations: new Set(
    glossaryTerms.map((term) => term.reference.organization)
  ).size,

  totalRelatedConnections: glossaryTerms.reduce(
    (total, term) => total + term.relatedTerms.length,
    0
  ),
};


// ==================================================
// CATEGORY STATISTICS
// ==================================================

export const glossaryCategoryStatistics = glossaryCategories.map(
  (category) => ({
    ...category,

    termCount: glossaryTerms.filter(
      (term) => term.category === category.id
    ).length,

    featuredCount: glossaryTerms.filter(
      (term) =>
        term.category === category.id &&
        term.featured === true
    ).length,
  })
);


// ==================================================
// ALPHABETICAL NAVIGATION
// ==================================================

export const glossaryAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const availableGlossaryLetters = glossaryAlphabet.filter(
  (letter) =>
    glossaryTerms.some(
      (term) => term.term.charAt(0).toUpperCase() === letter
    )
);


// ==================================================
// TERM LOOKUP INDEX
// ==================================================

const glossaryTermIndex = new Map<string, GlossaryTerm>(
  glossaryTerms.map((term) => [term.id, term])
);

export function getGlossaryTermById(
  id: string
): GlossaryTerm | undefined {
  return glossaryTermIndex.get(id);
}


// ==================================================
// CATEGORY LOOKUP
// ==================================================

export function getGlossaryCategory(
  categoryId: GlossaryCategory
) {
  return glossaryCategories.find(
    (category) => category.id === categoryId
  );
}


// ==================================================
// TERMS BY CATEGORY
// ==================================================

export function getGlossaryTermsByCategory(
  categoryId: GlossaryCategory
): GlossaryTerm[] {
  return glossaryTerms.filter(
    (term) => term.category === categoryId
  );
}


// ==================================================
// TERMS BY LETTER
// ==================================================

export function getGlossaryTermsByLetter(
  letter: string
): GlossaryTerm[] {
  const normalizedLetter = letter.trim().toUpperCase();

  return glossaryTerms.filter(
    (term) =>
      term.term.charAt(0).toUpperCase() === normalizedLetter
  );
}


// ==================================================
// RELATED TERMINOLOGY
// ==================================================

export function getRelatedGlossaryTerms(
  termId: string
): GlossaryTerm[] {
  const term = getGlossaryTermById(termId);

  if (!term) {
    return [];
  }

  return term.relatedTerms
    .map((relatedId) => getGlossaryTermById(relatedId))
    .filter(
      (relatedTerm): relatedTerm is GlossaryTerm =>
        relatedTerm !== undefined &&
        relatedTerm.id !== termId
    );
}


// ==================================================
// SEARCH NORMALIZATION
// ==================================================

function normalizeGlossaryText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}


// ==================================================
// SEARCH INDEX
// ==================================================

const glossarySearchIndex = glossaryTerms.map((term) => {
  const category = getGlossaryCategory(term.category);

  return {
    term,

    normalizedTerm: normalizeGlossaryText(term.term),

    normalizedAbbreviation: normalizeGlossaryText(
      term.abbreviation ?? ""
    ),

    normalizedAliases: term.aliases.map(
      normalizeGlossaryText
    ),

    searchableText: normalizeGlossaryText(
      [
        term.term,
        term.abbreviation ?? "",
        term.pronunciation ?? "",
        term.beginnerDefinition,
        term.scientificDefinition,
        category?.label ?? "",
        ...term.aliases,
        ...term.keywords,
      ].join(" ")
    ),
  };
});


// ==================================================
// SEARCH AND FILTER OPTIONS
// ==================================================

export interface GlossarySearchOptions {
  query?: string;
  category?: GlossaryCategory | "all";
  letter?: string;
  featuredOnly?: boolean;
}


// ==================================================
// SEARCH AND FILTER ENGINE
// ==================================================

export function searchGlossaryTerms(
  options: GlossarySearchOptions = {}
): GlossaryTerm[] {
  const {
    query = "",
    category = "all",
    letter = "all",
    featuredOnly = false,
  } = options;

  const normalizedQuery = normalizeGlossaryText(query);

  const queryTokens = normalizedQuery
    .split(" ")
    .filter(Boolean);

  const normalizedLetter = letter.trim().toUpperCase();

  const matchingEntries = glossarySearchIndex.filter(
    (entry) => {
      const term = entry.term;

      const matchesCategory =
        category === "all" ||
        term.category === category;

      const matchesLetter =
        normalizedLetter === "ALL" ||
        term.term.charAt(0).toUpperCase() === normalizedLetter;

      const matchesFeatured =
        !featuredOnly || term.featured === true;

      const matchesQuery =
        queryTokens.length === 0 ||
        queryTokens.every((token) =>
          entry.searchableText.includes(token)
        );

      return (
        matchesCategory &&
        matchesLetter &&
        matchesFeatured &&
        matchesQuery
      );
    }
  );

  if (!normalizedQuery) {
    return matchingEntries.map((entry) => entry.term);
  }

  return matchingEntries
    .map((entry) => {
      let score = 0;

      if (entry.normalizedTerm === normalizedQuery) {
        score += 100;
      }

      if (
        entry.normalizedAbbreviation === normalizedQuery
      ) {
        score += 100;
      }

      if (
        entry.normalizedAliases.includes(normalizedQuery)
      ) {
        score += 80;
      }

      if (
        entry.normalizedTerm.startsWith(normalizedQuery)
      ) {
        score += 40;
      }

      if (
        entry.normalizedTerm.includes(normalizedQuery)
      ) {
        score += 25;
      }

      if (
        entry.normalizedAliases.some((alias) =>
          alias.includes(normalizedQuery)
        )
      ) {
        score += 20;
      }

      if (
        entry.searchableText.includes(normalizedQuery)
      ) {
        score += 10;
      }

      return {
        term: entry.term,
        score,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.term.term.localeCompare(b.term.term, "en")
    )
    .map((entry) => entry.term);
}


// ==================================================
// ALPHABETICAL GROUPING
// ==================================================

export function groupGlossaryTermsByLetter(
  terms: GlossaryTerm[] = glossaryTerms
) {
  return glossaryAlphabet
    .map((letter) => ({
      letter,

      terms: terms
        .filter(
          (term) =>
            term.term.charAt(0).toUpperCase() === letter
        )
        .sort((a, b) =>
          a.term.localeCompare(b.term, "en")
        ),
    }))
    .filter((group) => group.terms.length > 0);
}


// ==================================================
// EDUCATIONAL DISCLAIMER
// ==================================================

export const glossaryDisclaimer =
  "The HERA Scientific Glossary is designed for educational and research literacy purposes. Definitions provide general scientific information and are not intended to diagnose medical conditions, recommend individual treatments or replace professional healthcare guidance. Scientific terminology and clinical practices may evolve as new evidence becomes available.";
