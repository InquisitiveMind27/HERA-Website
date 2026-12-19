
import { useState } from 'react'
import { testResults } from '../../data/researchMetrics'

const matrix = testResults.confusionMatrix

const classMetrics = matrix.map((row, index) => {
  const truePositive = row[index]

  const support = row.reduce(
    (sum, value) => sum + value,
    0,
  )

  const predictedTotal = matrix.reduce(
    (sum, currentRow) => sum + currentRow[index],
    0,
  )

  const precision =
    predictedTotal > 0
      ? truePositive / predictedTotal
      : 0

  const recall =
    support > 0
      ? truePositive / support
      : 0

  const f1 =
    precision + recall > 0
      ? 2 * precision * recall / (precision + recall)
      : 0

  return {
    grade: index + 1,
    support,
    predictedTotal,
    truePositive,
    precision,
    recall,
    f1,
  }
})

const metrics = [
  {
    key: 'precision',
    label: 'Precision',
    color: '#b9a5d8',
  },
  {
    key: 'recall',
    label: 'Recall',
    color: '#83c5b9',
  },
  {
    key: 'f1',
    label: 'F1 score',
    color: '#e7bb78',
  },
] as const

const percent = (value: number) =>
  `${(value * 100).toFixed(1)}%`

export default function ClassPerformance() {
  const [view, setView] =
    useState<'chart' | 'table'>('chart')

  const [selectedClass, setSelectedClass] =
    useState(1)

  const selected = classMetrics[selectedClass - 1]

  return (
    <div className="min-w-0 w-full rounded-2xl border border-white/10 bg-[#211e2d] p-4 sm:p-5 md:p-7">

      <h3 className="text-xl font-semibold text-white">
        Class-specific performance
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[#b8b1c4]">
        Compare classification performance across all five
        reference morphology classes.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">

        {([
          ['chart', 'Chart view'],
          ['table', 'Table view'],
        ] as const).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={view === value}
            onClick={() => setView(value)}
            className={`rounded-lg px-4 py-2 text-xs transition ${
              view === value
                ? 'bg-[#b9a5d8] text-[#171522]'
                : 'bg-white/5 text-[#b8b1c4] hover:bg-white/10'
            }`}
          >
            {label}
          </button>
        ))}

      </div>

      {view === 'chart' ? (

        <>

          <div className="mt-6 flex flex-wrap gap-4">
            {metrics.map((metric) => (
              <div
                key={metric.key}
                className="flex items-center gap-2"
              >
                <span
                  className="h-3 w-3 rounded-sm"
                  style={{
                    backgroundColor: metric.color,
                  }}
                />

                <span className="text-xs text-[#b8b1c4]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-6">

            {classMetrics.map((item) => (
              <div key={item.grade}>

                <div className="mb-3 flex items-center justify-between">

                  <button
                    type="button"
                    aria-pressed={selectedClass === item.grade}
                    onClick={() => setSelectedClass(item.grade)}
                    className={`rounded-md px-2 py-1 text-sm font-medium ${
                      selectedClass === item.grade
                        ? 'bg-[#b9a5d8]/15 text-[#b9a5d8]'
                        : 'text-white hover:bg-white/5'
                    }`}
                  >
                    Class {item.grade}
                  </button>

                  <span className="text-xs text-[#b8b1c4]">
                    n = {item.support}
                  </span>

                </div>

                <div className="space-y-2">

                  {metrics.map((metric) => (
                    <div
                      key={metric.key}
                      className="flex items-center gap-3"
                    >

                      <div
                        className="h-3 min-w-0 flex-1 overflow-hidden rounded-full bg-white/5"
                        title={`${metric.label}: ${percent(item[metric.key])}`}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${item[metric.key] * 100}%`,
                            backgroundColor: metric.color,
                          }}
                        />
                      </div>

                      <span className="w-14 shrink-0 text-right text-xs tabular-nums text-[#b8b1c4]">
                        {percent(item[metric.key])}
                      </span>

                    </div>
                  ))}

                </div>

              </div>
            ))}

          </div>

        </>

      ) : (

        <div className="mt-6 min-w-0 w-full max-w-full overflow-x-auto">

          <table className="w-full min-w-[420px] text-left text-sm">

            <thead className="border-b border-white/10 text-xs text-[#b8b1c4]">
              <tr>
                <th className="px-2 py-3">Class</th>
                <th className="px-2 py-3">Support</th>
                <th className="px-2 py-3">Precision</th>
                <th className="px-2 py-3">Recall</th>
                <th className="px-2 py-3">F1</th>
              </tr>
            </thead>

            <tbody>
              {classMetrics.map((item) => (
                <tr
                  key={item.grade}
                  className="border-b border-white/5"
                >

                  <td className="px-2 py-4">
                    <button
                      type="button"
                      aria-pressed={selectedClass === item.grade}
                      onClick={() => setSelectedClass(item.grade)}
                      className={`font-medium ${
                        selectedClass === item.grade
                          ? 'text-[#b9a5d8]'
                          : 'text-white'
                      }`}
                    >
                      Class {item.grade}
                    </button>
                  </td>

                  <td className="px-2 py-4 text-[#b8b1c4]">
                    {item.support}
                  </td>

                  <td className="px-2 py-4 text-[#b9a5d8]">
                    {percent(item.precision)}
                  </td>

                  <td className="px-2 py-4 text-[#83c5b9]">
                    {percent(item.recall)}
                  </td>

                  <td className="px-2 py-4 text-[#e7bb78]">
                    {percent(item.f1)}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

      )}

      <div
        aria-live="polite"
        className="mt-7 min-w-0 rounded-xl border border-white/10 bg-[#171522] p-4 sm:p-5"
      >

        <p className="text-xs uppercase tracking-widest text-[#b9a5d8]">
          Selected class
        </p>

        <h4 className="mt-3 text-xl font-semibold text-white">
          Morphology Class {selected.grade}
        </h4>

        <div className="mt-5 grid grid-cols-1 gap-3 min-[360px]:grid-cols-3">

          {[
            {
              label: 'Reference images',
              value: selected.support,
            },
            {
              label: 'Predicted images',
              value: selected.predictedTotal,
            },
            {
              label: 'Correct predictions',
              value: selected.truePositive,
            },
          ].map((item) => (
            <div key={item.label}>

              <p className="text-2xl font-semibold text-[#b9a5d8]">
                {item.value}
              </p>

              <p className="mt-1 text-xs leading-relaxed text-[#b8b1c4]">
                {item.label}
              </p>

            </div>
          ))}

        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#b8b1c4]">
          The model correctly classified {selected.truePositive} of{' '}
          {selected.support} reference Class {selected.grade} images,
          resulting in {percent(selected.recall)} recall.
        </p>

      </div>

      <div className="mt-5 space-y-2 text-xs leading-relaxed text-[#b8b1c4]">

        <p>
          <strong className="text-white">Precision:</strong>{' '}
          Proportion of predictions assigned to a class
          that are correct.
        </p>

        <p>
          <strong className="text-white">Recall:</strong>{' '}
          Proportion of reference images in a class
          that are correctly identified.
        </p>

        <p>
          <strong className="text-white">F1 score:</strong>{' '}
          Harmonic mean of precision and recall.
        </p>

      </div>

    </div>
  )
}
