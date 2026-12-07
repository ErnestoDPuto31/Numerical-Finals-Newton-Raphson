export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/newtonraphsonlogo.png"
            alt="App Logo"
            className="w-9 h-9 rounded-xl object-cover shadow-sm"
          />

          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-none">
              Newton-Raphson Calculator
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Newton-Raphson Root-Finding &amp; Convergence Analyzer
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 bg-emerald-50/80 px-3.5 py-1.5 rounded-full border border-emerald-200/70 text-xs font-mono text-emerald-900">
          <span className="text-emerald-600 font-semibold">Formula:</span>
          <span>xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)</span>
        </div>
      </div>
    </header>
  );
}