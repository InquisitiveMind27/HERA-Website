
import { useState } from 'react'
import { ChevronDown, HeartPulse } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import type { HealthCondition } from '../../data/womensHealth'

interface Props {
  condition: HealthCondition
}

export default function ConditionCard({ condition }: Props) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="overflow-hidden rounded-3xl border border-[#e9e0e7] bg-white shadow-sm">
      <div className="p-7">

        <div
          style={{ backgroundColor: condition.color }}
          className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
        >
          <HeartPulse size={28} className="text-[#59354e]" />
        </div>

        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#986681]">
          {condition.subtitle}
        </p>

        <h3 className="text-2xl font-semibold text-[#59354e]">
          {condition.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-[#766475]">
          {condition.description}
        </p>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-controls={`details-${condition.id}`}
          className="mt-6 flex w-full items-center justify-between border-t border-[#eee6ed] pt-5 text-sm font-semibold text-[#59354e]"
        >
          {expanded ? 'Show less' : 'Explore condition'}

          <ChevronDown
            size={20}
            className={`transition-transform ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={`details-${condition.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-6 bg-[#faf7fa] p-7">

              <div>
                <h4 className="mb-3 font-semibold text-[#59354e]">
                  Common symptoms or findings
                </h4>

                <ul className="list-disc space-y-2 pl-5 text-sm text-[#766475]">
                  {condition.symptoms.map((symptom) => (
                    <li key={symptom}>{symptom}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 font-semibold text-[#59354e]">
                  Potential fertility impact
                </h4>

                <p className="text-sm leading-7 text-[#766475]">
                  {condition.fertilityImpact}
                </p>
              </div>

              <div>
                <h4 className="mb-2 font-semibold text-[#59354e]">
                  Management and care
                </h4>

                <p className="text-sm leading-7 text-[#766475]">
                  {condition.management}
                </p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  )
}
