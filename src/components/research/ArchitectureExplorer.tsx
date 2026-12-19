
import { useState } from 'react'
import { ArrowDown } from 'lucide-react'

const stages = {
  input: {
    title: 'Embryo image input',
    subtitle: 'Original morphology image',
    method: 'Image preprocessing',
    description:
      'The framework receives an embryo morphology image. The global and regional branches process complementary views of the same image.',
  },
  global: {
    title: 'Global encoder',
    subtitle: 'DINOv3 ViT-S/16',
    method: '384-dimensional representation',
    description:
      'The global branch extracts features from the complete embryo image, preserving broader structural and contextual information.',
  },
  localization: {
    title: 'Adaptive localization',
    subtitle: 'Structure tensor analysis',
    method: 'Adaptive regional extraction',
    description:
      'A structure-tensor-based localization algorithm identifies structurally informative regions and generates a padded regional crop. This is not a clinically validated segmentation method.',
  },
  regional: {
    title: 'Regional encoder',
    subtitle: 'DINOv2 ViT-S/14',
    method: '256-dimensional PCA representation',
    description:
      'The regional branch extracts features from the localized image. Training-only preprocessing and principal component analysis reduce the regional representation to 256 dimensions.',
  },
  fusion: {
    title: 'Feature fusion',
    subtitle: 'Projected concatenation',
    method: 'Dual-branch representation learning',
    description:
      'Global and regional representations are projected into compatible feature spaces and concatenated to form a joint representation.',
  },
  classification: {
    title: 'Morphology classifier',
    subtitle: 'Five-class prediction',
    method: 'Supervised classification',
    description:
      'The classification head generates logits for five dataset-defined morphology classes. These classes do not represent probabilities of pregnancy or live birth.',
  },
  calibration: {
    title: 'Confidence calibration',
    subtitle: 'Temperature scaling',
    method: 'Validation-selected calibration',
    description:
      'Temperature scaling adjusts the confidence distribution using a parameter selected on validation data. Held-out calibration improvements were numerically favorable but statistically inconclusive.',
  },
  uncertainty: {
    title: 'Uncertainty assessment',
    subtitle: 'Selective classification',
    method: 'Validation-selected deferral policy',
    description:
      'A frozen uncertainty policy uses the original maximum softmax confidence to determine whether a prediction is retained or deferred. Calibrated confidence is displayed separately.',
  },
  retained: {
    title: 'Retained prediction',
    subtitle: '167 held-out predictions',
    method: '45.63% test coverage',
    description:
      'The policy retained 167 of 366 held-out test predictions. Of these, 135 were correct, resulting in 80.84% selective accuracy. Retention does not establish clinical suitability.',
  },
  deferred: {
    title: 'Deferred prediction',
    subtitle: '199 held-out predictions',
    method: 'Uncertainty-aware deferral',
    description:
      'The policy deferred 199 held-out predictions, including 16 of the 21 severe classification errors. Deferred predictions can be flagged for potential human review.',
  },
}

type StageId = keyof typeof stages

export default function ArchitectureExplorer() {
  const [selected, setSelected] =
    useState<StageId>('global')

  const stage = stages[selected]

  const node = (id: StageId) => {
    const item = stages[id]

    return (
      <button
        type="button"
        aria-pressed={selected === id}
        onClick={() => setSelected(id)}
        className={`w-full rounded-xl border p-4 text-center transition ${
          selected === id
            ? 'border-[#b9a5d8] bg-[#b9a5d8]/15 ring-1 ring-[#b9a5d8]/40'
            : 'border-white/10 bg-[#30283e] hover:border-[#b9a5d8]/60'
        }`}
      >
        <span className="block text-sm font-semibold text-white">
          {item.title}
        </span>

        <span className="mt-1 block text-xs text-[#b8b1c4]">
          {item.subtitle}
        </span>
      </button>
    )
  }

  const arrow = () => (
    <div className="flex justify-center py-2 text-[#b9a5d8]">
      <ArrowDown size={20} aria-hidden="true" />
    </div>
  )

  return (
    <section id="architecture" className="scroll-mt-28">

      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#b9a5d8]">
        03 / Model architecture
      </p>

      <h2 className="text-3xl font-semibold text-white">
        Inside the HERA framework
      </h2>

      <p className="mt-3 text-[#b8b1c4]">
        Select any component to explore its role in the
        final dual-branch research architecture.
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">

        <div className="rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-8">

          {node('input')}

          {arrow()}

          <div className="grid grid-cols-2 gap-3">

            <div className="flex flex-col">
              <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-[#b9a5d8]">
                Global branch
              </p>

              <div className="flex flex-1 items-center">
                {node('global')}
              </div>
            </div>

            <div>
              <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-[#83c5b9]">
                Regional branch
              </p>

              {node('localization')}

              {arrow()}

              {node('regional')}
            </div>

          </div>

          {arrow()}
          {node('fusion')}
          {arrow()}
          {node('classification')}
          {arrow()}

          <div className="grid grid-cols-2 gap-3">
            {node('calibration')}
            {node('uncertainty')}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div />
            {arrow()}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {node('retained')}
            {node('deferred')}
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-[#b8b1c4]">
            Simplified architecture. Calibration and uncertainty
            assessment use classifier outputs; the deferral policy
            does not depend on calibrated confidence.
          </p>

        </div>

        <div
          aria-live="polite"
          className="rounded-2xl border border-[#b9a5d8]/30 bg-[#211e2d] p-7 lg:sticky lg:top-28"
        >

          <p className="text-xs font-medium uppercase tracking-widest text-[#83c5b9]">
            Selected component
          </p>

          <h3 className="mt-4 text-2xl font-semibold text-white">
            {stage.title}
          </h3>

          <p className="mt-2 text-sm text-[#b9a5d8]">
            {stage.subtitle}
          </p>

          <div className="my-6 border-t border-white/10" />

          <p className="text-xs uppercase tracking-wider text-[#b8b1c4]">
            Methodology
          </p>

          <p className="mt-2 font-medium text-white">
            {stage.method}
          </p>

          <p className="mt-5 leading-relaxed text-[#b8b1c4]">
            {stage.description}
          </p>

          <div className="mt-7 rounded-xl bg-white/5 p-4 text-xs leading-relaxed text-[#b8b1c4]">
            This diagram represents the frozen primary research
            architecture, rather than every architecture
            evaluated during the experimental studies.
          </div>

        </div>

      </div>

    </section>
  )
}
