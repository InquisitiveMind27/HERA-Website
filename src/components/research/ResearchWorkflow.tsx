import { useState } from 'react'
import { workflow } from '../../data/documentationData'
export default function ResearchWorkflow() {
 const [active, setActive] = useState(0)
 return <section className="rounded-2xl border border-white/10 bg-[#211e2d] p-5 md:p-6">
 <h3 className="mb-4 text-xl font-semibold">Research workflow</h3>
 <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
 {workflow.map(([title], i) => <button key={title} type="button" aria-pressed={active === i} onClick={() => setActive(i)} className={`rounded-xl border p-4 text-left text-sm transition ${active === i ? 'border-[#b9a5d8] bg-[#30283e]' : 'border-white/10 hover:bg-white/5'}`}><span className="block text-xs text-[#b9a5d8]">STEP {i+1}</span>{title}</button>)}
 </div><div className="mt-4 rounded-xl bg-[#171522] p-5" aria-live="polite"><h4 className="font-semibold">{workflow[active][0]}</h4><p className="mt-2 text-sm leading-relaxed text-[#b8b1c4]">{workflow[active][1]}</p></div>
 </section>
}
