
import { useState } from 'react'
import { Download } from 'lucide-react'

import {
  ablationStudyMetadata,
  ablationSummary,
} from '../../data/researchDashboardData'

import AblationComparisonChart, {
  metricLabels,
} from './AblationComparisonChart'

import type {
  AblationMetric,
} from './AblationComparisonChart'

import AblationResultsTable from './AblationResultsTable'
import SeedPerformanceExplorer from './SeedPerformanceExplorer'
import StudyInterpretation from './StudyInterpretation'

const studyOrder = [
  'dinov2_ablation',
  'dinov2_ablation_v2',
  'localization_ablation',
  'hierarchy_ablation',
  'regularization_ablation',
  'encoder_ablation',
  'multiscale_ablation',
  'capacity_ablation',
  'final_encoder_ablation',
]

const studies = studyOrder.map((id) => ({
  id,
  title:
    ablationSummary.find((row) => row.study === id)
      ?.study_title ?? id,
}))

const metrics: AblationMetric[] = [
  'accuracy',
  'balanced_accuracy',
  'macro_f1',
]

export default function AblationExplorer() {
  const [study, setStudy] =
    useState('dinov2_ablation')

  const [metric, setMetric] =
    useState<AblationMetric>('macro_f1')

  const [selected, setSelected] =
    useState('concatenation')

  const meanKey = `${metric}_mean` as const

  const rows = ablationSummary
    .filter((row) => row.study === study)
    .sort((a, b) => b[meanKey] - a[meanKey])

  const studyRunCount = rows.reduce((sum, row) => sum + row.runs, 0)

  const selectedRow =
    rows.find(
      (row) => row.configuration_name === selected,
    ) ?? rows[0]

  const seedCount =
    ablationStudyMetadata.find(
      (row) => row.study === study,
    )?.distinctSeeds ?? 0

  function changeStudy(nextStudy: string) {
    setStudy(nextStudy)

    const nextRows = ablationSummary
      .filter((row) => row.study === nextStudy)
      .sort((a, b) => b[meanKey] - a[meanKey])

    setSelected(
      nextRows[0]?.configuration_name ?? '',
    )
  }

  function downloadCSV() {
    if (rows.length === 0) return

    const headers = [
      'study',
      'study_title',
      'configuration_name',
      'runs',
      'accuracy_mean',
      'accuracy_std',
      'balanced_accuracy_mean',
      'balanced_accuracy_std',
      'macro_f1_mean',
      'macro_f1_std',
    ] as const

    const escapeCSV = (value: string | number) =>
      `"${String(value).replace(/"/g, '""')}"`

    const csv = [
      headers.join(','),
      ...rows.map((row) =>
        headers
          .map((header) => escapeCSV(row[header]))
          .join(','),
      ),
    ].join('\r\n')

    const blob = new Blob(
      [csv],
      { type: 'text/csv;charset=utf-8;' },
    )

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = `HERA_${study}_summary.csv`

    document.body.appendChild(link)
    link.click()
    link.remove()

    window.setTimeout(
      () => URL.revokeObjectURL(url),
      1000,
    )
  }

  return (
    <section
      id="ablations"
      className="min-w-0 w-full scroll-mt-28"
    >

      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#b9a5d8]">
        05 / Experimental ablation studies
      </p>

      <h2 className="text-3xl font-semibold text-white">
        The experiments behind HERA
      </h2>

      <p className="mt-3 max-w-3xl leading-relaxed text-[#b8b1c4]">
        Explore the systematic experimental comparisons used
        to investigate feature fusion, adaptive localization,
        training objectives, regularization and encoder design.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">

        {[
          {
            label: 'Experimental run records',
            value: ablationSummary.reduce((sum, row) => sum + row.runs, 0),
          },
          {
            label: 'Study-level configurations',
            value: ablationSummary.length,
          },
          {
            label: 'Experimental studies',
            value: studies.length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="min-w-0 w-full rounded-2xl border border-white/10 bg-[#211e2d] p-4 sm:p-6"
          >
            <p className="text-sm text-[#b8b1c4]">
              {item.label}
            </p>

            <p className="mt-3 text-4xl font-semibold text-[#b9a5d8]">
              {item.value}
            </p>
          </div>
        ))}

      </div>

      <div className="mt-6 min-w-0 w-full rounded-2xl border border-white/10 bg-[#211e2d] p-4 sm:p-6">

        <div className="grid min-w-0 grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">

          <div className="min-w-0">

            <label
              htmlFor="ablation-study"
              className="mb-3 block text-sm font-medium text-white"
            >
              Experimental study
            </label>

            <select
              id="ablation-study"
              value={study}
              onChange={(event) =>
                changeStudy(event.target.value)
              }
              className="w-full min-w-0 max-w-full rounded-xl border border-white/10 bg-[#171522] px-4 py-3 text-sm text-white outline-none focus:border-[#b9a5d8]"
            >
              {studies.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.title}
                </option>
              ))}
            </select>

          </div>

          <div>

            <p className="mb-3 text-sm font-medium text-white">
              Comparison metric
            </p>

            <div className="flex flex-wrap gap-2">

              {metrics.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={metric === item}
                  onClick={() => setMetric(item)}
                  className={`rounded-lg px-3 py-3 text-xs transition ${
                    metric === item
                      ? 'bg-[#b9a5d8] text-[#171522]'
                      : 'bg-white/5 text-[#b8b1c4] hover:bg-white/10'
                  }`}
                >
                  {metricLabels[item]}
                </button>
              ))}

            </div>

          </div>

          <button
            type="button"
            onClick={downloadCSV}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#b9a5d8]/30 px-4 py-3 text-sm text-[#b9a5d8] transition hover:bg-[#b9a5d8]/10"
          >
            <Download size={17} />
            Export CSV
          </button>

        </div>

        <div className="mt-6 border-t border-white/10 pt-6">

          <h3 className="text-xl font-semibold text-white">
            {studies.find((item) => item.id === study)?.title}
          </h3>

          <div className="mt-5 grid grid-cols-3 gap-4">

            {[
              {
                label: 'Run records',
                value: studyRunCount,
              },
              {
                label: 'Configurations',
                value: rows.length,
              },
              {
                label: 'Distinct seeds',
                value: seedCount,
              },
            ].map((item) => (
              <div key={item.label}>

                <p className="text-3xl font-semibold text-[#83c5b9]">
                  {item.value}
                </p>

                <p className="mt-1 text-xs text-[#b8b1c4]">
                  {item.label}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>

      {selectedRow && (

        <>

          <div className="mt-6 grid min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">

            <AblationComparisonChart
              rows={rows}
              metric={metric}
              selected={selectedRow.configuration_name}
              onSelect={setSelected}
            />

            <SeedPerformanceExplorer
              study={study}
              configuration={selectedRow.configuration_name}
              metric={metric}
              summary={selectedRow}
            />

          </div>

          <div className="mt-6 min-w-0">

            <AblationResultsTable
              rows={rows}
              metric={metric}
              selected={selectedRow.configuration_name}
              onSelect={setSelected}
            />

          </div>

          <div className="mt-6 min-w-0">

            <StudyInterpretation study={study} />

          </div>

        </>

      )}

      <div className="mt-6 rounded-xl border border-[#e7bb78]/20 bg-[#e7bb78]/5 p-5">

        <h3 className="text-sm font-semibold text-[#e7bb78]">
          Experimental transparency
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#b8b1c4]">
          These are validation experiments rather than held-out
          test results. Some baseline results recur across
          multiple studies. The 220 experimental run records
          should therefore not be interpreted as 220 independently
          executed training experiments. Comparisons are intended
          primarily within each study.
        </p>

      </div>

    </section>
  )
}
