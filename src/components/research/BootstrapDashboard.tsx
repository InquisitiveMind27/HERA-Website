import BootstrapMetrics from './BootstrapMetrics'
import ConfidenceIntervalExplorer from './ConfidenceIntervalExplorer'
import StatisticalImprovementAnalysis from './StatisticalImprovementAnalysis'
import BootstrapMethodology from './BootstrapMethodology'
import BootstrapResultsTable from './BootstrapResultsTable'
import StatisticalInterpretation from './StatisticalInterpretation'
export default function BootstrapDashboard(){return <section id="bootstrap" className="scroll-mt-28 space-y-6"><header><p className="text-sm font-semibold tracking-widest text-[#b9a5d8]">09 / STATISTICAL EVIDENCE</p><h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">Beyond point estimates.</h2><p className="mt-3 text-[#b8b1c4]">Bootstrap sampling uncertainty for the frozen HERA model on the held-out test set.</p></header><BootstrapMetrics/><ConfidenceIntervalExplorer/><StatisticalImprovementAnalysis/><BootstrapMethodology/><BootstrapResultsTable/><StatisticalInterpretation/></section>}