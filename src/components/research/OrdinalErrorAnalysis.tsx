
import { useState } from 'react'
import { testResults } from '../../data/researchMetrics'

const matrix = testResults.confusionMatrix

const total = matrix.flat().reduce(
  (sum, value) => sum + value,
  0,
)

const distances = [0, 1, 2, 3, 4].map((distance) => {
  const count = matrix.reduce(
    (sum, row, rowIndex) =>
      sum + row.reduce(
        (rowSum, value, columnIndex) =>
          rowSum + (
            Math.abs(rowIndex - columnIndex) === distance
              ? value
              : 0
          ),
        0,
      ),
    0,
  )

  return {
    distance,
    count,
    percentage: count / total * 100,
    label:
      distance === 0
        ? 'Exact classification'
        : `Off by ${distance} ${distance === 1 ? 'class' : 'classes'}`,
    color:
      distance === 0
        ? '#83c5b9'
        : distance === 1
          ? '#b9a5d8'
          : '#e7bb78',
  }
})

const exact = distances[0].count
const adjacent = distances[1].count

const severe = distances
  .filter((item) => item.distance >= 2)
  .reduce((sum, item) => sum + item.count, 0)

const meanAbsoluteError = distances.reduce(
  (sum, item) =>
    sum + item.distance * item.count,
  0,
) / total

export default function OrdinalErrorAnalysis() {
  const [selectedDistance, setSelectedDistance] =
    useState(0)

  const selected = distances[selectedDistance]

  return (
    <div className="rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-7">

      <h3 className="text-xl font-semibold text-white">
        Ordinal classification error analysis
      </h3>

      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#b8b1c4]">
        Because the dataset contains ordered morphology labels,
        HERA is evaluated using both exact classification
        accuracy and the distance between predicted and
        reference classes.
      </p>

      <div className="mt-7 grid gap-8 lg:grid-cols-2">

        <div>

          <h4 className="mb-5 text-sm font-semibold text-white">
            Distribution of absolute class differences
          </h4>

          <div className="space-y-4">

            {distances.map((item) => (
              <button
                key={item.distance}
                type="button"
                aria-pressed={selectedDistance === item.distance}
                onClick={() =>
                  setSelectedDistance(item.distance)
                }
                className={`w-full rounded-xl border p-3 text-left transition ${
                  selectedDistance === item.distance
                    ? 'border-[#b9a5d8]/50 bg-white/5'
                    : 'border-transparent hover:bg-white/5'
                }`}
              >

                <div className="mb-2 flex justify-between gap-3">

                  <span className="text-sm text-white">
                    {item.label}
                  </span>

                  <span className="text-xs tabular-nums text-[#b8b1c4]">
                    {item.count} · {item.percentage.toFixed(2)}%
                  </span>

                </div>

                <div className="h-4 overflow-hidden rounded-full bg-white/5">

                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    }}
                  />

                </div>

              </button>
            ))}

          </div>

        </div>

        <div>

          <div className="grid gap-4 sm:grid-cols-2">

            {[
              {
                label: 'Within one class',
                value: `${((exact + adjacent) / total * 100).toFixed(2)}%`,
                detail: `${exact + adjacent} of ${total} images`,
                color: '#83c5b9',
              },
              {
                label: 'Severe error rate',
                value: `${(severe / total * 100).toFixed(2)}%`,
                detail: `${severe} of ${total} images`,
                color: '#e7bb78',
              },
              {
                label: 'Mean absolute error',
                value: meanAbsoluteError.toFixed(4),
                detail: 'Average absolute class difference',
                color: '#b9a5d8',
              },
              {
                label: 'Quadratic weighted kappa',
                value: testResults.quadraticWeightedKappa.toFixed(4),
                detail: 'Chance-adjusted ordinal agreement',
                color: '#b9a5d8',
              },
            ].map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/10 bg-[#171522] p-5"
              >

                <p className="text-xs text-[#b8b1c4]">
                  {metric.label}
                </p>

                <p
                  className="mt-3 text-3xl font-semibold"
                  style={{ color: metric.color }}
                >
                  {metric.value}
                </p>

                <p className="mt-2 text-xs leading-relaxed text-[#b8b1c4]">
                  {metric.detail}
                </p>

              </div>
            ))}

          </div>

          <div
            aria-live="polite"
            className="mt-5 rounded-xl border border-white/10 bg-white/5 p-5"
          >

            <p className="text-xs uppercase tracking-widest text-[#b9a5d8]">
              Selected error distance
            </p>

            <h4 className="mt-3 text-lg font-semibold text-white">
              {selected.label}
            </h4>

            <p
              className="mt-3 text-3xl font-semibold"
              style={{ color: selected.color }}
            >
              {selected.count} images
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#b8b1c4]">
              {selected.distance === 0
                ? 'The predicted morphology class exactly matches the reference label.'
                : selected.distance === 1
                  ? 'The predicted class is immediately adjacent to the reference class.'
                  : `The predicted class differs from the reference by ${selected.distance} classes and meets the study definition of a severe classification error.`}
            </p>

          </div>

        </div>

      </div>

      <div className="mt-7 rounded-xl border border-[#e7bb78]/20 bg-[#e7bb78]/5 p-5">

        <h4 className="text-sm font-semibold text-[#e7bb78]">
          Scientific interpretation
        </h4>

        <p className="mt-2 text-sm leading-relaxed text-[#b8b1c4]">
          Within-one-class agreement complements exact accuracy
          but does not replace it. The severe-error definition
          is based on ordinal label distance and has not been
          independently validated as a measure of clinical harm.
        </p>

      </div>

    </div>
  )
}
