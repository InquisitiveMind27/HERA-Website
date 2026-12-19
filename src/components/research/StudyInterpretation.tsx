
import { ablationSummary } from '../../data/researchDashboardData'

import {
  formatConfiguration,
} from './AblationComparisonChart'

const interpretations: Record<
  string,
  {
    question: string
    finding: string
    implication: string
  }
> = {
  dinov2_ablation: {
    question:
      'Which feature fusion strategy provides the strongest validation performance?',
    finding:
      'Concatenation achieved the highest mean macro F1 among the evaluated fusion strategies. Fixed fusion and gated fusion did not exceed its observed mean.',
    implication:
      'These results supported retaining a straightforward concatenation-based fusion architecture.',
  },

  dinov2_ablation_v2: {
    question:
      'Can residual gated fusion improve upon conventional feature fusion?',
    finding:
      'Residual gated fusion did not exceed the mean macro F1 of concatenation.',
    implication:
      'Additional architectural complexity did not demonstrate a consistent advantage under the evaluated conditions.',
  },

  localization_ablation: {
    question:
      'Does adaptive regional localization contribute useful information beyond the complete image?',
    finding:
      'Adaptive localization achieved a higher mean macro F1 than fixed localization, duplicate global input and global-only classification.',
    implication:
      'The results support investigating complementary regional information rather than simply duplicating the global representation.',
  },

  hierarchy_ablation: {
    question:
      'Does incorporating hierarchical label relationships into the training objective improve classification?',
    finding:
      'The evaluated nonzero hierarchical loss weights did not exceed the baseline mean macro F1.',
    implication:
      'The final framework retained the simpler classification objective rather than introducing an unsupported additional loss term.',
  },

  regularization_ablation: {
    question:
      'Can stronger regularization improve validation generalization?',
    finding:
      'Increased dropout, label smoothing, stronger weight decay and combined regularization did not exceed the baseline mean macro F1.',
    implication:
      'The baseline regularization configuration was retained based on the observed validation results.',
  },

  encoder_ablation: {
    question:
      'Can heterogeneous feature encoders improve complementary global and regional representations?',
    finding:
      'The dual DINOv2 configuration achieved the highest mean macro F1 in this comparison.',
    implication:
      'The results motivated further investigation of regional feature representations rather than assuming that heterogeneous encoders necessarily improve performance.',
  },

  multiscale_ablation: {
    question:
      'Which regional feature representation is most informative for morphology classification?',
    finding:
      'The hybrid stage-three representation achieved the highest observed mean macro F1 in this study.',
    implication:
      'Intermediate feature representations warranted further evaluation, although the observed differences were small.',
  },

  capacity_ablation: {
    question:
      'Do alternative regional representations retain their advantages under capacity-controlled comparisons?',
    finding:
      'The dual DINOv2 configuration achieved the highest observed mean macro F1 in the capacity-controlled study.',
    implication:
      'Comparing representations under controlled capacity is important before attributing performance differences to encoder design.',
  },

  final_encoder_ablation: {
    question:
      'Which final encoder combination provides the strongest observed validation macro F1?',
    finding:
      'The global DINOv3 and regional DINOv2 combination achieved the highest mean macro F1 among the evaluated final encoder configurations.',
    implication:
      'These results supported selection of the final heterogeneous dual-branch architecture for subsequent frozen-model evaluation.',
  },
}

export default function StudyInterpretation({
  study,
}: {
  study: string
}) {
  const interpretation = interpretations[study]

  const rows = ablationSummary
    .filter((row) => row.study === study)
    .sort((a, b) => b.macro_f1_mean - a.macro_f1_mean)

  if (!interpretation || rows.length < 2) {
    return null
  }

  const highest = rows[0]
  const second = rows[1]

  const difference =
    highest.macro_f1_mean - second.macro_f1_mean

  return (
    <div className="rounded-2xl border border-[#83c5b9]/20 bg-[#83c5b9]/5 p-6">

      <p className="text-xs uppercase tracking-widest text-[#83c5b9]">
        Scientific interpretation
      </p>

      <h3 className="mt-4 text-xl font-semibold text-white">
        What did this experiment reveal?
      </h3>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">

        {[
          {
            label: 'Research question',
            value: interpretation.question,
          },
          {
            label: 'Observed finding',
            value: interpretation.finding,
          },
          {
            label: 'Design implication',
            value: interpretation.implication,
          },
        ].map((item) => (
          <div key={item.label}>

            <h4 className="text-sm font-semibold text-[#83c5b9]">
              {item.label}
            </h4>

            <p className="mt-3 text-sm leading-relaxed text-[#b8b1c4]">
              {item.value}
            </p>

          </div>
        ))}

      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-3">

        <div className="rounded-xl bg-[#171522] p-5">

          <p className="text-xs text-[#b8b1c4]">
            Highest mean macro F1
          </p>

          <p className="mt-2 text-3xl font-semibold text-[#83c5b9]">
            {highest.macro_f1_mean.toFixed(4)}
          </p>

          <p className="mt-2 text-xs text-white">
            {formatConfiguration(highest.configuration_name)}
          </p>

        </div>

        <div className="rounded-xl bg-[#171522] p-5">

          <p className="text-xs text-[#b8b1c4]">
            Second-highest mean
          </p>

          <p className="mt-2 text-3xl font-semibold text-[#b9a5d8]">
            {second.macro_f1_mean.toFixed(4)}
          </p>

          <p className="mt-2 text-xs text-white">
            {formatConfiguration(second.configuration_name)}
          </p>

        </div>

        <div className="rounded-xl bg-[#171522] p-5">

          <p className="text-xs text-[#b8b1c4]">
            Observed mean difference
          </p>

          <p className="mt-2 text-3xl font-semibold text-[#83c5b9]">
            +{difference.toFixed(4)}
          </p>

          <p className="mt-2 text-xs text-[#b8b1c4]">
            Descriptive comparison
          </p>

        </div>

      </div>

      <p className="mt-5 text-xs leading-relaxed text-[#b8b1c4]">
        Interpretations are based on observed validation macro F1.
        These descriptive comparisons do not establish statistical
        significance, clinical superiority or external generalization.
      </p>

    </div>
  )
}
