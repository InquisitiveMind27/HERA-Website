
import type {
  ResearchExample,
  ResearchLibrarySummary,
  ResearchAPIHealth,
  MorphologyClass,
} from '../types/research'

const API_BASE = 'http://127.0.0.1:8000'

function verifyLocalEnvironment() {
  const hostname = window.location.hostname

  if (
    hostname !== 'localhost' &&
    hostname !== '127.0.0.1'
  ) {
    throw new Error(
      'Private research examples are available only in local development.'
    )
  }
}

async function request<T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<T> {
  verifyLocalEnvironment()

  const response = await fetch(
    `${API_BASE}${endpoint}`,
    {
      method: 'GET',
      cache: 'no-store',
      credentials: 'omit',
      signal,
      headers: {
        Accept: 'application/json',
      },
    }
  )

  if (!response.ok) {
    throw new Error(
      `Research API request failed: ${response.status}`
    )
  }

  return response.json() as Promise<T>
}

export function getResearchHealth(
  signal?: AbortSignal
) {
  return request<ResearchAPIHealth>(
    '/api/health',
    signal
  )
}

export function getResearchSummary(
  signal?: AbortSignal
) {
  return request<ResearchLibrarySummary>(
    '/api/research/summary',
    signal
  )
}

export function getResearchExamples(
  signal?: AbortSignal
) {
  return request<ResearchExample[]>(
    '/api/research/examples',
    signal
  )
}

export function getResearchExample(
  id: string,
  signal?: AbortSignal
) {
  return request<ResearchExample>(
    `/api/research/examples/${encodeURIComponent(id)}`,
    signal
  )
}

export function getExamplesByClass(
  grade: MorphologyClass,
  signal?: AbortSignal
) {
  return request<ResearchExample[]>(
    `/api/research/classes/${grade}`,
    signal
  )
}

export function getExamplesByDecision(
  decision: 'accepted' | 'deferred',
  signal?: AbortSignal
) {
  return request<ResearchExample[]>(
    `/api/research/decisions/${decision}`,
    signal
  )
}
