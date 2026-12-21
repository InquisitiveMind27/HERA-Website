
export type MorphologyClass = 1 | 2 | 3 | 4 | 5

export type ReviewStatus =
  | 'accepted'
  | 'deferred'
  | 'unavailable'

export type AnalysisSource =
  | 'saved-research-example'
  | 'live-research-model'

export interface ClassProbability {
  grade: MorphologyClass
  probability: number
}

// Localization coordinates are percentages (0–100).
export interface LocalizationBox {
  x: number
  y: number
  width: number
  height: number
}

export interface ResearchMetric {
  id: string
  label: string
  value: string
  description: string
  category:
    | 'dataset'
    | 'performance'
    | 'uncertainty'
    | 'methodology'
  featured?: boolean
}

export interface ExplainabilityData {
  method: string
  globalHeatmap: string
  regionalHeatmap: string
  globalOverlay: string
  regionalOverlay: string
  comparison: string
  sharedColorLimit: number
  globalMeanAbsoluteSensitivity: number
  regionalMeanAbsoluteSensitivity: number
}

export interface ResearchPrediction {
  id: string
  source: AnalysisSource
  modelVersion: string

  originalImage: string
  regionalImage: string
  localizedImage?: string

  localization: LocalizationBox | null

  predictedClass: MorphologyClass
  referenceClass?: MorphologyClass

  calibratedConfidence?: number
  originalConfidence?: number

 probabilities?: ClassProbability[]

  reviewStatus: ReviewStatus
  correct?: boolean

  globalExplanation?: string
  regionalExplanation?: string

  explainability?: ExplainabilityData

  datasetSplit?: 'validation' | 'test'
}

export interface ResearchExample {
  id: string
  title: string
  description: string
  thumbnail: string
  prediction: ResearchPrediction
}

export interface ResearchLibrarySummary {
  project: string
  modelVersion: string
  datasetSplit: string
  exampleCount: number
  retainedCount: number
  deferredCount: number
  correctCount: number
  researchUseOnly: boolean
  representativePerformanceEvaluation: boolean
}

export interface ResearchAPIHealth {
  status: string
  researchLibraryLoaded: boolean
  exampleCount: number
  modelVersion: string
  liveInferenceEnabled: boolean
  patientUploadsEnabled: boolean
}

export interface ConfidenceInterval {
  lower: number
  upper: number
}

export interface EvaluationMetric {
  name: string
  value: number
  confidenceInterval?: ConfidenceInterval
}
