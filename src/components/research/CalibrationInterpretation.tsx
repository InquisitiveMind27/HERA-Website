import { calibrationIntervals } from '../../data/calibrationData'
const domain = Math.max(0.001, ...calibrationIntervals.flatMap(m => [Math.abs(m.ci_lower_95), Math.abs(m.ci_upper_95), Math.abs(m.point_estimate)])) * 1.12
const x = (value: number) => 180 + value / domain * 150

export default function CalibrationInterpretation(){return <article className="rounded-2xl border border-white/10 bg-[#211e2d] p-6"><h3 className="text-xl text-white">Statistical evidence and interpretation</h3><p className="mt-3 text-sm text-[#b8b1c4]">Positive reductions favor calibration. The paired image-level bootstrap intervals below use 10,000 resamples.</p><div className="mt-6 space-y-4">
  <h4 className="text-sm font-semibold text-white">Calibration improvement analysis</h4>
  <p className="text-xs text-[#b8b1c4]">Common numerical scale across metrics. Positive reductions favor calibration; metric units differ.</p>
  {calibrationIntervals.map(m => (
    <div key={m.metric} className="rounded-xl border border-white/10 bg-[#171522] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium text-white">{m.metric.split('_')[0].toUpperCase()} reduction</span>
        <span className="text-sm tabular-nums text-[#83c5b9]">{m.point_estimate.toFixed(6)}</span>
      </div>
      <svg viewBox="0 0 360 76" className="mt-3 w-full" role="img" aria-label={`${m.metric}: estimate ${m.point_estimate.toFixed(6)}, 95% confidence interval ${m.ci_lower_95.toFixed(6)} to ${m.ci_upper_95.toFixed(6)}`}>
        <line x1={30} x2={330} y1={30} y2={30} stroke="#51495d" />
        <line x1={180} x2={180} y1={5} y2={51} stroke="#e7bb78" strokeDasharray="4 4" />
        <line x1={x(m.ci_lower_95)} x2={x(m.ci_upper_95)} y1={30} y2={30} stroke="#b9a5d8" strokeWidth={3} />
        {[m.ci_lower_95, m.ci_upper_95].map((v,i) => <line key={i} x1={x(v)} x2={x(v)} y1={22} y2={38} stroke="#b9a5d8" strokeWidth={2} />)}
        <circle cx={x(m.point_estimate)} cy={30} r={5} fill="#83c5b9" stroke="#171522" />
        <text x={30} y={67} textAnchor="middle" fill="#b8b1c4" fontSize={10}>{(-domain).toFixed(4)}</text>
        <text x={180} y={67} textAnchor="middle" fill="#e7bb78" fontSize={10}>0</text>
        <text x={330} y={67} textAnchor="middle" fill="#b8b1c4" fontSize={10}>{domain.toFixed(4)}</text>
      </svg>
      <p className="text-xs tabular-nums text-[#b8b1c4]">95% CI: [{m.ci_lower_95.toFixed(6)}, {m.ci_upper_95.toFixed(6)}]</p>
      <p className="mt-2 text-xs text-[#e7bb78]">{m.ci_lower_95 <= 0 && m.ci_upper_95 >= 0 ? 'Interval includes zero' : 'Interval excludes zero'}</p>
    </div>
  ))}
  <div className="flex flex-wrap gap-4 text-xs text-[#b8b1c4]">
    <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#83c5b9]" />Point estimate</span>
    <span className="flex items-center gap-2"><span className="h-0.5 w-6 bg-[#b9a5d8]" />95% confidence interval</span>
    <span className="flex items-center gap-2"><span className="w-6 border-t border-dashed border-[#e7bb78]" />Zero reduction</span>
  </div>
</div>
<div className="mt-5 overflow-x-auto"><table className="w-full min-w-[400px] text-left text-sm text-[#b8b1c4]"><thead><tr><th className="p-2">Reduction</th><th className="p-2">Estimate</th><th className="p-2">95% CI</th></tr></thead><tbody>{calibrationIntervals.map(m=><tr key={m.metric} className="border-t border-white/10"><td className="p-2 text-white">{m.metric.split('_')[0].toUpperCase()}</td><td className="p-2">{m.point_estimate.toFixed(6)}</td><td className="p-2">[{m.ci_lower_95.toFixed(6)}, {m.ci_upper_95.toFixed(6)}]</td></tr>)}</tbody></table></div><div className="mt-5 space-y-3 text-sm leading-relaxed text-[#b8b1c4]"><p className="text-[#e7bb78]">All three intervals include zero. Numerical improvements do not establish statistical superiority.</p><p>Temperature scaling adjusts logits before softmax. Positive temperature scaling preserves the predicted class while changing confidence.</p><p>ECE measures the count-weighted absolute confidence–accuracy gap across bins; MCE measures the largest populated-bin gap. NLL and Brier score evaluate probabilistic predictions.</p><p>Public calibration diagrams use merged confidence intervals to limit individual prediction disclosure. Reported ECE and bootstrap results retain their original experimental calculations. Original maximum calibration error is not displayed because it may disclose information from sparsely populated bins. Bin-based metrics depend on binning and sample size.</p><p>Calibration was fitted on validation data, not the held-out test set. Image-level resampling does not account for unverified patient-level dependence. Confidence is not a probability of implantation, pregnancy or live birth.</p></div></article>}
