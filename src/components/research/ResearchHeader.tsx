
import { ArrowRight, Microscope, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const sections = [
  { label: 'Overview', id: 'overview' },
  { label: 'Dataset', id: 'dataset' },
  { label: 'Architecture', id: 'architecture' },
  { label: 'Performance', id: 'performance' },
  { label: 'Ablations', id: 'ablations' },
  { label: 'Calibration', id: 'calibration' },
  { label: 'Uncertainty', id: 'uncertainty' },
  { label: 'Explainability', id: 'explainability' },
  { label: 'Statistics', id: 'bootstrap' },
  { label: 'Documentation', id: 'documentation' },
  { label: 'Limitations', id: 'limitations' },
]

export default function ResearchHeader() {
  return (
    <section className="border-b border-white/10 bg-gradient-to-br from-[#211b30] via-[#171522] to-[#18282c]">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-20">

        <div className="mb-4 inline-flex md:mb-6 items-center gap-2 rounded-full border border-[#b9a5d8]/30 bg-[#b9a5d8]/10 px-4 py-2 text-sm text-[#b9a5d8]">
          <Microscope size={17} />
          HERA Scientific Research
        </div>

        <div className="grid items-center gap-7 md:gap-12 lg:grid-cols-[1.6fr_1fr]">

          <div>
            <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-white md:text-7xl">
              The science behind
              <span className="block text-[#b9a5d8]">
                HERA.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base md:mt-6 md:text-lg leading-relaxed text-[#b8b1c4]">
              An explainable, uncertainty-aware computational
              framework for human embryo morphology classification,
              designed to identify when predictions should be
              deferred rather than forcing a classification.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 md:mt-8">
              <a
                href="#overview"
                className="inline-flex items-center justify-center gap-2 rounded-xl sm:justify-start bg-[#b9a5d8] px-6 py-3 font-medium text-[#171522] transition hover:bg-[#d1bfea]"
              >
                Explore the evidence
                <ArrowRight size={18} />
              </a>

              <Link
                to="/studio"
                className="rounded-xl border border-white/20 px-6 py-3 text-center text-white sm:text-left transition hover:bg-white/10"
              >
                Research Studio
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#211e2d]/80 p-5 md:p-8">
            <ShieldCheck
              size={36}
              className="mb-5 text-[#83c5b9]"
            />

            <h2 className="text-xl font-semibold text-white">
              Evidence-driven research
            </h2>

            <div className="mt-6 space-y-4 text-sm text-[#b8b1c4]">
              {[
                'Held-out test evaluation',
                'Multi-seed architecture comparisons',
                'Uncertainty-aware classification',
                'Model sensitivity analysis',
                'Bootstrap confidence intervals',
                'Transparent scientific limitations',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#83c5b9]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

        </div>

        <nav
          aria-label="Research sections"
          className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3 md:mt-12"
        >
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-lg border border-white/10 bg-white/5 px-2 py-3 text-center text-sm sm:px-4 sm:py-2 sm:text-left text-[#b8b1c4] transition hover:border-[#b9a5d8] hover:text-white"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <p className="mt-6 text-xs leading-relaxed text-[#b8b1c4]">
          Research use only. HERA does not predict implantation,
          pregnancy, live birth or clinical embryo suitability.
        </p>

      </div>
    </section>
  )
}
