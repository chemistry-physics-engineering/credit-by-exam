/* Formula sheets shown in the side panel. TeX inside $...$ is typeset by MathJax. */
window.CBE_SHEETS = (function () {
  'use strict';
  function sec(title, eqs, note) {
    return '<h3>' + title + '</h3><div class="eqs">' + eqs.map(function (e) { return '<div>$' + e + '$</div>'; }).join('') + '</div>' + (note ? '<p class="note">' + note + '</p>' : '');
  }
  var math = '<p class="note">The real CLEP and AP calculus exams give no formula sheet. This one only has algebra, trig and geometry facts, so the calculus is still yours.</p>' +
    sec('Algebra', ['x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', 'a^2 - b^2 = (a-b)(a+b)', 'a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)',
      '\\log_b(xy) = \\log_b x + \\log_b y', '\\log_b x^n = n \\log_b x', '\\log_b x = \\dfrac{\\ln x}{\\ln b}', 'a^{m}a^{n} = a^{m+n} \\quad (a^m)^n = a^{mn}']) +
    sec('Trigonometry', ['\\sin^2\\theta + \\cos^2\\theta = 1 \\quad 1 + \\tan^2\\theta = \\sec^2\\theta', '\\sin 2\\theta = 2\\sin\\theta\\cos\\theta',
      '\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta', '\\cos 2\\theta = 1 - 2\\sin^2\\theta = 2\\cos^2\\theta - 1', '\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a \\sin b',
      '\\cos(a \\pm b) = \\cos a \\cos b \\mp \\sin a \\sin b', '\\sin^2\\theta = \\tfrac{1}{2}(1 - \\cos 2\\theta)', '\\cos^2\\theta = \\tfrac{1}{2}(1 + \\cos 2\\theta)',
      'c^2 = a^2 + b^2 - 2ab\\cos C', '\\dfrac{\\sin A}{a} = \\dfrac{\\sin B}{b}']) +
    '<h3>Unit circle</h3><table><tr><th>$\\theta$</th><td>$0$</td><td>$\\tfrac{\\pi}{6}$</td><td>$\\tfrac{\\pi}{4}$</td><td>$\\tfrac{\\pi}{3}$</td><td>$\\tfrac{\\pi}{2}$</td></tr>' +
    '<tr><th>$\\sin\\theta$</th><td>$0$</td><td>$\\tfrac12$</td><td>$\\tfrac{\\sqrt2}{2}$</td><td>$\\tfrac{\\sqrt3}{2}$</td><td>$1$</td></tr>' +
    '<tr><th>$\\cos\\theta$</th><td>$1$</td><td>$\\tfrac{\\sqrt3}{2}$</td><td>$\\tfrac{\\sqrt2}{2}$</td><td>$\\tfrac12$</td><td>$0$</td></tr></table>' +
    sec('Geometry', ['\\text{Circle: } A = \\pi r^2, \\; C = 2\\pi r', '\\text{Sphere: } V = \\tfrac43 \\pi r^3, \\; S = 4\\pi r^2', '\\text{Cylinder: } V = \\pi r^2 h',
      '\\text{Cone: } V = \\tfrac13 \\pi r^2 h', '\\text{Triangle: } A = \\tfrac12 bh', '\\text{Distance: } d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}']) +
    sec('Series facts', ['\\textstyle\\sum_{n=0}^{\\infty} ar^n = \\dfrac{a}{1-r}, \\; |r| < 1'], 'Shown for Calculus II and BC only as a reminder of notation.');

  var constA = sec('Constants', ['g = 9.8\\ \\mathrm{m/s^2}', 'G = 6.67 \\times 10^{-11}\\ \\mathrm{N\\,m^2/kg^2}', 'k = \\dfrac{1}{4\\pi\\varepsilon_0} = 8.99 \\times 10^{9}\\ \\mathrm{N\\,m^2/C^2}',
    'e = 1.60 \\times 10^{-19}\\ \\mathrm{C}', '\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{C^2/(N\\,m^2)}', '\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T\\,m/A}',
    'c = 3.00 \\times 10^{8}\\ \\mathrm{m/s}', 'h = 6.63 \\times 10^{-34}\\ \\mathrm{J\\,s} = 4.14 \\times 10^{-15}\\ \\mathrm{eV\\,s}', 'k_B = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}',
    'R = 8.31\\ \\mathrm{J/(mol\\,K)}', 'm_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg} \\quad m_p = 1.67 \\times 10^{-27}\\ \\mathrm{kg}', '1\\ \\mathrm{eV} = 1.60 \\times 10^{-19}\\ \\mathrm{J}',
    '1\\ \\mathrm{atm} = 1.01 \\times 10^{5}\\ \\mathrm{Pa}', '\\rho_{\\text{water}} = 1000\\ \\mathrm{kg/m^3}']);

  var physA = '<p class="note">Written in the style of the AP Physics equation sheets. Use $g = 9.8\\ \\mathrm{m/s^2}$ unless a question says otherwise.</p>' + constA +
    sec('Kinematics', ['v = v_0 + at', 'x = x_0 + v_0 t + \\tfrac12 a t^2', 'v^2 = v_0^2 + 2a(x - x_0)', 'a_c = \\dfrac{v^2}{r} = \\omega^2 r']) +
    sec('Forces and gravitation', ['\\textstyle\\sum F = ma', '|F_f| \\le \\mu |F_N|', 'F_s = -kx', 'F_g = \\dfrac{G m_1 m_2}{r^2}', 'U_G = -\\dfrac{G m_1 m_2}{r}']) +
    sec('Energy and momentum', ['K = \\tfrac12 mv^2', 'W = Fd\\cos\\theta', 'U_g = mgh', 'U_s = \\tfrac12 kx^2', 'P = \\dfrac{\\Delta E}{\\Delta t} = Fv', 'p = mv', 'J = F\\Delta t = \\Delta p']) +
    sec('Rotation', ['\\omega = \\omega_0 + \\alpha t', '\\theta = \\theta_0 + \\omega_0 t + \\tfrac12 \\alpha t^2', 'v = r\\omega, \\; a_t = r\\alpha', '\\tau = rF\\sin\\theta',
      '\\textstyle\\sum \\tau = I\\alpha', 'I = \\textstyle\\sum m r^2', 'K = \\tfrac12 I\\omega^2', 'L = I\\omega']) +
    sec('Oscillations and waves', ['T = \\dfrac{1}{f} = \\dfrac{2\\pi}{\\omega}', 'T_s = 2\\pi\\sqrt{\\dfrac{m}{k}}', 'T_p = 2\\pi\\sqrt{\\dfrac{\\ell}{g}}', 'v = f\\lambda']) +
    sec('Fluids', ['\\rho = \\dfrac{m}{V}', 'P = \\dfrac{F}{A}', 'P = P_0 + \\rho g h', 'F_b = \\rho V g', 'A_1 v_1 = A_2 v_2', 'P_1 + \\rho g y_1 + \\tfrac12 \\rho v_1^2 = P_2 + \\rho g y_2 + \\tfrac12 \\rho v_2^2']) +
    sec('Thermodynamics', ['PV = nRT = Nk_BT', 'K_{avg} = \\tfrac32 k_B T', '\\Delta U = Q + W \\;\\; (W \\text{ done on the gas})', 'W = -P\\Delta V', 'Q = mc\\Delta T',
      '\\dfrac{Q}{\\Delta t} = \\dfrac{kA\\Delta T}{L}', 'e = \\dfrac{|W|}{|Q_H|}, \\; e_{\\max} = 1 - \\dfrac{T_C}{T_H}']) +
    sec('Electricity', ['F_E = \\dfrac{k|q_1q_2|}{r^2}', 'E = \\dfrac{F_E}{q}', 'E = \\dfrac{k|q|}{r^2}', 'V = \\dfrac{kq}{r}', 'U_E = qV = \\dfrac{kq_1q_2}{r}', '|E| = \\dfrac{|\\Delta V|}{\\Delta r}',
      'C = \\dfrac{\\kappa \\varepsilon_0 A}{d}', 'Q = CV', 'U_C = \\tfrac12 QV = \\tfrac12 CV^2', 'I = \\dfrac{\\Delta q}{\\Delta t}', 'R = \\dfrac{\\rho \\ell}{A}', 'V = IR', 'P = IV = I^2R = \\dfrac{V^2}{R}',
      'R_s = \\textstyle\\sum R_i \\quad \\dfrac{1}{R_p} = \\textstyle\\sum \\dfrac{1}{R_i}', 'C_p = \\textstyle\\sum C_i \\quad \\dfrac{1}{C_s} = \\textstyle\\sum \\dfrac{1}{C_i}']) +
    sec('Magnetism', ['F_B = |q\\vec v \\times \\vec B| = qvB\\sin\\theta', 'F_B = I\\ell B\\sin\\theta', 'B = \\dfrac{\\mu_0 I}{2\\pi r}', '\\Phi_B = BA\\cos\\theta',
      '\\mathcal{E} = -\\dfrac{\\Delta \\Phi_B}{\\Delta t}', '\\mathcal{E} = B\\ell v']) +
    sec('Optics and modern physics', ['n = \\dfrac{c}{v}', 'n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2', '\\dfrac{1}{s_i} + \\dfrac{1}{s_o} = \\dfrac{1}{f}', 'M = \\dfrac{h_i}{h_o} = -\\dfrac{s_i}{s_o}',
      'f = \\dfrac{R}{2}', 'd\\sin\\theta = m\\lambda', 'E = hf', 'K_{\\max} = hf - \\phi', '\\lambda = \\dfrac{h}{p}', 'E = mc^2']);

  var physC = '<p class="note">Written in the style of the AP Physics C equation sheet. Use $g = 9.8\\ \\mathrm{m/s^2}$ unless a question says otherwise.</p>' + constA +
    sec('Mechanics', ['v = \\dfrac{dx}{dt}, \\; a = \\dfrac{dv}{dt}', 'v = v_0 + at \\quad x = x_0 + v_0t + \\tfrac12 at^2 \\quad v^2 = v_0^2 + 2a\\Delta x', '\\textstyle\\sum \\vec F = m\\vec a = \\dfrac{d\\vec p}{dt}',
      'J = \\textstyle\\int F\\,dt = \\Delta p', 'W = \\textstyle\\int \\vec F \\cdot d\\vec r', 'F = -\\dfrac{dU}{dx}', 'K = \\tfrac12 mv^2', 'P = \\dfrac{dW}{dt} = \\vec F \\cdot \\vec v',
      'x_{cm} = \\dfrac{\\sum m_i x_i}{\\sum m_i}', 'a_c = \\dfrac{v^2}{r}', 'F_G = \\dfrac{Gm_1m_2}{r^2}, \\; U_G = -\\dfrac{Gm_1m_2}{r}', 'U_s = \\tfrac12 kx^2']) +
    sec('Rotation', ['\\omega = \\dfrac{d\\theta}{dt}, \\; \\alpha = \\dfrac{d\\omega}{dt}', '\\vec\\tau = \\vec r \\times \\vec F', '\\textstyle\\sum \\tau = I\\alpha', 'I = \\textstyle\\int r^2\\,dm = \\sum m r^2',
      'I = I_{cm} + Md^2', 'K = \\tfrac12 I\\omega^2', 'L = I\\omega, \\; \\vec L = \\vec r \\times \\vec p', 'v_{cm} = R\\omega \\text{ (rolling)}']) +
    '<h3>Moments of inertia</h3><table><tr><th>Object (axis)</th><th>$I$</th></tr>' +
    '<tr><td>Hoop or thin ring (center)</td><td>$MR^2$</td></tr><tr><td>Solid disk or cylinder (center)</td><td>$\\tfrac12 MR^2$</td></tr><tr><td>Solid sphere (center)</td><td>$\\tfrac25 MR^2$</td></tr>' +
    '<tr><td>Rod (center)</td><td>$\\tfrac1{12} ML^2$</td></tr><tr><td>Rod (end)</td><td>$\\tfrac13 ML^2$</td></tr></table>' +
    sec('Oscillations', ['x = A\\cos(\\omega t + \\phi)', 'T = \\dfrac{2\\pi}{\\omega} = \\dfrac1f', 'T_s = 2\\pi\\sqrt{\\dfrac{m}{k}}', 'T_p = 2\\pi\\sqrt{\\dfrac{\\ell}{g}}']) +
    sec('Electricity', ['F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}', '\\vec E = \\dfrac{\\vec F}{q}', '\\oint \\vec E \\cdot d\\vec A = \\dfrac{Q_{enc}}{\\varepsilon_0}', 'E_x = -\\dfrac{dV}{dx}',
      '\\Delta V = -\\textstyle\\int \\vec E \\cdot d\\vec r', 'V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r}', 'U_E = qV', 'C = \\dfrac{Q}{\\Delta V}', 'C = \\dfrac{\\kappa\\varepsilon_0 A}{d}', 'U_C = \\tfrac12 C(\\Delta V)^2',
      'I = \\dfrac{dQ}{dt}', 'R = \\dfrac{\\rho \\ell}{A}', '\\Delta V = IR, \\; P = I\\Delta V', '\\tau = RC']) +
    sec('Magnetism', ['\\vec F = q\\vec v \\times \\vec B', 'd\\vec F = I\\,d\\vec \\ell \\times \\vec B', 'd\\vec B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec\\ell \\times \\hat r}{r^2}', '\\oint \\vec B \\cdot d\\vec \\ell = \\mu_0 I_{enc}',
      'B_{\\text{wire}} = \\dfrac{\\mu_0 I}{2\\pi r}', 'B_{\\text{solenoid}} = \\mu_0 n I', '\\Phi_B = \\textstyle\\int \\vec B \\cdot d\\vec A', '\\mathcal{E} = -\\dfrac{d\\Phi_B}{dt}', '\\mathcal{E} = -L\\dfrac{dI}{dt}',
      'U_L = \\tfrac12 LI^2', '\\tau = \\dfrac{L}{R}']);

  // Periodic table rows used by the chemistry questions (symbol, number, molar mass).
  var EL = [['H', 1, 1.008], ['He', 2, 4.003], ['Li', 3, 6.94], ['Be', 4, 9.012], ['B', 5, 10.81], ['C', 6, 12.01], ['N', 7, 14.01], ['O', 8, 16.00], ['F', 9, 19.00], ['Ne', 10, 20.18],
    ['Na', 11, 22.99], ['Mg', 12, 24.31], ['Al', 13, 26.98], ['Si', 14, 28.09], ['P', 15, 30.97], ['S', 16, 32.06], ['Cl', 17, 35.45], ['Ar', 18, 39.95], ['K', 19, 39.10], ['Ca', 20, 40.08],
    ['Ti', 22, 47.87], ['Cr', 24, 52.00], ['Mn', 25, 54.94], ['Fe', 26, 55.85], ['Co', 27, 58.93], ['Ni', 28, 58.69], ['Cu', 29, 63.55], ['Zn', 30, 65.38], ['Br', 35, 79.90], ['Kr', 36, 83.80],
    ['Ag', 47, 107.87], ['Sn', 50, 118.71], ['I', 53, 126.90], ['Ba', 56, 137.33], ['Au', 79, 196.97], ['Hg', 80, 200.59], ['Pb', 82, 207.2]];
  var chem = sec('Constants', ['N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol^{-1}}', 'R = 0.08206\\ \\mathrm{L\\,atm/(mol\\,K)}', 'R = 8.314\\ \\mathrm{J/(mol\\,K)}', 'h = 6.626 \\times 10^{-34}\\ \\mathrm{J\\,s}',
      'c = 2.998 \\times 10^{8}\\ \\mathrm{m/s}', '1\\ \\mathrm{atm} = 760\\ \\mathrm{mmHg} = 101.3\\ \\mathrm{kPa}', 'T(\\mathrm{K}) = T(^\\circ\\mathrm{C}) + 273.15', 'c_{\\text{water}} = 4.184\\ \\mathrm{J/(g\\,^\\circ C)}']) +
    sec('Equations', ['PV = nRT', '\\dfrac{P_1V_1}{T_1} = \\dfrac{P_2V_2}{T_2}', 'P_{\\text{total}} = \\textstyle\\sum P_i, \\; P_i = X_i P_{\\text{total}}', 'q = mc\\Delta T',
      '\\Delta H^\\circ_{rxn} = \\textstyle\\sum \\Delta H^\\circ_f(\\text{prod.})', '\\qquad\\quad - \\textstyle\\sum \\Delta H^\\circ_f(\\text{react.})', 'E = h\\nu, \\; c = \\lambda\\nu', 'M = \\dfrac{\\text{mol solute}}{\\text{L solution}}', 'M_1V_1 = M_2V_2']) +
    '<h3>Periodic table (selected)</h3><div class="ptable">' + EL.map(function (e) { return '<div><span>' + e[1] + '</span><b>' + e[0] + '</b><span>' + e[2] + '</span></div>'; }).join('') + '</div>';

  var chem2 = sec('Electrochemistry and acids', ['F = 96\\,485\\ \\mathrm{C/mol}', 'K_w = 1.0 \\times 10^{-14}\\ \\text{at } 25^\\circ\\mathrm{C}', '\\dfrac{2.303\\,RT}{F} = 0.0592\\ \\mathrm{V}\\ \\text{at } 25^\\circ\\mathrm{C}', '\\mathrm{pH} = -\\log[\\mathrm{H^+}]']) + chem;
  var eng = '<p class="note">Constants and geometry only. Real engineering course finals vary; many allow one page of your own notes.</p>' +
    sec('Constants and units', ['g = 9.81\\ \\mathrm{m/s^2}', '1\\ \\mathrm{MPa} = 10^6\\ \\mathrm{Pa} = 1\\ \\mathrm{N/mm^2}', '1\\ \\mathrm{GPa} = 10^9\\ \\mathrm{Pa}',
      'R_{\\text{air}} = 0.287\\ \\mathrm{kJ/(kg\\,K)}', 'c_{p,\\text{air}} = 1.005\\ \\mathrm{kJ/(kg\\,K)},\\; k = 1.4', 'c_{\\text{water}} = 4.18\\ \\mathrm{kJ/(kg\\,K)}', 'T(\\mathrm{K}) = T(^\\circ\\mathrm{C}) + 273.15']) +
    sec('Geometry', ['A_{\\text{circle}} = \\pi r^2 = \\tfrac{\\pi}{4}d^2', 'I_{\\text{rect, centroid}} = \\tfrac{1}{12}bh^3', 'I_{\\text{circle, centroid}} = \\tfrac{\\pi}{64}d^4,\\; J = \\tfrac{\\pi}{32}d^4',
      '\\text{Triangle centroid: } \\tfrac{h}{3} \\text{ from base}', 'I_{\\text{disk}} = \\tfrac12 mr^2,\\; I_{\\text{rod, end}} = \\tfrac13 mL^2']) +
    sec('Trigonometry', ['\\sin^2\\theta + \\cos^2\\theta = 1', 'c^2 = a^2 + b^2 - 2ab\\cos C', '\\dfrac{\\sin A}{a} = \\dfrac{\\sin B}{b}']);
  return { math: { html: math }, physA: { html: physA }, physC: { html: physC }, chem: { html: chem }, chem2: { html: chem2 }, eng: { html: eng } };
})();
