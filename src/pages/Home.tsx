
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowRight,
  HeartPulse,
  Microscope,
  Calculator,
  Dna,
  ScanEye,
  ShieldCheck,
  ChartNoAxesCombined,
  BookOpen,
} from 'lucide-react'

const topics = [
  {
    title: "Women's Health",
    description:
      'Explore reproductive health, fertility conditions, hormonal health, and reproductive aging.',
    path: '/womens-health',
    linkText: "Explore Women's Health",
    icon: HeartPulse,
    color: '#f3e4eb',
  },
  {
    title: 'Fertility Science',
    description:
      'Understand fertilization, early embryo development, and the biology behind reproduction.',
    path: '/fertility',
    linkText: "Explore Fertility Science",
    icon: Dna,
    color: '#eae3f4',
  },
  {
    title: 'Understanding IVF',
    description:
      'Explore the IVF journey, from initial fertility testing to embryo transfer.',
    path: '/ivf',
    linkText: "Understand IVF",
    icon: Microscope,
    color: '#e4efed',
  },
  {
    title: 'IVF Cost & Accessibility',
    description:
      'Understand treatment expenses, insurance considerations, and financial barriers.',
    path: '/ivf-costs',
    linkText: "Explore IVF Costs",
    icon: Calculator,
    color: '#f4ebdc',
  },
]

const statistics = [
  { value: '2,440', label: 'Embryo images studied' },
  { value: '220', label: 'Experimental run records' },
  { value: '9', label: 'Ablation studies' },
  { value: '80.84%', label: 'Selective test accuracy at 45.63% coverage' },
]

export default function Home() {
  return (
    <main>

      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#faf8f5] via-[#f4edf5] to-[#e8dced]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 md:min-h-[650px] md:gap-12 md:py-24 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 md:mb-7 inline-flex rounded-full border border-[#d8c3d9] bg-white/60 px-4 py-2 text-xs font-semibold tracking-widest text-[#805b7b]">
              REPRODUCTIVE HEALTH · SCIENCE · INNOVATION
            </div>

            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-[#59354e] md:text-7xl">
              The future of fertility begins with understanding.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 md:mt-7 md:text-lg md:leading-8 text-[#766475]">
              HERA brings together reproductive health education,
              fertility science, and experimental embryo morphology research
              to advance a more informed and human-centered
              future for reproductive healthcare.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-9 md:gap-4">
              <Link
                to="/studio"
                className="flex items-center justify-center gap-3 rounded-full bg-[#59354e] px-5 py-3 md:px-7 md:py-4 font-semibold text-white transition hover:bg-[#754d69]"
              >
                Explore HERA Research <ArrowRight size={19} />
              </Link>

              <Link
                to="/ivf"
                className="rounded-full border border-[#bda4b9] px-5 py-3 text-center md:px-7 md:py-4 font-semibold text-[#59354e] transition hover:bg-white"
              >
                Understand IVF
              </Link>
              <Link
                to="/embryo-explorer"
                className="rounded-full border border-[#bda4b9] px-5 py-3 text-center md:px-7 md:py-4 font-semibold text-[#59354e] transition hover:bg-white"
              >
                Explore embryos in 3D
              </Link>
            </div>
          </motion.div>

          {/* TEMPORARY HERO GRAPHIC */}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative flex min-h-[290px] items-center justify-center md:min-h-[420px]"
          >
            <div className="absolute h-56 w-56 rounded-full md:h-80 md:w-80 bg-[#d7bedf] blur-3xl opacity-60" />

            <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/80 bg-gradient-to-br from-white/70 to-[#d9c3e4] shadow-2xl md:h-96 md:w-96">
              <div className="flex h-[80%] w-[80%] items-center justify-center rounded-full border border-white bg-white/30">
                <Dna
                  size={150}
                  strokeWidth={0.8}
                  className="h-24 w-24 text-[#805b7b] md:h-[150px] md:w-[150px]"
                />
              </div>
            </div>

            <div className="absolute bottom-0 right-0 max-w-full rounded-2xl md:bottom-5 border border-white bg-white/90 p-3 shadow-lg md:p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#527f78]" size={30} />
                <div>
                  <p className="text-sm font-semibold text-[#59354e]">
                    Human-centered research
                  </p>
                  <p className="text-xs text-[#806d7c]">
                    Intelligence with uncertainty awareness
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RESEARCH STATISTICS */}

      <section className="border-y border-[#e9e0e7] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8 md:py-12">
          <div className="grid grid-cols-2 gap-4 md:gap-8 lg:grid-cols-4">
            {statistics.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-semibold text-[#59354e] md:text-4xl">
                  {stat.value}
                </div>
                <p className="mt-2 text-sm text-[#806d7c]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-[#806d7c]">
            Selective accuracy measured on retained predictions
            at 45.63% coverage of the held-out test dataset.
            Research results only. Run records may include shared baselines across studies.
          </p>
        </div>
      </section>

      {/* EDUCATION CENTER */}

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-24">
        <div className="mb-8 max-w-3xl md:mb-14">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#80516d]">
            KNOWLEDGE EMPOWERS
          </p>

          <h2 className="text-3xl font-semibold text-[#59354e] md:text-5xl">
            Understand reproductive health.
          </h2>

          <p className="mt-5 text-lg leading-8 text-[#766475]">
            Reproductive healthcare begins with access to
            understandable scientific information. Explore
            fertility, reproductive biology, treatment options,
            and the financial challenges surrounding IVF.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <motion.div
              key={topic.title}
              whileHover={{ y: -6 }}
              className="flex flex-col rounded-3xl border border-[#e9e0e7] bg-white p-7 shadow-sm"
            >
              <div
                style={{ backgroundColor: topic.color }}
                className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl"
              >
                <topic.icon size={30} className="text-[#59354e]" />
              </div>

              <h3 className="text-xl font-semibold text-[#59354e]">
                {topic.title}
              </h3>

              <p className="mb-7 mt-4 flex-1 text-sm leading-7 text-[#766475]">
                {topic.description}
              </p>

              <Link
                to={topic.path}
                className="flex items-center gap-2 text-sm font-semibold text-[#59354e]"
              >
                {topic.linkText} <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* RESEARCH SECTION */}

      <section className="bg-[#302633] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 md:gap-14 px-6 py-12 md:py-24 lg:grid-cols-2">

          <div>
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#c6a9c8]">
              OUR FLAGSHIP RESEARCH
            </p>

            <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
              Intelligence that knows when to ask for help.
            </h2>

            <p className="mt-6 text-lg leading-8 text-[#d4c5d2]">
              HERA investigates hybrid visual representations
              for embryo morphology assessment, with an
              emphasis on uncertainty estimation, explainability,
              and uncertainty-based deferral.
            </p>

            <Link
              to="/research"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-[#59354e]"
            >
              Explore the research <ArrowRight size={19} />
            </Link>
          </div>

          <div className="grid gap-4">
            {[
              {
                icon: ScanEye,
                title: 'Experimental Morphology Classification',
                text: 'Global and localized visual representations.',
              },
              {
                icon: ShieldCheck,
                title: 'Uncertainty-Aware Deferral',
                text: 'Deferring uncertain predictions for potential human review.',
              },
              {
                icon: ChartNoAxesCombined,
                title: 'Scientific Explainability',
                text: 'Investigating model sensitivity to image regions.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 md:gap-5 md:p-6"
              >
                <item.icon size={32} className="shrink-0 text-[#c6a9c8]" />

                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#d4c5d2]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION SECTION */}

      <section className="mx-auto max-w-4xl px-6 py-12 md:py-24 text-center">
        <BookOpen size={40} className="mx-auto mb-7 text-[#986681]" />

        <h2 className="text-3xl font-semibold text-[#59354e] md:text-4xl">
          Science with a human purpose.
        </h2>

        <p className="mt-7 text-lg leading-9 text-[#766475]">
          HERA is built around the belief that advances in
          reproductive science should be understandable,
          transparent, and centered on people. Our mission
          combines scientific research with education about
          fertility, women's health, and reproductive
          healthcare accessibility.
        </p>
      </section>

    </main>
  )
}
