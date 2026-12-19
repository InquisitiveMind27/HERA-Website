
import { useState, useId } from "react";

import { Link } from "react-router-dom";

import {
  Network,
  BookOpen,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import {
  getGlossaryTermById,
  getGlossaryCategory,
  type GlossaryTerm,
} from "../../data/glossaryData";


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface FAQRelatedTermsProps {

  termIds: string[];

}


// ==================================================
// FAQ RELATED TERMS COMPONENT
// ==================================================

export default function FAQRelatedTerms({

  termIds,

}: FAQRelatedTermsProps) {

  const componentId = useId();

  const [selectedTermId, setSelectedTermId] =
    useState<string | null>(null);


  // ------------------------------------------------
  // RESOLVE VALID GLOSSARY TERMS
  // ------------------------------------------------

  const relatedTerms = [...new Set(termIds)]

    .map((termId) =>
      getGlossaryTermById(termId)
    )

    .filter(

      (term): term is GlossaryTerm =>
        term !== undefined

    );


  const selectedTerm = relatedTerms.find(

    (term) => term.id === selectedTermId

  );


  if (relatedTerms.length === 0) {

    return null;

  }


  // ------------------------------------------------
  // TERM SELECTION
  // ------------------------------------------------

  function handleTermSelect(termId: string) {

    setSelectedTermId((currentId) =>

      currentId === termId
        ? null
        : termId

    );

  }


  return (

    <section

      aria-labelledby={`${componentId}-heading`}

      className="
        border-t
        border-[#e9dfe8]
        pt-6
      "

    >


      {/* Section heading */}

      <div className="flex items-center gap-2">

        <Network

          size={20}

          className="shrink-0 text-[#79536f]"

          aria-hidden="true"

        />


        <h4

          id={`${componentId}-heading`}

          className="
            font-semibold
            text-[#302633]
          "

        >

          Related Scientific Terms

        </h4>

      </div>


      <p

        className="
          mt-2
          text-sm
          leading-relaxed
          text-[#766475]
        "

      >

        Select a related term to explore its
        introductory definition from HERA's
        Scientific Glossary.

      </p>


      {/* Related terminology */}

      <div

        className="
          mt-4
          flex
          flex-wrap
          gap-2
        "

      >

        {relatedTerms.map((term) => {

          const category =
            getGlossaryCategory(term.category);

          const isSelected =
            selectedTermId === term.id;


          return (

            <button

              key={term.id}

              type="button"

              aria-expanded={isSelected}

              aria-controls={`${componentId}-definition`}

              onClick={() =>
                handleTermSelect(term.id)
              }

              style={{

                backgroundColor:

                  isSelected
                    ? category?.color ?? "#59354e"
                    : category?.background ?? "#e9deed",

                color:

                  isSelected
                    ? "#ffffff"
                    : category?.color ?? "#59354e",

              }}

              className="
                inline-flex
                min-h-11
                max-w-full
                items-center
                gap-2
                rounded-xl
                px-3
                py-2
                text-left
                text-xs
                font-semibold
                leading-relaxed
                transition-colors
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#79536f]
              "

            >

              <span className="min-w-0 break-words">

                {term.term}

              </span>


              {isSelected ? (

                <ChevronUp

                  size={14}

                  className="shrink-0"

                  aria-hidden="true"

                />

              ) : (

                <ChevronDown

                  size={14}

                  className="shrink-0"

                  aria-hidden="true"

                />

              )}

            </button>

          );

        })}

      </div>


      {/* Interactive definition preview */}

      <div

        id={`${componentId}-definition`}

        hidden={!selectedTerm}

        aria-live="polite"

      >

        {selectedTerm && (

          <div

            className="
              mt-4
              rounded-xl
              border
              border-[#e9dfe8]
              bg-[#faf8f5]
              p-4
              sm:p-5
            "

          >

            <p

              className="
                text-xs
                font-semibold
                uppercase
                tracking-wider
                text-[#79536f]
              "

            >

              Glossary Definition

            </p>


            <h5

              className="
                mt-2
                font-semibold
                text-[#59354e]
              "

            >

              {selectedTerm.term}

              {selectedTerm.abbreviation && (

                <span>

                  {" "}({selectedTerm.abbreviation})

                </span>

              )}

            </h5>


            <p

              className="
                mt-3
                text-sm
                leading-relaxed
                text-[#4e414d]
              "

            >

              {selectedTerm.beginnerDefinition}

            </p>


            <p

              className="
                mt-3
                text-xs
                leading-relaxed
                text-[#766475]
              "

            >

              Explore the Scientific Glossary
              for the detailed scientific definition
              and additional related concepts.

            </p>

          </div>

        )}

      </div>


      {/* Full glossary navigation */}

      <Link

        to="/glossary"

        className="
          mt-4
          inline-flex
          min-h-11
          flex-wrap
          items-center
          gap-2
          rounded-lg
          text-sm
          font-semibold
          text-[#59354e]
          hover:underline
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#79536f]
        "

      >

        <BookOpen

          size={17}

          aria-hidden="true"

        />

        Explore Scientific Glossary

        <ArrowRight

          size={16}

          aria-hidden="true"

        />

      </Link>

    </section>

  );

}
