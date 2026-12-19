
import {
  ArrowRight,
  Microscope,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Database,
  ScanEye,
  Layers,
  FlaskConical,
  Brain,
  ChartNoAxesCombined,
  UserRound,
  Heart,
  Code,
  GraduationCap,
  ExternalLink,
  LockKeyhole,
  FileCheck,
  Scale,
  Eye,
  Info,
  Globe,
  Users,
  FileText,
  Target,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const researchMilestones = [
  {
    number: "01",
    icon: Database,
    title: "Building the Research Foundation",
    description:
      "Prepared a dataset of 2,440 embryo images across five morphology classes, establishing separate training, validation and held-out testing partitions.",
    achievement: "2,440 research images",
  },
  {
    number: "02",
    icon: ScanEye,
    title: "Developing Adaptive Localization",
    description:
      "Developed a structure-aware localization method to identify informative embryo regions while reducing irrelevant surrounding image content.",
    achievement: "72.62% mean image area retained",
  },
  {
    number: "03",
    icon: Layers,
    title: "Designing the HERA Architecture",
    description:
      "Integrated global and regional visual representations using complementary foundation models and a dual-branch feature fusion architecture.",
    achievement: "Global and regional feature integration",
  },
  {
    number: "04",
    icon: FlaskConical,
    title: "Systematic Scientific Experimentation",
    description:
      "Investigated feature fusion, localization, encoder selection, regularization and architectural configurations through controlled comparative experiments.",
    achievement: "9 studies · 220 experimental run records",
  },
  {
    number: "05",
    icon: Brain,
    title: "Introducing Explainability and Uncertainty",
    description:
      "Investigated model sensitivity, calibration and uncertainty-based deferral to better understand predictions and identify cases where the model should abstain.",
    achievement: "25 class-balanced explainability examples",
  },
  {
    number: "06",
    icon: ChartNoAxesCombined,
    title: "Evaluating the Frozen Research System",
    description:
      "Evaluated the finalized system on held-out test images and quantified sampling uncertainty through paired image-level bootstrap analysis.",
    achievement: "366 test images · 10,000 bootstrap resamples",
  },
];

const ethicsPrinciples = [
  {
    icon: FileCheck,
    title: "Scientific Integrity",
    description:
      "Research findings are presented alongside their experimental methodology, evaluation metrics, statistical uncertainty and limitations.",
    commitments: [
      "Separate training, validation and testing partitions",
      "Controlled comparative experiments",
      "Transparent reporting of favorable and unfavorable findings",
      "Statistical evaluation of research outcomes",
    ],
    background: "#e8dced",
    color: "#59354e",
  },
  {
    icon: LockKeyhole,
    title: "Data Privacy",
    description:
      "HERA prioritizes responsible handling of research data and separates public educational content from restricted research assets.",
    commitments: [
      "No patient image uploads on the public platform",
      "No public access to the private research image library",
      "Public reporting focused on research statistics",
      "Respect for dataset access and redistribution requirements",
    ],
    background: "#e4e9e2",
    color: "#49624f",
  },
  {
    icon: Scale,
    title: "Responsible Use",
    description:
      "Computational predictions must be interpreted within the scope of their scientific evaluation and should not replace professional medical judgment.",
    commitments: [
      "Research and educational use only",
      "No autonomous clinical decision-making",
      "No prediction of pregnancy or implantation outcomes",
      "Recognition of uncertainty and model limitations",
    ],
    background: "#f3e4eb",
    color: "#79546f",
  },
  {
    icon: Eye,
    title: "Research Transparency",
    description:
      "HERA communicates how its research system was developed, evaluated and interpreted while distinguishing established findings from future research goals.",
    commitments: [
      "Documented research methodology",
      "Explainability and uncertainty analysis",
      "Accessible scientific findings",
      "Clear communication of unresolved limitations",
    ],
    background: "#eee7dc",
    color: "#756044",
  },
];

const futureObjectives = [
  {
    number: "01",
    icon: Globe,
    title: "External Dataset Validation",
    category: "Scientific Validation",
    description:
      "Evaluate HERA using independent embryo image datasets to investigate generalizability across imaging environments, acquisition conditions and morphology grading protocols.",
    goals: [
      "Independent dataset evaluation",
      "Cross-dataset generalizability",
      "Robustness to imaging variation",
    ],
  },
  {
    number: "02",
    icon: Users,
    title: "Expert-Guided Evaluation",
    category: "Interdisciplinary Research",
    description:
      "Seek evaluation from qualified embryologists and reproductive science researchers to investigate the relevance of localization, morphology predictions and computational explanations.",
    goals: [
      "Independent expert assessment",
      "Localization quality evaluation",
      "Interpretation of model explanations",
    ],
  },
  {
    number: "03",
    icon: Brain,
    title: "Advanced Uncertainty Research",
    category: "Computational Innovation",
    description:
      "Investigate approaches to uncertainty estimation, selective classification and robustness, with particular attention to challenging morphology classes and unfamiliar image distributions.",
    goals: [
      "Class-specific uncertainty analysis",
      "Distribution shift detection",
      "Improved selective classification",
    ],
  },
  {
    number: "04",
    icon: FileText,
    title: "Scientific Dissemination",
    category: "Research Communication",
    description:
      "Prepare research findings for scientific communication, peer evaluation and potential publication while maintaining responsible data-sharing practices.",
    goals: [
      "Research manuscript development",
      "Scientific presentations",
      "Reproducibility documentation",
    ],
  },
  {
    number: "05",
    icon: BookOpen,
    title: "Expanded Fertility Education",
    category: "Educational Impact",
    description:
      "Continue developing accessible educational resources that help learners understand reproductive biology, fertility treatment and the science of embryo development.",
    goals: [
      "Expanded interactive learning modules",
      "Accessible scientific explanations",
      "Evidence-informed educational resources",
    ],
  },
  {
    number: "06",
    icon: ShieldCheck,
    title: "Responsible Research Development",
    category: "Ethics and Responsibility",
    description:
      "Continue strengthening research documentation, privacy safeguards and responsible-use boundaries as HERA evolves.",
    goals: [
      "Research privacy safeguards",
      "Transparent limitations reporting",
      "Responsible technology evaluation",
    ],
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">

      {/* About Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#302633] via-[#493348] to-[#65465f] text-white">

        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#c8a9d0]/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-[#e8b8c9]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:py-28">

          <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">

            {/* Hero content */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-[#f0dff2]">
                <Sparkles size={16} />
                About HERA
              </div>

              <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Advancing reproductive science through{" "}
                <span className="text-[#e6c9e7]">
                  research and education.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#e7dce8] sm:text-lg">
                HERA brings together computational research,
                reproductive health education and responsible
                technology to make fertility science more
                understandable, accessible and transparent.
              </p>

              <p className="mt-4 max-w-2xl leading-relaxed text-[#e7dce8]">
                Built on the belief that scientific innovation
                should be accompanied by education, rigorous
                evaluation and an understanding of its limitations.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <Link
                  to="/research"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ead8ed] px-6 py-3.5 font-medium text-[#493348] transition-colors hover:bg-white"
                >
                  Explore our research
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="#mission"
                  className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 font-medium text-white transition-colors hover:bg-white/10"
                >
                  Discover our mission
                </a>

              </div>
            </div>

            {/* Research initiative card */}
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm sm:p-8">

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c9e7]">
                The HERA Initiative
              </p>

              <h2 className="mt-3 text-2xl font-semibold">
                Three pillars. One purpose.
              </h2>

              <div className="mt-8 space-y-6">

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white/10 p-3">
                    <Microscope size={24} className="text-[#ead8ed]" />
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      Scientific Research
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#e7dce8]">
                      Investigating explainable and uncertainty-aware
                      embryo morphology classification.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white/10 p-3">
                    <BookOpen size={24} className="text-[#ead8ed]" />
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      Accessible Education
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#e7dce8]">
                      Making reproductive biology and fertility
                      science easier to understand.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white/10 p-3">
                    <ShieldCheck size={24} className="text-[#ead8ed]" />
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      Responsible Innovation
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#e7dce8]">
                      Prioritizing transparency, privacy,
                      scientific limitations and responsible use.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Mission and Vision */}
      <section
        id="mission"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8 sm:py-24"
      >
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#79546f]">
            Our Purpose
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
            Science with purpose.
            <br />
            Innovation with responsibility.
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#766475] sm:text-lg">
            HERA is founded on the belief that advances in
            reproductive science should be accompanied by
            accessible education, scientific transparency
            and responsible technological development.
          </p>

        </div>

        {/* Three mission pillars */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">

          {/* Scientific Research */}
          <article className="rounded-3xl border border-[#e5dce5] bg-white p-7 shadow-sm">

            <div className="inline-flex rounded-2xl bg-[#e8dced] p-4">
              <Microscope
                size={28}
                className="text-[#59354e]"
              />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#79546f]">
              Pillar 01
            </p>

            <h3 className="mt-2 text-xl font-semibold text-[#302633]">
              Advance Scientific Research
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#766475]">
              Investigate computational approaches to embryo
              morphology classification through rigorous
              experimentation, explainability and
              uncertainty-aware evaluation.
            </p>

            <Link
              to="/research"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#79546f] hover:underline"
            >
              Explore the science
              <ArrowRight size={16} />
            </Link>

          </article>

          {/* Accessible Education */}
          <article className="rounded-3xl border border-[#e5dce5] bg-white p-7 shadow-sm">

            <div className="inline-flex rounded-2xl bg-[#f3e4eb] p-4">
              <BookOpen
                size={28}
                className="text-[#59354e]"
              />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#79546f]">
              Pillar 02
            </p>

            <h3 className="mt-2 text-xl font-semibold text-[#302633]">
              Empower Through Fertility Education
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#766475]">
              Make reproductive biology, embryo development
              and fertility treatment more understandable
              through interactive educational experiences
              and accessible scientific explanations.
            </p>

            <Link
              to="/fertility"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#79546f] hover:underline"
            >
              Discover fertility science
              <ArrowRight size={16} />
            </Link>

          </article>

          {/* Responsible Innovation */}
          <article className="rounded-3xl border border-[#e5dce5] bg-white p-7 shadow-sm">

            <div className="inline-flex rounded-2xl bg-[#e4e9e2] p-4">
              <ShieldCheck
                size={28}
                className="text-[#49624f]"
              />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#79546f]">
              Pillar 03
            </p>

            <h3 className="mt-2 text-xl font-semibold text-[#302633]">
              Champion Responsible Innovation
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#766475]">
              Promote transparency, research integrity,
              privacy and the recognition of uncertainty
              and limitations in computational
              reproductive science.
            </p>

            <Link
              to="/studio"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#79546f] hover:underline"
            >
              Explore Research Studio
              <ArrowRight size={16} />
            </Link>

          </article>

        </div>

        {/* Vision statement */}
        <div className="mt-12 rounded-3xl border border-[#e5dce5] bg-gradient-to-br from-[#f1e7f2] to-[#f8edf0] p-8 sm:p-12">

          <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">

            <div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[#59354e]">
                <Sparkles size={16} />
                Looking Forward
              </div>

              <h3 className="mt-5 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
                Our vision
              </h3>

            </div>

            <div>

              <p className="text-lg leading-relaxed text-[#493348] sm:text-xl">
                A future in which reproductive science is
                more accessible, computational research is
                more transparent, and technological
                innovation is guided by scientific evidence
                and human understanding.
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#766475]">
                HERA represents a research and educational
                initiative, not a clinical diagnostic system
                or a replacement for professional medical care.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Research Journey */}
      <section
        id="research-journey"
        className="border-y border-[#e5dce5] bg-[#f4eff5]"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24">

          {/* Section heading */}
          <div className="mx-auto max-w-3xl text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#79546f]">
              Our Research Journey
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
              From scientific inquiry to responsible innovation.
            </h2>

            <p className="mt-5 leading-relaxed text-[#766475] sm:text-lg">
              HERA evolved through a structured research process
              involving data preparation, architectural development,
              systematic experimentation and independent held-out
              evaluation.
            </p>

          </div>

          {/* Research statistics */}
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">

            {[
              { value: "2,440", label: "Research Images" },
              { value: "220", label: "Experimental Run Records" },
              { value: "9", label: "Ablation Studies" },
              { value: "10,000", label: "Bootstrap Resamples" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#e5dce5] bg-white p-5 text-center shadow-sm sm:p-7"
              >
                <p className="text-2xl font-semibold tracking-tight text-[#59354e] sm:text-4xl">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-[#766475]">
                  {stat.label}
                </p>
              </div>
            ))}

          </div>

          {/* Research timeline */}
          <div className="relative mx-auto mt-16 max-w-5xl">

            {/* Timeline connector */}
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-6 top-8 w-px bg-[#d4c1d8] sm:left-8"
            />

            <div className="space-y-6">

              {researchMilestones.map((milestone) => {
                const Icon = milestone.icon;

                return (
                  <article
                    key={milestone.number}
                    className="relative flex items-start gap-4 sm:gap-8"
                  >

                    {/* Timeline icon */}
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#d4c1d8] bg-[#e8dced] shadow-sm sm:h-16 sm:w-16">
                      <Icon
                        size={24}
                        className="text-[#59354e]"
                      />
                    </div>

                    {/* Milestone content */}
                    <div className="min-w-0 flex-1 rounded-2xl border border-[#e5dce5] bg-white p-5 shadow-sm sm:p-7">

                      <p className="text-xs font-semibold uppercase tracking-widest text-[#79546f]">
                        Research Stage {milestone.number}
                      </p>

                      <h3 className="mt-2 text-lg font-semibold text-[#302633] sm:text-xl">
                        {milestone.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#766475] sm:text-base">
                        {milestone.description}
                      </p>

                      <div className="mt-4 inline-flex max-w-full rounded-lg bg-[#f1e7f2] px-3 py-2 text-xs font-medium leading-relaxed text-[#59354e] sm:text-sm">
                        {milestone.achievement}
                      </div>

                    </div>

                  </article>
                );
              })}

            </div>

          </div>

          {/* Research outcome */}
          <div className="mt-14 rounded-3xl bg-gradient-to-br from-[#302633] to-[#59354e] p-8 text-white sm:p-12">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c9e7]">
              Research Outcome
            </p>

            <h3 className="mt-4 max-w-3xl text-2xl font-semibold leading-tight sm:text-3xl">
              Understanding not only how a model predicts,
              but also when it should abstain.
            </h3>

            <p className="mt-5 max-w-3xl leading-relaxed text-[#e7dce8]">
              HERA investigates whether uncertainty-aware
              classification can improve the reliability of
              retained predictions while identifying uncertain
              cases. Its findings contribute to computational
              embryo morphology research and do not establish
              clinical effectiveness or predict pregnancy outcomes.
            </p>

            <Link
              to="/research"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#ead8ed] px-6 py-3.5 text-sm font-semibold text-[#493348] transition-colors hover:bg-white"
            >
              Explore the scientific findings
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </section>

      {/* Researcher Profile */}
      <section
        id="researcher"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8 sm:py-24"
      >

        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#79546f]">
            Behind the Research
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
            Meet the researcher
          </h2>

          <p className="mt-5 leading-relaxed text-[#766475] sm:text-lg">
            Driven by scientific curiosity and a commitment
            to advancing reproductive health research
            through interdisciplinary innovation.
          </p>

        </div>

        {/* Researcher profile card */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#e5dce5] bg-white shadow-sm">

          <div className="grid lg:grid-cols-[0.75fr_1.25fr]">

            {/* Profile identity */}
            <div className="flex flex-col items-center justify-center bg-gradient-to-br from-[#302633] via-[#493348] to-[#65465f] p-8 text-center text-white sm:p-12">

              {/* Researcher initials */}
              <div className="flex h-32 w-32 items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-lg sm:h-40 sm:w-40">

                <span className="text-5xl font-light tracking-wider text-[#ead8ed]">
                  AG
                </span>

              </div>

              <h3 className="mt-6 text-2xl font-semibold sm:text-3xl">
                Anvita Gandhari
              </h3>

              <p className="mt-2 text-[#e6c9e7]">
                Creator & Student Researcher
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-[#f0dff2]">
                <UserRound size={16} />
                HERA Research Initiative
              </div>

              <a
                href="https://github.com/InquisitiveMind27/HERA"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <Code size={18} />
                Research Repository
                <ExternalLink size={14} />
              </a>

            </div>

            {/* Researcher biography */}
            <div className="p-7 sm:p-10 lg:p-12">

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#79546f]">
                Researcher & Developer
              </p>

              <h3 className="mt-4 text-2xl font-semibold leading-tight text-[#302633] sm:text-3xl">
                At the intersection of computer science,
                reproductive biology and women's health.
              </h3>

              <p className="mt-6 leading-relaxed text-[#766475]">
                Anvita Gandhari is a student researcher
                interested in the intersection of computational
                science, biomedical research and healthcare
                innovation. Her work explores how emerging
                technologies can contribute to scientific
                understanding and address meaningful
                challenges in reproductive health.
              </p>

              <p className="mt-4 leading-relaxed text-[#766475]">
                Through HERA, she investigates explainable
                and uncertainty-aware approaches to embryo
                morphology classification, with an emphasis
                on rigorous evaluation, transparency and
                the responsible interpretation of
                computational predictions.
              </p>

              <p className="mt-4 leading-relaxed text-[#766475]">
                Beyond computational research, HERA reflects
                her commitment to making reproductive science
                more accessible through interactive education,
                scientific visualization and approachable
                explanations of fertility and embryo development.
              </p>

              {/* Research interests */}
              <div className="mt-8 border-t border-[#e5dce5] pt-6">

                <h4 className="text-sm font-semibold text-[#302633]">
                  Research Interests
                </h4>

                <div className="mt-4 flex flex-wrap gap-2">

                  {[
                    "Computational Biology",
                    "Computer Vision",
                    "Reproductive Science",
                    "Women's Health",
                    "Explainable AI",
                    "Responsible Technology",
                  ].map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-[#e5dce5] bg-[#f4eff5] px-3 py-2 text-xs font-medium text-[#59354e] sm:text-sm"
                    >
                      {interest}
                    </span>
                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Research motivation cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">

          <article className="rounded-2xl border border-[#e5dce5] bg-white p-6">

            <div className="inline-flex rounded-xl bg-[#f3e4eb] p-3">
              <Heart size={24} className="text-[#79546f]" />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-[#302633]">
              Women's Health
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#766475]">
              Contributing to research and education that
              bring greater attention to reproductive
              health and fertility science.
            </p>

          </article>

          <article className="rounded-2xl border border-[#e5dce5] bg-white p-6">

            <div className="inline-flex rounded-xl bg-[#e8dced] p-3">
              <Code size={24} className="text-[#59354e]" />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-[#302633]">
              Computational Innovation
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#766475]">
              Exploring how computational methods can
              support scientific discovery through
              transparent and rigorous experimentation.
            </p>

          </article>

          <article className="rounded-2xl border border-[#e5dce5] bg-white p-6">

            <div className="inline-flex rounded-xl bg-[#e4e9e2] p-3">
              <GraduationCap
                size={24}
                className="text-[#49624f]"
              />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-[#302633]">
              Science Education
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#766475]">
              Transforming complex scientific concepts
              into accessible learning experiences
              that encourage curiosity and understanding.
            </p>

          </article>

        </div>

      </section>

      {/* Ethics and Transparency */}
      <section
        id="ethics"
        className="scroll-mt-24 border-y border-[#e5dce5] bg-[#f4eff5]"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24">

          {/* Section heading */}
          <div className="mx-auto max-w-3xl text-center">

            <div className="mx-auto inline-flex rounded-2xl bg-[#e8dced] p-4">
              <ShieldCheck
                size={32}
                className="text-[#59354e]"
              />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#79546f]">
              Ethics & Transparency
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
              Responsibility at every stage of research.
            </h2>

            <p className="mt-5 leading-relaxed text-[#766475] sm:text-lg">
              Scientific progress must be accompanied by
              responsible research practices, respect for
              privacy and transparent communication of
              both capabilities and limitations.
            </p>

          </div>

          {/* Ethics principles */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {ethicsPrinciples.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  key={principle.title}
                  className="rounded-3xl border border-[#e5dce5] bg-white p-7 shadow-sm sm:p-9"
                >

                  <div
                    className="inline-flex rounded-2xl p-4"
                    style={{
                      backgroundColor: principle.background,
                      color: principle.color,
                    }}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-[#302633] sm:text-2xl">
                    {principle.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#766475] sm:text-base">
                    {principle.description}
                  </p>

                  <div className="mt-6 border-t border-[#e5dce5] pt-5">

                    <p className="text-xs font-semibold uppercase tracking-widest text-[#79546f]">
                      Our Commitments
                    </p>

                    <ul className="mt-4 space-y-3">

                      {principle.commitments.map((commitment) => (
                        <li
                          key={commitment}
                          className="flex items-start gap-3"
                        >

                          <ShieldCheck
                            size={17}
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-[#49624f]"
                          />

                          <span className="text-sm leading-relaxed text-[#493348]">
                            {commitment}
                          </span>

                        </li>
                      ))}

                    </ul>

                  </div>

                </article>
              );
            })}

          </div>

          {/* Research boundaries */}
          <div className="mt-12 rounded-3xl border border-[#d4c1d8] bg-white p-7 sm:p-10">

            <div className="flex items-start gap-4">

              <div className="shrink-0 rounded-xl bg-[#e8dced] p-3">
                <Info
                  size={24}
                  className="text-[#59354e]"
                />
              </div>

              <div>

                <p className="text-xs font-semibold uppercase tracking-widest text-[#79546f]">
                  Understanding the Boundaries
                </p>

                <h3 className="mt-2 text-xl font-semibold text-[#302633] sm:text-2xl">
                  What HERA is — and what it is not.
                </h3>

              </div>

            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">

              {/* What HERA is */}
              <div className="rounded-2xl bg-[#edf1eb] p-6">

                <h4 className="font-semibold text-[#49624f]">
                  What HERA Is
                </h4>

                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-[#354b3a]">

                  <li>
                    A computational research initiative
                    investigating embryo morphology classification.
                  </li>

                  <li>
                    An educational platform for reproductive
                    biology and fertility science.
                  </li>

                  <li>
                    An exploration of explainability,
                    uncertainty and selective classification.
                  </li>

                  <li>
                    A foundation for further scientific
                    investigation and external evaluation.
                  </li>

                </ul>

              </div>

              {/* What HERA is not */}
              <div className="rounded-2xl bg-[#f6e9ee] p-6">

                <h4 className="font-semibold text-[#79546f]">
                  What HERA Is Not
                </h4>

                <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-[#59354e]">

                  <li>
                    A clinically validated diagnostic or
                    medical decision-making system.
                  </li>

                  <li>
                    A replacement for embryologists,
                    fertility specialists or medical professionals.
                  </li>

                  <li>
                    A predictor of embryo implantation,
                    pregnancy or live birth outcomes.
                  </li>

                  <li>
                    A platform for uploading or evaluating
                    personal medical images.
                  </li>

                </ul>

              </div>

            </div>

          </div>

          {/* Scientific limitations */}
          <div className="mt-8 rounded-3xl bg-gradient-to-br from-[#302633] to-[#59354e] p-8 text-white sm:p-12">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c9e7]">
              Scientific Accountability
            </p>

            <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">
              Transparency includes acknowledging limitations.
            </h3>

            <p className="mt-5 max-w-4xl leading-relaxed text-[#e7dce8]">
              HERA has been evaluated using held-out images
              from its research dataset. External clinical
              validation has not been established, and
              patient-level independence between dataset
              partitions could not be verified.
            </p>

            <p className="mt-4 max-w-4xl leading-relaxed text-[#e7dce8]">
              Uncertainty-based deferral improves accuracy
              among retained predictions at the cost of
              reduced coverage. Explainability analyses
              describe computational sensitivity and do
              not establish biological causality.
            </p>

            <Link
              to="/research#limitations"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#ead8ed] px-6 py-3.5 text-sm font-semibold text-[#493348] transition-colors hover:bg-white"
            >
              Explore the research limitations
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </section>

      {/* Future Research Roadmap */}
      <section
        id="future"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8 sm:py-24"
      >

        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex rounded-2xl bg-[#e8dced] p-4">
            <Target
              size={32}
              className="text-[#59354e]"
            />
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#79546f]">
            Looking Ahead
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
            The future of HERA.
          </h2>

          <p className="mt-5 leading-relaxed text-[#766475] sm:text-lg">
            HERA represents a foundation for continued
            scientific investigation, interdisciplinary
            collaboration and accessible reproductive
            science education.
          </p>

        </div>

        {/* Current research foundation */}
        <div className="mt-12 rounded-3xl border border-[#dce5da] bg-[#edf1eb] p-7 sm:p-10">

          <div className="flex items-start gap-4">

            <div className="shrink-0 rounded-xl bg-white p-3">
              <CheckCircle2
                size={26}
                className="text-[#49624f]"
              />
            </div>

            <div>

              <p className="text-xs font-semibold uppercase tracking-widest text-[#49624f]">
                Established Research Foundation
              </p>

              <h3 className="mt-2 text-xl font-semibold text-[#302633] sm:text-2xl">
                Building on completed scientific work.
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#354b3a] sm:text-base">
                The current HERA research system includes
                adaptive localization, dual-branch feature
                integration, systematic ablation studies,
                held-out testing, explainability analysis
                and uncertainty-aware classification.
              </p>

            </div>

          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {[
              "Dataset preparation and partitioning",
              "Architecture development",
              "Systematic ablation experiments",
              "Held-out test evaluation",
              "Explainability and uncertainty analysis",
              "Bootstrap statistical evaluation",
            ].map((achievement) => (
              <div
                key={achievement}
                className="flex items-start gap-3 rounded-xl border border-[#dce5da] bg-white/80 p-4"
              >

                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#49624f]"
                />

                <span className="text-sm leading-relaxed text-[#354b3a]">
                  {achievement}
                </span>

              </div>
            ))}

          </div>

        </div>

        {/* Future objectives heading */}
        <div className="mt-16">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#79546f]">
            Future Research Directions
          </p>

          <h3 className="mt-3 text-2xl font-semibold text-[#302633] sm:text-3xl">
            Six pathways for continued development.
          </h3>

          <p className="mt-4 max-w-3xl leading-relaxed text-[#766475]">
            These objectives represent proposed directions
            for future research and educational development,
            rather than completed studies or established
            clinical capabilities.
          </p>

        </div>

        {/* Future research cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {futureObjectives.map((objective) => {
            const Icon = objective.icon;

            return (
              <article
                key={objective.number}
                className="flex h-full flex-col rounded-3xl border border-[#e5dce5] bg-white p-7 shadow-sm"
              >

                <div className="flex items-center justify-between">

                  <div className="rounded-2xl bg-[#e8dced] p-4">
                    <Icon
                      size={26}
                      className="text-[#59354e]"
                    />
                  </div>

                  <span className="text-sm font-semibold text-[#79546f]">
                    {objective.number}
                  </span>

                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#79546f]">
                  {objective.category}
                </p>

                <h4 className="mt-2 text-xl font-semibold text-[#302633]">
                  {objective.title}
                </h4>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#766475]">
                  {objective.description}
                </p>

                <div className="mt-6 border-t border-[#e5dce5] pt-5">

                  <p className="text-xs font-semibold uppercase tracking-widest text-[#79546f]">
                    Research Objectives
                  </p>

                  <ul className="mt-4 space-y-3">

                    {objective.goals.map((goal) => (
                      <li
                        key={goal}
                        className="flex items-start gap-3"
                      >

                        <Target
                          size={15}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-[#79546f]"
                        />

                        <span className="text-sm leading-relaxed text-[#493348]">
                          {goal}
                        </span>

                      </li>
                    ))}

                  </ul>

                </div>

              </article>
            );
          })}

        </div>

        {/* Roadmap clarification */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#e5dce5] bg-[#f4eff5] p-5">

          <Info
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-[#79546f]"
          />

          <p className="text-sm leading-relaxed text-[#766475]">
            Future research objectives are subject to dataset
            availability, appropriate permissions, expert
            participation and scientific evaluation. No
            clinical deployment, regulatory approval or
            external validation is implied by this roadmap.
          </p>

        </div>

      </section>

      {/* Closing About HERA Call to Action */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#302633] via-[#493348] to-[#65465f] text-white">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#c8a9d0]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-6 py-16 text-center sm:px-8 sm:py-24">

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-[#f0dff2]">
            <Sparkles size={16} />
            Discover HERA
          </div>

          <h2 className="mx-auto mt-6 max-w-4xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Advancing science.
            <br />
            <span className="text-[#e6c9e7]">
              Empowering understanding.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-[#e7dce8] sm:text-lg">
            Explore the research, discover the science of
            reproductive health and experience interactive
            learning through the HERA platform.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">

            <Link
              to="/research"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ead8ed] px-6 py-3.5 font-medium text-[#493348] transition-colors hover:bg-white"
            >
              <Microscope size={18} />
              Scientific Research
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/embryo-explorer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-medium text-white transition-colors hover:bg-white/10"
            >
              <Layers size={18} />
              3D Embryo Explorer
            </Link>

            <Link
              to="/fertility"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-medium text-white transition-colors hover:bg-white/10"
            >
              <BookOpen size={18} />
              Fertility Education
            </Link>

          </div>

          <p className="mx-auto mt-8 max-w-2xl text-xs leading-relaxed text-[#e7dce8]">
            HERA is a research and educational initiative.
            Its content and computational findings are not
            intended for clinical decision-making or as
            a substitute for professional medical advice.
          </p>

        </div>

      </section>

    </main>
  );
}
