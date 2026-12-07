export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200/80 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <span>Numerical Methods Final Project — Newton-Raphson Iterative Solver</span>
        <span className="font-medium text-slate-700">
          Author: <strong className="font-semibold text-emerald-700">Ernest Victor V. Agalo</strong>
        </span>
      </div>
    </footer>
  );
}