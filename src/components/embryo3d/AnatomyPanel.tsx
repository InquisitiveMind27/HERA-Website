
import {
  CheckCircle,
  Info,
  ScanEye,
} from 'lucide-react'

import {
  anatomyInformation,
} from '../../data/embryoStages'

import type {
  AnatomyStructure,
  StageInformation,
} from '../../data/embryoStages'

interface Props {
  stage: StageInformation
  highlighted: AnatomyStructure
  onHighlight: (structure: AnatomyStructure) => void
}

export default function AnatomyPanel({
  stage,
  highlighted,
  onHighlight,
}: Props) {
  const structures: AnatomyStructure[] = [
    'none',
    ...stage.structures,
  ]

  const selected = anatomyInformation[highlighted]

  return (
    <aside className="space-y-6">

      {/* Developmental information */}

      <section className="rounded-3xl border border-[#e9e0e7] bg-white p-7">

        <span className="inline-block rounded-full bg-[#e8dced] px-4 py-2 text-xs font-semibold text-[#59354e]">
          APPROXIMATELY DAY {stage.day}
        </span>

        <h2 className="mt-5 text-3xl font-semibold text-[#59354e]">
          {stage.title}
        </h2>

        <p className="mt-2 text-sm font-semibold text-[#986681]">
          {stage.subtitle}
        </p>

        <p className="mt-5 text-sm leading-7 text-[#766475]">
          {stage.description}
        </p>

        <h3 className="mt-7 font-semibold text-[#59354e]">
          Developmental characteristics
        </h3>

        <div className="mt-4 space-y-4">

          {stage.features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-3"
            >
              <CheckCircle
                size={18}
                className="mt-0.5 shrink-0 text-[#649b91]"
              />

              <span className="text-sm leading-6 text-[#766475]">
                {feature}
              </span>
            </div>
          ))}

        </div>

      </section>

      {/* Anatomical highlighting */}

      <section className="rounded-3xl border border-[#e9e0e7] bg-white p-7">

        <div className="flex items-center gap-3">

          <ScanEye
            size={27}
            className="text-[#986681]"
          />

          <h3 className="text-xl font-semibold text-[#59354e]">
            Explore anatomy
          </h3>

        </div>

        <p className="mt-3 text-sm leading-7 text-[#766475]">
          Select a structure to highlight it within
          the three-dimensional model.
        </p>

        <div className="mt-5 space-y-3">

          {structures.map((structure) => {
            const item = anatomyInformation[structure]
            const active = highlighted === structure

            return (
              <button
                key={structure}
                type="button"
                aria-pressed={active}
                onClick={() => onHighlight(structure)}
                className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition ${
                  active
                    ? 'border-[#986681] bg-[#f3edf5] text-[#59354e]'
                    : 'border-[#e9e0e7] text-[#766475] hover:bg-[#faf7fa]'
                }`}
              >

                <span
                  style={{ backgroundColor: item.color }}
                  className="h-4 w-4 shrink-0 rounded-full"
                />

                <span className="flex-1">
                  {item.name}
                </span>

                {active && (
                  <CheckCircle
                    size={17}
                    className="text-[#986681]"
                  />
                )}

              </button>
            )
          })}

        </div>

        <div className="mt-6 rounded-xl bg-[#f3edf5] p-5">

          <h4 className="font-semibold text-[#59354e]">
            {selected.name}
          </h4>

          <p className="mt-3 text-sm leading-7 text-[#766475]">
            {selected.description}
          </p>

        </div>

      </section>

      {/* Scientific limitations */}

      <section className="flex items-start gap-3 rounded-2xl border border-[#e9e0e7] bg-[#faf7fa] p-5">

        <Info
          size={21}
          className="shrink-0 text-[#986681]"
        />

        <p className="text-xs leading-6 text-[#766475]">
          These models are simplified educational
          illustrations. Cell counts, colors, dimensions,
          and developmental timing are not exact biological
          measurements or clinical grading criteria.
        </p>

      </section>

    </aside>
  )
}
