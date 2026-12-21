/* Algebra-based mechanics bank (AP Physics 1; level A questions are also drawn into AP Physics C: Mechanics).
   Use g = 9.8 m/s^2. Right answer first. Physics parts always allow a calculator, so c is 0 throughout. */
(function (L) {
  'use strict';
  var M = L.M, N = L.N, r = String.raw, g = 9.8, D = Math.PI / 180;

  // ---------------------------------------------------------------- kinematics
  N('PA-KIN-01', 'kin', 'A', 0, 'A ball is thrown straight up at 15 m/s. How high above the launch point does it rise?', 15 * 15 / (2 * g), 'm');
  N('PA-KIN-02', 'kin', 'A', 0, 'A car starts from rest and speeds up uniformly to 24 m/s in 8.0 s. How far does it travel in that time?', 96, 'm');
  N('PA-KIN-03', 'kin', 'A', 0, 'A ball rolls off a 20 m high cliff at 12 m/s horizontally. How far from the base of the cliff does it land?', 12 * Math.sqrt(2 * 20 / g), 'm');
  M('PA-KIN-04', 'kin', 'A', 0, 'A ball is thrown straight up. At the very top of its path, which is true?', 'Its velocity is zero and its acceleration is 9.8 m/s² downward',
    ['Its velocity and acceleration are both zero', 'Its velocity is zero and its acceleration is 9.8 m/s² upward', 'Its velocity is largest and its acceleration is zero']);
  M('PA-KIN-05', 'kin', 'A', 0, 'Two balls are launched over level ground at the same speed, one at 30° and one at 60° above the horizontal. Ignoring air resistance, which lands farther away?', 'They land the same distance away',
    ['The 30° ball', 'The 60° ball', 'It depends on the masses of the balls']);
  N('PA-KIN-06', 'kin', 'A', 0, 'A ball is kicked at 25 m/s at 40° above level ground. Ignoring air resistance, how far away does it land?', 625 * Math.sin(80 * D) / g, 'm');

  // ---------------------------------------------------------------- forces
  N('PA-DYN-01', 'dyn', 'A', 0, r`A 5.0 kg box is pulled across a floor by a 30 N horizontal force. The coefficient of kinetic friction is 0.20. What is the box's acceleration?`, (30 - 0.2 * 5 * g) / 5, 'm/s²');
  M('PA-DYN-02', 'dyn', 'A', 0, 'You stand on a bathroom scale in an elevator that is speeding up while moving upward. The scale reads', 'more than your weight', ['less than your weight', 'exactly your weight', 'zero']);
  N('PA-DYN-03', 'dyn', 'A', 0, 'A block slides down a frictionless ramp tilted 30° above horizontal. What is its acceleration?', g * 0.5, 'm/s²');
  N('PA-DYN-04', 'dyn', 'A', 0, 'Masses of 3.0 kg and 5.0 kg hang on either side of a light pulley with no friction. What is the size of their acceleration?', 2 * g / 8, 'm/s²');
  M('PA-DYN-05', 'dyn', 'A', 0, 'A heavy truck collides with a small car. During the collision, the force the truck exerts on the car is', 'equal in size to the force the car exerts on the truck',
    ['larger than the force the car exerts on the truck', 'smaller than the force the car exerts on the truck', 'larger or smaller depending on which was moving faster']);
  N('PA-DYN-06', 'dyn', 'A', 0, 'Blocks of 4.0 kg and 6.0 kg are tied together by a rope on a frictionless floor. A 50 N force pulls the 6.0 kg block, so both blocks speed up together. What is the tension in the rope?', 20, 'N');
  M('PA-DYN-07', 'dyn', 'A', 0, 'A 2.0 kg block sits at rest on a ramp tilted 20°. The coefficient of static friction is 0.60. What is the friction force on the block?', (2 * g * Math.sin(20 * D)).toFixed(1) + ' N',
    [(0.6 * 2 * g * Math.cos(20 * D)).toFixed(1) + ' N', (2 * g * Math.cos(20 * D)).toFixed(1) + ' N', '0 N']);

  // ---------------------------------------------------------------- circular motion and gravitation
  N('PA-CIR-01', 'circ', 'A', 0, 'A 1200 kg car rounds a flat curve of radius 50 m at 15 m/s. How large a friction force is needed to keep it on the curve?', 1200 * 225 / 50, 'N');
  M('PA-CIR-02', 'circ', 'A', 0, 'A ball on a string swings in a vertical circle. At the lowest point, the tension in the string is', 'greater than the ball\u2019s weight', ['equal to the ball\u2019s weight', 'less than the ball\u2019s weight', 'zero']);
  N('PA-CIR-03', 'circ', 'A', 0, 'At the surface of the Earth, g = 9.8 m/s². What is the gravitational acceleration at a height above the surface equal to one Earth radius?', g / 4, 'm/s²');
  M('PA-CIR-04', 'circ', 'A', 0, 'A satellite moves in a circular orbit. If the orbit radius were doubled, its period would be multiplied by', r`$2\sqrt2\approx 2.83$`, ['$2$', '$4$', r`$\tfrac{1}{\sqrt2}$`]);

  // ---------------------------------------------------------------- energy
  N('PA-NRG-01', 'nrg', 'A', 0, 'A 2.0 kg block slides from rest down a frictionless ramp that is 5.0 m tall. How fast is it moving at the bottom?', Math.sqrt(2 * g * 5), 'm/s');
  N('PA-NRG-02', 'nrg', 'A', 0, 'A spring with k = 400 N/m is compressed 0.10 m and launches a 0.050 kg ball across a frictionless table. What is the ball\u2019s launch speed?', Math.sqrt(400 / 0.05) * 0.1, 'm/s');
  M('PA-NRG-03', 'nrg', 'A', 0, 'A person carries a box at constant velocity across a level room. How much work does the person\u2019s upward holding force do on the box?', 'Zero', ['$mgd$, positive', 'Negative work', 'Positive work equal to the box\u2019s kinetic energy']);
  N('PA-NRG-04', 'nrg', 'A', 0, 'A motor lifts a 50 kg load 4.0 m at constant speed in 2.0 s. What power does it deliver?', 50 * g * 4 / 2, 'W');
  N('PA-NRG-05', 'nrg', 'A', 0, 'A 1000 kg car brakes from 20 m/s to a stop. How much work does friction do on the car? Give the magnitude in kilojoules.', 200, 'kJ');

  // ---------------------------------------------------------------- momentum
  N('PA-MOM-01', 'mom', 'A', 0, 'A 2.0 kg cart moving at 3.0 m/s hits and sticks to a 1.0 kg cart at rest. How fast do they move together?', 2, 'm/s');
  N('PA-MOM-02', 'mom', 'A', 0, 'A 0.15 kg ball moving at 40 m/s is hit straight back at 30 m/s. What is the size of the impulse on the ball?', 0.15 * 70, 'N·s');
  M('PA-MOM-03', 'mom', 'A', 0, 'A ball hits an identical ball at rest head-on in a perfectly elastic collision. Afterward,', 'the first ball stops and the second moves off with the first ball\u2019s speed',
    ['both move forward at half the original speed', 'the first ball bounces back at its original speed', 'both balls stop']);
  N('PA-MOM-04', 'mom', 'A', 0, 'A 60 kg skater at rest on frictionless ice throws a 2.0 kg ball forward at 15 m/s. How fast does the skater move backward?', 0.5, 'm/s');
  M('PA-MOM-05', 'mom', 'A', 0, 'Two carts collide on a frictionless track and stick together. Which is true?', 'Momentum is conserved and kinetic energy decreases',
    ['Momentum and kinetic energy are both conserved', 'Kinetic energy is conserved but momentum is not', 'Neither momentum nor kinetic energy is conserved']);

  // ---------------------------------------------------------------- rotation
  N('PA-ROT-01', 'rot', 'A', 0, 'You push with 20 N at the end of a 0.30 m wrench, at 90° to the handle. What torque do you apply?', 6, 'N·m');
  M('PA-ROT-02', 'rot', 'A', 0, 'A spinning figure skater pulls in her arms. Which is true?', 'Her angular speed increases and her angular momentum stays the same',
    ['Her angular momentum increases', 'Her angular speed decreases', 'Her rotational kinetic energy stays the same']);
  N('PA-ROT-03', 'rot', 'A', 0, 'A 30 kg child sits 2.0 m from the pivot of a seesaw. How far from the pivot, on the other side, must a 40 kg child sit to balance it?', 1.5, 'm');
  M('PA-ROT-04', 'rot', 'A', 0, 'A solid sphere, a solid disk and a hoop of equal mass and radius roll without slipping from rest down the same ramp. Which reaches the bottom first?', 'The solid sphere',
    ['The hoop', 'The solid disk', 'They all arrive together']);
  N('PA-ROT-05', 'rot', 'A', 0, 'A wheel starts from rest with a constant angular acceleration of 2.0 rad/s². What is its angular speed after 5.0 s?', 10, 'rad/s');

  // ---------------------------------------------------------------- oscillations
  N('PA-SHM-01', 'shm', 'A', 0, 'A 0.50 kg mass oscillates on a spring with k = 200 N/m. What is the period?', 2 * Math.PI * Math.sqrt(0.5 / 200), 's');
  M('PA-SHM-02', 'shm', 'A', 0, 'A pendulum is taken to the Moon, where g is one sixth of its value on Earth. Its period becomes', r`$\sqrt6$ times as long`, ['6 times as long', 'the same', r`$\tfrac{1}{\sqrt6}$ as long`]);
  M('PA-SHM-03', 'shm', 'A', 0, 'A mass on a spring oscillates on a frictionless table. As it passes through the equilibrium position,', 'its speed is greatest and its acceleration is zero',
    ['its speed is zero and its acceleration is greatest', 'its speed and acceleration are both greatest', 'its speed and acceleration are both zero']);

  // ---------------------------------------------------------------- fluids
  N('PA-FLU-01', 'flu', 'A', 0, 'What is the absolute pressure 10 m below the surface of a lake? (Use atmospheric pressure 1.01 × 10⁵ Pa and water density 1000 kg/m³.)', 1.01e5 + 1000 * g * 10, 'Pa');
  M('PA-FLU-02', 'flu', 'A', 0, 'A block floats in water with 60% of its volume underwater. What is the block\u2019s density?', '600 kg/m³', ['400 kg/m³', '1000 kg/m³', '1600 kg/m³']);
  N('PA-FLU-03', 'flu', 'A', 0, 'Water flows at 2.0 m/s through a pipe of cross-section 4.0 cm², which narrows to 1.0 cm². How fast does the water flow in the narrow part?', 8, 'm/s');
})(window.CBE);
