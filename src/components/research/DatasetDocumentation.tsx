
export default function DatasetDocumentation() {
 return (
 <section className="rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-6">
 <h3 className="mb-4 text-xl font-semibold text-white">Dataset documentation</h3>
<div className="grid grid-cols-3 gap-2 text-center">{[['Training','1,708'],['Validation','366'],['Test','366']].map(([label,value]) => <div key={label} className="rounded-xl bg-[#171522] p-3"><p className="text-xl font-semibold text-[#b9a5d8]">{value}</p><p className="text-xs text-[#b8b1c4]">{label}</p></div>)}</div>
<p className="mt-4 text-sm leading-relaxed text-[#b8b1c4]">2,440 images across five morphology classes. Split seed: 42. No image-path overlap was recorded; patient-level independence remains unverified. Labels are morphology references, not clinical outcomes.</p>
<p className="mt-3 text-sm leading-relaxed text-[#b8b1c4]">Dataset citation and redistribution permissions must be confirmed before releasing source images.</p>
 </section>
 )
}

