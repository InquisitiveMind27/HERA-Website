
import { useState } from 'react'
import { motion } from 'motion/react'
import { CalendarDays, Activity } from 'lucide-react'
import { cyclePhases } from '../../data/womensHealth'

export default function CycleExplorer() {
  const [selected, setSelected] = useState(0)
  const phase = cyclePhases[selected]

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-10">

      <div className="mb-8 flex items-center gap-4">
        <CalendarDays size={32} className="text-[#986681]" />

        <div>
          <h3 className="text-2xl font-semibold text-[#59354e]">
            Explore the menstrual cycle
          </h3>

          <p className="mt-1 text-sm text-[#806d7c]">
            Select a phase to understand its biological role.
          </p>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">

        <div>
          <div className="mx-auto max-w-[340px]">
            <svg
              viewBox="0 0 300 300"
              className="w-full"
              role="img"
              aria-label="Conceptual menstrual cycle phase diagram"
            >
              {cyclePhases.map((item, index) => (
                <circle
                  key={item.name}
                  cx="150"
                  cy="150"
                  r="105"
                  fill="none"
                  stroke={item.color}
                  strokeWidth={selected === index ? 40 : 30}
                  strokeDasharray="153 507"
                  transform={`rotate(${index * 90 - 90} 150 150)`}
                  opacity={selected === index ? 1 : 0.35}
                  className="transition-all duration-300"
                />
              ))}

              <text
                x="150"
                y="140"
                textAnchor="middle"
                fill="#59354e"
                fontSize="32"
                fontWeight="600"
              >
                28
              </text>

              <text
                x="150"
                y="165"
                textAnchor="middle"
                fill="#806d7c"
                fontSize="13"
              >
                Day example
              </text>
            </svg>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {cyclePhases.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                className={`rounded-xl border p-3 text-left text-sm transition ${
                  selected === index
                    ? 'border-[#986681] bg-[#f4edf5]'
                    : 'border-[#e9e0e7] hover:bg-[#faf7fa]'
                }`}
              >
                <span
                  className="mr-2 inline-block h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-[#faf7fa] p-7"
        >
          <Activity
            size={32}
            style={{ color: phase.color }}
            className="mb-5"
          />

          <p className="text-xs font-semibold uppercase tracking-wider text-[#986681]">
            {phase.days}
          </p>

          <h4 className="mt-3 text-3xl font-semibold text-[#59354e]">
            {phase.name}
          </h4>

          <p className="mt-5 leading-7 text-[#766475]">
            {phase.description}
          </p>

          <h5 className="mt-7 font-semibold text-[#59354e]">
            Hormonal changes
          </h5>

          <p className="mt-2 text-sm leading-7 text-[#766475]">
            {phase.hormones}
          </p>

          <h5 className="mt-7 font-semibold text-[#59354e]">
            Reproductive significance
          </h5>

          <p className="mt-2 text-sm leading-7 text-[#766475]">
            {phase.fertility}
          </p>
        </motion.div>

      </div>

      <p className="mt-8 border-t border-[#e9e0e7] pt-5 text-xs leading-6 text-[#806d7c]">
        This is a conceptual educational diagram. Segments
        represent topics, not proportional phase durations.
        Menstrual cycle lengths and ovulation timing vary.
        This tool does not predict individual fertile days.
      </p>

    </section>
  )
}
