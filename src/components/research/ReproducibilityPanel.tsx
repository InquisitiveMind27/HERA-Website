import { environments } from '../../data/documentationData'
export default function ReproducibilityPanel() {
 return (
 <section className="rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-6">
 <h3 className="mb-4 text-xl font-semibold text-white">Software and reproducibility</h3>
<p className="mb-4 text-sm leading-relaxed text-[#b8b1c4]">Recorded dependency lists are provided for inspection, not as a verified installation recipe. Core dependencies are mostly unpinned; encoder environments differ and include platform-specific CUDA packages.</p>
{environments.map(env => <details key={env.name} className="mb-3 rounded-xl border border-white/10 p-4"><summary className="cursor-pointer font-medium">{env.name} · {env.packages.length} dependencies</summary><pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap break-all rounded-lg bg-[#171522] p-3 text-xs text-[#b8b1c4]">{env.packages.join('\n')}</pre></details>)}
<p className="mt-4 text-sm leading-relaxed text-[#b8b1c4]">Documented methods and aggregate results support review. Exact independent replication requires authorized data, frozen weights, preprocessing artifacts and compatible environments; it has not been demonstrated here.</p>
 </section>
 )
}

