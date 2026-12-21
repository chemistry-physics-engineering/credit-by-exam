/* Calculus III (multivariable) bank. Level M. No calculator needed. Right answer first. */
(function (L) {
  'use strict';
  var M = L.M, r = String.raw;

  // ---------------------------------------------------------------- vectors, lines and planes
  M('MV-VEC-01', 'vec', 'M', 0, r`What is the angle between $\langle 1,2,2\rangle$ and $\langle 2,-1,2\rangle$?`, r`$\arccos\frac{4}{9}$`, [r`$\arccos\frac{4}{3}$`, r`$\frac{\pi}{2}$`, r`$\arccos\frac{2}{9}$`]);
  M('MV-VEC-02', 'vec', 'M', 0, r`$\langle 1,2,0\rangle\times\langle 0,1,3\rangle=$`, r`$\langle 6,-3,1\rangle$`, [r`$\langle 6,3,1\rangle$`, r`$\langle -6,3,-1\rangle$`, r`$\langle 0,2,0\rangle$`]);
  M('MV-VEC-03', 'vec', 'M', 0, r`Which is the plane through $(1,0,2)$ with normal vector $\langle 2,-1,3\rangle$?`, '$2x-y+3z=8$', ['$x+2z=8$', '$2x-y+3z=0$', '$2x-y+3z=5$']);
  M('MV-VEC-04', 'vec', 'M', 0, r`What is the area of the triangle with vertices $(0,0,0)$, $(1,2,0)$ and $(0,1,3)$?`, r`$\tfrac12\sqrt{46}$`, [r`$\sqrt{46}$`, r`$\tfrac12\sqrt{10}$`, '$2$']);
  M('MV-VEC-05', 'vec', 'M', 0, r`Which parametric line passes through $(1,2,3)$ parallel to $\langle 2,0,-1\rangle$?`, r`$\langle 1+2t,\ 2,\ 3-t\rangle$`, [r`$\langle 2+t,\ 2t,\ -1+3t\rangle$`, r`$\langle 1+2t,\ 2+t,\ 3-t\rangle$`, r`$\langle 2t,\ 0,\ -t\rangle$`]);

  // ---------------------------------------------------------------- partial derivatives and gradients
  M('MV-PD-01', 'pd', 'M', 0, r`If $f(x,y)=x^2y^3$, then $f_{xy}=$`, r`$6xy^2$`, [r`$2xy^3$`, r`$3x^2y^2$`, r`$6x^2y$`]);
  M('MV-PD-02', 'pd', 'M', 0, r`What is $\nabla f(1,2)$ for $f(x,y)=x^2+3xy$?`, r`$\langle 8,3\rangle$`, [r`$\langle 2,3\rangle$`, r`$\langle 8,6\rangle$`, r`$\langle 5,3\rangle$`]);
  M('MV-PD-03', 'pd', 'M', 0, r`What is the directional derivative of $f(x,y)=x^2+y^2$ at $(1,1)$ in the direction of $\langle 3,4\rangle$?`, r`$\tfrac{14}{5}$`, ['$14$', r`$2\sqrt2$`, r`$\tfrac{7}{5}$`]);
  M('MV-PD-04', 'pd', 'M', 0, r`What is the tangent plane to $z=x^2+y^2$ at $(1,2,5)$?`, r`$z=5+2(x-1)+4(y-2)$`, [r`$z=5+(x-1)+2(y-2)$`, r`$z=2x+4y$`, r`$z=5+4(x-1)+2(y-2)$`]);
  M('MV-PD-05', 'pd', 'M', 0, r`The point $(0,0)$ is a critical point of $f(x,y)=x^2-y^2$. It is`, 'a saddle point', ['a local minimum', 'a local maximum', 'not classifiable by the second derivative test']);
  M('MV-PD-06', 'pd', 'M', 0, r`What is the largest value of $xy$ subject to $x+y=10$?`, '$25$', ['$50$', '$100$', '$20$']);
  M('MV-PD-07', 'pd', 'M', 0, r`$z=x^2y$ with $x=t^2$ and $y=t^3$. What is $\dfrac{dz}{dt}$?`, r`$7t^6$`, [r`$t^7$`, r`$5t^4$`, r`$6t^5$`]);

  // ---------------------------------------------------------------- multiple integrals
  M('MV-INT-01', 'mint', 'M', 0, r`$\displaystyle\int_0^1\!\!\int_0^2 (x+y)\,dy\,dx=$`, '$3$', ['$2$', '$4$', r`$\tfrac32$`]);
  M('MV-INT-02', 'mint', 'M', 0, r`Reversing the order of integration, $\displaystyle\int_0^1\!\!\int_x^1 f(x,y)\,dy\,dx=$`, r`$\displaystyle\int_0^1\!\!\int_0^y f(x,y)\,dx\,dy$`,
    [r`$\displaystyle\int_0^1\!\!\int_y^1 f(x,y)\,dx\,dy$`, r`$\displaystyle\int_0^1\!\!\int_0^x f(x,y)\,dx\,dy$`, r`$\displaystyle\int_x^1\!\!\int_0^1 f(x,y)\,dx\,dy$`]);
  M('MV-INT-03', 'mint', 'M', 0, r`What is $\displaystyle\iint_D (x^2+y^2)\,dA$ where $D$ is the disk $x^2+y^2\le 1$?`, r`$\tfrac{\pi}{2}$`, [r`$\pi$`, r`$2\pi$`, r`$\tfrac{\pi}{4}$`]);
  M('MV-INT-04', 'mint', 'M', 0, r`Which integral gives the volume of a ball of radius 2?`, r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^2 \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$`,
    [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^2 \rho\sin\phi\,d\rho\,d\phi\,d\theta$`, r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{2\pi}\!\!\int_0^2 \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$`, r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi}\!\!\int_0^2 \rho^2\cos\phi\,d\rho\,d\phi\,d\theta$`]);
  M('MV-INT-05', 'mint', 'M', 0, r`$\displaystyle\iiint_B xyz\,dV$ over the box $0\le x\le 1$, $0\le y\le 2$, $0\le z\le 3$ equals`, r`$\tfrac92$`, ['$6$', '$9$', r`$\tfrac32$`]);
  M('MV-INT-06', 'mint', 'M', 0, r`When changing $\iint_D f(x,y)\,dA$ to polar coordinates, $dA$ becomes`, r`$r\,dr\,d\theta$`, [r`$dr\,d\theta$`, r`$r^2\,dr\,d\theta$`, r`$\tfrac1r\,dr\,d\theta$`]);

  // ---------------------------------------------------------------- vector calculus
  M('MV-VC-01', 'vcal', 'M', 0, r`What is the divergence of $\vec F=\langle x^2,\ yz,\ z\rangle$?`, '$2x+z+1$', ['$2x+y+1$', r`$\langle 2x, z, 1\rangle$`, '$x^2+yz+z$']);
  M('MV-VC-02', 'vcal', 'M', 0, r`What is the curl of $\vec F=\langle -y,\ x,\ 0\rangle$?`, r`$\langle 0,0,2\rangle$`, [r`$\langle 0,0,0\rangle$`, r`$\langle 0,0,-2\rangle$`, '$2$']);
  M('MV-VC-03', 'vcal', 'M', 0, r`$C$ is the unit circle traversed counterclockwise. $\displaystyle\oint_C (-y\,dx+x\,dy)=$`, r`$2\pi$`, ['$0$', r`$\pi$`, r`$4\pi$`]);
  M('MV-VC-04', 'vcal', 'M', 0, r`$\vec F=\langle 2xy,\ x^2\rangle$. What is $\displaystyle\int_C\vec F\cdot d\vec r$ along any path from $(0,0)$ to $(2,3)$?`, '$12$', ['$6$', '$0$', 'It depends on the path.']);
  M('MV-VC-05', 'vcal', 'M', 0, r`What is the outward flux of $\vec F=\langle x,y,z\rangle$ through the unit sphere?`, r`$4\pi$`, [r`$\tfrac{4\pi}{3}$`, '$0$', r`$12\pi$`]);
})(window.CBE);
