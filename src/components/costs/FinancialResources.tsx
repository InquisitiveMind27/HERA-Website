
import {
  BookOpen,
  ExternalLink,
  Info,
} from 'lucide-react'

import { financialResources } from '../../data/ivfCosts'

export default function FinancialResources() {
  return (
    <section>

      <BookOpen size={36} className="mb-5 text-[#986681]" />

      <h2 className="text-4xl font-semibold text-[#59354e]">
        Financial accessibility resources
      </h2>

      <p className="mt-5 max-w-3xl leading-8 text-[#766475]">
        Explore organizations that provide fertility
        education, financial assistance information,
        insurance advocacy, and financial literacy resources.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {financialResources.map((resource) => (
          <a
            key={resource.name}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl border border-[#e9e0e7] bg-white p-7 transition hover:border-[#986681]"
          >

            <p className="text-xs font-semibold uppercase tracking-wide text-[#986681]">
              {resource.category}
            </p>

            <div className="mt-4 flex items-start justify-between gap-3">

              <h3 className="text-xl font-semibold text-[#59354e]">
                {resource.name}
              </h3>

              <ExternalLink
                size={19}
                className="shrink-0 text-[#986681]"
              />

            </div>

            <p className="mt-4 text-sm leading-7 text-[#766475]">
              {resource.description}
            </p>

          </a>
        ))}

      </div>

      <div className="mt-10 rounded-3xl bg-[#f3edf5] p-7 md:p-10">

        <h3 className="text-2xl font-semibold text-[#59354e]">
          Understanding fertility insurance coverage
        </h3>

        <p className="mt-5 leading-8 text-[#766475]">
          Fertility insurance requirements vary by state,
          insurance plan, employer, and treatment type.
          A state fertility insurance mandate does not
          necessarily mean every resident has IVF coverage.
        </p>

        <h4 className="mt-7 font-semibold text-[#59354e]">
          Questions to ask your insurance provider
        </h4>

        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-[#766475]">

          <li>Does my plan cover IVF or only fertility testing?</li>

          <li>Are stimulation medications covered separately?</li>

          <li>Are there annual or lifetime fertility benefit limits?</li>

          <li>Are genetic testing and embryo storage excluded?</li>

          <li>Do I need prior authorization or a referral?</li>

          <li>Which fertility clinics are in network?</li>

          <li>Are frozen embryo transfers covered?</li>

          <li>What deductibles and coinsurance apply?</li>

          <li>Does my employer use a self-funded insurance plan?</li>

        </ul>

        <a
          href="https://resolve.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2 font-semibold text-[#59354e]"
        >
          Explore fertility insurance advocacy resources
          <ExternalLink size={17} />
        </a>

      </div>

      <div className="mt-8 flex items-start gap-4 rounded-xl border border-[#d8c3d9] bg-white p-6">

        <Info size={24} className="shrink-0 text-[#986681]" />

        <p className="text-sm leading-7 text-[#766475]">
          Grant availability, eligibility, deadlines,
          and insurance requirements may change.
          HERA does not administer financial assistance
          programs or guarantee eligibility for funding.
          Confirm current information directly with
          the relevant organization.
        </p>

      </div>

    </section>
  )
}
