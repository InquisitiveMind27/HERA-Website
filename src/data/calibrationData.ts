export type CalibrationMode = "before" | "after" | "both"
export interface CalibrationBin { bin_lower:number; bin_upper:number; count:number; accuracy:number|null; mean_confidence:number|null; calibration_gap:number|null }
export const beforeBins: CalibrationBin[] = [
  {
    "bin_lower": 0,
    "bin_upper": 0.5,
    "count": 111,
    "accuracy": 0.4594594594594595,
    "mean_confidence": 0.43646588948395876,
    "calibration_gap": 0.022993569975500727
  },
  {
    "bin_lower": 0.5,
    "bin_upper": 0.6,
    "count": 88,
    "accuracy": 0.4772727272727273,
    "mean_confidence": 0.5473689436912537,
    "calibration_gap": 0.07009621641852637
  },
  {
    "bin_lower": 0.6,
    "bin_upper": 0.7,
    "count": 72,
    "accuracy": 0.6944444444444444,
    "mean_confidence": 0.6476945877075195,
    "calibration_gap": 0.04674985673692489
  },
  {
    "bin_lower": 0.7,
    "bin_upper": 1,
    "count": 95,
    "accuracy": 0.8947368421052632,
    "mean_confidence": 0.7935528560688622,
    "calibration_gap": 0.101183986036401
  }
]
export const afterBins: CalibrationBin[] = [
  {
    "bin_lower": 0,
    "bin_upper": 0.5,
    "count": 94,
    "accuracy": 0.4574468085106383,
    "mean_confidence": 0.4385091339020019,
    "calibration_gap": 0.01893767460863638
  },
  {
    "bin_lower": 0.5,
    "bin_upper": 0.6,
    "count": 88,
    "accuracy": 0.4431818181818182,
    "mean_confidence": 0.546678900718689,
    "calibration_gap": 0.10349708253687079
  },
  {
    "bin_lower": 0.6,
    "bin_upper": 0.7,
    "count": 71,
    "accuracy": 0.6901408450704225,
    "mean_confidence": 0.6476908922195435,
    "calibration_gap": 0.04244995285087905
  },
  {
    "bin_lower": 0.7,
    "bin_upper": 1,
    "count": 113,
    "accuracy": 0.8584070796460177,
    "mean_confidence": 0.8012773774366463,
    "calibration_gap": 0.057129702209371414
  }
]
export const calibrationMetrics = [
  {
    "metric": "accuracy",
    "before_calibration": 0.6229508196721312,
    "after_calibration": 0.6229508196721312,
    "difference": 0
  },
  {
    "metric": "mean_confidence",
    "before_calibration": 0.5973708033561707,
    "after_calibration": 0.6170983910560608,
    "difference": 0.019727587699890137
  },
  {
    "metric": "negative_log_likelihood",
    "before_calibration": 0.8738315105438232,
    "after_calibration": 0.8710507154464722,
    "difference": -0.0027807950973510742
  },
  {
    "metric": "brier_score",
    "before_calibration": 0.482912892241066,
    "after_calibration": 0.4816268100228631,
    "difference": -0.0012860822182028664
  },
  {
    "metric": "ece",
    "before_calibration": 0.0609101583071745,
    "after_calibration": 0.055621551034229035,
    "difference": -0.0052886072729454656
  }
]
export const calibrationIntervals = [
  {
    "metric": "ece_reduction",
    "point_estimate": 0.005288568757922295,
    "ci_lower_95": -0.02968662674106209,
    "ci_upper_95": 0.031074112285274583,
    "valid_resamples": 10000.0
  },
  {
    "metric": "nll_reduction",
    "point_estimate": 0.002780803074921012,
    "ci_lower_95": -0.0034373797341103046,
    "ci_upper_95": 0.008576402425238052,
    "valid_resamples": 10000.0
  },
  {
    "metric": "brier_reduction",
    "point_estimate": 0.0012860822182028664,
    "ci_lower_95": -0.0014001139893060981,
    "ci_upper_95": 0.0038627681130168007,
    "valid_resamples": 10000.0
  }
]
