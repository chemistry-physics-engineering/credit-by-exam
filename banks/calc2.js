/* Calculus II / AP Calculus BC bank. Level BC. Right answer first; c = 1 needs a calculator. */
(function (L) {
  'use strict';
  var M = L.M, N = L.N, r = String.raw, simp = L.simp;

  // ---------------------------------------------------------------- integration techniques
  M('CB-TEC-01', 'tech', 'BC', 0, r`$\displaystyle\int xe^x\,dx=$`, r`$(x-1)e^x+C$`, [r`$xe^x+C$`, r`$(x+1)e^x+C$`, r`$\tfrac12 x^2e^x+C$`]);
  M('CB-TEC-02', 'tech', 'BC', 0, r`$\displaystyle\int x\cos x\,dx=$`, r`$x\sin x+\cos x+C$`, [r`$x\sin x-\cos x+C$`, r`$-x\sin x+\cos x+C$`, r`$\tfrac12 x^2\sin x+C$`]);
  M('CB-TEC-03', 'tech', 'BC', 0, r`$\displaystyle\int\frac{dx}{x(x+1)}=$`, r`$\ln|x|-\ln|x+1|+C$`, [r`$\ln|x(x+1)|+C$`, r`$\ln|x+1|-\ln|x|+C$`, r`$\dfrac{1}{2x+1}+C$`]);
  M('CB-TEC-04', 'tech', 'BC', 0, r`$\displaystyle\int_1^\infty\frac{dx}{x^2}=$`, '$1$', ['The integral diverges.', r`$\tfrac12$`, '$2$']);
  M('CB-TEC-05', 'tech', 'BC', 0, r`$\displaystyle\int_0^1\frac{dx}{\sqrt{x}}=$`, '$2$', ['The integral diverges.', '$1$', r`$\tfrac12$`]);
  M('CB-TEC-06', 'tech', 'BC', 0, r`$\displaystyle\int_0^{\pi/2}\sin^2 x\,dx=$`, r`$\tfrac{\pi}{4}$`, [r`$\tfrac{\pi}{2}$`, r`$\tfrac12$`, '$1$']);
  M('CB-TEC-07', 'tech', 'BC', 0, r`$\displaystyle\int\ln x\,dx=$`, r`$x\ln x-x+C$`, [r`$\dfrac1x+C$`, r`$x\ln x+C$`, r`$\tfrac12(\ln x)^2+C$`]);
  M('CB-TEC-08', 'tech', 'BC', 0, r`Which improper integral converges?`, r`$\displaystyle\int_1^\infty x^{-1.5}\,dx$`, [r`$\displaystyle\int_1^\infty \frac{dx}{x}$`, r`$\displaystyle\int_1^\infty \frac{dx}{\sqrt x}$`, r`$\displaystyle\int_0^1 \frac{dx}{x^2}$`]);
  M('CB-TEC-09', 'tech', 'BC', 0, r`Which substitution best suits $\displaystyle\int\frac{dx}{\sqrt{9-x^2}}$, and what is the result?`, r`$x=3\sin\theta$; result $\arcsin\frac{x}{3}+C$`,
    [r`$x=3\tan\theta$; result $\arctan\frac{x}{3}+C$`, r`$u=9-x^2$; result $2\sqrt{9-x^2}+C$`, r`$x=3\sec\theta$; result $\ln|x+\sqrt{9-x^2}|+C$`]);

  // ---------------------------------------------------------------- sequences and series
  M('CB-SER-01', 'ser', 'BC', 0, r`$\displaystyle\sum_{n=0}^{\infty}3\left(\tfrac{2}{5}\right)^n=$`, '$5$', ['$2$', r`$\tfrac{15}{2}$`, 'The series diverges.']);
  M('CB-SER-02', 'ser', 'BC', 0, r`Which series converges?`, r`$\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2}$`, [r`$\displaystyle\sum_{n=1}^{\infty}\frac{1}{n}$`, r`$\displaystyle\sum_{n=1}^{\infty}\frac{1}{\sqrt n}$`, r`$\displaystyle\sum_{n=1}^{\infty}\frac{n}{n+1}$`]);
  M('CB-SER-03', 'ser', 'BC', 0, r`The series $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}$`, 'converges conditionally', ['converges absolutely', 'diverges', 'converges to 1']);
  M('CB-SER-04', 'ser', 'BC', 0, r`What is the interval of convergence of $\displaystyle\sum_{n=0}^{\infty}\frac{(x-2)^n}{3^n}$?`, r`$-1<x<5$`, [r`$-1\le x<5$`, r`$-3<x<3$`, r`$1<x<3$`]);
  M('CB-SER-05', 'ser', 'BC', 0, r`The first four nonzero terms of the Maclaurin series for $e^{-x^2}$ are`, r`$1-x^2+\dfrac{x^4}{2}-\dfrac{x^6}{6}$`, [r`$1+x^2+\dfrac{x^4}{2}+\dfrac{x^6}{6}$`, r`$1-x^2+\dfrac{x^4}{4}-\dfrac{x^6}{8}$`, r`$1-x+\dfrac{x^2}{2}-\dfrac{x^3}{6}$`]);
  M('CB-SER-06', 'ser', 'BC', 0, r`$f(2)=3$, $f'(2)=-1$ and $f''(2)=4$. What is the second-degree Taylor polynomial for $f$ about $x=2$?`,
    r`$3-(x-2)+2(x-2)^2$`, [r`$3-(x-2)+4(x-2)^2$`, r`$3-x+2x^2$`, r`$3+(x-2)+2(x-2)^2$`]);
  M('CB-SER-07', 'ser', 'BC', 0, r`$\sin(0.5)$ is approximated by $0.5-\dfrac{(0.5)^3}{3!}$. By the alternating series error bound, the error is at most`,
    r`$\dfrac{(0.5)^5}{5!}\approx 2.6\times10^{-4}$`, [r`$\dfrac{(0.5)^4}{4!}\approx 2.6\times10^{-3}$`, r`$\dfrac{(0.5)^3}{3!}\approx 0.021$`, r`$\dfrac{(0.5)^7}{7!}\approx 1.6\times10^{-6}$`]);
  M('CB-SER-08', 'ser', 'BC', 0, r`The series $\displaystyle\sum_{n=1}^{\infty}\frac{n!}{5^n}$`, 'diverges, by the ratio test', ['converges, by the ratio test', 'converges, by comparison with a geometric series', 'converges, by the alternating series test']);
  M('CB-SER-09', 'ser', 'BC', 0, r`$\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{2n+1}$ is the Maclaurin series for`, r`$\arctan x$`, [r`$\sin x$`, r`$\ln(1+x)$`, r`$e^{-x}$`]);
  N('CB-SER-10', 'ser', 'BC', 1, r`Find $\displaystyle\lim_{n\to\infty}\left(1+\frac{2}{n}\right)^{n}$ as a decimal.`, Math.exp(2), '', 0.01);
  N('CB-SER-11', 'ser', 'BC', 1, r`Use the first three nonzero terms of the Maclaurin series for $\cos x$ to approximate $\cos(0.8)$.`, 1 - 0.32 + Math.pow(0.8, 4) / 24, '', 0.0005);

  // ---------------------------------------------------------------- parametric, polar, vector
  M('CB-PPV-01', 'ppv', 'BC', 0, r`A curve is given by $x=t^2$, $y=t^3-3t$. What is $\dfrac{dy}{dx}$ at $t=2$?`, r`$\tfrac94$`, [r`$\tfrac49$`, '$9$', r`$\tfrac34$`]);
  M('CB-PPV-02', 'ppv', 'BC', 0, r`What is the area enclosed by the polar curve $r=2\sin\theta$, $0\le\theta\le\pi$?`, r`$\pi$`, [r`$2\pi$`, r`$4\pi$`, r`$\tfrac{\pi}{2}$`]);
  N('CB-PPV-03', 'ppv', 'BC', 1, r`A particle moves with $x(t)=t^2$ and $y(t)=\sin(2t)$. What is its speed at $t=1$?`, 2 * Math.sqrt(1 + Math.pow(Math.cos(2), 2)), '', 0.01);
  N('CB-PPV-04', 'ppv', 'BC', 1, r`Find the length of the curve $x=t^2$, $y=t^3$ for $0\le t\le 1$.`, simp(function (t) { return Math.sqrt(4 * t * t + 9 * Math.pow(t, 4)); }, 0, 1), '', 0.01);
  M('CB-PPV-05', 'ppv', 'BC', 0, r`Which Cartesian equation describes the polar curve $r=4\cos\theta$?`, r`$(x-2)^2+y^2=4$`, [r`$x^2+y^2=4$`, r`$x=4$`, r`$(x+2)^2+y^2=4$`]);
  M('CB-PPV-06', 'ppv', 'BC', 0, r`A particle has position $\langle t^2, 3t\rangle$. What is its acceleration vector at $t=1$?`, r`$\langle 2, 0\rangle$`, [r`$\langle 2, 3\rangle$`, r`$\langle 1, 3\rangle$`, r`$\langle 0, 0\rangle$`]);

  // ---------------------------------------------------------------- BC applications and differential equations
  M('CB-IAP-01', 'iapp', 'BC', 0, r`What is the length of the curve $y=\tfrac23 x^{3/2}$ from $x=0$ to $x=3$?`, r`$\tfrac{14}{3}$`, [r`$2\sqrt3$`, r`$\tfrac{16}{3}$`, r`$\tfrac{7}{3}$`]);
  N('CB-IAP-02', 'iapp', 'BC', 1, r`Find the length of the curve $y=x^2$ from $x=0$ to $x=1$.`, simp(function (x) { return Math.sqrt(1 + 4 * x * x); }, 0, 1), '', 0.01);
  M('CB-DE-01', 'de', 'BC', 0, r`$\dfrac{dy}{dx}=x+y$ and $y(0)=1$. Using Euler's method with step size $0.5$, what is the estimate for $y(1)$?`, '$2.5$', ['$2$', '$3$', '$2.25$']);
  M('CB-DE-02', 'de', 'BC', 0, r`A population satisfies $\dfrac{dP}{dt}=0.4P\left(1-\dfrac{P}{500}\right)$ with $P(0)=100$. The population grows fastest when $P=$`, '$250$', ['$500$', '$100$', '$200$']);
  N('CB-DE-03', 'de', 'BC', 1, r`For $\dfrac{dP}{dt}=0.4P\left(1-\dfrac{P}{500}\right)$ with $P(0)=100$, the solution is $P(t)=\dfrac{500}{1+4e^{-0.4t}}$. Find $P(5)$.`, 500 / (1 + 4 * Math.exp(-2)), '', 0.01);
})(window.CBE);
