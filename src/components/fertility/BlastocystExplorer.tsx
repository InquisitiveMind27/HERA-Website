
import { useState } from 'react'
import { motion } from 'motion/react'
import { blastocystStructures } from '../../data/fertility'

// Choose the higher-contrast foreground for each solid anatomy badge.
function badgeTextColor(background: string): string {
  const hex = background.replace(/^#/, '')
  const expanded = hex.length === 3
    ? hex.split('').map((digit) => digit + digit).join('')
    : hex
  if (!/^[0-9a-f]{6}$/i.test(expanded)) return '#000000'
  const channels = [0, 2, 4].map((offset) => {
    const value = parseInt(expanded.slice(offset, offset + 2), 16) / 255
    return value <= 0.04045
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
  return (luminance + 0.05) / 0.05 >= 1.05 / (luminance + 0.05)
    ? '#000000'
    : '#ffffff'
}

export default function BlastocystExplorer() {
  const [selected, setSelected] = useState('icm')

  const structure =
    blastocystStructures.find((item) => item.id === selected)
    ?? blastocystStructures[0]

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-10">

      <h3 className="text-3xl font-semibold text-[#59354e]">
        Inside a blastocyst
      </h3>

      <p className="mt-3 text-[#766475]">
        Select a structure to explore its biological function.
      </p>

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">

        <div className="rounded-3xl bg-[#f5edf6] p-5">

          <svg
            viewBox="0 0 400 400"
            className="mx-auto w-full max-w-[440px]"
            role="img"
            aria-label="Simplified blastocyst anatomy diagram"
          >

            <circle
              cx="200"
              cy="200"
              r="172"
              fill="#f9f1fa"
              stroke={
                selected === 'zona'
                  ? '#986681'
                  : '#d9b5d8'
              }
              strokeWidth={selected === 'zona' ? 14 : 8}
              onClick={() => setSelected('zona')}
              className="cursor-pointer"
            />

            <circle
              cx="200"
              cy="200"
              r="143"
              fill={
                selected === 'cavity'
                  ? '#8fc8dc'
                  : '#dcecf2'
              }
              onClick={() => setSelected('cavity')}
              className="cursor-pointer"
            />

            <g
              onClick={() => setSelected('te')}
              className="cursor-pointer"
            >
              {Array.from({ length: 38 }, (_, index) => {
                const angle = index * Math.PI * 2 / 38

                return (
                  <ellipse
                    key={index}
                    cx={200 + Math.cos(angle) * 146}
                    cy={200 + Math.sin(angle) * 146}
                    rx="14"
                    ry="13"
                    fill={
                      selected === 'te'
                        ? '#986681'
                        : '#b99ac7'
                    }
                    stroke="#805b7b"
                    strokeWidth="1"
                  />
                )
              })}
            </g>

            <g
              onClick={() => setSelected('icm')}
              className="cursor-pointer"
            >
              {Array.from({ length: 24 }, (_, index) => {
                const angle = index * 2.39996
                const radius = Math.sqrt(index) * 11

                return (
                  <circle
                    key={index}
                    cx={120 + Math.cos(angle) * radius}
                    cy={245 + Math.sin(angle) * radius}
                    r="15"
                    fill={
                      selected === 'icm'
                        ? '#805b7b'
                        : '#c9a6cc'
                    }
                    stroke="#59354e"
                    strokeWidth="1"
                  />
                )
              })}
            </g>

          </svg>

          <p className="mt-4 text-center text-xs text-[#806d7c]">
            Simplified educational cross-section
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {blastocystStructures.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected === item.id}
                onClick={() => setSelected(item.id)}
                className={`rounded-xl border p-3 text-sm transition ${
                  selected === item.id
                    ? 'border-[#59354e] bg-[#59354e] text-white'
                    : 'border-[#d8c3d9] bg-white text-[#59354e]'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

        </div>

        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-[#faf7fa] p-8"
        >

          <p className="text-xs font-semibold tracking-widest text-[#986681]">
            BLASTOCYST ANATOMY
          </p>

          <div
            style={{ backgroundColor: structure.color, color: badgeTextColor(structure.color) }}
            className="mt-5 inline-flex rounded-xl px-4 py-2 text-sm font-bold"
          >
            {structure.abbreviation}
          </div>

          <h4 className="mt-5 text-3xl font-semibold text-[#59354e]">
            {structure.name}
          </h4>

          <p className="mt-5 leading-8 text-[#766475]">
            {structure.description}
          </p>

          <h5 className="mt-7 font-semibold text-[#59354e]">
            Why it matters
          </h5>

          <p className="mt-3 leading-7 text-[#766475]">
            {structure.importance}
          </p>

        </motion.div>

      </div>

      <p className="mt-7 text-xs leading-6 text-[#806d7c]">
        This illustration is a simplified biological model.
        It does not represent an actual patient embryo
        or a diagnostic grading reference.
      </p>

    </section>
  )
}
