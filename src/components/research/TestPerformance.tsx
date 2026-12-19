
import {
  datasetSummary,
  testResults,
} from '../../data/researchMetrics'

import ConfusionMatrix from './ConfusionMatrix'
import ClassPerformance from './ClassPerformance'
import OrdinalErrorAnalysis from './OrdinalErrorAnalysis'

const percent = (value: number) =>
  `${(value * 100).toFixed(2)}%`

export default function TestPerformance() {
  const metrics = [
    {
      label: 'Overall accuracy',
      value: percent(testResults.accuracy),
      description: 'Exact morphology classification',
    },
    {
      label: 'Balanced accuracy',
      value: percent(testResults.balancedAccuracy),
      description: 'Mean recall across five classes',
    },
    {
      label: 'Macro F1 score',
      value: testResults.macroF1.toFixed(4),
      description: 'Unweighted mean of class-level F1 scores',
    },
    {
      label: 'Quadratic weighted kappa',
      value: testResults.quadraticWeightedKappa.toFixed(4),
      description: 'Chance-adjusted ordinal agreement',
    },
    {
      label: 'Within-one-class agreement',
      value: percent(testResults.withinOneClass),
      description: 'Absolute class difference of zero or one',
    },
    {
      label: 'Mean absolute error',
      value: testResults.meanAbsoluteError.toFixed(4),
      description: 'Average absolute class difference',
    },
  ]

  return (
    <section
      id="performance"
      className="min-w-0 w-full scroll-mt-28"
    >

      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#b9a5d8]">
        04 / Held-out test performance
      </p>

      <h2 className="text-2xl font-semibold text-white sm:text-3xl">
        Evaluating the frozen HERA model
      </h2>

      <p className="mt-3 max-w-3xl leading-relaxed text-[#b8b1c4]">
        The final research model was evaluated on{' '}
        {datasetSummary.testing} held-out embryo morphology
        images. Model selection, confidence calibration and
        uncertainty policy selection were performed using
        validation data before final test evaluation.
      </p>

      <div className="mt-8 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-white/10 bg-[#211e2d] p-4 sm:p-6"
          >

            <p className="text-sm text-[#b8b1c4]">
              {metric.label}
            </p>

            <p className="mt-3 text-4xl font-semibold text-[#b9a5d8]">
              {metric.value}
            </p>

            <p className="mt-3 text-xs leading-relaxed text-[#b8b1c4]">
              {metric.description}
            </p>

          </div>
        ))}

      </div>

      <div className="mt-6 rounded-2xl border border-[#83c5b9]/20 bg-[#83c5b9]/5 p-4 sm:p-6">

        <p className="text-sm font-semibold text-[#83c5b9]">
          Statistical uncertainty
        </p>

        <div className="mt-4 flex flex-wrap items-baseline gap-3">

          <p className="text-2xl font-semibold text-white sm:text-3xl">
            {percent(testResults.accuracyCI.lower)}
            {' – '}
            {percent(testResults.accuracyCI.upper)}
          </p>

          <span className="text-sm text-[#b8b1c4]">
            95% bootstrap confidence interval
          </span>

        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#b8b1c4]">
          The interval estimates uncertainty in held-out test
          accuracy using 10,000 image-level bootstrap resamples.
          It does not account for possible patient-level
          dependence or variability across clinical centers.
        </p>

      </div>

      <div className="mt-8 grid min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-2 [&>*]:min-w-0">

        <ConfusionMatrix />

        <ClassPerformance />

      </div>

      <div className="mt-6 min-w-0">

        <OrdinalErrorAnalysis />

      </div>

      <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-5">

        <p className="text-sm leading-relaxed text-[#b8b1c4]">
          <strong className="text-white">
            Evaluation scope:
          </strong>{' '}
          All results in this section represent the complete
          held-out test set before uncertainty-based deferral.
          Selective classification performance is evaluated
          separately because it applies to a retained subset
          of predictions.
        </p>

      </div>

    </section>
  )
}
