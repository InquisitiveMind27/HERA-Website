// Generated from the HERA master research CSV files. Validation runs and held-out test metrics are separate.
export const ablationSummary = [
  {
    "study": "capacity_ablation",
    "study_title": "Capacity-controlled comparison",
    "configuration_name": "dual_dinov2",
    "runs": 5,
    "accuracy_mean": 0.628415,
    "accuracy_std": 0.006966,
    "balanced_accuracy_mean": 0.615034,
    "balanced_accuracy_std": 0.005607,
    "macro_f1_mean": 0.611317,
    "macro_f1_std": 0.005396
  },
  {
    "study": "capacity_ablation",
    "study_title": "Capacity-controlled comparison",
    "configuration_name": "hybrid_pooled",
    "runs": 5,
    "accuracy_mean": 0.625683,
    "accuracy_std": 0.015335,
    "balanced_accuracy_mean": 0.612021,
    "balanced_accuracy_std": 0.010896,
    "macro_f1_mean": 0.607413,
    "macro_f1_std": 0.009906
  },
  {
    "study": "capacity_ablation",
    "study_title": "Capacity-controlled comparison",
    "configuration_name": "hybrid_multiscale",
    "runs": 5,
    "accuracy_mean": 0.615847,
    "accuracy_std": 0.005986,
    "balanced_accuracy_mean": 0.608,
    "balanced_accuracy_std": 0.007943,
    "macro_f1_mean": 0.59945,
    "macro_f1_std": 0.006595
  },
  {
    "study": "capacity_ablation",
    "study_title": "Capacity-controlled comparison",
    "configuration_name": "hybrid_stage3",
    "runs": 5,
    "accuracy_mean": 0.614754,
    "accuracy_std": 0.016507,
    "balanced_accuracy_mean": 0.602453,
    "balanced_accuracy_std": 0.014636,
    "macro_f1_mean": 0.598101,
    "macro_f1_std": 0.014884
  },
  {
    "study": "capacity_ablation",
    "study_title": "Capacity-controlled comparison",
    "configuration_name": "hybrid_spatial_grid",
    "runs": 5,
    "accuracy_mean": 0.615847,
    "accuracy_std": 0.018082,
    "balanced_accuracy_mean": 0.604293,
    "balanced_accuracy_std": 0.018182,
    "macro_f1_mean": 0.597173,
    "macro_f1_std": 0.014392
  },
  {
    "study": "dinov2_ablation",
    "study_title": "Fusion strategies",
    "configuration_name": "concatenation",
    "runs": 5,
    "accuracy_mean": 0.638251,
    "accuracy_std": 0.007382,
    "balanced_accuracy_mean": 0.613508,
    "balanced_accuracy_std": 0.008663,
    "macro_f1_mean": 0.609717,
    "macro_f1_std": 0.007799
  },
  {
    "study": "dinov2_ablation",
    "study_title": "Fusion strategies",
    "configuration_name": "fixed_fusion",
    "runs": 5,
    "accuracy_mean": 0.63224,
    "accuracy_std": 0.009582,
    "balanced_accuracy_mean": 0.607969,
    "balanced_accuracy_std": 0.008962,
    "macro_f1_mean": 0.602941,
    "macro_f1_std": 0.008195
  },
  {
    "study": "dinov2_ablation",
    "study_title": "Fusion strategies",
    "configuration_name": "gated_fusion",
    "runs": 5,
    "accuracy_mean": 0.613661,
    "accuracy_std": 0.016687,
    "balanced_accuracy_mean": 0.601769,
    "balanced_accuracy_std": 0.017708,
    "macro_f1_mean": 0.597379,
    "macro_f1_std": 0.016681
  },
  {
    "study": "dinov2_ablation",
    "study_title": "Fusion strategies",
    "configuration_name": "regional_only",
    "runs": 5,
    "accuracy_mean": 0.608197,
    "accuracy_std": 0.007872,
    "balanced_accuracy_mean": 0.598901,
    "balanced_accuracy_std": 0.012153,
    "macro_f1_mean": 0.593403,
    "macro_f1_std": 0.008934
  },
  {
    "study": "dinov2_ablation",
    "study_title": "Fusion strategies",
    "configuration_name": "global_only",
    "runs": 5,
    "accuracy_mean": 0.610929,
    "accuracy_std": 0.013046,
    "balanced_accuracy_mean": 0.590519,
    "balanced_accuracy_std": 0.008112,
    "macro_f1_mean": 0.586754,
    "macro_f1_std": 0.009039
  },
  {
    "study": "dinov2_ablation_v2",
    "study_title": "Residual gated fusion",
    "configuration_name": "concatenation",
    "runs": 5,
    "accuracy_mean": 0.638251,
    "accuracy_std": 0.007382,
    "balanced_accuracy_mean": 0.613508,
    "balanced_accuracy_std": 0.008663,
    "macro_f1_mean": 0.609717,
    "macro_f1_std": 0.007799
  },
  {
    "study": "dinov2_ablation_v2",
    "study_title": "Residual gated fusion",
    "configuration_name": "gated_fusion",
    "runs": 5,
    "accuracy_mean": 0.613661,
    "accuracy_std": 0.016687,
    "balanced_accuracy_mean": 0.601769,
    "balanced_accuracy_std": 0.017708,
    "macro_f1_mean": 0.597379,
    "macro_f1_std": 0.016681
  },
  {
    "study": "dinov2_ablation_v2",
    "study_title": "Residual gated fusion",
    "configuration_name": "residual_gated_fusion",
    "runs": 5,
    "accuracy_mean": 0.618579,
    "accuracy_std": 0.015286,
    "balanced_accuracy_mean": 0.601859,
    "balanced_accuracy_std": 0.016211,
    "macro_f1_mean": 0.596729,
    "macro_f1_std": 0.014765
  },
  {
    "study": "encoder_ablation",
    "study_title": "Encoder comparison",
    "configuration_name": "dual_dinov2",
    "runs": 5,
    "accuracy_mean": 0.638251,
    "accuracy_std": 0.007382,
    "balanced_accuracy_mean": 0.613508,
    "balanced_accuracy_std": 0.008663,
    "macro_f1_mean": 0.609717,
    "macro_f1_std": 0.007799
  },
  {
    "study": "encoder_ablation",
    "study_title": "Encoder comparison",
    "configuration_name": "hybrid_dinov2_mambavision",
    "runs": 5,
    "accuracy_mean": 0.621858,
    "accuracy_std": 0.013606,
    "balanced_accuracy_mean": 0.608069,
    "balanced_accuracy_std": 0.008017,
    "macro_f1_mean": 0.597059,
    "macro_f1_std": 0.008636
  },
  {
    "study": "encoder_ablation",
    "study_title": "Encoder comparison",
    "configuration_name": "regional_mambavision",
    "runs": 5,
    "accuracy_mean": 0.61694,
    "accuracy_std": 0.031769,
    "balanced_accuracy_mean": 0.603581,
    "balanced_accuracy_std": 0.010786,
    "macro_f1_mean": 0.593203,
    "macro_f1_std": 0.01437
  },
  {
    "study": "encoder_ablation",
    "study_title": "Encoder comparison",
    "configuration_name": "global_dinov2",
    "runs": 5,
    "accuracy_mean": 0.610929,
    "accuracy_std": 0.013046,
    "balanced_accuracy_mean": 0.590519,
    "balanced_accuracy_std": 0.008112,
    "macro_f1_mean": 0.586754,
    "macro_f1_std": 0.009039
  },
  {
    "study": "final_encoder_ablation",
    "study_title": "Final encoder comparison",
    "configuration_name": "dinov3_dinov2",
    "runs": 5,
    "accuracy_mean": 0.636612,
    "accuracy_std": 0.011098,
    "balanced_accuracy_mean": 0.623531,
    "balanced_accuracy_std": 0.008755,
    "macro_f1_mean": 0.619788,
    "macro_f1_std": 0.009202
  },
  {
    "study": "final_encoder_ablation",
    "study_title": "Final encoder comparison",
    "configuration_name": "dinov3_mamba_stage3",
    "runs": 5,
    "accuracy_mean": 0.634973,
    "accuracy_std": 0.013743,
    "balanced_accuracy_mean": 0.624456,
    "balanced_accuracy_std": 0.012951,
    "macro_f1_mean": 0.618772,
    "macro_f1_std": 0.01412
  },
  {
    "study": "final_encoder_ablation",
    "study_title": "Final encoder comparison",
    "configuration_name": "dinov3_mamba_pooled",
    "runs": 5,
    "accuracy_mean": 0.628415,
    "accuracy_std": 0.014458,
    "balanced_accuracy_mean": 0.621126,
    "balanced_accuracy_std": 0.015094,
    "macro_f1_mean": 0.613048,
    "macro_f1_std": 0.014502
  },
  {
    "study": "final_encoder_ablation",
    "study_title": "Final encoder comparison",
    "configuration_name": "global_dinov3",
    "runs": 5,
    "accuracy_mean": 0.63388,
    "accuracy_std": 0.015814,
    "balanced_accuracy_mean": 0.615382,
    "balanced_accuracy_std": 0.010603,
    "macro_f1_mean": 0.612722,
    "macro_f1_std": 0.01104
  },
  {
    "study": "final_encoder_ablation",
    "study_title": "Final encoder comparison",
    "configuration_name": "dual_dinov2",
    "runs": 5,
    "accuracy_mean": 0.628415,
    "accuracy_std": 0.006966,
    "balanced_accuracy_mean": 0.615034,
    "balanced_accuracy_std": 0.005607,
    "macro_f1_mean": 0.611317,
    "macro_f1_std": 0.005396
  },
  {
    "study": "final_encoder_ablation",
    "study_title": "Final encoder comparison",
    "configuration_name": "dual_dinov3",
    "runs": 5,
    "accuracy_mean": 0.628962,
    "accuracy_std": 0.007072,
    "balanced_accuracy_mean": 0.613991,
    "balanced_accuracy_std": 0.00785,
    "macro_f1_mean": 0.609103,
    "macro_f1_std": 0.008593
  },
  {
    "study": "hierarchy_ablation",
    "study_title": "Hierarchical loss",
    "configuration_name": "Lambda = 0.0",
    "runs": 5,
    "accuracy_mean": 0.638251,
    "accuracy_std": 0.007382,
    "balanced_accuracy_mean": 0.613508,
    "balanced_accuracy_std": 0.008663,
    "macro_f1_mean": 0.609717,
    "macro_f1_std": 0.007799
  },
  {
    "study": "hierarchy_ablation",
    "study_title": "Hierarchical loss",
    "configuration_name": "Lambda = 0.25",
    "runs": 5,
    "accuracy_mean": 0.63224,
    "accuracy_std": 0.009386,
    "balanced_accuracy_mean": 0.608515,
    "balanced_accuracy_std": 0.008148,
    "macro_f1_mean": 0.605,
    "macro_f1_std": 0.008274
  },
  {
    "study": "hierarchy_ablation",
    "study_title": "Hierarchical loss",
    "configuration_name": "Lambda = 0.5",
    "runs": 5,
    "accuracy_mean": 0.628962,
    "accuracy_std": 0.010476,
    "balanced_accuracy_mean": 0.605795,
    "balanced_accuracy_std": 0.010216,
    "macro_f1_mean": 0.602453,
    "macro_f1_std": 0.008979
  },
  {
    "study": "hierarchy_ablation",
    "study_title": "Hierarchical loss",
    "configuration_name": "Lambda = 1.0",
    "runs": 5,
    "accuracy_mean": 0.622951,
    "accuracy_std": 0.006693,
    "balanced_accuracy_mean": 0.60657,
    "balanced_accuracy_std": 0.010008,
    "macro_f1_mean": 0.601703,
    "macro_f1_std": 0.006619
  },
  {
    "study": "localization_ablation",
    "study_title": "Localization strategies",
    "configuration_name": "adaptive_localization",
    "runs": 5,
    "accuracy_mean": 0.638251,
    "accuracy_std": 0.007382,
    "balanced_accuracy_mean": 0.613508,
    "balanced_accuracy_std": 0.008663,
    "macro_f1_mean": 0.609717,
    "macro_f1_std": 0.007799
  },
  {
    "study": "localization_ablation",
    "study_title": "Localization strategies",
    "configuration_name": "fixed_localization",
    "runs": 5,
    "accuracy_mean": 0.629508,
    "accuracy_std": 0.010687,
    "balanced_accuracy_mean": 0.605272,
    "balanced_accuracy_std": 0.016127,
    "macro_f1_mean": 0.601225,
    "macro_f1_std": 0.012906
  },
  {
    "study": "localization_ablation",
    "study_title": "Localization strategies",
    "configuration_name": "global_only",
    "runs": 5,
    "accuracy_mean": 0.610929,
    "accuracy_std": 0.013046,
    "balanced_accuracy_mean": 0.590519,
    "balanced_accuracy_std": 0.008112,
    "macro_f1_mean": 0.586754,
    "macro_f1_std": 0.009039
  },
  {
    "study": "localization_ablation",
    "study_title": "Localization strategies",
    "configuration_name": "duplicate_global",
    "runs": 5,
    "accuracy_mean": 0.610929,
    "accuracy_std": 0.01231,
    "balanced_accuracy_mean": 0.586535,
    "balanced_accuracy_std": 0.011813,
    "macro_f1_mean": 0.584072,
    "macro_f1_std": 0.0065
  },
  {
    "study": "multiscale_ablation",
    "study_title": "Multiscale features",
    "configuration_name": "hybrid_stage3",
    "runs": 5,
    "accuracy_mean": 0.629508,
    "accuracy_std": 0.007125,
    "balanced_accuracy_mean": 0.61794,
    "balanced_accuracy_std": 0.005883,
    "macro_f1_mean": 0.612093,
    "macro_f1_std": 0.006794
  },
  {
    "study": "multiscale_ablation",
    "study_title": "Multiscale features",
    "configuration_name": "hybrid_multiscale",
    "runs": 5,
    "accuracy_mean": 0.628962,
    "accuracy_std": 0.009346,
    "balanced_accuracy_mean": 0.615429,
    "balanced_accuracy_std": 0.006907,
    "macro_f1_mean": 0.610654,
    "macro_f1_std": 0.007378
  },
  {
    "study": "multiscale_ablation",
    "study_title": "Multiscale features",
    "configuration_name": "dual_dinov2",
    "runs": 5,
    "accuracy_mean": 0.624044,
    "accuracy_std": 0.022663,
    "balanced_accuracy_mean": 0.615278,
    "balanced_accuracy_std": 0.016423,
    "macro_f1_mean": 0.610528,
    "macro_f1_std": 0.01713
  },
  {
    "study": "multiscale_ablation",
    "study_title": "Multiscale features",
    "configuration_name": "hybrid_spatial_grid",
    "runs": 5,
    "accuracy_mean": 0.62623,
    "accuracy_std": 0.015978,
    "balanced_accuracy_mean": 0.612592,
    "balanced_accuracy_std": 0.014132,
    "macro_f1_mean": 0.60687,
    "macro_f1_std": 0.013897
  },
  {
    "study": "multiscale_ablation",
    "study_title": "Multiscale features",
    "configuration_name": "hybrid_pooled",
    "runs": 5,
    "accuracy_mean": 0.624044,
    "accuracy_std": 0.007872,
    "balanced_accuracy_mean": 0.613457,
    "balanced_accuracy_std": 0.004398,
    "macro_f1_mean": 0.605219,
    "macro_f1_std": 0.003329
  },
  {
    "study": "multiscale_ablation",
    "study_title": "Multiscale features",
    "configuration_name": "hybrid_stage4",
    "runs": 5,
    "accuracy_mean": 0.624044,
    "accuracy_std": 0.007872,
    "balanced_accuracy_mean": 0.613457,
    "balanced_accuracy_std": 0.004398,
    "macro_f1_mean": 0.605219,
    "macro_f1_std": 0.003329
  },
  {
    "study": "multiscale_ablation",
    "study_title": "Multiscale features",
    "configuration_name": "hybrid_stage2",
    "runs": 5,
    "accuracy_mean": 0.613115,
    "accuracy_std": 0.009386,
    "balanced_accuracy_mean": 0.599347,
    "balanced_accuracy_std": 0.005172,
    "macro_f1_mean": 0.595114,
    "macro_f1_std": 0.00429
  },
  {
    "study": "multiscale_ablation",
    "study_title": "Multiscale features",
    "configuration_name": "hybrid_stage1",
    "runs": 5,
    "accuracy_mean": 0.606011,
    "accuracy_std": 0.011815,
    "balanced_accuracy_mean": 0.591676,
    "balanced_accuracy_std": 0.013822,
    "macro_f1_mean": 0.588282,
    "macro_f1_std": 0.012738
  },
  {
    "study": "regularization_ablation",
    "study_title": "Regularization",
    "configuration_name": "baseline",
    "runs": 5,
    "accuracy_mean": 0.638251,
    "accuracy_std": 0.007382,
    "balanced_accuracy_mean": 0.613508,
    "balanced_accuracy_std": 0.008663,
    "macro_f1_mean": 0.609717,
    "macro_f1_std": 0.007799
  },
  {
    "study": "regularization_ablation",
    "study_title": "Regularization",
    "configuration_name": "stronger_weight_decay",
    "runs": 5,
    "accuracy_mean": 0.637705,
    "accuracy_std": 0.008105,
    "balanced_accuracy_mean": 0.612945,
    "balanced_accuracy_std": 0.009811,
    "macro_f1_mean": 0.609125,
    "macro_f1_std": 0.008769
  },
  {
    "study": "regularization_ablation",
    "study_title": "Regularization",
    "configuration_name": "label_smoothing",
    "runs": 5,
    "accuracy_mean": 0.630601,
    "accuracy_std": 0.005923,
    "balanced_accuracy_mean": 0.612308,
    "balanced_accuracy_std": 0.00636,
    "macro_f1_mean": 0.607213,
    "macro_f1_std": 0.007154
  },
  {
    "study": "regularization_ablation",
    "study_title": "Regularization",
    "configuration_name": "combined_regularization",
    "runs": 5,
    "accuracy_mean": 0.62623,
    "accuracy_std": 0.016552,
    "balanced_accuracy_mean": 0.610058,
    "balanced_accuracy_std": 0.011152,
    "macro_f1_mean": 0.60628,
    "macro_f1_std": 0.012421
  },
  {
    "study": "regularization_ablation",
    "study_title": "Regularization",
    "configuration_name": "increased_dropout",
    "runs": 5,
    "accuracy_mean": 0.62623,
    "accuracy_std": 0.01258,
    "balanced_accuracy_mean": 0.605248,
    "balanced_accuracy_std": 0.010886,
    "macro_f1_mean": 0.603707,
    "macro_f1_std": 0.009574
  }
]

export const bootstrapMetrics = [
  {
    "metric": "Overall accuracy",
    "estimate": 0.622951,
    "lower": 0.571038,
    "upper": 0.672131,
    "resamples": 10000
  },
  {
    "metric": "Balanced accuracy",
    "estimate": 0.601774,
    "lower": 0.549688,
    "upper": 0.653739,
    "resamples": 10000
  },
  {
    "metric": "Macro F1",
    "estimate": 0.602234,
    "lower": 0.549092,
    "upper": 0.651628,
    "resamples": 10000
  },
  {
    "metric": "Quadratic weighted kappa",
    "estimate": 0.857948,
    "lower": 0.818275,
    "upper": 0.891027,
    "resamples": 10000
  },
  {
    "metric": "Within-one-class accuracy",
    "estimate": 0.942623,
    "lower": 0.918033,
    "upper": 0.964481,
    "resamples": 10000
  },
  {
    "metric": "Mean absolute class error",
    "estimate": 0.448087,
    "lower": 0.382514,
    "upper": 0.516393,
    "resamples": 10000
  },
  {
    "metric": "Severe error rate",
    "estimate": 0.057377,
    "lower": 0.035519,
    "upper": 0.081967,
    "resamples": 10000
  },
  {
    "metric": "Selective coverage",
    "estimate": 0.456284,
    "lower": 0.404372,
    "upper": 0.508197,
    "resamples": 10000
  },
  {
    "metric": "Selective accuracy",
    "estimate": 0.808383,
    "lower": 0.748228,
    "upper": 0.865855,
    "resamples": 10000
  },
  {
    "metric": "Selective macro F1",
    "estimate": 0.717851,
    "lower": 0.626327,
    "upper": 0.793858,
    "resamples": 10000
  },
  {
    "metric": "Selective within-one-class accuracy",
    "estimate": 0.97006,
    "lower": 0.94186,
    "upper": 0.993865,
    "resamples": 10000
  },
  {
    "metric": "Selective severe error rate",
    "estimate": 0.02994,
    "lower": 0.006135,
    "upper": 0.05814,
    "resamples": 10000
  },
  {
    "metric": "Selective accuracy gain",
    "estimate": 0.185432,
    "lower": 0.132924,
    "upper": 0.238685,
    "resamples": 10000
  },
  {
    "metric": "Relative classification error reduction",
    "estimate": 0.491799,
    "lower": 0.356853,
    "upper": 0.626081,
    "resamples": 10000
  },
  {
    "metric": "Severe error capture",
    "estimate": 0.761905,
    "lower": 0.571429,
    "upper": 0.939439,
    "resamples": 10000
  },
  {
    "metric": "Error detection AUROC",
    "estimate": 0.72165,
    "lower": 0.668236,
    "upper": 0.772879,
    "resamples": 10000
  },
  {
    "metric": "Area under risk-coverage curve",
    "estimate": 0.20477,
    "lower": 0.161884,
    "upper": 0.252232,
    "resamples": 10000
  },
  {
    "metric": "ECE before calibration",
    "estimate": 0.06091,
    "lower": 0.040193,
    "upper": 0.110866,
    "resamples": 10000
  },
  {
    "metric": "ECE after calibration",
    "estimate": 0.055622,
    "lower": 0.039304,
    "upper": 0.109537,
    "resamples": 10000
  },
  {
    "metric": "ECE reduction",
    "estimate": 0.005289,
    "lower": -0.029687,
    "upper": 0.031074,
    "resamples": 10000
  },
  {
    "metric": "NLL reduction",
    "estimate": 0.002781,
    "lower": -0.003437,
    "upper": 0.008576,
    "resamples": 10000
  },
  {
    "metric": "Brier score reduction",
    "estimate": 0.001286,
    "lower": -0.0014,
    "upper": 0.003863,
    "resamples": 10000
  }
]


export const ablationStudyMetadata = [
  {
    "study": "capacity_ablation",
    "runRecords": 25,
    "distinctSeeds": 5
  },
  {
    "study": "dinov2_ablation",
    "runRecords": 25,
    "distinctSeeds": 5
  },
  {
    "study": "dinov2_ablation_v2",
    "runRecords": 15,
    "distinctSeeds": 5
  },
  {
    "study": "encoder_ablation",
    "runRecords": 20,
    "distinctSeeds": 5
  },
  {
    "study": "final_encoder_ablation",
    "runRecords": 30,
    "distinctSeeds": 5
  },
  {
    "study": "hierarchy_ablation",
    "runRecords": 20,
    "distinctSeeds": 5
  },
  {
    "study": "localization_ablation",
    "runRecords": 20,
    "distinctSeeds": 5
  },
  {
    "study": "multiscale_ablation",
    "runRecords": 40,
    "distinctSeeds": 5
  },
  {
    "study": "regularization_ablation",
    "runRecords": 25,
    "distinctSeeds": 5
  }
]
