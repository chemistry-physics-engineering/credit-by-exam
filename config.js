/* Credit by Exam diagnostic: settings and exam blueprints.
   Edit this file to change where results go, the booking link, or what each exam draws. */
window.CBE_CONFIG = {
  version: 1,

  // ---- Where results go: the "Credit by Exam Coaching" Google Form (textbookbreakdown account).
  // The page posts straight to the form, so each finished exam is one row in the form's Responses.
  form: {
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSdT_T1FMxYuAaB4b_Tx4lT5IDZxwqKTEGBWKRUIc5LAZ6-N3g/formResponse',
    // Entry ids of the form's questions (read from the live form on 2026-12-21; tools/form_ids.py reprints them).
    entries: {
      describes: 'entry.1759046822', exam: 'entry.1868295299', college: 'entry.2117834354', checked: 'entry.77357810',
      tuition: 'entry.391957505', math: 'entry.1389423248', when: 'entry.592016925', pay: 'entry.417544887',
      name: 'entry.456176299', phone: 'entry.781139284', email: 'entry.1300118620', notes: 'entry.2017621244'
    },
    // Where the exam results text goes. Until the form has its own "Diagnostic results" question, results are
    // appended to "Anything else I should know?". After adding that question, put its entry id here.
    resultsEntry: 'entry.2017621244'
  },

  // ---- Booking: after the results are sent the student goes here with name, email and a note prefilled.
  calUrl: 'https://cal.com/kenneth-does-homework-vqh4ur/meeting',
  redirectSeconds: 6,
  contactEmail: 'textbookbreakdown@gmail.com',

  // ---- Intake questions: option text must match the Google Form exactly, or Google rejects the response.
  intake: [
    { key: 'describes', type: 'radio', label: 'Which best describes you?', required: true,
      options: ['High school junior', 'High school senior', 'Incoming college freshman', 'Current college student', 'Military or veteran', 'Parent of a student'] },
    { key: 'exam', type: 'radio', label: 'Which exam are you aiming for?', required: true,
      options: ['CLEP Calculus (first semester calculus)', 'AP Calculus AB', 'AP Calculus BC', 'AP Physics Algebra-Based', 'AP Physics Calculus-Based', 'Challenge Department Exam', 'Not sure yet'],
      // What the student sees; the form still receives the option text above.
      labels: { 'Not sure yet': 'Not sure yet (this will skip the diagnostic exam)' } },
    { key: 'college', type: 'paragraph', label: 'Enter the college you currently attend OR list colleges you applied for.', required: true },
    { key: 'checked', type: 'radio', label: 'Have you checked whether your college gives credit for this exam?', required: true,
      options: ['Yes, and I know the minimum score', "Yes, but I don't know the minimum score", "No, I'd like help checking", 'Yes, my department allows me to challenge the course'] },
    { key: 'tuition', type: 'radio', label: 'What kind of tuition would you pay for the course you want to test out of?', required: true,
      options: ['In-state public university', 'Out-of-state public university', 'Private college', 'Community college', 'Not sure'] },
    { key: 'math', type: 'radio', label: "Highest math class you've completed?", required: true,
      options: ['Algebra II', 'Precalculus or Trigonometry', 'Part of a calculus class', 'A full calculus class'] },
    { key: 'when', type: 'radio', label: 'When do you want to take the exam?', required: true,
      options: ['Within 2 months', '2 to 4 months from now', 'Summer before college', 'Not sure yet'] },
    { key: 'pay', type: 'checkbox', label: 'How do you plan to pay? (check all that apply)', required: true,
      options: ['Myself or my family', '529 college savings plan', 'Scholarship money', 'Not sure yet'] },
    { key: 'name', type: 'text', label: 'Your name', required: true, autocomplete: 'name' },
    { key: 'phone', type: 'text', label: 'Best phone number to reach you', required: true, autocomplete: 'tel', inputmode: 'tel' },
    { key: 'email', type: 'text', label: 'Best email to reach you', required: true, autocomplete: 'email', inputmode: 'email' },
    { key: 'notes', type: 'paragraph', label: 'Anything else I should know? (goals, worries, questions)', required: false }
  ],

  // Which diagnostic each form answer leads to. A list means the student picks one (first is the default).
  route: {
    'CLEP Calculus (first semester calculus)': ['clep'],
    'AP Calculus AB': ['ab'],
    'AP Calculus BC': ['bc'],
    'AP Physics Algebra-Based': ['p1', 'p2'],
    'AP Physics Calculus-Based': ['cm', 'ce'],
    'Challenge Department Exam': ['ch-calg', 'ch-precalc', 'ch-calc1', 'ch-calc2', 'ch-calc3', 'ch-de', 'ch-la', 'ch-stat',
      'p1', 'cm', 'p2', 'ce', 'ch-chem1', 'ch-chem2', 'ch-orgo1', 'ch-statics', 'ch-dynamics', 'ch-mom', 'ch-circuits', 'ch-thermo'],
    'Not sure yet': []          // empty: skip the diagnostic, send the intake and go straight to booking
  },
  pickLabel: {
    'AP Physics Algebra-Based': 'Which AP Physics exam?',
    'AP Physics Calculus-Based': 'Which AP Physics C exam?',
    'Challenge Department Exam': 'Which course do you want to challenge?'
  },

  // ---- Exams. Each part draws [topic, how many, allowed levels]. calc: whether the built-in calculator is allowed.
  // Levels: C1 = Calculus I (CLEP and AB), AB = AB but not CLEP (volumes, slope fields), BC = BC/Calculus II,
  //         A = algebra-based physics (fine for C too), C = calculus-based physics only.
  exams: {
    clep: { title: 'CLEP Calculus Diagnostic', short: 'CLEP Calculus', sheet: 'math', angle: 'rad',
      real: 'The real CLEP Calculus exam has 44 questions in 90 minutes: Part 1 without a calculator, Part 2 with an on-screen graphing calculator. Most colleges give credit for a score of 50.',
      parts: [
        { name: 'Part 1', calc: false, minutes: 25, draw: [['lim', 2, 'C1'], ['dfn', 1, 'C1'], ['drule', 4, 'C1'], ['dapp', 1, 'C1'], ['dana', 2, 'C1'], ['int', 3, 'C1']] },
        { name: 'Part 2', calc: true, minutes: 20, draw: [['lim', 1, 'C1'], ['dapp', 2, 'C1'], ['dana', 2, 'C1'], ['int', 2, 'C1'], ['iapp', 1, 'C1'], ['de', 1, 'C1']] }
      ] },
    ab: { title: 'AP Calculus AB Diagnostic', short: 'AP Calculus AB', sheet: 'math', angle: 'rad',
      real: 'The real AP Calculus AB exam has a multiple-choice section (a no-calculator part and a graphing-calculator part) and a free-response section. This diagnostic covers the multiple-choice skills.',
      parts: [
        { name: 'Part A', calc: false, minutes: 28, draw: [['lim', 2, 'C1'], ['dfn', 1, 'C1'], ['drule', 3, 'C1'], ['dapp', 1, 'C1'], ['dana', 2, 'C1'], ['int', 2, 'C1'], ['de', 1, 'C1,AB']] },
        { name: 'Part B', calc: true, minutes: 22, draw: [['dapp', 2, 'C1'], ['dana', 2, 'C1'], ['int', 2, 'C1'], ['iapp', 3, 'C1,AB'], ['de', 1, 'C1,AB']] }
      ] },
    bc: { title: 'AP Calculus BC Diagnostic', short: 'AP Calculus BC', sheet: 'math', angle: 'rad',
      real: 'The real AP Calculus BC exam has a multiple-choice section (a no-calculator part and a graphing-calculator part) and a free-response section. BC adds series, parametric, polar and vector functions, and more integration techniques to AB.',
      parts: [
        { name: 'Part A', calc: false, minutes: 28, draw: [['lim', 1, 'C1'], ['drule', 2, 'C1'], ['dana', 2, 'C1'], ['int', 2, 'C1'], ['tech', 2, 'BC'], ['ser', 2, 'BC'], ['ppv', 1, 'BC']] },
        { name: 'Part B', calc: true, minutes: 24, draw: [['dapp', 1, 'C1'], ['dana', 1, 'C1'], ['iapp', 2, 'C1,AB'], ['de', 2, 'AB,BC'], ['ser', 3, 'BC'], ['ppv', 2, 'BC']] }
      ] },
    p1: { title: 'AP Physics 1 Diagnostic', short: 'AP Physics 1 (algebra-based)', sheet: 'physA', angle: 'deg',
      real: 'The real AP Physics 1 exam has multiple-choice and free-response sections, with a calculator and an equation sheet allowed throughout. It covers mechanics and fluids.',
      parts: [
        { name: 'Exam', calc: true, minutes: 45, draw: [['kin', 3, 'A'], ['dyn', 4, 'A'], ['circ', 2, 'A'], ['nrg', 3, 'A'], ['mom', 3, 'A'], ['rot', 3, 'A'], ['shm', 1, 'A'], ['flu', 1, 'A']] }
      ] },
    p2: { title: 'AP Physics 2 Diagnostic', short: 'AP Physics 2 (algebra-based)', sheet: 'physA', angle: 'deg',
      real: 'The real AP Physics 2 exam has multiple-choice and free-response sections, with a calculator and an equation sheet allowed throughout. It covers thermodynamics, electricity and magnetism, optics and modern physics.',
      parts: [
        { name: 'Exam', calc: true, minutes: 45, draw: [['thermo', 3, 'A'], ['estat', 3, 'A'], ['cap', 1, 'A'], ['circuit', 3, 'A'], ['mag', 2, 'A'], ['ind', 2, 'A'], ['opt', 3, 'A'], ['mod', 3, 'A']] }
      ] },
    cm: { title: 'AP Physics C: Mechanics Diagnostic', short: 'AP Physics C: Mechanics', sheet: 'physC', angle: 'deg',
      real: 'The real AP Physics C: Mechanics exam has multiple-choice and free-response sections, with a calculator and an equation sheet allowed throughout. It expects calculus: derivatives for rates, integrals for work, impulse and moments of inertia.',
      parts: [
        { name: 'Exam', calc: true, minutes: 45, draw: [['kin', 1, 'A'], ['kin', 1, 'C'], ['dyn', 2, 'A'], ['dyn', 1, 'C'], ['circ', 1, 'A'], ['circ', 1, 'C'], ['nrg', 1, 'A'], ['nrg', 2, 'C'],
          ['mom', 1, 'A'], ['mom', 1, 'C'], ['rot', 1, 'A'], ['rot', 2, 'C'], ['shm', 1, 'A'], ['shm', 1, 'C']] }
      ] },
    ce: { title: 'AP Physics C: E&M Diagnostic', short: 'AP Physics C: Electricity and Magnetism', sheet: 'physC', angle: 'deg',
      real: 'The real AP Physics C: Electricity and Magnetism exam has multiple-choice and free-response sections, with a calculator and an equation sheet allowed throughout. It uses Gauss\u2019s and Amp\u00e8re\u2019s laws and calculus for fields, RC and RL circuits.',
      parts: [
        { name: 'Exam', calc: true, minutes: 45, draw: [['estat', 1, 'A'], ['estat', 2, 'C'], ['gauss', 2, 'C'], ['cap', 1, 'A'], ['cap', 1, 'C'], ['circuit', 1, 'A'], ['circuit', 2, 'C'],
          ['mag', 1, 'A'], ['mag', 2, 'C'], ['ind', 1, 'A'], ['ind', 2, 'C']] }
      ] },
    'ch-precalc': { title: 'Precalculus Challenge Diagnostic', short: 'Precalculus', sheet: 'math', angle: 'rad',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Part 1', calc: false, minutes: 25, draw: [['fn', 3, 'P'], ['poly', 3, 'P'], ['exlog', 2, 'P'], ['trig', 3, 'P'], ['ageo', 1, 'P']] },
        { name: 'Part 2', calc: true, minutes: 18, draw: [['fn', 1, 'P'], ['poly', 1, 'P'], ['exlog', 2, 'P'], ['trig', 2, 'P'], ['ageo', 2, 'P']] }
      ] },
    'ch-calc1': { title: 'Calculus I Challenge Diagnostic', short: 'Calculus I', sheet: 'math', angle: 'rad',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Part 1', calc: false, minutes: 28, draw: [['lim', 2, 'C1'], ['dfn', 1, 'C1'], ['drule', 4, 'C1'], ['dapp', 1, 'C1'], ['dana', 2, 'C1'], ['int', 3, 'C1']] },
        { name: 'Part 2', calc: true, minutes: 20, draw: [['lim', 1, 'C1'], ['dapp', 2, 'C1'], ['dana', 2, 'C1'], ['int', 1, 'C1'], ['iapp', 2, 'C1,AB'], ['de', 1, 'C1,AB']] }
      ] },
    'ch-calc2': { title: 'Calculus II Challenge Diagnostic', short: 'Calculus II', sheet: 'math', angle: 'rad',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Part 1', calc: false, minutes: 25, draw: [['tech', 4, 'BC'], ['ser', 3, 'BC'], ['ppv', 1, 'BC'], ['de', 1, 'AB,BC']] },
        { name: 'Part 2', calc: true, minutes: 22, draw: [['iapp', 3, 'C1,AB,BC'], ['ser', 3, 'BC'], ['ppv', 2, 'BC'], ['de', 1, 'AB,BC'], ['tech', 1, 'BC']] }
      ] },
    'ch-calc3': { title: 'Calculus III Challenge Diagnostic', short: 'Calculus III (multivariable)', sheet: 'math', angle: 'rad',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: false, minutes: 45, draw: [['vec', 4, 'M'], ['pd', 5, 'M'], ['mint', 5, 'M'], ['vcal', 4, 'M']] }
      ] },
    'ch-chem1': { title: 'General Chemistry I Challenge Diagnostic', short: 'General Chemistry I', sheet: 'chem', angle: 'deg',
      real: 'Department challenge exams usually look like the course final, often an ACS standardized exam. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 45, draw: [['matter', 2, 'G'], ['qm', 3, 'G'], ['bond', 3, 'G'], ['stoich', 4, 'G'], ['gas', 3, 'G'], ['tchem', 3, 'G'], ['soln', 2, 'G']] }
      ] },
    'ch-calg': { title: 'College Algebra Challenge Diagnostic', short: 'College Algebra', sheet: 'math', angle: 'rad',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 40, draw: [['fn', 3, 'P'], ['poly', 3, 'P'], ['exlog', 3, 'P'], ['calg_eq', 4, 'CA'], ['calg_sys', 3, 'CA'], ['calg_seq', 3, 'CA']] }
      ] },
    'ch-de': { title: 'Differential Equations Challenge Diagnostic', short: 'Differential Equations', sheet: 'math', angle: 'rad',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 45, draw: [['de1', 3, 'DE'], ['de_model', 2, 'DE'], ['de2', 4, 'DE'], ['de_vib', 2, 'DE'], ['lap', 4, 'DE'], ['desys', 3, 'DE']] }
      ] },
    'ch-la': { title: 'Linear Algebra Challenge Diagnostic', short: 'Linear Algebra', sheet: 'math', angle: 'rad',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: false, minutes: 40, draw: [['la_sys', 3, 'LA'], ['la_mat', 3, 'LA'], ['la_det', 3, 'LA'], ['la_vs', 3, 'LA'], ['la_eig', 3, 'LA'], ['la_orth', 3, 'LA']] }
      ] },
    'ch-stat': { title: 'Statistics Challenge Diagnostic', short: 'Statistics and Probability', sheet: 'math', angle: 'rad',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 45, draw: [['st_desc', 2, 'ST'], ['st_prob', 3, 'ST'], ['st_disc', 3, 'ST'], ['st_norm', 3, 'ST'], ['st_inf', 5, 'ST'], ['st_reg', 2, 'ST']] }
      ] },
    'ch-chem2': { title: 'General Chemistry II Challenge Diagnostic', short: 'General Chemistry II', sheet: 'chem2', angle: 'deg',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 45, draw: [['g2kin', 3, 'G2'], ['g2eq', 3, 'G2'], ['g2ab', 3, 'G2'], ['g2buf', 3, 'G2'], ['g2thd', 2, 'G2'], ['g2el', 3, 'G2'], ['g2nuc', 1, 'G2']] }
      ] },
    'ch-orgo1': { title: 'Organic Chemistry I Challenge Diagnostic', short: 'Organic Chemistry I', sheet: 'chem', angle: 'deg',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: false, minutes: 40, draw: [['ocb', 2, 'OC'], ['oca', 2, 'OC'], ['ock', 3, 'OC'], ['ocs', 3, 'OC'], ['oce', 3, 'OC'], ['ocx', 3, 'OC'], ['ocl', 2, 'OC']] }
      ] },
    'ch-statics': { title: 'Statics Challenge Diagnostic', short: 'Statics', sheet: 'eng', angle: 'deg',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 50, draw: [['sxf', 3, 'SX'], ['sxe', 3, 'SX'], ['sxm', 4, 'SX'], ['sxt', 2, 'SX'], ['sxr', 2, 'SX'], ['sxc', 3, 'SX']] }
      ] },
    'ch-dynamics': { title: 'Dynamics Challenge Diagnostic', short: 'Dynamics', sheet: 'eng', angle: 'deg',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 50, draw: [['dyk', 4, 'DY'], ['dyn2', 3, 'DY'], ['dyw', 3, 'DY'], ['dyi', 3, 'DY'], ['dyr', 4, 'DY']] }
      ] },
    'ch-mom': { title: 'Mechanics of Materials Challenge Diagnostic', short: 'Mechanics of Materials', sheet: 'eng', angle: 'deg',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 50, draw: [['mma', 4, 'MM'], ['mmt', 3, 'MM'], ['mmb', 5, 'MM'], ['mmp', 3, 'MM']] }
      ] },
    'ch-circuits': { title: 'Circuits Challenge Diagnostic', short: 'Circuits (electrical engineering I)', sheet: 'eng', angle: 'deg',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 45, draw: [['ckr', 3, 'CK'], ['ckn', 3, 'CK'], ['ckl', 3, 'CK'], ['ckt', 2, 'CK'], ['cka', 3, 'CK'], ['cko', 2, 'CK']] }
      ] },
    'ch-thermo': { title: 'Thermodynamics Challenge Diagnostic', short: 'Thermodynamics (engineering)', sheet: 'eng', angle: 'deg',
      real: 'Department challenge exams usually look like the course final. Ask your department for its format and passing score; Ken can help you check.',
      parts: [
        { name: 'Exam', calc: true, minutes: 50, draw: [['thp', 3, 'TH'], ['thf', 3, 'TH'], ['thc', 3, 'TH'], ['ths', 3, 'TH'], ['the', 3, 'TH'], ['thy', 2, 'TH']] }
      ] }
  },

  topics: {
    lim: 'Limits and continuity', dfn: 'Derivative definition and differentiability', drule: 'Derivative rules', dapp: 'Rates, motion and related rates',
    dana: 'Analyzing functions with derivatives', int: 'Integrals and the FTC', iapp: 'Applications of integrals', de: 'Differential equations',
    tech: 'Integration techniques', ser: 'Sequences and series', ppv: 'Parametric, polar and vector',
    vec: 'Vectors, lines and planes', pd: 'Partial derivatives and gradients', mint: 'Multiple integrals', vcal: 'Vector calculus',
    fn: 'Functions and graphs', poly: 'Polynomial and rational functions', exlog: 'Exponential and log functions', trig: 'Trigonometry', ageo: 'Analytic geometry',
    kin: 'Kinematics', dyn: 'Forces and Newton\u2019s laws', circ: 'Circular motion and gravitation', nrg: 'Work and energy', mom: 'Momentum',
    rot: 'Rotation', shm: 'Oscillations', flu: 'Fluids', thermo: 'Thermodynamics', estat: 'Electric force, field and potential', gauss: 'Gauss\u2019s law',
    cap: 'Capacitors', circuit: 'Circuits', mag: 'Magnetic fields and forces', ind: 'Electromagnetic induction', opt: 'Optics', mod: 'Waves and modern physics',
    matter: 'Measurement and atoms', qm: 'Electrons and periodic trends', bond: 'Bonding and molecular shape', stoich: 'Moles, reactions and stoichiometry',
    gas: 'Gases', tchem: 'Thermochemistry', soln: 'Solutions',
    calg_eq: 'Equations and inequalities', calg_sys: 'Systems and matrices', calg_seq: 'Sequences, series and counting',
    de1: 'First-order equations', de_model: 'First-order models', de2: 'Higher-order linear equations', de_vib: 'Spring-mass vibrations',
    lap: 'Laplace transforms', desys: 'Systems of differential equations',
    la_sys: 'Linear systems and independence', la_mat: 'Matrix algebra', la_det: 'Determinants', la_vs: 'Vector spaces and rank',
    la_eig: 'Eigenvalues and eigenvectors', la_orth: 'Orthogonality and least squares',
    st_desc: 'Descriptive statistics', st_prob: 'Probability', st_disc: 'Discrete distributions', st_norm: 'Normal and sampling distributions',
    st_inf: 'Confidence intervals and tests', st_reg: 'Correlation and regression',
    g2kin: 'Kinetics', g2eq: 'Equilibrium', g2ab: 'Acids and bases', g2buf: 'Buffers, titrations and solubility', g2thd: 'Entropy and free energy',
    g2el: 'Electrochemistry', g2nuc: 'Nuclear chemistry',
    ocb: 'Bonding and structure', oca: 'Organic acids and bases', ock: 'Alkanes, naming and conformations', ocs: 'Stereochemistry',
    oce: 'Alkene reactions', ocx: 'Substitution and elimination', ocl: 'Alcohols and ethers',
    sxf: 'Force vectors', sxe: 'Particle and rigid-body equilibrium', sxm: 'Moments and beam reactions', sxt: 'Trusses',
    sxr: 'Friction', sxc: 'Centroids and moments of inertia',
    dyk: 'Particle kinematics', dyn2: 'Force and acceleration', dyw: 'Work, energy and power', dyi: 'Impulse and momentum', dyr: 'Rigid-body motion',
    mma: 'Axial stress and strain', mmt: 'Torsion', mmb: 'Beams: bending, shear and deflection', mmp: 'Stress transformation, pressure vessels and buckling',
    ckr: 'Resistive circuits', ckn: 'Network analysis', ckl: 'Capacitors and inductors', ckt: 'Transients', cka: 'AC steady state', cko: 'Op amps',
    thp: 'Properties and states', thf: 'First law, closed systems', thc: 'Control volumes', ths: 'Second law and cycles limits',
    the: 'Entropy', thy: 'Power cycles'
  }
};
