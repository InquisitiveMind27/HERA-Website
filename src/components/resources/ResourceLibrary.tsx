
import { useMemo, useState } from "react";

import {
  LibraryBig,
  SearchX,
  RotateCcw,
  Info,
} from "lucide-react";

import {
  educationalResources,
  resourceCategories,
} from "../../data/educationalResources";

import ResourceFilters from "./ResourceFilters";
import ResourceCard from "./ResourceCard";

const audiences = Array.from(
  new Set(
    educationalResources.flatMap(
      (resource) => resource.audience
    )
  )
).sort();

export default function ResourceLibrary() {

  // SEARCH AND FILTER STATE

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const [selectedAudience, setSelectedAudience] =
    useState("all");

  // FILTERING ENGINE

  const filteredResources = useMemo(() => {

    const searchTerms = searchQuery
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return educationalResources.filter((resource) => {

      const category = resourceCategories.find(
        (item) => item.id === resource.category
      );

      const matchesCategory =
        selectedCategory === "all" ||
        resource.category === selectedCategory;

      const matchesAudience =
        selectedAudience === "all" ||
        resource.audience.some(
          (audience) => audience === selectedAudience
        );

      const searchableText = [
        resource.title,
        resource.organization,
        resource.description,
        resource.type,
        category?.label ?? "",
        category?.description ?? "",
        ...resource.keywords,
        ...resource.audience,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchTerms.every(
        (term) => searchableText.includes(term)
      );

      return (
        matchesCategory &&
        matchesAudience &&
        matchesSearch
      );

    });

  }, [
    searchQuery,
    selectedCategory,
    selectedAudience,
  ]);

  // RESET FILTERS

  function resetFilters() {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedAudience("all");
  }

  const activeCategory = resourceCategories.find(
    (category) => category.id === selectedCategory
  );

  return (
    <section
      id="resource-library"
      className="scroll-mt-24 border-y border-[#e6dfe6] bg-[#f4eff5]"
    >

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24">

        {/* LIBRARY HEADING */}

        <div className="mx-auto max-w-3xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9deed] text-[#59354e]">

            <LibraryBig
              className="h-8 w-8"
              aria-hidden="true"
            />

          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#79536f]">
            Educational Resource Library
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
            Discover resources that match your interests.
          </h2>

          <p className="mt-5 leading-relaxed text-[#6f606d] sm:text-lg">
            Search the complete HERA resource collection
            or explore specific topics, learning interests
            and educational audiences.
          </p>

        </div>

        {/* SEARCH AND FILTER COMPONENT */}

        <div className="mt-12">

          <ResourceFilters
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            selectedAudience={selectedAudience}
            audiences={audiences}
            resultCount={filteredResources.length}
            totalCount={educationalResources.length}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onAudienceChange={setSelectedAudience}
            onReset={resetFilters}
          />

        </div>

        {/* RESOURCE RESULTS */}

        <div className="mt-10">

          <div className="flex flex-wrap items-end justify-between gap-4">

            <div>

              <h3 className="text-2xl font-semibold text-[#302633]">

                {activeCategory
                  ? activeCategory.label
                  : "All educational resources"}

              </h3>

              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#6f606d]">

                {activeCategory
                  ? activeCategory.description
                  : "Explore the complete collection of educational and scientific resources."}

              </p>

            </div>

            <span className="rounded-full border border-[#e3dce3] bg-white px-4 py-2 text-sm font-medium text-[#69445f]">

              {filteredResources.length}{" "}

              {filteredResources.length === 1
                ? "resource"
                : "resources"}

            </span>

          </div>

          {/* RESOURCE CARD GRID */}

          {filteredResources.length > 0 ? (

            <div className="mt-7 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

              {filteredResources.map((resource) => (

                <ResourceCard
                  key={resource.id}
                  resource={resource}
                />

              ))}

            </div>

          ) : (

            /* EMPTY SEARCH STATE */

            <div className="mt-7 rounded-3xl border border-dashed border-[#cbb9cc] bg-white px-6 py-16 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9deed] text-[#59354e]">

                <SearchX
                  className="h-8 w-8"
                  aria-hidden="true"
                />

              </div>

              <h4 className="mt-6 text-2xl font-semibold text-[#302633]">
                No matching resources found.
              </h4>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#6f606d]">
                Try using a broader search term,
                selecting another category or clearing
                your current filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#59354e] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#754d69]"
              >

                <RotateCcw
                  className="h-4 w-4"
                  aria-hidden="true"
                />

                Reset all filters

              </button>

            </div>

          )}

        </div>

        {/* LIBRARY NOTICE */}

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#e3dce3] bg-white p-5">

          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[#79536f]"
            aria-hidden="true"
          />

          <p className="text-sm leading-relaxed text-[#6f606d]">
            This library is a curated educational starting
            point, not an exhaustive directory of
            reproductive healthcare information.
            External resources may be updated by their
            respective organizations.
          </p>

        </div>

      </div>

    </section>
  );
}
