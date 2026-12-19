
import {
  HeartPulse,
  Sprout,
  Stethoscope,
  Microscope,
  Wallet,
  ChartNoAxesCombined,
  ShieldCheck,
  Compass,
  Layers,
  ArrowRight,
  Check,
  type LucideIcon,
} from "lucide-react";

import {
  faqCategoryStatistics,
  faqStatistics,
  type FAQCategory,
} from "../../data/faqData";


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface FAQCategoryExplorerProps {

  selectedCategory: FAQCategory | "all";

  onCategorySelect: (
    category: FAQCategory | "all"
  ) => void;

}


// ==================================================
// CATEGORY ICONS
// ==================================================

const categoryIcons: Record<
  FAQCategory,
  LucideIcon
> = {

  "womens-health": HeartPulse,

  "fertility-science": Sprout,

  "ivf-treatment": Stethoscope,

  "embryology": Microscope,

  "ivf-accessibility": Wallet,

  "hera-research": ChartNoAxesCombined,

  "research-ethics": ShieldCheck,

  "platform-guide": Compass,

};


// ==================================================
// FAQ CATEGORY EXPLORER
// ==================================================

export default function FAQCategoryExplorer({

  selectedCategory,

  onCategorySelect,

}: FAQCategoryExplorerProps) {


  // ------------------------------------------------
  // CATEGORY SELECTION
  // ------------------------------------------------

  function handleCategorySelect(
    category: FAQCategory | "all"
  ) {

    onCategorySelect(category);

    const librarySection =
      document.getElementById("faq-library");

    if (librarySection) {

      librarySection.scrollIntoView({
        block: "start",
      });

      librarySection.focus({
        preventScroll: true,
      });

    }

  }


  return (

    <section

      id="faq-categories"

      aria-labelledby="faq-categories-heading"

      className="
        scroll-mt-28
        border-y
        border-[#e9dfe8]
        bg-white
        py-16
        sm:py-20
      "

    >

      <div className="mx-auto max-w-7xl px-6">


        {/* Section introduction */}

        <div className="mx-auto max-w-3xl text-center">

          <p

            className="
              text-sm
              font-semibold
              uppercase
              tracking-widest
              text-[#79536f]
            "

          >

            Explore by Topic

          </p>


          <h2

            id="faq-categories-heading"

            className="
              mt-4
              text-3xl
              font-semibold
              tracking-tight
              text-[#302633]
              sm:text-4xl
            "

          >

            Eight interconnected areas of knowledge

          </h2>


          <p

            className="
              mt-5
              leading-relaxed
              text-[#766475]
              sm:text-lg
            "

          >

            Choose a scientific category to discover
            questions relevant to your interests,
            from foundational reproductive health
            to advanced computational research.

          </p>

        </div>


        {/* Category cards */}

        <div

          className="
            mt-12
            grid
            grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "

        >

          {faqCategoryStatistics.map((category) => {

            const Icon =
              categoryIcons[category.id];

            const isSelected =
              selectedCategory === category.id;


            return (

              <button

                key={category.id}

                type="button"

                aria-pressed={isSelected}

                aria-label={
                  `Browse ${category.label}, ` +
                  `${category.questionCount} questions`
                }

                onClick={() =>
                  handleCategorySelect(category.id)
                }

                className={`
                  group
                  relative
                  flex
                  h-full
                  min-w-0
                  flex-col
                  rounded-2xl
                  border
                  bg-white
                  p-6
                  text-left
                  transition-colors
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#79536f]

                  ${
                    isSelected

                      ? "border-[#79536f] ring-1 ring-[#79536f]"

                      : "border-[#e9dfe8] hover:border-[#b98ca8] hover:bg-[#faf8f5]"
                  }
                `}

              >


                {/* Icon and selected indicator */}

                <span

                  className="
                    flex
                    w-full
                    items-start
                    justify-between
                    gap-3
                  "

                >

                  <span

                    className="
                      inline-flex
                      h-14
                      w-14
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                    "

                    style={{

                      backgroundColor:
                        category.background,

                      color:
                        category.color,

                    }}

                  >

                    <Icon

                      size={27}

                      aria-hidden="true"

                    />

                  </span>


                  {isSelected && (

                    <span

                      className="
                        inline-flex
                        h-7
                        w-7
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#59354e]
                        text-white
                      "

                    >

                      <Check

                        size={16}

                        aria-hidden="true"

                      />

                    </span>

                  )}

                </span>


                {/* Category name */}

                <span

                  className="
                    mt-5
                    block
                    text-lg
                    font-semibold
                    leading-snug
                    text-[#302633]
                  "

                >

                  {category.label}

                </span>


                {/* Category description */}

                <span

                  className="
                    mt-3
                    block
                    text-sm
                    leading-relaxed
                    text-[#766475]
                  "

                >

                  {category.description}

                </span>


                {/* Flexible space */}

                <span

                  aria-hidden="true"

                  className="min-h-6 flex-1"

                />


                {/* Category statistics */}

                <span

                  className="
                    block
                    w-full
                    border-t
                    border-[#e9dfe8]
                    pt-4
                  "

                >

                  <span

                    className="
                      flex
                      items-center
                      justify-between
                      gap-3
                    "

                  >

                    <span

                      className="font-semibold"

                      style={{
                        color: category.color,
                      }}

                    >

                      {category.questionCount} questions

                    </span>


                    <ArrowRight

                      size={19}

                      className="
                        shrink-0
                        text-[#79536f]
                      "

                      aria-hidden="true"

                    />

                  </span>


                  <span

                    className="
                      mt-2
                      block
                      text-xs
                      leading-relaxed
                      text-[#766475]
                    "

                  >

                    {category.questionCount * 2}
                    {" "}answer levels

                    {" · "}

                    {category.referenceCount}
                    {" "}references

                  </span>

                </span>

              </button>

            );

          })}

        </div>


        {/* Browse all questions */}

        <div

          className="
            mt-10
            flex
            flex-col
            items-center
            gap-4
            text-center
          "

        >

          <button

            type="button"

            aria-pressed={
              selectedCategory === "all"
            }

            onClick={() =>
              handleCategorySelect("all")
            }

            className="
              inline-flex
              min-h-12
              w-full
              items-center
              justify-center
              gap-3
              rounded-xl
              bg-[#59354e]
              px-6
              py-3
              font-semibold
              text-white
              transition-colors
              hover:bg-[#493348]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#79536f]
              sm:w-auto
            "

          >

            <Layers

              size={19}

              aria-hidden="true"

            />

            Browse All {faqStatistics.totalQuestions} Questions

            <ArrowRight

              size={18}

              aria-hidden="true"

            />

          </button>


          <p

            className="
              max-w-xl
              text-sm
              leading-relaxed
              text-[#766475]
            "

          >

            Explore the complete library or select
            an individual category to focus your
            scientific learning.

          </p>

        </div>

      </div>

    </section>

  );

}
