
import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Microscope } from 'lucide-react'
import { embryoStages } from '../../data/fertility'

export default function EmbryoTimeline() {
  const [selected, setSelected] = useState(0)
  const stage = embryoStages[selected]

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-10">

      <h3 className="text-3xl font-semibold text-[#59354e]">
        The beginning of embryonic development
      </h3>

      <p className="mt-3 text-[#766475]">
        Explore the stages from fertilization to blastocyst.
      </p>

      <div className="my-8 grid grid-cols-2 gap-3 md:grid-cols-6">
        {embryoStages.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={`rounded-xl border p-4 text-center transition ${
              selected === index
                ? 'border-[#59354e] bg-[#59354e] text-white'
                : 'border-[#e9e0e7] bg-[#faf7fa] text-[#59354e]'
            }`}
          >
            <p className="text-sm font-semibold">{item.day}</p>
            <p className="mt-2 text-xs">{item.name}</p>
          </button>
        ))}
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-2">

        <motion.div
          key={selected}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl bg-[#f5edf6] p-6"
        >

          <svg
            viewBox="0 0 320 320"
            className="mx-auto w-full max-w-[380px]"
            role="img"
            aria-label={`Conceptual illustration of ${stage.name}`}
          >

            <circle
              cx="160"
              cy="160"
              r="135"
              fill="#faf3f7"
              stroke="#b99ac7"
              strokeWidth="8"
            />

            {selected <= 1 && (
              <>
                <circle
                  cx="160"
                  cy="160"
                  r="119"
                  fill="#e6cce7"
                  stroke="#b99ac7"
                  strokeWidth="3"
                />

                <circle
                  cx={selected === 0 ? 160 : 132}
                  cy="155"
                  r="29"
                  fill="#b38ebc"
                  stroke="#805b7b"
                  strokeWidth="2"
                />

                {selected === 1 && (
                  <circle
                    cx="190"
                    cy="155"
                    r="29"
                    fill="#b38ebc"
                    stroke="#805b7b"
                    strokeWidth="2"
                  />
                )}

                {selected === 0 && (
                  <g>
                    <ellipse
                      cx="250"
                      cy="100"
                      rx="9"
                      ry="15"
                      fill="#805b7b"
                      transform="rotate(40 250 100)"
                    />
                    <path
                      d="M260 90 Q285 60 305 78"
                      fill="none"
                      stroke="#805b7b"
                      strokeWidth="4"
                    />
                  </g>
                )}
              </>
            )}

            {selected === 2 &&
              [
                [105, 105],
                [215, 105],
                [105, 215],
                [215, 215],
              ].map(([x, y], index) => (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="55"
                  fill={stage.color}
                  stroke="#805b7b"
                  strokeWidth="2"
                />
              ))}

            {selected === 3 &&
              Array.from({ length: 8 }, (_, index) => {
                const angle = index * Math.PI * 2 / 8

                return (
                  <circle
                    key={index}
                    cx={160 + Math.cos(angle) * 76}
                    cy={160 + Math.sin(angle) * 76}
                    r="40"
                    fill={stage.color}
                    stroke="#805b7b"
                    strokeWidth="2"
                  />
                )
              })}

            {selected === 4 &&
              Array.from({ length: 24 }, (_, index) => {
                const angle = index * 2.39996
                const radius = Math.sqrt(index) * 19

                return (
                  <circle
                    key={index}
                    cx={160 + Math.cos(angle) * radius}
                    cy={160 + Math.sin(angle) * radius}
                    r="25"
                    fill={stage.color}
                    stroke="#805b7b"
                    strokeWidth="1.5"
                  />
                )
              })}

            {selected === 5 && (
              <>
                <circle
                  cx="160"
                  cy="160"
                  r="110"
                  fill="#dcecf2"
                />

                {Array.from({ length: 34 }, (_, index) => {
                  const angle = index * Math.PI * 2 / 34

                  return (
                    <circle
                      key={index}
                      cx={160 + Math.cos(angle) * 112}
                      cy={160 + Math.sin(angle) * 112}
                      r="12"
                      fill="#b99ac7"
                      stroke="#805b7b"
                    />
                  )
                })}

                {Array.from({ length: 18 }, (_, index) => {
                  const angle = index * 2.39996
                  const radius = Math.sqrt(index) * 9

                  return (
                    <circle
                      key={index}
                      cx={102 + Math.cos(angle) * radius}
                      cy={185 + Math.sin(angle) * radius}
                      r="13"
                      fill="#986681"
                      stroke="#805b7b"
                    />
                  )
                })}
              </>
            )}

          </svg>

          <p className="mt-4 text-center text-xs text-[#806d7c]">
            Conceptual illustration — not to scale
          </p>

        </motion.div>

        <motion.div
          key={`description-${selected}`}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#986681]">
            {stage.day}
          </p>

          <h4 className="mt-3 text-4xl font-semibold text-[#59354e]">
            {stage.name}
          </h4>

          <p className="mt-5 leading-8 text-[#766475]">
            {stage.description}
          </p>

          <h5 className="mt-7 font-semibold text-[#59354e]">
            Biological development
          </h5>

          <p className="mt-2 leading-7 text-[#766475]">
            {stage.biology}
          </p>

          <h5 className="mt-7 font-semibold text-[#59354e]">
            Clinical significance
          </h5>

          <p className="mt-2 leading-7 text-[#766475]">
            {stage.clinical}
          </p>

          {selected === 5 && (
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#e4efed] p-4 text-sm text-[#416e65]">
              <Microscope size={24} className="shrink-0" />
              HERA investigates day-5 embryo morphology assessment.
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
          {selected + 1} / {embryoStages.length}
        </span>

        <button
          type="button"
          disabled={selected === embryoStages.length - 1}
          onClick={() => setSelected(selected + 1)}
          className="flex items-center gap-2 rounded-full bg-[#59354e] px-5 py-3 text-white disabled:opacity-30"
        >
          Next <ArrowRight size={18} />
        </button>

      </div>

      <p className="mt-6 text-xs leading-6 text-[#806d7c]">
        Embryonic development varies between embryos.
        These illustrations and timings are educational
        examples rather than clinical assessment criteria.
      </p>

    </section>
  )
}
