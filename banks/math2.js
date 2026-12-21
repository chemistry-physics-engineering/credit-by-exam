/* Freshman/sophomore math challenge banks. Original questions written to the chapter coverage and problem level of:
   College Algebra: Larson, Precalculus (algebra chapters); Differential Equations: Zill, A First Course in Differential
   Equations 11e; Linear Algebra: Lay, Linear Algebra and Its Applications 5e; Statistics: Walpole et al., Probability and
   Statistics for Engineers and Scientists. Levels: CA, DE, LA, ST. Right answer first. */
(function (L) {
  'use strict';
  var M = L.M, N = L.N, r = String.raw;
  function C(n, k) { var x = 1; for (var i = 1; i <= k; i++) { x = x * (n - k + i) / i; } return x; }

  // ================================================================ COLLEGE ALGEBRA (also draws fn, poly, exlog from the precalculus bank)
  M('CG-EQ-01', 'calg_eq', 'CA', 0, r`Solve $|2x-3|<5$.`, r`$-1<x<4$`, [r`$x<4$`, r`$x<-1$ or $x>4$`, r`$-4<x<1$`]);
  M('CG-EQ-02', 'calg_eq', 'CA', 0, r`Solve $x^2-5x+6\ge 0$.`, r`$x\le 2$ or $x\ge 3$`, [r`$2\le x\le 3$`, r`$x\ge 3$ only`, r`$x\le -3$ or $x\ge -2$`]);
  M('CG-EQ-03', 'calg_eq', 'CA', 0, r`Solve $\sqrt{x+5}=x-1$.`, '$x=4$', ['$x=-1$', '$x=4$ and $x=-1$', 'No solution']);
  M('CG-EQ-04', 'calg_eq', 'CA', 0, r`Solve $\dfrac{2}{x-1}+1=\dfrac{3}{x-1}$.`, '$x=2$', ['$x=1$', '$x=3$', 'No solution']);
  N('CG-EQ-05', 'calg_eq', 'CA', 0, r`Find the larger solution of $2x^2-3x-7=0$.`, (3 + Math.sqrt(65)) / 4, '', 0.01);
  M('CG-EQ-06', 'calg_eq', 'CA', 0, r`$(2+3i)(1-i)=$`, '$5+i$', ['$-1+i$', '$5-i$', '$2-3i$']);
  M('CG-SY-01', 'calg_sys', 'CA', 0, r`Solve the system $x+2y=7$, $3x-y=7$.`, '$(3,\\ 2)$', ['$(2,\\ 3)$', '$(1,\\ 3)$', '$(3,\\ -2)$']);
  M('CG-SY-02', 'calg_sys', 'CA', 0, r`Solve: $x+y+z=6$, $x-y+z=2$, $2x+y-z=1$. Give $(x,y,z)$.`, '$(1,\\ 2,\\ 3)$', ['$(3,\\ 2,\\ 1)$', '$(2,\\ 1,\\ 3)$', '$(1,\\ 3,\\ 2)$']);
  M('CG-SY-03', 'calg_sys', 'CA', 0, r`What is the inverse of $\begin{bmatrix}2&3\\1&4\end{bmatrix}$?`, r`$\dfrac15\begin{bmatrix}4&-3\\-1&2\end{bmatrix}$`,
    [r`$\dfrac15\begin{bmatrix}4&3\\1&2\end{bmatrix}$`, r`$\dfrac1{11}\begin{bmatrix}4&-3\\-1&2\end{bmatrix}$`, r`$\begin{bmatrix}\tfrac12&\tfrac13\\1&\tfrac14\end{bmatrix}$`]);
  M('CG-SY-04', 'calg_sys', 'CA', 0, r`How many real solutions does the system $x^2+y^2=25$, $y=x+1$ have?`, '2', ['0', '1', '4']);
  N('CG-SY-05', 'calg_sys', 'CA', 0, 'A chemist mixes a 30% acid solution with a 60% acid solution to make 12 L of a 50% solution. How many liters of the 30% solution are used?', 4, 'L');
  M('CG-SQ-01', 'calg_seq', 'CA', 0, r`An arithmetic sequence has $a_1=3$ and common difference 4. What is $a_{20}$?`, '79', ['83', '80', '76']);
  N('CG-SQ-02', 'calg_seq', 'CA', 0, r`Find the sum of the first 10 terms of the geometric sequence $3, 6, 12, 24, \dots$`, 3 * (Math.pow(2, 10) - 1), '');
  M('CG-SQ-03', 'calg_seq', 'CA', 0, r`What is the coefficient of $x^3$ in the expansion of $(x+2)^5$?`, '40', ['10', '80', '20']);
  M('CG-SQ-04', 'calg_seq', 'CA', 0, 'In how many ways can a committee of 3 people be chosen from 8 people?', '56', ['336', '24', '512']);
  M('CG-SQ-05', 'calg_seq', 'CA', 0, r`$\dfrac{6!}{4!}=$`, '30', ['2', '1.5', '720']);

  // ================================================================ DIFFERENTIAL EQUATIONS (Zill)
  M('DE-1-01', 'de1', 'DE', 0, r`What is the general solution of $y'+2y=4$?`, r`$y=2+Ce^{-2x}$`, [r`$y=2+Ce^{2x}$`, r`$y=4x+Ce^{-2x}$`, r`$y=Ce^{-2x}$`]);
  M('DE-1-02', 'de1', 'DE', 0, r`What is the general solution of $xy'+y=x^2$ for $x>0$?`, r`$y=\dfrac{x^2}{3}+\dfrac{C}{x}$`, [r`$y=\dfrac{x^2}{3}+C$`, r`$y=\dfrac{x^3}{3}+\dfrac{C}{x}$`, r`$y=\dfrac{x}{3}+\dfrac{C}{x^2}$`]);
  M('DE-1-03', 'de1', 'DE', 0, r`The equation $(2xy+3)\,dx+(x^2-1)\,dy=0$ is exact. Its solution is`, r`$x^2y+3x-y=C$`, [r`$x^2y+3x=C$`, r`$x^2y-y=C$`, r`$2xy+3x-y=C$`]);
  M('DE-1-04', 'de1', 'DE', 0, r`Classify $y''+xy=\sin x$.`, 'Second order, linear, nonhomogeneous', ['Second order, nonlinear', 'First order, linear', 'Second order, linear, homogeneous']);
  M('DE-1-05', 'de1', 'DE', 0, r`What is the general solution of $\dfrac{dy}{dx}=e^{x-y}$?`, r`$e^{y}=e^{x}+C$`, [r`$y=e^{x}+C$`, r`$e^{-y}=e^{x}+C$`, r`$e^{y}=-e^{x}+C$`]);
  N('DE-M-01', 'de_model', 'DE', 0, 'By Newton\u2019s law of cooling, an object at 100 °C in a 20 °C room cools to 60 °C in 10 minutes. What is its temperature after 20 minutes?', 40, '°C');
  N('DE-M-02', 'de_model', 'DE', 0, 'A 500 L tank of brine holds 20 kg of salt. Pure water flows in at 5 L/min and the well-mixed solution flows out at 5 L/min. How much salt remains after 60 minutes?', 20 * Math.exp(-0.6), 'kg');
  N('DE-M-03', 'de_model', 'DE', 0, 'A bacteria population grows at a rate proportional to its size and doubles in 5 hours. How long does it take to triple?', 5 * Math.log(3) / Math.log(2), 'h');
  N('DE-M-04', 'de_model', 'DE', 0, r`A series circuit has $L=0.5$ H, $R=10\ \Omega$ and a 12 V battery, with $i(0)=0$. From $L\,i'+Ri=E$, find the current at $t=0.05$ s.`, 1.2 * (1 - Math.exp(-1)), 'A');
  M('DE-2-01', 'de2', 'DE', 0, r`What is the general solution of $y''-5y'+6y=0$?`, r`$y=c_1e^{2x}+c_2e^{3x}$`, [r`$y=c_1e^{-2x}+c_2e^{-3x}$`, r`$y=c_1e^{2x}+c_2xe^{2x}$`, r`$y=c_1\cos 2x+c_2\sin 3x$`]);
  M('DE-2-02', 'de2', 'DE', 0, r`What is the general solution of $y''+4y'+13y=0$?`, r`$y=e^{-2x}(c_1\cos 3x+c_2\sin 3x)$`, [r`$y=e^{2x}(c_1\cos 3x+c_2\sin 3x)$`, r`$y=e^{-3x}(c_1\cos 2x+c_2\sin 2x)$`, r`$y=c_1e^{-2x}+c_2e^{3x}$`]);
  M('DE-2-03', 'de2', 'DE', 0, r`What is the general solution of $y''-4y'+4y=0$?`, r`$y=(c_1+c_2x)e^{2x}$`, [r`$y=c_1e^{2x}+c_2e^{-2x}$`, r`$y=(c_1+c_2x)e^{-2x}$`, r`$y=c_1\cos 2x+c_2\sin 2x$`]);
  M('DE-2-04', 'de2', 'DE', 0, r`Using undetermined coefficients on $y''-y=e^{x}$, the correct form to try for $y_p$ is`, r`$Axe^{x}$`, [r`$Ae^{x}$`, r`$Ax^2e^{x}$`, r`$Ae^{x}+B$`]);
  M('DE-2-05', 'de2', 'DE', 0, r`A particular solution of $y''+y=3$ is`, '$y_p=3$', ['$y_p=3x$', r`$y_p=3\sin x$`, r`$y_p=\tfrac13$`]);
  M('DE-2-06', 'de2', 'DE', 0, r`What is the general solution of the Cauchy\u2013Euler equation $x^2y''-2xy'-4y=0$ for $x>0$?`, r`$y=c_1x^{4}+c_2x^{-1}$`, [r`$y=c_1x^{-4}+c_2x$`, r`$y=c_1e^{4x}+c_2e^{-x}$`, r`$y=c_1x^{2}+c_2x^{-2}$`]);
  M('DE-2-07', 'de2', 'DE', 0, r`What is the Wronskian of $e^{x}$ and $e^{2x}$?`, r`$e^{3x}$`, [r`$-e^{3x}$`, r`$e^{2x}$`, '$0$']);
  N('DE-V-01', 'de_vib', 'DE', 0, 'A 2 kg mass hangs on a spring with k = 50 N/m and no damping. What is the angular frequency of its free oscillation?', 5, 'rad/s');
  M('DE-V-02', 'de_vib', 'DE', 0, r`The motion $x''+6x'+9x=0$ is`, 'critically damped', ['underdamped', 'overdamped', 'undamped']);
  M('DE-V-03', 'de_vib', 'DE', 0, r`For $x''+16x=\cos(\omega t)$, pure resonance occurs when $\omega=$`, '$4$', ['$16$', '$2$', '$8$']);
  N('DE-V-04', 'de_vib', 'DE', 0, r`A 1 kg mass on a spring obeys $x''+6x'+25x=0$. What is its quasi-frequency (the $\beta$ in $e^{\alpha t}\cos\beta t$)?`, 4, 'rad/s');
  M('DE-L-01', 'lap', 'DE', 0, r`$\mathcal{L}\{e^{3t}\}=$`, r`$\dfrac{1}{s-3}$`, [r`$\dfrac{1}{s+3}$`, r`$\dfrac{3}{s}$`, r`$\dfrac{s}{s-3}$`]);
  M('DE-L-02', 'lap', 'DE', 0, r`$\mathcal{L}\{t^2\}=$`, r`$\dfrac{2}{s^3}$`, [r`$\dfrac{1}{s^3}$`, r`$\dfrac{2}{s^2}$`, r`$\dfrac{s^2}{2}$`]);
  M('DE-L-03', 'lap', 'DE', 0, r`$\mathcal{L}^{-1}\!\left\{\dfrac{1}{s^2+9}\right\}=$`, r`$\tfrac13\sin 3t$`, [r`$\sin 3t$`, r`$\cos 3t$`, r`$\tfrac19\sin 9t$`]);
  M('DE-L-04', 'lap', 'DE', 0, r`For $y'+2y=0$ with $y(0)=3$, the transform $Y(s)$ is`, r`$\dfrac{3}{s+2}$`, [r`$\dfrac{3}{s-2}$`, r`$\dfrac{1}{s+2}$`, r`$\dfrac{3s}{s+2}$`]);
  M('DE-L-05', 'lap', 'DE', 0, r`$\mathcal{L}\{e^{2t}\sin t\}=$`, r`$\dfrac{1}{(s-2)^2+1}$`, [r`$\dfrac{1}{(s+2)^2+1}$`, r`$\dfrac{s-2}{(s-2)^2+1}$`, r`$\dfrac{2}{s^2+1}$`]);
  M('DE-L-06', 'lap', 'DE', 0, r`$\mathcal{L}\{\mathcal{U}(t-2)\}$, the transform of the unit step at $t=2$, is`, r`$\dfrac{e^{-2s}}{s}$`, [r`$\dfrac{e^{2s}}{s}$`, r`$e^{-2s}$`, r`$\dfrac{1}{s-2}$`]);
  M('DE-S-01', 'desys', 'DE', 0, r`What is the general solution of $\mathbf{X}'=\begin{bmatrix}1&2\\2&1\end{bmatrix}\mathbf{X}$?`,
    r`$c_1\begin{bmatrix}1\\1\end{bmatrix}e^{3t}+c_2\begin{bmatrix}1\\-1\end{bmatrix}e^{-t}$`, [r`$c_1\begin{bmatrix}1\\-1\end{bmatrix}e^{3t}+c_2\begin{bmatrix}1\\1\end{bmatrix}e^{-t}$`, r`$c_1\begin{bmatrix}1\\1\end{bmatrix}e^{t}+c_2\begin{bmatrix}1\\-1\end{bmatrix}e^{2t}$`, r`$c_1\begin{bmatrix}1\\2\end{bmatrix}e^{3t}+c_2\begin{bmatrix}2\\1\end{bmatrix}e^{-t}$`]);
  M('DE-S-02', 'desys', 'DE', 0, r`For $\mathbf{X}'=\begin{bmatrix}0&1\\-4&0\end{bmatrix}\mathbf{X}$, the origin is`, 'a center', ['a saddle point', 'a stable node', 'an unstable spiral']);
  M('DE-S-03', 'desys', 'DE', 0, r`A linear system $\mathbf{X}'=A\mathbf{X}$ has eigenvalues $-2$ and $-5$. The origin is`, 'a stable node', ['an unstable node', 'a saddle point', 'a center']);
  M('DE-S-04', 'desys', 'DE', 0, r`Writing $y''+3y'+2y=0$ as a system with $x_1=y$, $x_2=y'$ gives`, r`$x_1'=x_2,\ \ x_2'=-2x_1-3x_2$`, [r`$x_1'=x_2,\ \ x_2'=2x_1+3x_2$`, r`$x_1'=-3x_1,\ \ x_2'=-2x_2$`, r`$x_1'=x_2,\ \ x_2'=-3x_1-2x_2$`]);

  // ================================================================ LINEAR ALGEBRA (Lay)
  M('LA-SY-01', 'la_sys', 'LA', 0, r`A system's augmented matrix row reduces to $\left[\begin{array}{cc|c}1&2&3\\0&0&1\end{array}\right]$. The system has`, 'no solution', ['exactly one solution', 'infinitely many solutions', 'exactly two solutions']);
  M('LA-SY-02', 'la_sys', 'LA', 0, r`Any set of three vectors in $\mathbb{R}^2$ is`, 'linearly dependent', ['linearly independent', 'a basis for $\\mathbb{R}^2$', 'a spanning set for $\\mathbb{R}^3$']);
  M('LA-SY-03', 'la_sys', 'LA', 0, r`For what value of $h$ are $\begin{bmatrix}1\\2\end{bmatrix}$ and $\begin{bmatrix}3\\h\end{bmatrix}$ linearly dependent?`, '$h=6$', ['$h=3$', '$h=-6$', '$h=2$']);
  M('LA-SY-04', 'la_sys', 'LA', 0, r`What is the rank of $\begin{bmatrix}1&2&3\\2&4&6\\1&1&1\end{bmatrix}$?`, '2', ['1', '3', '0']);
  M('LA-SY-05', 'la_sys', 'LA', 0, 'The coefficient matrix of a consistent system is 3 × 5 with 3 pivot columns. How many free variables does the system have?', '2', ['3', '5', '0']);
  M('LA-MA-01', 'la_mat', 'LA', 0, r`$A$ is $2\times 3$ and $B$ is $3\times 4$. The product $AB$ is`, r`$2\times 4$`, [r`$3\times 3$`, r`$4\times 2$`, 'undefined']);
  M('LA-MA-02', 'la_mat', 'LA', 0, r`What is the inverse of $\begin{bmatrix}1&2\\3&4\end{bmatrix}$?`, r`$\begin{bmatrix}-2&1\\1.5&-0.5\end{bmatrix}$`, [r`$\begin{bmatrix}4&-2\\-3&1\end{bmatrix}$`, r`$\begin{bmatrix}1&\tfrac12\\\tfrac13&\tfrac14\end{bmatrix}$`, r`$\begin{bmatrix}2&-1\\-1.5&0.5\end{bmatrix}$`]);
  M('LA-MA-03', 'la_mat', 'LA', 0, r`$\begin{bmatrix}1&2\\0&1\end{bmatrix}\begin{bmatrix}3\\4\end{bmatrix}=$`, r`$\begin{bmatrix}11\\4\end{bmatrix}$`, [r`$\begin{bmatrix}3\\8\end{bmatrix}$`, r`$\begin{bmatrix}7\\4\end{bmatrix}$`, r`$\begin{bmatrix}11\\3\end{bmatrix}$`]);
  M('LA-MA-04', 'la_mat', 'LA', 0, r`$(AB)^T=$`, r`$B^TA^T$`, [r`$A^TB^T$`, r`$BA$`, r`$A^{-1}B^{-1}$`]);
  M('LA-MA-05', 'la_mat', 'LA', 0, r`$A$ is an invertible $n\times n$ matrix. Which statement must be true?`, r`$A\mathbf{x}=\mathbf{0}$ has only the trivial solution`, [r`$\det A=0$`, 'The columns of $A$ are linearly dependent', r`$\operatorname{rank}A<n$`]);
  M('LA-DT-01', 'la_det', 'LA', 0, r`$\det\begin{bmatrix}2&0&1\\1&3&2\\1&1&1\end{bmatrix}=$`, '$0$', ['$4$', '$-2$', '$2$']);
  M('LA-DT-02', 'la_det', 'LA', 0, r`$A$ is $3\times 3$ with $\det A=5$. What is $\det(2A)$?`, '$40$', ['$10$', '$20$', '$25$']);
  M('LA-DT-03', 'la_det', 'LA', 0, 'Swapping two rows of a square matrix', 'multiplies the determinant by −1', ['leaves the determinant unchanged', 'makes the determinant zero', 'multiplies the determinant by 2']);
  M('LA-DT-04', 'la_det', 'LA', 0, r`$\det\begin{bmatrix}3&5&7\\0&2&9\\0&0&4\end{bmatrix}=$`, '$24$', ['$9$', '$0$', '$-24$']);
  M('LA-VS-01', 'la_vs', 'LA', 0, r`Which set is a subspace of $\mathbb{R}^3$?`, r`$\{(x,y,z): x+2y-z=0\}$`, [r`$\{(x,y,z): x+y+z=1\}$`, r`$\{(x,y,z): x\ge 0\}$`, r`$\{(x,y,z): xy=0\}$`]);
  M('LA-VS-02', 'la_vs', 'LA', 0, r`A $4\times 6$ matrix has rank 4. What is the dimension of its null space?`, '2', ['4', '6', '0']);
  M('LA-VS-03', 'la_vs', 'LA', 0, r`A basis for the column space of $A$ is formed by`, 'the pivot columns of $A$ itself', ['the pivot columns of the echelon form of $A$', 'the nonzero rows of $A$', 'all the columns of $A$']);
  M('LA-VS-04', 'la_vs', 'LA', 0, r`What is the dimension of $\mathbb{P}_3$, the polynomials of degree at most 3?`, '4', ['3', '2', 'infinite']);
  M('LA-EG-01', 'la_eig', 'LA', 0, r`What are the eigenvalues of $\begin{bmatrix}4&1\\2&3\end{bmatrix}$?`, '$2$ and $5$', ['$4$ and $3$', '$1$ and $6$', '$-2$ and $-5$']);
  M('LA-EG-02', 'la_eig', 'LA', 0, r`Which is an eigenvector of $\begin{bmatrix}2&0\\0&3\end{bmatrix}$ for eigenvalue 3?`, r`$\begin{bmatrix}0\\1\end{bmatrix}$`, [r`$\begin{bmatrix}1\\0\end{bmatrix}$`, r`$\begin{bmatrix}1\\1\end{bmatrix}$`, r`$\begin{bmatrix}3\\2\end{bmatrix}$`]);
  M('LA-EG-03', 'la_eig', 'LA', 0, r`What are the eigenvalues of $\begin{bmatrix}1&4\\0&-2\end{bmatrix}$?`, '$1$ and $-2$', ['$1$ and $4$', '$-1$ and $2$', '$5$ and $-2$']);
  M('LA-EG-04', 'la_eig', 'LA', 0, r`If $A=PDP^{-1}$ with $D$ diagonal, then $A^k=$`, r`$PD^kP^{-1}$`, [r`$P^kD^kP^{-k}$`, r`$D^k$`, r`$P^{-1}D^kP$`]);
  M('LA-EG-05', 'la_eig', 'LA', 0, r`What are the eigenvalues of $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$?`, r`$\pm i$`, [r`$\pm 1$`, '$0$ and $1$', r`$1$ (repeated)`]);
  M('LA-OR-01', 'la_orth', 'LA', 0, r`What is the orthogonal projection of $\mathbf{y}=(3,4)$ onto $\mathbf{u}=(1,1)$?`, r`$(3.5,\ 3.5)$`, [r`$(7,\ 7)$`, r`$(3,\ 0)$`, r`$(1,\ 1)$`]);
  M('LA-OR-02', 'la_orth', 'LA', 0, r`Which vector is orthogonal to $(1,2,-1)$?`, r`$(3,-1,1)$`, [r`$(1,1,1)$`, r`$(2,1,0)$`, r`$(0,1,1)$`]);
  M('LA-OR-03', 'la_orth', 'LA', 0, r`The least-squares solutions of $A\mathbf{x}=\mathbf{b}$ satisfy`, r`$A^TA\mathbf{x}=A^T\mathbf{b}$`, [r`$AA^T\mathbf{x}=\mathbf{b}$`, r`$A\mathbf{x}=A^T\mathbf{b}$`, r`$\mathbf{x}=A^{-1}\mathbf{b}$ always`]);
  M('LA-OR-04', 'la_orth', 'LA', 0, r`What is the length of $(2,-1,2)$?`, '$3$', ['$9$', '$5$', r`$\sqrt5$`]);
  M('LA-OR-05', 'la_orth', 'LA', 0, r`If $Q$ has orthonormal columns, then`, r`$Q^TQ=I$`, [r`$QQ^T=I$ always`, r`$\det Q=0$`, r`$Q^T=Q$`]);

  // ================================================================ STATISTICS (Walpole)
  N('ST-DS-01', 'st_desc', 'ST', 0, 'Find the mean of 4, 8, 6, 5, 7.', 6, '');
  N('ST-DS-02', 'st_desc', 'ST', 0, 'Find the sample standard deviation of 2, 4, 4, 4, 5, 5, 7, 9.', Math.sqrt(32 / 7), '');
  M('ST-DS-03', 'st_desc', 'ST', 0, 'What is the median of 3, 9, 1, 7, 5, 11?', '6', ['5', '7', '36']);
  M('ST-DS-04', 'st_desc', 'ST', 0, 'In a distribution that is strongly skewed to the right, usually', 'the mean is greater than the median', ['the mean is less than the median', 'the mean equals the median', 'the mode is greater than the mean']);
  N('ST-PR-01', 'st_prob', 'ST', 0, r`$P(A)=0.5$, $P(B)=0.4$ and $P(A\cap B)=0.2$. Find $P(A\cup B)$.`, 0.7, '');
  M('ST-PR-02', 'st_prob', 'ST', 0, r`$P(A)=0.5$, $P(B)=0.4$ and $P(A\cap B)=0.2$. Are $A$ and $B$ independent?`, r`Yes, because $P(A\cap B)=P(A)P(B)$`, ['No, because they can happen together', r`No, because $P(A)+P(B)\ne 1$`, 'Yes, because they are mutually exclusive']);
  N('ST-PR-03', 'st_prob', 'ST', 0, 'A disease affects 1% of people. A test detects it 95% of the time when present and gives a false positive 5% of the time when absent. If a person tests positive, what is the probability they have the disease?', 0.0095 / (0.0095 + 0.0495), '');
  N('ST-PR-04', 'st_prob', 'ST', 0, 'Two fair dice are rolled. What is the probability that the sum is 7?', 1 / 6, '');
  N('ST-PR-05', 'st_prob', 'ST', 0, 'Two cards are drawn without replacement from a standard 52-card deck. What is the probability that both are aces?', 4 / 52 * 3 / 51, '');
  N('ST-DI-01', 'st_disc', 'ST', 0, r`$X$ is binomial with $n=10$ and $p=0.3$. Find $P(X=2)$.`, C(10, 2) * 0.09 * Math.pow(0.7, 8), '');
  N('ST-DI-02', 'st_disc', 'ST', 0, r`$X$ is binomial with $n=20$ and $p=0.4$. What is the variance of $X$?`, 4.8, '');
  N('ST-DI-03', 'st_disc', 'ST', 0, r`Calls arrive as a Poisson process averaging 3 per hour. What is the probability of no calls in an hour?`, Math.exp(-3), '');
  N('ST-DI-04', 'st_disc', 'ST', 0, r`$X$ is Poisson with mean 2. Find $P(X\le 1)$.`, 3 * Math.exp(-2), '');
  N('ST-DI-05', 'st_disc', 'ST', 0, r`$X$ takes the values 0, 1 and 2 with probabilities 0.2, 0.5 and 0.3. Find $E(X)$.`, 1.1, '');
  N('ST-NO-01', 'st_norm', 'ST', 0, r`$X$ is normal with mean 100 and standard deviation 15. Find $P(X>130)$. (Use $P(Z<2)=0.9772$.)`, 0.0228, '', 0.005);
  N('ST-NO-02', 'st_norm', 'ST', 0, r`$X$ is normal with mean 50 and standard deviation 10. Find $P(40<X<60)$. (Use $P(Z<1)=0.8413$.)`, 0.6826, '', 0.005);
  N('ST-NO-03', 'st_norm', 'ST', 0, 'Samples of size 36 are drawn from a population with standard deviation 12. What is the standard error of the sample mean?', 2, '');
  N('ST-NO-04', 'st_norm', 'ST', 0, r`A population has mean 70 and standard deviation 8. For samples of size 64, find $P(\bar X>72)$. (Use $P(Z<2)=0.9772$.)`, 0.0228, '', 0.005);
  M('ST-NO-05', 'st_norm', 'ST', 0, 'The central limit theorem says that for large samples, the sampling distribution of the mean is', 'approximately normal, whatever the shape of the population', ['exactly the same shape as the population', 'approximately uniform', 'normal only if the population is normal']);
  N('ST-IN-01', 'st_inf', 'ST', 0, r`A sample of 25 has mean 50, and $\sigma=10$ is known. What is the margin of error of a 95% confidence interval for $\mu$? (Use $z=1.96$.)`, 1.96 * 10 / 5, '');
  N('ST-IN-02', 'st_inf', 'ST', 0, r`With $\sigma=10$, what is the smallest sample size giving a 95% margin of error of at most 2? (Use $z=1.96$.)`, 97, '', 0.001);
  M('ST-IN-03', 'st_inf', 'ST', 0, r`A test gives a p-value of 0.03. At significance level $\alpha=0.05$ you should`, r`reject $H_0$`, [r`fail to reject $H_0$`, r`accept $H_0$ as proven`, r`reject $H_1$`]);
  N('ST-IN-04', 'st_inf', 'ST', 0, r`Testing $H_0:\mu=100$ with $\sigma=12$ known, a sample of 36 has mean 103. What is the z test statistic?`, 1.5, '');
  M('ST-IN-05', 'st_inf', 'ST', 0, 'A Type I error is', r`rejecting $H_0$ when it is true`, [r`failing to reject $H_0$ when it is false`, r`rejecting $H_0$ when it is false`, 'using the wrong test']);
  N('ST-IN-06', 'st_inf', 'ST', 0, r`Testing $H_0:\mu=12$, a sample of 16 has mean 12.5 and standard deviation 1.2. What is the t statistic?`, 0.5 / 0.3, '');
  M('ST-IN-07', 'st_inf', 'ST', 0, 'Keeping the sample the same, which change makes a confidence interval wider?', 'Raising the confidence level from 90% to 99%', ['Lowering the confidence level', 'Using a larger sample', 'Using a smaller population standard deviation']);
  M('ST-RG-01', 'st_reg', 'ST', 0, 'A correlation coefficient of r = −0.9 indicates', 'a strong negative linear relationship', ['a weak negative relationship', 'no relationship', 'that x causes y to decrease']);
  N('ST-RG-02', 'st_reg', 'ST', 0, 'Fit a least-squares line to the points (1, 2), (2, 4), (3, 5), (4, 4), (5, 5). What is the slope?', 0.6, '');
  N('ST-RG-03', 'st_reg', 'ST', 0, 'Fit a least-squares line to the points (1, 2), (2, 4), (3, 5), (4, 4), (5, 5). What is the y-intercept?', 2.2, '');
  M('ST-RG-04', 'st_reg', 'ST', 0, r`A regression has $r^2=0.81$. This means`, '81% of the variation in y is explained by the linear relationship with x', ['the slope is 0.81', '81% of the points lie on the line', 'the correlation is 0.81']);
})(window.CBE);
