
import { useState } from 'react'
import { motion } from 'motion/react'
import {
  ClipboardList,
  Activity,
  CircleDot,
  Microscope,
  Dna,
  ScanEye,
  Snowflake,
  HeartPulse,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'

import { ivfStages } from '../../data/ivf'

const icons = [
  ClipboardList,
  Activity,
  CircleDot,
  Microscope,
  Dna,
  ScanEye,
  Snowflake,
  HeartPulse,
]

export default function IVFJourney() {
  const [selected, setSelected] = useState(0)
  const stage = ivfStages[selected]
  const StageIcon = icons[selected]

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-10">

      <h3 className="text-3xl font-semibold text-[#59354e]">
        Your IVF journey, step by step
      </h3>

      <p className="mt-3 text-[#766475]">
        Select a stage to explore its purpose and procedures.
      </p>

      <div className="mt-8 h-2 overflow-hidden rounded-full bg-[#eee6ed]">
        <motion.div
          animate={{
            width: `${((selected + 1) / ivfStages.length) * 100}%`,
          }}
          className="h-full rounded-full bg-[#986681]"
        />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.5fr]">

        <div className="space-y-3">

          {ivfStages.map((item, index) => {
            const Icon = icons[index]

            return (
              <button
                key={item.title}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                  selected === index
                    ? 'border-[#59354e] bg-[#59354e] text-white'
                    : 'border-[#e9e0e7] bg-[#faf7fa] text-[#59354e]'
                }`}
              >
                <Icon size={23} className="shrink-0" />

                <div>
                  <p className="text-xs opacity-70">
                    Stage {index + 1}
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    {item.title}
                  </p>
                </div>
              </button>
            )
          })}

        </div>

        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-[#faf7fa] p-7 md:p-9"
        >

          <div
            style={{ backgroundColor: stage.color }}
            className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl"
          >
            <StageIcon size={42} className="text-[#59354e]" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-[#986681]">
            {stage.timing}
          </p>

          <h4 className="mt-4 text-3xl font-semibold text-[#59354e]">
            {stage.title}
          </h4>

          <p className="mt-5 leading-8 text-[#766475]">
            {stage.description}
          </p>

          <h5 className="mt-8 font-semibold text-[#59354e]">
            What may happen during this stage
          </h5>

          <div className="mt-4 space-y-4">

            {stage.procedures.map((procedure) => (
              <div key={procedure} className="flex items-start gap-3">

                <CheckCircle
                  size={19}
                  className="mt-0.5 shrink-0 text-[#649b91]"
                />

                <p className="text-sm leading-6 text-[#766475]">
                  {procedure}
                </p>

              </div>
            ))}

          </div>

          <div className="mt-8 rounded-xl border border-[#e9e0e7] bg-white p-5">

            <h5 className="font-semibold text-[#59354e]">
              Purpose
            </h5>

            <p className="mt-2 text-sm leading-7 text-[#766475]">
              {stage.purpose}
            </p>

          </div>

          {selected === 5 && (
            <div className="mt-5 rounded-xl bg-[#e4efed] p-5 text-sm leading-7 text-[#416e65]">
              HERA's research focuses on automated day-5
              embryo morphology classification and
              uncertainty-aware deferral for human review.
              It is not a clinical decision-making system.
            </div>
          )}

        </motion.div>

      </div>

      <div className="mt-8 flex items-center justify-between border-t border-[#e9e0e7] pt-6">

        <button
          type="button"
          disabled={selected === 0}
          onClick={() => setSelected(selected - 1)}
          className="flex items-center gap-2 rounded-full border border-[#d8c3d9] px-5 py-3 text-[#59354e] disabled:opacity-30"
        >
          <ArrowLeft size={18} /> Previous
        </button>

        <span className="text-sm text-[#806d7c]">
          {selected + 1} / {ivfStages.length}
        </span>

        <button
          type="button"
          disabled={selected === ivfStages.length - 1}
          onClick={() => setSelected(selected + 1)}
          className="flex items-center gap-2 rounded-full bg-[#59354e] px-5 py-3 text-white disabled:opacity-30"
        >
          Next <ArrowRight size={18} />
        </button>

      </div>

    </section>
  )
}
