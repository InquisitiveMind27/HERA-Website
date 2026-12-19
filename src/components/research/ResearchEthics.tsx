
export default function ResearchEthics() {
 return (
 <section className="rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-6">
 <h3 className="mb-4 text-xl font-semibold text-white">Research ethics and responsible use</h3>
<div className="space-y-3">{['Research use only; no autonomous clinical decision-making or embryo selection.','Morphology classification is not a prediction of implantation, pregnancy or live birth.','Patient-level independence and external clinical validity remain unverified.','Selective accuracy applies only to retained images; class-specific performance varies.','Calibration improvements were numerically favorable but statistically inconclusive.','Do not redistribute embryo images or individual records without confirmed authorization.'].map(item => <p key={item} className="rounded-lg bg-[#171522] p-3 text-sm leading-relaxed text-[#b8b1c4]">{item}</p>)}</div>
 </section>
 )
}

