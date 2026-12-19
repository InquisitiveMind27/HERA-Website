
export default function ExperimentalProtocol() {
 return (
 <section className="rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-6">
 <h3 className="mb-4 text-xl font-semibold text-white">Experimental protocol</h3>
<div className="space-y-3">{[
['Localization','100 training images, 20 per class; mean retained area 72.62%. Preliminary AI-assisted visual review, not expert segmentation validation.'],
['Model development','Nine architecture and methodology studies; 220 run records, including recurring baselines.'],
['Calibration and deferral','Validation-fitted settings applied without test refitting. Validation reuse limits independence of development estimates.'],
['Explanation evaluation','25 validation images and 50 paired image-branch deletion evaluations; sensitivity is not biological causality.'],
['Statistical evaluation','10,000 paired image-level resamples, seed 2026, 95% percentile intervals conditional on the frozen model.']
].map(([title,detail]) => <details key={title} className="rounded-xl border border-white/10 p-4"><summary className="cursor-pointer font-medium">{title}</summary><p className="mt-3 text-sm leading-relaxed text-[#b8b1c4]">{detail}</p></details>)}</div>
 </section>
 )
}

