
import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getGlossaryTermById,
} from "../data/glossaryData";


// ==================================================
// LOCAL STORAGE CONFIGURATION
// ==================================================

const STORAGE_KEY = "hera-glossary-bookmarks-v1";


// ==================================================
// VALIDATE SAVED BOOKMARKS
// ==================================================

function validateBookmarkIds(
  value: unknown
): string[] {

  if (!Array.isArray(value)) {
    return [];
  }

  const validIds = value.filter(
    (id): id is string =>
      typeof id === "string" &&
      getGlossaryTermById(id) !== undefined
  );

  return [...new Set(validIds)];
}


// ==================================================
// READ SAVED BOOKMARKS
// ==================================================

function readBookmarks(): string[] {

  if (typeof window === "undefined") {
    return [];
  }

  try {

    const storedValue =
      window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return [];
    }

    return validateBookmarkIds(
      JSON.parse(storedValue)
    );

  } catch {

    return [];

  }

}


// ==================================================
// BOOKMARK MANAGEMENT HOOK
// ==================================================

export default function useGlossaryBookmarks() {

  const [bookmarkedIds, setBookmarkedIds] =
    useState<string[]>(readBookmarks);

  const [storageAvailable, setStorageAvailable] =
    useState(true);


  // ==================================================
  // SAVE BOOKMARKS
  // ==================================================

  useEffect(() => {

    try {

      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(bookmarkedIds)
      );

      setStorageAvailable(true);

    } catch {

      setStorageAvailable(false);

    }

  }, [bookmarkedIds]);


  // ==================================================
  // CHECK BOOKMARK STATUS
  // ==================================================

  const isBookmarked = useCallback(
    (termId: string) =>
      bookmarkedIds.includes(termId),
    [bookmarkedIds]
  );


  // ==================================================
  // TOGGLE BOOKMARK
  // ==================================================

  const toggleBookmark = useCallback(
    (termId: string) => {

      if (!getGlossaryTermById(termId)) {
        return;
      }

      setBookmarkedIds((currentIds) => {

        if (currentIds.includes(termId)) {

          return currentIds.filter(
            (id) => id !== termId
          );

        }

        return [...currentIds, termId];

      });

    },
    []
  );


  // ==================================================
  // REMOVE BOOKMARK
  // ==================================================

  const removeBookmark = useCallback(
    (termId: string) => {

      setBookmarkedIds((currentIds) =>
        currentIds.filter(
          (id) => id !== termId
        )
      );

    },
    []
  );


  // ==================================================
  // CLEAR BOOKMARKS
  // ==================================================

  const clearBookmarks = useCallback(() => {

    setBookmarkedIds([]);

  }, []);


  // ==================================================
  // PUBLIC HOOK INTERFACE
  // ==================================================

  return {
    bookmarkedIds,
    bookmarkCount: bookmarkedIds.length,
    storageAvailable,
    isBookmarked,
    toggleBookmark,
    removeBookmark,
    clearBookmarks,
  };

}
