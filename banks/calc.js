/* Calculus I bank (CLEP Calculus, AP Calculus AB, Calculus I challenge).
   Levels: C1 = on CLEP and AB; AB = AB only (volumes, slope fields, separable equations).
   c = 1 means a calculator is needed (only drawn into calculator parts). Right answer first. */
(function (L) {
  'use strict';
  var M = L.M, N = L.N, r = String.raw, simp = L.simp;

  // ---------------------------------------------------------------- limits and continuity
  M('CA-LIM-01', 'lim', 'C1', 0, r`Find $\displaystyle\lim_{x\to 3}\frac{x^2-9}{x-3}$.`, '$6$', ['$0$', '$3$', 'The limit does not exist.']);
  M('CA-LIM-02', 'lim', 'C1', 0, r`Find $\displaystyle\lim_{x\to\infty}\frac{3x^2-5x}{7-2x^2}$.`, r`$-\tfrac{3}{2}$`, [r`$\tfrac{3}{2}$`, '$0$', r`$\tfrac{3}{7}$`]);
  M('CA-LIM-03', 'lim', 'C1', 0, r`Find $\displaystyle\lim_{x\to 0}\frac{\sin 5x}{x}$.`, '$5$', ['$1$', '$0$', r`$\tfrac{1}{5}$`]);
  M('CA-LIM-04', 'lim', 'C1', 0, r`For what value of $k$ is $f(x)=\begin{cases} kx+1, & x<2\\ x^2-k, & x\ge 2\end{cases}$ continuous at $x=2$?`, '$1$', ['$3$', '$-1$', r`$\tfrac{1}{3}$`]);
  M('CA-LIM-05', 'lim', 'C1', 0, r`Find $\displaystyle\lim_{x\to 0^-}\frac{|x|}{x}$.`, '$-1$', ['$1$', '$0$', 'The limit does not exist.']);
  M('CA-LIM-06', 'lim', 'C1', 0, r`Where does the graph of $f(x)=\dfrac{x-1}{x^2-1}$ have a vertical asymptote?`, '$x=-1$ only', ['$x=1$ only', '$x=1$ and $x=-1$', 'Nowhere']);
  N('CA-LIM-07', 'lim', 'C1', 1, r`Use your calculator to estimate $\displaystyle\lim_{x\to 0}\,(1+3x)^{1/x}$.`, Math.exp(3), '', 0.01);
  M('CA-LIM-08', 'lim', 'C1', 0, r`$f$ is continuous on $[1,4]$ with $f(1)=-2$ and $f(4)=3$. Which statement must be true?`,
    r`$f(c)=0$ for some $c$ in $(1,4)$`, [r`$f'(c)=\tfrac{5}{3}$ for some $c$ in $(1,4)$`, '$f$ is increasing on $[1,4]$', r`The maximum of $f$ on $[1,4]$ is $3$`]);
  M('CA-LIM-09', 'lim', 'C1', 0, r`Find $\displaystyle\lim_{x\to\infty}\frac{\sqrt{9x^2+1}}{x+4}$.`, '$3$', ['$9$', r`$\tfrac{1}{4}$`, 'The limit does not exist.']);

  // ---------------------------------------------------------------- derivative definition and differentiability
  M('CA-DFN-01', 'dfn', 'C1', 0, r`Find $\displaystyle\lim_{h\to 0}\frac{(2+h)^3-8}{h}$.`, '$12$', ['$8$', '$6$', '$0$']);
  M('CA-DFN-02', 'dfn', 'C1', 0, r`Find $\displaystyle\lim_{h\to 0}\frac{\cos\!\left(\frac{\pi}{3}+h\right)-\cos\frac{\pi}{3}}{h}$.`, r`$-\tfrac{\sqrt3}{2}$`, [r`$\tfrac12$`, r`$-\tfrac12$`, r`$\tfrac{\sqrt3}{2}$`]);
  M('CA-DFN-03', 'dfn', 'C1', 0, r`Which is true of $f(x)=|x-2|$ at $x=2$?`, 'Continuous but not differentiable', ['Differentiable but not continuous', 'Both continuous and differentiable', 'Neither continuous nor differentiable']);
  M('CA-DFN-04', 'dfn', 'C1', 0, r`Let $f(x)=\begin{cases} x^2, & x\le 1\\ 2x-1, & x>1.\end{cases}$ Which is true at $x=1$?`,
    r`$f$ is differentiable and $f'(1)=2$`, [r`$f$ is continuous but not differentiable`, r`$f$ is not continuous`, r`$f$ is differentiable and $f'(1)=1$`]);

  // ---------------------------------------------------------------- derivative rules
  M('CA-DRU-01', 'drule', 'C1', 0, r`$\dfrac{d}{dx}\left[x^2\sin x\right] =$`, r`$2x\sin x + x^2\cos x$`, [r`$2x\cos x$`, r`$2x\sin x - x^2\cos x$`, r`$x^2\cos x$`]);
  M('CA-DRU-02', 'drule', 'C1', 0, r`$\dfrac{d}{dx}\left[\ln(x^2+1)\right] =$`, r`$\dfrac{2x}{x^2+1}$`, [r`$\dfrac{1}{x^2+1}$`, r`$2x\ln(x^2+1)$`, r`$\dfrac{1}{2x}$`]);
  M('CA-DRU-03', 'drule', 'C1', 0, r`If $y=\dfrac{e^{3x}}{x}$, then $\dfrac{dy}{dx}=$`, r`$\dfrac{e^{3x}(3x-1)}{x^2}$`, [r`$3e^{3x}$`, r`$\dfrac{e^{3x}(1-3x)}{x^2}$`, r`$\dfrac{e^{3x}(3x+1)}{x^2}$`]);
  M('CA-DRU-04', 'drule', 'C1', 0, r`$\dfrac{d}{dx}\left[\tan(2x)\right] =$`, r`$2\sec^2(2x)$`, [r`$\sec^2(2x)$`, r`$2\sec(2x)\tan(2x)$`, r`$-2\csc^2(2x)$`]);
  M('CA-DRU-05', 'drule', 'C1', 0, r`$\dfrac{d}{dx}\left[\arctan(x^2)\right] =$`, r`$\dfrac{2x}{1+x^4}$`, [r`$\dfrac{1}{1+x^4}$`, r`$\dfrac{2x}{1+x^2}$`, r`$\dfrac{2x}{\sqrt{1-x^4}}$`]);
  M('CA-DRU-06', 'drule', 'C1', 0, r`If $x^2+xy+y^2=7$, what is $\dfrac{dy}{dx}$ at the point $(1,2)$?`, r`$-\tfrac{4}{5}$`, [r`$\tfrac{4}{5}$`, r`$-\tfrac{5}{4}$`, '$-2$']);
  M('CA-DRU-07', 'drule', 'C1', 0, r`If $f(x)=\sin^3 x$, then $f'\!\left(\frac{\pi}{3}\right)=$`, r`$\tfrac{9}{8}$`, [r`$\tfrac{3}{8}$`, r`$\tfrac{9}{4}$`, r`$\tfrac{3\sqrt3}{8}$`]);
  M('CA-DRU-08', 'drule', 'C1', 0, r`Let $f(x)=x^3+x+1$ and let $g$ be the inverse of $f$. What is $g'(3)$?`, r`$\tfrac{1}{4}$`, [r`$\tfrac{1}{28}$`, '$4$', '$28$']);
  M('CA-DRU-09', 'drule', 'C1', 0, r`$\dfrac{d}{dx}\left[2^x\right] =$`, r`$2^x\ln 2$`, [r`$x\,2^{x-1}$`, r`$2^x$`, r`$\dfrac{2^x}{\ln 2}$`]);
  M('CA-DRU-10', 'drule', 'C1', 0, r`If $y=xe^x$, then $\dfrac{d^2y}{dx^2}=$`, r`$(x+2)e^x$`, [r`$(x+1)e^x$`, r`$xe^x$`, r`$2e^x$`]);
  M('CA-DRU-11', 'drule', 'C1', 0, r`$\dfrac{d}{dx}\left[\dfrac{x}{x+1}\right] =$`, r`$\dfrac{1}{(x+1)^2}$`, [r`$-\dfrac{1}{(x+1)^2}$`, r`$\dfrac{2x+1}{(x+1)^2}$`, '$1$']);

  // ---------------------------------------------------------------- rates, motion, related rates
  M('CA-DAP-01', 'dapp', 'C1', 0, r`What is the tangent line to $y=x^3-2x$ at $x=1$?`, '$y=x-2$', ['$y=x-1$', '$y=3x-4$', '$y=-x$']);
  M('CA-DAP-02', 'dapp', 'C1', 0, r`Use the tangent line to $f(x)=\sqrt{x}$ at $x=16$ to estimate $\sqrt{16.4}$.`, '$4.05$', ['$4.1$', '$4.2$', '$4.025$']);
  M('CA-DAP-03', 'dapp', 'C1', 0, r`A particle moves along a line with position $s(t)=t^3-6t^2+9t$. When is the particle at rest?`, '$t=1$ and $t=3$', ['$t=0$ and $t=3$', '$t=2$ only', '$t=1$ only']);
  M('CA-DAP-04', 'dapp', 'C1', 0, r`The radius of a circle grows at $3\ \text{cm/s}$. How fast is the area growing when the radius is $10\ \text{cm}$?`, r`$60\pi\ \text{cm}^2/\text{s}$`, [r`$20\pi\ \text{cm}^2/\text{s}$`, r`$30\pi\ \text{cm}^2/\text{s}$`, r`$100\pi\ \text{cm}^2/\text{s}$`]);
  M('CA-DAP-05', 'dapp', 'C1', 0, r`A 10 ft ladder leans against a wall. Its bottom slides away from the wall at 2 ft/s. How fast does the top slide down the wall when the bottom is 6 ft from the wall?`, '1.5 ft/s', ['2 ft/s', '0.75 ft/s', '2.67 ft/s']);
  N('CA-DAP-06', 'dapp', 'C1', 1, r`A particle's velocity is $v(t)=\sin(t^2)$. What is its acceleration at $t=2$?`, 4 * Math.cos(4), '', 0.01);
  N('CA-DAP-07', 'dapp', 'C1', 1, r`The temperature of a cup of coffee is $T(t)=20+70e^{-0.08t}$ degrees Celsius after $t$ minutes. At what rate is the temperature changing at $t=10$? (Include the sign.)`, -5.6 * Math.exp(-0.8), r`°C/min`, 0.01);
  N('CA-DAP-08', 'dapp', 'C1', 1, r`Air is pumped into a spherical balloon at $100\ \text{cm}^3/\text{s}$. How fast is the radius increasing when the radius is $5\ \text{cm}$?`, 1 / Math.PI, 'cm/s', 0.01);

  // ---------------------------------------------------------------- analyzing functions
  var fp = function (x) { return x * x - x - 2; };
  var fpGraph = L.plot({ x: [-3, 4], y: [-3, 10], fns: [[fp, -3, 4]], yt: 2, label: "y = f\u2032(x)", pts: [[-3, fp(-3)], [4, fp(4)]] });
  M('CA-DAN-01', 'dana', 'C1', 0, r`At which $x$ does $f(x)=x^3-3x^2-9x+4$ have a local maximum?`, '$x=-1$', ['$x=3$', '$x=1$', '$x=-3$']);
  M('CA-DAN-02', 'dana', 'C1', 0, r`At which $x$-values does $f(x)=x^4-4x^3$ have points of inflection?`, '$x=0$ and $x=2$', ['$x=3$ only', '$x=0$ only', '$x=2$ only']);
  M('CA-DAN-03', 'dana', 'C1', 0, r`For $f(x)=x^2$ on $[1,5]$, what value of $c$ satisfies the conclusion of the Mean Value Theorem?`, '$c=3$', ['$c=2$', '$c=4$', '$c=6$']);
  M('CA-DAN-04', 'dana', 'C1', 0, r`Find $\displaystyle\lim_{x\to 0}\frac{1-\cos x}{x^2}$.`, r`$\tfrac12$`, ['$0$', '$1$', 'The limit does not exist.']);
  M('CA-DAN-05', 'dana', 'C1', 0, r`The graph of $f'$, the <b>derivative</b> of $f$, is shown for $-3\le x\le 4$. At which $x$ does $f$ have a local minimum?`, '$x=2$', ['$x=-1$', r`$x=\tfrac12$`, '$x=-3$'], fpGraph);
  M('CA-DAN-06', 'dana', 'C1', 0, r`The graph of $f'$, the <b>derivative</b> of $f$, is shown for $-3\le x\le 4$. On which interval is the graph of $f$ concave down?`, r`$-3<x<\tfrac12$`, ['$-1<x<2$', r`$\tfrac12<x<4$`, '$2<x<4$'], fpGraph);
  M('CA-DAN-07', 'dana', 'C1', 0, r`A rectangle has perimeter 40. What is the largest area it can have?`, '$100$', ['$400$', '$75$', '$96$']);
  M('CA-DAN-08', 'dana', 'C1', 0, r`What is the absolute maximum value of $f(x)=x^3-3x$ on $[0,2]$?`, '$2$', ['$0$', '$-2$', '$1$']);
  N('CA-DAN-09', 'dana', 'C1', 1, r`What is the absolute maximum value of $f(x)=xe^{-x^2}$ on $[0,2]$?`, Math.SQRT1_2 * Math.exp(-0.5), '', 0.01);
  M('CA-DAN-10', 'dana', 'C1', 1, r`$f'(x)=\cos(x^2)$. How many relative extrema does $f$ have on the open interval $0<x<3$?`, '3', ['2', '4', '1']);
  N('CA-DAN-11', 'dana', 'C1', 1, r`What is the absolute minimum value of $f(x)=x^3-4x+1$ on $[-2,3]$?`, (function () { var x = 2 / Math.sqrt(3); return x * x * x - 4 * x + 1; })(), '', 0.01);
  N('CA-DAN-12', 'dana', 'C1', 1, r`$f(x)=\ln x$ on $[1, e^2]$. Find the value of $c$ guaranteed by the Mean Value Theorem.`, (Math.exp(2) - 1) / 2, '', 0.01);

  // ---------------------------------------------------------------- integrals and the FTC
  M('CA-INT-01', 'int', 'C1', 0, r`$\displaystyle\int\left(3x^2-\frac{4}{x}\right)dx=$`, r`$x^3-4\ln|x|+C$`, [r`$x^3+\dfrac{4}{x^2}+C$`, r`$6x+\dfrac{4}{x^2}+C$`, r`$3x^3-4\ln|x|+C$`]);
  M('CA-INT-02', 'int', 'C1', 0, r`$\displaystyle\int_0^{\pi/2}\cos x\,dx=$`, '$1$', ['$0$', '$-1$', r`$\tfrac{\pi}{2}$`]);
  M('CA-INT-03', 'int', 'C1', 0, r`$\displaystyle\int xe^{x^2}\,dx=$`, r`$\tfrac12 e^{x^2}+C$`, [r`$e^{x^2}+C$`, r`$2e^{x^2}+C$`, r`$\tfrac12 x^2e^{x^2}+C$`]);
  M('CA-INT-04', 'int', 'C1', 0, r`$\displaystyle\int_0^2 x\,(x^2+1)^2\,dx=$`, r`$\tfrac{62}{3}$`, [r`$\tfrac{124}{3}$`, r`$\tfrac{4}{3}$`, r`$\tfrac{125}{6}$`]);
  M('CA-INT-05', 'int', 'C1', 0, r`$\dfrac{d}{dx}\displaystyle\int_0^{x^2}\sqrt{1+t^3}\,dt=$`, r`$2x\sqrt{1+x^6}$`, [r`$\sqrt{1+x^6}$`, r`$\sqrt{1+x^3}$`, r`$2x\sqrt{1+x^3}$`]);
  M('CA-INT-06', 'int', 'C1', 0, r`If $\displaystyle\int_1^5 f(x)\,dx=8$ and $\displaystyle\int_1^3 f(x)\,dx=3$, then $\displaystyle\int_5^3 f(x)\,dx=$`, '$-5$', ['$5$', '$11$', '$-11$']);
  M('CA-INT-07', 'int', 'C1', 0, r`What is the left Riemann sum for $f(x)=x^2$ on $[0,3]$ with 3 equal subintervals?`, '$5$', ['$14$', '$9$', '$8.75$']);
  M('CA-INT-08', 'int', 'C1', 0, r`$\displaystyle\int_{-2}^{2}(x^3+4)\,dx=$`, '$16$', ['$0$', '$8$', '$32$']);
  M('CA-INT-09', 'int', 'C1', 0, r`$\displaystyle\int_0^{\pi/4}\sec^2 x\,dx=$`, '$1$', ['$0$', r`$\sqrt2$`, '$2$']);
  M('CA-INT-10', 'int', 'C1', 0, r`$\displaystyle\int_0^1\frac{dx}{1+x^2}=$`, r`$\tfrac{\pi}{4}$`, [r`$\tfrac{\pi}{2}$`, r`$\ln 2$`, '$1$']);
  N('CA-INT-11', 'int', 'C1', 1, r`Use your calculator to evaluate $\displaystyle\int_0^2 e^{-x^2}\,dx$.`, simp(function (x) { return Math.exp(-x * x); }, 0, 2), '', 0.01);
  N('CA-INT-12', 'int', 'C1', 1, r`Let $F(x)=\displaystyle\int_0^x \sin(t^2)\,dt$. Find $F(2)$.`, simp(function (t) { return Math.sin(t * t); }, 0, 2), '', 0.01);
  N('CA-INT-13', 'int', 'C1', 1, r`Water flows into a tank at rate $r(t)$ liters per minute. Use a trapezoidal sum with the four times in the table to estimate $\displaystyle\int_0^9 r(t)\,dt$.
    <table><tr><th>$t$ (min)</th><td>0</td><td>2</td><td>5</td><td>9</td></tr><tr><th>$r(t)$ (L/min)</th><td>4</td><td>7</td><td>6</td><td>3</td></tr></table>`, 48.5, 'L', 0.005);

  // ---------------------------------------------------------------- applications of integrals
  M('CA-IAP-01', 'iapp', 'C1', 0, r`What is the area of the region between $y=x$ and $y=x^2$?`, r`$\tfrac16$`, [r`$\tfrac12$`, r`$\tfrac13$`, r`$\tfrac56$`]);
  M('CA-IAP-02', 'iapp', 'C1', 0, r`What is the average value of $f(x)=x^2$ on $[0,3]$?`, '$3$', ['$9$', '$4.5$', '$1$']);
  N('CA-IAP-03', 'iapp', 'C1', 1, r`A tank holds 50 gallons at $t=0$. Water flows in at $r(t)=20e^{-0.1t}$ gallons per minute. How many gallons are in the tank at $t=10$?`, 50 + 200 * (1 - Math.exp(-1)), 'gal', 0.01);
  N('CA-IAP-04', 'iapp', 'C1', 0, r`A particle moves along a line with velocity $v(t)=t^2-4t+3$. What total distance does it travel from $t=0$ to $t=4$?`, 4, '', 0.01);
  M('CA-IAP-05', 'iapp', 'AB', 0, r`The region under $y=\sqrt{x}$ from $x=0$ to $x=4$ is revolved about the $x$-axis. What is the volume of the solid?`, r`$8\pi$`, [r`$16\pi$`, r`$\tfrac{16\pi}{3}$`, r`$4\pi$`]);
  N('CA-IAP-06', 'iapp', 'AB', 1, r`The region under $y=\sin x$ from $x=0$ to $x=\pi$ is revolved about the $x$-axis. Find the volume of the solid.`, Math.PI * Math.PI / 2, '', 0.01);
  M('CA-IAP-07', 'iapp', 'AB', 0, r`A solid's base is the region under $y=\sqrt{x}$ from $x=0$ to $x=4$. Cross sections perpendicular to the $x$-axis are squares. What is the volume?`, '$8$', [r`$8\pi$`, r`$\tfrac{16}{3}$`, '$4$']);
  N('CA-IAP-08', 'iapp', 'AB', 1, r`The region between $y=x$ and $y=x^2$ is revolved about the $x$-axis. Find the volume of the solid.`, 2 * Math.PI / 15, '', 0.01);

  // ---------------------------------------------------------------- differential equations
  M('CA-DE-01', 'de', 'C1', 0, r`Which function solves $\dfrac{dy}{dt}=0.3y$ with $y(0)=50$?`, r`$y=50e^{0.3t}$`, [r`$y=50+0.3t$`, r`$y=0.3e^{50t}$`, r`$y=50e^{-0.3t}$`]);
  N('CA-DE-02', 'de', 'C1', 1, r`Carbon-14 has a half-life of 5730 years and decays exponentially. What fraction of the original amount remains after 2000 years? (Answer as a decimal.)`, Math.pow(0.5, 2000 / 5730), '', 0.01);
  M('CA-DE-03', 'de', 'AB', 0, r`Which function solves $\dfrac{dy}{dx}=xy$ with $y(0)=2$?`, r`$y=2e^{x^2/2}$`, [r`$y=e^{x^2/2}+1$`, r`$y=2e^{x^2}$`, r`$y=\tfrac{x^2}{2}+2$`]);
  M('CA-DE-04', 'de', 'AB', 0, r`A slope field has these features: the slopes are the same all along any horizontal line, and every segment on the $x$-axis is horizontal. Which differential equation could it show?`,
    r`$\dfrac{dy}{dx}=y(2-y)$`, [r`$\dfrac{dy}{dx}=x(2-y)$`, r`$\dfrac{dy}{dx}=x+y$`, r`$\dfrac{dy}{dx}=y+1$`]);
  M('CA-DE-05', 'de', 'AB', 0, r`Which function solves $\dfrac{dy}{dx}=y^2$ with $y(0)=1$?`, r`$y=\dfrac{1}{1-x}$`, [r`$y=e^{x}$`, r`$y=\dfrac{1}{1+x}$`, r`$y=\dfrac{x^3}{3}+1$`]);
})(window.CBE);
