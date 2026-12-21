/* General Chemistry I bank. Level G. Calculator allowed throughout. Right answer first.
   Molar masses match the periodic table on the formula sheet. */
(function (L) {
  'use strict';
  var M = L.M, N = L.N, r = String.raw;
  var H = 1.008, C = 12.01, O = 16.00, Nn = 14.01, Na = 22.99, Cl = 35.45;

  // ---------------------------------------------------------------- measurement and atoms
  M('GC-MAT-01', 'matter', 'G', 0, 'How many significant figures are in 0.00450?', '3', ['2', '5', '6']);
  M('GC-MAT-02', 'matter', 'G', 0, r`How many protons and neutrons are in an atom of chlorine-37?`, '17 protons, 20 neutrons', ['17 protons, 37 neutrons', '20 protons, 17 neutrons', '18 protons, 19 neutrons']);
  N('GC-MAT-03', 'matter', 'G', 0, 'An element has two isotopes: mass 10.01 u (19.9% abundance) and mass 11.01 u (80.1%). What is its average atomic mass?', 0.199 * 10.01 + 0.801 * 11.01, 'u', 0.002);
  M('GC-MAT-04', 'matter', 'G', 0, 'Which is a chemical change?', 'Iron rusting', ['Ice melting', 'Salt dissolving in water', 'Alcohol evaporating']);

  // ---------------------------------------------------------------- electrons and periodic trends
  M('GC-QM-01', 'qm', 'G', 0, 'What is the ground-state electron configuration of iron (Z = 26)?', r`$[\mathrm{Ar}]\,4s^2\,3d^6$`, [r`$[\mathrm{Ar}]\,4s^2\,3d^8$`, r`$[\mathrm{Ar}]\,3d^8$`, r`$[\mathrm{Ar}]\,4s^1\,3d^7$`]);
  M('GC-QM-02', 'qm', 'G', 0, 'Which atom has the largest radius?', 'K', ['Na', 'Mg', 'Cl']);
  M('GC-QM-03', 'qm', 'G', 0, 'Which atom has the highest first ionization energy?', 'F', ['O', 'N', 'C']);
  N('GC-QM-04', 'qm', 'G', 0, 'What is the wavelength, in nanometers, of light with frequency 6.0 × 10¹⁴ Hz? (c = 2.998 × 10⁸ m/s)', 2.998e8 / 6e14 * 1e9, 'nm');
  M('GC-QM-05', 'qm', 'G', 0, r`Which set of quantum numbers $(n,\ \ell,\ m_\ell,\ m_s)$ is <b>not</b> allowed?`, r`$(2,\ 2,\ 0,\ +\tfrac12)$`, [r`$(2,\ 1,\ -1,\ -\tfrac12)$`, r`$(3,\ 2,\ 2,\ +\tfrac12)$`, r`$(1,\ 0,\ 0,\ -\tfrac12)$`]);

  // ---------------------------------------------------------------- bonding and molecular shape
  M('GC-BND-01', 'bond', 'G', 0, r`What is the molecular shape of $\mathrm{NH_3}$?`, 'Trigonal pyramidal', ['Trigonal planar', 'Tetrahedral', 'Bent']);
  M('GC-BND-02', 'bond', 'G', 0, 'Which molecule is polar?', r`$\mathrm{H_2O}$`, [r`$\mathrm{CO_2}$`, r`$\mathrm{CCl_4}$`, r`$\mathrm{BF_3}$`]);
  M('GC-BND-03', 'bond', 'G', 0, r`What is the hybridization of carbon in $\mathrm{CO_2}$?`, r`$sp$`, [r`$sp^2$`, r`$sp^3$`, r`$sp^3d$`]);
  M('GC-BND-04', 'bond', 'G', 0, r`What is the strongest intermolecular force between methanol ($\mathrm{CH_3OH}$) molecules?`, 'Hydrogen bonding', ['London dispersion forces', 'Ionic bonding', 'Covalent bonding']);
  M('GC-BND-05', 'bond', 'G', 0, r`What is the H–C–H bond angle in methane, $\mathrm{CH_4}$?`, r`$109.5^\circ$`, [r`$90^\circ$`, r`$120^\circ$`, r`$104.5^\circ$`]);

  // ---------------------------------------------------------------- moles, reactions, stoichiometry
  N('GC-STO-01', 'stoich', 'G', 0, r`How many moles of water are in 36.0 g of $\mathrm{H_2O}$?`, 36 / (2 * H + O), 'mol', 0.005);
  N('GC-STO-02', 'stoich', 'G', 0, r`Propane burns completely: $\mathrm{C_3H_8 + 5\,O_2 \to 3\,CO_2 + 4\,H_2O}$. What mass of $\mathrm{CO_2}$ forms from 10.0 g of propane?`, 10 / (3 * C + 8 * H) * 3 * (C + 2 * O), 'g', 0.005);
  M('GC-STO-03', 'stoich', 'G', 0, r`When $\mathrm{\_\,C_3H_8 + \_\,O_2 \to \_\,CO_2 + \_\,H_2O}$ is balanced with smallest whole numbers, the coefficient of $\mathrm{O_2}$ is`, '5', ['3', '4', '10']);
  N('GC-STO-04', 'stoich', 'G', 0, r`$\mathrm{2\,H_2 + O_2 \to 2\,H_2O}$. What mass of water can form from 4.0 g of $\mathrm{H_2}$ and 16.0 g of $\mathrm{O_2}$?`, 16 / (2 * O) * 2 * (2 * H + O), 'g', 0.005);
  M('GC-STO-05', 'stoich', 'G', 0, 'A compound is 40.0% carbon, 6.7% hydrogen and 53.3% oxygen by mass. What is its empirical formula?', r`$\mathrm{CH_2O}$`, [r`$\mathrm{CHO}$`, r`$\mathrm{C_2H_4O}$`, r`$\mathrm{CH_4O_2}$`]);
  N('GC-STO-06', 'stoich', 'G', 0, r`What is the percent by mass of nitrogen in $\mathrm{NH_4NO_3}$?`, 100 * 2 * Nn / (2 * Nn + 4 * H + 3 * O), '%', 0.005);

  // ---------------------------------------------------------------- gases
  N('GC-GAS-01', 'gas', 'G', 0, 'What volume does 2.00 mol of an ideal gas occupy at 300 K and 1.50 atm? (R = 0.08206 L·atm/(mol·K))', 2 * 0.08206 * 300 / 1.5, 'L', 0.005);
  N('GC-GAS-02', 'gas', 'G', 0, 'A gas fills 2.0 L at 300 K and 1.0 atm. What volume does it fill at 400 K and 2.0 atm?', 2 * (400 / 300) / 2, 'L');
  M('GC-GAS-03', 'gas', 'G', 0, 'At the same temperature, which gas effuses fastest?', 'He', ['Ne', r`$\mathrm{N_2}$`, r`$\mathrm{CO_2}$`]);
  N('GC-GAS-04', 'gas', 'G', 0, r`A mixture of 2.0 mol $\mathrm{N_2}$ and 1.0 mol $\mathrm{O_2}$ has a total pressure of 900 mmHg. What is the partial pressure of $\mathrm{O_2}$?`, 300, 'mmHg');

  // ---------------------------------------------------------------- thermochemistry
  N('GC-THM-01', 'tchem', 'G', 0, 'How much heat, in kilojoules, warms 50.0 g of water from 20.0 °C to 80.0 °C? (c = 4.184 J/(g·°C))', 50 * 4.184 * 60 / 1000, 'kJ', 0.005);
  N('GC-THM-02', 'tchem', 'G', 0, r`Find $\Delta H^\circ$ for $\mathrm{CH_4(g) + 2\,O_2(g) \to CO_2(g) + 2\,H_2O(l)}$, given $\Delta H^\circ_f$: $\mathrm{CH_4}$ −74.8, $\mathrm{CO_2}$ −393.5, $\mathrm{H_2O(l)}$ −285.8 kJ/mol. (Include the sign.)`, -393.5 - 2 * 285.8 + 74.8, 'kJ', 0.002);
  M('GC-THM-03', 'tchem', 'G', 0, 'For an exothermic reaction run in a beaker,', r`$\Delta H$ is negative and the beaker feels warm`, [r`$\Delta H$ is positive and the beaker feels warm`, r`$\Delta H$ is negative and the beaker feels cold`, r`$\Delta H$ is positive and the beaker feels cold`]);
  N('GC-THM-04', 'tchem', 'G', 0, 'A 100 g metal block at 100.0 °C is dropped into 200 g of water at 20.0 °C. Both end at 25.0 °C. What is the metal\u2019s specific heat in J/(g·°C)? (Water: 4.184 J/(g·°C); no heat is lost.)', 200 * 4.184 * 5 / (100 * 75), 'J/(g·°C)', 0.01);

  // ---------------------------------------------------------------- solutions
  N('GC-SOL-01', 'soln', 'G', 0, r`What is the molarity of a solution made by dissolving 5.85 g of NaCl in water to make 0.250 L of solution?`, 5.85 / (Na + Cl) / 0.25, 'M', 0.005);
  N('GC-SOL-02', 'soln', 'G', 0, '50.0 mL of 6.0 M HCl is diluted to 2.0 M. What is the final volume?', 150, 'mL');
  M('GC-SOL-03', 'soln', 'G', 0, 'Which substance is a strong electrolyte when dissolved in water?', 'Sodium chloride', ['Sugar (sucrose)', 'Acetic acid', 'Ethanol']);
})(window.CBE);
