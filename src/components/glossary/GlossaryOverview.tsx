
import {
  BookOpen,
  Layers,
  GraduationCap,
  Network,
} from "lucide-react";

import {
  glossaryStatistics,
} from "../../data/glossaryData";

const overviewStatistics = [
  {
    label: "Scientific Terms",
    value: glossaryStatistics.totalTerms,
    description:
      "Terminology across reproductive and computational science.",
    icon: BookOpen,
    background: "#f3e4eb",
    color: "#79536f",
  },
  {
    label: "Knowledge Categories",
    value: glossaryStatistics.totalCategories,
    description:
      "Organized scientific disciplines and learning topics.",
    icon: Layers,
    background: "#e9deed",
    color: "#59354e",
  },
  {
    label: "Educational Definitions",
    value: glossaryStatistics.totalDefinitions,
    description:
      "Beginner-friendly and detailed scientific explanations.",
    icon: GraduationCap,
    background: "#e4ece3",
    color: "#49624f",
  },
  {
    label: "Concept Connections",
    value: glossaryStatistics.totalRelatedConnections,
    description:
      "Related-term links supporting interconnected learning.",
    icon: Network,
    background: "#e2ebed",
    color: "#42636b",
  },
];

export default function GlossaryOverview() {
  return (
    <section
      id="glossary-overview"
      aria-labelledby="glossary-overview-heading"
      className="scroll-mt-28 bg-[#faf8f5] py-16 sm:py-20"
    >

      <div className="mx-auto max-w-7xl px-6">

        {/* Section introduction */}

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#79536f]">
            Knowledge without barriers
          </p>

          <h2
            id="glossary-overview-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl"
          >
            A foundation for scientific understanding
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#766475]">
            From fundamental reproductive anatomy to
            advanced computational research, the HERA
            Scientific Glossary connects scientific concepts
            through multiple levels of explanation.
          </p>

        </div>

        {/* Statistics */}

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {overviewStatistics.map((statistic) => {

            const Icon = statistic.icon;

            return (
              <article
                key={statistic.label}
                className="rounded-2xl border border-[#e9dfe8] bg-white p-6"
              >

                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor:
                      statistic.background,
                    color: statistic.color,
                  }}
                >

                  <Icon
                    size={23}
                    aria-hidden="true"
                  />

                </div>

                <p className="mt-5 text-4xl font-semibold tracking-tight text-[#59354e]">

                  {statistic.value.toLocaleString("en-US")}

                </p>

                <h3 className="mt-2 text-base font-semibold text-[#302633]">
                  {statistic.label}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#766475]">
                  {statistic.description}
                </p>

              </article>
            );
          })}

        </div>

        {/* Learning approach */}

        <div className="mt-8 rounded-2xl border border-[#e9dfe8] bg-[#f3edf4] p-6 sm:p-8">

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <h3 className="text-lg font-semibold text-[#59354e]">
                Learn at your own level
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#766475]">
                Every glossary term includes an accessible
                beginner definition and a more detailed
                scientific explanation, allowing readers
                to explore concepts at their preferred
                level of complexity.
              </p>

            </div>

            <div>

              <h3 className="text-lg font-semibold text-[#59354e]">
                Discover connected concepts
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#766475]">
                Related terminology and learning pathways
                connect definitions to HERA's educational
                modules and scientific research, encouraging
                exploration beyond individual terms.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
