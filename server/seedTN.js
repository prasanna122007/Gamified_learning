import mongoose from 'mongoose';
import Syllabus from './models/Syllabus.js';
import Quiz from './models/Quiz.js';
import Content from './models/Content.js';

mongoose.connect('mongodb://localhost:27017/gamified');

// Tamil Nadu State Board Syllabus Structure (Grades 8-12)
// Based on official TN Academic curriculum

const tnSyllabusData = [
  // Grade 8
  {
    board: 'Tamil Nadu State Board',
    grade: '8',
    subject: 'Mathematics',
    chapters: [
      { title: 'Rational Numbers', topics: ['Properties of Rational Numbers', 'Operations', 'Additive and Multiplicative Identity'] },
      { title: 'Measurements', topics: ['Area of Trapezium', 'Area of General Quadrilateral', 'Surface Area and Volume'] },
      { title: 'Algebra', topics: ['Expansion', 'Factorisation', 'Division of Algebraic Expressions'] },
      { title: 'Geometry', topics: ['Construction of Quadrilaterals', 'Angle Properties', 'Parallel Lines'] },
      { title: 'Information Processing', topics: ['Data Handling', 'Pie Charts', 'Probability'] }
    ]
  },
  {
    board: 'Tamil Nadu State Board',
    grade: '8',
    subject: 'Science',
    chapters: [
      { title: 'Measurement', topics: ['Physical Quantities', 'Measurement of Length', 'Measurement of Mass and Weight'] },
      { title: 'Force and Pressure', topics: ['Force', 'Pressure', 'Atmospheric Pressure'] },
      { title: 'Light', topics: ['Reflection', 'Refraction', 'Lenses'] },
      { title: 'Heat', topics: ['Temperature', 'Transfer of Heat', 'Effects of Heat'] },
      { title: 'Electricity', topics: ['Electric Current', 'Electric Circuit', 'Heating Effect of Current'] }
    ]
  },
  // Grade 9
  {
    board: 'Tamil Nadu State Board',
    grade: '9',
    subject: 'Mathematics',
    chapters: [
      { title: 'Set Language', topics: ['Sets and their Representations', 'Types of Sets', 'Set Operations', 'Venn Diagrams'] },
      { title: 'Real Numbers', topics: ['Rational Numbers', 'Irrational Numbers', 'Real Number System'] },
      { title: 'Algebra', topics: ['Polynomials', 'Factorisation', 'Algebraic Identities'] },
      { title: 'Geometry', topics: ['Congruence', 'Similarity', 'Circles', 'Constructions'] },
      { title: 'Coordinate Geometry', topics: ['Cartesian System', 'Plotting Points', 'Distance Formula'] },
      { title: 'Mensuration', topics: ['Area of Parallelogram', 'Area of Triangle', 'Surface Area and Volume'] },
      { title: 'Statistics', topics: ['Collection of Data', 'Presentation of Data', 'Measures of Central Tendency'] },
      { title: 'Probability', topics: ['Experimental Probability', 'Theoretical Probability'] }
    ]
  },
  {
    board: 'Tamil Nadu State Board',
    grade: '9',
    subject: 'Science',
    chapters: [
      { title: 'Measurement and Measuring Instruments', topics: ['Measurement', 'Vernier Caliper', 'Screw Gauge'] },
      { title: 'Motion', topics: ['Types of Motion', 'Velocity', 'Acceleration', 'Equations of Motion'] },
      { title: 'Laws of Motion', topics: ['Newton First Law', 'Newton Second Law', 'Newton Third Law'] },
      { title: 'Heat', topics: ['Temperature and Heat', 'Specific Heat Capacity', 'Latent Heat'] },
      { title: 'Atomic Structure', topics: ['Atom', 'Atomic Models', 'Electronic Configuration'] },
      { title: 'Living World', topics: ['Classification', 'Five Kingdom Classification', 'Binomial Nomenclature'] }
    ]
  },
  // Grade 10
  {
    board: 'Tamil Nadu State Board',
    grade: '10',
    subject: 'Mathematics',
    chapters: [
      { title: 'Relations and Functions', topics: ['Relations', 'Functions', 'Types of Functions'] },
      { title: 'Numbers and Sequences', topics: ['Euclid Division Lemma', 'Arithmetic Progression', 'Geometric Progression'] },
      { title: 'Algebra', topics: ['Simultaneous Linear Equations', 'Quadratic Equations', 'Matrices'] },
      { title: 'Geometry', topics: ['Circles', 'Tangents', 'Theorems on Circles'] },
      { title: 'Coordinate Geometry', topics: ['Straight Lines', 'Equation of a Line', 'Area of Triangle'] },
      { title: 'Trigonometry', topics: ['Trigonometric Ratios', 'Trigonometric Identities', 'Heights and Distances'] },
      { title: 'Mensuration', topics: ['Areas Related to Circles', 'Surface Area and Volume of Solids'] },
      { title: 'Statistics and Probability', topics: ['Measures of Dispersion', 'Probability Theory'] }
    ]
  },
  {
    board: 'Tamil Nadu State Board',
    grade: '10',
    subject: 'Science',
    chapters: [
      { title: 'Laws of Motion', topics: ['Force and Motion', 'Momentum', 'Law of Conservation of Momentum'] },
      { title: 'Optics', topics: ['Reflection of Light', 'Refraction of Light', 'Lenses', 'Human Eye'] },
      { title: 'Thermal Physics', topics: ['Heat and Temperature', 'Calorimetry', 'Change of State'] },
      { title: 'Electricity', topics: ['Electric Current', 'Ohm Law', 'Electric Power', 'Domestic Electric Circuits'] },
      { title: 'Periodic Classification', topics: ['Modern Periodic Table', 'Periodic Trends', 'Chemical Bonding'] },
      { title: 'Chemical Reactions', topics: ['Types of Reactions', 'Oxidation and Reduction', 'Ionic Equations'] },
      { title: 'Plant and Animal Tissues', topics: ['Plant Tissues', 'Animal Tissues', 'Organ Systems'] },
      { title: 'Genetics', topics: ['Heredity', 'Mendel Laws', 'DNA and RNA'] }
    ]
  },
  // Grade 11
  {
    board: 'Tamil Nadu State Board',
    grade: '11',
    subject: 'Mathematics',
    chapters: [
      { title: 'Sets Relations and Functions', topics: ['Sets', 'Relations', 'Functions', 'Binary Operations'] },
      { title: 'Basic Algebra', topics: ['Real Numbers', 'Complex Numbers', 'Quadratic Equations'] },
      { title: 'Trigonometry', topics: ['Trigonometric Functions', 'Trigonometric Equations', 'Inverse Trigonometric Functions'] },
      { title: 'Combinatorics', topics: ['Permutations', 'Combinations', 'Binomial Theorem'] },
      { title: 'Analytical Geometry', topics: ['Straight Lines', 'Circles', 'Conic Sections'] },
      { title: 'Vector Algebra', topics: ['Vectors', 'Scalar and Vector Products', 'Applications'] },
      { title: 'Differential Calculus', topics: ['Limits', 'Continuity', 'Differentiation'] }
    ]
  },
  {
    board: 'Tamil Nadu State Board',
    grade: '11',
    subject: 'Physics',
    chapters: [
      { title: 'Nature of Physical World', topics: ['Physics and Measurement', 'Units and Dimensions', 'Errors'] },
      { title: 'Kinematics', topics: ['Motion in One Dimension', 'Motion in Two Dimensions', 'Projectile Motion'] },
      { title: 'Laws of Motion', topics: ['Newton Laws', 'Friction', 'Circular Motion', 'Centripetal Force'] },
      { title: 'Work Energy and Power', topics: ['Work', 'Energy', 'Power', 'Conservation of Energy'] },
      { title: 'Properties of Matter', topics: ['Elasticity', 'Surface Tension', 'Viscosity', 'Fluid Mechanics'] },
      { title: 'Heat and Thermodynamics', topics: ['Thermal Properties', 'Kinetic Theory', 'Laws of Thermodynamics'] }
    ]
  },
  {
    board: 'Tamil Nadu State Board',
    grade: '11',
    subject: 'Chemistry',
    chapters: [
      { title: 'Basic Concepts', topics: ['Atomic Structure', 'Quantum Mechanical Model', 'Periodic Classification'] },
      { title: 'Chemical Bonding', topics: ['Ionic Bonding', 'Covalent Bonding', 'Molecular Orbital Theory'] },
      { title: 'States of Matter', topics: ['Gaseous State', 'Liquid State', 'Solid State'] },
      { title: 'Thermodynamics', topics: ['First Law', 'Enthalpy', 'Entropy', 'Gibbs Energy'] },
      { title: 'Physical and Chemical Equilibrium', topics: ['Equilibrium', 'Le Chatelier Principle', 'Ionic Equilibrium'] }
    ]
  },
  // Grade 12
  {
    board: 'Tamil Nadu State Board',
    grade: '12',
    subject: 'Mathematics',
    chapters: [
      { title: 'Applications of Matrices', topics: ['Determinants', 'Properties', 'Cramer Rule', 'Applications'] },
      { title: 'Complex Numbers', topics: ['Algebra of Complex Numbers', 'Argand Plane', 'De Moivre Theorem'] },
      { title: 'Theory of Equations', topics: ['Polynomial Equations', 'Relation between Roots and Coefficients'] },
      { title: 'Inverse Trigonometric Functions', topics: ['Properties', 'Graphs', 'Equations'] },
      { title: 'Applications of Vector Algebra', topics: ['Product of Vectors', 'Geometrical Applications'] },
      { title: 'Differential Calculus', topics: ['Applications of Derivatives', 'Maxima and Minima', 'Rate of Change'] },
      { title: 'Integral Calculus', topics: ['Integration', 'Definite Integrals', 'Applications'] },
      { title: 'Differential Equations', topics: ['Formation', 'Solution', 'Applications'] },
      { title: 'Probability Distributions', topics: ['Random Variables', 'Binomial Distribution', 'Normal Distribution'] }
    ]
  },
  {
    board: 'Tamil Nadu State Board',
    grade: '12',
    subject: 'Physics',
    chapters: [
      { title: 'Electrostatics', topics: ['Electric Charges', 'Coulomb Law', 'Electric Field', 'Gauss Law', 'Capacitance'] },
      { title: 'Current Electricity', topics: ['Electric Current', 'Ohm Law', 'Kirchhoff Laws', 'Wheatstone Bridge'] },
      { title: 'Magnetism', topics: ['Magnetic Field', 'Magnetic Properties', 'Earth Magnetism'] },
      { title: 'Electromagnetic Induction', topics: ['Faraday Law', 'Lenz Law', 'Self and Mutual Inductance', 'AC Circuits'] },
      { title: 'Optics', topics: ['Ray Optics', 'Wave Optics', 'Optical Instruments'] },
      { title: 'Atomic and Nuclear Physics', topics: ['Atomic Models', 'Radioactivity', 'Nuclear Reactions'] }
    ]
  },
  {
    board: 'Tamil Nadu State Board',
    grade: '12',
    subject: 'Chemistry',
    chapters: [
      { title: 'Solid State', topics: ['Crystal Structure', 'Unit Cells', 'Packing Efficiency', 'Defects'] },
      { title: 'Solutions', topics: ['Types', 'Concentration', 'Raoult Law', 'Colligative Properties'] },
      { title: 'Electrochemistry', topics: ['Electrochemical Cells', 'Nernst Equation', 'Conductance', 'Electrolysis'] },
      { title: 'Chemical Kinetics', topics: ['Rate of Reaction', 'Order', 'Molecularity', 'Arrhenius Equation'] },
      { title: 'Coordination Chemistry', topics: ['Werner Theory', 'IUPAC Nomenclature', 'Isomerism', 'Bonding'] },
      { title: 'Organic Chemistry', topics: ['Alcohols', 'Phenols', 'Ethers', 'Aldehydes', 'Ketones', 'Carboxylic Acids'] }
    ]
  }
];

const seedTNData = async () => {
  await Syllabus.deleteMany({});
  await Quiz.deleteMany({});
  await Content.deleteMany({});

  await Syllabus.insertMany(tnSyllabusData);

  console.log('✅ Tamil Nadu State Board syllabus loaded!');
  console.log('📚 Grades 8-12 with official TN curriculum');
  process.exit(0);
};

seedTNData().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
