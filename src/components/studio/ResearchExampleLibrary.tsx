

import {
  Database,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  AlertCircle,
  LoaderCircle,
} from 'lucide-react'

import type {
  ResearchExample,
} from '../../types/research'

interface Props {
  examples: ResearchExample[]
  filtered: ResearchExample[]
  classFilter: string
  decisionFilter: string
  outcomeFilter: string
  onClassFilterChange: (value: string) => void
  onDecisionFilterChange: (value: string) => void
  onOutcomeFilterChange: (value: string) => void
  onResetFilters: () => void
  selectedId: string | null
  onSelect: (example: ResearchExample) => void
  loading: boolean
  error: string | null
  onRetry: () => void
}

export default function ResearchExampleLibrary({
  examples,
  filtered,
  classFilter,
  decisionFilter,
  outcomeFilter,
  onClassFilterChange,
  onDecisionFilterChange,
  onOutcomeFilterChange,
  onResetFilters,
  selectedId,
  onSelect,
  loading,
  error,
  onRetry,
}: Props) {
  const currentIndex = filtered.findIndex(
    (example) => example.id === selectedId
  )

  function navigate(direction: number) {
    const nextIndex = currentIndex + direction

    if (
      nextIndex >= 0 &&
      nextIndex < filtered.length
    ) {
      onSelect(filtered[nextIndex])
    }
  }

  const selectStyle =
    'w-full rounded-xl border border-white/10 ' +
    'bg-[#171522] px-3 py-3 text-sm ' +
    'text-[#d9d2e4] outline-none ' +
    'focus:border-[#b9a5d8]'

  return (
    <section className="rounded-3xl border border-white/10 bg-[#211e2d] p-4 sm:p-6 md:p-8">

      <div className="flex flex-wrap items-start justify-between gap-4">

        <div>
          <div className="mb-2 flex items-center gap-2 text-[#b9a5d8]">
            <Database size={18} />
            <span className="text-xs font-semibold uppercase tracking-widest">
              Research dataset
            </span>
          </div>

          <h3 className="text-2xl font-semibold text-white">
            Research Example Library
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#b8b1c4]">
            Explore saved validation examples from
            HERA's frozen research model, including
            correct predictions, classification errors
            and uncertainty-based deferrals.
          </p>
        </div>

        <span className="rounded-full border border-[#83c5b9]/20 bg-[#83c5b9]/10 px-4 py-2 text-xs text-[#83c5b9]">
          Private research library
        </span>

      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-3 py-16 text-[#b9a5d8]">
          <LoaderCircle
            className="animate-spin"
            size={24}
          />
          Loading research examples...
        </div>
      ) : error ? (
        <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6">

          <AlertCircle
            className="mb-3 text-amber-300"
            size={26}
          />

          <h4 className="font-medium text-white">
            Research library unavailable
          </h4>

          <p className="mt-2 text-sm text-[#b8b1c4]">
            {error}
          </p>

          <p className="mt-2 text-sm text-[#b8b1c4]">
            Make sure the local HERA FastAPI
            server is running.
          </p>

          <button
            onClick={onRetry}
            className="mt-4 flex items-center gap-2 rounded-xl bg-[#b9a5d8] px-4 py-2 text-sm font-medium text-[#171522]"
          >
            <RefreshCw size={15} />
            Retry connection
          </button>

        </div>
      ) : (
        <>
          <div className="mt-7 grid gap-3 md:grid-cols-3">

            <label className="text-xs text-[#b8b1c4]">
              Reference morphology class

              <select
                value={classFilter}
                onChange={(e) =>
                  onClassFilterChange(e.target.value)
                }
                className={`mt-2 ${selectStyle}`}
              >
                <option value="all">
                  All morphology classes
                </option>

                {[1, 2, 3, 4, 5].map((grade) => (
                  <option
                    key={grade}
                    value={grade}
                  >
                    Class {grade}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs text-[#b8b1c4]">
              Uncertainty decision

              <select
                value={decisionFilter}
                onChange={(e) =>
                  onDecisionFilterChange(e.target.value)
                }
                className={`mt-2 ${selectStyle}`}
              >
                <option value="all">
                  All decisions
                </option>
                <option value="accepted">
                  Retained
                </option>
                <option value="deferred">
                  Deferred
                </option>
              </select>
            </label>

            <label className="text-xs text-[#b8b1c4]">
              Classification outcome

              <select
                value={outcomeFilter}
                onChange={(e) =>
                  onOutcomeFilterChange(e.target.value)
                }
                className={`mt-2 ${selectStyle}`}
              >
                <option value="all">
                  All outcomes
                </option>
                <option value="correct">
                  Correct predictions
                </option>
                <option value="incorrect">
                  Incorrect predictions
                </option>
              </select>
            </label>

          </div>

          <div className="my-5 flex flex-wrap items-center justify-between gap-3">

            <p className="text-sm text-[#b8b1c4]">
              Showing {filtered.length} of{' '}
              {examples.length} validation examples
            </p>

            <button
              onClick={onResetFilters}
              className="min-h-11 text-sm text-[#b9a5d8] hover:text-white sm:min-h-0"
            >
              Reset filters
            </button>

          </div>

          {filtered.length > 0 && (
            <p className="mb-3 text-xs leading-5 text-[#b8b1c4] sm:hidden">
              One example at a time. Use Previous and Next to browse matching examples.
            </p>
          )}

          {filtered.length === 0 ? (
            <div className="rounded-xl border border-white/10 p-8 text-center text-sm text-[#b8b1c4]">
              No research examples match these filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:max-h-[440px] sm:grid-cols-3 sm:overflow-y-auto sm:pr-2 lg:grid-cols-5">

              {filtered.map((example) => {
                const p = example.prediction

                const selected =
                  example.id === selectedId

                const retained =
                  p.reviewStatus === 'accepted'

                return (
                  <button
                    key={example.id}
                    onClick={() => onSelect(example)}
                    aria-pressed={selected}
                    className={`${selected ? 'block' : 'hidden sm:block'} min-w-0 overflow-hidden rounded-2xl border text-left transition ${
                      selected
                        ? 'border-[#b9a5d8] bg-[#30283e] ring-1 ring-[#b9a5d8]'
                        : 'border-white/10 bg-[#171522] hover:border-[#b9a5d8]/50'
                    }`}
                  >

                    <div className="aspect-square max-h-[240px] overflow-hidden bg-black sm:max-h-none">

                      <img
                        src={example.thumbnail}
                        crossOrigin="anonymous"
                        alt={example.title}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />

                    </div>

                    <div className="p-4 sm:p-3">

                      <p className="text-xs font-medium text-white">
                        {example.title}
                      </p>

                      <p className="mt-1 text-xs text-[#b8b1c4]">
                        Reference: {p.referenceClass}
                        {' · '}
                        Pred: {p.predictedClass}
                      </p>

                      <p
                        className={`mt-2 text-xs ${
                          retained
                            ? 'text-[#83c5b9]'
                            : 'text-amber-300'
                        }`}
                      >
                        {retained
                          ? 'Retained'
                          : 'Deferred'}
                      </p>

                      <p className="mt-1 text-[11px] text-[#b8b1c4]">
                        {p.correct === true
                          ? 'Correct prediction'
                          : p.correct === false
                            ? 'Incorrect prediction'
                            : 'Outcome unavailable'}
                      </p>

                    </div>

                  </button>
                )
              })}

            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-5">

            <button
              onClick={() => navigate(-1)}
              disabled={currentIndex <= 0}
              className="flex items-center gap-1 rounded-xl border border-white/10 px-3 py-3 text-sm sm:gap-2 sm:px-4 sm:py-2 text-[#d9d2e4] disabled:opacity-30"
            >
              <ChevronLeft size={17} />
              Previous
            </button>

            <span className="text-xs text-[#b8b1c4]">
              {currentIndex >= 0
                ? `${currentIndex + 1} / ${filtered.length}`
                : 'No matching examples'}
            </span>

            <button
              onClick={() => navigate(1)}
              disabled={
                filtered.length === 0 ||
                currentIndex >= filtered.length - 1
              }
              className="flex items-center gap-1 rounded-xl border border-white/10 px-3 py-3 text-sm sm:gap-2 sm:px-4 sm:py-2 text-[#d9d2e4] disabled:opacity-30"
            >
              Next
              <ChevronRight size={17} />
            </button>

          </div>

        </>
      )}

      <p className="mt-5 text-xs leading-relaxed text-[#91899e]">
        These 25 class-balanced validation examples
        illustrate model behavior. They are not the
        independent held-out test evaluation and
        must not be interpreted as clinical advice.
      </p>

    </section>
  )
}
