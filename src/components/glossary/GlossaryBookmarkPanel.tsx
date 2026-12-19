
import {
  Bookmark,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
} from "lucide-react";


// ==================================================
// COMPONENT PROPERTIES
// ==================================================

interface GlossaryBookmarkPanelProps {

  bookmarkCount: number;

  bookmarksOnly: boolean;

  storageAvailable: boolean;

  onBookmarksChange: (value: boolean) => void;

}


// ==================================================
// PERSONAL LEARNING COLLECTION
// ==================================================

export default function GlossaryBookmarkPanel({
  bookmarkCount,
  bookmarksOnly,
  storageAvailable,
  onBookmarksChange,
}: GlossaryBookmarkPanelProps) {

  return (
    <section
      aria-labelledby="glossary-bookmarks-heading"
      className="rounded-2xl border border-[#ded2df] bg-[#f3edf4] p-5 sm:p-7"
    >

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        {/* Personal learning introduction */}

        <div className="flex items-start gap-4">

          <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#e9deed] text-[#59354e]">

            <Bookmark
              size={25}
              aria-hidden="true"
            />

          </div>

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#79536f]">
              Personal learning collection
            </p>

            <h3
              id="glossary-bookmarks-heading"
              className="mt-2 text-xl font-semibold tracking-tight text-[#302633]"
            >
              Your saved scientific terms
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#766475]">
              Bookmark important terminology and build
              a personalized collection of scientific
              concepts to revisit as you learn.
            </p>

          </div>

        </div>


        {/* Bookmark counter */}

        <div className="min-w-32 rounded-xl border border-[#ded2df] bg-white px-6 py-4 text-center">

          <p
            aria-live="polite"
            aria-atomic="true"
            className="text-3xl font-semibold text-[#59354e]"
          >
            {bookmarkCount}
          </p>

          <p className="mt-1 text-xs font-medium text-[#766475]">

            Saved {bookmarkCount === 1
              ? "term"
              : "terms"}

          </p>

        </div>

      </div>


      {/* Collection controls */}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">

        <button
          type="button"
          aria-pressed={bookmarksOnly}
          onClick={() => onBookmarksChange(true)}
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f] ${
            bookmarksOnly
              ? "border-[#59354e] bg-[#59354e] text-white"
              : "border-[#cdbbce] bg-white text-[#59354e] hover:bg-[#e9deed]"
          }`}
        >

          <Bookmark
            size={17}
            aria-hidden="true"
          />

          View Saved Terms

          <ArrowRight
            size={16}
            aria-hidden="true"
          />

        </button>

        <button
          type="button"
          aria-pressed={!bookmarksOnly}
          onClick={() => onBookmarksChange(false)}
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f] ${
            !bookmarksOnly
              ? "border-[#59354e] bg-[#59354e] text-white"
              : "border-[#cdbbce] bg-white text-[#59354e] hover:bg-[#e9deed]"
          }`}
        >

          <BookOpen
            size={17}
            aria-hidden="true"
          />

          Browse Glossary

        </button>

      </div>


      {/* Privacy information */}

      <div className="mt-6 flex items-start gap-2 border-t border-[#ded2df] pt-4">

        <ShieldCheck
          size={17}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-[#79536f]"
        />

        <p className="text-xs leading-relaxed text-[#766475]">
          Your bookmarks are stored locally in this
          browser. No account is required, and your
          saved collection is not transmitted to
          HERA's servers. Clearing browser storage
          may remove your saved terms.
        </p>

      </div>


      {/* Storage availability warning */}

      {!storageAvailable && (

        <div
          role="status"
          className="mt-4 flex items-start gap-2 rounded-lg border border-[#d8c4a9] bg-[#faf3e7] p-3 text-xs leading-relaxed text-[#756044]"
        >

          <AlertCircle
            size={17}
            aria-hidden="true"
            className="shrink-0"
          />

          Browser storage is unavailable. Bookmarks
          will work during this session but may not
          be preserved after refreshing the page.

        </div>

      )}

    </section>
  );
}
