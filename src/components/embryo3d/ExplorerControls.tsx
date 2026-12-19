
import {
  RotateCcw,
  Rotate3D,
  Layers,
  Maximize,
  Minimize,
} from 'lucide-react'

interface Props {
  autoRotate: boolean
  crossSection: boolean
  zonaOpacity: number
  fullscreen: boolean
  onAutoRotateChange: (value: boolean) => void
  onCrossSectionChange: (value: boolean) => void
  onZonaOpacityChange: (value: number) => void
  onReset: () => void
  onFullscreen: () => void
}

export default function ExplorerControls({
  autoRotate,
  crossSection,
  zonaOpacity,
  fullscreen,
  onAutoRotateChange,
  onCrossSectionChange,
  onZonaOpacityChange,
  onReset,
  onFullscreen,
}: Props) {
  return (
    <section className="rounded-2xl border border-[#e9e0e7] bg-white p-3 sm:p-5">

      <h3 className="text-lg font-semibold text-[#59354e]">
        Visualization controls
      </h3>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">

        <button
          type="button"
          aria-pressed={autoRotate}
          onClick={() => onAutoRotateChange(!autoRotate)}
          className={`flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-xl border p-3 sm:p-4 text-xs font-semibold transition ${
            autoRotate
              ? 'border-[#59354e] bg-[#59354e] text-white'
              : 'border-[#e9e0e7] bg-[#faf7fa] text-[#59354e]'
          }`}
        >
          <Rotate3D size={23} />
          Auto rotate
        </button>

        <button
          type="button"
          aria-pressed={crossSection}
          onClick={() =>
            onCrossSectionChange(!crossSection)
          }
          className={`flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-xl border p-3 sm:p-4 text-xs font-semibold transition ${
            crossSection
              ? 'border-[#59354e] bg-[#59354e] text-white'
              : 'border-[#e9e0e7] bg-[#faf7fa] text-[#59354e]'
          }`}
        >
          <Layers size={23} />
          Cutaway view
        </button>

        <button
          type="button"
          onClick={onReset}
          className="flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-xl border border-[#e9e0e7] bg-[#faf7fa] p-3 sm:p-4 text-xs font-semibold text-[#59354e]"
        >
          <RotateCcw size={23} />
          Reset view
        </button>

        <button
          type="button"
          onClick={onFullscreen}
          className="flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-xl border border-[#e9e0e7] bg-[#faf7fa] p-3 sm:p-4 text-xs font-semibold text-[#59354e]"
        >
          {fullscreen
            ? <Minimize size={23} />
            : <Maximize size={23} />
          }

          {fullscreen ? 'Exit expanded view' : 'Expand view'}
        </button>

      </div>

      <div className="mt-6 rounded-xl bg-[#f3edf5] p-3 sm:p-5">

        <div className="flex justify-between gap-4">

          <label
            htmlFor="zona-opacity"
            className="text-sm font-semibold text-[#59354e]"
          >
            Zona pellucida opacity
          </label>

          <span className="text-sm font-semibold text-[#986681]">
            {Math.round(zonaOpacity * 100)}%
          </span>

        </div>

        <input
          id="zona-opacity"
          type="range"
          min="0"
          max="0.8"
          step="0.05"
          value={zonaOpacity}
          onChange={(event) =>
            onZonaOpacityChange(Number(event.target.value))
          }
          className="mt-4 h-8 w-full accent-[#986681]"
        />

        <div className="mt-2 flex justify-between text-xs text-[#806d7c]">
          <span>Transparent</span>
          <span>More opaque</span>
        </div>

      </div>

    </section>
  )
}
