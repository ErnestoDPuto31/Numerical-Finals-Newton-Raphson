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

## 3. Project Architecture
```text
NumericalFinal/
├── public/
│   └── newtonraphsonlogo.png     # Custom application favicon & navbar logo
├── src/
│   ├── components/
│   │   ├── Header.jsx            # Navigation header, formula badge & dark mode toggle
│   │   ├── SolverForm.jsx        # Equation builder, math keypad & solver parameters
│   │   ├── ConvergenceCard.jsx   # Symbolic derivatives & initial guess convergence test
│   │   ├── IterationTable.jsx    # Summary table & step-by-step arithmetic breakdown
│   │   ├── FunctionGraph.jsx     # Interactive SVG curve & root intersection plot
│   │   └── Footer.jsx            # Project & author attribution
│   ├── utils/
│   │   └── newtonRaphson.js      # Core Newton-Raphson algorithm, validation & presets
│   ├── App.jsx                   # State coordination & responsive layout
│   └── index.css                 # Tailwind CSS & custom animations
├── index.html                    # Entry HTML document
└── package.json                  # Project dependencies & scripts
```

---

## 4. Verified Test Case Sheet (For Live Defense)

All expected values below are verified at **6 decimal places** using **Relative Error ($\varepsilon_a$)** as the terminating condition:

| Test Case | Function $f(x)$ | Initial Guess ($x_0$) | Terminating $\varepsilon_a$ | Convergence Test $\vert{}g'(x_0)\vert{}$ | Expected Root ($x$) | Iterations |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Textbook Cubic** | `x^3 - 2*x - 5` | `2` | `0.000001` | `0.120000 < 1` (Pass) | `2.094551` | 4 |
| **2. Transcendental** | `cos(x) - x` | `0.5` | `0.000001` | `0.083524 < 1` (Pass) | `0.739085` | 4 |
| **3. Exponential Decay** | `e^(-x) - x` | `0` | `0.000001` | `0.250000 < 1` (Pass) | `0.567143` | 5 |
| **4. Division-by-Zero Edge Case** | `x^2 - 4` | `0` | `0.000001` | $f'(0) = 0$ (Halted) | *Safely throws division-by-zero alert* | 0 |
