
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Microscope,
  HeartPulse,
  Calculator,
  ShieldCheck,
  Info,
  ExternalLink,
  Activity,
} from 'lucide-react'

import IVFJourney from '../components/ivf/IVFJourney'
import TreatmentCalendar from '../components/ivf/TreatmentCalendar'
import TransferComparison from '../components/ivf/TransferComparison'
import IVFFAQ from '../components/ivf/IVFFAQ'

import { successFactors } from '../data/ivf'

export default function IVF() {
  return (
    <main>

      {/* HERO */}

      <section className="bg-gradient-to-br from-[#faf8f5] to-[#e8dced]">

        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:gap-12 px-4 sm:px-6 py-12 md:py-24 lg:grid-cols-[2fr_1fr] min-w-0">

          <div>

            <p className="mb-5 text-xs font-semibold tracking-widest text-[#986681]">
              HERA EDUCATION CENTER · UNDERSTANDING IVF
            </p>

            <h1 className="text-4xl font-semibold leading-tight text-[#59354e] md:text-6xl">
              Every step of the IVF journey.
            </h1>

            <p className="mt-5 md:mt-7 max-w-3xl text-base md:text-lg leading-7 md:leading-8 text-[#766475]">
              Understand the science, procedures, challenges,
              and decisions involved in in vitro fertilization.
              Explore how reproductive medicine supports
              individuals and families navigating infertility.
            </p>

            <a
              href="#journey"
              className="mt-8 inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-[#59354e] px-4 sm:px-7 py-4 font-semibold text-white"
            >
              Explore the IVF journey
              <ArrowRight size={19} />
            </a>

          </div>

          <div className="flex justify-center">

            <div className="flex h-48 md:h-64 w-48 md:w-64 items-center justify-center rounded-full border border-white bg-white/40 shadow-xl">

              <Microscope
                size={120}
                strokeWidth={1}
                className="text-[#986681]"
              />

            </div>

          </div>

        </div>

      </section>

      {/* WHAT IS IVF */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 01 · INTRODUCTION
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold text-[#59354e]">
          What is in vitro fertilization?
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 min-w-0">

          <div className="space-y-5 leading-8 text-[#766475]">

            <p>
              In vitro fertilization, commonly known as IVF,
              is a form of assisted reproductive technology
              in which eggs are fertilized outside the body
              in a laboratory environment.
            </p>

            <p>
              Resulting embryos are monitored during early
              development. Depending on individual clinical
              circumstances, an embryo may be transferred
              into the uterus or cryopreserved for future use.
            </p>

            <p>
              IVF may be considered for a range of fertility
              challenges, including tubal factors, certain
              male-factor conditions, and unexplained infertility.
            </p>

          </div>

          <div className="rounded-3xl bg-[#f3edf5] p-5 sm:p-8">

            <h3 className="text-xl font-semibold text-[#59354e]">
              IVF brings together
            </h3>

            <div className="mt-6 space-y-5">

              {[
                'Reproductive endocrinology',
                'Embryology and developmental biology',
                'Laboratory science',
                'Clinical monitoring and patient care',
                'Individualized reproductive decisions',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-[#766475]"
                >
                  <Activity
                    size={20}
                    className="shrink-0 text-[#986681]"
                  />

                  {item}
                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* IVF JOURNEY */}

      <section id="journey" className="scroll-mt-28 bg-[#f3edf5]">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

          <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
            SECTION 02 · TREATMENT JOURNEY
          </p>

          <h2 className="mb-8 text-3xl md:text-4xl font-semibold text-[#59354e]">
            Explore each stage of treatment.
          </h2>

          <IVFJourney />

        </div>

      </section>

      {/* TREATMENT CALENDAR */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 03 · TREATMENT TIMING
        </p>

        <h2 className="mb-8 text-3xl md:text-4xl font-semibold text-[#59354e]">
          How long does IVF take?
        </h2>

        <TreatmentCalendar />

      </section>

      {/* TRANSFER COMPARISON */}

      <section className="bg-[#f3edf5]">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

          <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
            SECTION 04 · EMBRYO TRANSFER
          </p>

          <h2 className="mb-8 text-3xl md:text-4xl font-semibold text-[#59354e]">
            Understanding transfer options.
          </h2>

          <TransferComparison />

        </div>

      </section>

      {/* SUCCESS FACTORS */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
          SECTION 05 · REPRODUCTIVE OUTCOMES
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold text-[#59354e]">
          What influences IVF outcomes?
        </h2>

        <p className="mt-5 max-w-3xl leading-8 text-[#766475]">
          IVF outcomes reflect multiple biological,
          clinical, and laboratory factors. No single
          measurement can guarantee reproductive success.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 min-w-0">

          {successFactors.map((factor) => (
            <article
              key={factor.title}
              className="rounded-3xl border border-[#e9e0e7] bg-white p-5 sm:p-7 shadow-sm"
            >

              <HeartPulse
                size={30}
                className="mb-5 text-[#986681]"
              />

              <h3 className="text-xl font-semibold text-[#59354e]">
                {factor.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#766475]">
                {factor.description}
              </p>

            </article>
          ))}

        </div>

        <a
          href="https://www.cdc.gov/art/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-[#59354e]"
        >
          Explore CDC assisted reproductive technology data
          <ExternalLink size={17} />
        </a>

      </section>

      {/* RISKS AND EMOTIONAL HEALTH */}

      <section className="bg-[#302633] text-white">

        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 py-12 md:py-20 md:grid-cols-2 min-w-0">

          <article className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-8">

            <ShieldCheck
              size={38}
              className="mb-5 text-[#c6a9c8]"
            />

            <h3 className="text-2xl font-semibold">
              Risks and limitations
            </h3>

            <p className="mt-5 leading-8 text-[#d4c5d2]">
              IVF can involve medication side effects,
              ovarian hyperstimulation, procedural complications,
              ectopic pregnancy, and multiple pregnancy.
              Treatment may not result in a pregnancy,
              and additional cycles may be needed.
            </p>

          </article>

          <article className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-8">

            <HeartPulse
              size={38}
              className="mb-5 text-[#c6a9c8]"
            />

            <h3 className="text-2xl font-semibold">
              Emotional well-being
            </h3>

            <p className="mt-5 leading-8 text-[#d4c5d2]">
              Fertility treatment can involve uncertainty,
              emotional stress, financial pressures,
              and difficult decisions. Counseling,
              support networks, and communication with
              healthcare professionals may help individuals
              navigate their experiences.
            </p>

          </article>

        </div>

      </section>

      {/* HERA RESEARCH CONNECTION */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <div className="grid items-center gap-10 rounded-3xl border border-[#e9e0e7] bg-[#f3edf5] p-5 sm:p-8 lg:grid-cols-2 lg:p-12 min-w-0">

          <div>

            <p className="text-xs font-semibold tracking-widest text-[#986681]">
              RESEARCH AND INNOVATION
            </p>

            <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-[#59354e]">
              Where HERA fits into the IVF journey.
            </h2>

            <p className="mt-6 leading-8 text-[#766475]">
              HERA investigates the embryo assessment stage
              of IVF through experimental image classification,
              explainability, and uncertainty-aware deferral.
            </p>

            <p className="mt-4 leading-8 text-[#766475]">
              The research explores whether automated
              morphology assessment can identify uncertain
              predictions that warrant human review.
            </p>

            <Link
              to="/research"
              className="mt-8 inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-[#59354e] px-4 sm:px-7 py-4 font-semibold text-white"
            >
              Explore HERA Research
              <ArrowRight size={19} />
            </Link>

          </div>

          <div className="space-y-4">

            {[
              'Embryo image analysis',
              'Global and localized visual representations',
              'Morphology classification',
              'Uncertainty-aware human review',
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-xl border border-[#e9e0e7] bg-white p-5"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eae3f4] font-semibold text-[#59354e]">
                  {index + 1}
                </span>

                <span className="font-medium text-[#59354e]">
                  {item}
                </span>

              </div>
            ))}

            <p className="text-xs leading-6 text-[#806d7c]">
              Experimental research only. Not validated
              for clinical embryo selection.
            </p>

          </div>

        </div>

      </section>

      {/* FAQ */}

      <section className="bg-[#f3edf5]">

        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 md:py-20">

          <p className="mb-4 text-xs font-semibold tracking-widest text-[#986681]">
            SECTION 06 · COMMON QUESTIONS
          </p>

          <h2 className="mb-10 text-3xl md:text-4xl font-semibold text-[#59354e]">
            Frequently asked questions.
          </h2>

          <IVFFAQ />

        </div>

      </section>

      {/* COST AND ACCESSIBILITY */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20">

        <div className="rounded-3xl bg-[#302633] p-5 sm:p-8 text-white md:p-12">

          <Calculator
            size={42}
            className="mb-6 text-[#c6a9c8]"
          />

          <h2 className="text-3xl md:text-4xl font-semibold">
            Understanding the financial side of IVF.
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-[#d4c5d2]">
            Fertility treatment can involve substantial
            expenses, including medications, laboratory
            services, embryo storage, transfer procedures,
            and additional treatment cycles.
            Financial accessibility is an important part
            of reproductive healthcare.
          </p>

          <Link
            to="/ivf-costs"
            className="mt-8 inline-flex w-full justify-center text-center sm:w-auto items-center gap-3 rounded-full bg-white px-4 sm:px-7 py-4 font-semibold text-[#59354e]"
          >
            Explore IVF Costs
            <ArrowRight size={19} />
          </Link>

        </div>

      </section>

      {/* RESOURCES */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-12 md:pb-20">

        <h2 className="text-3xl font-semibold text-[#59354e]">
          Educational resources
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
              name: 'Society for Assisted Reproductive Technology',
              url: 'https://www.sart.org/',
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

        <div className="mt-8 flex items-start gap-4 rounded-xl bg-[#f3edf5] p-4 sm:p-6">

          <Info size={24} className="shrink-0 text-[#986681]" />

          <p className="text-sm leading-7 text-[#766475]">
            This information is intended for general
            education and is not medical advice.
            Individual treatment protocols, risks,
            timelines, and outcomes vary.
            Consult a qualified fertility specialist
            for personalized medical guidance.
          </p>

        </div>

      </section>

    </main>
  )
}
