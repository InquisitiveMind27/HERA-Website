
import {
  ArrowRight,
  BookOpen,
  LibraryBig,
  ExternalLink,
  ShieldCheck,
  Globe,
  Sparkles,
  GraduationCap,
  Microscope,
} from "lucide-react";

import {
  featuredResources,
  resourceCategories,
  resourceStatistics,
} from "../data/educationalResources";

import ResourceLibrary from "../components/resources/ResourceLibrary";
import ResourceStandards from "../components/resources/ResourceStandards";
import ResourceLearningPathways from "../components/resources/ResourceLearningPathways";

export default function EducationalResources() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">

      {/* RESOURCE CENTER HERO */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#302633] via-[#493348] to-[#65465f] text-white">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#cba6cb]/10 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-[#e8c8dd]/10 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:py-28">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-[#f2e5f1]">
              <BookOpen className="h-4 w-4" />
              HERA Educational Resources
            </div>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Knowledge begins with{" "}
              <span className="text-[#e6cce7]">
                understanding.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#f0e6ef] sm:text-lg">
              Explore a curated collection of educational
              resources connecting reproductive health,
              fertility science, assisted reproduction and
              scientific research.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#e5d8e4]">
              Discover information from established public
              health agencies, scientific institutions,
              professional organizations and nonprofit
              educational initiatives.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">

              <a
                href="#featured-resources"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#ead8ec] px-6 py-4 font-medium text-[#302633] transition hover:bg-white"
              >
                Explore featured resources
                <ArrowRight className="h-5 w-5 shrink-0" />
              </a>

              <a
                href="#resource-library"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-4 font-medium text-white transition hover:bg-white/10"
              >
                <LibraryBig className="h-5 w-5 shrink-0" />
                Discover the library
              </a>

            </div>
          </div>

          {/* HERO INFORMATION PANEL */}

          <div className="rounded-3xl border border-white/20 bg-white/10 p-6 sm:p-8">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e6cce7]">
              Learn with confidence
            </p>

            <h2 className="mt-3 text-2xl font-semibold">
              A foundation for informed learning.
            </h2>

            <div className="mt-8 space-y-7">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <ShieldCheck className="h-6 w-6 text-[#e6cce7]" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Credible Sources
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-[#e5d8e4]">
                    Resources from established health,
                    scientific and educational organizations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <GraduationCap className="h-6 w-6 text-[#e6cce7]" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Accessible Learning
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-[#e5d8e4]">
                    Educational materials for students,
                    families and curious learners.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Microscope className="h-6 w-6 text-[#e6cce7]" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Scientific Exploration
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-[#e5d8e4]">
                    Discover original research, scientific
                    literature and reproductive health data.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* RESOURCE STATISTICS */}

      <section
        id="resource-overview"
        className="scroll-mt-24 border-b border-[#e6dfe6] bg-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-10 sm:px-8 lg:grid-cols-4 lg:gap-6">

          {[
            {
              value: resourceStatistics.totalResources,
              label: "Educational Resources",
              icon: LibraryBig,
            },
            {
              value: resourceStatistics.totalCategories,
              label: "Learning Categories",
              icon: BookOpen,
            },
            {
              value: resourceStatistics.totalOrganizations,
              label: "Listed Source Organizations",
              icon: Globe,
            },
            {
              value: resourceStatistics.featuredResources,
              label: "Featured Resources",
              icon: Sparkles,
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#e6dfe6] bg-[#faf8f5] p-4 text-center sm:p-6"
              >
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9deed] text-[#59354e]">
                  <Icon className="h-5 w-5" />
                </div>

                <p className="text-3xl font-semibold text-[#59354e] sm:text-4xl">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-[#6f606d]">
                  {stat.label}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* FEATURED RESOURCES */}

      <section
        id="featured-resources"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-8 sm:py-24"
      >

        <div className="mx-auto max-w-3xl text-center">

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9deed] text-[#59354e]">
            <Sparkles className="h-8 w-8" />
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#79536f]">
            Start your exploration
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
            Featured educational resources.
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#6f606d] sm:text-lg">
            Begin with selected resources covering
            reproductive health, fertility education,
            assisted reproduction and scientific literature.
          </p>

        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {featuredResources.map((resource) => {
            const category = resourceCategories.find(
              (item) => item.id === resource.category
            );

            return (
              <article
                key={resource.id}
                className="flex h-full flex-col rounded-3xl border border-[#e3dce3] bg-white p-6 shadow-sm transition hover:border-[#bda4bc] sm:p-8"
              >

                <div className="flex items-start justify-between gap-3">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#e9deed] text-[#59354e]">
                    <BookOpen className="h-7 w-7" />
                  </div>

                  <span className="rounded-full bg-[#f3edf4] px-3 py-1.5 text-xs font-medium text-[#69445f]">
                    Featured
                  </span>

                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#79536f]">
                  {category?.label}
                </p>

                <h3 className="mt-3 text-xl font-semibold leading-snug text-[#302633]">
                  {resource.title}
                </h3>

                <p className="mt-3 text-sm font-medium leading-relaxed text-[#79536f]">
                  {resource.organization}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#6f606d]">
                  {resource.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">

                  <span className="rounded-full border border-[#e4dce5] bg-[#f7f3f7] px-3 py-1.5 text-xs text-[#59354e]">
                    {resource.type}
                  </span>

                  {resource.audience.map((audience) => (
                    <span
                      key={audience}
                      className="rounded-full bg-[#f3efeb] px-3 py-1.5 text-xs text-[#6f606d]"
                    >
                      {audience}
                    </span>
                  ))}

                </div>

                <div className="mt-auto pt-7">

                  <div className="border-t border-[#e6dfe6] pt-5">

                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${resource.title} (opens in a new tab)`}
                      className="inline-flex items-center gap-2 font-semibold text-[#69445f] transition hover:text-[#302633] hover:underline"
                    >
                      Visit resource
                      <ExternalLink className="h-4 w-4 shrink-0" />
                    </a>

                    <p className="mt-2 text-xs text-[#6f606d]">
                      External website · Opens in a new tab
                    </p>

                  </div>
                </div>

              </article>
            );
          })}

        </div>

        {/* EXTERNAL RESOURCE NOTICE */}

        <div className="mt-10 flex items-start gap-4 rounded-2xl border border-[#e3dce3] bg-[#f3edf4] p-5 sm:p-6">

          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#69445f]" />

          <div>
            <h3 className="font-semibold text-[#302633]">
              Learn from original sources.
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#6f606d]">
              Featured resources are provided for
              educational exploration. Inclusion does not
              imply affiliation or endorsement. Always
              consult qualified healthcare professionals
              for individualized medical guidance.
            </p>
          </div>

        </div>

      </section>
            {/* COMPLETE EDUCATIONAL RESOURCE LIBRARY */}

            <ResourceLibrary />

      {/* RESOURCE SELECTION STANDARDS */}

      <ResourceStandards />

      {/* LEARNING PATHWAYS AND CLOSING SECTION */}

      <ResourceLearningPathways />

    </main>
  );
}
