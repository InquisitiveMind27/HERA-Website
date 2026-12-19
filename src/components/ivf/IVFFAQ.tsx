
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { ivfFAQs } from '../../data/ivf'

export default function IVFFAQ() {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section className="space-y-4">

      {ivfFAQs.map((item, index) => (
        <article
          key={item.question}
          className="overflow-hidden rounded-2xl border border-[#e9e0e7] bg-white"
        >

          <button
            type="button"
            aria-expanded={expanded === index}
            aria-controls={`ivf-faq-${index}`}
            onClick={() =>
              setExpanded(expanded === index ? null : index)
            }
            className="flex w-full items-center justify-between gap-4 p-6 text-left font-semibold text-[#59354e]"
          >

            {item.question}

            <ChevronDown
              size={22}
              className={`shrink-0 transition-transform ${
                expanded === index ? 'rotate-180' : ''
              }`}
            />

          </button>

          <AnimatePresence initial={false}>

            {expanded === index && (
              <motion.div
                id={`ivf-faq-${index}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >

                <p className="border-t border-[#eee6ed] bg-[#faf7fa] p-6 text-sm leading-8 text-[#766475]">
                  {item.answer}
                </p>

              </motion.div>
            )}

          </AnimatePresence>

        </article>
      ))}

    </section>
  )
}
