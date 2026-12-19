
import {
  MessagesSquare,
  Layers,
  BookOpen,
  Network,
  GraduationCap,
  ArrowRight,
  Library,
  Compass,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  faqStatistics,
} from "../../data/faqData";


// ==================================================
// DYNAMIC OVERVIEW STATISTICS
// ==================================================

const overviewStatistics = [

  {
    label: "Scientific questions",

    value: faqStatistics.totalQuestions,

    description:
      "Structured questions across reproductive and computational science.",

    icon: MessagesSquare,

    background: "#f3e4eb",

    color: "#79536f",
  },

  {
    label: "Learning categories",

    value: faqStatistics.totalCategories,

    description:
      "Interconnected areas of scientific and educational knowledge.",

    icon: Layers,

    background: "#e4ece3",

    color: "#49624f",
  },

  {
    label: "Answer levels",

    value: faqStatistics.totalAnswerLevels,

    description:
      "Concise answers and detailed scientific explanations.",

    icon: BookOpen,

    background: "#e5e5f1",

    color: "#514b78",
  },

  {
    label: "Glossary connections",

    value: faqStatistics.totalGlossaryConnections,

    description:
      "Connections between questions and related scientific terminology.",

    icon: Network,

    background: "#e2ebed",

    color: "#42636b",
  },

];


// ==================================================
// FAQ OVERVIEW COMPONENT
// ==================================================

export default function FAQOverview() {

  return (

    <section

      id="faq-overview"

      aria-labelledby="faq-overview-heading"

      className="
        scroll-mt-28
        bg-[#faf8f5]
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

            Knowledge Through Questions

          </p>


          <h2

            id="faq-overview-heading"

            className="
              mt-4
              text-3xl
              font-semibold
              tracking-tight
              text-[#302633]
              sm:text-4xl
            "

          >

            A structured approach to scientific
            understanding

          </h2>


          <p

            className="
              mt-5
              leading-relaxed
              text-[#766475]
              sm:text-lg
            "

          >

            HERA connects foundational reproductive
            biology with assisted reproductive
            technologies, scientific research and
            responsible computational education.

          </p>

        </div>


        {/* Dynamic statistics */}

        <div

          className="
            mt-12
            grid
            grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:grid-cols-4
          "

        >

          {overviewStatistics.map((statistic) => {

            const Icon = statistic.icon;

            return (

              <article

                key={statistic.label}

                className="
                  rounded-2xl
                  border
                  border-[#e9dfe8]
                  bg-white
                  p-6
                  shadow-sm
                "

              >

                <div

                  className="
                    inline-flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                  "

                  style={{

                    backgroundColor:
                      statistic.background,

                    color:
                      statistic.color,

                  }}

                >

                  <Icon

                    size={24}

                    aria-hidden="true"

                  />

                </div>


                <p

                  className="
                    mt-5
                    text-4xl
                    font-semibold
                    tracking-tight
                    text-[#59354e]
                  "

                >

                  {statistic.value.toLocaleString("en-US")}

                </p>


                <h3

                  className="
                    mt-2
                    font-semibold
                    text-[#302633]
                  "

                >

                  {statistic.label}

                </h3>


                <p

                  className="
                    mt-3
                    text-sm
                    leading-relaxed
                    text-[#766475]
                  "

                >

                  {statistic.description}

                </p>

              </article>

            );

          })}

        </div>


        {/* Learning framework */}

        <div

          className="
            mt-10
            rounded-3xl
            border
            border-[#e9dfe8]
            bg-white
            p-6
            sm:p-8
            lg:p-10
          "

        >

          <div

            className="
              grid
              gap-10
              lg:grid-cols-2
            "

          >


            {/* Two answer levels */}

            <div>

              <div className="flex items-center gap-3">

                <div

                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#e9deed]
                    text-[#59354e]
                  "

                >

                  <GraduationCap

                    size={24}

                    aria-hidden="true"

                  />

                </div>


                <h3

                  className="
                    text-xl
                    font-semibold
                    text-[#302633]
                  "

                >

                  Two levels of understanding

                </h3>

              </div>


              <div className="mt-6 space-y-5">


                <div

                  className="
                    rounded-xl
                    bg-[#faf8f5]
                    p-5
                  "

                >

                  <div className="flex items-center gap-2">

                    <BookOpen

                      size={18}

                      className="text-[#79536f]"

                      aria-hidden="true"

                    />

                    <h4 className="font-semibold text-[#59354e]">

                      Quick understanding

                    </h4>

                  </div>


                  <p

                    className="
                      mt-3
                      text-sm
                      leading-relaxed
                      text-[#766475]
                    "

                  >

                    Begin with a concise explanation
                    designed to introduce the essential
                    meaning of each scientific question.

                  </p>

                </div>


                <div

                  className="
                    rounded-xl
                    bg-[#faf8f5]
                    p-5
                  "

                >

                  <div className="flex items-center gap-2">

                    <GraduationCap

                      size={18}

                      className="text-[#79536f]"

                      aria-hidden="true"

                    />

                    <h4 className="font-semibold text-[#59354e]">

                      Deeper exploration

                    </h4>

                  </div>


                  <p

                    className="
                      mt-3
                      text-sm
                      leading-relaxed
                      text-[#766475]
                    "

                  >

                    Expand questions to investigate
                    scientific mechanisms, additional
                    context, research limitations and
                    supporting references.

                  </p>

                </div>

              </div>

            </div>


            {/* Connected educational ecosystem */}

            <div>

              <div className="flex items-center gap-3">

                <div

                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#e4ece3]
                    text-[#49624f]
                  "

                >

                  <Compass

                    size={24}

                    aria-hidden="true"

                  />

                </div>


                <h3

                  className="
                    text-xl
                    font-semibold
                    text-[#302633]
                  "

                >

                  Connected scientific learning

                </h3>

              </div>


              <p

                className="
                  mt-6
                  leading-relaxed
                  text-[#766475]
                "

              >

                Questions are connected to scientific
                terminology, educational pathways and
                supporting information sources, allowing
                visitors to continue exploring beyond
                individual answers.

              </p>


              <div className="mt-6 space-y-3">


                <Link

                  to="/glossary"

                  className="
                    group
                    flex
                    min-h-16
                    items-center
                    gap-3
                    rounded-xl
                    border
                    border-[#e9dfe8]
                    p-4
                    transition-colors
                    hover:bg-[#faf8f5]
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#79536f]
                  "

                >

                  <BookOpen

                    size={21}

                    className="shrink-0 text-[#79536f]"

                    aria-hidden="true"

                  />


                  <div className="min-w-0 flex-1">

                    <p className="font-semibold text-[#59354e]">

                      Scientific Glossary

                    </p>

                    <p className="mt-1 text-sm text-[#766475]">

                      Understand related scientific terms.

                    </p>

                  </div>


                  <ArrowRight

                    size={18}

                    className="shrink-0 text-[#79536f]"

                    aria-hidden="true"

                  />

                </Link>


                <Link

                  to="/resources"

                  className="
                    group
                    flex
                    min-h-16
                    items-center
                    gap-3
                    rounded-xl
                    border
                    border-[#e9dfe8]
                    p-4
                    transition-colors
                    hover:bg-[#faf8f5]
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#79536f]
                  "

                >

                  <Library

                    size={21}

                    className="shrink-0 text-[#79536f]"

                    aria-hidden="true"

                  />


                  <div className="min-w-0 flex-1">

                    <p className="font-semibold text-[#59354e]">

                      Educational Resources

                    </p>

                    <p className="mt-1 text-sm text-[#766475]">

                      Discover supporting information sources.

                    </p>

                  </div>


                  <ArrowRight

                    size={18}

                    className="shrink-0 text-[#79536f]"

                    aria-hidden="true"

                  />

                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}
