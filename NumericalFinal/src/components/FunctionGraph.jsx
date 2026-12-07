export default function FunctionGraph({ evaluateAt, root, initialGuess, iterations, precision }) {
  const width = 760;
  const height = 340;
  const padLeft = 64;
  const padRight = 28;
  const padTop = 28;
  const padBottom = 42;

  const validRoot = Number.isFinite(root) ? root : 0;
  const validGuess = Number.isFinite(initialGuess) ? initialGuess : 0;

  const distToGuess = Math.abs(validRoot - validGuess);
  const halfSpan = distToGuess > 0 && distToGuess < 25 ? Math.max(2.5, distToGuess * 1.45) : 4;
  const xMin = validRoot - halfSpan;
  const xMax = validRoot + halfSpan;

  const numSamples = 400;
  const xValues = [];
  for (let i = 0; i <= numSamples; i++) {
    xValues.push(xMin + (i / numSamples) * (xMax - xMin));
  }
  if (validRoot >= xMin && validRoot <= xMax) xValues.push(validRoot);
  if (validGuess >= xMin && validGuess <= xMax) xValues.push(validGuess);
  xValues.sort((a, b) => a - b);

  const evaluated = xValues.map((x) => ({ x, y: evaluateAt(x) }));
  const finiteYs = evaluated
    .map((p) => p.y)
    .filter((y) => y !== null && Number.isFinite(y) && Math.abs(y) < 1e4)
    .sort((a, b) => a - b);

  let yMin = -2;
  let yMax = 2;
  if (finiteYs.length > 0) {
    const lowIdx = Math.floor(finiteYs.length * 0.05);
    const highIdx = Math.min(finiteYs.length - 1, Math.ceil(finiteYs.length * 0.95));
    yMin = Math.min(finiteYs[lowIdx], -0.5);
    yMax = Math.max(finiteYs[highIdx], 0.5);
  }

  const yPad = (yMax - yMin) * 0.18 || 1;
  yMin -= yPad;
  yMax += yPad;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toSvgX = (x) => padLeft + ((x - xMin) / (xMax - xMin)) * plotW;
  const toSvgY = (y) => padTop + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  const segments = [];
  let currentSeg = [];
  const yRange = yMax - yMin;

  for (let i = 0; i < evaluated.length; i++) {
    const { x, y } = evaluated[i];
    if (y === null || !Number.isFinite(y) || Math.abs(y) > 1e5) {
      if (currentSeg.length > 1) segments.push(currentSeg);
      currentSeg = [];
      continue;
    }

    if (currentSeg.length > 0) {
      const prev = currentSeg[currentSeg.length - 1];
      if (Math.abs(y - prev.y) > yRange * 1.5) {
        if (currentSeg.length > 1) segments.push(currentSeg);
        currentSeg = [];
      }
    }

    currentSeg.push({ x, y });
  }
  if (currentSeg.length > 1) segments.push(currentSeg);

  const pathData = segments
    .map((seg) =>
      seg
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${toSvgX(pt.x).toFixed(2)} ${toSvgY(pt.y).toFixed(2)}`)
        .join(' ')
    )
    .join(' ');

  const zeroX = toSvgX(0);
  const zeroY = toSvgY(0);

  const fAtRoot = evaluateAt(validRoot);
  const rootYVal = fAtRoot !== null && Math.abs(fAtRoot) < 1e-2 ? fAtRoot : 0;
  const rootSvgX = toSvgX(validRoot);
  const rootSvgY = toSvgY(rootYVal);

  const guessYVal = evaluateAt(validGuess);
  const guessSvgX = toSvgX(validGuess);
  const guessSvgY = guessYVal !== null && Number.isFinite(guessYVal) ? toSvgY(guessYVal) : null;

  const gridSteps = 5;
  const xTicks = Array.from({ length: gridSteps + 1 }, (_, i) => xMin + (i / gridSteps) * (xMax - xMin));
  const yTicks = Array.from({ length: gridSteps + 1 }, (_, i) => yMin + (i / gridSteps) * (yMax - yMin));
  const badgeLabel = `x ≈ ${validRoot.toFixed(precision)}`;
  const badgeWidth = Math.max(120, badgeLabel.length * 7.2 + 24);
  const badgeHalf = badgeWidth / 2;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Function Curve &amp; Root Intersection</h3>
          <p className="text-xs text-slate-500">
            Exact intersection of <span className="font-mono text-emerald-600">f(x)</span> with the x-axis at{' '}
            <span className="font-mono text-rose-600">x = {validRoot.toFixed(precision)}</span>
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-emerald-600 inline-block rounded"></span> f(x)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> Start (x₀)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block"></span> Root
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto rounded-xl bg-slate-50/80 border border-slate-200/70"
      >
        <defs>
          <clipPath id="plot-area-clip">
            <rect x={padLeft} y={padTop} width={plotW} height={plotH} />
          </clipPath>
        </defs>

        {/* Gridlines & Axis Ticks */}
        {xTicks.map((tick, idx) => {
          const gx = toSvgX(tick);
          return (
            <g key={`x-${idx}`}>
              <line x1={gx} y1={padTop} x2={gx} y2={height - padBottom} stroke="#e2e8f0" strokeWidth="1" />
              <text x={gx} y={height - padBottom + 18} textAnchor="middle" fontSize="10" fill="#64748b">
                {tick.toFixed(2)}
              </text>
            </g>
          );
        })}

        {yTicks.map((tick, idx) => {
          const gy = toSvgY(tick);
          return (
            <g key={`y-${idx}`}>
              <line x1={padLeft} y1={gy} x2={width - padRight} y2={gy} stroke="#e2e8f0" strokeWidth="1" />
              <text x={padLeft - 8} y={gy + 3} textAnchor="end" fontSize="10" fill="#64748b">
                {Math.abs(tick) >= 100 ? tick.toExponential(1) : tick.toFixed(2)}
              </text>
            </g>
          );
        })}

        {/* Clipped Plot Contents */}
        <g clipPath="url(#plot-area-clip)">
          {/* X-Axis (y = 0) */}
          {yMin <= 0 && yMax >= 0 && (
            <line
              x1={padLeft}
              y1={zeroY}
              x2={width - padRight}
              y2={zeroY}
              stroke="#64748b"
              strokeWidth="1.5"
            />
          )}

          {/* Y-Axis (x = 0) */}
          {xMin <= 0 && xMax >= 0 && (
            <line
              x1={zeroX}
              y1={padTop}
              x2={zeroX}
              y2={height - padBottom}
              stroke="#64748b"
              strokeWidth="1.5"
            />
          )}

          {/* First Tangent Line Preview (from (x0, f(x0)) to (x1, 0)) */}
          {iterations.length > 0 && guessSvgY !== null && (
            <line
              x1={guessSvgX}
              y1={guessSvgY}
              x2={toSvgX(iterations[0].xNext)}
              y2={zeroY}
              stroke="#f59e0b"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.85"
            />
          )}

          {/* Function Curve f(x) */}
          <path
            d={pathData}
            fill="none"
            stroke="#059669"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Initial Guess Point on Curve */}
          {guessSvgY !== null && validGuess >= xMin && validGuess <= xMax && (
            <circle cx={guessSvgX} cy={guessSvgY} r="4.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
          )}

          {/* Root Intersection Marker */}
          {Number.isFinite(validRoot) && validRoot >= xMin && validRoot <= xMax && (
            <g>
              <circle cx={rootSvgX} cy={rootSvgY} r="8" fill="#e11d48" opacity="0.22" />
              <circle cx={rootSvgX} cy={rootSvgY} r="5" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
            </g>
          )}
        </g>

        {/* Root Coordinate Callout Badge */}
        {Number.isFinite(validRoot) && validRoot >= xMin && validRoot <= xMax && (
          <g>
            <rect
              x={Math.min(Math.max(rootSvgX - badgeHalf, padLeft), width - padRight - badgeWidth)}
              y={Math.max(rootSvgY - 32, padTop + 4)}
              width={badgeWidth}
              height="20"
              rx="6"
              fill="#064e3b"
            />
            <text
              x={Math.min(Math.max(rootSvgX, padLeft + badgeHalf), width - padRight - badgeHalf)}
              y={Math.max(rootSvgY - 18, padTop + 18)}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10.5"
              fontWeight="600"
            >
              {badgeLabel}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}