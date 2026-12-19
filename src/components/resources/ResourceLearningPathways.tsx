
import {
  Heart,
  Dna,
  Box,
  FlaskConical,
  Wallet,
  Microscope,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

import { Link } from "react-router-dom";

const learningPathways = [
  {
    title: "Women's Health",
    description:
      "Explore reproductive anatomy, hormonal cycles and common reproductive health conditions.",
    path: "/womens-health",
    icon: Heart,
    background: "#f3e4eb",
    color: "#79536f",
  },
  {
    title: "Fertility 101",
    description:
      "Build a foundation in fertility, fertilization and early human development.",
    path: "/fertility",
    icon: Dna,
    background: "#e9deed",
    color: "#59354e",
  },
  {
    title: "3D Embryo Explorer",
    description:
      "Discover early embryo development through interactive educational 3D models.",
    path: "/embryo-explorer",
    icon: Box,
    background: "#e5e5f1",
    color: "#514b78",
  },
  {
    title: "Understanding IVF",
    description:
      "Follow the stages of assisted reproduction through an interactive educational journey.",
    path: "/ivf",
    icon: FlaskConical,
    background: "#e8e1f1",
    color: "#5d4b79",
  },
  {
    title: "IVF Costs",
    description:
      "Explore illustrative treatment expenses, financial considerations and cost estimates.",
    path: "/ivf-costs",
    icon: Wallet,
    background: "#e4ece3",
    color: "#49624f",
  },
  {
    title: "Scientific Research",
    description:
      "Explore HERA's computational research, experimental methodology, findings and limitations.",
    path: "/research",
    icon: Microscope,
    background: "#eee7dc",
    color: "#756044",
  },
];

export default function ResourceLearningPathways() {
  return (
    <>

      {/* HERA LEARNING PATHWAYS */}

      <section
        id="learning-pathways"
        className="scroll-mt-24 border-t border-[#e6dfe6] bg-[#f4eff5]"
      >

        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24">

          <div className="mx-auto max-w-3xl text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9deed] text-[#59354e]">
              <GraduationCap className="h-8 w-8" />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#79536f]">
              Continue learning with HERA
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
              Turn curiosity into understanding.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#6f606d] sm:text-lg">
              Complement your exploration of external
              educational resources with HERA's interactive
              learning experiences and scientific research.
            </p>

          </div>

          {/* LEARNING MODULE CARDS */}

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {learningPathways.map((pathway) => {
              const Icon = pathway.icon;

              return (
                <article
                  key={pathway.path}
                  className="flex h-full flex-col rounded-3xl border border-[#e3dce3] bg-white p-6 shadow-sm transition-colors hover:border-[#bda4bc] sm:p-8"
                >

                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: pathway.background,
                      color: pathway.color,
                    }}
                  >
                    <Icon
                      className="h-7 w-7"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-[#302633]">
                    {pathway.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6f606d]">
                    {pathway.description}
                  </p>

                  <div className="mt-6 border-t border-[#e6dfe6] pt-5">

                    <Link
                      to={pathway.path}
                      aria-label={`Explore ${pathway.title}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#69445f] transition-colors hover:text-[#302633] hover:underline"
                    >
                      Explore module

                      <ArrowRight
                        className="h-4 w-4"
                        aria-hidden="true"
                      />

                    </Link>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* CLOSING SECTION */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#302633] via-[#493348] to-[#65465f] text-white">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#cba6cb]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-6 py-16 text-center sm:px-8 sm:py-24">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">

            <GraduationCap className="h-8 w-8 text-[#e6cce7]" />

          </div>

          <p className="mt-7 text-sm font-semibold uppercase tracking-[0.2em] text-[#e6cce7]">
            Learn. Explore. Understand.
          </p>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            A more informed future begins with education.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-[#f0e6ef] sm:text-lg">
            HERA brings together reproductive science,
            interactive education and responsible
            computational research to make complex
            scientific concepts more approachable.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">

            <Link
              to="/fertility"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ead8ec] px-6 py-4 font-semibold text-[#302633] transition-colors hover:bg-white"
            >
              Begin learning

              <ArrowRight className="h-5 w-5 shrink-0" />

            </Link>

            <Link
              to="/research"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-4 font-medium text-white transition-colors hover:bg-white/10"
            >
              <Microscope className="h-5 w-5 shrink-0" />

              Explore the research

            </Link>

            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-4 font-medium text-white transition-colors hover:bg-white/10"
            >
              About HERA
            </Link>

          </div>

          <p className="mx-auto mt-9 max-w-2xl text-xs leading-relaxed text-[#e5d8e4] sm:text-sm">
            HERA is an independent research and educational
            initiative. Its content and computational tools
            are not intended for diagnosis, treatment
            recommendations or clinical decision-making.
          </p>

        </div>

      </section>

    </>
  );
}
