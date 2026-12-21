/* Calculus-based physics bank (AP Physics C: Mechanics and E&M). Level C. Right answer first. */
(function (L) {
  'use strict';
  var M = L.M, N = L.N, r = String.raw, g = 9.8, k = 8.99e9, e0 = 8.85e-12, mu0 = 4 * Math.PI * 1e-7;

  // ---------------------------------------------------------------- mechanics
  N('PC-KIN-01', 'kin', 'C', 0, r`A particle's position is $x(t)=2t^3-5t^2+4$ (meters, seconds). What is its acceleration at $t=2$ s?`, 14, 'm/s²');
  N('PC-KIN-02', 'kin', 'C', 0, r`A particle has acceleration $a(t)=6t$, with $v(0)=2$ m/s and $x(0)=0$. Where is it at $t=2$ s?`, 12, 'm');
  N('PC-KIN-03', 'kin', 'C', 0, r`A particle's velocity is $v(t)=3t^2-12$ (m/s). What is its displacement from $t=0$ to $t=3$ s? (Include the sign.)`, -9, 'm');
  M('PC-DYN-01', 'dyn', 'C', 0, r`An object of mass $m$ is dropped from rest and feels air drag $-bv$. Which gives its speed?`, r`$v(t)=\dfrac{mg}{b}\left(1-e^{-bt/m}\right)$`,
    [r`$v(t)=\dfrac{mg}{b}e^{-bt/m}$`, r`$v(t)=gt\,e^{-bt/m}$`, r`$v(t)=\dfrac{mg}{b}\left(1-e^{-bt}\right)$`]);
  N('PC-DYN-02', 'dyn', 'C', 0, r`A net force $F(t)=6t^2$ N acts on a 3.0 kg object that starts from rest. How fast is it moving at $t=2.0$ s?`, 16 / 3, 'm/s');
  M('PC-DYN-03', 'dyn', 'C', 0, r`A block slides with initial speed $v_0$ and feels only a drag force $-bv$. The total distance it slides before stopping is`, r`$\dfrac{mv_0}{b}$`,
    [r`$\dfrac{v_0^2}{2b}$`, r`$\dfrac{mv_0^2}{2b}$`, 'infinite, because $v$ never reaches zero']);
  N('PC-CIR-01', 'circ', 'C', 0, 'What is the escape speed from the Earth\u2019s surface? (M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m, G = 6.67 × 10⁻¹¹ N·m²/kg²)', Math.sqrt(2 * 6.67e-11 * 5.97e24 / 6.37e6), 'm/s');
  M('PC-CIR-02', 'circ', 'C', 0, r`A car takes a frictionless curve of radius $R$ banked at angle $\theta$. The speed at which it needs no friction satisfies`, r`$\tan\theta=\dfrac{v^2}{Rg}$`,
    [r`$\sin\theta=\dfrac{v^2}{Rg}$`, r`$\cos\theta=\dfrac{v^2}{Rg}$`, r`$\tan\theta=\dfrac{Rg}{v^2}$`]);
  N('PC-NRG-01', 'nrg', 'C', 0, r`A force $F(x)=3x^2$ N acts along the $x$-axis. How much work does it do from $x=0$ to $x=2$ m?`, 8, 'J');
  M('PC-NRG-02', 'nrg', 'C', 0, r`A particle moves along the $x$-axis with potential energy $U(x)=x^3-3x$. Where is it in stable equilibrium?`, '$x=1$', ['$x=-1$', '$x=0$', r`$x=\sqrt3$`]);
  N('PC-NRG-03', 'nrg', 'C', 0, r`A nonlinear spring pushes back with force $F=-(50x+200x^3)$ N. How much work does it take to compress it 0.20 m from its natural length?`, 25 * 0.04 + 50 * 0.0016, 'J');
  N('PC-NRG-04', 'nrg', 'C', 0, r`A net force $F=4t$ N acts on a 2.0 kg object that starts from rest. What power does the force deliver at $t=3.0$ s?`, 108, 'W');
  N('PC-MOM-01', 'mom', 'C', 0, r`A 3.0 m rod lies along the $x$-axis from $x=0$ to $x=3$ m. Its linear density is $\lambda=kx$. Where is its center of mass?`, 2, 'm');
  N('PC-MOM-02', 'mom', 'C', 0, r`During a collision, a ball feels force $F(t)=1200\,t\,(0.05-t)$ N from $t=0$ to $t=0.05$ s. What impulse does it receive?`, 1200 * (0.05 * 0.0025 / 2 - Math.pow(0.05, 3) / 3), 'N·s');
  N('PC-ROT-01', 'rot', 'C', 0, 'What is the moment of inertia of a uniform 2.0 kg rod, 1.5 m long, about an axis through one end perpendicular to the rod?', 2 * 1.5 * 1.5 / 3, 'kg·m²');
  M('PC-ROT-02', 'rot', 'C', 0, r`A uniform rod of length $L$ is pivoted at one end and released from rest in a horizontal position. Its angular acceleration at release is`, r`$\dfrac{3g}{2L}$`, [r`$\dfrac{g}{L}$`, r`$\dfrac{3g}{L}$`, r`$\dfrac{g}{2L}$`]);
  N('PC-ROT-03', 'rot', 'C', 0, 'A solid sphere rolls without slipping from rest down a ramp, dropping 2.0 m in height. How fast is it moving at the bottom?', Math.sqrt(10 * g * 2 / 7), 'm/s');
  M('PC-ROT-04', 'rot', 'C', 0, r`What is the moment of inertia of a uniform disk (mass $M$, radius $R$) about an axis perpendicular to it through a point on its rim?`, r`$\tfrac32 MR^2$`, [r`$\tfrac12 MR^2$`, r`$MR^2$`, r`$2MR^2$`]);
  N('PC-ROT-05', 'rot', 'C', 0, 'A disk with moment of inertia 2.0 kg·m² spins at 3.0 rad/s. A ring with moment of inertia 1.0 kg·m², not spinning, is dropped onto it and they spin together. What is their angular speed?', 2, 'rad/s');
  N('PC-SHM-01', 'shm', 'C', 0, r`An object's position is $x(t)=0.20\cos(5t)$ (meters, seconds). What is its maximum acceleration?`, 5, 'm/s²');
  M('PC-SHM-02', 'shm', 'C', 0, r`What is the period of small oscillations of a uniform rod of length $L$ swinging about one end?`, r`$2\pi\sqrt{\dfrac{2L}{3g}}$`, [r`$2\pi\sqrt{\dfrac{L}{g}}$`, r`$2\pi\sqrt{\dfrac{L}{3g}}$`, r`$2\pi\sqrt{\dfrac{3L}{2g}}$`]);

  // ---------------------------------------------------------------- electricity and magnetism
  N('PC-EST-01', 'estat', 'C', 0, 'A thin 0.20 m rod carries 4.0 nC spread evenly along it. What is the electric field on the rod\u2019s axis, 0.10 m beyond one end? (k = 8.99 × 10⁹ N·m²/C²)', k * 4e-9 / (0.1 * 0.3), 'N/C');
  N('PC-EST-02', 'estat', 'C', 0, r`The potential along the $x$-axis is $V(x)=3x^2-2x$ volts. What is $E_x$ at $x=1$ m? (Include the sign.)`, -4, 'V/m');
  M('PC-EST-03', 'estat', 'C', 0, 'A thin ring carries charge spread evenly around it. The electric field at the center of the ring is', 'zero', [r`$\dfrac{kQ}{R^2}$, directed outward`, r`$\dfrac{kQ}{R}$`, 'infinite']);
  N('PC-EST-04', 'estat', 'C', 0, 'A thin ring of radius 0.10 m carries 5.0 nC. What is the electric potential at its center? (k = 8.99 × 10⁹ N·m²/C²)', k * 5e-9 / 0.1, 'V');
  M('PC-GAU-01', 'gauss', 'C', 0, r`Inside a uniformly charged solid insulating sphere ($r<R$), the electric field is`, r`proportional to $r$`, ['zero', r`proportional to $\dfrac{1}{r^2}$`, 'the same everywhere']);
  N('PC-GAU-02', 'gauss', 'C', 0, 'A very long line carries 2.0 μC per meter. What is the electric field 0.050 m from the line? (ε₀ = 8.85 × 10⁻¹² C²/(N·m²))', 2e-6 / (2 * Math.PI * e0 * 0.05), 'N/C');
  M('PC-GAU-03', 'gauss', 'C', 0, r`A point charge $q$ sits at the center of a cube. What is the electric flux through one face of the cube?`, r`$\dfrac{q}{6\varepsilon_0}$`, [r`$\dfrac{q}{\varepsilon_0}$`, '$0$', r`$\dfrac{q}{4\pi\varepsilon_0}$`]);
  N('PC-GAU-04', 'gauss', 'C', 0, 'A very large flat sheet carries 3.0 μC/m². What is the electric field near it? (ε₀ = 8.85 × 10⁻¹² C²/(N·m²))', 3e-6 / (2 * e0), 'N/C');
  M('PC-CAP-01', 'cap', 'C', 0, r`A dielectric with constant $\kappa$ is slid into a capacitor that stays connected to a battery. The charge on the capacitor`, r`becomes $\kappa$ times larger`, [r`becomes $\tfrac{1}{\kappa}$ as large`, 'stays the same', r`becomes $\kappa^2$ times larger`]);
  N('PC-CAP-02', 'cap', 'C', 0, 'A coaxial capacitor is 0.50 m long with inner radius 1.0 mm and outer radius 4.0 mm (vacuum between). What is its capacitance? (ε₀ = 8.85 × 10⁻¹² C²/(N·m²))', 2 * Math.PI * e0 * 0.5 / Math.log(4), 'F');
  N('PC-RC-01', 'circuit', 'C', 0, 'An uncharged 50 μF capacitor charges through a 2.0 kΩ resistor from a battery. How long until it reaches half of its final charge?', 2000 * 50e-6 * Math.log(2), 's');
  M('PC-RC-02', 'circuit', 'C', 0, 'A capacitor discharges through a resistor. After one time constant, its charge is about', '37% of the starting charge', ['63% of the starting charge', '50% of the starting charge', 'zero']);
  N('PC-RC-03', 'circuit', 'C', 0, 'A 12 V battery, a 2.0 kΩ resistor and an uncharged capacitor are in series. What current flows just after the switch closes?', 12 / 2000, 'A');
  N('PC-BIO-01', 'mag', 'C', 0, 'A long solenoid has 2000 turns per meter and carries 1.5 A. What is the magnetic field inside it? (μ₀ = 4π × 10⁻⁷ T·m/A)', mu0 * 2000 * 1.5, 'T');
  M('PC-BIO-02', 'mag', 'C', 0, r`A long straight wire of radius $R$ carries current $I$ spread evenly over its cross-section. Inside the wire ($r<R$), $B=$`, r`$\dfrac{\mu_0 I r}{2\pi R^2}$`, [r`$\dfrac{\mu_0 I}{2\pi r}$`, '$0$', r`$\dfrac{\mu_0 I}{2\pi R}$`]);
  N('PC-BIO-03', 'mag', 'C', 0, 'A proton (m = 1.67 × 10⁻²⁷ kg, q = 1.60 × 10⁻¹⁹ C) moves at 2.0 × 10⁶ m/s perpendicular to a 0.50 T magnetic field. What is the radius of its circular path?', 1.67e-27 * 2e6 / (1.6e-19 * 0.5), 'm');
  M('PC-BIO-04', 'mag', 'C', 0, r`What is the magnetic field at the center of a circular loop of radius $R$ carrying current $I$?`, r`$\dfrac{\mu_0 I}{2R}$`, [r`$\dfrac{\mu_0 I}{2\pi R}$`, r`$\dfrac{\mu_0 I}{4\pi R^2}$`, '$0$']);
  N('PC-IND-01', 'ind', 'C', 0, 'A 5.0 V battery is connected at t = 0 to a 0.20 H inductor in series with a 10 Ω resistor. What is the current at t = 0.020 s?', 0.5 * (1 - Math.exp(-1)), 'A');
  N('PC-IND-02', 'ind', 'C', 0, r`A one-turn loop of area 0.010 m² sits perpendicular to a magnetic field $B(t)=0.30t^2$ T. What is the size of the EMF at $t=2.0$ s?`, 0.01 * 0.6 * 2, 'V');
  N('PC-IND-03', 'ind', 'C', 0, 'How much energy is stored in a 0.50 H inductor carrying 4.0 A?', 4, 'J');
})(window.CBE);
