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
  const hasProbabilities =
    (prediction?.probabilities?.length ?? 0) > 0

  const confidence = prediction?.calibratedConfidence

  const retained =
    prediction?.reviewStatus === 'accepted'

  const deferred =
    prediction?.reviewStatus === 'deferred'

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

      <div className="mt-6 rounded-2xl border border-[#b9a5d8]/20 bg-[#b9a5d8]/5 p-6">

        <p className="text-xs font-semibold tracking-wider text-[#b9a5d8]">
          {deferred
            ? 'RESEARCH CANDIDATE - DEFERRED'
            : 'MODEL PREDICTION'}
        </p>

        <p className="mt-4 text-4xl font-semibold text-white">
          {prediction
            ? `Class ${prediction.predictedClass}`
            : '\u2014'}
        </p>

        <p className="mt-3 text-sm text-[#a99fb5]">
          {deferred
            ? 'Experimental candidate shown for research analysis only. Classification was withheld.'
            : prediction
              ? 'Experimental morphology classification'
              : 'Awaiting research analysis'}
        </p>

      </div>

      {hasProbabilities ? (

        <>
          <h3 className="mt-7 text-sm font-semibold text-white">
            Class probability distribution
          </h3>

          <div className="mt-5 space-y-5">

            {morphologyClasses.map((grade) => {

              const probability =
                prediction?.probabilities?.find(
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
                        : '\u2014'}
                    </span>

                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-white/5">

                    <div
                      style={{
                        width: `${(probability ?? 0) * 100}%`,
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
        </>

      ) : prediction ? (

        <div className="mt-7 rounded-xl border border-white/10 bg-[#171522] p-5">

          <h3 className="text-sm font-semibold text-white">
            Research classification outcome
          </h3>

          <div className="mt-4 flex items-center justify-between gap-3">

            <span className="text-sm text-[#a99fb5]">
              Reference morphology
            </span>

            <span className="text-sm font-medium text-white">
              {prediction.referenceClass
                ? `Class ${prediction.referenceClass}`
                : 'Unavailable'}
            </span>

          </div>

          <div className="mt-4 flex items-center justify-between gap-3">

            <span className="text-sm text-[#a99fb5]">
              Candidate agreement
            </span>

            <span className={`text-sm font-medium ${
              prediction.correct === true
                ? 'text-[#83c5b9]'
                : prediction.correct === false
                  ? 'text-amber-300'
                  : 'text-[#a99fb5]'
            }`}>
              {prediction.correct === true
                ? 'Correct'
                : prediction.correct === false
                  ? 'Incorrect'
                  : 'Unavailable'}
            </span>

          </div>

          <p className="mt-4 text-xs leading-6 text-[#91899e]">
            Individual numerical probabilities are not
            included in the public research demonstration.
          </p>

        </div>

      ) : null}

      <div className="mt-7 rounded-xl border border-white/10 bg-[#171522] p-5">

        <p className="text-xs text-[#a99fb5]">
          {confidence !== undefined
            ? 'Calibrated model confidence'
            : 'Model confidence assessment'}
        </p>

        <p className={`mt-2 font-semibold ${
          deferred
            ? 'text-amber-300'
            : 'text-[#83c5b9]'
        } ${
          confidence !== undefined
            ? 'text-3xl'
            : 'text-xl'
        }`}>

          {confidence !== undefined
            ? `${(confidence * 100).toFixed(2)}%`
            : retained
              ? 'Meets confidence criterion'
              : deferred
                ? 'Deferred due to uncertainty'
                : 'Awaiting analysis'}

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
          Classes 1-5 represent the research dataset's
          morphology labels. They are not universal
          clinical blastocyst grades.
        </p>

      </div>

    </section>
  )
}