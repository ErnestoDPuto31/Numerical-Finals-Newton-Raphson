import { useState } from 'react';

export default function IterationTable({ iterations, converged, precision }) {
  const [showAllSteps, setShowAllSteps] = useState(true);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Summary Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900">Iteration Summary Table</h3>
            <p className="text-xs text-slate-500">
              All numerical values formatted to {precision} decimal places
            </p>
          </div>
          <span className="text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-md font-semibold">
            {iterations.length} {iterations.length === 1 ? 'Iteration' : 'Iterations'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right border-collapse">
            <thead>
              <tr className="bg-slate-50/90 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4 text-center font-semibold">n</th>
                <th className="py-3.5 px-4 font-semibold">xₙ</th>
                <th className="py-3.5 px-4 font-semibold">f(xₙ)</th>
                <th className="py-3.5 px-4 font-semibold">f′(xₙ)</th>
                <th className="py-3.5 px-4 font-semibold">xₙ₊₁</th>
                <th className="py-3.5 px-4 font-semibold">εₐ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-xs sm:text-sm">
              {iterations.map((row, idx) => {
                const isFinal = idx === iterations.length - 1 && converged;
                return (
                  <tr
                    key={row.iteration}
                    className={`transition-colors ${
                      isFinal ? 'bg-emerald-50/60' : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <td className="py-3 px-4 text-center font-sans font-semibold text-slate-600">
                      {row.iteration}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{row.xCurrent.toFixed(precision)}</td>
                    <td className="py-3 px-4 text-slate-600">{row.fx.toFixed(precision)}</td>
                    <td className="py-3 px-4 text-slate-600">{row.dfx.toFixed(precision)}</td>
                    <td className="py-3 px-4 font-bold text-emerald-700">
                      {row.xNext.toFixed(precision)}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {row.approxRelativeError.toFixed(precision)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Step-by-Step Mathematical Solution per Iteration */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Step-by-Step Solution Breakdown</h3>
            <p className="text-xs text-slate-500">
              Complete substitution &amp; arithmetic for every iteration ({precision} decimal places)
            </p>
          </div>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowAllSteps((prev) => !prev)}
            className="px-3 py-1.5 text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg transition cursor-pointer"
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
                  className="rounded-xl border border-slate-200/90 bg-slate-50/60 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      Iteration {row.iteration} (n = {row.iteration - 1})
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      x_{row.iteration - 1} = {x0Str} → x_{row.iteration} = {x1Str}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs text-slate-700">
                    {/*  Evaluate f(xn) and f'(xn) */}
                    <div className="bg-white rounded-lg p-3 border border-slate-200/70 space-y-1">
                      <span className="font-sans text-[11px] font-semibold text-slate-400 uppercase block">
                        Step 1: Evaluate Function &amp; Derivative
                      </span>
                      <div>
                        f({x0Str}) = <span className="font-semibold text-slate-900">{fxStr}</span>
                      </div>
                      <div>
                        f′({x0Str}) = <span className="font-semibold text-slate-900">{dfxStr}</span>
                      </div>
                    </div>

                    {/* Newton-Raphson Formula */}
                    <div className="bg-white rounded-lg p-3 border border-slate-200/70 space-y-1">
                      <span className="font-sans text-[11px] font-semibold text-slate-400 uppercase block">
                        Step 2: Apply Newton-Raphson Formula
                      </span>
                      <div>
                        x_{row.iteration} = {x0Str} − ({fxStr} / {dfxStr})
                      </div>
                      <div>
                        x_{row.iteration} = {x0Str} − ({quotStr}) ={' '}
                        <span className="font-bold text-emerald-700">{x1Str}</span>
                      </div>
                    </div>
                  </div>

                  {/* Approximate Relative Error */}
                  <div className="bg-white rounded-lg p-3 border border-slate-200/70 font-mono text-xs text-slate-700">
                    <span className="font-sans text-[11px] font-semibold text-slate-400 uppercase block mb-1">
                      Step 3: Approximate Relative Error (εₐ)
                    </span>
                    <div>
                      εₐ = |({x1Str} − {x0Str}) / {x1Str}| ={' '}
                      <span className="font-bold text-slate-900">{eaStr}</span>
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