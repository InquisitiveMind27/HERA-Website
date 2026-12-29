
import { ArrowRight, Code, ShieldCheck } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import ExtendedResearch from '../components/research/ExtendedResearch'

import ResearchHeader from '../components/research/ResearchHeader'
import ResearchOverview from '../components/research/ResearchOverview'
import DatasetExplorer from '../components/research/DatasetExplorer'
import ArchitectureExplorer from '../components/research/ArchitectureExplorer'
import TestPerformance from '../components/research/TestPerformance'
import AblationExplorer from '../components/research/AblationExplorer'
import CalibrationDashboard from '../components/research/CalibrationDashboard'
import UncertaintyDashboard from '../components/research/UncertaintyDashboard'
import ExplainabilityDashboard from '../components/research/ExplainabilityDashboard'
import BootstrapDashboard from '../components/research/BootstrapDashboard'
import DocumentationDashboard from '../components/research/DocumentationDashboard'

import { researchLimitations } from '../data/researchMetrics'


const additionalLimitations = [
  'Patient-level independence between dataset splits could not be verified.',
  'Class-specific classification and deferral performance vary substantially.',
  'Explainability maps demonstrate model sensitivity rather than biological causality.',
  'Localization containment was assessed through preliminary visual review rather than independent expert annotation.',
  'Calibration improvements on the held-out test set were statistically inconclusive.',
]

function OriginalResearch() {
  return (
    <main className="min-h-screen bg-[#171522] text-white">

      <ResearchHeader />

      <div className="mx-auto max-w-7xl min-w-0 space-y-12 px-4 py-10 md:space-y-20 md:px-6 md:py-16">

        <ResearchOverview />

        <div className="border-t border-white/10" />

        <DatasetExplorer />

        <div className="border-t border-white/10" />

        <ArchitectureExplorer />

        <div className="border-t border-white/10" />

        <TestPerformance />

        <div className="border-t border-white/10" />

        <AblationExplorer />

        <div className="border-t border-white/10" />

        <CalibrationDashboard />

        <div className="border-t border-white/10" />

        <UncertaintyDashboard />

        <div className="border-t border-white/10" />

        <ExplainabilityDashboard />

        <div className="border-t border-white/10" />

        <BootstrapDashboard />

        <div className="border-t border-white/10" />

        <DocumentationDashboard />

        <div className="border-t border-white/10" />

        <section
          id="limitations"
          className="scroll-mt-28"
        >

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#b9a5d8]">
            Scientific transparency
          </p>

          <h2 className="text-3xl font-semibold text-white">
            Limitations and responsible research
          </h2>

          <p className="mt-3 max-w-3xl leading-relaxed text-[#b8b1c4]">
            HERA is a research framework. Its findings must be
            interpreted within the limitations of the dataset,
            experimental methodology and evaluation design.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">

            {[
              ...researchLimitations,
              ...additionalLimitations,
            ].map((limitation) => (
              <div
                key={limitation}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#211e2d] p-4 md:p-5"
              >
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-[#83c5b9]"
                />

                <p className="text-sm leading-relaxed text-[#b8b1c4]">
                  {limitation}
                </p>
              </div>
            ))}

          </div>

        </section>

        <section className="rounded-3xl border border-[#b9a5d8]/20 bg-gradient-to-br from-[#30283e] to-[#211e2d] p-5 sm:p-8 md:p-12">

          <p className="text-xs uppercase tracking-widest text-[#b9a5d8]">
            Continue exploring
          </p>

          <h2 className="mt-3 text-3xl font-semibold text-white">
            From scientific evidence to research demonstration.
          </h2>

          <p className="mt-4 max-w-2xl leading-relaxed text-[#b8b1c4]">
            Explore the HERA Research Studio or review the
            public research documentation and aggregate results.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">

            <Link
              to="/studio"
              className="inline-flex items-center justify-center gap-2 rounded-xl sm:justify-start bg-[#b9a5d8] px-6 py-3 font-medium text-[#171522]"
            >
              Research Studio
              <ArrowRight size={18} />
            </Link>

            <a
              href="https://github.com/InquisitiveMind27/HERA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl sm:justify-start border border-white/20 px-6 py-3 text-white transition hover:bg-white/10"
            >
              <Code size={18} />
              Research repository
            </a>

          </div>

        </section>

      </div>

    </main>
  )
}


export default function ScientificResearch() {
  const [params] = useSearchParams()
  const extended = params.get('view') === 'extended'

  const active = 'border-[#b9a5d8] bg-[#b9a5d8]/10 text-[#b9a5d8]'
  const inactive = 'border-transparent text-[#b8b1c4] hover:text-white'

  return (
    <div className="min-h-screen bg-[#171522] text-white">
      <nav
        aria-label="Research sections"
        className="border-b border-white/10 bg-[#211e2d]"
      >
        <div className="mx-auto flex max-w-7xl gap-3 px-4 py-4 md:px-6">
          <Link
            to="/research"
            aria-current={!extended ? 'page' : undefined}
            className={`rounded-xl border px-5 py-3 text-sm font-semibold ${
              !extended ? active : inactive
            }`}
          >
            Original Research
          </Link>
          <Link
            to="/research?view=extended"
            aria-current={extended ? 'page' : undefined}
            className={`rounded-xl border px-5 py-3 text-sm font-semibold ${
              extended ? active : inactive
            }`}
          >
            Extended Research
          </Link>
        </div>
      </nav>

      {extended ? <ExtendedResearch /> : <OriginalResearch />}
    </div>
  )
}
