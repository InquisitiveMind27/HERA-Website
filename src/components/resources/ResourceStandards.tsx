
import {
  ShieldCheck,
  BookOpen,
  Microscope,
  Compass,
  Info,
  CheckCircle,
} from "lucide-react";

import {
  resourceSelectionStandards,
  resourceDisclaimer,
} from "../../data/educationalResources";

const standardIcons = [
  ShieldCheck,
  BookOpen,
  Microscope,
  Compass,
];

const learningGuidelines = [
  "Review the original source and its supporting evidence.",
  "Check publication dates and recent scientific updates.",
  "Distinguish general educational information from personalized medical advice.",
  "Discuss individual reproductive health questions with qualified healthcare professionals.",
];

export default function ResourceStandards() {
  return (
    <section
      id="resource-standards"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8 sm:py-24"
    >

      {/* SECTION HEADING */}

      <div className="mx-auto max-w-3xl text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9deed] text-[#59354e]">
          <ShieldCheck className="h-8 w-8" />
        </div>

        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#79536f]">
          Our Educational Commitment
        </p>

        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
          Knowledge grounded in responsibility.
        </h2>

        <p className="mt-5 text-base leading-relaxed text-[#6f606d] sm:text-lg">
          Meaningful reproductive health education begins
          with credible information, scientific awareness
          and thoughtful interpretation.
        </p>

        <p className="mt-4 text-base leading-relaxed text-[#6f606d]">
          HERA's resource collection is guided by four
          educational principles designed to support
          informed and independent learning.
        </p>

      </div>

      {/* RESOURCE SELECTION STANDARDS */}

      <div className="mt-12 grid gap-6 md:grid-cols-2">

        {resourceSelectionStandards.map((standard, index) => {
          const Icon = standardIcons[index] ?? ShieldCheck;

          return (
            <article
              key={standard.title}
              className="rounded-3xl border border-[#e3dce3] bg-white p-6 shadow-sm sm:p-8"
            >

              <div className="flex items-start justify-between gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e9deed] text-[#59354e]">
                  <Icon
                    className="h-7 w-7"
                    aria-hidden="true"
                  />
                </div>

                <span className="text-sm font-semibold text-[#79536f]">
                  0{index + 1}
                </span>

              </div>

              <h3 className="mt-6 text-xl font-semibold text-[#302633]">
                {standard.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#6f606d] sm:text-base">
                {standard.description}
              </p>

            </article>
          );
        })}

      </div>

      {/* RESPONSIBLE LEARNING GUIDANCE */}

      <div className="mt-12 grid overflow-hidden rounded-3xl border border-[#e3dce3] bg-white lg:grid-cols-2">

        <div className="bg-gradient-to-br from-[#302633] to-[#65465f] p-7 text-white sm:p-10">

          <Compass className="h-10 w-10 text-[#e6cce7]" />

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#e6cce7]">
            Become an informed learner
          </p>

          <h3 className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">
            Explore information with curiosity and care.
          </h3>

          <p className="mt-5 text-sm leading-relaxed text-[#f0e6ef] sm:text-base">
            Scientific understanding continues to evolve.
            Learning how to evaluate information is just
            as important as learning the information itself.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#e5d8e4]">
            HERA encourages visitors to engage with
            original educational materials and develop
            their own understanding of reproductive science.
          </p>

        </div>

        <div className="p-7 sm:p-10">

          <h3 className="text-xl font-semibold text-[#302633]">
            Responsible learning practices
          </h3>

          <div className="mt-6 space-y-5">

            {learningGuidelines.map((guideline) => (

              <div
                key={guideline}
                className="flex items-start gap-3"
              >

                <CheckCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#49624f]"
                  aria-hidden="true"
                />

                <p className="text-sm leading-relaxed text-[#6f606d] sm:text-base">
                  {guideline}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* EDUCATIONAL DISCLAIMER */}

      <div className="mt-10 rounded-2xl border border-[#e3dce3] bg-[#f3edf4] p-6 sm:p-8">

        <div className="flex items-start gap-4">

          <Info
            className="mt-0.5 h-6 w-6 shrink-0 text-[#69445f]"
            aria-hidden="true"
          />

          <div>

            <h3 className="text-lg font-semibold text-[#302633]">
              Educational purpose and external resources
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#6f606d]">
              {resourceDisclaimer}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#6f606d]">
              Resource availability, scientific guidance,
              financial assistance and healthcare policies
              may change over time. Consult the original
              organization for current information.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
