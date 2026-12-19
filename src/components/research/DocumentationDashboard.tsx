import ResearchWorkflow from './ResearchWorkflow'
import DatasetDocumentation from './DatasetDocumentation'
import ExperimentalProtocol from './ExperimentalProtocol'
import ReproducibilityPanel from './ReproducibilityPanel'
import ResearchRepository from './ResearchRepository'
import ScientificReferences from './ScientificReferences'
import ResearchEthics from './ResearchEthics'
export default function DocumentationDashboard() {
 return <section id="documentation" className="scroll-mt-28 space-y-6">
 <header><p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#b9a5d8]">10 · Research documentation</p><h2 className="text-3xl font-semibold text-white">Documentation and reproducibility</h2><p className="mt-3 max-w-3xl leading-relaxed text-[#b8b1c4]">Trace the experimental workflow, inspect recorded software environments and understand the boundaries of the available scientific evidence.</p></header>
 <ResearchWorkflow />
 <div className="grid gap-4 lg:grid-cols-2"><DatasetDocumentation /><ExperimentalProtocol /></div>
 <ReproducibilityPanel />
 <div className="grid gap-4 lg:grid-cols-2"><ResearchRepository /><ScientificReferences /></div>
 <ResearchEthics />
 </section>
}
