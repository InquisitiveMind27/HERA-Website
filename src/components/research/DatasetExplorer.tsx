
import { useState } from 'react'
import { datasetSummary } from '../../data/researchMetrics'

type DatasetSplit = 'all' | 'training' | 'validation' | 'testing'

const splits = [
  {
    id: 'training',
    label: 'Training',
    count: datasetSummary.training,
    color: '#b9a5d8',
    description: 'Used for model fitting and training-only feature preprocessing.',
  },
  {
    id: 'validation',
    label: 'Validation',
    count: datasetSummary.validation,
    color: '#83c5b9',
    description: 'Used for model selection, calibration and uncertainty policy selection.',
  },
  {
    id: 'testing',
    label: 'Held-out testing',
    count: datasetSummary.testing,
    color: '#e7bb78',
    description: 'Used for final evaluation of the frozen model and uncertainty policy.',
  },
]

const classDistribution = [
  { grade: 1, training: 331, validation: 71, testing: 71 },
  { grade: 2, training: 288, validation: 61, testing: 62 },
  { grade: 3, training: 331, validation: 71, testing: 71 },
  { grade: 4, training: 256, validation: 55, testing: 55 },
  { grade: 5, training: 502, validation: 108, testing: 107 },
]

const filters: { id: DatasetSplit; label: string }[] = [
  { id: 'all', label: 'All images' },
  { id: 'training', label: 'Training' },
  { id: 'validation', label: 'Validation' },
  { id: 'testing', label: 'Testing' },
]

export default function DatasetExplorer() {
  const [selectedSplit, setSelectedSplit] =
    useState<DatasetSplit>('all')

  const chartData = classDistribution.map((item) => ({
    grade: item.grade,
    count:
      selectedSplit === 'all'
        ? item.training + item.validation + item.testing
        : item[selectedSplit],
  }))

  const total = chartData.reduce(
    (sum, item) => sum + item.count,
    0,
  )

  const maximum = Math.max(
    ...chartData.map((item) => item.count),
  )

  return (
    <section id="dataset" className="scroll-mt-28">

      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#b9a5d8]">
        02 / Dataset
      </p>

      <h2 className="text-3xl font-semibold text-white">
        Understanding the research dataset
      </h2>

      <p className="mt-3 text-[#b8b1c4]">
        Explore the distribution of 2,440 embryo morphology
        images across five reference classes.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">

        <div className="rounded-2xl border border-white/10 bg-[#211e2d] p-6">

          <h3 className="text-lg font-semibold text-white">
            Dataset partition
          </h3>

          <p className="mt-5 text-5xl font-semibold text-[#b9a5d8]">
            2,440
          </p>

          <p className="mt-2 text-sm text-[#b8b1c4]">
            Total research images
          </p>

          <div className="mt-6 flex h-5 overflow-hidden rounded-full">
            {splits.map((split) => (
              <div
                key={split.id}
                title={`${split.label}: ${split.count} images`}
                style={{
                  width: `${split.count / datasetSummary.total * 100}%`,
                  backgroundColor: split.color,
                }}
              />
            ))}
          </div>

          <div className="mt-7 space-y-5">
            {splits.map((split) => (
              <div key={split.id}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: split.color }}
                    />
                    <span className="text-sm text-white">
                      {split.label}
                    </span>
                  </div>

                  <span className="text-sm font-medium text-white">
                    {split.count.toLocaleString()} ·{' '}
                    {(split.count / datasetSummary.total * 100).toFixed(0)}%
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#b8b1c4]">
                  {split.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#211e2d] p-6">

          <h3 className="text-lg font-semibold text-white">
            Morphology class distribution
          </h3>

          <div className="mt-5 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={selectedSplit === filter.id}
                onClick={() => setSelectedSplit(filter.id)}
                className={`rounded-lg px-3 py-2 text-xs transition ${
                  selectedSplit === filter.id
                    ? 'bg-[#b9a5d8] text-[#171522]'
                    : 'bg-white/5 text-[#b8b1c4] hover:bg-white/10'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <p
            aria-live="polite"
            className="mt-5 text-sm text-[#b8b1c4]"
          >
            {total.toLocaleString()} images in selected dataset
          </p>

          <div className="mt-6 space-y-5">
            {chartData.map((item) => (
              <div key={item.grade}>

                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-white">
                    Class {item.grade}
                  </span>

                  <span className="text-[#b8b1c4]">
                    {item.count} ·{' '}
                    {(item.count / total * 100).toFixed(1)}%
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-[#b9a5d8] transition-all duration-500"
                    style={{
                      width: `${item.count / maximum * 100}%`,
                    }}
                  />
                </div>

              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#b8b1c4]">
            Bar lengths are scaled to the largest class in
            the selected dataset.
          </p>

        </div>

      </div>

      <div className="mt-6 rounded-2xl border border-[#e7bb78]/20 bg-[#e7bb78]/5 p-5">
        <h3 className="font-medium text-[#e7bb78]">
          Dataset integrity and limitations
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#b8b1c4]">
          Stratified splitting was performed with seed 42.
          No image-path overlap was identified between splits.
          However, patient-level independence could not be
          verified, and external clinical validation has not
          been performed.
        </p>
      </div>

    </section>
  )
}
