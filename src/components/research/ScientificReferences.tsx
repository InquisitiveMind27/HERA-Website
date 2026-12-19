
export default function ScientificReferences() {
 return (
 <section className="rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-6">
 <h3 className="mb-4 text-xl font-semibold text-white">Scientific references and methods</h3>
<p className="mb-4 text-sm leading-relaxed text-[#b8b1c4]">Method resources for the encoders and comparative architecture. These are upstream project links, not a complete manuscript bibliography.</p><div className="space-y-3">{[['DINOv3','https://github.com/facebookresearch/dinov3'],['DINOv2','https://github.com/facebookresearch/dinov2'],['MambaVision','https://github.com/NVlabs/MambaVision']].map(([name,url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-white/10 p-3 text-sm text-[#b9a5d8] hover:bg-white/5">{name} — upstream project ↗</a>)}</div><p className="mt-4 text-sm leading-relaxed text-[#b8b1c4]">Internal evidence: master research summary, key findings, figure captions and recorded dependency lists. Formal dataset attribution and manuscript bibliography remain to be verified.</p>
 </section>
 )
}

