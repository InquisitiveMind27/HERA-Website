
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  LibraryBig,
  X,
} from "lucide-react";

import { resourceCategories } from "../../data/educationalResources";

interface ResourceFiltersProps {
  searchQuery: string;
  selectedCategory: string;
  selectedAudience: string;
  audiences: string[];
  resultCount: number;
  totalCount: number;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onAudienceChange: (value: string) => void;
  onReset: () => void;
}

export default function ResourceFilters({
  searchQuery,
  selectedCategory,
  selectedAudience,
  audiences,
  resultCount,
  totalCount,
  onSearchChange,
  onCategoryChange,
  onAudienceChange,
  onReset,
}: ResourceFiltersProps) {

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedAudience !== "all";

  return (
    <div className="rounded-3xl border border-[#e3dce3] bg-white p-5 shadow-sm sm:p-8">

      {/* FILTER HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9deed] text-[#59354e]">
            <SlidersHorizontal className="h-6 w-6" />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#302633]">
              Find educational resources
            </h3>

            <p className="mt-1 text-sm text-[#6f606d]">
              Explore by topic or learning interest.
            </p>
          </div>

        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-lg border border-[#e3dce3] px-4 py-2 text-sm font-medium text-[#69445f] transition hover:bg-[#f3edf4]"
          >
            <RotateCcw className="h-4 w-4" />
            Reset filters
          </button>
        )}

      </div>

      {/* SEARCH AND AUDIENCE */}

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_260px]">

        <div className="min-w-0">

          <label
            htmlFor="resource-search"
            className="mb-2 block text-sm font-semibold text-[#302633]"
          >
            Search resources
          </label>

          <div className="relative">

            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#79536f]"
            />

            <input
              id="resource-search"
              type="search"
              value={searchQuery}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              placeholder="Search topics, titles or organizations..."
              className="w-full rounded-xl border border-[#dcd3dd] bg-[#faf8f5] py-3.5 pl-12 pr-12 text-base text-[#302633] outline-none placeholder:text-[#756674] focus:border-[#79536f] focus:ring-2 focus:ring-[#e9deed] [&::-webkit-search-cancel-button]:hidden"
            />

            {searchQuery !== "" && (
              <button
                type="button"
                aria-label="Clear resource search"
                onClick={() => onSearchChange("")}
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#79536f] hover:bg-[#e9deed]"
              >
                <X className="h-5 w-5" />
              </button>
            )}

          </div>
        </div>

        <div>

          <label
            htmlFor="resource-audience"
            className="mb-2 block text-sm font-semibold text-[#302633]"
          >
            Learning audience
          </label>

          <select
            id="resource-audience"
            value={selectedAudience}
            onChange={(event) =>
              onAudienceChange(event.target.value)
            }
            className="w-full rounded-xl border border-[#dcd3dd] bg-[#faf8f5] px-4 py-3.5 text-base text-[#302633] outline-none focus:border-[#79536f] focus:ring-2 focus:ring-[#e9deed]"
          >
            <option value="all">All audiences</option>

            {audiences.map((audience) => (
              <option key={audience} value={audience}>
                {audience}
              </option>
            ))}

          </select>

        </div>

      </div>

      {/* CATEGORY FILTERS */}

      <div className="mt-7">

        <h4 className="mb-3 text-sm font-semibold text-[#302633]">
          Explore by category
        </h4>

        <div
          role="group"
          aria-label="Resource categories"
          className="flex flex-wrap gap-2"
        >

          <button
            type="button"
            aria-pressed={selectedCategory === "all"}
            onClick={() => onCategoryChange("all")}
            className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
              selectedCategory === "all"
                ? "border-[#59354e] bg-[#59354e] text-white"
                : "border-[#e3dce3] bg-[#faf8f5] text-[#69445f] hover:bg-[#e9deed]"
            }`}
          >
            All resources
          </button>

          {resourceCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={
                selectedCategory === category.id
              }
              onClick={() =>
                onCategoryChange(category.id)
              }
              className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                selectedCategory === category.id
                  ? "border-[#59354e] bg-[#59354e] text-white"
                  : "border-[#e3dce3] bg-[#faf8f5] text-[#69445f] hover:bg-[#e9deed]"
              }`}
            >
              {category.label}
            </button>
          ))}

        </div>

      </div>

      {/* DYNAMIC RESULT COUNT */}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6dfe6] pt-5">

        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-2 text-sm text-[#6f606d]"
        >

          <LibraryBig className="h-5 w-5 shrink-0 text-[#79536f]" />

          <span>
            Showing{" "}
            <strong className="text-[#59354e]">
              {resultCount}
            </strong>{" "}
            of {totalCount} resources
          </span>

        </div>

        {hasActiveFilters && (
          <span className="rounded-full bg-[#f3edf4] px-3 py-1.5 text-xs font-medium text-[#69445f]">
            Filters active
          </span>
        )}

      </div>

    </div>
  );
}
