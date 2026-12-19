
import {
  HeartPulse,
  Activity,
  Heart,
  Sprout,
  Microscope,
  Stethoscope,
  Dna,
  Cpu,
  ChartNoAxesCombined,
  ArrowRight,
  Layers,
  Check,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import {
  glossaryCategoryStatistics,
  glossaryStatistics,
} from "../../data/glossaryData";

import type {
  GlossaryCategory,
} from "../../data/glossaryData";


// ==================================================
// CATEGORY ICONS
// ==================================================

const categoryIcons: Record<
  GlossaryCategory,
  LucideIcon
> = {
  "reproductive-anatomy": HeartPulse,
  "hormones-physiology": Activity,
  "reproductive-health": Heart,
  "fertility-science": Sprout,
  embryology: Microscope,
  "ivf-treatment": Stethoscope,
  "genetics-cell-biology": Dna,
  "computational-research": Cpu,
  "research-statistics": ChartNoAxesCombined,
};


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface GlossaryCategoryExplorerProps {
  selectedCategory: GlossaryCategory | "all";

  onCategorySelect: (
    category: GlossaryCategory | "all"
  ) => void;
}


// ==================================================
// CATEGORY EXPLORER
// ==================================================

export default function GlossaryCategoryExplorer({
  selectedCategory,
  onCategorySelect,
}: GlossaryCategoryExplorerProps) {

  function handleCategorySelect(
    category: GlossaryCategory | "all"
  ) {
    onCategorySelect(category);

    document
      .getElementById("glossary-library")
      ?.scrollIntoView({
        block: "start",
      });
  }

  return (
    <section
      id="glossary-categories"
      aria-labelledby="glossary-categories-heading"
      className="scroll-mt-28 bg-white py-16 sm:py-20"
    >

      <div className="mx-auto max-w-7xl px-6">

        {/* Section introduction */}

        <div className="max-w-3xl">

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#79536f]">
            Explore scientific disciplines
          </p>

          <h2
            id="glossary-categories-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl"
          >
            Nine interconnected areas of knowledge
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#766475]">
            Choose a scientific discipline to discover
            terminology, explore related concepts and
            develop a deeper understanding of reproductive
            science and computational research.
          </p>

        </div>

        {/* Category cards */}

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {glossaryCategoryStatistics.map((category) => {

            const Icon = categoryIcons[category.id];

            const isSelected =
              selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  handleCategorySelect(category.id)
                }
                className={`group flex h-full w-full flex-col rounded-2xl border p-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f] ${
                  isSelected
                    ? "border-[#79536f] bg-[#f8f3f8] ring-1 ring-[#79536f]"
                    : "border-[#e9dfe8] bg-white hover:border-[#bca6bd] hover:bg-[#faf8fa]"
                }`}
              >

                {/* Category icon and selection status */}

                <div className="flex items-start justify-between gap-4">

                  <div
                    className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor:
                        category.background,
                      color: category.color,
                    }}
                  >

                    <Icon
                      size={26}
                      aria-hidden="true"
                    />

                  </div>

                  {isSelected && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9deed] px-3 py-1.5 text-xs font-semibold text-[#59354e]">

                      <Check
                        size={13}
                        aria-hidden="true"
                      />

                      Selected

                    </span>
                  )}

                </div>

                {/* Category information */}

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#302633]">
                  {category.label}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#766475]">
                  {category.description}
                </p>

                {/* Category statistics */}

                <div className="mt-6 flex flex-wrap items-center gap-2">

                  <span
                    className="rounded-full px-3 py-1.5 text-xs font-semibold"
                    style={{
                      backgroundColor:
                        category.background,
                      color: category.color,
                    }}
                  >
                    {category.termCount} terms
                  </span>

                  <span className="text-xs text-[#766475]">
                    {category.termCount * 2} definitions
                  </span>

                </div>

                {/* Category action */}

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#eee6ed] pt-4">

                  <span className="text-sm font-semibold text-[#59354e]">
                    Explore terminology
                  </span>

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-[#79536f] transition-transform motion-safe:group-hover:translate-x-1"
                  />

                </div>

              </button>
            );
          })}

        </div>

        {/* Browse complete glossary */}

        <div className="mt-8 flex flex-col gap-6 rounded-2xl border border-[#e9dfe8] bg-[#faf8f5] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-start gap-4">

            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9deed] text-[#59354e]">

              <Layers
                size={23}
                aria-hidden="true"
              />

            </div>

            <div>

              <h3 className="text-lg font-semibold text-[#302633]">
                Explore the complete glossary
              </h3>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#766475]">
                Browse all {glossaryStatistics.totalTerms}{" "}
                scientific terms across every knowledge
                category and discover connections between
                different scientific disciplines.
              </p>

            </div>

          </div>

          <button
            type="button"
            onClick={() =>
              handleCategorySelect("all")
            }
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#59354e] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#493348] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
          >

            Browse All Terms

            <ArrowRight
              size={17}
              aria-hidden="true"
            />

          </button>

        </div>

      </div>

    </section>
  );
}
