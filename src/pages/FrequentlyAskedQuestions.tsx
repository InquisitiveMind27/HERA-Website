
import { Link } from "react-router-dom";

import {
  Layers,
  Search,
  ShieldCheck,
  BookOpen,
  Library,
  Microscope,
  HeartPulse,
  Sprout,
  Stethoscope,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

import FAQHero from "../components/faq/FAQHero";

import FAQOverview from "../components/faq/FAQOverview";

import FAQLibrary from "../components/faq/FAQLibrary";

import FAQDisclaimer from "../components/faq/FAQDisclaimer";


// ==================================================
// QUICK NAVIGATION
// ==================================================

const quickNavigation = [

  {
    title: "Browse Categories",

    description:
      "Explore eight interconnected scientific topics.",

    href: "#faq-categories",

    icon: Layers,

    background: "#e9deed",

    color: "#59354e",
  },

  {
    title: "Question Library",

    description:
      "Search, filter and explore scientific answers.",

    href: "#faq-library",

    icon: Search,

    background: "#e5e5f1",

    color: "#514b78",
  },

  {
    title: "Responsible Use",

    description:
      "Understand educational and research limitations.",

    href: "#faq-disclaimer",

    icon: ShieldCheck,

    background: "#e4ece3",

    color: "#49624f",
  },

];


// ==================================================
// CONTINUED LEARNING MODULES
// ==================================================

const learningModules = [

  {
    title: "Women's Health",

    description:
      "Explore reproductive biology, hormones and health conditions.",

    path: "/womens-health",

    icon: HeartPulse,

    background: "#f3e4eb",

    color: "#79536f",
  },

  {
    title: "Fertility Science",

    description:
      "Understand foundational concepts in human reproduction.",

    path: "/fertility",

    icon: Sprout,

    background: "#e4ece3",

    color: "#49624f",
  },

  {
    title: "Understanding IVF",

    description:
      "Discover the scientific foundations of assisted reproduction.",

    path: "/ivf",

    icon: Stethoscope,

    background: "#e8e1f1",

    color: "#5d4b79",
  },

  {
    title: "Scientific Glossary",

    description:
      "Explore scientific terminology and interactive learning tools.",

    path: "/glossary",

    icon: BookOpen,

    background: "#e5e5f1",

    color: "#514b78",
  },

  {
    title: "Educational Resources",

    description:
      "Discover scientific literature and educational information sources.",

    path: "/resources",

    icon: Library,

    background: "#eee7dc",

    color: "#756044",
  },

  {
    title: "Scientific Research",

    description:
      "Investigate HERA's methodology, experimental findings and limitations.",

    path: "/research",

    icon: Microscope,

    background: "#e2ebed",

    color: "#42636b",
  },

];


// ==================================================
// FREQUENTLY ASKED QUESTIONS PAGE
// ==================================================

export default function FrequentlyAskedQuestions() {

  return (

    <main className="min-h-screen bg-[#faf8f5]">


      {/* ========================================= */}
      {/* FAQ HERO                                  */}
      {/* ========================================= */}

      <FAQHero />


      {/* ========================================= */}
      {/* FAQ OVERVIEW                              */}
      {/* ========================================= */}

      <FAQOverview />


      {/* ========================================= */}
      {/* QUICK PAGE NAVIGATION                     */}
      {/* ========================================= */}

      <section

        aria-labelledby="faq-navigation-heading"

        className="
          bg-[#faf8f5]
          pb-16
          sm:pb-20
        "

      >

        <div className="mx-auto max-w-7xl px-6">

          <div

            className="
              rounded-3xl
              border
              border-[#e9dfe8]
              bg-white
              p-6
              sm:p-8
            "

          >

            <h2

              id="faq-navigation-heading"

              className="
                text-xl
                font-semibold
                text-[#302633]
              "

            >

              Explore This Page

            </h2>


            <p

              className="
                mt-2
                text-sm
                leading-relaxed
                text-[#766475]
              "

            >

              Navigate directly to the sections
              most relevant to your learning goals.

            </p>


            <nav

              aria-label="FAQ page navigation"

              className="
                mt-6
                grid
                grid-cols-1
                gap-4
                md:grid-cols-3
              "

            >

              {quickNavigation.map((item) => {

                const Icon = item.icon;

                return (

                  <a

                    key={item.href}

                    href={item.href}

                    className="
                      flex
                      items-start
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

                    <span

                      className="
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                      "

                      style={{

                        backgroundColor:
                          item.background,

                        color:
                          item.color,

                      }}

                    >

                      <Icon
                        size={22}
                        aria-hidden="true"
                      />

                    </span>


                    <span className="min-w-0 flex-1">

                      <span

                        className="
                          block
                          font-semibold
                          text-[#59354e]
                        "

                      >

                        {item.title}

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

                        {item.description}

                      </span>

                    </span>


                    <ArrowRight

                      size={17}

                      className="
                        mt-1
                        shrink-0
                        text-[#79536f]
                      "

                      aria-hidden="true"

                    />

                  </a>

                );

              })}

            </nav>

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* COMPLETE INTERACTIVE FAQ LIBRARY          */}
      {/* Includes the category explorer           */}
      {/* ========================================= */}

      <FAQLibrary />


      {/* ========================================= */}
      {/* RESPONSIBLE EDUCATION DISCLAIMER          */}
      {/* ========================================= */}

      <FAQDisclaimer />


      {/* ========================================= */}
      {/* CONTINUED SCIENTIFIC LEARNING             */}
      {/* ========================================= */}

      <section

        aria-labelledby="faq-learning-heading"

        className="
          bg-[#faf8f5]
          py-16
          sm:py-20
        "

      >

        <div className="mx-auto max-w-7xl px-6">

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

              Continue Your Scientific Journey

            </p>


            <h2

              id="faq-learning-heading"

              className="
                mt-4
                text-3xl
                font-semibold
                tracking-tight
                text-[#302633]
                sm:text-4xl
              "

            >

              Go beyond individual questions

            </h2>


            <p

              className="
                mt-5
                leading-relaxed
                text-[#766475]
                sm:text-lg
              "

            >

              Continue exploring HERA's connected
              educational modules to develop a broader
              understanding of reproductive science,
              fertility education and computational research.

            </p>

          </div>


          <div

            className="
              mt-12
              grid
              grid-cols-1
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
            "

          >

            {learningModules.map((module) => {

              const Icon = module.icon;

              return (

                <Link

                  key={module.path}

                  to={module.path}

                  className="
                    group
                    flex
                    h-full
                    flex-col
                    rounded-2xl
                    border
                    border-[#e9dfe8]
                    bg-white
                    p-6
                    transition-colors
                    hover:border-[#b98ca8]
                    hover:bg-[#faf8f5]
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[#79536f]
                  "

                >

                  <span

                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-xl
                    "

                    style={{

                      backgroundColor:
                        module.background,

                      color:
                        module.color,

                    }}

                  >

                    <Icon
                      size={24}
                      aria-hidden="true"
                    />

                  </span>


                  <h3

                    className="
                      mt-5
                      text-lg
                      font-semibold
                      text-[#302633]
                    "

                  >

                    {module.title}

                  </h3>


                  <p

                    className="
                      mt-3
                      flex-1
                      text-sm
                      leading-relaxed
                      text-[#766475]
                    "

                  >

                    {module.description}

                  </p>


                  <span

                    className="
                      mt-5
                      inline-flex
                      items-center
                      gap-2
                      text-sm
                      font-semibold
                      text-[#59354e]
                    "

                  >

                    Explore Module

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                    />

                  </span>

                </Link>

              );

            })}

          </div>

        </div>

      </section>


      {/* ========================================= */}
      {/* CLOSING EDUCATIONAL MESSAGE               */}
      {/* ========================================= */}

      <section

        aria-labelledby="faq-closing-heading"

        className="
          bg-gradient-to-br
          from-[#302633]
          via-[#493348]
          to-[#65465f]
          py-16
          text-white
          sm:py-24
        "

      >

        <div

          className="
            mx-auto
            max-w-4xl
            px-6
            text-center
          "

        >

          <div

            className="
              mx-auto
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              border
              border-white/20
              bg-white/10
              text-[#e8dced]
            "

          >

            <GraduationCap
              size={32}
              aria-hidden="true"
            />

          </div>


          <h2

            id="faq-closing-heading"

            className="
              mt-7
              text-3xl
              font-semibold
              tracking-tight
              sm:text-4xl
              lg:text-5xl
            "

          >

            Understanding begins with curiosity.

          </h2>


          <p

            className="
              mx-auto
              mt-6
              max-w-2xl
              leading-relaxed
              text-[#e8dced]
              sm:text-lg
            "

          >

            Every question creates an opportunity
            to learn. HERA aims to make reproductive
            science more accessible through connected
            education, scientific transparency and
            responsible exploration.

          </p>


          <div

            className="
              mt-8
              flex
              flex-col
              justify-center
              gap-3
              sm:flex-row
            "

          >

            <a

              href="#faq-library"

              className="
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-white
                px-6
                py-3
                font-semibold
                text-[#59354e]
                transition-colors
                hover:bg-[#f3e4eb]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
              "

            >

              Continue Exploring Questions

              <ArrowRight
                size={18}
                aria-hidden="true"
              />

            </a>


            <Link

              to="/about"

              className="
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-white/40
                px-6
                py-3
                font-semibold
                text-white
                transition-colors
                hover:bg-white/10
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
              "

            >

              Discover HERA's Mission

            </Link>

          </div>

        </div>

      </section>

    </main>

  );

}
