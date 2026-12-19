
import {
  useId,
  useMemo,
  useState,
} from "react";

import {
  GraduationCap,
  Layers,
  Shuffle,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  CheckCircle,
  RotateCcw,
  Bookmark,
  BookOpen,
  Trophy,
} from "lucide-react";

import {
  glossaryTerms,
  glossaryCategoryStatistics,
  getGlossaryCategory,
} from "../../data/glossaryData";

import type {
  GlossaryTerm,
  GlossaryCategory,
} from "../../data/glossaryData";


// ==================================================
// TYPES
// ==================================================

type StudyMode =
  | "all"
  | "featured"
  | "bookmarks"
  | GlossaryCategory;

type DefinitionLevel =
  | "beginner"
  | "scientific";

interface GlossaryFlashcardsProps {
  bookmarkedIds: string[];
}


// ==================================================
// RANDOMIZE FLASHCARD ORDER
// ==================================================

function shuffleTerms(
  terms: GlossaryTerm[]
): GlossaryTerm[] {

  const shuffled = [...terms];

  for (
    let index = shuffled.length - 1;
    index > 0;
    index--
  ) {

    const randomIndex = Math.floor(
      Math.random() * (index + 1)
    );

    [
      shuffled[index],
      shuffled[randomIndex],
    ] = [
      shuffled[randomIndex],
      shuffled[index],
    ];

  }

  return shuffled;

}


// ==================================================
// FLASHCARD COMPONENT
// ==================================================

export default function GlossaryFlashcards({
  bookmarkedIds,
}: GlossaryFlashcardsProps) {

  const answerId = useId();

  const [studyMode, setStudyMode] =
    useState<StudyMode>("all");

  const [definitionLevel, setDefinitionLevel] =
    useState<DefinitionLevel>("beginner");

  const [sessionTerms, setSessionTerms] =
    useState<GlossaryTerm[]>([]);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [isRevealed, setIsRevealed] =
    useState(false);

  const [reviewedIds, setReviewedIds] =
    useState<string[]>([]);

  const [learnedIds, setLearnedIds] =
    useState<string[]>([]);

  const [sessionStarted, setSessionStarted] =
    useState(false);

  const [sessionComplete, setSessionComplete] =
    useState(false);


  // ==================================================
  // AVAILABLE STUDY TERMS
  // ==================================================

  const availableTerms = useMemo(() => {

    if (studyMode === "all") {
      return glossaryTerms;
    }

    if (studyMode === "featured") {

      return glossaryTerms.filter(
        (term) => term.featured
      );

    }

    if (studyMode === "bookmarks") {

      return glossaryTerms.filter(
        (term) => bookmarkedIds.includes(term.id)
      );

    }

    return glossaryTerms.filter(
      (term) => term.category === studyMode
    );

  }, [studyMode, bookmarkedIds]);


  // ==================================================
  // SESSION STATISTICS
  // ==================================================

  const currentTerm =
    sessionTerms[currentIndex];

  const totalCards =
    sessionTerms.length;

  const reviewedCount =
    reviewedIds.length;

  const learnedCount =
    learnedIds.length;

  const reviewAgainCount =
    reviewedCount - learnedCount;

  const progress =
    totalCards > 0
      ? (reviewedCount / totalCards) * 100
      : 0;

  const currentCategory =
    currentTerm
      ? getGlossaryCategory(currentTerm.category)
      : undefined;


  // ==================================================
  // START STUDY SESSION
  // ==================================================

  function startSession() {

    if (availableTerms.length === 0) {
      return;
    }

    setSessionTerms(
      shuffleTerms(availableTerms)
    );

    setCurrentIndex(0);
    setIsRevealed(false);
    setReviewedIds([]);
    setLearnedIds([]);
    setSessionComplete(false);
    setSessionStarted(true);

  }


  // ==================================================
  // RESET STUDY SESSION
  // ==================================================

  function resetSession() {

    setSessionTerms([]);
    setCurrentIndex(0);
    setIsRevealed(false);
    setReviewedIds([]);
    setLearnedIds([]);
    setSessionStarted(false);
    setSessionComplete(false);

  }


  // ==================================================
  // NAVIGATE FLASHCARDS
  // ==================================================

  function goToPrevious() {

    setCurrentIndex((index) =>
      Math.max(0, index - 1)
    );

    setIsRevealed(false);

  }

  function goToNext() {

    setCurrentIndex((index) =>
      Math.min(
        totalCards - 1,
        index + 1
      )
    );

    setIsRevealed(false);

  }


  // ==================================================
  // RECORD LEARNING RESPONSE
  // ==================================================

  function recordResponse(learned: boolean) {

    if (!currentTerm || !isRevealed) {
      return;
    }

    const termId = currentTerm.id;

    const updatedReviewedIds = [
      ...new Set([
        ...reviewedIds,
        termId,
      ]),
    ];

    const updatedLearnedIds = learned
      ? [
          ...new Set([
            ...learnedIds,
            termId,
          ]),
        ]
      : learnedIds.filter(
          (id) => id !== termId
        );

    setReviewedIds(updatedReviewedIds);
    setLearnedIds(updatedLearnedIds);

    setIsRevealed(false);

    if (
      updatedReviewedIds.length === totalCards
    ) {

      setSessionComplete(true);
      return;

    }

    // Move to the next unreviewed flashcard.

    for (
      let offset = 1;
      offset <= totalCards;
      offset++
    ) {

      const nextIndex =
        (currentIndex + offset) % totalCards;

      if (
        !updatedReviewedIds.includes(
          sessionTerms[nextIndex].id
        )
      ) {

        setCurrentIndex(nextIndex);
        break;

      }

    }

  }


  // ==================================================
  // REVIEW DIFFICULT TERMS AGAIN
  // ==================================================

  function reviewDifficultTerms() {

    const difficultTerms =
      sessionTerms.filter(
        (term) => !learnedIds.includes(term.id)
      );

    if (difficultTerms.length === 0) {
      return;
    }

    setSessionTerms(
      shuffleTerms(difficultTerms)
    );

    setCurrentIndex(0);
    setReviewedIds([]);
    setLearnedIds([]);
    setIsRevealed(false);
    setSessionComplete(false);

  }


  // ==================================================
  // COMPONENT RENDER
  // ==================================================

  return (
    <section
      id="glossary-flashcards"
      aria-labelledby="glossary-flashcards-heading"
      className="scroll-mt-28 border-t border-[#e9dfe8] bg-[#f3edf4] py-16 sm:py-20"
    >

      <div className="mx-auto max-w-5xl px-6">

        {/* Section introduction */}

        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-[#e9deed] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#59354e]">

            <GraduationCap
              size={17}
              aria-hidden="true"
            />

            Interactive scientific learning

          </div>

          <h2
            id="glossary-flashcards-heading"
            className="mt-5 text-3xl font-semibold tracking-tight text-[#302633] sm:text-4xl"
          >
            Learn through scientific flashcards
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#766475]">
            Strengthen your understanding of reproductive
            science and computational research through
            personalized, self-paced study sessions.
          </p>

        </div>


        {/* Main study panel */}

        <div className="mt-10 rounded-3xl border border-[#ded2df] bg-white p-5 sm:p-8">


          {/* Study configuration */}

          {!sessionStarted && (

            <>

              <div className="flex items-center gap-3">

                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#e9deed] text-[#59354e]">

                  <Layers
                    size={23}
                    aria-hidden="true"
                  />

                </div>

                <div>

                  <h3 className="text-lg font-semibold text-[#302633]">
                    Customize your study session
                  </h3>

                  <p className="mt-1 text-sm text-[#766475]">
                    Choose what you would like to learn.
                  </p>

                </div>

              </div>


              {/* Study mode selection */}

              <div className="mt-7">

                <label
                  htmlFor="flashcard-study-mode"
                  className="mb-2 block text-sm font-semibold text-[#59354e]"
                >
                  Study collection
                </label>

                <select
                  id="flashcard-study-mode"
                  value={studyMode}
                  onChange={(event) =>
                    setStudyMode(
                      event.target.value as StudyMode
                    )
                  }
                  className="w-full rounded-xl border border-[#ded2df] bg-[#faf8f5] px-4 py-3.5 text-sm text-[#302633] outline-none focus:border-[#79536f] focus:ring-2 focus:ring-[#e8dced]"
                >

                  <option value="all">
                    All scientific terms ({glossaryTerms.length})
                  </option>

                  <option value="featured">
                    Featured scientific terms (
                    {glossaryTerms.filter(
                      (term) => term.featured
                    ).length}
                    )
                  </option>

                  <option value="bookmarks">
                    My saved terms ({bookmarkedIds.length})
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


              {/* Definition level selection */}

              <fieldset className="mt-6">

                <legend className="text-sm font-semibold text-[#59354e]">
                  Definition level
                </legend>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">

                  <label
                    className={`cursor-pointer rounded-xl border p-4 ${
                      definitionLevel === "beginner"
                        ? "border-[#79536f] bg-[#f3edf4]"
                        : "border-[#ded2df] bg-white"
                    }`}
                  >

                    <span className="flex items-center gap-2">

                      <input
                        type="radio"
                        name="flashcard-definition-level"
                        checked={
                          definitionLevel === "beginner"
                        }
                        onChange={() =>
                          setDefinitionLevel("beginner")
                        }
                        className="accent-[#59354e]"
                      />

                      <BookOpen
                        size={18}
                        aria-hidden="true"
                        className="text-[#79536f]"
                      />

                      <span className="text-sm font-semibold text-[#59354e]">
                        Beginner
                      </span>

                    </span>

                    <span className="mt-2 block text-xs leading-relaxed text-[#766475]">
                      Accessible explanations for building
                      foundational knowledge.
                    </span>

                  </label>

                  <label
                    className={`cursor-pointer rounded-xl border p-4 ${
                      definitionLevel === "scientific"
                        ? "border-[#79536f] bg-[#f3edf4]"
                        : "border-[#ded2df] bg-white"
                    }`}
                  >

                    <span className="flex items-center gap-2">

                      <input
                        type="radio"
                        name="flashcard-definition-level"
                        checked={
                          definitionLevel === "scientific"
                        }
                        onChange={() =>
                          setDefinitionLevel("scientific")
                        }
                        className="accent-[#59354e]"
                      />

                      <GraduationCap
                        size={18}
                        aria-hidden="true"
                        className="text-[#79536f]"
                      />

                      <span className="text-sm font-semibold text-[#59354e]">
                        Scientific
                      </span>

                    </span>

                    <span className="mt-2 block text-xs leading-relaxed text-[#766475]">
                      Detailed terminology and advanced
                      scientific explanations.
                    </span>

                  </label>

                </div>

              </fieldset>


              {/* Study session summary */}

              <div className="mt-6 rounded-xl border border-[#e9dfe8] bg-[#faf8f5] p-5">

                <div className="flex items-center justify-between gap-4">

                  <div>

                    <p className="text-sm font-semibold text-[#59354e]">
                      Available flashcards
                    </p>

                    <p className="mt-1 text-xs text-[#766475]">
                      Randomized study order
                    </p>

                  </div>

                  <span className="text-3xl font-semibold text-[#59354e]">
                    {availableTerms.length}
                  </span>

                </div>

              </div>


              {/* Empty saved collection */}

              {availableTerms.length === 0 && (

                <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#ded2df] bg-[#f3edf4] p-4">

                  <Bookmark
                    size={19}
                    aria-hidden="true"
                    className="shrink-0 text-[#79536f]"
                  />

                  <p className="text-sm leading-relaxed text-[#766475]">
                    Save scientific terms from the glossary
                    before starting a personalized study
                    session.
                  </p>

                </div>

              )}


              {/* Start session */}

              <button
                type="button"
                disabled={availableTerms.length === 0}
                onClick={startSession}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#59354e] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#493348] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f] disabled:cursor-not-allowed disabled:opacity-50"
              >

                <Shuffle
                  size={18}
                  aria-hidden="true"
                />

                Start Study Session

              </button>

            </>

          )}


          {/* Active study session */}

          {sessionStarted &&
            !sessionComplete &&
            currentTerm && (

            <>

              {/* Progress summary */}

              <div className="flex flex-wrap items-center justify-between gap-3">

                <p
                  role="status"
                  className="text-sm font-semibold text-[#59354e]"
                >
                  Card {currentIndex + 1} of {totalCards}
                </p>

                <button
                  type="button"
                  onClick={resetSession}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#79536f] hover:bg-[#f3edf4] focus-visible:outline-2 focus-visible:outline-[#79536f]"
                >

                  <RotateCcw
                    size={16}
                    aria-hidden="true"
                  />

                  End Session

                </button>

              </div>


              {/* Progress bar */}

              <div className="mt-4">

                <div className="mb-2 flex justify-between gap-3 text-xs text-[#766475]">

                  <span>
                    {reviewedCount} of {totalCards} reviewed
                  </span>

                  <span>
                    {Math.round(progress)}%
                  </span>

                </div>

                <div
                  role="progressbar"
                  aria-label="Flashcard review progress"
                  aria-valuemin={0}
                  aria-valuemax={totalCards}
                  aria-valuenow={reviewedCount}
                  className="h-2.5 overflow-hidden rounded-full bg-[#e9deed]"
                >

                  <div
                    className="h-full rounded-full bg-[#79536f] transition-[width]"
                    style={{
                      width: `${progress}%`,
                    }}
                  />

                </div>

              </div>


              {/* Flashcard */}

              <div className="mt-7 rounded-2xl border border-[#ded2df] bg-[#faf8f5] p-6 text-center sm:p-10">

                <span
                  className="inline-flex rounded-full px-3 py-1.5 text-xs font-semibold"
                  style={{
                    backgroundColor:
                      currentCategory?.background ??
                      "#e9deed",

                    color:
                      currentCategory?.color ??
                      "#59354e",
                  }}
                >
                  {currentCategory?.label ??
                    "Scientific terminology"}
                </span>

                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#79536f]">
                  Scientific term
                </p>

                <h3 className="mt-3 break-words text-2xl font-semibold tracking-tight text-[#302633] sm:text-4xl">
                  {currentTerm.term}
                </h3>

                {currentTerm.abbreviation && (

                  <p className="mt-3 text-lg font-medium text-[#79536f]">
                    {currentTerm.abbreviation}
                  </p>

                )}

                <p className="mt-5 text-sm text-[#766475]">
                  Can you explain this scientific concept?
                </p>


                {/* Reveal definition */}

                <button
                  type="button"
                  aria-expanded={isRevealed}
                  aria-controls={answerId}
                  onClick={() =>
                    setIsRevealed(
                      (current) => !current
                    )
                  }
                  className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#59354e] px-6 py-3 text-sm font-semibold text-white hover:bg-[#493348] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
                >

                  {isRevealed ? (

                    <EyeOff
                      size={18}
                      aria-hidden="true"
                    />

                  ) : (

                    <Eye
                      size={18}
                      aria-hidden="true"
                    />

                  )}

                  {isRevealed
                    ? "Hide Definition"
                    : "Reveal Definition"}

                </button>


                {/* Revealed answer */}

                <div
                  id={answerId}
                  hidden={!isRevealed}
                >

                  {isRevealed && (

                    <div className="mt-7 rounded-xl border border-[#ded2df] bg-white p-5 text-left sm:p-6">

                      <p className="text-xs font-semibold uppercase tracking-wider text-[#79536f]">

                        {definitionLevel === "beginner"
                          ? "Beginner definition"
                          : "Scientific definition"}

                      </p>

                      <p className="mt-3 text-base leading-relaxed text-[#302633]">

                        {definitionLevel === "beginner"
                          ? currentTerm.beginnerDefinition
                          : currentTerm.scientificDefinition}

                      </p>

                    </div>

                  )}

                </div>

              </div>


              {/* Self-assessment controls */}

              {isRevealed && (

                <div className="mt-6">

                  <p className="text-center text-sm font-semibold text-[#59354e]">
                    How well did you know this concept?
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">

                    <button
                      type="button"
                      onClick={() =>
                        recordResponse(false)
                      }
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#cdbbce] bg-[#faf8f5] px-5 py-3 text-sm font-semibold text-[#59354e] hover:bg-[#e9deed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#79536f]"
                    >

                      <RotateCcw
                        size={17}
                        aria-hidden="true"
                      />

                      Need More Practice

                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        recordResponse(true)
                      }
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#49624f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#3d5142] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#49624f]"
                    >

                      <CheckCircle
                        size={17}
                        aria-hidden="true"
                      />

                      I Know This Term

                    </button>

                  </div>

                </div>

              )}


              {/* Previous and next navigation */}

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#e9dfe8] pt-5">

                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={goToPrevious}
                  className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-semibold text-[#59354e] hover:bg-[#f3edf4] focus-visible:outline-2 focus-visible:outline-[#79536f] disabled:cursor-not-allowed disabled:opacity-40"
                >

                  <ChevronLeft
                    size={19}
                    aria-hidden="true"
                  />

                  Previous

                </button>

                <span className="text-xs text-[#766475]">

                  {reviewedIds.includes(currentTerm.id)
                    ? "Reviewed"
                    : "Not yet reviewed"}

                </span>

                <button
                  type="button"
                  disabled={
                    currentIndex === totalCards - 1
                  }
                  onClick={goToNext}
                  className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-semibold text-[#59354e] hover:bg-[#f3edf4] focus-visible:outline-2 focus-visible:outline-[#79536f] disabled:cursor-not-allowed disabled:opacity-40"
                >

                  Next

                  <ChevronRight
                    size={19}
                    aria-hidden="true"
                  />

                </button>

              </div>


              {/* Live learning statistics */}

              <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">

                <div className="rounded-xl bg-[#f3edf4] p-3 text-center">

                  <p className="text-2xl font-semibold text-[#59354e]">
                    {reviewedCount}
                  </p>

                  <p className="mt-1 text-xs text-[#766475]">
                    Reviewed
                  </p>

                </div>

                <div className="rounded-xl bg-[#e4ece3] p-3 text-center">

                  <p className="text-2xl font-semibold text-[#49624f]">
                    {learnedCount}
                  </p>

                  <p className="mt-1 text-xs text-[#49624f]">
                    Known
                  </p>

                </div>

                <div className="rounded-xl bg-[#eee7dc] p-3 text-center">

                  <p className="text-2xl font-semibold text-[#756044]">
                    {reviewAgainCount}
                  </p>

                  <p className="mt-1 text-xs text-[#756044]">
                    Practice
                  </p>

                </div>

              </div>

            </>

          )}


          {/* Completed study session */}

          {sessionStarted &&
            sessionComplete && (

            <div className="py-5 text-center">

              <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-[#e4ece3] text-[#49624f]">

                <Trophy
                  size={38}
                  aria-hidden="true"
                />

              </div>

              <h3 className="mt-6 text-2xl font-semibold text-[#302633]">
                Study session complete
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#766475]">
                You have reviewed every flashcard in
                this study session. Continue practicing
                difficult concepts to strengthen your
                scientific understanding.
              </p>


              {/* Completion statistics */}

              <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-4">

                <div className="rounded-xl bg-[#f3edf4] p-4">

                  <p className="text-2xl font-semibold text-[#59354e]">
                    {totalCards}
                  </p>

                  <p className="mt-2 text-xs text-[#766475]">
                    Reviewed
                  </p>

                </div>

                <div className="rounded-xl bg-[#e4ece3] p-4">

                  <p className="text-2xl font-semibold text-[#49624f]">
                    {learnedCount}
                  </p>

                  <p className="mt-2 text-xs text-[#49624f]">
                    Known
                  </p>

                </div>

                <div className="rounded-xl bg-[#eee7dc] p-4">

                  <p className="text-2xl font-semibold text-[#756044]">
                    {reviewAgainCount}
                  </p>

                  <p className="mt-2 text-xs text-[#756044]">
                    Practice
                  </p>

                </div>

              </div>


              {/* Review difficult terms */}

              {reviewAgainCount > 0 && (

                <button
                  type="button"
                  onClick={reviewDifficultTerms}
                  className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#59354e] px-5 py-3 text-sm font-semibold text-white hover:bg-[#493348] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
                >

                  <RotateCcw
                    size={17}
                    aria-hidden="true"
                  />

                  Practice Difficult Terms (
                  {reviewAgainCount})

                </button>

              )}


              {/* New study session */}

              <button
                type="button"
                onClick={resetSession}
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#cdbbce] bg-white px-5 py-3 text-sm font-semibold text-[#59354e] hover:bg-[#f3edf4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79536f]"
              >

                <Layers
                  size={17}
                  aria-hidden="true"
                />

                Start a New Study Session

              </button>

            </div>

          )}

        </div>


        {/* Educational information */}

        <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-[#766475]">
          Flashcards support educational exploration and
          self-assessed learning. Session results are not
          formal assessments of scientific proficiency.
          Study progress is temporary and is not saved
          after leaving or refreshing the page.
        </p>

      </div>

    </section>
  );

}
