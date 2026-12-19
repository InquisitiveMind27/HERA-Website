
import {
  Network,
  ArrowUpRight,
} from "lucide-react";

import {
  getRelatedGlossaryTerms,
  getGlossaryCategory,
} from "../../data/glossaryData";


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface GlossaryRelatedTermsProps {
  termId: string;

  onTermSelect: (termId: string) => void;
}


// ==================================================
// RELATED SCIENTIFIC CONCEPTS
// ==================================================

export default function GlossaryRelatedTerms({
  termId,
  onTermSelect,
}: GlossaryRelatedTermsProps) {

  const relatedTerms =
    getRelatedGlossaryTerms(termId);

  if (relatedTerms.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-[#e9dfe8] bg-[#faf8f5] p-4 sm:p-5">

      {/* Section heading */}

      <div className="flex items-center gap-2">

        <Network
          size={19}
          aria-hidden="true"
          className="shrink-0 text-[#79536f]"
        />

        <h4 className="text-sm font-semibold text-[#59354e]">
          Related scientific concepts
        </h4>

      </div>

      <p className="mt-2 text-xs leading-relaxed text-[#766475]">
        Explore connected terminology to develop
        a deeper understanding of this concept.
      </p>


      {/* Related concept buttons */}

      <div className="mt-4 flex flex-wrap gap-2">

        {relatedTerms.map((relatedTerm) => {

          const category =
            getGlossaryCategory(
              relatedTerm.category
            );

          return (
            <button
              key={relatedTerm.id}
              type="button"
              onClick={() =>
                onTermSelect(relatedTerm.id)
              }
              aria-label={`Explore related term: ${relatedTerm.term}`}
              className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg border border-transparent px-3 py-2 text-left text-xs font-semibold transition-colors hover:border-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f]"
              style={{
                backgroundColor:
                  category?.background ??
                  "#e9deed",

                color:
                  category?.color ??
                  "#59354e",
              }}
            >

              <span className="break-words">

                {relatedTerm.term}

                {relatedTerm.abbreviation && (

                  <span className="ml-1">
                    ({relatedTerm.abbreviation})
                  </span>

                )}

              </span>

              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="shrink-0"
              />

            </button>
          );

        })}

      </div>


      {/* Connection summary */}

      <p className="mt-4 text-xs text-[#766475]">

        {relatedTerms.length} connected{" "}

        {relatedTerms.length === 1
          ? "concept"
          : "concepts"}

      </p>

    </div>
  );
}
