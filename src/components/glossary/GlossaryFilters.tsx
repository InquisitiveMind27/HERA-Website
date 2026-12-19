
import {
  Search,
  X,
  SlidersHorizontal,
  Star,
  RotateCcw,
  BookOpen,
} from "lucide-react";

import {
  glossaryAlphabet,
  glossaryCategoryStatistics,
  availableGlossaryLetters,
  glossaryStatistics,
} from "../../data/glossaryData";

import type {
  GlossaryCategory,
} from "../../data/glossaryData";


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface GlossaryFiltersProps {
  searchQuery: string;

  selectedCategory: GlossaryCategory | "all";

  selectedLetter: string;

  featuredOnly: boolean;

  resultCount: number;

  bookmarksOnly: boolean;

  onSearchChange: (query: string) => void;

  onCategoryChange: (
    category: GlossaryCategory | "all"
  ) => void;

  onLetterChange: (letter: string) => void;

  onFeaturedChange: (featuredOnly: boolean) => void;

  onReset: () => void;
}


// ==================================================
// GLOSSARY FILTERS
// ==================================================

export default function GlossaryFilters({
  searchQuery,
  selectedCategory,
  selectedLetter,
  featuredOnly,
  bookmarksOnly,
  resultCount,
  onSearchChange,
  onCategoryChange,
  onLetterChange,
  onFeaturedChange,
  onReset,
}: GlossaryFiltersProps) {

  const hasActiveFilters =
      searchQuery.trim().length > 0 ||
      selectedCategory !== "all" ||
      selectedLetter !== "all" ||
      featuredOnly ||
      bookmarksOnly;

  return (
    <div className="space-y-6">

      {/* Main search panel */}

      <div className="rounded-2xl border border-[#e9dfe8] bg-white p-5 sm:p-7">

        {/* Search heading */}

        <div className="flex items-center gap-3">

          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9deed] text-[#59354e]">

            <Search
              size={21}
              aria-hidden="true"
            />

          </div>

          <div>

            <h3 className="text-lg font-semibold text-[#302633]">
              Find a scientific term
            </h3>

            <p className="mt-1 text-sm text-[#766475]">
              Search by name, abbreviation or scientific concept.
            </p>

          </div>

        </div>

        {/* Search input */}

        <div className="mt-6">

          <label
            htmlFor="glossary-search"
            className="mb-2 block text-sm font-semibold text-[#59354e]"
          >
            Search terminology
          </label>

          <div className="relative">

            <Search
              size={20}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#79536f]"
            />

            <input
              id="glossary-search"
              type="search"
              value={searchQuery}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              placeholder="Search IVF, blastocyst, DNA..."
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-xl border border-[#ded2df] bg-[#faf8f5] py-4 pl-12 pr-12 text-base text-[#302633] outline-none transition-colors placeholder:text-[#766475] focus:border-[#79536f] focus:ring-2 focus:ring-[#e8dced] [&::-webkit-search-cancel-button]:hidden"
            />

            {searchQuery.length > 0 && (

              <button
                type="button"
                aria-label="Clear glossary search"
                onClick={() => onSearchChange("")}
                className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-[#79536f] hover:bg-[#e9deed] focus-visible:outline-2 focus-visible:outline-[#79536f]"
              >

                <X
                  size={19}
                  aria-hidden="true"
                />

              </button>

            )}

          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#766475]">
            Try AMH, PGT-A, embryo grading, DINOv3,
            confidence calibration or selective risk.
          </p>

        </div>

        {/* Filter controls */}

        <div className="mt-7 grid gap-5 border-t border-[#eee6ed] pt-6 lg:grid-cols-[1fr_auto] lg:items-end">

          {/* Category dropdown */}

          <div>

            <label
              htmlFor="glossary-category"
              className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#59354e]"
            >

              <SlidersHorizontal
                size={16}
                aria-hidden="true"
              />

              Scientific category

            </label>

            <select
              id="glossary-category"
              value={selectedCategory}
              onChange={(event) =>
                onCategoryChange(
                  event.target.value as
                    GlossaryCategory | "all"
                )
              }
              className="w-full min-w-0 rounded-xl border border-[#ded2df] bg-[#faf8f5] px-4 py-3.5 text-sm text-[#302633] outline-none focus:border-[#79536f] focus:ring-2 focus:ring-[#e8dced]"
            >

              <option value="all">
                All Categories ({glossaryStatistics.totalTerms})
              </option>

              {glossaryCategoryStatistics.map(
                (category) => (

                  <option
                    key={category.id}
                    value={category.id}
                  >
                    {category.label} ({category.termCount})
                  </option>

                )
              )}

            </select>

          </div>

          {/* Featured terminology filter */}

          <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[#ded2df] bg-[#faf8f5] px-4 py-3">

            <input
              type="checkbox"
              checked={featuredOnly}
              onChange={(event) =>
                onFeaturedChange(event.target.checked)
              }
              className="h-5 w-5 shrink-0 cursor-pointer accent-[#59354e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f]"
            />

            <Star
              size={17}
              aria-hidden="true"
              className="shrink-0 text-[#79536f]"
            />

            <span className="text-sm font-medium text-[#59354e]">
              Featured terms only
            </span>

          </label>

        </div>

      </div>


      {/* Alphabetical navigation */}

      <div
        role="group"
        aria-labelledby="glossary-alphabet-heading"
        className="rounded-2xl border border-[#e9dfe8] bg-white p-5 sm:p-7"
      >

        <h3
          id="glossary-alphabet-heading"
          className="text-base font-semibold text-[#302633]"
        >
          Browse alphabetically
        </h3>

        <p className="mt-2 text-sm text-[#766475]">
          Select a letter to explore terms beginning with it.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">

          {/* All letters */}

          <button
            type="button"
            aria-pressed={selectedLetter === "all"}
            onClick={() => onLetterChange("all")}
            className={`min-h-11 rounded-lg border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f] ${
              selectedLetter === "all"
                ? "border-[#59354e] bg-[#59354e] text-white"
                : "border-[#ded2df] bg-[#faf8f5] text-[#59354e] hover:bg-[#e9deed]"
            }`}
          >
            All
          </button>

          {/* Individual letters */}

          {glossaryAlphabet.map((letter) => {

            const isAvailable =
              availableGlossaryLetters.includes(letter);

            const isSelected =
              selectedLetter === letter;

            return (
              <button
                key={letter}
                type="button"
                disabled={!isAvailable}
                aria-pressed={isSelected}
                aria-label={
                  isAvailable
                    ? `Browse terms beginning with ${letter}`
                    : `No glossary terms beginning with ${letter}`
                }
                onClick={() => onLetterChange(letter)}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f] ${
                  !isAvailable
                    ? "cursor-not-allowed border-[#eee6ed] bg-[#f5f1f4] text-[#a79aa5]"
                    : isSelected
                      ? "border-[#59354e] bg-[#59354e] text-white"
                      : "border-[#ded2df] bg-[#faf8f5] text-[#59354e] hover:bg-[#e9deed]"
                }`}
              >
                {letter}
              </button>
            );
          })}

        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#766475]">
          Unavailable letters currently have no glossary entries.
          Alphabetical filtering can be combined with search and
          category selection.
        </p>

      </div>


      {/* Search results summary */}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e9dfe8] bg-[#f3edf4] px-5 py-4">

        <div className="flex items-center gap-3">

          <BookOpen
            size={20}
            aria-hidden="true"
            className="shrink-0 text-[#79536f]"
          />

          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >

            <p className="text-sm font-semibold text-[#59354e]">
              Showing {resultCount} of{" "}
              {glossaryStatistics.totalTerms} terms
            </p>

            <p className="mt-1 text-xs text-[#766475]">

              {hasActiveFilters
                ? "Results reflect your current filters."
                : "Browse the complete scientific glossary."}

            </p>

          </div>

        </div>

        {hasActiveFilters && (

          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#cdbbce] bg-white px-4 py-2 text-sm font-semibold text-[#59354e] transition-colors hover:bg-[#e9deed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f]"
          >

            <RotateCcw
              size={15}
              aria-hidden="true"
            />

            Reset Filters

          </button>

        )}

      </div>

    </div>
  );
}
