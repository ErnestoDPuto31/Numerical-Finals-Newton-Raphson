# Newton-Raphson Calculator — Numerical Methods Final Project

**Author:** Ernest Victor V. Agalo  
**Tech Stack:** React.js, Vite, Tailwind CSS, Math.js  

A desktop-friendly web application built from scratch to solve nonlinear equations $f(x) = 0$ using the **Newton-Raphson iterative method**:

$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$

---

## 1. Key Features Implemented
- **Custom Solver Engine from Scratch:** Executes the Newton-Raphson iteration loop manually without relying on black-box numerical root-finding libraries.
- **Symbolic Differentiation & Manual Override:** Automatically computes first $f'(x)$ and second $f''(x)$ derivatives, with an option to specify $f'(x)$ manually.
- **Initial Guess Convergence Test:** Evaluates the sufficient local convergence condition $\vert{}g'(x_0)\vert{} = \left\vert{}\frac{f(x_0)f''(x_0)}{[f'(x_0)]^2}\right\vert{} < 1$ prior to iteration.
- **Flexible Stopping Criteria & Precision:** Supports decimal relative approximate error ($\varepsilon_a$) or function residual ($\vert{}f(x)\vert{}$), with selectable decimal precision (2, 4, 6, 8, or 10 decimal places).
- **Step-by-Step Arithmetic & Visual Graph:** Displays every iteration's substitution steps alongside an SVG plot showing $f(x)$, the initial tangent line from $x_0$, and the root intersection on the x-axis.
- **Input Validation & Edge-Case Protection:** Gracefully catches empty inputs, invalid math syntax, domain errors, divergence, and division by zero ($f'(x_n) = 0$).
- **Theme Support:** Includes a persistent Light and Dark mode toggle.

---

## 2. Setup & Installation Guide
1. **Prerequisites:** Ensure **Node.js (v18 or higher)** is installed.
2. **Navigate to the project directory:**
   ```bash
   cd NumericalFinal
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Launch the development server:**
   ```bash
   npm run dev
   ```
5. Open the local URL displayed in the terminal (typically `http://localhost:5173`) in any modern browser.

---

## 3. User Manual

### A. Entering Your Equation & Parameters
Follow the numbered inputs on the left panel (or press **`Tab`** to move through them in order):
1. **Function $f(x) = 0$:** Type your equation in terms of `x` (e.g., `x^3 - 2*x - 5`). Use the **Math Keypad** below the input to insert common functions with one click.
   - *Optional:* Check **Override auto-derivative $f'(x)$ manually** if you want to enter your own derivative instead of using the auto-computed one.
2. **Initial Guess ($x_0$):** Enter your starting value near the expected root.
3. **Terminating Condition ($\varepsilon_a$):** Enter the decimal tolerance (e.g., `0.000001`—do **not** use percentages). Use the dropdown to switch between:
   - **Rel. Error $\varepsilon_a$ (Decimal):** Stops when $\left|\frac{x_{n+1} - x_n}{x_{n+1}}\right| < \text{tolerance}$.
   - **Residual $|f(x)|$:** Stops when $|f(x_{n+1})| < \text{tolerance}$.
4. **Maximum Iterations:** Set the iteration limit (integer between `1` and `500`) to prevent infinite loops if the equation diverges.
5. **Decimal Places:** Click **2, 4, 6, 8, or 10** to control rounding across all result cards, tables, steps, and graph labels.
6. Click **Compute Root & Step-by-Step Solution** to run the solver.

### B. Supported Math Syntax
| Category | Syntax | Example |
| :--- | :--- | :--- |
| **Arithmetic & Powers** | `+`, `-`, `*`, `/`, `^` | `x^3 - 2*x - 5` |
| **Roots & Absolute Value** | `sqrt(x)`, `cbrt(x)`, `abs(x)` | `sqrt(x) - 2` |
| **Trigonometric** | `sin(x)`, `cos(x)`, `tan(x)` | `cos(x) - x` |
| **Inverse Trigonometric** | `asin(x)`, `acos(x)`, `atan(x)` | `atan(x) - 0.5` |
| **Hyperbolic** | `sinh(x)`, `cosh(x)`, `tanh(x)` | `cosh(x) - 2` |
| **Logarithms & Constants** | `log(x)` (ln), `log10(x)`, `log(x, b)`, `exp(x)`, `e`, `pi` | `log(x, 2) - 3` |

> **Tip:** Always use explicit multiplication (write `2*x` instead of `2x`) and radians for trigonometric functions.

### C. Reading the Output
- **Summary Cards:** Shows the final approximated root, total iterations executed, and convergence status (`Converged` or `Max Iter Reached`).
- **Derivatives & Convergence Test:** Displays $f(x)$, $f'(x)$, and $f''(x)$ alongside the evaluated ratio $|g'(x_0)|$ at your initial guess. A green **PASS** badge indicates guaranteed local quadratic convergence.
- **Iteration Summary Table & Step-by-Step Breakdown:** Lists $x_n$, $f(x_n)$, $f'(x_n)$, $x_{n+1}$, and $\varepsilon_a$ for every iteration. Use **Collapse Steps / Expand All Steps** to show or hide the full substitution arithmetic.
- **Function Curve & Root Intersection Graph:** Plots $f(x)$ (green curve), the initial tangent line from $x_0$ (dashed amber line), and the root intersection on the x-axis (red dot).

### D. Quick Controls
- **Sample Presets:** Click any preset button at the top of the left panel to load and calculate a ready-made problem immediately.
- **Clear All:** Resets all fields and clears the output back to the empty state.
- **Light / Dark Mode:** Use the toggle button in the top-right navigation bar to switch themes. Your preference is saved automatically.

### E. Common Error Messages
- **Syntax Error:** Check for missing parentheses, invalid variable names (only `x` is allowed), or implicit multiplication.
- **Division by zero:** Occurs when $f'(x_n) = 0$ (a horizontal tangent). Choose a different initial guess $x_0$.
- **Domain error / Divergence:** Occurs when an expression is undefined at the evaluated $x$ (e.g., `log(x)` at $x \le 0$) or when iterations grow without bound. Adjust $x_0$ closer to the root.

---

## 4. Verified Test Case Sheet (For Live Defense)

All expected values below are verified at **6 decimal places** using **Relative Error ($\varepsilon_a$)** as the terminating condition:

| Test Case | Function $f(x)$ | Initial Guess ($x_0$) | Terminating $\varepsilon_a$ | Convergence Test $|g'(x_0)|$ | Expected Root ($x$) | Iterations |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Textbook Cubic** | `x^3 - 2*x - 5` | `2` | `0.000001` | `0.120000 < 1` (Pass) | `2.094551` | 4 |
| **2. Transcendental** | `cos(x) - x` | `0.5` | `0.000001` | `0.083524 < 1` (Pass) | `0.739085` | 4 |
| **3. Exponential Decay** | `e^(-x) - x` | `0` | `0.000001` | `0.250000 < 1` (Pass) | `0.567143` | 5 |
| **4. Division-by-Zero Edge Case** | `x^2 - 4` | `0` | `0.000001` | $f'(0) = 0$ (Halted) | *Safely throws division-by-zero alert* | 0 |
