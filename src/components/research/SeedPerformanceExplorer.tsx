import { formatConfiguration, metricLabels } from './AblationComparisonChart'

import type { AblationMetric, AblationSummaryRow } from './AblationComparisonChart'

interface Props {
  study: string
  configuration: string
  metric: AblationMetric
  summary: AblationSummaryRow
}

const metrics: AblationMetric[] = [
  'accuracy',
  'balanced_accuracy',
  'macro_f1',
]

export default function SeedPerformanceExplorer({
  configuration,
  metric,
  summary,
}: Props) {
  const mean = summary[`${metric}_mean` as const]
  const std = summary[`${metric}_std` as const]

  const statistics = [
    { label: 'Mean', value: mean },
    { label: 'Standard deviation', value: std },
    { label: 'Mean − SD', value: mean - std },
    { label: 'Mean + SD', value: mean + std },
  ]

  return (
    <div className="min-w-0 w-full rounded-2xl border border-white/10 bg-[#211e2d] p-4 sm:p-6">

      <p className="text-xs uppercase tracking-widest text-[#83c5b9]">
        Aggregate statistical investigation
      </p>

      <h3 className="mt-3 break-words text-xl font-semibold text-white">
        {formatConfiguration(configuration)}
      </h3>

      <p className="mt-2 text-sm text-[#b8b1c4]">
        {metricLabels[metric]} across {summary.runs} experimental run records
      </p>

      <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-3">
        {statistics.map((item) => (
          <div
            key={item.label}
            className="min-w-0 rounded-xl border border-white/10 bg-[#171522] p-3 sm:p-4"
          >
            <p className="text-xs text-[#b8b1c4]">
              {item.label}
            </p>
            <p className="mt-2 text-xl sm:text-2xl font-semibold text-[#b9a5d8]">
              {item.value.toFixed(4)}
            </p>
          </div>
        ))}
      </div>

      <h4 className="mt-7 text-sm font-semibold text-white">
        Aggregate performance profile
      </h4>

      <div className="mt-4 space-y-5">
        {metrics.map((item) => {
          const value = summary[`${item}_mean` as const]
          const deviation = summary[`${item}_std` as const]
          const lower = Math.max(0, value - deviation)
          const upper = Math.min(1, value + deviation)

          return (
            <div key={item}>
              <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
                <span className="text-white">
                  {metricLabels[item]}
                </span>
                <span className={`tabular-nums ${metric === item ? "text-[#83c5b9]" : "text-[#b9a5d8]"}`}>
                  {value.toFixed(4)} ± {deviation.toFixed(4)}
                </span>
              </div>

              <div className="relative h-4 rounded-md bg-white/5">
                <div
                  className="h-full rounded-md transition-all duration-300"
                  style={{
                    width: `${value * 100}%`,
                    backgroundColor: metric === item ? "#83c5b9" : "#b9a5d8",
                  }}
                />
                <div
                  className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-white"
                  style={{
                    left: `${lower * 100}%`,
                    width: `${(upper - lower) * 100}%`,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#b8b1c4]">
        All bars use a zero-to-one scale. White lines indicate
        one standard deviation on either side of the mean,
        clipped to the metric scale.
      </p>

      <div className="mt-6 rounded-xl border border-white/10 bg-[#171522] p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#83c5b9]">
          Aggregate reporting
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#b8b1c4]">
          Results summarize repeated validation runs.
          Individual run results are not included in public reporting.
          Standard deviations describe run-to-run variability,
          not confidence intervals or observed minimum and maximum values.
        </p>
      </div>
    </div>
  )
}
