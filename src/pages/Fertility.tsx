
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Dna,
  Microscope,
  ShieldCheck,
  Info,
  ExternalLink,
} from 'lucide-react'

import EmbryoTimeline from '../components/fertility/EmbryoTimeline'
import BlastocystExplorer from '../components/fertility/BlastocystExplorer'
import FertilizationExplorer from '../components/fertility/FertilizationExplorer'

export default function Fertility() {
  return (
    <main>

      {/* HERO */}

      <section className="bg-gradient-to-br from-[#faf8f5] to-[#e8dced]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:gap-12 px-4 sm:px-6 py-12 md:py-24 lg:grid-cols-[2fr_1fr] min-w-0">

          <div>
            <p className="mb-5 text-xs font-semibold tracking-widest text-[#986681]">
              HERA EDUCATION CENTER · FERTILITY SCIENCE
            </p>

            <h1 className="text-4xl font-semibold leading-tight text-[#59354e] md:text-6xl">
              Explore the science behind early development.
            </h1>

            <p className="mt-5 md:mt-7 max-w-3xl text-base md:text-lg leading-7 md:leading-8 text-[#766475]">
              From fertilization to blastocyst formation,
              discover the biological processes that shape
              early embryonic development and modern
              reproductive medicine.
            </p>

            <a
              href="#development"
              className="mt-8 inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-[#59354e] px-4 sm:px-7 py-4 font-semibold text-white"
            >
              Explore embryo development
              <ArrowRight size={19} />
            </a>
          </div>

          <div className="flex justify-center">
            <div className="flex h-48 md:h-64 w-48 md:w-64 items-center justify-center rounded-full border border-white bg-white/40 shadow-xl">
              <Dna
                size={120}
                strokeWidth={1}
                className="text-[#986681]"
              />
            </div>
          </div>

        </div>
      </section>

      {/* DEVELOPMENT TIMELINE */}

      <section
        id="development"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 sm:px-6 py-12 md:py-20"
      >

        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 01 · EMBRYONIC DEVELOPMENT
        </p>

        <h2 className="mb-8 text-3xl md:text-4xl font-semibold text-[#59354e]">
          From fertilization to blastocyst.
        </h2>

        <EmbryoTimeline />

      </section>

      {/* FERTILIZATION METHODS */}

      <section className="bg-[#f3edf5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

          <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
            SECTION 02 · ASSISTED FERTILIZATION
          </p>

          <h2 className="mb-8 text-3xl md:text-4xl font-semibold text-[#59354e]">
            Fertilization in reproductive medicine.
          </h2>

          <FertilizationExplorer />

        </div>
      </section>

      {/* BLASTOCYST ANATOMY */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 03 · BLASTOCYST BIOLOGY
        </p>

        <h2 className="mb-8 text-3xl md:text-4xl font-semibold text-[#59354e]">
          Understanding blastocyst anatomy.
        </h2>

        <BlastocystExplorer />

      </section>

      {/* EMBRYO GRADING */}

      <section className="bg-[#f3edf5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

          <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
            SECTION 04 · EMBRYO MORPHOLOGY
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-[#59354e]">
            How embryos are assessed.
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-[#766475]">
            Embryologists evaluate developmental progression
            and visible morphological characteristics.
            Blastocyst grading systems commonly consider
            expansion, inner cell mass appearance, and
            trophectoderm appearance.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3 min-w-0">

            {[
              {
                title: 'Blastocyst Expansion',
                text: 'Describes the developmental stage and expansion of the blastocyst cavity.',
              },
              {
                title: 'Inner Cell Mass',
                text: 'Assessment of the appearance and organization of the inner cell mass.',
              },
              {
                title: 'Trophectoderm',
                text: 'Assessment of the appearance and organization of the outer cellular layer.',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-[#e9e0e7] bg-white p-5 sm:p-7"
              >
                <Microscope
                  size={30}
                  className="mb-5 text-[#986681]"
                />

                <h3 className="text-xl font-semibold text-[#59354e]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#766475]">
                  {item.text}
                </p>
              </article>
            ))}

          </div>

          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[#d8c3d9] bg-white p-4 sm:p-6">

            <Info size={24} className="shrink-0 text-[#986681]" />

            <p className="text-sm leading-7 text-[#766475]">
              Embryo morphology does not independently determine
              genetic normality, implantation, pregnancy,
              or live-birth outcomes. Grading practices may
              differ between laboratories.
            </p>

          </div>

        </div>
      </section>

      {/* CONNECTION TO HERA */}

      <section className="bg-[#302633] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:gap-12 px-4 sm:px-6 py-12 md:py-24 lg:grid-cols-2 min-w-0">

          <div>

            <p className="mb-5 text-xs font-semibold tracking-widest text-[#c6a9c8]">
              SECTION 05 · INTELLIGENT EMBRYO ASSESSMENT
            </p>

            <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
              Where reproductive science meets HERA.
            </h2>

            <p className="mt-6 leading-8 text-[#d4c5d2]">
              HERA investigates automated day-5 embryo
              morphology classification using global and
              localized visual representations, explainability,
              and uncertainty-aware deferral.
            </p>

            <p className="mt-5 leading-8 text-[#d4c5d2]">
              Rather than treating every prediction as equally
              reliable, HERA investigates when automated
              assessment should be deferred for human review.
            </p>

            <Link
              to="/research"
              className="mt-8 inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-white px-4 sm:px-7 py-4 font-semibold text-[#59354e]"
            >
              Explore HERA Research
              <ArrowRight size={19} />
            </Link>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-8">

            <ShieldCheck size={42} className="mb-6 text-[#c6a9c8]" />

            <h3 className="text-2xl font-semibold">
              Responsible reproductive technology
            </h3>

            <p className="mt-5 leading-8 text-[#d4c5d2]">
              HERA is an experimental research system,
              not a clinically validated medical device.
              Its five dataset-specific morphology categories
              should not be interpreted as conventional
              Gardner blastocyst grades or predictions of
              reproductive success.
            </p>

          </div>

        </div>
      </section>

      {/* EDUCATIONAL RESOURCES */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <h2 className="text-3xl md:text-4xl font-semibold text-[#59354e]">
          Continue learning.
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3 min-w-0">

          {[
            {
              name: 'ASRM — Reproductive Facts',
              url: 'https://www.reproductivefacts.org/',
            },
            {
              name: 'CDC — Assisted Reproductive Technology',
              url: 'https://www.cdc.gov/art/',
            },
            {
              name: 'NIH — Reproductive Health Research',
              url: 'https://www.nichd.nih.gov/',
            },
          ].map((resource) => (
            <a
              key={resource.name}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl border border-[#e9e0e7] bg-white p-4 sm:p-6 text-sm font-semibold text-[#59354e] hover:border-[#986681]"
            >
              {resource.name}
              <ExternalLink size={18} className="shrink-0" />
            </a>
          ))}

        </div>

        <div className="mt-12 text-center">

          <Link
            to="/ivf"
            className="inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-[#59354e] px-4 sm:px-8 py-4 font-semibold text-white"
          >
            Continue to Understanding IVF
            <ArrowRight size={19} />
          </Link>

        </div>

      </section>

    </main>
  )
}
