import { useState, useEffect, useRef } from 'react';
import { solveNewtonRaphson } from './utils/newtonRaphson';
import Header from './components/Header';
import SolverForm from './components/SolverForm';
import ConvergenceCard from './components/ConvergenceCard';
import FunctionGraph from './components/FunctionGraph';
import IterationTable from './components/IterationTable';
import Footer from './components/Footer';

function ResultsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading calculation results"
      className="space-y-6 animate-fade-up"
    >
      {/* Top Summary Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4 space-y-3"
          >
            <div className="h-3 w-28 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
            <div className="h-7 w-36 rounded-lg bg-slate-200/90 dark:bg-slate-800/90 animate-pulse" />
            {idx === 2 && (
              <div className="h-3 w-24 rounded-full bg-slate-100 dark:bg-slate-800/60 animate-pulse" />
            )}
          </div>
        ))}
      </div>

      {/* ConvergenceCard Skeleton */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-4 w-44 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
          <div className="h-6 w-24 rounded-full bg-emerald-500/10 dark:bg-emerald-400/10 animate-pulse" />
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div className="h-full w-2/3 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-12 rounded-xl bg-slate-100/90 dark:bg-slate-800/70 animate-pulse"
            />
          ))}
        </div>
      </div>

      {/* IterationTable Skeleton */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-5 space-y-3">
        <div className="h-4 w-36 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse mb-4" />
        {[0, 1, 2, 3, 4].map((row) => (
          <div
            key={row}
            style={{ animationDelay: `${row * 60}ms` }}
            className="grid grid-cols-5 gap-3 py-2 border-b border-slate-100 dark:border-slate-800/70 last:border-none"
          >
            <div className="h-4 rounded bg-slate-200/80 dark:bg-slate-800 animate-pulse" />
            <div className="h-4 rounded bg-slate-200/80 dark:bg-slate-800 animate-pulse" />
            <div className="h-4 rounded bg-slate-200/80 dark:bg-slate-800 animate-pulse" />
            <div className="h-4 rounded bg-slate-200/80 dark:bg-slate-800 animate-pulse" />
            <div className="h-4 rounded bg-slate-200/80 dark:bg-slate-800 animate-pulse" />
          </div>
        ))}
      </div>

      {/* FunctionGraph Skeleton */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-4 w-40 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
          <div className="h-7 w-28 rounded-lg bg-slate-100 dark:bg-slate-800 animate-pulse" />
        </div>
        <div className="h-64 w-full rounded-xl bg-slate-100 dark:bg-slate-800/70 flex items-end gap-2 p-4 animate-pulse">
          <div className="h-1/4 flex-1 rounded bg-slate-200/80 dark:bg-slate-700/70" />
          <div className="h-2/5 flex-1 rounded bg-slate-200/80 dark:bg-slate-700/70" />
          <div className="h-3/5 flex-1 rounded bg-slate-200/80 dark:bg-slate-700/70" />
          <div className="h-4/5 flex-1 rounded bg-slate-200/80 dark:bg-slate-700/70" />
          <div className="h-full flex-1 rounded bg-slate-200/80 dark:bg-slate-700/70" />
        </div>
      </div>
    </div>
  );
}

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
  const [isLoading, setIsLoading] = useState(false);
  const [calcRunId, setCalcRunId] = useState(0);

  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const runWithSkeleton = (payload) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setError('');
    setIsLoading(true);

    timerRef.current = setTimeout(() => {
      try {
        const output = solveNewtonRaphson(payload);
        setResult(output);
        setCalcRunId((prev) => prev + 1);
      } catch (err) {
        setResult(null);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }, 320);
  };

  const handleSelectSample = (sample) => {
    setEquation(sample.equation);
    setCustomDerivative(sample.customDerivative);
    setUseCustomDf(Boolean(sample.customDerivative));
    setInitialGuess(sample.initialGuess);
    setTolerance(sample.tolerance);
    setStoppingType(sample.stoppingType);
    setMaxIterations(sample.maxIterations);
    runWithSkeleton(sample);
  };

  const handleReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setEquation('');
    setCustomDerivative('');
    setUseCustomDf(false);
    setInitialGuess('');
    setTolerance('');
    setStoppingType('relative_error');
    setMaxIterations('');
    setResult(null);
    setError('');
    setIsLoading(false);
  };

  const handleSolve = (e) => {
    e.preventDefault();
    runWithSkeleton({
      equation,
      customDerivative: useCustomDf ? customDerivative : '',
      initialGuess,
      tolerance,
      stoppingType,
      maxIterations,
    });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-500 ease-out">
      {/* Ambient Background Glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="animate-ambient absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-400/15 dark:bg-emerald-500/10 blur-3xl transition-colors duration-700" />
        <div
          style={{ animationDelay: '3s' }}
          className="animate-ambient absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-teal-400/15 dark:bg-cyan-500/10 blur-3xl transition-colors duration-700"
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Form */}
            <div className="lg:col-span-5 xl:col-span-4 animate-spring-up">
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
                isLoading={isLoading}
              />
            </div>

            {/* Right Column: Skeleton -> Results / Empty State */}
            <section className="lg:col-span-7 xl:col-span-8 space-y-6">
              {isLoading && <ResultsSkeleton />}

              {!isLoading && !result && !error && (
                <div
                  style={{ animationDelay: '100ms' }}
                  className="animate-spring-up group bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-400/70 dark:hover:border-emerald-500/50 p-16 text-center text-slate-500 dark:text-slate-400 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5"
                >
                  <div className="relative w-14 h-14 mx-auto mb-4">
                    <div className="absolute inset-0 rounded-2xl bg-emerald-400/20 dark:bg-emerald-500/20 blur-md group-hover:scale-125 transition-transform duration-500" />
                    <div className="animate-float relative w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/90 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-xl flex items-center justify-center border border-emerald-200/80 dark:border-emerald-800/80 shadow-sm group-hover:scale-105 transition-transform duration-300">
                      f(x)
                    </div>
                  </div>
                  <p className="font-semibold text-base text-slate-800 dark:text-slate-200 transition-colors">
                    No Calculation Yet
                  </p>
                  <p className="text-sm mt-1.5 max-w-md mx-auto leading-relaxed">
                    Enter your function{' '}
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">f(x)</span>,
                    initial guess{' '}
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">x₀</span>,
                    terminating condition{' '}
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">εₐ</span>, and
                    max iterations on the left—or select a preset to begin.
                  </p>
                </div>
              )}

              {!isLoading && result && (
                <div key={calcRunId} className="space-y-6">
                  {/* Top Summary Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div
                      style={{ animationDelay: '0ms' }}
                      className="animate-spring-up group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/60 dark:hover:border-emerald-500/40 shadow-sm hover:shadow-md hover:shadow-emerald-500/5 hover:-translate-y-1 transition-all duration-300 p-4"
                    >
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Approximated Root (x)
                      </span>
                      <div className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1 truncate group-hover:tracking-wide transition-all duration-300">
                        {result.root.toFixed(precision)}
                      </div>
                    </div>

                    <div
                      style={{ animationDelay: '75ms' }}
                      className="animate-spring-up group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-4"
                    >
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Iterations Executed
                      </span>
                      <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
                        {result.iterations.length}{' '}
                        <span className="text-xs font-normal text-slate-400">
                          / {maxIterations}
                        </span>
                      </div>
                    </div>

                    <div
                      style={{ animationDelay: '150ms' }}
                      className="animate-spring-up group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 p-4"
                    >
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Solver Status
                      </span>
                      <div className="mt-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold transition-transform duration-300 group-hover:scale-105 ${
                            result.converged
                              ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                              : 'bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                          }`}
                        >
                          <span className="relative flex h-2 w-2">
                            <span
                              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                                result.converged ? 'bg-emerald-400' : 'bg-amber-400'
                              }`}
                            />
                            <span
                              className={`relative inline-flex rounded-full h-2 w-2 ${
                                result.converged ? 'bg-emerald-500' : 'bg-amber-500'
                              }`}
                            />
                          </span>
                          {result.converged ? 'Converged' : 'Max Iter Reached'}
                        </span>
                      </div>
                      <p
                        className="text-[11px] text-slate-400 mt-1 truncate"
                        title={result.stopReason}
                      >
                        {result.stopReason}
                      </p>
                    </div>
                  </div>

                  {/* Staggered Child Sections */}
                  <div
                    style={{ animationDelay: '220ms' }}
                    className="animate-spring-up transition-transform duration-300"
                  >
                    <ConvergenceCard result={result} precision={precision} />
                  </div>

                  <div
                    style={{ animationDelay: '300ms' }}
                    className="animate-spring-up transition-transform duration-300"
                  >
                    <IterationTable
                      iterations={result.iterations}
                      converged={result.converged}
                      precision={precision}
                    />
                  </div>

                  <div
                    style={{ animationDelay: '380ms' }}
                    className="animate-spring-up transition-transform duration-300"
                  >
                    <FunctionGraph
                      evaluateAt={result.evaluateAt}
                      root={result.root}
                      initialGuess={Number(initialGuess)}
                      iterations={result.iterations}
                      precision={precision}
                      darkMode={darkMode}
                    />
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}