export default function ConvergenceCard({ result, precision }) {
  const {
    equationString,
    derivativeString,
    secondDerivativeString,
    isCustomDerivative,
    convergenceTest,
  } = result;

  const ratioFormatted = Number.isFinite(convergenceTest.ratio)
    ? convergenceTest.ratio.toFixed(precision)
    : '∞';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-5 animate-fade-up">
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Function Derivatives &amp; Initial Guess Convergence Test
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Analytical derivatives and fixed-point convergence check at{' '}
          <span className="font-mono">x₀ = {convergenceTest.x0.toFixed(precision)}</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Original Function f(x)
            </span>
            <p className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-100 mt-1 truncate" title={equationString}>
              {equationString}
            </p>
          </div>

          <div className="bg-emerald-50/50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/80 rounded-xl p-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              {isCustomDerivative ? "Custom 1st Derivative f'(x)" : "1st Derivative f'(x)"}
            </span>
            <p className="font-mono text-sm font-semibold text-emerald-950 dark:text-emerald-200 mt-1 truncate" title={derivativeString}>
              {derivativeString}
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              2nd Derivative f&apos;&apos;(x)
            </span>
            <p className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-100 mt-1 truncate" title={secondDerivativeString}>
              {secondDerivativeString}
            </p>
          </div>
        </div>
      </div>

      <div
        className={`rounded-xl border p-4 ${
          convergenceTest.guaranteed
            ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100'
            : 'bg-amber-50/70 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/80 text-amber-950 dark:text-amber-100'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                convergenceTest.guaranteed ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
              }`}
            >
              {convergenceTest.guaranteed ? 'PASS: Guaranteed Convergence' : 'CAUTION: Criterion ≥ 1'}
            </span>
            <span className="text-xs font-mono font-semibold">
              Test: |g′(x₀)| = |f(x₀)·f″(x₀) / [f′(x₀)]²| &lt; 1
            </span>
          </div>
        </div>

        <p className="text-xs leading-relaxed mb-3">
          {Number.isFinite(convergenceTest.ratio)
            ? convergenceTest.guaranteed
              ? `|g'(x₀)| = ${ratioFormatted} < 1 — Sufficient condition satisfied; local quadratic convergence is guaranteed.`
              : `|g'(x₀)| = ${ratioFormatted} ≥ 1 — Sufficient condition not met at x₀; may converge slowly, oscillate, or diverge.`
            : convergenceTest.message}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-black/10 dark:border-white/10 font-mono text-xs">
          <div>
            <span className="text-slate-500 dark:text-slate-400 block font-sans text-[11px]">f(x₀)</span>
            <span className="font-semibold">{convergenceTest.fx0.toFixed(precision)}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block font-sans text-[11px]">f′(x₀)</span>
            <span className="font-semibold">{convergenceTest.dfx0.toFixed(precision)}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block font-sans text-[11px]">f″(x₀)</span>
            <span className="font-semibold">{convergenceTest.d2fx0.toFixed(precision)}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 block font-sans text-[11px]">|g′(x₀)| Ratio</span>
            <span className="font-bold">{ratioFormatted}</span>
          </div>
        </div>
      </div>
    </div>
  );
}