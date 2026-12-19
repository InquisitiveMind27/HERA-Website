
import { useState } from 'react'
import { testResults } from '../../data/researchMetrics'

type DisplayMode = 'counts' | 'percentages'

const matrix = testResults.confusionMatrix
const classes = [1, 2, 3, 4, 5]

const maximum = Math.max(...matrix.flat())

export default function ConfusionMatrix() {
  const [mode, setMode] = useState<DisplayMode>('counts')

  const [selected, setSelected] = useState({
    row: 0,
    column: 0,
  })

  const count = matrix[selected.row][selected.column]

  const referenceTotal = matrix[selected.row].reduce(
    (sum, value) => sum + value,
    0,
  )

  const distance = Math.abs(
    selected.row - selected.column,
  )

  const percentage = count / referenceTotal * 100

  return (
    <div className="rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-7">

      <h3 className="text-xl font-semibold text-white">
        Confusion matrix explorer
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[#b8b1c4]">
        Select a matrix cell to examine the relationship
        between reference and predicted morphology classes.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">

        {([
          ['counts', 'Raw counts'],
          ['percentages', 'Row percentages'],
        ] as const).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => setMode(value)}
            className={`rounded-lg px-4 py-2 text-xs transition ${
              mode === value
                ? 'bg-[#b9a5d8] text-[#171522]'
                : 'bg-white/5 text-[#b8b1c4] hover:bg-white/10'
            }`}
          >
            {label}
          </button>
        ))}

      </div>

      <p className="mt-7 text-center text-xs font-medium uppercase tracking-wider text-[#b8b1c4]">
        Predicted morphology class
      </p>

      <div className="mt-4 overflow-x-auto">

        <div className="min-w-[280px]">

          <div className="grid grid-cols-6 gap-1.5">

            <div />

            {classes.map((grade) => (
              <div
                key={grade}
                className="py-2 text-center text-xs text-[#b8b1c4]"
              >
                Class {grade}
              </div>
            ))}

            {matrix.map((row, rowIndex) => {
              const total = row.reduce(
                (sum, value) => sum + value,
                0,
              )

              return (
                <div key={rowIndex} className="contents">

                  <div className="flex items-center justify-center text-xs text-[#b8b1c4]">
                    Class {rowIndex + 1}
                  </div>

                  {row.map((value, columnIndex) => {
                    const fraction = value / total

                    const intensity =
                      mode === 'counts'
                        ? value / maximum
                        : fraction

                    const active =
                      selected.row === rowIndex &&
                      selected.column === columnIndex

                    return (
                      <button
                        key={columnIndex}
                        type="button"
                        aria-pressed={active}
                        aria-label={`Reference class ${rowIndex + 1}, predicted class ${columnIndex + 1}: ${value} images`}
                        title={`${value} images (${(fraction * 100).toFixed(2)}% of reference class)`}
                        onClick={() =>
                          setSelected({
                            row: rowIndex,
                            column: columnIndex,
                          })
                        }
                        style={{
                          backgroundColor:
                            `rgba(185, 165, 216, ${0.06 + intensity * 0.78})`,
                          color:
                            intensity > 0.65
                              ? '#171522'
                              : '#ffffff',
                        }}
                        className={`flex min-h-12 items-center justify-center rounded-lg border text-xs transition md:min-h-16 md:text-sm ${
                          active
                            ? 'border-white ring-2 ring-white/50'
                            : 'border-white/10 hover:border-white/50'
                        } ${
                          rowIndex === columnIndex
                            ? 'font-bold'
                            : 'font-normal'
                        }`}
                      >
                        {mode === 'counts'
                          ? value
                          : `${(fraction * 100).toFixed(1)}%`}
                      </button>
                    )
                  })}

                </div>
              )
            })}

          </div>

        </div>

      </div>

      <p className="mt-4 text-center text-xs text-[#b8b1c4]">
        Rows: reference classes · Columns: predicted classes
      </p>

      <div className="mt-5 flex items-center gap-3">

        <span className="text-xs text-[#b8b1c4]">
          Low
        </span>

        <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-[#30283e] to-[#b9a5d8]" />

        <span className="text-xs text-[#b8b1c4]">
          High
        </span>

      </div>

      <div
        aria-live="polite"
        className="mt-6 rounded-xl border border-white/10 bg-[#171522] p-5"
      >

        <p className="text-xs uppercase tracking-widest text-[#b9a5d8]">
          Selected classification
        </p>

        <h4 className="mt-3 text-xl font-semibold text-white">
          Class {selected.row + 1} → Class {selected.column + 1}
        </h4>

        <div className="mt-5 grid grid-cols-2 gap-4">

          <div>
            <p className="text-3xl font-semibold text-[#b9a5d8]">
              {count}
            </p>

            <p className="mt-1 text-xs text-[#b8b1c4]">
              Images
            </p>
          </div>

          <div>
            <p className="text-3xl font-semibold text-[#b9a5d8]">
              {percentage.toFixed(2)}%
            </p>

            <p className="mt-1 text-xs text-[#b8b1c4]">
              Of reference Class {selected.row + 1}
            </p>
          </div>

        </div>

        <div className={`mt-5 rounded-lg p-3 text-sm ${
          distance === 0
            ? 'bg-[#83c5b9]/10 text-[#83c5b9]'
            : 'bg-[#e7bb78]/10 text-[#e7bb78]'
        }`}>
          {distance === 0
            ? 'Correct classification'
            : distance === 1
              ? 'Adjacent-class error'
              : `Severe classification error — ${distance} classes apart`}
        </div>

      </div>

      <p className="mt-5 text-xs leading-relaxed text-[#b8b1c4]">
        This matrix represents the complete held-out test set
        before uncertainty-based deferral. Row percentages
        are normalized within each reference class.
      </p>

    </div>
  )
}
