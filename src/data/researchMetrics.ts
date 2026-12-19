
import type {
  ResearchMetric,
} from '../types/research'

export const researchMetrics: ResearchMetric[] = [
  {
    id: 'dataset',
    label: 'Research dataset',
    value: '2,440',
    description: 'Embryo morphology images',
    category: 'dataset',
    featured: true,
  },
  {
    id: 'training-runs',
    label: 'Experimental training runs',
    value: '220',
    description: 'Across nine experimental studies',
    category: 'methodology',
    featured: true,
  },
  {
    id: 'test-accuracy',
    label: 'Held-out test accuracy',
    value: '62.30%',
    description: '228 correct predictions across 366 test images',
    category: 'performance',
    featured: true,
  },
  {
    id: 'selective-accuracy',
    label: 'Selective accuracy',
    value: '80.84%',
    description: '135 correct predictions among 167 retained cases',
    category: 'uncertainty',
    featured: true,
  },
  {
    id: 'coverage',
    label: 'Prediction coverage',
    value: '45.63%',
    description: '167 of 366 test images retained',
    category: 'uncertainty',
    featured: true,
  },
  {
    id: 'ordinal-agreement',
    label: 'Within one class',
    value: '94.26%',
    description: 'Full held-out test set',
    category: 'performance',
    featured: true,
  },
  {
    id: 'macro-f1',
    label: 'Macro F1 score',
    value: '0.6022',
    description: 'Class-balanced F1 summary',
    category: 'performance',
  },
  {
    id: 'balanced-accuracy',
    label: 'Balanced accuracy',
    value: '60.18%',
    description: 'Mean recall across five morphology classes',
    category: 'performance',
  },
  {
    id: 'qwk',
    label: 'Quadratic weighted kappa',
    value: '0.8579',
    description: 'Ordinal classification agreement',
    category: 'performance',
  },
  {
    id: 'severe-errors',
    label: 'Severe errors deferred',
    value: '76.19%',
    description: '16 of 21 severe classification errors deferred',
    category: 'uncertainty',
  },
  {
    id: 'error-reduction',
    label: 'Relative error rate reduction',
    value: '49.18%',
    description: 'Retained predictions versus full test set',
    category: 'uncertainty',
  },
  {
    id: 'accuracy-gain',
    label: 'Selective accuracy gain',
    value: '+18.54 pp',
    description: 'Percentage-point difference at selected coverage',
    category: 'uncertainty',
  },
]

export const datasetSummary = {
  total: 2440,
  training: 1708,
  validation: 366,
  testing: 366,
  classes: 5,
  experimentalRuns: 220,
  experimentalStudies: 9,
}

export const testResults = {
  accuracy: 0.622951,
  balancedAccuracy: 0.601774,
  macroF1: 0.602234,
  quadraticWeightedKappa: 0.857948,
  withinOneClass: 0.942623,
  meanAbsoluteError: 0.448087,
  severeErrorRate: 0.057377,

  accuracyCI: {
    lower: 0.571038,
    upper: 0.672131,
  },

  confusionMatrix: [
    [48, 20, 1, 1, 1],
    [21, 30, 10, 1, 0],
    [3, 20, 44, 3, 1],
    [0, 1, 11, 27, 16],
    [1, 0, 11, 16, 79],
  ],
}

export const selectiveResults = {
  total: 366,
  retained: 167,
  deferred: 199,
  correctRetained: 135,
  incorrectRetained: 32,

  coverage: 0.456284,
  accuracy: 0.808383,
  macroF1: 0.717851,

  severeErrors: 5,
  severeErrorsDeferred: 16,
  totalSevereErrors: 21,

  accuracyGain: 0.185432,
  relativeErrorReduction: 0.491799,

  accuracyCI: {
    lower: 0.748228,
    upper: 0.865855,
  },

  coverageCI: {
    lower: 0.404372,
    upper: 0.508197,
  },
}

export const researchLimitations = [
  'The model evaluates embryo morphology classes, not pregnancy or live-birth outcomes.',

  'The model has not undergone external clinical validation.',

  'Selective accuracy applies only to retained predictions and must be interpreted alongside coverage.',

  'Confidence scores do not establish clinical suitability or embryo viability.',

  'The research system is not intended for autonomous clinical decision-making.',
]
