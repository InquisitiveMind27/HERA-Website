
import { useMemo, useState } from "react";

import {
  MessagesSquare,
  SearchX,
  RotateCcw,
  ChevronDown,
  ChevronsDown,
  ChevronsUp,
  ListFilter,
} from "lucide-react";

import {
  searchFAQs,
  faqStatistics,
  getFAQCategory,
  type FAQCategory,
} from "../../data/faqData";

import FAQCategoryExplorer from "./FAQCategoryExplorer";

import FAQFilters from "./FAQFilters";

import FAQCard from "./FAQCard";


// ==================================================
// LIBRARY CONFIGURATION
// ==================================================

const INITIAL_VISIBLE_QUESTIONS = 10;

const QUESTIONS_PER_LOAD = 10;


// ==================================================
// FAQ LIBRARY COMPONENT
// ==================================================

export default function FAQLibrary() {


  // ------------------------------------------------
  // SEARCH AND FILTER STATE
  // ------------------------------------------------

  const [searchQuery, setSearchQuery] =
    useState("");

  const [selectedCategory, setSelectedCategory] =
    useState<FAQCategory | "all">("all");

  const [featuredOnly, setFeaturedOnly] =
    useState(false);


  // ------------------------------------------------
  // PROGRESSIVE LOADING STATE
  // ------------------------------------------------

  const [visibleCount, setVisibleCount] =
    useState(INITIAL_VISIBLE_QUESTIONS);


  // ------------------------------------------------
  // EXPANDED QUESTION STATE
  // ------------------------------------------------

  const [expandedIds, setExpandedIds] =
    useState<string[]>([]);


  // ------------------------------------------------
  // FILTERED QUESTION COLLECTION
  // ------------------------------------------------

  const filteredFAQs = useMemo(

    () =>

      searchFAQs({

        query: searchQuery,

        category: selectedCategory,

        featuredOnly,

      }),

    [
      searchQuery,
      selectedCategory,
      featuredOnly,
    ]

  );


  // ------------------------------------------------
  // VISIBLE QUESTION COLLECTION
  // ------------------------------------------------

  const visibleFAQs = filteredFAQs.slice(
    0,
    visibleCount
  );


  const remainingQuestions = Math.max(

    0,

    filteredFAQs.length - visibleFAQs.length

  );


  const expandedVisibleCount = visibleFAQs.filter(

    (entry) => expandedIds.includes(entry.id)

  ).length;


  const allVisibleExpanded =

    visibleFAQs.length > 0 &&

    expandedVisibleCount === visibleFAQs.length;


  const selectedCategoryInfo =

    selectedCategory === "all"

      ? undefined

      : getFAQCategory(selectedCategory);


  // ------------------------------------------------
  // RESET DISPLAY STATE
  // ------------------------------------------------

  function resetDisplayState() {

    setVisibleCount(INITIAL_VISIBLE_QUESTIONS);

    setExpandedIds([]);

  }


  // ------------------------------------------------
  // SEARCH HANDLER
  // ------------------------------------------------

  function handleSearchChange(query: string) {

    setSearchQuery(query);

    resetDisplayState();

  }


  // ------------------------------------------------
  // CATEGORY FILTER HANDLER
  // ------------------------------------------------

  function handleCategoryChange(
    category: FAQCategory | "all"
  ) {

    setSelectedCategory(category);

    resetDisplayState();

  }


  // ------------------------------------------------
  // CATEGORY EXPLORER HANDLER
  // ------------------------------------------------

  function handleCategorySelect(
    category: FAQCategory | "all"
  ) {

    setSelectedCategory(category);

    setSearchQuery("");

    setFeaturedOnly(false);

    resetDisplayState();

  }


  // ------------------------------------------------
  // FEATURED QUESTION HANDLER
  // ------------------------------------------------

  function handleFeaturedChange(
    featured: boolean
  ) {

    setFeaturedOnly(featured);

    resetDisplayState();

  }


  // ------------------------------------------------
  // RESET ALL FILTERS
  // ------------------------------------------------

  function handleReset() {

    setSearchQuery("");

    setSelectedCategory("all");

    setFeaturedOnly(false);

    resetDisplayState();

  }


  // ------------------------------------------------
  // INDIVIDUAL QUESTION EXPANSION
  // ------------------------------------------------

  function handleToggle(faqId: string) {

    setExpandedIds((currentIds) =>

      currentIds.includes(faqId)

        ? currentIds.filter(
            (id) => id !== faqId
          )

        : [...currentIds, faqId]

    );

  }


  // ------------------------------------------------
  // EXPAND ALL VISIBLE QUESTIONS
  // ------------------------------------------------

  function handleExpandAll() {

    setExpandedIds((currentIds) => [

      ...new Set([

        ...currentIds,

        ...visibleFAQs.map(
          (entry) => entry.id
        ),

      ]),

    ]);

  }


  // ------------------------------------------------
  // COLLAPSE ALL QUESTIONS
  // ------------------------------------------------

  function handleCollapseAll() {

    setExpandedIds([]);

  }


  // ------------------------------------------------
  // LOAD ADDITIONAL QUESTIONS
  // ------------------------------------------------

  function handleLoadMore() {

    setVisibleCount((currentCount) =>

      Math.min(

        currentCount + QUESTIONS_PER_LOAD,

        filteredFAQs.length

      )

    );

  }


  return (

    <>


      {/* ========================================= */}
      {/* INTERACTIVE CATEGORY EXPLORER             */}
      {/* ========================================= */}

      <FAQCategoryExplorer

        selectedCategory={selectedCategory}

        onCategorySelect={handleCategorySelect}

      />


      {/* ========================================= */}
      {/* MAIN SCIENTIFIC FAQ LIBRARY               */}
      {/* ========================================= */}

      <section

        id="faq-library"

        tabIndex={-1}

        aria-labelledby="faq-library-heading"

        className="
          scroll-mt-28
          bg-[#faf8f5]
          py-16
          focus:outline-none
          sm:py-20
        "

      >

        <div className="mx-auto max-w-7xl px-6">


          {/* ===================================== */}
          {/* LIBRARY INTRODUCTION                  */}
          {/* ===================================== */}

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

              Scientific Question Library

            </p>


            <h2

              id="faq-library-heading"

              className="
                mt-4
                text-3xl
                font-semibold
                tracking-tight
                text-[#302633]
                sm:text-4xl
              "

            >

              Explore questions.
              Discover understanding.

            </h2>


            <p

              className="
                mt-5
                leading-relaxed
                text-[#766475]
                sm:text-lg
              "

            >

              Search across {faqStatistics.totalQuestions}
              {" "}scientific questions, explore detailed
              explanations and discover connections to
              related scientific concepts and educational
              resources.

            </p>

          </div>


          {/* ===================================== */}
          {/* SEARCH AND FILTER CONTROLS            */}
          {/* ===================================== */}

          <div className="mt-10">

            <FAQFilters

              searchQuery={searchQuery}

              selectedCategory={selectedCategory}

              featuredOnly={featuredOnly}

              resultCount={filteredFAQs.length}

              onSearchChange={handleSearchChange}

              onCategoryChange={handleCategoryChange}

              onFeaturedChange={handleFeaturedChange}

              onReset={handleReset}

            />

          </div>


          {/* ===================================== */}
          {/* EMPTY SEARCH RESULTS                  */}
          {/* ===================================== */}

          {filteredFAQs.length === 0 ? (

            <div

              className="
                mt-8
                rounded-3xl
                border
                border-[#e9dfe8]
                bg-white
                px-6
                py-14
                text-center
                sm:py-20
              "

            >

              <div

                className="
                  mx-auto
                  flex
                  h-20
                  w-20
                  items-center
                  justify-center
                  rounded-2xl
                  bg-[#e9deed]
                  text-[#79536f]
                "

              >

                <SearchX

                  size={36}

                  aria-hidden="true"

                />

              </div>


              <h3

                className="
                  mt-6
                  text-2xl
                  font-semibold
                  text-[#302633]
                "

              >

                No matching questions found

              </h3>


              <p

                className="
                  mx-auto
                  mt-4
                  max-w-xl
                  break-words
                  leading-relaxed
                  text-[#766475]
                "

              >

                {searchQuery.trim()

                  ? `No questions match "${searchQuery.trim()}" with your current filters.`

                  : "No questions match your current category and featured-question filters."}

              </p>


              <p

                className="
                  mx-auto
                  mt-3
                  max-w-xl
                  text-sm
                  leading-relaxed
                  text-[#766475]
                "

              >

                Try a different scientific keyword,
                select another category or reset
                your filters to explore the complete
                question library.

              </p>


              <button

                type="button"

                onClick={() => {

                  handleReset();

                  document
                    .getElementById("faq-search")
                    ?.focus();

                }}

                className="
                  mt-7
                  inline-flex
                  min-h-12
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[#59354e]
                  px-6
                  py-3
                  font-semibold
                  text-white
                  transition-colors
                  hover:bg-[#493348]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#79536f]
                "

              >

                <RotateCcw

                  size={18}

                  aria-hidden="true"

                />

                Reset Filters

              </button>

            </div>

          ) : (

            <>


              {/* ================================= */}
              {/* RESULTS AND EXPANSION CONTROLS    */}
              {/* ================================= */}

              <div

                className="
                  mt-10
                  flex
                  flex-col
                  gap-5
                  lg:flex-row
                  lg:items-end
                  lg:justify-between
                "

              >

                <div className="min-w-0">

                  <div className="flex items-center gap-2">

                    <MessagesSquare

                      size={23}

                      className="shrink-0 text-[#79536f]"

                      aria-hidden="true"

                    />


                    <h3

                      className="
                        text-xl
                        font-semibold
                        text-[#302633]
                        sm:text-2xl
                      "

                    >

                      {searchQuery.trim()

                        ? "Search Results"

                        : selectedCategoryInfo?.label

                          ?? "All Scientific Questions"}

                    </h3>

                  </div>


                  <p

                    className="
                      mt-3
                      text-sm
                      leading-relaxed
                      text-[#766475]
                    "

                  >

                    Displaying {visibleFAQs.length}
                    {" "}of {filteredFAQs.length}
                    {" "}matching questions

                  </p>


                  <div

                    className="
                      mt-2
                      flex
                      items-center
                      gap-2
                      text-xs
                      text-[#766475]
                    "

                  >

                    <ListFilter

                      size={15}

                      aria-hidden="true"

                    />

                    {searchQuery.trim()

                      ? "Ranked by search relevance"

                      : "Organized in educational order"}

                  </div>

                </div>


                {/* Bulk expansion controls */}

                <div

                  className="
                    flex
                    flex-col
                    gap-3
                    sm:flex-row
                    sm:flex-wrap
                  "

                >

                  <button

                    type="button"

                    disabled={allVisibleExpanded}

                    onClick={handleExpandAll}

                    className="
                      inline-flex
                      min-h-11
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border
                      border-[#e9dfe8]
                      bg-white
                      px-4
                      py-3
                      text-sm
                      font-semibold
                      text-[#59354e]
                      transition-colors
                      hover:bg-[#e9deed]
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#79536f]
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                    "

                  >

                    <ChevronsDown

                      size={18}

                      aria-hidden="true"

                    />

                    Expand All Displayed

                  </button>


                  <button

                    type="button"

                    disabled={expandedIds.length === 0}

                    onClick={handleCollapseAll}

                    className="
                      inline-flex
                      min-h-11
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border
                      border-[#e9dfe8]
                      bg-white
                      px-4
                      py-3
                      text-sm
                      font-semibold
                      text-[#59354e]
                      transition-colors
                      hover:bg-[#e9deed]
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#79536f]
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                    "

                  >

                    <ChevronsUp

                      size={18}

                      aria-hidden="true"

                    />

                    Collapse All

                  </button>

                </div>

              </div>


              {/* Expansion summary */}

              <p

                className="
                  mt-4
                  text-xs
                  text-[#766475]
                "

              >

                {expandedVisibleCount}
                {" "}of {visibleFAQs.length}
                {" "}displayed answers expanded

              </p>


              {/* ================================= */}
              {/* SCIENTIFIC FAQ CARD COLLECTION    */}
              {/* ================================= */}

              <div

                className="
                  mt-6
                  grid
                  grid-cols-1
                  items-start
                  gap-5
                  xl:grid-cols-2
                "

              >

                {visibleFAQs.map((entry) => (

                  <FAQCard

                    key={entry.id}

                    entry={entry}

                    isExpanded={
                      expandedIds.includes(entry.id)
                    }

                    onToggle={handleToggle}

                  />

                ))}

              </div>


              {/* ================================= */}
              {/* PROGRESSIVE LOADING               */}
              {/* ================================= */}

              <div

                className="
                  mt-10
                  rounded-2xl
                  border
                  border-[#e9dfe8]
                  bg-white
                  p-6
                  text-center
                  sm:p-8
                "

              >

                <p

                  className="
                    font-semibold
                    text-[#302633]
                  "

                >

                  {visibleFAQs.length}
                  {" "}of {filteredFAQs.length}
                  {" "}matching questions displayed

                </p>


                {/* Loading progress */}

                <div

                  role="progressbar"

                  aria-label="Matching questions displayed"

                  aria-valuemin={0}

                  aria-valuemax={filteredFAQs.length}

                  aria-valuenow={visibleFAQs.length}

                  className="
                    mx-auto
                    mt-4
                    h-2
                    max-w-md
                    overflow-hidden
                    rounded-full
                    bg-[#e9deed]
                  "

                >

                  <div

                    className="
                      h-full
                      rounded-full
                      bg-[#79536f]
                    "

                    style={{

                      width: `${
                        visibleFAQs.length /
                        filteredFAQs.length *
                        100
                      }%`,

                    }}

                  />

                </div>


                {remainingQuestions > 0 ? (

                  <>


                    <p

                      className="
                        mt-4
                        text-sm
                        text-[#766475]
                      "

                    >

                      {remainingQuestions}
                      {" "}additional matching

                      {remainingQuestions === 1

                        ? " question"

                        : " questions"}

                      {" "}available

                    </p>


                    <button

                      type="button"

                      onClick={handleLoadMore}

                      className="
                        mt-5
                        inline-flex
                        min-h-12
                        items-center
                        justify-center
                        gap-3
                        rounded-xl
                        bg-[#59354e]
                        px-6
                        py-3
                        font-semibold
                        text-white
                        transition-colors
                        hover:bg-[#493348]
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-[#79536f]
                      "

                    >

                      Load {Math.min(

                        QUESTIONS_PER_LOAD,

                        remainingQuestions

                      )} More Questions


                      <ChevronDown

                        size={19}

                        aria-hidden="true"

                      />

                    </button>

                  </>

                ) : (

                  <p

                    className="
                      mt-4
                      text-sm
                      leading-relaxed
                      text-[#766475]
                    "

                  >

                    You have reached the end of
                    the matching question collection.

                  </p>

                )}

              </div>

            </>

          )}

        </div>

      </section>

    </>

  );

}
