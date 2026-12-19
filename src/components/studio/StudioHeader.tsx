
import {
  ScanEye,
  ShieldCheck,
  Microscope,
  ArrowRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

export default function StudioHeader() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#171522]">

      {/* Decorative background */}

      <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#986681]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-[#649b91]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-10 md:py-20">

        <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-[1.7fr_1fr]">

          <div>

            <div className="flex flex-wrap items-center gap-3">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#b9a5d8]/30 bg-[#b9a5d8]/10 px-4 py-2 text-xs font-semibold tracking-wider text-[#c6a9c8]">

                <Microscope size={15} />

                RESEARCH WORKSPACE

              </span>

              <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-[#a99ab5]">
                Experimental system
              </span>

            </div>

            <h1 className="mt-5 text-4xl sm:mt-7 sm:text-5xl font-semibold leading-tight text-white md:text-6xl">
              HERA Research
              <span className="block text-[#c6a9c8]">
                Studio.
              </span>
            </h1>

            <p className="mt-4 text-lg font-medium text-[#b9a5d8]">
              Human Embryo Recognition Assistant
            </p>

            <p className="mt-5 max-w-3xl text-base leading-7 md:mt-6 md:leading-8 text-[#c2b7cb]">
              Explore an experimental framework for embryo
              morphology classification through complementary
              global and regional image representations,
              uncertainty-aware prediction, and interpretable
              machine learning.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">

              <a
                href="#analysis-workspace"
                className="inline-flex items-center justify-center gap-3 rounded-full sm:justify-start bg-[#b9a5d8] px-6 py-3.5 text-sm font-semibold text-[#171522] transition hover:bg-[#d0bee7]"
              >
                Explore research workspace
                <ArrowRight size={18} />
              </a>

              <Link
                to="/research"
                className="inline-flex items-center justify-center gap-3 rounded-full sm:justify-start border border-white/15 px-6 py-3.5 text-sm font-semibold text-[#e8dced] transition hover:bg-white/5"
              >
                Scientific methodology
              </Link>

            </div>

          </div>

          {/* Research identity panel */}

          <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-5 md:p-8">

            <div className="mx-auto flex h-24 w-24 md:h-32 md:w-32 items-center justify-center rounded-full border border-[#b9a5d8]/20 bg-[#b9a5d8]/10">

              <ScanEye
                size={70}
                strokeWidth={1.2}
                className="text-[#c6a9c8]"
              />

            </div>

            <h2 className="mt-6 text-center text-xl font-semibold text-white">
              Responsible computational research
            </h2>

            <div className="mt-7 space-y-4">

              {[
                'Dual-view image representation',
                'Adaptive regional localization',
                'Uncertainty-aware classification',
                'Uncertainty-based deferral',
                'Global and regional explainability',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-[#c2b7cb]"
                >

                  <ShieldCheck
                    size={18}
                    className="shrink-0 text-[#83c5b9]"
                  />

                  {item}

                </div>
              ))}

            </div>

          </div>

        </div>

        <div className="mt-8 flex items-start gap-3 md:mt-12 md:gap-4 rounded-2xl border border-[#83c5b9]/20 bg-[#83c5b9]/5 p-5">

          <ShieldCheck
            size={24}
            className="shrink-0 text-[#83c5b9]"
          />

          <div>

            <h3 className="text-sm font-semibold text-[#83c5b9]">
              Research and educational use only
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#b8b1c4]">
              HERA is an experimental morphology classification
              system. It is not a clinically validated medical
              device and does not provide embryo selection
              recommendations, diagnoses, or pregnancy predictions.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}
