
import {
  Database,
  FlaskConical,
  ChartNoAxesCombined,
  ShieldCheck,
  Activity,
  Layers,
} from 'lucide-react'

import {
  researchMetrics,
} from '../../data/researchMetrics'

const metricIcons = {
  dataset: Database,
  methodology: FlaskConical,
  performance: ChartNoAxesCombined,
  uncertainty: ShieldCheck,
}

export default function ResearchMetrics() {
  const featuredMetrics = researchMetrics.filter(
    (metric) => metric.featured
  )

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">

      <p className="text-xs font-semibold tracking-widest text-[#b9a5d8]">
        SECTION 01 · SCIENTIFIC EVIDENCE
      </p>

      <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
        Research at a glance
      </h2>

      <p className="mt-4 max-w-3xl text-sm leading-7 text-[#b8b1c4]">
        Experimental results from HERA's development
        and held-out evaluation, including the trade-off
        between prediction accuracy and coverage.
      </p>

      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {featuredMetrics.map((metric) => {
          const Icon = metricIcons[metric.category]

          const uncertainty =
            metric.category === 'uncertainty'

          return (
            <article
              key={metric.id}
              className="rounded-2xl border border-white/10 bg-[#211e2d] p-6 transition hover:border-[#b9a5d8]/40"
            >

              <div className="flex items-center justify-between gap-3">

                <span className="text-sm font-medium text-[#b8b1c4]">
                  {metric.label}
                </span>

                <div
                  className={`rounded-xl p-3 ${
                    uncertainty
                      ? 'bg-[#83c5b9]/10 text-[#83c5b9]'
                      : 'bg-[#b9a5d8]/10 text-[#b9a5d8]'
                  }`}
                >
                  <Icon size={22} />
                </div>

              </div>

              <p
                className={`mt-5 text-4xl font-semibold ${
                  uncertainty
                    ? 'text-[#83c5b9]'
                    : 'text-white'
                }`}
              >
                {metric.value}
              </p>

              <p className="mt-3 text-xs leading-6 text-[#a99fb5]">
                {metric.description}
              </p>

            </article>
          )
        })}

      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">

        <div className="rounded-2xl border border-white/10 bg-[#211e2d] p-6">

          <Activity
            size={25}
            className="text-[#b9a5d8]"
          />

          <h3 className="mt-4 font-semibold text-white">
            Held-out evaluation
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#b8b1c4]">
            The frozen model was evaluated on 366 held-out
            images across five morphology classes.
            These results are experimental and do not
            establish clinical effectiveness.
          </p>

        </div>

        <div className="rounded-2xl border border-[#83c5b9]/20 bg-[#83c5b9]/5 p-6">

          <Layers
            size={25}
            className="text-[#83c5b9]"
          />

          <h3 className="mt-4 font-semibold text-white">
            Accuracy and coverage
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#b8b1c4]">
            At the validation-selected operating point,
            HERA retained 167 predictions and deferred 199.
            The 80.84% selective accuracy applies only
            to the retained subset, not all test images.
          </p>

        </div>

      </div>

    </section>
  )
}
