
import { useId } from "react";

import { Link } from "react-router-dom";

import {
  BookOpen,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Star,
  Library,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

import {
  getFAQCategory,
  type FAQEntry,
} from "../../data/faqData";

import FAQRelatedTerms from "./FAQRelatedTerms";

import FAQLearningPaths from "./FAQLearningPaths";


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface FAQCardProps {

  entry: FAQEntry;

  isExpanded: boolean;

  onToggle: (faqId: string) => void;

}


// ==================================================
// INTERNAL LINK DETECTION
// ==================================================

function isInternalLink(url: string): boolean {

  return (

    url.startsWith("/") &&

    !url.startsWith("//")

  );

}


// ==================================================
// FAQ CARD COMPONENT
// ==================================================

export default function FAQCard({

  entry,

  isExpanded,

  onToggle,

}: FAQCardProps) {


  const componentId = useId();

  const headingId =
    `${componentId}-heading`;

  const detailsId =
    `${componentId}-details`;


  const category =
    getFAQCategory(entry.category);


  return (

    <article

      id={`faq-entry-${entry.id}`}

      aria-labelledby={headingId}

      tabIndex={-1}

      className="
        flex
        h-full
        min-w-0
        scroll-mt-28
        flex-col
        rounded-2xl
        border
        border-[#e9dfe8]
        bg-white
        p-5
        shadow-sm
        sm:p-6
        lg:p-7
      "

    >


      {/* ========================================= */}
      {/* CATEGORY AND FEATURED INDICATOR           */}
      {/* ========================================= */}

      <div

        className="
          flex
          flex-wrap
          items-center
          justify-between
          gap-3
        "

      >

        <span

          className="
            inline-flex
            max-w-full
            items-center
            rounded-full
            px-3
            py-1.5
            text-xs
            font-semibold
            leading-relaxed
          "

          style={{

            backgroundColor:
              category?.background ?? "#e9deed",

            color:
              category?.color ?? "#59354e",

          }}

        >

          {category?.label ?? entry.category}

        </span>


        {entry.featured && (

          <span

            className="
              inline-flex
              items-center
              gap-1.5
              text-xs
              font-medium
              text-[#79536f]
            "

          >

            <Star

              size={15}

              aria-hidden="true"

            />

            Featured

          </span>

        )}

      </div>


      {/* ========================================= */}
      {/* QUESTION TITLE                            */}
      {/* ========================================= */}

      <h3

        id={headingId}

        className="
          mt-5
          text-xl
          font-semibold
          leading-snug
          tracking-tight
          text-[#302633]
          sm:text-2xl
        "

      >

        {entry.question}

      </h3>


      {/* ========================================= */}
      {/* QUICK ANSWER                              */}
      {/* ========================================= */}

      <div className="mt-5">

        <div

          className="
            flex
            items-center
            gap-2
          "

        >

          <BookOpen

            size={17}

            className="text-[#79536f]"

            aria-hidden="true"

          />


          <h4

            className="
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-[#79536f]
            "

          >

            Quick Answer

          </h4>

        </div>


        <p

          className="
            mt-3
            leading-relaxed
            text-[#4e414d]
          "

        >

          {entry.shortAnswer}

        </p>

      </div>


      {/* ========================================= */}
      {/* EXPANSION CONTROL                         */}
      {/* ========================================= */}

      <div

        className="
          mt-6
          border-t
          border-[#e9dfe8]
          pt-4
        "

      >

        <button

          type="button"

          aria-expanded={isExpanded}

          aria-controls={detailsId}

          aria-label={

            `${isExpanded ? "Collapse" : "Explore"} ` +

            `detailed answer: ${entry.question}`

          }

          onClick={() => onToggle(entry.id)}

          className="
            flex
            min-h-12
            w-full
            items-center
            justify-between
            gap-3
            rounded-xl
            bg-[#f5eff6]
            px-4
            py-3
            text-left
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

          <span className="flex items-center gap-3">

            <GraduationCap

              size={20}

              className="shrink-0"

              aria-hidden="true"

            />


            <span>

              {isExpanded

                ? "Collapse Detailed Answer"

                : "Explore Detailed Answer"}

            </span>

          </span>


          {isExpanded ? (

            <ChevronUp

              size={20}

              className="shrink-0"

              aria-hidden="true"

            />

          ) : (

            <ChevronDown

              size={20}

              className="shrink-0"

              aria-hidden="true"

            />

          )}

        </button>

      </div>


      {/* ========================================= */}
      {/* EXPANDABLE CONTENT                        */}
      {/* ========================================= */}

      <div

        id={detailsId}

        hidden={!isExpanded}

      >

        {isExpanded && (

          <div className="mt-6 space-y-6">


            {/* ================================= */}
            {/* DETAILED SCIENTIFIC ANSWER        */}
            {/* ================================= */}

            <div

              className="
                rounded-2xl
                border
                border-[#e9dfe8]
                bg-[#faf8f5]
                p-5
                sm:p-6
              "

            >

              <div

                className="
                  flex
                  items-center
                  gap-3
                "

              >

                <div

                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-[#e9deed]
                    text-[#59354e]
                  "

                >

                  <GraduationCap

                    size={21}

                    aria-hidden="true"

                  />

                </div>


                <h4

                  className="
                    font-semibold
                    text-[#59354e]
                  "

                >

                  Scientific Explanation

                </h4>

              </div>


              <div className="mt-5 space-y-4">

                {entry.detailedAnswer.map(

                  (paragraph, index) => (

                    <p

                      key={index}

                      className="
                        text-sm
                        leading-relaxed
                        text-[#4e414d]
                        sm:text-base
                      "

                    >

                      {paragraph}

                    </p>

                  )

                )}

              </div>

            </div>

            {/* ================================= */}
            {/* RELATED SCIENTIFIC TERMINOLOGY    */}
            {/* ================================= */}

            <FAQRelatedTerms
              termIds={entry.relatedGlossaryTerms}
            />


            {/* ================================= */}
            {/* CONNECTED LEARNING PATHWAYS       */}
            {/* ================================= */}

            <FAQLearningPaths
              learningPaths={entry.learningPaths}
            />
            {/* ================================= */}
            {/* SUPPORTING REFERENCES             */}
            {/* ================================= */}

            {entry.references.length > 0 && (

              <div>

                <div className="flex items-center gap-2">

                  <Library

                    size={19}

                    className="text-[#79536f]"

                    aria-hidden="true"

                  />


                  <h4

                    className="
                      font-semibold
                      text-[#302633]
                    "

                  >

                    Supporting References

                  </h4>

                </div>


                <p

                  className="
                    mt-2
                    text-xs
                    leading-relaxed
                    text-[#766475]
                  "

                >

                  Explore supporting information
                  and further reading. Some sources
                  provide broader scientific context.

                </p>


                <ul className="mt-4 space-y-2">

                  {entry.references.map(

                    (reference, index) => (

                      <li

                        key={
                          `${reference.url}-${index}`
                        }

                      >

                        {isInternalLink(reference.url) ? (

                          <Link

                            to={reference.url}

                            className="
                              flex
                              min-h-12
                              items-center
                              justify-between
                              gap-3
                              rounded-xl
                              border
                              border-[#e9dfe8]
                              px-4
                              py-3
                              text-sm
                              font-medium
                              text-[#59354e]
                              transition-colors
                              hover:bg-[#faf8f5]
                              focus-visible:outline-2
                              focus-visible:outline-offset-2
                              focus-visible:outline-[#79536f]
                            "

                          >

                            <span className="min-w-0 break-words">

                              {reference.organization}

                            </span>


                            <ArrowRight

                              size={17}

                              className="shrink-0"

                              aria-hidden="true"

                            />

                          </Link>

                        ) : (

                          <a

                            href={reference.url}

                            target="_blank"

                            rel="noopener noreferrer"

                            aria-label={

                              `${reference.organization} ` +

                              "(opens in a new tab)"

                            }

                            className="
                              flex
                              min-h-12
                              items-center
                              justify-between
                              gap-3
                              rounded-xl
                              border
                              border-[#e9dfe8]
                              px-4
                              py-3
                              text-sm
                              font-medium
                              text-[#59354e]
                              transition-colors
                              hover:bg-[#faf8f5]
                              focus-visible:outline-2
                              focus-visible:outline-offset-2
                              focus-visible:outline-[#79536f]
                            "

                          >

                            <span className="min-w-0 break-words">

                              {reference.organization}

                            </span>


                            <ExternalLink

                              size={17}

                              className="shrink-0"

                              aria-hidden="true"

                            />

                          </a>

                        )}

                      </li>

                    )

                  )}

                </ul>

              </div>

            )}

          </div>

        )}

      </div>


      {/* ========================================= */}
      {/* AVAILABLE LEARNING CONTENT                */}
      {/* ========================================= */}

      <div

        className="
          mt-auto
          pt-5
        "

      >

        <div

          className="
            flex
            flex-wrap
            items-center
            gap-x-3
            gap-y-2
            text-xs
            text-[#766475]
          "

        >

          <span>

            {entry.references.length}

            {" "}

            {entry.references.length === 1

              ? "reference"

              : "references"}

          </span>


          <span aria-hidden="true">·</span>


          <span>

            {entry.relatedGlossaryTerms.length}

            {" "}

            {entry.relatedGlossaryTerms.length === 1

              ? "related term"

              : "related terms"}

          </span>


          <span aria-hidden="true">·</span>


          <span>

            {entry.learningPaths.length}

            {" "}

            {entry.learningPaths.length === 1

              ? "learning pathway"

              : "learning pathways"}

          </span>

        </div>

      </div>

    </article>

  );

}
