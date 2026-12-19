
import { Snowflake, CalendarDays, Info } from 'lucide-react'

const comparisons = [
  {
    category: 'Timing',
    fresh: 'Transfer during the ovarian stimulation and retrieval cycle.',
    frozen: 'Transfer during a subsequent treatment cycle.',
  },
  {
    category: 'Cryopreservation',
    fresh: 'The transferred embryo has not been previously frozen.',
    frozen: 'The embryo is vitrified and later warmed before transfer.',
  },
  {
    category: 'Uterine preparation',
    fresh: 'Occurs within the stimulation cycle.',
    frozen: 'May involve a natural or medicated preparation cycle.',
  },
  {
    category: 'Clinical considerations',
    fresh: 'Depends on hormonal response, uterine conditions, and other clinical factors.',
    frozen: 'May allow additional recovery, preparation, or testing time.',
  },
  {
    category: 'Financial considerations',
    fresh: 'May avoid separate frozen transfer expenses for that transfer.',
    frozen: 'May involve freezing, storage, preparation, and transfer expenses.',
  },
]

export default function TransferComparison() {
  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-10">

      <h3 className="text-3xl font-semibold text-[#59354e]">
        Fresh versus frozen embryo transfer
      </h3>

      <p className="mt-3 leading-7 text-[#766475]">
        Both approaches are used in reproductive medicine.
        Their suitability depends on individual clinical circumstances.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">

        <div className="rounded-2xl bg-[#f4e7ed] p-6">

          <CalendarDays size={34} className="mb-4 text-[#986681]" />

          <h4 className="text-xl font-semibold text-[#59354e]">
            Fresh embryo transfer
          </h4>

          <p className="mt-3 text-sm leading-7 text-[#766475]">
            An embryo is transferred during the same treatment
            cycle in which the eggs were retrieved.
          </p>

        </div>

        <div className="rounded-2xl bg-[#e4edf5] p-6">

          <Snowflake size={34} className="mb-4 text-[#7596a9]" />

          <h4 className="text-xl font-semibold text-[#59354e]">
            Frozen embryo transfer
          </h4>

          <p className="mt-3 text-sm leading-7 text-[#766475]">
            A previously cryopreserved embryo is warmed
            and transferred during a subsequent cycle.
          </p>

        </div>

      </div>

      <div className="mt-8 overflow-x-auto">

        <table className="w-full min-w-[600px] text-left text-sm">

          <thead className="bg-[#59354e] text-white">
            <tr>
              <th className="p-4">Consideration</th>
              <th className="p-4">Fresh transfer</th>
              <th className="p-4">Frozen transfer</th>
            </tr>
          </thead>

          <tbody>
            {comparisons.map((item, index) => (
              <tr
                key={item.category}
                className={
                  index % 2 === 0
                    ? 'bg-[#faf7fa]'
                    : 'bg-white'
                }
              >
                <th
                  scope="row"
                  className="p-4 font-semibold text-[#59354e]"
                >
                  {item.category}
                </th>

                <td className="p-4 leading-7 text-[#766475]">
                  {item.fresh}
                </td>

                <td className="p-4 leading-7 text-[#766475]">
                  {item.frozen}
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

      <div className="mt-8 flex items-start gap-4 rounded-xl bg-[#faf7fa] p-5">

        <Info size={22} className="shrink-0 text-[#986681]" />

        <p className="text-sm leading-7 text-[#766475]">
          Neither approach is universally superior.
          Treatment decisions should consider individual
          medical circumstances and professional guidance.
        </p>

      </div>

    </section>
  )
}
