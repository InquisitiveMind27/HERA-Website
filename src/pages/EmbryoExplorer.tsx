
import {
  useState,
  useEffect,
  lazy,
  Suspense,
} from 'react'

import { Link } from 'react-router-dom'

import {
  ArrowRight,
  ArrowLeft,
  Microscope,
  Info,
  ScanEye,
  Layers,
  Dna,
} from 'lucide-react'

import ExplorerControls from '../components/embryo3d/ExplorerControls'
import AnatomyPanel from '../components/embryo3d/AnatomyPanel'

import {
  embryoStages,
} from '../data/embryoStages'

import type {
  AnatomyStructure,
} from '../data/embryoStages'

const EmbryoScene = lazy(
  () => import('../components/embryo3d/EmbryoScene')
)

export default function EmbryoExplorer() {
  const [stageIndex, setStageIndex] = useState(4)

  const [autoRotate, setAutoRotate] = useState(false)

  const [crossSection, setCrossSection] = useState(true)

  const [zonaOpacity, setZonaOpacity] = useState(0.2)

  const [highlighted, setHighlighted] =
    useState<AnatomyStructure>('none')

  const [resetKey, setResetKey] = useState(0)

  const [fullscreen, setFullscreen] = useState(false)

  const [showLabels, setShowLabels] = useState(false)

  const stage = embryoStages[stageIndex]

  useEffect(() => {
    if (!fullscreen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setFullscreen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )

      document.body.style.overflow = previousOverflow
    }
  }, [fullscreen])

function changeStage(index: number) {
  setStageIndex(index)
  setHighlighted('none')
  setCrossSection(index === 4 || index === 5)
}

function resetView() {
  setAutoRotate(false)
  setCrossSection(stageIndex === 4 || stageIndex === 5)
  setZonaOpacity(0.2)
  setHighlighted('none')
  setResetKey((previous) => previous + 1)
}

  return (
    <main>

      {/* HERO */}

      <section className="bg-gradient-to-br from-[#302633] to-[#171522] text-white">

        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 md:gap-12 md:py-24 lg:grid-cols-[2fr_1fr]">

          <div>

            <p className="mb-5 text-xs font-semibold tracking-widest text-[#c6a9c8]">
              HERA · INTERACTIVE SCIENTIFIC VISUALIZATION
            </p>

            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              Explore the earliest stages of human development.
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 md:mt-7 md:text-lg md:leading-8 text-[#d4c5d2]">
              Discover how a fertilized egg develops into
              a blastocyst through interactive,
              three-dimensional educational models.
            </p>

            <a
              href="#explorer"
              className="mt-6 inline-flex w-full items-center justify-center gap-3 sm:w-auto md:mt-8 rounded-full bg-[#e8dced] px-7 py-4 font-semibold text-[#59354e]"
            >
              Launch 3D explorer
              <ArrowRight size={19} />
            </a>

          </div>

          <div className="flex justify-center">

            <div className="flex h-48 w-48 md:h-64 md:w-64 items-center justify-center rounded-full border border-white/10 bg-white/5">

              <ScanEye
                size={120}
                strokeWidth={1}
                className="h-20 w-20 text-[#c6a9c8] md:h-[120px] md:w-[120px]"
              />

            </div>

          </div>

        </div>

      </section>

      {/* EXPLORER INTRODUCTION */}

      <section
        id="explorer"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-10 sm:px-6 md:py-16"
      >

        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 01 · DEVELOPMENTAL EXPLORER
        </p>

        <h2 className="text-3xl font-semibold text-[#59354e] md:text-4xl">
          Human embryo development in 3D
        </h2>

        <p className="mt-5 max-w-4xl leading-8 text-[#766475]">
          Choose a developmental stage, rotate the embryo,
          adjust its outer-layer transparency, and explore
          individual anatomical structures.
        </p>

        {/* DEVELOPMENT TIMELINE */}

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">

          {embryoStages.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={stageIndex === index}
              onClick={() => changeStage(index)}
              className={`rounded-2xl border p-3 text-left sm:p-5 transition ${
                stageIndex === index
                  ? 'border-[#59354e] bg-[#59354e] text-white shadow-lg'
                  : 'border-[#e9e0e7] bg-white text-[#59354e] hover:bg-[#f3edf5]'
              }`}
            >

              <p className={`text-xs font-semibold ${
                stageIndex === index
                  ? 'text-[#e8dced]'
                  : 'text-[#986681]'
              }`}>
                DAY {item.day}
              </p>

              <p className="mt-3 text-sm font-semibold">
                {item.title}
              </p>

            </button>
          ))}

        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#e9e0e7]">

          <div
            style={{
              width: `${
                (stageIndex + 1) /
                embryoStages.length * 100
              }%`,
            }}
            className="h-full rounded-full bg-[#986681] transition-all"
          />

        </div>

        {/* MAIN INTERACTIVE WORKSPACE */}

        <div className="mt-6 grid min-w-0 items-start gap-6 md:mt-10 md:gap-8 lg:grid-cols-[1.8fr_1fr]">

          <div className="min-w-0 space-y-5">

            <div
              role={fullscreen ? 'dialog' : undefined}
              aria-modal={fullscreen ? true : undefined}
              aria-label={
                fullscreen
                  ? 'Expanded embryo visualization'
                  : undefined
              }
              className={
                fullscreen
                  ? 'fixed inset-0 z-[100] overflow-y-auto bg-[#171522] p-4 md:p-8'
                  : 'space-y-5'
              }
            >

              <div className={
                fullscreen
                  ? 'mx-auto max-w-6xl space-y-5'
                  : 'space-y-5'
              }>

                <Suspense
                  fallback={
                    <div className="flex h-[360px] md:h-[480px] items-center justify-center rounded-3xl bg-[#171522]">

                      <div className="text-center">

                        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-white/10 border-t-[#c6a9c8]" />

                        <p className="mt-5 text-sm text-[#d4c5d2]">
                          Loading 3D visualization...
                        </p>

                      </div>

                    </div>
                  }
                >

                  <EmbryoScene
                    stage={stage.id}
                    autoRotate={autoRotate}
                    crossSection={crossSection}
                    zonaOpacity={zonaOpacity}
                    highlighted={highlighted}
                    resetKey={resetKey}
                    showLabels={showLabels}
                  />

                </Suspense>


                <button
                  type="button"
                  aria-pressed={showLabels}
                  onClick={() =>
                    setShowLabels((previous) => !previous)
                  }
                  className={`flex w-full items-center justify-center gap-3 rounded-xl border p-4 text-sm font-semibold transition ${
                    showLabels
                      ? 'border-[#986681] bg-[#e8dced] text-[#59354e]'
                      : 'border-[#e9e0e7] bg-white text-[#59354e]'
                  }`}
                >
                  <ScanEye size={21} />

                  {showLabels
                    ? 'Hide anatomical labels'
                    : 'Show anatomical labels'}
                </button>

                <ExplorerControls
                  autoRotate={autoRotate}
                  crossSection={crossSection}
                  zonaOpacity={zonaOpacity}
                  fullscreen={fullscreen}
                  onAutoRotateChange={setAutoRotate}
                  onCrossSectionChange={setCrossSection}
                  onZonaOpacityChange={setZonaOpacity}
                  onReset={resetView}
                  onFullscreen={() =>
                    setFullscreen((previous) => !previous)
                  }
                />

              </div>

            </div>

            {/* PREVIOUS AND NEXT STAGES */}

            <div className="grid grid-cols-2 gap-2 sm:flex sm:justify-between sm:gap-4">

              <button
                type="button"
                disabled={stageIndex === 0}
                onClick={() => changeStage(stageIndex - 1)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d8c3d9] bg-white px-3 py-3 text-sm sm:px-5 font-semibold text-[#59354e] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={17} />
                Previous stage
              </button>

              <button
                type="button"
                disabled={
                  stageIndex === embryoStages.length - 1
                }
                onClick={() => changeStage(stageIndex + 1)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#59354e] px-3 py-3 text-sm sm:px-5 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next stage
                <ArrowRight size={17} />
              </button>

            </div>

          </div>

          <AnatomyPanel
            stage={stage}
            highlighted={highlighted}
            onHighlight={setHighlighted}
          />

        </div>

      </section>

      {/* BLASTOCYST MORPHOLOGY EDUCATION */}

      <section className="bg-[#f3edf5]">

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20">

          <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
            SECTION 02 · UNDERSTANDING MORPHOLOGY
          </p>

          <h2 className="text-3xl font-semibold text-[#59354e] md:text-4xl">
            What do embryologists examine?
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-[#766475]">
            Blastocyst morphology assessment may involve
            examining the degree of expansion and the
            appearance of distinct cellular structures.
            Grading systems and laboratory practices vary.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {[
              {
                icon: Layers,
                title: 'Blastocyst expansion',
                description:
                  'The development and expansion of the fluid-filled blastocoel cavity, including changes associated with hatching.',
              },
              {
                icon: Dna,
                title: 'Inner cell mass',
                description:
                  'The appearance and organization of the cell population that contributes to the developing embryo.',
              },
              {
                icon: ScanEye,
                title: 'Trophectoderm',
                description:
                  'The appearance and organization of the outer cellular layer that contributes to placental development.',
              },
            ].map((item) => {
              const Icon = item.icon

              return (
                <article
                  key={item.title}
                  className="rounded-3xl border border-[#e9e0e7] bg-white p-5 md:p-8"
                >

                  <Icon
                    size={35}
                    className="mb-5 text-[#986681]"
                  />

                  <h3 className="text-xl font-semibold text-[#59354e]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#766475]">
                    {item.description}
                  </p>

                </article>
              )
            })}

          </div>

          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[#d8c3d9] bg-white p-6">

            <Info
              size={24}
              className="shrink-0 text-[#986681]"
            />

            <p className="text-sm leading-7 text-[#766475]">
              Morphology alone cannot determine an embryo's
              genetic status or guarantee implantation,
              pregnancy, or live birth. The educational
              models shown here do not represent specific
              clinical grades.
            </p>

          </div>

        </div>

      </section>

      {/* RESEARCH CONNECTION */}

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20">

        <div className="rounded-3xl bg-[#302633] p-5 text-white md:p-12">

          <Microscope
            size={42}
            className="mb-6 text-[#c6a9c8]"
          />

          <p className="text-xs font-semibold tracking-widest text-[#c6a9c8]">
            FROM EMBRYOLOGY TO COMPUTATIONAL RESEARCH
          </p>

          <h2 className="mt-5 text-3xl font-semibold md:text-4xl">
            Connecting biological understanding
            with responsible machine learning.
          </h2>

          <p className="mt-6 max-w-4xl leading-8 text-[#d4c5d2]">
            HERA investigates experimental embryo morphology
            classification using complementary global
            and regional image representations, uncertainty
            estimation, and model explainability.
          </p>

          <p className="mt-4 max-w-4xl leading-8 text-[#d4c5d2]">
            The interactive models on this page are
            educational illustrations. They are not inputs
            or outputs of the trained HERA research model.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">

            <Link
              to="/research"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-[#59354e]"
            >
              Explore the research
              <ArrowRight size={19} />
            </Link>

            <Link
              to="/studio"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-4 font-semibold text-white"
            >
              HERA Research Studio
              <ArrowRight size={19} />
            </Link>

          </div>

        </div>

        <p className="mt-8 text-xs leading-7 text-[#806d7c]">
          HERA is an independent educational and research
          initiative. This explorer does not provide
          medical diagnosis, embryo selection recommendations,
          or pregnancy outcome predictions.
        </p>

      </section>

    </main>
  )
}
