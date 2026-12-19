
import {
  ChartNoAxesCombined,
  Info,
} from 'lucide-react'

import type {
  MorphologyClass,
  ResearchPrediction,
} from '../../types/research'

interface Props {
  prediction: ResearchPrediction | null
}

const morphologyClasses: MorphologyClass[] = [
  1, 2, 3, 4, 5,
]

export default function PredictionPanel({
  prediction,
}: Props) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[#211e2d] p-6">

      <div className="flex items-center gap-3">

        <ChartNoAxesCombined
          size={25}
          className="text-[#b9a5d8]"
        />

        <div>

          <h2 className="text-xl font-semibold text-white">
            Morphology classification
          </h2>

          <p className="mt-1 text-xs text-[#a99fb5]">
            Five-class experimental classifier
          </p>

        </div>

      </div>

      {/* Predicted class */}

      <div className="mt-6 rounded-2xl border border-[#b9a5d8]/20 bg-[#b9a5d8]/5 p-6">

        <p className="text-xs font-semibold tracking-wider text-[#b9a5d8]">
          MODEL PREDICTION
        </p>

        <p className="mt-4 text-4xl font-semibold text-white">

          {prediction
            ? `Class ${prediction.predictedClass}`
            : '—'
          }

        </p>

        <p className="mt-3 text-sm text-[#a99fb5]">

          {prediction
            ? 'Experimental morphology classification'
            : 'Awaiting research analysis'
          }

        </p>

      </div>

      {/* Probability distribution */}

      <h3 className="mt-7 text-sm font-semibold text-white">
        Class probability distribution
      </h3>

      <div className="mt-5 space-y-5">

        {morphologyClasses.map((grade) => {

          const probability =
            prediction?.probabilities.find(
              (item) => item.grade === grade
            )?.probability

          const active =
            prediction?.predictedClass === grade

          return (
            <div key={grade}>

              <div className="mb-2 flex items-center justify-between">

                <span className={`text-sm ${
                  active
                    ? 'font-semibold text-[#b9a5d8]'
                    : 'text-[#b8b1c4]'
                }`}>
                  Class {grade}
                </span>

                <span className="text-sm font-medium text-white">

                  {probability !== undefined
                    ? `${(probability * 100).toFixed(2)}%`
                    : '—'
                  }

                </span>

              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-white/5">

                <div
                  style={{
                    width: `${
                      (probability ?? 0) * 100
                    }%`,
                  }}
                  className={`h-full rounded-full transition-all duration-500 ${
                    active
                      ? 'bg-[#b9a5d8]'
                      : 'bg-[#665579]'
                  }`}
                />

              </div>

            </div>
          )
        })}

      </div>

      {/* Calibrated confidence */}

      <div className="mt-7 rounded-xl border border-white/10 bg-[#171522] p-5">

        <p className="text-xs text-[#a99fb5]">
          Calibrated model confidence
        </p>

        <p className="mt-2 text-3xl font-semibold text-[#83c5b9]">

          {prediction
            ? `${(
                prediction.calibratedConfidence * 100
              ).toFixed(2)}%`
            : '—'
          }

        </p>

        <p className="mt-3 text-xs leading-6 text-[#a99fb5]">
          Confidence describes the model's estimated
          classification certainty, not the probability
          of implantation or pregnancy.
        </p>

      </div>

      <div className="mt-5 flex items-start gap-3">

        <Info
          size={18}
          className="shrink-0 text-[#b9a5d8]"
        />

        <p className="text-xs leading-6 text-[#a99fb5]">
          Classes 1–5 represent the research dataset's
          morphology labels. They are not universal
          clinical blastocyst grades.
        </p>

      </div>

    </section>
  )
}
