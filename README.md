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

---

## 2. Setup & Installation Guide
1. **Prerequisites:** Ensure **Node.js (v18 or higher)** is installed.
2. **Navigate to the project directory:**
   ```bash
   cd NumericalFinal
