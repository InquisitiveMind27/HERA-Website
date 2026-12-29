import { useState } from 'react'

import ResearchExampleLibrary from '../components/studio/ResearchExampleLibrary'

import { useResearchLibrary } from '../hooks/useResearchLibrary'

import {
  Microscope,
  Database,
  ScanEye,
  Layers,
  ShieldCheck,
  Info,
  ArrowRight,
  Code,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import StudioHeader from '../components/studio/StudioHeader'
import ResearchMetrics from '../components/studio/ResearchMetrics'
import ImageWorkspace from '../components/studio/ImageWorkspace'
import PredictionPanel from '../components/studio/PredictionPanel'
import UncertaintyPanel from '../components/studio/UncertaintyPanel'
import ExplainabilityViewer from '../components/studio/ExplainabilityViewer'
import LiveClassifier from '../components/live-classifier/LiveClassifier'

import {
  researchLimitations,
} from '../data/researchMetrics'

import type {
  ResearchPrediction,
} from '../types/research'

const pipelineStages = [
  {
    icon: Database,
    title: 'Image input',
    description:
      'Authorized research image',
  },
  {
    icon: ScanEye,
    title: 'Adaptive localization',
    description:
      'Global and regional views',
  },
  {
    icon: Layers,
    title: 'Feature representation',
    description:
      'Complementary visual encoders',
  },
  {
    icon: Microscope,
    title: 'Classification',
    description:
      'Five morphology classes',
  },
  {
    icon: ShieldCheck,
    title: 'Uncertainty assessment',
    description:
      'Retention or deferral',
  },
]

export default function ResearchStudio() {

  const { examples, summary, loading, error, reload } = useResearchLibrary()

  const [selectedId, setSelectedId] = useState<string | null>(null)

  const [classFilter, setClassFilter] = useState('all')
  const [decisionFilter, setDecisionFilter] = useState('all')
  const [outcomeFilter, setOutcomeFilter] = useState('all')

  function matchingExamples(classValue: string, decisionValue: string, outcomeValue: string) {
    return examples.filter(({ prediction: p }) =>
      (classValue === 'all' || String(p.referenceClass) === classValue) &&
      (decisionValue === 'all' || p.reviewStatus === decisionValue) &&
      (outcomeValue === 'all' ||
        (outcomeValue === 'correct' && p.correct === true) ||
        (outcomeValue === 'incorrect' && p.correct === false))
    )
  }

  const filteredExamples = matchingExamples(classFilter, decisionFilter, outcomeFilter)

  const selectedExample = loading || error
    ? null
    : filteredExamples.find((example) => example.id === selectedId)
      ?? filteredExamples[0] ?? null

  function updateFilters(nextClass: string, nextDecision: string, nextOutcome: string) {
    // Preserve the currently visible selection, not an older hidden selection.
    const matching = matchingExamples(nextClass, nextDecision, nextOutcome)
    setSelectedId(matching.find((example) => example.id === selectedExample?.id)?.id
      ?? matching[0]?.id ?? null)
    setClassFilter(nextClass)
    setDecisionFilter(nextDecision)
    setOutcomeFilter(nextOutcome)
  }

  const prediction: ResearchPrediction | null =
    selectedExample?.prediction ?? null

  return (
    <main className="min-h-screen bg-[#171522] text-white">

      <StudioHeader />

      {/* LIVE CLASSIFICATION WORKSPACE */}

        <div
          id="live-classification"
          className="mx-auto max-w-7xl scroll-mt-28 px-4 md:px-6"
        >
          <LiveClassifier />
        </div>

      <ResearchMetrics />

      {/* RESEARCH PIPELINE */}

      <section className="border-y border-white/10 bg-[#1b1826]">

        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">

          <p className="text-xs font-semibold tracking-widest text-[#b9a5d8]">
            SECTION 02 · MODEL PIPELINE
          </p>

          <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-white md:text-4xl">
            From image to uncertainty-aware prediction
          </h2>

          <p className="mt-5 max-w-4xl text-sm leading-7 text-[#b8b1c4]">
            HERA combines complementary image
            representations with experimental
            morphology classification and
            uncertainty-aware decision support research.
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">

            {pipelineStages.map((item, index) => {

              const Icon = item.icon

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#211e2d] p-4 md:p-5"
                >

                  <div className="flex items-center justify-between">

                    <Icon
                      size={27}
                      className="text-[#b9a5d8]"
                    />

                    <span className="text-xs font-semibold text-[#80758f]">
                      0{index + 1}
                    </span>

                  </div>

                  <h3 className="mt-5 text-sm font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-[#a99fb5]">
                    {item.description}
                  </p>

                </article>
              )
            })}

          </div>

        </div>

      </section>

      {/* INTERACTIVE ANALYSIS WORKSPACE */}

      <section
        id="analysis-workspace"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-10 md:px-6 md:py-16"
      >

        <p className="text-xs font-semibold tracking-widest text-[#b9a5d8]">
          SECTION 03 · ANALYSIS WORKSPACE
        </p>

        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-white md:text-4xl">
          Explore HERA's research workflow
        </h2>

        <p className="mt-5 max-w-4xl text-sm leading-7 text-[#b8b1c4]">
          Examine complementary image representations,
          morphology classification probabilities,
          calibrated confidence, and experimental
          uncertainty assessment.
        </p>

        {/* Research example library */}
        <div className="mt-8 space-y-4">
          <ResearchExampleLibrary
            examples={examples}
            filtered={filteredExamples}
            classFilter={classFilter}
            decisionFilter={decisionFilter}
            outcomeFilter={outcomeFilter}
            onClassFilterChange={(value) => updateFilters(value, decisionFilter, outcomeFilter)}
            onDecisionFilterChange={(value) => updateFilters(classFilter, value, outcomeFilter)}
            onOutcomeFilterChange={(value) => updateFilters(classFilter, decisionFilter, value)}
            onResetFilters={() => updateFilters('all', 'all', 'all')}
            selectedId={selectedExample?.id ?? null}
            onSelect={(example) => setSelectedId(example.id)}
            loading={loading}
            error={error}
            onRetry={reload}
          />

          {summary && !loading && !error && (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { label: 'Validation examples', value: summary.exampleCount, color: 'text-white' },
                { label: 'Retained predictions', value: summary.retainedCount, color: 'text-[#83c5b9]' },
                { label: 'Deferred predictions', value: summary.deferredCount, color: 'text-amber-300' },
                { label: 'Correct predictions', value: summary.correctCount, color: 'text-[#b9a5d8]' },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-[#211e2d] p-4 md:p-5">
                  <p className="text-xs text-[#b8b1c4]">{item.label}</p>
                  <p className={`mt-2 text-2xl font-semibold ${item.color}`}>
                    {item.value}
                  </p>
                </div>
              ))}
              <p className="col-span-2 text-xs leading-relaxed text-[#91899e] md:col-span-4">
                Counts describe this illustrative validation subset, not the
                independent held-out test evaluation.
              </p>
            </div>
          )}
        </div>

        {/* Main workspace */}

        {!prediction ? (
          <div className="mt-7 rounded-2xl border border-white/10 bg-[#211e2d] p-8 text-center text-sm text-[#b8b1c4]">
            {loading ? 'Loading analysis workspace...' : error ? 'Research analysis unavailable.' : 'No matching research example. Adjust or reset the filters to continue.'}
          </div>
        ) : (
        <div className="mt-7 grid min-w-0 grid-cols-1 items-start gap-4 md:gap-6 xl:grid-cols-[1.7fr_1fr]">

          <div className="min-w-0 space-y-6">

            <ImageWorkspace
              prediction={prediction}
            />

            <ExplainabilityViewer
              key={prediction?.id ?? 'empty'}
              prediction={prediction}
            />


          </div>

          <div className="min-w-0 space-y-6">

            <PredictionPanel
              prediction={prediction}
            />

            <UncertaintyPanel
              prediction={prediction}
            />

          </div>

        </div>
        )}

      </section>



        {/* SCIENTIFIC LIMITATIONS */}

      <section className="border-y border-white/10 bg-[#1b1826]">

        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">

          <p className="text-xs font-semibold tracking-widest text-[#b9a5d8]">
            SECTION 04 · RESPONSIBLE RESEARCH
          </p>

          <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-white">
            Scientific transparency and limitations
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">

            {researchLimitations.map((limitation) => (
              <article
                key={limitation}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#211e2d] p-4 md:p-5"
              >

                <Info
                  size={21}
                  className="mt-1 shrink-0 text-[#b9a5d8]"
                />

                <p className="text-sm leading-7 text-[#b8b1c4]">
                  {limitation}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* RESEARCH DOCUMENTATION */}

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">

        <div className="rounded-3xl border border-[#b9a5d8]/20 bg-[#211e2d] p-5 sm:p-8 md:p-12">

          <Microscope
            size={40}
            className="text-[#b9a5d8]"
          />

          <h2 className="mt-6 text-3xl font-semibold text-white">
            Explore the science behind HERA.
          </h2>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-[#b8b1c4]">
            Investigate the experimental methodology,
            evaluation results, ablation studies,
            uncertainty analysis, and scientific
            evidence supporting the HERA framework.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">

            <Link
              to="/research"
              className="inline-flex items-center justify-center gap-3 rounded-full sm:justify-start bg-[#b9a5d8] px-6 py-4 text-sm font-semibold text-[#171522]"
            >
              Scientific research
              <ArrowRight size={18} />
            </Link>

            <a
              href="https://github.com/InquisitiveMind27/HERA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full sm:justify-start border border-white/15 px-6 py-4 text-sm font-semibold text-white"
            >
              <Code size={18} />
              Public research repository
            </a>

          </div>

        </div>

        <p className="mt-8 text-xs leading-7 text-[#a99fb5]">
          HERA is an independent experimental
          research and educational initiative.
          It is not intended for clinical use.
          No patient image uploads are enabled
          in this version of the Research Studio.
        </p>

      </section>

    </main>
  )
}
