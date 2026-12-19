
import { useId, useState } from "react";

import { Link } from "react-router-dom";

import {
  BookOpen,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ArrowRight,
  Star,
  Languages,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";

import {
  getGlossaryCategory,
} from "../../data/glossaryData";

import type {
  GlossaryTerm,
} from "../../data/glossaryData";

import GlossaryRelatedTerms from "./GlossaryRelatedTerms";

// ==================================================
// LEARNING PATH LABELS
// ==================================================

const learningPathLabels: Record<string, string> = {
  "/": "HERA Home",
  "/womens-health": "Women's Health",
  "/fertility": "Fertility 101",
  "/embryo-explorer": "3D Embryo Explorer",
  "/ivf": "Understanding IVF",
  "/ivf-costs": "IVF Costs",
  "/research": "Scientific Research",
  "/resources": "Educational Resources",
  "/about": "About HERA",
};


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface GlossaryTermCardProps {
  term: GlossaryTerm;

  onTermSelect: (termId: string) => void;

  isBookmarked: boolean;

  onBookmarkToggle: (termId: string) => void;
}


// ==================================================
// GLOSSARY TERM CARD
// ==================================================

export default function GlossaryTermCard({
  term,
  onTermSelect,
  isBookmarked,
  onBookmarkToggle,
}: GlossaryTermCardProps) {

  const [isExpanded, setIsExpanded] =
    useState(false);

  const detailsId = useId();

  const category = getGlossaryCategory(
    term.category
  );

  const isInternalReference =
    term.reference.url.startsWith("/") &&
    !term.reference.url.startsWith("//");

  const learningPathLabel =
    learningPathLabels[term.learningPath] ??
    "Explore HERA";


  return (
    <article
      id={`glossary-term-${term.id}`}
      tabIndex={-1}
      aria-labelledby={`glossary-title-${term.id}`}
      className="flex h-full min-w-0 scroll-mt-28 flex-col rounded-2xl border border-[#e9dfe8] bg-white p-5 sm:p-6"
    >

      {/* Category and featured indicator */}

      <div className="flex flex-wrap items-center justify-between gap-3">

        <span
          className="inline-flex rounded-full px-3 py-1.5 text-xs font-semibold"
          style={{
            backgroundColor:
              category?.background ?? "#e9deed",

            color:
              category?.color ?? "#59354e",
          }}
        >
          {category?.label ??
            "Scientific terminology"}
        </span>

        {term.featured && (

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#79536f]">

            <Star
              size={14}
              aria-hidden="true"
            />

            Featured

          </span>

        )}

      </div>


      {/* Scientific term */}


<div className="mt-5">

  <div className="mb-3 flex justify-end">

    <button
      type="button"
      aria-pressed={isBookmarked}
      aria-label={`Bookmark ${term.term}`}
      onClick={() =>
        onBookmarkToggle(term.id)
      }
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f] ${
        isBookmarked
          ? "border-[#59354e] bg-[#59354e] text-white"
          : "border-[#ded2df] bg-[#faf8f5] text-[#59354e] hover:bg-[#e9deed]"
      }`}
    >

      {isBookmarked ? (

        <BookmarkCheck
          size={17}
          aria-hidden="true"
        />

      ) : (

        <Bookmark
          size={17}
          aria-hidden="true"
        />

      )}

      {isBookmarked ? "Saved" : "Save Term"}

    </button>

  </div>


        <h3
          id={`glossary-title-${term.id}`}
          className="break-words text-xl font-semibold leading-snug tracking-tight text-[#302633] sm:text-2xl"
        >

          {term.term}

          {term.abbreviation && (

            <span className="ml-2 text-base font-medium text-[#79536f]">
              ({term.abbreviation})
            </span>

          )}

        </h3>

        {term.pronunciation && (

          <div className="mt-3 flex items-start gap-2 text-sm text-[#766475]">

            <Languages
              size={16}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#79536f]"
            />

            <span>
              <span className="sr-only">
                Pronunciation:
              </span>

              {term.pronunciation}
            </span>

          </div>

        )}

      </div>


      {/* Beginner definition */}

      <div className="mt-6 rounded-xl border border-[#eee6ed] bg-[#faf8f5] p-4 sm:p-5">

        <div className="flex items-center gap-2">

          <BookOpen
            size={17}
            aria-hidden="true"
            className="shrink-0 text-[#79536f]"
          />

          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#59354e]">
            Beginner definition
          </h4>

        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#302633]">
          {term.beginnerDefinition}
        </p>

      </div>


      {/* Scientific definition toggle */}

      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={() =>
          setIsExpanded((current) => !current)
        }
        className="mt-4 flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-[#ded2df] bg-white px-4 py-3 text-left text-sm font-semibold text-[#59354e] transition-colors hover:bg-[#f3edf4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f]"
      >

        <span className="flex items-center gap-2">

          <GraduationCap
            size={19}
            aria-hidden="true"
            className="shrink-0"
          />

          {isExpanded
            ? "Hide scientific details"
            : "Explore scientific definition"}

        </span>

        {isExpanded ? (

          <ChevronUp
            size={18}
            aria-hidden="true"
            className="shrink-0"
          />

        ) : (

          <ChevronDown
            size={18}
            aria-hidden="true"
            className="shrink-0"
          />

        )}

      </button>


      {/* Expanded scientific content */}

      <div
        id={detailsId}
        hidden={!isExpanded}
      >

        {isExpanded && (

          <div className="mt-4 space-y-5">

            {/* Scientific definition */}

            <div className="rounded-xl border border-[#ded2df] bg-[#f3edf4] p-4 sm:p-5">

              <div className="flex items-center gap-2">

                <GraduationCap
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-[#79536f]"
                />

                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#59354e]">
                  Scientific definition
                </h4>

              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#302633]">
                {term.scientificDefinition}
              </p>

            </div>


            {/* Alternative terminology */}

            {term.aliases.length > 0 && (

              <div>

                <h4 className="text-sm font-semibold text-[#59354e]">
                  Alternative terminology
                </h4>

                <div className="mt-3 flex flex-wrap gap-2">

                  {term.aliases.map((alias, index) => (

                    <span
                      key={`${alias}-${index}`}
                      className="max-w-full break-words rounded-lg border border-[#e9dfe8] bg-[#faf8f5] px-3 py-1.5 text-xs text-[#59354e]"
                    >
                      {alias}
                    </span>

                  ))}

                </div>

              </div>

            )}
            {/* Related scientific concepts */}

            <GlossaryRelatedTerms
              termId={term.id}
              onTermSelect={onTermSelect}
            />

            {/* Educational reference */}

            <div className="rounded-xl border border-[#e9dfe8] p-4">

              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#79536f]">
                Further reading
              </h4>

              <p className="mt-2 text-xs leading-relaxed text-[#766475]">
                Explore additional scientific and
                educational information.
              </p>

              {isInternalReference ? (

                <Link
                  to={term.reference.url}
                  className="mt-3 inline-flex max-w-full items-start gap-2 text-sm font-semibold text-[#59354e] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f]"
                >

                  <span className="break-words">
                    {term.reference.organization}
                  </span>

                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />

                </Link>

              ) : (

                <a
                  href={term.reference.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex max-w-full items-start gap-2 text-sm font-semibold text-[#59354e] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f]"
                >

                  <span className="break-words">
                    {term.reference.organization}

                    <span className="sr-only">
                      {" "}(opens in a new tab)
                    </span>
                  </span>

                  <ExternalLink
                    size={15}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />

                </a>

              )}

            </div>

          </div>

        )}

      </div>


      {/* Learning pathway */}

      <div className="mt-auto pt-6">

        <div className="border-t border-[#eee6ed] pt-4">

          <p className="text-xs font-medium text-[#766475]">
            Continue learning
          </p>

          <Link
            to={term.learningPath}
            className="mt-2 inline-flex max-w-full items-center gap-2 text-sm font-semibold text-[#59354e] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f]"
          >

            <span>
              {learningPathLabel}
            </span>

            <ArrowRight
              size={16}
              aria-hidden="true"
              className="shrink-0"
            />

          </Link>

        </div>

      </div>

    </article>
  );
}
