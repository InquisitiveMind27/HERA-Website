
import {
  ArrowDown,
  BookOpen,
  Layers,
  GraduationCap,
} from "lucide-react";

export default function GlossaryHero() {
  return (
    <section
      aria-labelledby="glossary-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#302633] via-[#493348] to-[#65465f] text-white"
    >
      {/* Decorative background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#b58db9]/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/3 h-96 w-96 rounded-full bg-[#e8dced]/5"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:py-28">

        <div className="max-w-4xl">

          {/* Section label */}

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">

            <BookOpen
              size={16}
              aria-hidden="true"
              className="text-[#eadce9]"
            />

            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f3e4eb]">
              Scientific Glossary
            </span>

          </div>

          {/* Main heading */}

          <h1
            id="glossary-heading"
            className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Science becomes accessible when we understand
            <span className="text-[#e8dced]">
              {" "}its language.
            </span>
          </h1>

          {/* Description */}

          <p className="mt-7 max-w-3xl text-base leading-relaxed text-[#f0e5ef] sm:text-lg lg:text-xl">
            Explore the terminology behind reproductive
            health, embryology, fertility treatment and
            computational research through accessible
            explanations, scientific definitions and
            interconnected learning pathways.
          </p>

          {/* Learning highlights */}

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">

            <div className="flex items-center gap-2 text-sm text-[#f3e4eb]">
              <GraduationCap
                size={18}
                aria-hidden="true"
              />
              Beginner-friendly explanations
            </div>

            <div className="flex items-center gap-2 text-sm text-[#f3e4eb]">
              <Layers
                size={18}
                aria-hidden="true"
              />
              Scientific depth
            </div>

            <div className="flex items-center gap-2 text-sm text-[#f3e4eb]">
              <BookOpen
                size={18}
                aria-hidden="true"
              />
              Educational references
            </div>

          </div>

          {/* Primary actions */}

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <a
              href="#glossary-library"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f3e4eb] px-6 py-3.5 text-sm font-semibold text-[#59354e] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore Glossary

              <ArrowDown
                size={17}
                aria-hidden="true"
              />

            </a>

            <a
              href="#glossary-categories"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Browse Categories

              <Layers
                size={17}
                aria-hidden="true"
              />

            </a>

          </div>

        </div>

      </div>

    </section>
  );
}
