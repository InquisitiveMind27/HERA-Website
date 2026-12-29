import { useState } from 'react'

const card = 'rounded-2xl border border-white/10 bg-[#211e2d] p-6'
const muted = 'text-[#b8b1c4]'
const lavender = '#b9a5d8'
const teal = '#83c5b9'

function Metric({ label, value, detail }: {
  label: string
  value: string
  detail: string
}) {
  return (
    <div className={card}>
      <p className={`text-sm ${muted}`}>{label}</p>
      <p className="mt-3 text-4xl font-semibold text-[#b9a5d8]">
        {value}
      </p>
      <p className={`mt-3 text-sm leading-relaxed ${muted}`}>
        {detail}
      </p>
    </div>
  )
}

function Bars({ rows }: {
  rows: { label: string; value: number; color?: string }[]
}) {
  return (
    <div className="mt-6 space-y-5">
      {rows.map(row => (
        <div key={row.label}>
          <div className="mb-2 flex justify-between gap-4 text-sm">
            <span className={muted}>{row.label}</span>
            <span className="font-semibold">
              {row.value.toFixed(3)}
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${row.value * 100}%`,
                backgroundColor: row.color || lavender
              }}
            />
          </div>
        </div>
      ))}
      <div className="flex justify-between text-xs text-[#b8b1c4]">
        <span>0</span>
        <span>0.5</span>
        <span>1.0</span>
      </div>
    </div>
  )
}

const clinicalGroups = [
  {
    label: 'All clinical test images',
    n: 150,
    births: 47,
    baseline: 0.506507,
    ai: 0.555051,
    detail: 'Primary comparison: 95% confidence interval for the improvement was -8.18 to +18.47 percentage points.'
  },
  {
    label: 'Expert disagreement',
    n: 15,
    births: 5,
    baseline: 0.660,
    ai: 0.880,
    detail: 'Exploratory subgroup. Actual-outcome probability improved in 10 of 15 cases, although threshold-based classifications did not change.'
  },
  {
    label: 'High expert ambiguity',
    n: 12,
    births: 4,
    baseline: 0.750,
    ai: 0.84375,
    detail: 'Exploratory subgroup with limited sample size and no formal significance testing.'
  }
]

export default function ExtendedResearch() {
  const [group, setGroup] = useState(1)
  const selected = clinicalGroups[group]

  return (
    <main className="min-h-screen bg-[#171522] text-white">
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 md:px-6">

        <header>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#83c5b9]">
            Extended scientific research
          </p>

          <h1 className="max-w-4xl text-4xl font-semibold md:text-6xl">
            Beyond conventional embryo assessment
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#b8b1c4]">
            Extending HERA through detailed morphological grading,
            expert-disagreement modeling, self-supervised representation
            learning and retrospective clinical outcome analysis.
          </p>

          <nav className="mt-8 flex flex-wrap gap-3">
            {[
              ['morph', 'HERA-Morph'],
              ['muse', 'HERA-MUSE'],
              ['clinical', 'HERA-Clinical'],
              ['ssl', 'HERA-SSL'],
              ['beyond', 'Beyond Consensus']
            ].map(([id, title]) => (
              <a key={id} href={`#extended-${id}`}
                 className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-[#b9a5d8]">
                {title}
              </a>
            ))}
          </nav>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Metric label="Kromp image inventory" value="2,344"
              detail="Independent dataset used for extended investigations." />
            <Metric label="Expert-annotated images" value="300"
              detail="189 development and 111 held-out evaluation images." />
            <Metric label="Clinical cohort" value="750"
              detail="450 training, 150 validation and 150 test images." />
            <Metric label="SSL training images" value="2,436"
              detail="Unlabeled images from ED4 and Kromp." />
          </div>
        </header>

        <section id="extended-morph" className="scroll-mt-28">
          <h2 className="text-3xl font-semibold">HERA-Morph</h2>
          <p className={`mt-3 max-w-3xl leading-relaxed ${muted}`}>
            Multitask morphological assessment of blastocyst expansion,
            inner cell mass and trophectoderm using complementary DINOv2
            and DINOv3 representations.
          </p>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className={card}>
              <h3 className="font-semibold">
                Held-out macro F1
              </h3>
              <Bars rows={[
                { label: 'Frozen encoders (F0)', value: 0.522851 },
                { label: 'Partial adaptation (F1)', value: 0.520667, color: teal },
                { label: 'LoRA adaptation (F2)', value: 0.529479 }
              ]} />
              <p className={`mt-5 text-sm ${muted}`}>
                Mean across five training seeds.
                Evaluation: 111 expert-annotated images.
              </p>
            </div>

            <div className={card}>
              <h3 className="font-semibold text-[#83c5b9]">
                Controlled adaptation study
              </h3>
              <p className="mt-5 text-4xl font-semibold">15 models</p>
              <p className={`mt-4 leading-relaxed ${muted}`}>
                Three encoder configurations evaluated across five seeds
                using frozen inference pipelines. Partial adaptation did
                not establish an overall improvement over the frozen baseline.
                Its macro F1 difference was -0.22 percentage points
                (95% CI: -4.48 to +4.06).
              </p>
            </div>
          </div>
        </section>

        <section id="extended-muse" className="scroll-mt-28">
          <h2 className="text-3xl font-semibold">HERA-MUSE</h2>
          <p className={`mt-3 max-w-3xl leading-relaxed ${muted}`}>
            Multidimensional uncertainty modeling to investigate whether
            computational signals can identify embryos on which expert
            embryologists are likely to disagree.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className={card}>
              <h3 className="font-semibold">Uncertainty signals</h3>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {[
                  ['3', 'Predictive'],
                  ['9', 'Representation'],
                  ['2', 'Spatial'],
                  ['8', 'Ensemble']
                ].map(([n, label]) => (
                  <div key={label} className="rounded-xl bg-white/5 p-4">
                    <p className="text-3xl text-[#b9a5d8]">{n}</p>
                    <p className={`mt-2 text-sm ${muted}`}>{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={card}>
              <h3 className="font-semibold">Held-out disagreement prediction</h3>
              <Bars rows={[
                { label: 'EXP: raw uncertainty', value: 0.646991 },
                { label: 'EXP: MUSE', value: 0.710648, color: teal },
                { label: 'ICM: raw uncertainty', value: 0.505564 },
                { label: 'ICM: MUSE', value: 0.472178, color: teal },
                { label: 'TE: raw uncertainty', value: 0.584615 },
                { label: 'TE: MUSE', value: 0.641026, color: teal }
              ]} />
              <p className={`mt-5 text-sm leading-relaxed ${muted}`}>
                AUROC. The prespecified ICM comparison did not improve.
                Expansion showed a promising secondary result.
                Predicting disagreement does not establish that the
                model can resolve it correctly.
              </p>
            </div>
          </div>
        </section>

        <section id="extended-clinical" className="scroll-mt-28">
          <h2 className="text-3xl font-semibold">HERA-Clinical</h2>
          <p className={`mt-3 max-w-3xl leading-relaxed ${muted}`}>
            Retrospective investigation of whether learned embryo-image
            representations provide additional predictive information
            beyond clinical variables and conventional Gardner grades.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Metric label="Final test images" value="150"
              detail="47 recorded live-birth outcomes." />
            <Metric label="Evaluated models" value="26"
              detail="Incremental-value and SSL downstream models." />
            <Metric label="Primary AUROC difference" value="+4.85 pp"
              detail="CatBoost image-enhanced model versus conventional baseline. Statistically inconclusive." />
          </div>

          <div className={`${card} mt-4`}>
            <h3 className="font-semibold">Overall held-out performance</h3>
            <Bars rows={[
              { label: 'Clinical + Gardner', value: 0.506507 },
              { label: 'Clinical + Gardner + AI image features', value: 0.555051, color: teal }
            ]} />
            <p className={`mt-5 text-sm leading-relaxed ${muted}`}>
              95% paired group-bootstrap confidence interval:
              -8.18 to +18.47 percentage points. Average precision and
              Brier score did not improve. Clinical benefit is not established.
            </p>
          </div>
        </section>

        <section id="extended-ssl" className="scroll-mt-28">
          <h2 className="text-3xl font-semibold">HERA-SSL</h2>
          <p className={`mt-3 max-w-3xl leading-relaxed ${muted}`}>
            Embryo-specific self-supervised representation learning using
            VICReg and parameter-efficient DINOv2 adaptation.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Metric label="Unlabeled training images" value="2,436"
              detail="1,701 ED4 and 735 Kromp images." />
            <Metric label="Training seeds" value="3"
              detail="20 epochs per seed." />
            <Metric label="Mean SSL training loss" value="12.74"
              detail="Decreased from 16.65 during training." />
          </div>

          <div className={`${card} mt-4`}>
            <h3 className="font-semibold">
              Clinical test AUROC - CatBoost
            </h3>
            <Bars rows={[
              { label: 'Clinical + Gardner', value: 0.506507 },
              { label: 'With original DINOv2 features', value: 0.461268 },
              { label: 'With SSL-adapted features', value: 0.450527, color: teal }
            ]} />
            <p className={`mt-5 text-sm ${muted}`}>
              Self-supervised training changed image representations,
              but did not demonstrate improved clinical prediction.
            </p>
          </div>
        </section>

        <section id="extended-beyond" className="scroll-mt-28">
          <div className="rounded-3xl border border-[#83c5b9]/30 bg-[#83c5b9]/5 p-6 md:p-10">
            <h2 className="text-3xl font-semibold text-[#83c5b9]">
              Beyond Consensus
            </h2>

            <p className={`mt-4 max-w-3xl leading-relaxed ${muted}`}>
              Can artificial intelligence provide complementary information
              when embryologists disagree? This exploratory analysis
              investigates whether image-derived features improve
              retrospective outcome discrimination in ambiguous embryos.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {clinicalGroups.map((item, i) => (
                <button
                  key={item.label}
                  onClick={() => setGroup(i)}
                  aria-pressed={group === i}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    group === i
                      ? 'border-[#83c5b9] bg-[#83c5b9]/15 text-[#83c5b9]'
                      : 'border-white/15 text-[#b8b1c4]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className={card}>
                <p className={`text-sm ${muted}`}>
                  {selected.n} images | {selected.births} live births
                </p>

                <p className="mt-4 text-5xl font-semibold text-[#83c5b9]">
                  +{((selected.ai - selected.baseline) * 100).toFixed(2)} pp
                </p>

                <p className={`mt-3 ${muted}`}>Observed AUROC difference</p>
                <Bars rows={[
                  { label: 'Conventional baseline', value: selected.baseline },
                  { label: 'AI-enhanced model', value: selected.ai, color: teal }
                ]} />
              </div>

              <div className={card}>
                <h3 className="text-xl font-semibold">
                  Interpretation
                </h3>
                <p className={`mt-4 leading-relaxed ${muted}`}>
                  {selected.detail}
                </p>
                <p className={`mt-4 leading-relaxed ${muted}`}>
                  These results motivate further investigation of AI-derived
                  information in ambiguous cases, rather than establishing
                  superiority over embryologists.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-semibold">
            Scientific limitations
          </h2>
          <ul className={`mt-5 list-disc space-y-3 pl-5 leading-relaxed ${muted}`}>
            <li>Patient-level independence could not be verified.</li>
            <li>Known development-set duplicate limitations remain.</li>
            <li>Expert-ambiguity outcome subgroups were small.</li>
            <li>Only five images were held out in both expert and clinical evaluations.</li>
            <li>Live birth depends on factors beyond embryo morphology.</li>
            <li>Independent clinical validation is required.</li>
          </ul>

          <div className={`${card} mt-8`}>
            <p className="text-sm leading-relaxed text-[#b8b1c4]">
              Research use only. The extended clinical experiments are
              retrospective and are not deployed as clinical prediction
              tools. The HERA Live Classifier remains a morphological
              research demonstration.
            </p>
          </div>
        </section>

      </div>
    </main>
  )
}
