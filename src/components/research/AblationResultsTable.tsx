
import {
  formatConfiguration,
} from './AblationComparisonChart'

import type {
  AblationSummaryRow,
  AblationMetric,
} from './AblationComparisonChart'

interface Props {
  rows: AblationSummaryRow[]
  metric: AblationMetric
  selected: string
  onSelect: (configuration: string) => void
}

export default function AblationResultsTable({
  rows,
  metric,
  selected,
  onSelect,
}: Props) {
  const columns = [
    { key: 'accuracy', label: 'Accuracy' },
    { key: 'balanced_accuracy', label: 'Balanced accuracy' },
    { key: 'macro_f1', label: 'Macro F1' },
  ] as const

  return (
    <div className="min-w-0 w-full rounded-2xl border border-white/10 bg-[#211e2d] p-4 sm:p-6">

      <h3 className="text-xl font-semibold text-white">
        Experimental results table
      </h3>

      <p className="mt-2 text-sm text-[#b8b1c4]">
        Configuration-level validation results, reported
        as mean ± standard deviation.
      </p>

      <div className="mt-6 space-y-3 md:hidden">
        {rows.map((row, index) => (
          <button
            key={row.configuration_name}
            type="button"
            aria-pressed={selected === row.configuration_name}
            onClick={() => onSelect(row.configuration_name)}
            className={`w-full min-w-0 rounded-xl border p-3 text-left ${selected === row.configuration_name ? 'border-[#b9a5d8]/60 bg-[#b9a5d8]/10' : 'border-white/10 bg-[#171522]'}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="min-w-0 break-words text-sm font-medium text-white">{index + 1}. {formatConfiguration(row.configuration_name)}</span>
              <span className="text-xs text-[#b8b1c4]">{row.runs} records</span>
            </div>
            <div className="mt-3 space-y-2">
              {columns.map((column) => (
                <div key={column.key} className="flex flex-wrap justify-between gap-x-2 gap-y-1 text-xs">
                  <span className="text-[#b8b1c4]">{column.label}</span>
                  <span className={`tabular-nums ${metric === column.key ? 'text-[#83c5b9]' : 'text-[#b9a5d8]'}`}>
                    {row[`${column.key}_mean` as const].toFixed(4)} ± {row[`${column.key}_std` as const].toFixed(4)}
                  </span>
                </div>
              ))}
            </div>
          </button>
        ))}
      </div>

      <div className="mt-6 hidden min-w-0 max-w-full overflow-x-auto md:block">

        <table className="w-full min-w-[720px] text-left text-sm">

          <thead className="border-b border-white/10 text-xs text-[#b8b1c4]">
            <tr>
              <th className="px-3 py-4">Rank</th>
              <th className="px-3 py-4">Configuration</th>
              <th className="px-3 py-4">Records</th>

              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-3 py-4 ${
                    metric === column.key
                      ? 'text-[#83c5b9]'
                      : ''
                  }`}
                >
                  {column.label}
                </th>
              ))}

            </tr>
          </thead>

          <tbody>

            {rows.map((row, index) => (
              <tr
                key={row.configuration_name}
                className={`border-b border-white/5 ${
                  selected === row.configuration_name
                    ? 'bg-[#b9a5d8]/10'
                    : ''
                }`}
              >

                <td className="px-3 py-4 text-[#b8b1c4]">
                  {index + 1}
                </td>

                <td className="px-3 py-4">
                  <button
                    type="button"
                    aria-pressed={selected === row.configuration_name}
                    onClick={() => onSelect(row.configuration_name)}
                    className="text-left font-medium text-white hover:text-[#b9a5d8]"
                  >
                    {formatConfiguration(row.configuration_name)}
                  </button>
                </td>

                <td className="px-3 py-4 text-[#b8b1c4]">
                  {row.runs}
                </td>

                {columns.map((column) => {
                  const meanKey = `${column.key}_mean` as const
                  const stdKey = `${column.key}_std` as const

                  return (
                    <td
                      key={column.key}
                      className={`whitespace-nowrap px-3 py-4 tabular-nums ${
                        metric === column.key
                          ? 'text-[#83c5b9]'
                          : 'text-[#b9a5d8]'
                      }`}
                    >
                      {row[meanKey].toFixed(4)}
                      {' ± '}
                      {row[stdKey].toFixed(4)}
                    </td>
                  )
                })}

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      <p className="mt-5 text-xs text-[#b8b1c4]">
        Ranking is determined by the currently selected metric.
        Select a configuration to inspect its aggregate performance statistics.
      </p>

    </div>
  )
}
