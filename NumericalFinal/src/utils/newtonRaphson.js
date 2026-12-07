import { parse, derivative } from 'mathjs';

export const SAMPLE_PROBLEMS = [
  {
    name: 'Textbook Cubic',
    equation: 'x^3 - 2*x - 5',
    customDerivative: '',
    initialGuess: '2',
    tolerance: '0.000001',
    stoppingType: 'relative_error',
    maxIterations: '25',
  },
  {
    name: 'Transcendental',
    equation: 'cos(x) - x',
    customDerivative: '',
    initialGuess: '0.5',
    tolerance: '0.000001',
    stoppingType: 'relative_error',
    maxIterations: '25',
  },
  {
    name: 'Exponential Decay',
    equation: 'e^(-x) - x',
    customDerivative: '',
    initialGuess: '0',
    tolerance: '0.000001',
    stoppingType: 'relative_error',
    maxIterations: '25',
  },
  {
    name: 'Polynomial',
    equation: 'x^4 - 3*x^2 + x - 1',
    customDerivative: '',
    initialGuess: '1.5',
    tolerance: '0.000001',
    stoppingType: 'relative_error',
    maxIterations: '30',
  },
];

const ALLOWED_SYMBOLS = new Set([
  'x', 'e', 'pi',
  'sin', 'cos', 'tan', 'asin', 'acos', 'atan',
  'sinh', 'cosh', 'tanh',
  'sqrt', 'cbrt', 'log', 'log10', 'exp', 'abs',
]);

function validateSymbols(node, label) {
  const symbols = node.filter((n) => n.isSymbolNode);
  const unknown = symbols.find((s) => !ALLOWED_SYMBOLS.has(s.name));
  if (unknown) {
    throw new Error(`Unknown symbol "${unknown.name}" in ${label}. Use "x" as the variable.`);
  }
}

export function solveNewtonRaphson({
  equation,
  customDerivative = '',
  initialGuess,
  tolerance,
  stoppingType = 'relative_error',
  maxIterations,
}) {
  if (!equation || !equation.trim()) {
    throw new Error('Function f(x) cannot be empty. Enter an expression in terms of x.');
  }
  if (initialGuess === '' || tolerance === '' || maxIterations === '') {
    throw new Error('Initial guess (x₀), terminating error (εₐ), and max iterations are required.');
  }

  const x0 = Number(initialGuess);
  const tol = Number(tolerance);
  const maxIter = parseInt(maxIterations, 10);

  if (Number.isNaN(x0) || !Number.isFinite(x0)) {
    throw new Error('Initial guess (x₀) must be a valid real number.');
  }
  if (Number.isNaN(tol) || tol <= 0) {
    throw new Error('Terminating tolerance (εₐ) must be greater than 0.');
  }
  if (Number.isNaN(maxIter) || maxIter < 1 || maxIter > 500) {
    throw new Error('Maximum iterations must be an integer between 1 and 500.');
  }

  let compiledF;
  let compiledDf;
  let compiledD2f;
  let derivativeString;
  let secondDerivativeString;
  let isCustomDerivative = false;

  try {
    const parsedF = parse(equation);
    validateSymbols(parsedF, 'f(x)');
    compiledF = parsedF.compile();

    let dfNode;
    if (customDerivative && customDerivative.trim()) {
      dfNode = parse(customDerivative);
      validateSymbols(dfNode, "f'(x)");
      isCustomDerivative = true;
    } else {
      dfNode = derivative(parsedF, 'x');
    }

    derivativeString = dfNode.toString();
    compiledDf = dfNode.compile();

    const d2fNode = derivative(dfNode, 'x');
    secondDerivativeString = d2fNode.toString();
    compiledD2f = d2fNode.compile();
  } catch (err) {
    throw new Error(`Syntax Error: ${err.message}`);
  }

  // Initial Guess Convergence Test at x₀
  let convergenceTest;
  try {
    const fx0 = compiledF.evaluate({ x: x0 });
    const dfx0 = compiledDf.evaluate({ x: x0 });
    const d2fx0 = compiledD2f.evaluate({ x: x0 });

    if (Math.abs(dfx0) < 1e-14) {
      convergenceTest = {
        x0,
        fx0,
        dfx0,
        d2fx0,
        ratio: Infinity,
        guaranteed: false,
        message: "f'(x₀) = 0 — Horizontal tangent at initial guess; method will fail due to division by zero.",
      };
    } else {
      const ratio = Math.abs((fx0 * d2fx0) / (dfx0 * dfx0));
      const guaranteed = Number.isFinite(ratio) && ratio < 1;
      convergenceTest = {
        x0,
        fx0,
        dfx0,
        d2fx0,
        ratio,
        guaranteed,
        message: guaranteed
          ? `|g'(x₀)| = ${ratio.toFixed(6)} < 1 — Sufficient condition satisfied; local quadratic convergence is guaranteed.`
          : `|g'(x₀)| = ${Number.isFinite(ratio) ? ratio.toFixed(6) : '∞'} ≥ 1 — Sufficient condition not met at x₀; may converge slowly, oscillate, or diverge.`,
      };
    }
  } catch {
    throw new Error(`Domain error evaluating derivatives at initial guess x₀ = ${x0}.`);
  }

  // Execute Newton-Raphson Iterations
  const iterations = [];
  let xCurrent = x0;
  let converged = false;
  let stopReason = 'Maximum iterations reached before meeting terminating condition.';

  for (let i = 1; i <= maxIter; i++) {
    let fx;
    let dfx;

    try {
      fx = compiledF.evaluate({ x: xCurrent });
      dfx = compiledDf.evaluate({ x: xCurrent });
    } catch {
      throw new Error(`Math domain error encountered at Iteration ${i} (x = ${xCurrent.toFixed(6)}).`);
    }

    if (typeof fx !== 'number' || Number.isNaN(fx) || !Number.isFinite(fx)) {
      throw new Error(`f(x) is undefined or infinite at x = ${xCurrent.toFixed(6)}.`);
    }
    if (typeof dfx !== 'number' || Number.isNaN(dfx) || !Number.isFinite(dfx)) {
      throw new Error(`f'(x) is undefined or infinite at x = ${xCurrent.toFixed(6)}.`);
    }

    if (Math.abs(dfx) < 1e-14) {
      throw new Error(
        `Division by zero at Iteration ${i}: f'(${xCurrent.toFixed(6)}) = 0. Choose a different initial guess x₀.`
      );
    }

    const quotient = fx / dfx;
    const xNext = xCurrent - quotient;

    if (!Number.isFinite(xNext)) {
      throw new Error(`Method diverged to infinity at Iteration ${i}. Try a closer initial guess.`);
    }

    // Approximate relative error
    const approxRelativeError =
      xNext !== 0 ? Math.abs((xNext - xCurrent) / xNext) : Math.abs(xNext - xCurrent);

    const nextFx = compiledF.evaluate({ x: xNext });

    iterations.push({
      iteration: i,
      xCurrent,
      fx,
      dfx,
      quotient,
      xNext,
      approxRelativeError,
      nextFx,
    });

    if (stoppingType === 'relative_error' && approxRelativeError < tol) {
      converged = true;
      stopReason = `εₐ (${approxRelativeError.toFixed(6)}) < ${tol.toFixed(6)}`;
      xCurrent = xNext;
      break;
    }

    if (stoppingType === 'residual' && Math.abs(nextFx) < tol) {
      converged = true;
      stopReason = `|f(xₙ₊₁)| (${Math.abs(nextFx).toFixed(6)}) < ${tol.toFixed(6)}`;
      xCurrent = xNext;
      break;
    }

    if (Math.abs(fx) < 1e-15) {
      converged = true;
      stopReason = 'Exact root reached (f(xₙ) = 0.000000)';
      xCurrent = xNext;
      break;
    }

    xCurrent = xNext;
  }

  return {
    root: xCurrent,
    equationString: equation.trim(),
    derivativeString,
    secondDerivativeString,
    isCustomDerivative,
    convergenceTest,
    iterations,
    converged,
    stopReason,
    evaluateAt: (val) => {
      try {
        const res = compiledF.evaluate({ x: val });
        return typeof res === 'number' && Number.isFinite(res) ? res : null;
      } catch {
        return null;
      }
    },
  };
}