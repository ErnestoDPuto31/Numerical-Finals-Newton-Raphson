export default function Header({ darkMode, setDarkMode }) {
  return (
    <header className="sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-emerald-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src="/newtonraphsonlogo.png"
            alt="App Logo"
            className="w-9 h-9 rounded-xl object-cover shadow-sm"
          />

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-none">
              Newton-Raphson Calculator
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Newton-Raphson Root-Finding &amp; Convergence Analyzer
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-emerald-50/80 dark:bg-emerald-950/60 px-3.5 py-1.5 rounded-full border border-emerald-200/70 dark:border-emerald-800/70 text-xs font-mono text-emerald-900 dark:text-emerald-200">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Formula:</span>
            <span>xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)</span>
          </div>

          {/* Dark Mode Toggle Button */}
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark mode"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition cursor-pointer"
          >
            {darkMode ? (
              <>
                <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span>Light</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}