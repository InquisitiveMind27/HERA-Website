import type {
  ResearchExample,
  ResearchLibrarySummary,
  ResearchAPIHealth,
  MorphologyClass,
} from '../types/research'

const API_BASE = 'http://127.0.0.1:8000'
const PUBLIC_BASE = '/research-library'

export function isLocalResearchEnvironment() {
  const hostname = window.location.hostname

  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1'
  )
}

async function request<T>(
  url: string,
  signal?: AbortSignal
): Promise<T> {
  const response = await fetch(url, {
    method: 'GET',
    cache: 'no-store',
    credentials: 'omit',
    signal,
    headers: {
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(
      `Research library request failed: ${response.status}`
    )
  }

  return response.json() as Promise<T>
}

export function getResearchHealth(
  signal?: AbortSignal
) {
  return request<ResearchAPIHealth>(
    isLocalResearchEnvironment()
      ? `${API_BASE}/api/health`
      : `${PUBLIC_BASE}/health.json`,
    signal
  )
}

export function getResearchSummary(
  signal?: AbortSignal
) {
  return request<ResearchLibrarySummary>(
    isLocalResearchEnvironment()
      ? `${API_BASE}/api/research/summary`
      : `${PUBLIC_BASE}/summary.json`,
    signal
  )
}

export function getResearchExamples(
  signal?: AbortSignal
) {
  return request<ResearchExample[]>(
    isLocalResearchEnvironment()
      ? `${API_BASE}/api/research/examples`
      : `${PUBLIC_BASE}/examples.json`,
    signal
  )
}

export async function getResearchExample(
  id: string,
  signal?: AbortSignal
) {
  if (isLocalResearchEnvironment()) {
    return request<ResearchExample>(
      `${API_BASE}/api/research/examples/${encodeURIComponent(id)}`,
      signal
    )
  }

  const examples = await getResearchExamples(signal)

  const example = examples.find(
    (item) => item.id === id
  )

  if (!example) {
    throw new Error('Research example not found.')
  }

  return example
}

export async function getExamplesByClass(
  grade: MorphologyClass,
  signal?: AbortSignal
) {
  if (isLocalResearchEnvironment()) {
    return request<ResearchExample[]>(
      `${API_BASE}/api/research/classes/${grade}`,
      signal
    )
  }

  const examples = await getResearchExamples(signal)

  return examples.filter(
    (item) => item.prediction.referenceClass === grade
  )
}

export async function getExamplesByDecision(
  decision: 'accepted' | 'deferred',
  signal?: AbortSignal
) {
  if (isLocalResearchEnvironment()) {
    return request<ResearchExample[]>(
      `${API_BASE}/api/research/decisions/${decision}`,
      signal
    )
  }

  const examples = await getResearchExamples(signal)

  return examples.filter(
    (item) => item.prediction.reviewStatus === decision
  )
}