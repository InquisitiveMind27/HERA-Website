
import { useState } from 'react'
import { CalendarDays } from 'lucide-react'

const commonEvents = [
  {
    timing: 'Before stimulation',
    title: 'Preparation and consultation',
    description: 'Testing and treatment planning.',
    color: '#d9c3e4',
  },
  {
    timing: 'Approximately 8–14 days',
    title: 'Ovarian stimulation',
    description: 'Medication and clinical monitoring.',
    color: '#d9a8bd',
  },
  {
    timing: 'After stimulation',
    title: 'Trigger and egg retrieval',
    description: 'Final maturation and egg collection.',
    color: '#b5a2d0',
  },
  {
    timing: 'Day of retrieval through the following several days',
    title: 'Fertilization and embryo culture',
    description: 'Insemination or ICSI typically occurs on retrieval day, with fertilization assessed the next day. Embryos are cultured for several days; blastocyst development typically occurs on days 5–7.',
    color: '#a8ccc4',
  },
]

const freshEvents = [
  ...commonEvents,
  {
    timing: 'During the retrieval cycle',
    title: 'Fresh embryo transfer',
    description: 'Transfer if clinically appropriate.',
    color: '#c6a16c',
  },
  {
    timing: 'Approximately 9–14 days after transfer',
    title: 'Pregnancy testing',
    description: 'Blood testing and clinical follow-up.',
    color: '#b99ac7',
  },
]

const frozenEvents = [
  ...commonEvents,
  {
    timing: 'After embryo development',
    title: 'Embryo cryopreservation',
    description: 'Suitable embryos are vitrified.',
    color: '#a8c9dd',
  },
  {
    timing: 'A subsequent treatment cycle',
    title: 'Endometrial preparation',
    description: 'Preparation for frozen embryo transfer.',
    color: '#d9a8bd',
  },
  {
    timing: 'When clinically appropriate',
    title: 'Frozen embryo transfer',
    description: 'A thawed embryo may be transferred.',
    color: '#c6a16c',
  },
  {
    timing: 'Approximately 9–14 days after transfer',
    title: 'Pregnancy testing',
    description: 'Blood testing and clinical follow-up.',
    color: '#b99ac7',
  },
]

export default function TreatmentCalendar() {
  const [pathway, setPathway] = useState<'fresh' | 'frozen'>('fresh')

  const events =
    pathway === 'fresh' ? freshEvents : frozenEvents

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-10">

      <div className="flex items-center gap-4">

        <CalendarDays size={36} className="text-[#986681]" />

        <div>
          <h3 className="text-3xl font-semibold text-[#59354e]">
            Understanding the treatment timeline
          </h3>

          <p className="mt-2 text-sm text-[#766475]">
            Compare two illustrative IVF pathways.
          </p>
        </div>

      </div>

      <div className="my-8 grid gap-3 sm:grid-cols-2">

        {(['fresh', 'frozen'] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={pathway === item}
            onClick={() => setPathway(item)}
            className={`rounded-xl border p-4 font-semibold transition ${
              pathway === item
                ? 'border-[#59354e] bg-[#59354e] text-white'
                : 'border-[#e9e0e7] text-[#59354e]'
            }`}
          >
            {item === 'fresh'
              ? 'Fresh transfer pathway'
              : 'Frozen transfer pathway'}
          </button>
        ))}

      </div>

      <div className="space-y-4">

        {events.map((event, index) => (
          <div
            key={event.title}
            className="flex items-start gap-5 rounded-2xl border border-[#e9e0e7] bg-[#faf7fa] p-5"
          >

            <div
              style={{ backgroundColor: event.color }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-semibold text-[#59354e]"
            >
              {index + 1}
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#986681]">
                {event.timing}
              </p>

              <h4 className="mt-2 text-lg font-semibold text-[#59354e]">
                {event.title}
              </h4>

              <p className="mt-2 text-sm leading-6 text-[#766475]">
                {event.description}
              </p>
            </div>

          </div>
        ))}

      </div>

      <p className="mt-7 border-t border-[#e9e0e7] pt-5 text-xs leading-6 text-[#806d7c]">
        These are illustrative treatment pathways, not
        personalized schedules. Medication timing,
        monitoring, retrieval, and transfer decisions
        must be determined by a qualified fertility specialist.
      </p>

    </section>
  )
}
