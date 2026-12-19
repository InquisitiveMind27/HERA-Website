
import { useEffect, useState } from 'react'

import {
  getResearchExamples,
  getResearchHealth,
  getResearchSummary,
} from '../services/researchApi'

import type {
  ResearchExample,
  ResearchLibrarySummary,
} from '../types/research'

export function useResearchLibrary() {
  const [examples, setExamples] =
    useState<ResearchExample[]>([])

  const [summary, setSummary] =
    useState<ResearchLibrarySummary | null>(null)

  const [loading, setLoading] = useState(true)

  const [error, setError] =
    useState<string | null>(null)

  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadLibrary() {
      setLoading(true)
      setError(null)

      try {
        const health = await getResearchHealth(
          controller.signal
        )

        if (
          health.status !== 'healthy' ||
          !health.researchLibraryLoaded
        ) {
          throw new Error(
            'The research library is unavailable.'
          )
        }

        const [loadedExamples, loadedSummary] =
          await Promise.all([
            getResearchExamples(controller.signal),
            getResearchSummary(controller.signal),
          ])

        if (
          loadedExamples.length !==
          loadedSummary.exampleCount
        ) {
          throw new Error(
            'Research library count mismatch.'
          )
        }

        if (controller.signal.aborted) return

        setExamples(loadedExamples)
        setSummary(loadedSummary)
      } catch (err) {
        if (controller.signal.aborted) return

        setExamples([])
        setSummary(null)

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load research examples.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadLibrary()

    return () => controller.abort()
  }, [reloadKey])

  function reload() {
    setReloadKey((previous) => previous + 1)
  }

  return {
    examples,
    summary,
    loading,
    error,
    reload,
  }
}
