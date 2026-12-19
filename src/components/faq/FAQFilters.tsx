
import {
  Search,
  X,
  Filter,
  Star,
  RotateCcw,
  ListFilter,
} from "lucide-react";

import {
  faqCategoryStatistics,
  faqStatistics,
  type FAQCategory,
} from "../../data/faqData";


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface FAQFiltersProps {

  searchQuery: string;

  selectedCategory: FAQCategory | "all";

  featuredOnly: boolean;

  resultCount: number;

  onSearchChange: (query: string) => void;

  onCategoryChange: (
    category: FAQCategory | "all"
  ) => void;

  onFeaturedChange: (featured: boolean) => void;

  onReset: () => void;

}


// ==================================================
// POPULAR SEARCH TOPICS
// ==================================================

const popularSearches = [

  "IVF",

  "PCOS",

  "Blastocyst",

  "Embryo grading",

  "Abstention",

  "Flashcards",

];


// ==================================================
// FAQ FILTERS COMPONENT
// ==================================================

export default function FAQFilters({

  searchQuery,

  selectedCategory,

  featuredOnly,

  resultCount,

  onSearchChange,

  onCategoryChange,

  onFeaturedChange,

  onReset,

}: FAQFiltersProps) {


  // ------------------------------------------------
  // ACTIVE FILTER STATE
  // ------------------------------------------------

  const hasActiveFilters =

    searchQuery.trim().length > 0 ||

    selectedCategory !== "all" ||

    featuredOnly;


  return (

    <section

      aria-labelledby="faq-filters-heading"

      className="
        rounded-3xl
        border
        border-[#e9dfe8]
        bg-white
        p-5
        shadow-sm
        sm:p-7
        lg:p-8
      "

    >


      {/* Filter introduction */}

      <div className="flex items-start gap-4">

        <div

          className="
            flex
            h-12
            w-12
            shrink-0
            items-center
            justify-center
            rounded-xl
            bg-[#e9deed]
            text-[#59354e]
          "

        >

          <Search

            size={24}

            aria-hidden="true"

          />

        </div>


        <div className="min-w-0">

          <h3

            id="faq-filters-heading"

            className="
              text-xl
              font-semibold
              text-[#302633]
              sm:text-2xl
            "

          >

            Find your answers

          </h3>


          <p

            className="
              mt-2
              text-sm
              leading-relaxed
              text-[#766475]
            "

          >

            Search scientific questions, terminology
            and topics across the FAQ Library.

          </p>

        </div>

      </div>


      {/* Search field */}

      <div className="mt-7">

        <label

          htmlFor="faq-search"

          className="
            mb-2
            block
            text-sm
            font-semibold
            text-[#302633]
          "

        >

          Search questions

        </label>


        <div className="relative">

          <Search

            size={20}

            aria-hidden="true"

            className="
              pointer-events-none
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-[#79536f]
            "

          />


          <input

            id="faq-search"

            type="search"

            value={searchQuery}

            onChange={(event) =>
              onSearchChange(event.target.value)
            }

            placeholder="Search IVF, PCOS, embryo grading..."

            autoComplete="off"

            aria-describedby="faq-search-help"

            className="
              min-h-14
              w-full
              rounded-xl
              border
              border-[#d6c5d8]
              bg-[#faf8f5]
              py-3
              pl-12
              pr-12
              text-base
              text-[#302633]
              placeholder:text-[#766475]
              focus:border-[#79536f]
              focus:outline-2
              focus:outline-[#79536f]
              [&::-webkit-search-cancel-button]:hidden
            "

          />


          {searchQuery.length > 0 && (

            <button

              type="button"

              aria-label="Clear FAQ search"

              onClick={() => {

                onSearchChange("");

                document
                  .getElementById("faq-search")
                  ?.focus();

              }}

              className="
                absolute
                right-1
                top-1/2
                flex
                h-11
                w-11
                -translate-y-1/2
                items-center
                justify-center
                rounded-lg
                text-[#79536f]
                transition-colors
                hover:bg-[#e9deed]
                focus-visible:outline-2
                focus-visible:outline-[#79536f]
              "

            >

              <X

                size={19}

                aria-hidden="true"

              />

            </button>

          )}

        </div>


        <p

          id="faq-search-help"

          className="
            mt-2
            text-xs
            leading-relaxed
            text-[#766475]
          "

        >

          Search question titles, scientific keywords,
          answers and related terminology.

        </p>

      </div>


      {/* Popular search shortcuts */}

      <div className="mt-5">

        <p

          className="
            text-xs
            font-semibold
            uppercase
            tracking-wider
            text-[#79536f]
          "

        >

          Popular searches

        </p>


        <div className="mt-3 flex flex-wrap gap-2">

          {popularSearches.map((term) => {

            const isSelected =

              searchQuery.trim().toLowerCase() ===
              term.toLowerCase();


            return (

              <button

                key={term}

                type="button"

                aria-pressed={isSelected}

                onClick={() =>
                  onSearchChange(term)
                }

                className={`
                  min-h-11
                  rounded-full
                  border
                  px-4
                  py-2
                  text-sm
                  font-medium
                  transition-colors
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-[#79536f]

                  ${
                    isSelected

                      ? "border-[#59354e] bg-[#59354e] text-white"

                      : "border-[#e9dfe8] bg-[#f5eff6] text-[#59354e] hover:bg-[#e9deed]"
                  }
                `}

              >

                {term}

              </button>

            );

          })}

        </div>

      </div>


      {/* Category and featured filters */}

      <div

        className="
          mt-7
          grid
          gap-5
          border-t
          border-[#e9dfe8]
          pt-7
          lg:grid-cols-2
          lg:items-end
        "

      >


        {/* Scientific category */}

        <div className="min-w-0">

          <label

            htmlFor="faq-category"

            className="
              mb-2
              flex
              items-center
              gap-2
              text-sm
              font-semibold
              text-[#302633]
            "

          >

            <Filter

              size={16}

              className="text-[#79536f]"

              aria-hidden="true"

            />

            Scientific category

          </label>


          <select

            id="faq-category"

            value={selectedCategory}

            onChange={(event) =>

              onCategoryChange(

                event.target.value as
                  FAQCategory | "all"

              )

            }

            className="
              min-h-14
              w-full
              rounded-xl
              border
              border-[#d6c5d8]
              bg-[#faf8f5]
              px-4
              py-3
              text-base
              text-[#302633]
              focus:border-[#79536f]
              focus:outline-2
              focus:outline-[#79536f]
            "

          >

            <option value="all">

              All categories ({faqStatistics.totalQuestions})

            </option>


            {faqCategoryStatistics.map((category) => (

              <option

                key={category.id}

                value={category.id}

              >

                {category.label}
                {" "}({category.questionCount})

              </option>

            ))}

          </select>

        </div>


        {/* Featured questions */}

        <label

          className={`
            flex
            min-h-14
            cursor-pointer
            items-center
            gap-3
            rounded-xl
            border
            p-4
            transition-colors
            focus-within:outline-2
            focus-within:outline-[#79536f]

            ${
              featuredOnly

                ? "border-[#79536f] bg-[#f5eff6]"

                : "border-[#e9dfe8] bg-[#faf8f5] hover:bg-[#f5eff6]"
            }
          `}

        >

          <input

            type="checkbox"

            checked={featuredOnly}

            onChange={(event) =>

              onFeaturedChange(
                event.target.checked
              )

            }

            className="
              h-5
              w-5
              shrink-0
              cursor-pointer
              accent-[#59354e]
            "

          />


          <Star

            size={20}

            className="shrink-0 text-[#79536f]"

            aria-hidden="true"

          />


          <span className="min-w-0">

            <span

              className="
                block
                text-sm
                font-semibold
                text-[#302633]
              "

            >

              Featured questions only

            </span>


            <span

              className="
                mt-1
                block
                text-xs
                text-[#766475]
              "

            >

              Explore highlighted scientific questions.

            </span>

          </span>

        </label>

      </div>


      {/* Result summary and reset */}

      <div

        className="
          mt-7
          flex
          flex-col
          gap-4
          border-t
          border-[#e9dfe8]
          pt-5
          sm:flex-row
          sm:items-center
          sm:justify-between
        "

      >

        <div

          role="status"

          aria-live="polite"

          aria-atomic="true"

          className="
            flex
            items-center
            gap-3
          "

        >

          <ListFilter

            size={20}

            className="shrink-0 text-[#79536f]"

            aria-hidden="true"

          />


          <p className="text-sm text-[#766475]">

            Showing

            <span className="font-semibold text-[#59354e]">

              {" "}{resultCount}{" "}

            </span>

            of {faqStatistics.totalQuestions} questions

          </p>

        </div>


        {hasActiveFilters && (

          <button

            type="button"

            onClick={onReset}

            className="
              inline-flex
              min-h-11
              items-center
              justify-center
              gap-2
              rounded-lg
              border
              border-[#e9dfe8]
              px-4
              py-2
              text-sm
              font-semibold
              text-[#59354e]
              transition-colors
              hover:bg-[#e9deed]
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#79536f]
            "

          >

            <RotateCcw

              size={16}

              aria-hidden="true"

            />

            Reset Filters

          </button>

        )}

      </div>

    </section>

  );

}
