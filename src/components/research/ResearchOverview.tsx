
import {
  datasetSummary,
  testResults,
  selectiveResults,
} from '../../data/researchMetrics'

const percent = (value: number) =>
  `${(value * 100).toFixed(2)}%`

export default function ResearchOverview() {
  const metrics = [
    {
      label: 'Research images',
      value: datasetSummary.total.toLocaleString(),
      detail: 'Five morphology classes',
    },
    {
      label: 'Experimental run records',
      value: datasetSummary.experimentalRuns.toString(),
      detail: 'Across nine experimental studies',
    },
    {
      label: 'Held-out test accuracy',
      value: percent(testResults.accuracy),
      detail: '228 correct predictions out of 366',
    },
    {
      label: 'Selective accuracy',
      value: percent(selectiveResults.accuracy),
      detail: 'At 45.63% retained coverage',
    },
    {
      label: 'Within-one-class agreement',
      value: percent(testResults.withinOneClass),
      detail: 'Full held-out test dataset',
    },
    {
      label: 'Quadratic weighted kappa',
      value: testResults.quadraticWeightedKappa.toFixed(4),
      detail: 'Ordinal classification agreement',
    },
  ]

  return (
    <section id="overview" className="scroll-mt-28">

      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#b9a5d8]">
        01 / Research overview
      </p>

      <h2 className="text-3xl font-semibold text-white">
        Scientific evidence at a glance
      </h2>

      <p className="mt-3 max-w-3xl leading-relaxed text-[#b8b1c4]">
        HERA was evaluated through architecture comparisons,
        held-out testing, uncertainty analysis and model
        interpretability experiments.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-white/10 bg-[#211e2d] p-6 transition hover:border-[#b9a5d8]/50"
          >
            <p className="text-sm text-[#b8b1c4]">
              {metric.label}
            </p>

            <p className="mt-3 text-4xl font-semibold text-[#b9a5d8]">
              {metric.value}
            </p>

            <p className="mt-3 text-xs leading-relaxed text-[#b8b1c4]">
              {metric.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">

        <div className="rounded-2xl border border-[#83c5b9]/20 bg-[#83c5b9]/5 p-6">
          <h3 className="font-semibold text-[#83c5b9]">
            Uncertainty-aware classification
          </h3>

          <p className="mt-3 text-3xl font-semibold text-white">
            +{(selectiveResults.accuracyGain * 100).toFixed(2)}
            <span className="ml-2 text-lg">pp</span>
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#b8b1c4]">
            Difference between retained-prediction accuracy and
            full-test accuracy. The system retained 167 predictions
            and deferred 199 for potential human review.
          </p>
        </div>

        <div className="rounded-2xl border border-[#b9a5d8]/20 bg-[#b9a5d8]/5 p-6">
          <h3 className="font-semibold text-[#b9a5d8]">
            Severe classification errors
          </h3>

          <p className="mt-3 text-3xl font-semibold text-white">
            {selectiveResults.severeErrorsDeferred} of{' '}
            {selectiveResults.totalSevereErrors}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#b8b1c4]">
            Severe errors were deferred by the uncertainty policy.
            A severe error represents a prediction differing
            from its reference label by at least two classes.
          </p>
        </div>

      </div>

      <p className="mt-5 text-xs leading-relaxed text-[#b8b1c4]">
        Selective accuracy is conditional on retained predictions.
        Experimental run records may include shared baselines
        across studies.
      </p>

    </section>
  )
}
