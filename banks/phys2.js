/* Algebra-based AP Physics 2 bank (level A; E&M questions are also drawn into AP Physics C: E&M). Right answer first. */
(function (L) {
  'use strict';
  var M = L.M, N = L.N, r = String.raw, k = 8.99e9, D = Math.PI / 180;

  // ---------------------------------------------------------------- thermodynamics
  N('PB-THM-01', 'thermo', 'A', 0, 'What is the pressure of 2.0 mol of an ideal gas at 300 K in a 0.050 m³ container? (R = 8.31 J/(mol·K))', 2 * 8.31 * 300 / 0.05, 'Pa');
  M('PB-THM-02', 'thermo', 'A', 0, 'An ideal gas is compressed slowly at constant temperature. Which is true?', 'Its internal energy is unchanged and heat flows out of the gas',
    ['Its internal energy increases', 'Heat flows into the gas', 'No work is done on the gas']);
  N('PB-THM-03', 'thermo', 'A', 0, 'What is the maximum possible efficiency, as a percent, of a heat engine running between 500 K and 300 K?', 40, '%');
  N('PB-THM-04', 'thermo', 'A', 0, 'How much heat raises 2.0 kg of water by 10 °C? (Specific heat of water: 4186 J/(kg·°C))', 2 * 4186 * 10, 'J');
  M('PB-THM-05', 'thermo', 'A', 0, 'The Kelvin temperature of an ideal gas is doubled. The average kinetic energy of its molecules', 'doubles', ['quadruples', 'increases by a factor of √2', 'stays the same']);

  // ---------------------------------------------------------------- electric force, field and potential
  N('PB-EST-01', 'estat', 'A', 0, 'What is the size of the force between charges of 2.0 μC and 3.0 μC that are 0.10 m apart? (k = 8.99 × 10⁹ N·m²/C²)', k * 6e-12 / 0.01, 'N');
  M('PB-EST-02', 'estat', 'A', 0, 'You move twice as far from a point charge. The electric field becomes', 'one fourth as strong', ['half as strong', 'twice as strong', 'four times as strong']);
  N('PB-EST-03', 'estat', 'A', 0, 'How much work does it take to move a 2.0 μC charge through a potential difference of 50 V?', 1e-4, 'J');
  M('PB-EST-04', 'estat', 'A', 0, 'A solid metal sphere carries a net charge and is in electrostatic equilibrium. The electric field inside the metal is', 'zero', ['the same as at the surface', 'largest at the center', 'pointing toward the center']);
  M('PB-EST-05', 'estat', 'A', 0, 'Charges of +4 nC and −4 nC are fixed a short distance apart. At the point halfway between them,', 'the potential is zero but the field is not',
    ['the field is zero but the potential is not', 'the field and the potential are both zero', 'neither the field nor the potential is zero']);

  // ---------------------------------------------------------------- capacitors
  N('PB-CAP-01', 'cap', 'A', 0, 'How much energy is stored in a 10 μF capacitor charged to 12 V?', 0.5 * 10e-6 * 144, 'J');
  M('PB-CAP-02', 'cap', 'A', 0, 'A charged parallel-plate capacitor is disconnected from its battery, then its plates are pulled twice as far apart. Which is true?', 'Its capacitance halves and the voltage across it doubles',
    ['Its capacitance doubles and the voltage halves', 'Its capacitance halves and its charge halves', 'Nothing changes because the charge is fixed']);

  // ---------------------------------------------------------------- circuits
  N('PB-CIR-01', 'circuit', 'A', 0, 'A 6.0 Ω and a 3.0 Ω resistor are in parallel, and that pair is in series with a 4.0 Ω resistor across a 12 V battery. What current does the battery supply?', 2, 'A');
  N('PB-CIR-02', 'circuit', 'A', 0, 'A light bulb is rated 60 W at 120 V. What is its resistance when lit?', 240, 'Ω');
  M('PB-CIR-03', 'circuit', 'A', 0, 'Two identical bulbs are in parallel across an ideal battery. A third identical bulb is added in parallel. The first two bulbs', 'stay equally bright',
    ['get dimmer', 'get brighter', 'go out']);
  N('PB-CIR-04', 'circuit', 'A', 0, 'A 6.0 Ω and a 3.0 Ω resistor are in parallel, and that pair is in series with a 4.0 Ω resistor across a 12 V battery. What current flows through the 3.0 Ω resistor?', 4 / 3, 'A');
  M('PB-CIR-05', 'circuit', 'A', 0, 'To measure the current through a resistor, an ideal ammeter should be connected', 'in series, and it has very low resistance',
    ['in parallel, and it has very low resistance', 'in series, and it has very high resistance', 'in parallel, and it has very high resistance']);

  // ---------------------------------------------------------------- magnetism
  N('PB-MAG-01', 'mag', 'A', 0, 'A 0.50 m wire carrying 3.0 A sits at right angles to a 0.20 T magnetic field. What is the size of the force on the wire?', 0.3, 'N');
  M('PB-MAG-02', 'mag', 'A', 0, 'A proton moves east through a magnetic field that points straight up. The magnetic force on the proton points', 'south', ['north', 'up', 'west']);
  N('PB-MAG-03', 'mag', 'A', 0, 'What is the magnetic field 5.0 cm from a long straight wire carrying 10 A? (μ₀ = 4π × 10⁻⁷ T·m/A)', 2e-7 * 10 / 0.05, 'T');
  M('PB-MAG-04', 'mag', 'A', 0, 'Two long parallel wires carry currents in the same direction. The wires', 'attract each other', ['repel each other', 'exert no force on each other', 'twist to become perpendicular']);

  // ---------------------------------------------------------------- induction
  N('PB-IND-01', 'ind', 'A', 0, 'A 0.40 m rod slides at 5.0 m/s on rails, perpendicular to a 0.30 T magnetic field. What EMF is induced across the rod?', 0.6, 'V');
  M('PB-IND-02', 'ind', 'A', 0, 'The north pole of a bar magnet is pushed toward a closed wire loop. The current induced in the loop', 'makes the loop repel the magnet',
    ['makes the loop attract the magnet', 'is zero, because the magnet does not touch the loop', 'flows only after the magnet stops moving']);
  N('PB-IND-03', 'ind', 'A', 0, 'A 50-turn coil of area 0.020 m² sits perpendicular to a magnetic field that rises steadily from 0 to 0.50 T in 0.10 s. What average EMF is induced?', 5, 'V');

  // ---------------------------------------------------------------- optics
  N('PB-OPT-01', 'opt', 'A', 0, 'Light in air hits glass (n = 1.50) at 30° from the normal. What is the angle of refraction, in degrees?', Math.asin(0.5 / 1.5) / D, '°');
  N('PB-OPT-02', 'opt', 'A', 0, 'An object is 30 cm from a converging lens with focal length 10 cm. How far from the lens is the image?', 15, 'cm');
  M('PB-OPT-03', 'opt', 'A', 0, 'Total internal reflection can happen when light', 'travels into a medium with a lower index of refraction',
    ['travels into a medium with a higher index of refraction', 'hits any surface at exactly 90°', 'passes through a converging lens']);
  M('PB-OPT-04', 'opt', 'A', 0, 'In a double-slit experiment, the slits are moved farther apart. The bright fringes on the screen', 'move closer together', ['move farther apart', 'stay in the same place', 'get wider']);
  N('PB-OPT-05', 'opt', 'A', 0, 'A concave mirror has radius of curvature 40 cm. An object is 60 cm in front of it. How far from the mirror is the image?', 30, 'cm');

  // ---------------------------------------------------------------- waves and modern physics
  N('PB-MOD-01', 'mod', 'A', 0, 'What is the energy of a photon of 500 nm light, in electron-volts? (h = 4.14 × 10⁻¹⁵ eV·s, c = 3.00 × 10⁸ m/s)', 4.14e-15 * 3e8 / 500e-9, 'eV');
  M('PB-MOD-02', 'mod', 'A', 0, 'Light above the threshold frequency shines on a metal. If the light\u2019s intensity is increased (same frequency),', 'more electrons are ejected, with the same maximum kinetic energy',
    ['the ejected electrons have more kinetic energy', 'fewer electrons are ejected', 'nothing changes']);
  N('PB-MOD-03', 'mod', 'A', 0, 'Photons of energy 4.0 eV hit a metal whose work function is 2.3 eV. What is the maximum kinetic energy of the ejected electrons?', 1.7, 'eV');
  M('PB-MOD-04', 'mod', 'A', 0, 'What fraction of a radioactive sample is left after three half-lives?', r`$\tfrac18$`, [r`$\tfrac13$`, r`$\tfrac16$`, r`$\tfrac19$`]);
  N('PB-MOD-05', 'mod', 'A', 0, 'A sound wave has frequency 440 Hz and wavelength 0.78 m. What is its speed?', 440 * 0.78, 'm/s');
  M('PB-MOD-06', 'mod', 'A', 0, 'Uranium-238 (92 protons) undergoes alpha decay. The new nucleus has', '90 protons and mass number 234', ['91 protons and mass number 238', '90 protons and mass number 238', '93 protons and mass number 238']);
})(window.CBE);
