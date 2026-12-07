import { useState } from 'react';

export default function IterationTable({ iterations, converged, precision }) {
  const [showAllSteps, setShowAllSteps] = useState(true);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 1. Summary Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Iteration Summary Table</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              All numerical values formatted to {precision} decimal places
            </p>
          </div>
          <span className="text-xs font-mono bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-md font-semibold">
            {iterations.length} {iterations.length === 1 ? 'Iteration' : 'Iterations'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right border-collapse">
            <thead>
              <tr className="bg-slate-50/90 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3.5 px-4 text-center font-semibold">n</th>
                <th className="py-3.5 px-4 font-semibold">xₙ</th>
                <th className="py-3.5 px-4 font-semibold">f(xₙ)</th>
                <th className="py-3.5 px-4 font-semibold">f′(xₙ)</th>
                <th className="py-3.5 px-4 font-semibold">xₙ₊₁</th>
                <th className="py-3.5 px-4 font-semibold">εₐ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-xs sm:text-sm">
              {iterations.map((row, idx) => {
                const isFinal = idx === iterations.length - 1 && converged;
                return (
                  <tr
                    key={row.iteration}
                    className={`transition-colors ${
                      isFinal
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/40'
                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3 px-4 text-center font-sans font-semibold text-slate-600 dark:text-slate-300">
                      {row.iteration}
                    </td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-200">{row.xCurrent.toFixed(precision)}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{row.fx.toFixed(precision)}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{row.dfx.toFixed(precision)}</td>
                    <td className="py-3 px-4 font-bold text-emerald-700 dark:text-emerald-400">
                      {row.xNext.toFixed(precision)}
                    </td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-200">
                      {row.approxRelativeError.toFixed(precision)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Step-by-Step Mathematical Solution per Iteration */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Step-by-Step Solution Breakdown</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Complete substitution &amp; arithmetic for every iteration ({precision} decimal places)
            </p>
          </div>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowAllSteps((prev) => !prev)}
            className="px-3 py-1.5 text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/80 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-lg transition cursor-pointer"
          >
            {showAllSteps ? 'Collapse Steps' : 'Expand All Steps'}
          </button>
        </div>

        {showAllSteps && (
          <div className="space-y-4">
            {iterations.map((row) => {
              const x0Str = row.xCurrent.toFixed(precision);
              const fxStr = row.fx.toFixed(precision);
              const dfxStr = row.dfx.toFixed(precision);
              const quotStr = row.quotient.toFixed(precision);
              const x1Str = row.xNext.toFixed(precision);
              const eaStr = row.approxRelativeError.toFixed(precision);

              return (
                <div
                  key={row.iteration}
                  className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800 pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      Iteration {row.iteration} (n = {row.iteration - 1})
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      x_{row.iteration - 1} = {x0Str} → x_{row.iteration} = {x1Str}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs text-slate-700 dark:text-slate-300">
                    <div className="bg-white dark:bg-slate-900 rounded-lg p-3 border border-slate-200/70 dark:border-slate-800 space-y-1">
                      <span className="font-sans text-[11px] font-semibold text-slate-400 uppercase block">
                        Step 1: Evaluate Function &amp; Derivative
                      </span>
                      <div>
                        f({x0Str}) = <span className="font-semibold text-slate-900 dark:text-white">{fxStr}</span>
                      </div>
                      <div>
                        f′({x0Str}) = <span className="font-semibold text-slate-900 dark:text-white">{dfxStr}</span>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 rounded-lg p-3 border border-slate-200/70 dark:border-slate-800 space-y-1">
                      <span className="font-sans text-[11px] font-semibold text-slate-400 uppercase block">
                        Step 2: Apply Newton-Raphson Formula
                      </span>
                      <div>
                        x_{row.iteration} = {x0Str} − ({fxStr} / {dfxStr})
                      </div>
                      <div>
                        x_{row.iteration} = {x0Str} − ({quotStr}) ={' '}
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">{x1Str}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-lg p-3 border border-slate-200/70 dark:border-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-sans text-[11px] font-semibold text-slate-400 uppercase block mb-1">
                      Step 3: Approximate Relative Error (εₐ)
                    </span>
                    <div>
                      εₐ = |({x1Str} − {x0Str}) / {x1Str}| ={' '}
                      <span className="font-bold text-slate-900 dark:text-white">{eaStr}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}