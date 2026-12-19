
import { useState } from 'react'
import { motion } from 'motion/react'
import { fertilizationMethods } from '../../data/fertility'

export default function FertilizationExplorer() {
  const [selected, setSelected] = useState(0)
  const method = fertilizationMethods[selected]

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-10">

      <h3 className="text-3xl font-semibold text-[#59354e]">
        How fertilization occurs in the laboratory
      </h3>

      <p className="mt-3 text-[#766475]">
        Explore two established methods of assisted fertilization.
      </p>

      <div className="my-8 grid gap-3 md:grid-cols-2">

        {fertilizationMethods.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={`rounded-xl border p-4 text-sm font-semibold transition ${
              selected === index
                ? 'border-[#59354e] bg-[#59354e] text-white'
                : 'border-[#e9e0e7] text-[#59354e]'
            }`}
          >
            {item.name}
          </button>
        ))}

      </div>

      <div className="grid items-center gap-10 lg:grid-cols-2">

        <div className="rounded-3xl bg-[#f5edf6] p-6">

          <svg
            viewBox="0 0 400 300"
            className="w-full"
            role="img"
            aria-label={`Conceptual illustration of ${method.name}`}
          >

            <circle
              cx="200"
              cy="150"
              r="100"
              fill="#f8e9f4"
              stroke="#b99ac7"
              strokeWidth="7"
            />

            <circle
              cx="200"
              cy="150"
              r="84"
              fill="#e6cce7"
              stroke="#b99ac7"
              strokeWidth="2"
            />

            <circle
              cx="200"
              cy="150"
              r="25"
              fill="#b38ebc"
              stroke="#805b7b"
              strokeWidth="2"
            />

            {selected === 0 ? (
              <g fill="#805b7b">
                {Array.from({ length: 7 }, (_, index) => {
                  const angle = index * Math.PI * 2 / 7

                  return (
                    <g
                      key={index}
                      transform={`translate(${200 + Math.cos(angle) * 117} ${150 + Math.sin(angle) * 117}) rotate(${angle * 180 / Math.PI})`}
                    >
                      <ellipse cx="0" cy="0" rx="9" ry="5" />
                      <path
                        d="M8 0 Q22 -12 35 0"
                        fill="none"
                        stroke="#805b7b"
                        strokeWidth="2.5"
                      />
                    </g>
                  )
                })}
              </g>
            ) : (
              <>
                <path
                  d="M0 132 L90 132 L115 143
                     L115 157 L90 168 L0 168 Z"
                  fill="#c5d8e4"
                  stroke="#7596a9"
                  strokeWidth="2"
                />

                <path
                  d="M400 140 L310 140 L210 147
                     L210 153 L310 160 L400 160 Z"
                  fill="#e0edf4"
                  stroke="#7596a9"
                  strokeWidth="2"
                />

                <ellipse
                  cx="220"
                  cy="150"
                  rx="7"
                  ry="4"
                  fill="#805b7b"
                />

                <path
                  d="M227 150 Q239 140 250 150"
                  fill="none"
                  stroke="#805b7b"
                  strokeWidth="2"
                />
              </>
            )}

          </svg>

          <p className="mt-4 text-center text-xs text-[#806d7c]">
            Simplified illustration of {method.name}
          </p>

        </div>

        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <h4 className="text-3xl font-semibold text-[#59354e]">
            {method.name}
          </h4>

          <p className="mt-5 leading-8 text-[#766475]">
            {method.description}
          </p>

          <div className="mt-7 space-y-4">

            {method.steps.map((step, index) => (
              <div key={step} className="flex items-start gap-4">

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eae3f4] text-sm font-semibold text-[#59354e]">
                  {index + 1}
                </span>

                <p className="pt-1 text-sm leading-6 text-[#766475]">
                  {step}
                </p>

              </div>
            ))}

          </div>

          <div className="mt-7 rounded-xl bg-[#faf7fa] p-5">
            <h5 className="font-semibold text-[#59354e]">
              Clinical considerations
            </h5>

            <p className="mt-2 text-sm leading-7 text-[#766475]">
              {method.considerations}
            </p>
          </div>

        </motion.div>

      </div>

    </section>
  )
}
