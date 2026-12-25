/* Precalculus bank. Level P. Right answer first; c = 1 needs a calculator. */
(function (L) {
  'use strict';
  var M = L.M, N = L.N, r = String.raw;

  // ---------------------------------------------------------------- functions and graphs
  M('PC-FN-01', 'fn', 'P', 0, r`If $f(x)=x^2$ and $g(x)=x+3$, then $f(g(x))=$`, r`$x^2+6x+9$`, [r`$x^2+3$`, r`$x^2+9$`, r`$x^3+3x^2$`]);
  M('PC-FN-02', 'fn', 'P', 0, r`What is the domain of $f(x)=\dfrac{\sqrt{x-2}}{x-5}$?`, r`$[2,5)\cup(5,\infty)$`, [r`$(2,\infty)$`, r`$(-\infty,5)\cup(5,\infty)$`, r`$[2,\infty)$`]);
  M('PC-FN-03', 'fn', 'P', 0, r`What is the inverse of $f(x)=\dfrac{2x+1}{3}$?`, r`$f^{-1}(x)=\dfrac{3x-1}{2}$`, [r`$f^{-1}(x)=\dfrac{3}{2x+1}$`, r`$f^{-1}(x)=\dfrac{3x+1}{2}$`, r`$f^{-1}(x)=\dfrac{2x-1}{3}$`]);
  M('PC-FN-04', 'fn', 'P', 0, r`How is the graph of $y=-2f(x-3)+1$ obtained from the graph of $y=f(x)$?`, 'Shift right 3, stretch vertically by 2, reflect over the $x$-axis, shift up 1',
    ['Shift left 3, stretch vertically by 2, reflect over the $x$-axis, shift up 1', 'Shift right 3, shrink vertically by 1/2, reflect over the $y$-axis, shift up 1', 'Shift right 3, stretch vertically by 2, shift down 1']);
  M('PC-FN-05', 'fn', 'P', 0, 'Which function is even?', r`$f(x)=x^4-3x^2$`, [r`$f(x)=x^3-x$`, r`$f(x)=x^2+x$`, r`$f(x)=\sin x$`]);
  N('PC-FN-06', 'fn', 'P', 1, r`$f(x)=\dfrac{3x^2+1}{x-4}$. Find $f(2.6)$.`, (3 * 2.6 * 2.6 + 1) / (2.6 - 4), '', 0.01);

  // ---------------------------------------------------------------- polynomial and rational functions
  M('PC-PL-01', 'poly', 'P', 0, r`What are the zeros of $f(x)=x^3-4x$?`, r`$-2,\ 0,\ 2$`, [r`$0,\ 4$`, r`$-4,\ 0,\ 4$`, r`$0,\ 2$`]);
  M('PC-PL-02', 'poly', 'P', 0, r`What is the horizontal asymptote of $f(x)=\dfrac{2x^2+1}{x^2-9}$?`, '$y=2$', ['$y=0$', r`$y=-\tfrac19$`, r`$x=\pm 3$`]);
  M('PC-PL-03', 'poly', 'P', 0, r`What is the remainder when $x^3-2x+4$ is divided by $x-2$?`, '$8$', ['$0$', '$4$', '$-8$']);
  M('PC-PL-04', 'poly', 'P', 0, r`Describe the end behavior of $f(x)=-2x^5+3x^2-1$.`, 'Rises to the left, falls to the right', ['Falls to the left, rises to the right', 'Falls on both sides', 'Rises on both sides']);
  N('PC-PL-05', 'poly', 'P', 1, r`$x^3-2x-5=0$ has one real solution. Find it.`, 2.0945514815423265, '', 0.005);
  M('PC-PL-06', 'poly', 'P', 0, r`Which is a possible rational zero of $2x^3-3x^2+5x-6$ by the rational root theorem?`, r`$\tfrac32$`, [r`$\tfrac23$`, '$4$', r`$\tfrac{5}{2}$`]);

  // ---------------------------------------------------------------- exponential and log functions
  M('PC-EX-01', 'exlog', 'P', 0, r`Solve $2^{x+1}=32$.`, '$x=4$', ['$x=5$', '$x=15$', '$x=16$']);
  M('PC-EX-02', 'exlog', 'P', 0, r`$\log_2 8+\log_3 9=$`, '$5$', ['$6$', r`$\log_6 72$`, '$17$']);
  N('PC-EX-03', 'exlog', 'P', 1, r`An investment of 1000 dollars earns 5% interest compounded monthly. How much is it worth after 10 years?`, 1000 * Math.pow(1 + 0.05 / 12, 120), 'dollars', 0.001);
  N('PC-EX-04', 'exlog', 'P', 1, r`Solve $e^{2x}=7$.`, Math.log(7) / 2, '', 0.01);
  M('PC-EX-05', 'exlog', 'P', 0, r`$\ln\!\left(e^3\sqrt{e}\right)=$`, '$3.5$', ['$1.5$', '$3$', r`$e^{3.5}$`]);
  N('PC-EX-06', 'exlog', 'P', 1, r`A substance has a half-life of 8 days. How many days until only 10% of it is left?`, 8 * Math.log(10) / Math.log(2), 'days', 0.01);

  // ---------------------------------------------------------------- trigonometry
  M('PC-TR-01', 'trig', 'P', 0, r`$\sin\dfrac{5\pi}{6}=$`, r`$\tfrac12$`, [r`$-\tfrac12$`, r`$\tfrac{\sqrt3}{2}$`, r`$-\tfrac{\sqrt3}{2}$`]);
  M('PC-TR-02', 'trig', 'P', 0, r`Solve $2\cos x=1$ for $0\le x<2\pi$.`, r`$x=\tfrac{\pi}{3},\ \tfrac{5\pi}{3}$`, [r`$x=\tfrac{\pi}{3},\ \tfrac{2\pi}{3}$`, r`$x=\tfrac{\pi}{6},\ \tfrac{11\pi}{6}$`, r`$x=\tfrac{\pi}{3}$ only`]);
  M('PC-TR-03', 'trig', 'P', 0, r`What is the period of $y=3\sin(4x)$?`, r`$\tfrac{\pi}{2}$`, [r`$4\pi$`, r`$8\pi$`, r`$\tfrac{\pi}{4}$`]);
  N('PC-TR-04', 'trig', 'P', 1, r`A triangle has sides $a=7$ and $b=9$ with included angle $C=50^\circ$. Find side $c$.`, Math.sqrt(49 + 81 - 126 * Math.cos(50 * Math.PI / 180)), '', 0.01);
  M('PC-TR-05', 'trig', 'P', 0, r`Simplify $\dfrac{1-\cos^2 x}{\sin x}$.`, r`$\sin x$`, [r`$\cos x$`, r`$\tan x$`, '$1$']);
  N('PC-TR-06', 'trig', 'P', 1, r`A 40 m tree casts a 25 m shadow. What is the angle of elevation of the sun, in degrees?`, Math.atan(40 / 25) * 180 / Math.PI, '°', 0.01);
  M('PC-TR-07', 'trig', 'P', 0, r`$\arcsin\!\left(-\tfrac{\sqrt2}{2}\right)=$`, r`$-\tfrac{\pi}{4}$`, [r`$\tfrac{5\pi}{4}$`, r`$\tfrac{7\pi}{4}$`, r`$-\tfrac{3\pi}{4}$`]);

  // ---------------------------------------------------------------- analytic geometry
  M('PC-AG-01', 'ageo', 'P', 0, r`What are the center and radius of $x^2+y^2-6x+4y=3$?`, 'Center $(3,-2)$, radius 4', ['Center $(-3,2)$, radius 4', r`Center $(3,-2)$, radius $\sqrt3$`, 'Center $(3,-2)$, radius 16']);
  M('PC-AG-02', 'ageo', 'P', 0, r`Which line passes through $(4,1)$ and is perpendicular to $y=2x+1$?`, r`$y=-\tfrac12x+3$`, [r`$y=2x-7$`, r`$y=-\tfrac12x+1$`, r`$y=-2x+9$`]);
  M('PC-AG-03', 'ageo', 'P', 0, r`Where are the foci of the ellipse $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$?`, r`$(\pm 4,0)$`, [r`$(\pm 5,0)$`, r`$(0,\pm 4)$`, r`$(\pm\sqrt{34},0)$`]);
  N('PC-AG-04', 'ageo', 'P', 1, r`What is the distance between $(1.5, 2)$ and $(7, -6.3)$?`, Math.hypot(5.5, 8.3), '', 0.01);
  M('PC-AG-05', 'ageo', 'P', 0, r`What is the vertex of the parabola $y=x^2-6x+11$?`, '$(3,2)$', ['$(-3,2)$', '$(3,11)$', '$(6,11)$']);
})(window.CBE);
