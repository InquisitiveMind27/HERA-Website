
import { Link } from "react-router-dom";

import {
  BookOpen,
  GraduationCap,
  HeartPulse,
  Microscope,
  ArrowRight,
  ShieldCheck,
  Library,
  Network,
  Layers,
} from "lucide-react";

import GlossaryHero from "../components/glossary/GlossaryHero";
import GlossaryOverview from "../components/glossary/GlossaryOverview";
import GlossaryLibrary from "../components/glossary/GlossaryLibrary";

import {
  glossaryDisclaimer,
} from "../data/glossaryData";


// ==================================================
// CONTINUED LEARNING PATHWAYS
// ==================================================

const learningPathways = [
  {
    title: "Women's Health",
    description:
      "Explore reproductive anatomy, hormonal physiology and common reproductive health conditions.",
    path: "/womens-health",
    icon: HeartPulse,
    background: "#f3e4eb",
    color: "#79536f",
  },
  {
    title: "Fertility 101",
    description:
      "Develop foundational knowledge of fertility, fertilization and reproductive biology.",
    path: "/fertility",
    icon: BookOpen,
    background: "#e4ece3",
    color: "#49624f",
  },
  {
    title: "3D Embryo Explorer",
    description:
      "Connect embryology terminology with interactive three-dimensional developmental models.",
    path: "/embryo-explorer",
    icon: Layers,
    background: "#e5e5f1",
    color: "#514b78",
  },
  {
    title: "Understanding IVF",
    description:
      "Learn about assisted reproductive technologies and the stages of IVF treatment.",
    path: "/ivf",
    icon: GraduationCap,
    background: "#e8e1f1",
    color: "#5d4b79",
  },
  {
    title: "Scientific Research",
    description:
      "Explore HERA's computational methodology, experimental evaluation and scientific findings.",
    path: "/research",
    icon: Microscope,
    background: "#eee7dc",
    color: "#756044",
  },
  {
    title: "Educational Resources",
    description:
      "Continue learning through scientific literature, educational guides and reproductive health organizations.",
    path: "/resources",
    icon: Library,
    background: "#e2ebed",
    color: "#42636b",
  },
];


// ==================================================
// SCIENTIFIC GLOSSARY PAGE
// ==================================================

export default function ScientificGlossary() {

  return (
    <main className="bg-[#faf8f5]">

      {/* ========================================== */}
      {/* GLOSSARY HERO                              */}
      {/* ========================================== */}

      <GlossaryHero />


      {/* ========================================== */}
      {/* GLOSSARY OVERVIEW                          */}
      {/* ========================================== */}

      <GlossaryOverview />


      {/* ========================================== */}
      {/* QUICK LEARNING NAVIGATION                  */}
      {/* ========================================== */}

      <section
        aria-labelledby="glossary-learning-heading"
        className="border-y border-[#e9dfe8] bg-white py-12"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">

            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#79536f]">
              Learn your way
            </p>

            <h2
              id="glossary-learning-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-[#302633] sm:text-3xl"
            >
              Choose your learning experience
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#766475]">
              Explore scientific terminology at your own
              pace, discover connected concepts or
              strengthen your understanding through
              interactive study sessions.
            </p>

          </div>


          <div className="mt-7 grid gap-4 md:grid-cols-3">

            {/* Browse scientific terms */}

            <a
              href="#glossary-library"
              className="group flex items-start gap-4 rounded-2xl border border-[#e9dfe8] bg-[#faf8f5] p-5 transition-colors hover:border-[#79536f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
            >

              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9deed] text-[#59354e]">

                <BookOpen
                  size={21}
                  aria-hidden="true"
                />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="font-semibold text-[#302633]">
                  Browse Scientific Terms
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#766475]">
                  Search definitions and build your
                  personal learning collection.
                </p>

                <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#59354e]">

                  Explore glossary

                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                  />

                </span>

              </div>

            </a>


            {/* Explore scientific categories */}

            <a
              href="#glossary-categories"
              className="group flex items-start gap-4 rounded-2xl border border-[#e9dfe8] bg-[#faf8f5] p-5 transition-colors hover:border-[#79536f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
            >

              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e5e5f1] text-[#514b78]">

                <Network
                  size={21}
                  aria-hidden="true"
                />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="font-semibold text-[#302633]">
                  Explore Scientific Categories
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#766475]">
                  Discover interconnected areas of
                  reproductive and computational science.
                </p>

                <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#59354e]">

                  Explore categories

                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                  />

                </span>

              </div>

            </a>


            {/* Interactive flashcards */}

            <a
              href="#glossary-flashcards"
              className="group flex items-start gap-4 rounded-2xl border border-[#e9dfe8] bg-[#faf8f5] p-5 transition-colors hover:border-[#79536f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
            >

              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e4ece3] text-[#49624f]">

                <GraduationCap
                  size={21}
                  aria-hidden="true"
                />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="font-semibold text-[#302633]">
                  Study with Flashcards
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#766475]">
                  Practice scientific terminology through
                  personalized study sessions.
                </p>

                <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#59354e]">

                  Start learning

                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                  />

                </span>

              </div>

            </a>

          </div>

        </div>

      </section>


      {/* ========================================== */}
      {/* COMPLETE INTERACTIVE GLOSSARY LIBRARY      */}
      {/* ========================================== */}

      <GlossaryLibrary />


      {/* ========================================== */}
      {/* CONTINUED LEARNING PATHWAYS                */}
      {/* ========================================== */}

      <section
        id="glossary-learning-pathways"
        aria-labelledby="glossary-pathways-heading"
        className="scroll-mt-28 bg-white py-16 sm:py-20"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-[#e9deed] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#59354e]">

              <GraduationCap
                size={16}
                aria-hidden="true"
              />

              Continue your scientific journey

            </div>

            <h2
              id="glossary-pathways-heading"
              className="mt-5 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl"
            >
              Turn scientific terminology into understanding
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#766475]">
              Scientific definitions are the foundation
              of deeper learning. Connect your knowledge
              with HERA's educational modules, interactive
              visualizations and research resources.
            </p>

          </div>


          {/* Learning pathway cards */}

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {learningPathways.map((pathway) => {

              const Icon = pathway.icon;

              return (
                <Link
                  key={pathway.path}
                  to={pathway.path}
                  className="group flex h-full flex-col rounded-2xl border border-[#e9dfe8] bg-[#faf8f5] p-6 transition-colors hover:border-[#79536f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
                >

                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor:
                        pathway.background,

                      color:
                        pathway.color,
                    }}
                  >

                    <Icon
                      size={23}
                      aria-hidden="true"
                    />

                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-[#302633]">
                    {pathway.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#766475]">
                    {pathway.description}
                  </p>

                  <div className="mt-auto pt-5">

                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#59354e]">

                      Explore {pathway.title}

                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="shrink-0 transition-transform group-hover:translate-x-1"
                      />

                    </span>

                  </div>

                </Link>
              );

            })}

          </div>

        </div>

      </section>


      {/* ========================================== */}
      {/* RESPONSIBLE SCIENTIFIC EDUCATION           */}
      {/* ========================================== */}

      <section
        aria-labelledby="glossary-responsibility-heading"
        className="border-y border-[#e9dfe8] bg-[#f3edf4] py-12 sm:py-16"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-2xl border border-[#ded2df] bg-white p-6 sm:p-8">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

              <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#e9deed] text-[#59354e]">

                <ShieldCheck
                  size={27}
                  aria-hidden="true"
                />

              </div>

              <div className="min-w-0 flex-1">

                <h2
                  id="glossary-responsibility-heading"
                  className="text-xl font-semibold text-[#302633] sm:text-2xl"
                >
                  Responsible scientific education
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#766475]">
                  {glossaryDisclaimer}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#766475]">
                  Beginner definitions simplify complex
                  concepts to support foundational learning.
                  Scientific definitions provide additional
                  technical context, but neither replaces
                  professional medical guidance or
                  comprehensive scientific literature.
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#766475]">
                  External references are provided for
                  further exploration. Some links lead
                  to general educational resources rather
                  than publications addressing an
                  individual definition.
                </p>

                <Link
                  to="/resources"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#59354e] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
                >

                  Explore educational resources

                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                  />

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================== */}
      {/* CLOSING EDUCATIONAL MESSAGE                */}
      {/* ========================================== */}

      <section className="bg-gradient-to-br from-[#302633] via-[#493348] to-[#65465f] py-16 text-white sm:py-20">

        <div className="mx-auto max-w-4xl px-6 text-center">

          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">

            <BookOpen
              size={30}
              aria-hidden="true"
            />

          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#e8dced]">
            Knowledge. Understanding. Empowerment.
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Every scientific discovery begins with
            understanding.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#f3e4eb]">
            HERA brings together reproductive health
            education, fertility science and computational
            research to make complex scientific knowledge
            more accessible.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href="#glossary-library"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#59354e] transition-colors hover:bg-[#f3e4eb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >

              Continue Exploring

              <ArrowRight
                size={17}
                aria-hidden="true"
              />

            </a>

            <Link
              to="/about"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >

              Discover HERA's Mission

              <ArrowRight
                size={17}
                aria-hidden="true"
              />

            </Link>

          </div>

        </div>

      </section>

    </main>
  );

}
