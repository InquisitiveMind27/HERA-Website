
import { useState } from 'react'
import { motion } from 'motion/react'
import { anatomyStructures } from '../../data/womensHealth'

export default function AnatomyExplorer() {
  const [selected, setSelected] = useState('uterus')

  const structure =
    anatomyStructures.find((item) => item.id === selected)
    ?? anatomyStructures[0]

  const fill = (id: string) =>
    selected === id ? '#a46e9c' : '#e6c8d7'

  return (
    <section className="rounded-3xl border border-[#e9e0e7] bg-white p-6 shadow-sm md:p-10">

      <h3 className="text-2xl font-semibold text-[#59354e]">
        Reproductive anatomy explorer
      </h3>

      <p className="mt-2 text-sm text-[#806d7c]">
        Select an anatomical structure to learn about its function.
      </p>

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">

        <div className="rounded-3xl bg-[#faf3f7] p-5">

          <svg
            viewBox="0 0 500 380"
            className="w-full"
            role="img"
            aria-label="Simplified diagram of the uterus, ovaries, fallopian tubes, endometrium and cervix"
          >

            {/* Fallopian tubes */}

            <g
              onClick={() => setSelected('tubes')}
              className="cursor-pointer"
              fill="none"
              stroke={selected === 'tubes' ? '#a46e9c' : '#c58ca8'}
              strokeWidth="16"
              strokeLinecap="round"
            >
              <path d="M200 125 C155 75 95 75 65 145" />
              <path d="M300 125 C345 75 405 75 435 145" />
            </g>

            {/* Ovaries */}

            <g
              onClick={() => setSelected('ovaries')}
              className="cursor-pointer"
              fill={fill('ovaries')}
              stroke="#a46e9c"
              strokeWidth="3"
            >
              <ellipse cx="75" cy="175" rx="37" ry="26" />
              <ellipse cx="425" cy="175" rx="37" ry="26" />
            </g>

            {/* Uterus */}

            <path
              d="M175 115
                 Q250 75 325 115
                 Q330 205 280 255
                 L220 255
                 Q170 205 175 115 Z"
              fill={fill('uterus')}
              stroke="#a46e9c"
              strokeWidth="4"
              onClick={() => setSelected('uterus')}
              className="cursor-pointer"
            />

            {/* Endometrium */}

            <path
              d="M205 130
                 Q250 112 295 130
                 L250 225 Z"
              fill={
                selected === 'endometrium'
                  ? '#805b7b'
                  : '#f9e8ed'
              }
              stroke="#a46e9c"
              strokeWidth="3"
              onClick={() => setSelected('endometrium')}
              className="cursor-pointer"
            />

            {/* Cervix */}

            <rect
              x="225"
              y="250"
              width="50"
              height="60"
              rx="18"
              fill={fill('cervix')}
              stroke="#a46e9c"
              strokeWidth="3"
              onClick={() => setSelected('cervix')}
              className="cursor-pointer"
            />

            <text
              x="250"
              y="355"
              textAnchor="middle"
              fill="#806d7c"
              fontSize="13"
            >
              Simplified educational illustration
            </text>

          </svg>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {anatomyStructures.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected === item.id}
                onClick={() => setSelected(item.id)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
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
            ANATOMICAL STRUCTURE
          </p>

          <h4 className="mt-4 text-3xl font-semibold text-[#59354e]">
            {structure.name}
          </h4>

          <p className="mt-5 leading-8 text-[#766475]">
            {structure.description}
          </p>

          <h5 className="mt-7 font-semibold text-[#59354e]">
            Role in reproduction
          </h5>

          <p className="mt-3 leading-7 text-[#766475]">
            {structure.role}
          </p>
        </motion.div>

      </div>
    </section>
  )
}
