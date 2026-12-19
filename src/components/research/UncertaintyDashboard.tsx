import SelectiveMetrics from './SelectiveMetrics'
import PredictionDecisionFlow from './PredictionDecisionFlow'
import RiskCoverageExplorer from './RiskCoverageExplorer'
import SevereErrorAnalysis from './SevereErrorAnalysis'
import SelectiveClassPerformance from './SelectiveClassPerformance'
import UncertaintyInterpretation from './UncertaintyInterpretation'
export default function UncertaintyDashboard(){return <section id="uncertainty" className="scroll-mt-28 space-y-6"><header><p className="text-sm tracking-widest text-[#b9a5d8]">07 / UNCERTAINTY-AWARE CLASSIFICATION</p><h2 className="mt-3 text-3xl font-semibold">Intelligence that recognizes uncertainty.</h2><p className="mt-3 text-[#b8b1c4]">Frozen selective classification on 366 held-out test images.</p></header><SelectiveMetrics/><PredictionDecisionFlow/><RiskCoverageExplorer/><SevereErrorAnalysis/><SelectiveClassPerformance/><UncertaintyInterpretation/></section>}
