
import {
  ShieldCheck,
  AlertTriangle,
  Clock,
  Info,
} from 'lucide-react'

import type {
  ResearchPrediction,
} from '../../types/research'

import {
  selectiveResults,
} from '../../data/researchMetrics'

interface Props {
  prediction: ResearchPrediction | null
}

export default function UncertaintyPanel({
  prediction,
}: Props) {

  const status =
    prediction?.reviewStatus ?? 'unavailable'

  const accepted = status === 'accepted'
  const deferred = status === 'deferred'

  const StatusIcon = accepted
    ? ShieldCheck
    : deferred
      ? AlertTriangle
      : Clock

  const statusColor = accepted
    ? '#83c5b9'
    : deferred
      ? '#e6bd80'
      : '#b9a5d8'

  const statusTitle = accepted
    ? 'Prediction retained'
    : deferred
      ? 'Deferred — human review recommended'
      : 'Awaiting analysis'

  const statusDescription = accepted
    ? 'The prediction satisfies the experimental retention criterion. This does not establish clinical suitability or correctness.'
    : deferred
      ? 'The prediction does not satisfy the experimental retention criterion. Human review is recommended in a research context.'
      : 'The uncertainty assessment will appear when a research example or model result becomes available.'

  return (
    <section className="rounded-3xl border border-white/10 bg-[#211e2d] p-6">

      <div className="flex items-center gap-3">

        <ShieldCheck
          size={26}
          className="text-[#83c5b9]"
        />

        <div>

          <h2 className="text-xl font-semibold text-white">
            Uncertainty assessment
          </h2>

          <p className="mt-1 text-xs text-[#a99fb5]">
            Selective classification and abstention
          </p>

        </div>

      </div>

      {/* Individual research decision */}

      <div
        style={{
          borderColor: `${statusColor}40`,
          backgroundColor: `${statusColor}08`,
        }}
        className="mt-6 rounded-2xl border p-6"
      >

        <StatusIcon
          size={34}
          style={{ color: statusColor }}
        />

        <h3
          style={{ color: statusColor }}
          className="mt-4 text-lg font-semibold"
        >
          {statusTitle}
        </h3>

        <p className="mt-3 text-sm leading-7 text-[#b8b1c4]">
          {statusDescription}
        </p>

      </div>

      {/* Aggregate research evidence */}

      <div className="mt-7 border-t border-white/10 pt-6">

        <p className="text-xs font-semibold tracking-wider text-[#b9a5d8]">
          HELD-OUT RESEARCH EVIDENCE
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">

          <div className="rounded-xl bg-[#171522] p-4">

            <p className="text-xs text-[#a99fb5]">
              Selective accuracy
            </p>

            <p className="mt-3 text-2xl font-semibold text-[#83c5b9]">

              {(selectiveResults.accuracy * 100)
                .toFixed(2)}%

            </p>

          </div>

          <div className="rounded-xl bg-[#171522] p-4">

            <p className="text-xs text-[#a99fb5]">
              Coverage
            </p>

            <p className="mt-3 text-2xl font-semibold text-[#b9a5d8]">

              {(selectiveResults.coverage * 100)
                .toFixed(2)}%

            </p>

          </div>

        </div>

        {/* Coverage distribution */}

        <div className="mt-6">

          <div className="flex justify-between gap-3 text-xs">

            <span className="text-[#83c5b9]">
              {selectiveResults.retained} retained
            </span>

            <span className="text-[#b9a5d8]">
              {selectiveResults.deferred} deferred
            </span>

          </div>

          <div className="mt-3 flex h-3 overflow-hidden rounded-full">

            <div
              style={{
                width: `${selectiveResults.coverage * 100}%`,
              }}
              className="bg-[#83c5b9]"
            />

            <div
              style={{
                width: `${
                  (1 - selectiveResults.coverage) * 100
                }%`,
              }}
              className="bg-[#77628e]"
            />

          </div>

          <p className="mt-3 text-xs text-[#a99fb5]">
            366 held-out test images
          </p>

        </div>

        {/* Severe error capture */}

        <div className="mt-6 rounded-xl border border-white/10 bg-[#171522] p-5">

          <p className="text-xs text-[#a99fb5]">
            Severe classification errors deferred
          </p>

          <p className="mt-3 text-3xl font-semibold text-[#83c5b9]">
            76.19%
          </p>

          <p className="mt-3 text-xs leading-6 text-[#a99fb5]">
            16 of 21 errors involving a difference
            of at least two morphology classes
            were deferred in the held-out evaluation.
          </p>

        </div>

      </div>

      <div className="mt-5 flex items-start gap-3">

        <Info
          size={18}
          className="shrink-0 text-[#b9a5d8]"
        />

        <p className="text-xs leading-6 text-[#a99fb5]">
          Deferral is an experimental model behavior,
          not an actual referral to a healthcare
          professional. Retained predictions may
          still be incorrect.
        </p>

      </div>

    </section>
  )
}
