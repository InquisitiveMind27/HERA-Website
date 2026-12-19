
import { useState } from 'react'

import {
  ScanEye,
  Image,
  Layers,
  Maximize,
  Minimize,
  Info,
} from 'lucide-react'

import type {
  ResearchPrediction,
} from '../../types/research'

interface Props {
  prediction: ResearchPrediction | null
}

export default function ImageWorkspace({
  prediction,
}: Props) {
  const [showLocalization, setShowLocalization] =
    useState(true)

  const [expanded, setExpanded] =
    useState(false)

  return (
    <section className="rounded-3xl border border-white/10 bg-[#211e2d] p-6">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <ScanEye
            size={27}
            className="text-[#b9a5d8]"
          />

          <div>
            <h2 className="text-xl font-semibold text-white">
              Dual-view image workspace
            </h2>

            <p className="mt-1 text-xs text-[#a99fb5]">
              Global context and adaptive regional detail
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-pressed={expanded}
          className="rounded-xl border border-white/10 p-3 text-[#b9a5d8] hover:bg-white/5"
          aria-label="Toggle expanded images"
        >
          {expanded
            ? <Minimize size={20} />
            : <Maximize size={20} />
          }
        </button>

      </div>

      <div className={`mt-6 grid gap-5 ${
        expanded ? 'grid-cols-1' : 'md:grid-cols-2'
      }`}>

        {/* GLOBAL IMAGE */}

        <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#171522]">

          <div className="border-b border-white/10 p-4">

            <p className="text-xs font-semibold tracking-wider text-[#b9a5d8]">
              01 · GLOBAL VIEW
            </p>

            <h3 className="mt-2 font-semibold text-white">
              Original embryo image
            </h3>

          </div>

          <div className="relative flex aspect-square items-center justify-center bg-[#12111b]">

            {prediction ? (
              <div className="relative w-full">

                <img
                  src={prediction.originalImage}
                  crossOrigin="anonymous"
                  alt="Original research embryo image"
                  className="block h-auto w-full"
                />

                {showLocalization &&
                  prediction.localization && (
                    <div
                      className="pointer-events-none absolute border-2 border-dashed border-[#83c5b9]"
                      style={{
                        left: `${prediction.localization.x}%`,
                        top: `${prediction.localization.y}%`,
                        width: `${prediction.localization.width}%`,
                        height: `${prediction.localization.height}%`,
                      }}
                    />
                  )}

              </div>
            ) : (
              <div className="p-8 text-center">

                <Image
                  size={52}
                  strokeWidth={1}
                  className="mx-auto text-[#655b78]"
                />

                <p className="mt-5 text-sm text-[#b8b1c4]">
                  No research image selected
                </p>

                <p className="mt-2 text-xs text-[#80758f]">
                  Original image will appear here
                </p>

              </div>
            )}

          </div>

          <div className="p-4">

            <p className="text-xs leading-6 text-[#a99fb5]">
              Preserves overall embryo morphology
              and surrounding image context.
            </p>

            <button
              type="button"
              disabled={!prediction?.localization}
              aria-pressed={showLocalization}
              onClick={() =>
                setShowLocalization(!showLocalization)
              }
              className="mt-4 flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-[#83c5b9] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ScanEye size={15} />

              {showLocalization
                ? 'Hide localization'
                : 'Show localization'
              }
            </button>

          </div>

        </article>

        {/* REGIONAL IMAGE */}

        <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#171522]">

          <div className="border-b border-white/10 p-4">

            <p className="text-xs font-semibold tracking-wider text-[#83c5b9]">
              02 · REGIONAL VIEW
            </p>

            <h3 className="mt-2 font-semibold text-white">
              Adaptive localization
            </h3>

          </div>

          <div className="flex aspect-square items-center justify-center bg-[#12111b]">

            {prediction ? (
              <img
                src={prediction.regionalImage}
                crossOrigin="anonymous"
                alt="Adaptively localized embryo region"
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <div className="p-8 text-center">

                <Layers
                  size={52}
                  strokeWidth={1}
                  className="mx-auto text-[#526f73]"
                />

                <p className="mt-5 text-sm text-[#b8b1c4]">
                  No regional image available
                </p>

                <p className="mt-2 text-xs text-[#80758f]">
                  Localized representation will appear here
                </p>

              </div>
            )}

          </div>

          <div className="p-4">

            <p className="text-xs leading-6 text-[#a99fb5]">
              Emphasizes image regions identified
              through HERA's adaptive localization
              procedure.
            </p>

          </div>

        </article>

      </div>

      <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4">

        <Info
          size={19}
          className="shrink-0 text-[#b9a5d8]"
        />

        <p className="text-xs leading-6 text-[#a99fb5]">
          Global and regional representations provide
          complementary image information. Localization
          does not constitute clinically validated
          anatomical segmentation.
        </p>

      </div>

    </section>
  )
}
