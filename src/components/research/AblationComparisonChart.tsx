
import { ablationSummary } from '../../data/researchDashboardData'

export type AblationSummaryRow = typeof ablationSummary[number]

export type AblationMetric =
  | 'accuracy'
  | 'balanced_accuracy'
  | 'macro_f1'

export const metricLabels: Record<AblationMetric, string> = {
  accuracy: 'Accuracy',
  balanced_accuracy: 'Balanced accuracy',
  macro_f1: 'Macro F1',
}

export function formatConfiguration(name: string) {
  return name
    .replace(/_/g, ' ')
    .replace(/dinov2/gi, 'DINOv2')
    .replace(/dinov3/gi, 'DINOv3')
    .replace(/mambavision/gi, 'MambaVision')
    .replace(/^./, (character) => character.toUpperCase())
}

interface Props {
  rows: AblationSummaryRow[]
  metric: AblationMetric
  selected: string
  onSelect: (configuration: string) => void
}

export default function AblationComparisonChart({
  rows,
  metric,
  selected,
  onSelect,
}: Props) {
  const meanKey = `${metric}_mean` as const
  const stdKey = `${metric}_std` as const

  return (
    <div className="min-w-0 w-full rounded-2xl border border-white/10 bg-[#211e2d] p-4 sm:p-6">

      <h3 className="text-xl font-semibold text-white">
        Configuration comparison
      </h3>

      <p className="mt-2 text-sm text-[#b8b1c4]">
        Mean validation {metricLabels[metric].toLowerCase()}
        {' ± one standard deviation across seeds.'}
      </p>

      <div className="mt-7 space-y-5">

        {rows.map((row, index) => {
          const mean = row[meanKey]
          const std = row[stdKey]

          const lower = Math.max(0, mean - std)
          const upper = Math.min(1, mean + std)

          return (
            <button
              key={row.configuration_name}
              type="button"
              aria-pressed={selected === row.configuration_name}
              onClick={() => onSelect(row.configuration_name)}
              className={`w-full min-w-0 rounded-xl border p-3 sm:p-4 text-left transition ${
                selected === row.configuration_name
                  ? 'border-[#b9a5d8]/60 bg-white/5'
                  : 'border-transparent hover:bg-white/5'
              }`}
            >

              <div className="flex flex-wrap items-center justify-between gap-2">

                <span className="min-w-0 break-words text-sm font-medium text-white">
                  {formatConfiguration(row.configuration_name)}
                </span>

                <span className={`text-sm tabular-nums ${
                  index === 0
                    ? 'text-[#83c5b9]'
                    : 'text-[#b9a5d8]'
                }`}>
                  {mean.toFixed(4)} ± {std.toFixed(4)}
                </span>

              </div>

              <div className="relative mt-4 h-5 rounded-md bg-white/5">

                <div
                  className="h-full rounded-md transition-all duration-300"
                  style={{
                    width: `${mean * 100}%`,
                    backgroundColor:
                      index === 0 ? '#83c5b9' : '#b9a5d8',
                  }}
                />

                <div
                  className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-white"
                  style={{
                    left: `${lower * 100}%`,
                    width: `${(upper - lower) * 100}%`,
                  }}
                >
                  <span className="absolute left-0 top-1/2 h-3 w-px -translate-y-1/2 bg-white" />
                  <span className="absolute right-0 top-1/2 h-3 w-px -translate-y-1/2 bg-white" />
                </div>

              </div>

              <div className="mt-2 flex flex-wrap justify-between gap-1 text-xs text-[#b8b1c4]">
                <span>{row.runs} seed records</span>
                {index === 0 && (
                  <span className="text-[#83c5b9]">
                    Highest observed mean
                  </span>
                )}
              </div>

            </button>
          )
        })}

      </div>

      <div className="mt-4 flex justify-between border-t border-white/10 pt-3 text-xs text-[#b8b1c4]">
        {[0, 0.25, 0.5, 0.75, 1].map((value) => (
          <span key={value}>{value.toFixed(2)}</span>
        ))}
      </div>

      <p className="mt-5 text-xs leading-relaxed text-[#b8b1c4]">
        Error bars represent variability across seeds, not
        confidence intervals. The highest observed mean does
        not necessarily establish statistical superiority.
      </p>

    </div>
  )
}
