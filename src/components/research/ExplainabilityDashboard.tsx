import ExplainabilityMetrics from './ExplainabilityMetrics'
import OcclusionMethodology from './OcclusionMethodology'
import BranchSensitivityExplorer from './BranchSensitivityExplorer'
import DeletionCurveExplorer from './DeletionCurveExplorer'
import DeletionFaithfulnessAnalysis from './DeletionFaithfulnessAnalysis'
import ExplainabilityInterpretation from './ExplainabilityInterpretation'
export default function ExplainabilityDashboard(){return <section id="explainability" className="scroll-mt-28 space-y-6"><p className="text-sm tracking-widest text-[#b9a5d8]">08 / EXPLAINABILITY AND FAITHFULNESS</p><h2 className="text-3xl font-semibold">Understanding what drives HERA's predictions.</h2><p className="text-[#b8b1c4]">Controlled validation-stage perturbation experiments, separate from held-out test evaluation.</p><ExplainabilityMetrics/><OcclusionMethodology/><BranchSensitivityExplorer/><DeletionCurveExplorer/><DeletionFaithfulnessAnalysis/><ExplainabilityInterpretation/></section>}
