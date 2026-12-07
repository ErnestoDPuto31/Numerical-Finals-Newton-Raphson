import { useRef } from 'react';
import { SAMPLE_PROBLEMS } from '../utils/newtonRaphson';

const MATH_TOKENS = [
  { label: 'x²', insert: 'x^2' },
  { label: 'x³', insert: 'x^3' },
  { label: 'sin(x)', insert: 'sin(x)' },
  { label: 'cos(x)', insert: 'cos(x)' },
  { label: 'e⁻ˣ', insert: 'e^(-x)' },
  { label: 'ln(x)', insert: 'log(x)' },
  { label: '√x', insert: 'sqrt(x)' },
];

const PRECISION_OPTIONS = [2, 4, 6, 8, 10];

export default function SolverForm({
  equation,
  setEquation,
  useCustomDf,
  setUseCustomDf,
  customDerivative,
  setCustomDerivative,
  initialGuess,
  setInitialGuess,
  tolerance,
  setTolerance,
  stoppingType,
  setStoppingType,
  maxIterations,
  setMaxIterations,
  precision,
  setPrecision,
  onSolve,
  onSelectSample,
  onReset,
  error,
}) {
  const inputRef = useRef(null);

  const insertToken = (token) => {
    const el = inputRef.current;
    if (!el) {
      setEquation((prev) => prev + token);
      return;
    }
    const start = el.selectionStart ?? equation.length;
    const end = el.selectionEnd ?? equation.length;
    const updated = equation.slice(0, start) + token + equation.slice(end);
    setEquation(updated);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + token.length, start + token.length);
    }, 0);
  };

  return (
    <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 space-y-5">
      {/* Quick Presets Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Sample Presets
          </span>
          <button
            type="button"
            tabIndex={-1}
            onClick={onReset}
            className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition cursor-pointer"
          >
            Clear All
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_PROBLEMS.map((sample) => (
            <button
              key={sample.name}
              type="button"
              tabIndex={-1}
              onClick={() => onSelectSample(sample)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer border ${
                equation === sample.equation
                  ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 font-semibold'
                  : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-emerald-50/50 dark:hover:bg-slate-800'
              }`}
            >
              {sample.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Parameter Form */}
      <form
        onSubmit={onSolve}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-5"
      >
        {/* 1. Function f(x) */}
        <div>
          <label htmlFor="equation" className="block text-sm font-semibold text-slate-800 dark:text-slate-100 mb-1.5">
            1. Function <span className="font-mono text-emerald-600 dark:text-emerald-400">f(x) = 0</span>
          </label>
          <input
            ref={inputRef}
            id="equation"
            tabIndex={1}
            type="text"
            value={equation}
            onChange={(e) => setEquation(e.target.value)}
            placeholder="e.g., x^3 - 2*x - 5"
            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 rounded-xl font-mono text-sm text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />

          <div className="flex flex-wrap gap-1.5 mt-2">
            {MATH_TOKENS.map((tok) => (
              <button
                key={tok.label}
                type="button"
                tabIndex={-1}
                onClick={() => insertToken(tok.insert)}
                className="px-2 py-1 text-xs font-mono bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/70 hover:text-emerald-700 dark:hover:text-emerald-300 text-slate-600 dark:text-slate-300 rounded-md border border-slate-200/80 dark:border-slate-700 transition cursor-pointer"
              >
                {tok.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Optional Custom Derivative */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <label className="flex items-center justify-between cursor-pointer select-none">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Override auto-derivative <span className="font-mono">f′(x)</span> manually
            </span>
            <input
              type="checkbox"
              tabIndex={2}
              checked={useCustomDf}
              onChange={(e) => setUseCustomDf(e.target.checked)}
              className="rounded border-slate-300 dark:border-slate-600 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
            />
          </label>

          {useCustomDf && (
            <div className="mt-2.5 animate-fade-up">
              <input
                type="text"
                tabIndex={3}
                value={customDerivative}
                onChange={(e) => setCustomDerivative(e.target.value)}
                placeholder="e.g., 3*x^2 - 2"
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 rounded-xl font-mono text-sm text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
              />
            </div>
          )}
        </div>

        {/* 3. Initial Guess x0 */}
        <div>
          <label htmlFor="initialGuess" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            2. Initial Guess (<span className="font-mono text-emerald-700 dark:text-emerald-400">x₀</span>)
          </label>
          <input
            id="initialGuess"
            tabIndex={4}
            type="number"
            step="any"
            value={initialGuess}
            onChange={(e) => setInitialGuess(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 rounded-xl font-mono text-sm text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />
        </div>

        {/* 4. Terminating Condition Ea */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="tolerance" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              3. Terminating Condition (<span className="font-mono text-emerald-700 dark:text-emerald-400">εₐ</span>)
            </label>
            <select
              tabIndex={6}
              value={stoppingType}
              onChange={(e) => setStoppingType(e.target.value)}
              aria-label="Stopping criterion type"
              className="text-xs bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 rounded-lg px-2 py-1 text-emerald-800 dark:text-emerald-300 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              <option value="relative_error">Rel. Error εₐ (Decimal)</option>
              <option value="residual">Residual |f(x)|</option>
            </select>
          </div>
          <input
            id="tolerance"
            tabIndex={5}
            type="number"
            step="any"
            value={tolerance}
            onChange={(e) => setTolerance(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 rounded-xl font-mono text-sm text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />
        </div>

        {/* 5. Max Iterations */}
        <div>
          <label htmlFor="maxIterations" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            4. Maximum Iterations
          </label>
          <input
            id="maxIterations"
            tabIndex={7}
            type="number"
            min="1"
            max="500"
            value={maxIterations}
            onChange={(e) => setMaxIterations(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700 rounded-xl font-mono text-sm text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          />
        </div>

        {/* 6. Decimal Precision Level (2, 4, 6, 8, 10) */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">5. Decimal Places</span>
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200/80 dark:border-slate-700">
            {PRECISION_OPTIONS.map((digits) => (
              <button
                key={digits}
                type="button"
                tabIndex={-1}
                onClick={() => setPrecision(digits)}
                className={`px-2.5 py-1 text-xs font-mono rounded-lg transition cursor-pointer ${
                  precision === digits
                    ? 'bg-emerald-600 text-white font-bold shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {digits}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          tabIndex={8}
          className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-semibold text-sm rounded-xl shadow-sm shadow-emerald-200 dark:shadow-none transition-all cursor-pointer"
        >
          Compute Root &amp; Step-by-Step Solution
        </button>

        {error && (
          <div
            role="alert"
            className="p-3.5 bg-rose-50 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 rounded-xl text-xs leading-relaxed animate-fade-up"
          >
            <span className="font-bold block mb-0.5">Solver Halted</span>
            {error}
          </div>
        )}
      </form>
    </aside>
  );
}