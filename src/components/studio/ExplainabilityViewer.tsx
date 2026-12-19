
import { useEffect, useState } from 'react'

import {
  ScanEye,
  Layers,
  Maximize2,
  X,
  Info,
  Activity,
} from 'lucide-react'

import type {
  ResearchPrediction,
} from '../../types/research'

type ViewMode =
  | 'input'
  | 'heatmap'
  | 'overlay'
  | 'comparison'

interface Props {
  prediction: ResearchPrediction | null
}

interface ExpandedImage {
  src: string
  title: string
}

const viewModes: {
  id: ViewMode
  label: string
}[] = [
  { id: 'input', label: 'Input images' },
  { id: 'heatmap', label: 'Sensitivity maps' },
  { id: 'overlay', label: 'Overlays' },
  { id: 'comparison', label: 'Full comparison' },
]

export default function ExplainabilityViewer({
  prediction,
}: Props) {

  const [viewMode, setViewMode] =
    useState<ViewMode>('overlay')

  const [expanded, setExpanded] =
    useState<ExpandedImage | null>(null)

  const explanation = prediction?.explainability

  useEffect(() => {
    if (!expanded) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setExpanded(null)
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    )

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )
    }
  }, [expanded])

  function renderImage(
    src: string,
    title: string
  ) {
    return (
      <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-black">

        <img
          src={src}
          crossOrigin="anonymous"
          alt={title}
          className="block h-auto w-full object-contain"
        />

        <button
          type="button"
          onClick={() =>
            setExpanded({ src, title })
          }
          aria-label={`Expand ${title}`}
          className="absolute right-3 top-3 rounded-lg border border-white/10 bg-black/70 p-2 text-white transition hover:bg-black"
        >
          <Maximize2 size={17} />
        </button>

      </div>
    )
  }

  const globalImage =
    viewMode === 'input'
      ? prediction?.originalImage
      : viewMode === 'heatmap'
        ? explanation?.globalHeatmap
        : explanation?.globalOverlay

  const regionalImage =
    viewMode === 'input'
      ? prediction?.regionalImage
      : viewMode === 'heatmap'
        ? explanation?.regionalHeatmap
        : explanation?.regionalOverlay

  const colorLimit =
    explanation?.sharedColorLimit ?? 0

  const globalSensitivity =
    explanation?.globalMeanAbsoluteSensitivity ?? 0

  const regionalSensitivity =
    explanation?.regionalMeanAbsoluteSensitivity ?? 0

  const maxSensitivity = Math.max(
    globalSensitivity,
    regionalSensitivity,
    0.000001
  )

  return (
    <section className="rounded-3xl border border-white/10 bg-[#211e2d] p-5 md:p-6">

      {/* SECTION HEADER */}

      <div className="mb-3 flex items-center gap-2 text-[#b9a5d8]">
        <ScanEye size={18} />

        <span className="text-xs font-semibold uppercase tracking-widest">
          Model interpretability
        </span>
      </div>

      <h3 className="text-xl font-semibold text-white">
        Dual-Branch Explainability
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[#b8b1c4]">
        Investigate how localized image occlusion
        changes the frozen model's predicted-class
        output across its global and regional
        feature branches.
      </p>

      {!prediction || !explanation ? (

        <div className="mt-6 rounded-2xl border border-dashed border-white/15 p-10 text-center">

          <Layers
            size={34}
            className="mx-auto mb-4 text-[#91899e]"
          />

          <p className="text-sm text-[#b8b1c4]">
            Select a research example to explore
            its saved explainability results.
          </p>

        </div>

      ) : (

        <>

          {/* METHOD INFORMATION */}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#b9a5d8]/15 bg-[#b9a5d8]/5 p-4">

            <div>
              <p className="text-xs text-[#91899e]">
                Explanation method
              </p>

              <p className="mt-1 text-sm font-medium text-[#d9d2e4]">
                {explanation.method}
              </p>
            </div>

            <div>
              <p className="text-xs text-[#91899e]">
                Explained prediction
              </p>

              <p className="mt-1 text-sm font-medium text-[#b9a5d8]">
                Class {prediction.predictedClass}
              </p>
            </div>

          </div>

          {/* VIEW MODE SELECTOR */}

          <div className="my-5 grid grid-cols-2 gap-2 lg:grid-cols-4">

            {viewModes.map((mode) => (

              <button
                key={mode.id}
                type="button"
                aria-pressed={viewMode === mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`rounded-xl border px-3 py-3 text-xs font-medium transition ${
                  viewMode === mode.id
                    ? 'border-[#b9a5d8]/50 bg-[#b9a5d8]/15 text-[#d9c7f0]'
                    : 'border-white/10 bg-[#171522] text-[#b8b1c4] hover:border-white/30'
                }`}
              >
                {mode.label}
              </button>

            ))}

          </div>

          {/* IMAGE VISUALIZATION */}

          {viewMode === 'comparison' ? (

            <div>
              {renderImage(
                explanation.comparison,
                'Full scientific comparison'
              )}

              <p className="mt-3 text-xs leading-relaxed text-[#91899e]">
                Saved scientific figure containing
                encoder inputs, signed sensitivity
                maps, overlays and the shared
                numerical color scale.
              </p>
            </div>

          ) : (

            <div className="grid gap-4 md:grid-cols-2">

              <div className="rounded-2xl border border-white/10 bg-[#171522] p-3">

                <div className="mb-3">
                  <p className="text-sm font-medium text-white">
                    Global branch
                  </p>

                  <p className="mt-1 text-xs text-[#91899e]">
                    Full-image representation
                  </p>
                </div>

                {globalImage &&
                  renderImage(
                    globalImage,
                    `Global ${viewMode}`
                  )
                }

              </div>

              <div className="rounded-2xl border border-white/10 bg-[#171522] p-3">

                <div className="mb-3">
                  <p className="text-sm font-medium text-white">
                    Regional branch
                  </p>

                  <p className="mt-1 text-xs text-[#91899e]">
                    Adaptive regional representation
                  </p>
                </div>

                {regionalImage &&
                  renderImage(
                    regionalImage,
                    `Regional ${viewMode}`
                  )
                }

              </div>

            </div>

          )}

          {/* SIGNED SENSITIVITY LEGEND */}

          {(viewMode === 'heatmap' ||
            viewMode === 'overlay') && (

            <div className="mt-5 rounded-2xl border border-white/10 bg-[#171522] p-4">

              <p className="mb-3 text-xs font-medium text-[#d9d2e4]">
                Shared signed sensitivity scale
              </p>

              <div
                className="h-4 rounded-md"
                style={{
                  background:
                    'linear-gradient(to right, #3b4cc0, #8db0fe, #dddddd, #f4987a, #b40426)',
                }}
              />

              <div className="mt-2 flex justify-between text-xs text-[#b8b1c4]">

                <span>
                  -{colorLimit.toFixed(3)}
                </span>

                <span>0</span>

                <span>
                  +{colorLimit.toFixed(3)}
                </span>

              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">

                <div>
                  <p className="text-xs font-medium text-[#8db0fe]">
                    Negative sensitivity
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-[#91899e]">
                    Occlusion increased the
                    predicted-class logit.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#f4987a]">
                    Positive sensitivity
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-[#91899e]">
                    Occlusion decreased the
                    predicted-class logit.
                  </p>
                </div>

              </div>

            </div>

          )}

          {/* QUANTITATIVE BRANCH COMPARISON */}

          <div className="mt-5 rounded-2xl border border-white/10 bg-[#171522] p-5">

            <div className="mb-5 flex items-center gap-2">

              <Activity
                size={17}
                className="text-[#83c5b9]"
              />

              <h4 className="text-sm font-medium text-white">
                Mean Absolute Sensitivity
              </h4>

            </div>

            {[
              {
                name: 'Global branch',
                value: globalSensitivity,
                color: '#b9a5d8',
              },
              {
                name: 'Regional branch',
                value: regionalSensitivity,
                color: '#83c5b9',
              },
            ].map((branch) => (

              <div
                key={branch.name}
                className="mb-5"
              >

                <div className="mb-2 flex justify-between gap-3 text-xs">

                  <span className="text-[#b8b1c4]">
                    {branch.name}
                  </span>

                  <span
                    className="font-semibold"
                    style={{ color: branch.color }}
                  >
                    {branch.value.toFixed(6)}
                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">

                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${
                        branch.value /
                        maxSensitivity *
                        100
                      }%`,
                      backgroundColor: branch.color,
                    }}
                  />

                </div>

              </div>

            ))}

            <p className="text-xs leading-relaxed text-[#91899e]">
              Mean absolute predicted-class logit
              change across occluded regions.
              Bars are scaled relative to the larger
              branch value for this example.
              These values are not probabilities or
              learned fusion weights.
            </p>

          </div>

          {/* SCIENTIFIC METHOD */}

          <div className="mt-5 rounded-2xl border border-white/10 p-4">

            <h4 className="mb-3 text-sm font-medium text-white">
              Explanation methodology
            </h4>

            <div className="grid grid-cols-2 gap-3">

              {[
                ['Occlusion window', '32 × 32 px'],
                ['Sliding stride', '16 px'],
                ['Positions per branch', '169'],
                ['Target output', 'Predicted-class logit'],
              ].map(([label, value]) => (

                <div
                  key={label}
                  className="rounded-xl bg-[#171522] p-3"
                >

                  <p className="text-xs text-[#91899e]">
                    {label}
                  </p>

                  <p className="mt-1 text-sm text-[#d9d2e4]">
                    {value}
                  </p>

                </div>

              ))}

            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#91899e]">
              Each branch is evaluated independently
              by occluding regions of its input while
              keeping the other branch fixed.
            </p>

          </div>

          {/* RESEARCH LIMITATIONS */}

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#b9a5d8]/15 bg-[#b9a5d8]/5 p-4">

            <Info
              size={18}
              className="mt-0.5 shrink-0 text-[#b9a5d8]"
            />

            <p className="text-xs leading-relaxed text-[#b8b1c4]">
              These sensitivity maps characterize
              experimental model behavior. They do
              not establish biological causality,
              clinically validated embryo structures,
              implantation potential or pregnancy
              outcomes.
            </p>

          </div>

        </>

      )}

      {/* EXPANDED IMAGE VIEWER */}

      {expanded && (

        <div
          role="dialog"
          aria-modal="true"
          aria-label={expanded.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-8"
          onClick={() => setExpanded(null)}
        >

          <div
            className="relative w-full max-w-6xl rounded-2xl border border-white/10 bg-[#171522] p-4"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="mb-4 flex items-center justify-between gap-4">

              <h4 className="text-sm font-medium text-white">
                {expanded.title}
              </h4>

              <button
                type="button"
                autoFocus
                aria-label="Close expanded image"
                onClick={() => setExpanded(null)}
                className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20"
              >
                <X size={22} />
              </button>

            </div>

            <img
              src={expanded.src}
              crossOrigin="anonymous"
              alt={expanded.title}
              className="mx-auto max-h-[80vh] max-w-full object-contain"
            />

          </div>

        </div>

      )}

    </section>
  )
}
