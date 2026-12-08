import { useState, useEffect } from 'react';
import { solveNewtonRaphson } from './utils/newtonRaphson';
import Header from './components/Header';
import SolverForm from './components/SolverForm';
import ConvergenceCard from './components/ConvergenceCard';
import FunctionGraph from './components/FunctionGraph';
import IterationTable from './components/IterationTable';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('nr-theme') === 'dark');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('nr-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('nr-theme', 'light');
    }
  }, [darkMode]);

  const [equation, setEquation] = useState('');
  const [useCustomDf, setUseCustomDf] = useState(false);
  const [customDerivative, setCustomDerivative] = useState('');
  const [initialGuess, setInitialGuess] = useState('');
  const [tolerance, setTolerance] = useState('');
  const [stoppingType, setStoppingType] = useState('relative_error');
  const [maxIterations, setMaxIterations] = useState('');
  const [precision, setPrecision] = useState(6);

  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSelectSample = (sample) => {
    setEquation(sample.equation);
    setCustomDerivative(sample.customDerivative);
    setUseCustomDf(Boolean(sample.customDerivative));
    setInitialGuess(sample.initialGuess);
    setTolerance(sample.tolerance);
    setStoppingType(sample.stoppingType);
    setMaxIterations(sample.maxIterations);
    setError('');
    try {
      setResult(solveNewtonRaphson(sample));
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  };

  const handleReset = () => {
    setEquation('');
    setCustomDerivative('');
    setUseCustomDf(false);
    setInitialGuess('');
    setTolerance('');
    setStoppingType('relative_error');
    setMaxIterations('');
    setResult(null);
    setError('');
  };

  const handleSolve = (e) => {
    e.preventDefault();
    setError('');
    try {
      const output = solveNewtonRaphson({
        equation,
        customDerivative: useCustomDf ? customDerivative : '',
        initialGuess,
        tolerance,
        stoppingType,
        maxIterations,
      });
      setResult(output);
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <SolverForm
            equation={equation}
            setEquation={setEquation}
            useCustomDf={useCustomDf}
            setUseCustomDf={setUseCustomDf}
            customDerivative={customDerivative}
            setCustomDerivative={setCustomDerivative}
            initialGuess={initialGuess}
            setInitialGuess={setInitialGuess}
            tolerance={tolerance}
            setTolerance={setTolerance}
            stoppingType={stoppingType}
            setStoppingType={setStoppingType}
            maxIterations={maxIterations}
            setMaxIterations={setMaxIterations}
            precision={precision}
            setPrecision={setPrecision}
            onSolve={handleSolve}
            onSelectSample={handleSelectSample}
            onReset={handleReset}
            error={error}
          />

          <section className="lg:col-span-7 xl:col-span-8 space-y-6">
            {!result && !error && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-16 text-center text-slate-500 dark:text-slate-400">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-xl flex items-center justify-center mx-auto mb-3 border border-emerald-200/70 dark:border-emerald-800/70">
                  f(x)
                </div>
                <p className="font-semibold text-base text-slate-800 dark:text-slate-200">
                  No Calculation Yet
                </p>
                <p className="text-sm mt-1.5 max-w-md mx-auto">
                  Enter your function <span className="font-mono text-emerald-600 dark:text-emerald-400">f(x)</span>, initial guess{' '}
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">x₀</span>, terminating condition{' '}
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">εₐ</span>, and max iterations on the left—or select a preset to begin.
                </p>
              </div>
            )}

            {result && (
              <>
                {/* Top Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-up">
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Approximated Root (x)
                    </span>
                    <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 truncate">
                      {result.root.toFixed(precision)}
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Iterations Executed
                    </span>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                      {result.iterations.length}{' '}
                      <span className="text-xs font-normal text-slate-400">/ {maxIterations}</span>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Solver Status
                    </span>
                    <div className="mt-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          result.converged
                            ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            result.converged ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                        ></span>
                        {result.converged ? 'Converged' : 'Max Iter Reached'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 truncate" title={result.stopReason}>
                      {result.stopReason}
                    </p>
                  </div>
                </div>
                <ConvergenceCard result={result} precision={precision} />

                <IterationTable
                  iterations={result.iterations}
                  converged={result.converged}
                  precision={precision}
                />
                <FunctionGraph
                  evaluateAt={result.evaluateAt}
                  root={result.root}
                  initialGuess={Number(initialGuess)}
                  iterations={result.iterations}
                  precision={precision}
                  darkMode={darkMode}
                />
              </>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}