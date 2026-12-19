
import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  BookOpen,
  SearchX,
  RotateCcw,
  ChevronDown,
} from "lucide-react";

import {
  searchGlossaryTerms,
  getGlossaryTermById,
  glossaryStatistics,
} from "../../data/glossaryData";

import type {
  GlossaryCategory,
} from "../../data/glossaryData";

import GlossaryCategoryExplorer from "./GlossaryCategoryExplorer";
import GlossaryFilters from "./GlossaryFilters";
import GlossaryTermCard from "./GlossaryTermCard";
import GlossaryBookmarkPanel from "./GlossaryBookmarkPanel";

import useGlossaryBookmarks from "../../hooks/useGlossaryBookmarks";
import GlossaryFlashcards from "./GlossaryFlashcards";

// ==================================================
// DISPLAY CONFIGURATION
// ==================================================

const INITIAL_VISIBLE_TERMS = 12;
const TERMS_PER_LOAD = 12;


// ==================================================
// GLOSSARY LIBRARY
// ==================================================

export default function GlossaryLibrary() {

  // ==================================================
  // FILTER STATE
  // ==================================================

  const [searchQuery, setSearchQuery] =
    useState("");

  const [selectedCategory, setSelectedCategory] =
    useState<GlossaryCategory | "all">("all");

  const [selectedLetter, setSelectedLetter] =
    useState("all");

  const [featuredOnly, setFeaturedOnly] =
    useState(false);

  const [visibleCount, setVisibleCount] =
    useState(INITIAL_VISIBLE_TERMS);

    const [navigationTarget, setNavigationTarget] =
      useState<string | null>(null);
    const [bookmarksOnly, setBookmarksOnly] =
          useState(false);

        const {
          bookmarkedIds,
          bookmarkCount,
          storageAvailable,
          isBookmarked,
          toggleBookmark,
        } = useGlossaryBookmarks();
  // ==================================================
  // FILTERED SEARCH RESULTS
  // ==================================================



const filteredTerms = useMemo(() => {

  let results = searchGlossaryTerms({
    query: searchQuery,
    category: selectedCategory,
    letter: selectedLetter,
    featuredOnly,
  });

  // Restrict results to the saved collection.

  if (bookmarksOnly) {

    results = results.filter((term) =>
      bookmarkedIds.includes(term.id)
    );

  }

  // Prioritize a selected related concept.

  if (navigationTarget) {

    const targetIndex = results.findIndex(
      (term) => term.id === navigationTarget
    );

    if (targetIndex > 0) {

      return [
        results[targetIndex],
        ...results.filter(
          (term) => term.id !== navigationTarget
        ),
      ];

    }

  }

  return results;

}, [
  searchQuery,
  selectedCategory,
  selectedLetter,
  featuredOnly,
  navigationTarget,
  bookmarksOnly,
  bookmarkedIds,
]);




  // ==================================================
  // VISIBLE RESULTS
  // ==================================================

  const visibleTerms = filteredTerms.slice(
    0,
    visibleCount
  );

  const remainingTerms = Math.max(
    0,
    filteredTerms.length - visibleTerms.length
  );


  // ==================================================
  // FILTER HANDLERS
  // ==================================================

  function handleSearchChange(query: string) {
    setSearchQuery(query);
    setVisibleCount(INITIAL_VISIBLE_TERMS);
  }

  function handleCategoryChange(
    category: GlossaryCategory | "all"
  ) {
    setSelectedCategory(category);
    setVisibleCount(INITIAL_VISIBLE_TERMS);
  }

  function handleLetterChange(letter: string) {
    setSelectedLetter(letter);
    setVisibleCount(INITIAL_VISIBLE_TERMS);
  }

  function handleFeaturedChange(featured: boolean) {
    setFeaturedOnly(featured);
    setVisibleCount(INITIAL_VISIBLE_TERMS);
  }


  // ==================================================
  // CATEGORY EXPLORER SELECTION
  // ==================================================

function handleCategorySelect(
  category: GlossaryCategory | "all"
) {

  setSelectedCategory(category);
  setSearchQuery("");
  setSelectedLetter("all");
  setFeaturedOnly(false);
  setBookmarksOnly(false);
  setVisibleCount(INITIAL_VISIBLE_TERMS);

}


// ==================================================
// RELATED-TERM NAVIGATION
// ==================================================

function handleRelatedTermSelect(termId: string) {

  const targetTerm =
    getGlossaryTermById(termId);

  if (!targetTerm) {
    return;
  }

  // Remove restrictions that could hide the term.

  setSelectedCategory("all");
  setSelectedLetter("all");
  setFeaturedOnly(false);
  setBookmarksOnly(false);

  // Search for the selected scientific concept.

  setSearchQuery(targetTerm.term);

  setVisibleCount(INITIAL_VISIBLE_TERMS);

  setNavigationTarget(targetTerm.id);

}


// ==================================================
// SCROLL TO SELECTED CONCEPT
// ==================================================

useEffect(() => {

  if (!navigationTarget) {
    return;
  }

  const targetElement = document.getElementById(
    `glossary-term-${navigationTarget}`
  );

  if (targetElement) {

    targetElement.scrollIntoView({
      block: "start",
    });

    targetElement.focus({
      preventScroll: true,
    });

  }

  setNavigationTarget(null);

}, [navigationTarget]);

  // ==================================================
  // RESET FILTERS
  // ==================================================

function handleReset() {

  setSearchQuery("");
  setSelectedCategory("all");
  setSelectedLetter("all");
  setFeaturedOnly(false);
  setBookmarksOnly(false);
  setVisibleCount(INITIAL_VISIBLE_TERMS);

}


// ==================================================
// BOOKMARK COLLECTION FILTER
// ==================================================

function handleBookmarksChange(value: boolean) {

  setBookmarksOnly(value);

  setSearchQuery("");
  setSelectedCategory("all");
  setSelectedLetter("all");
  setFeaturedOnly(false);

  setVisibleCount(INITIAL_VISIBLE_TERMS);

}

  // ==================================================
  // LOAD ADDITIONAL TERMS
  // ==================================================

  function handleLoadMore() {

    setVisibleCount((currentCount) =>
      Math.min(
        currentCount + TERMS_PER_LOAD,
        filteredTerms.length
      )
    );

  }


  // ==================================================
  // COMPONENT RENDER
  // ==================================================

  return (
    <>

      {/* Scientific category explorer */}

      <GlossaryCategoryExplorer
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
      />


      {/* Main glossary library */}

      <section
        id="glossary-library"
        aria-labelledby="glossary-library-heading"
        className="scroll-mt-28 bg-[#faf8f5] py-16 sm:py-20"
      >

        <div className="mx-auto max-w-7xl px-6">

          {/* Library introduction */}

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-[#e9deed] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#59354e]">

              <BookOpen
                size={15}
                aria-hidden="true"
              />

              Scientific terminology library

            </div>

            <h2
              id="glossary-library-heading"
              className="mt-5 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl"
            >
              Explore the scientific glossary
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#766475]">
              Search, filter and explore{" "}
              {glossaryStatistics.totalTerms} scientific
              terms across reproductive health, fertility
              science, embryology and computational research.
            </p>

          </div>
            {/* Personal learning collection */}

            <div className="mt-10">

              <GlossaryBookmarkPanel
                bookmarkCount={bookmarkCount}
                bookmarksOnly={bookmarksOnly}
                storageAvailable={storageAvailable}
                onBookmarksChange={handleBookmarksChange}
              />

            </div>

          {/* Search and filtering controls */}

          <div className="mt-10">

            <GlossaryFilters
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              selectedLetter={selectedLetter}
              featuredOnly={featuredOnly}
              bookmarksOnly={bookmarksOnly}
              resultCount={filteredTerms.length}
              onSearchChange={handleSearchChange}
              onCategoryChange={handleCategoryChange}
              onLetterChange={handleLetterChange}
              onFeaturedChange={handleFeaturedChange}
              onReset={handleReset}
            />

          </div>


          {/* Search results */}

          <div className="mt-8">

            {filteredTerms.length === 0 ? (

              /* Empty search state */

              <div className="rounded-2xl border border-[#e9dfe8] bg-white px-6 py-14 text-center sm:py-20">

                <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9deed] text-[#79536f]">

                  <SearchX
                    size={30}
                    aria-hidden="true"
                  />

                </div>

                <h3 className="mt-6 text-xl font-semibold text-[#302633]">

                  {bookmarksOnly && bookmarkCount === 0
                    ? "No saved scientific terms yet"
                    : "No matching scientific terms"}

                </h3>


                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#766475]">

                  {bookmarksOnly && bookmarkCount === 0
                    ? "Browse the glossary and select Save Term on any scientific definition card to begin building your personal learning collection."
                    : "Try a different keyword, abbreviation or scientific category. You can also reset your filters to explore the complete glossary."}

                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#59354e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#493348] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
                >

                  <RotateCcw
                    size={16}
                    aria-hidden="true"
                  />

                  Reset All Filters

                </button>

              </div>

            ) : (

              <>

                {/* Result display information */}

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                  <p
                    role="status"
                    className="text-sm text-[#766475]"
                  >
                    Displaying{" "}
                    <span className="font-semibold text-[#59354e]">
                      {visibleTerms.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-[#59354e]">
                      {filteredTerms.length}
                    </span>{" "}
                    matching terms
                  </p>

                  <span className="text-xs text-[#766475]">

                    {searchQuery.trim()
                      ? "Sorted by relevance"
                      : "Sorted alphabetically"}

                  </span>

                </div>



                {/* Interactive scientific definition cards */}

                <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">

                  {visibleTerms.map((term) => (

                    <GlossaryTermCard
                      key={term.id}
                      term={term}
                      onTermSelect={handleRelatedTermSelect}
                      isBookmarked={isBookmarked(term.id)}
                      onBookmarkToggle={toggleBookmark}
                    />

                  ))}

                </div>

                {/* Progressive loading */}

                <div className="mt-10 text-center">

                  {remainingTerms > 0 ? (

                    <>

                      <button
                        type="button"
                        onClick={handleLoadMore}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cdbbce] bg-white px-7 py-3.5 text-sm font-semibold text-[#59354e] transition-colors hover:bg-[#e9deed] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
                      >

                        Load More Terms

                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                        />

                      </button>

                      <p className="mt-3 text-xs text-[#766475]">
                        {remainingTerms} additional matching{" "}
                        {remainingTerms === 1
                          ? "term"
                          : "terms"}{" "}
                        available
                      </p>

                    </>

                  ) : (

                    <p className="text-sm text-[#766475]">
                      You have reached the end of the
                      matching glossary terms.
                    </p>

                  )}

                </div>

              </>

            )}

          </div>

        </div>

      </section>

      {/* Interactive scientific flashcards */}

      <GlossaryFlashcards
        bookmarkedIds={bookmarkedIds}
      />

    </>
  );
}