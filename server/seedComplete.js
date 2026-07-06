import mongoose from 'mongoose';
import Syllabus from './models/Syllabus.js';
import Quiz from './models/Quiz.js';
import Content from './models/Content.js';

mongoose.connect('mongodb://localhost:27017/gamified');

const seedData = async () => {
  await Syllabus.deleteMany({});
  await Quiz.deleteMany({});
  await Content.deleteMany({});

  // CBSE Syllabus 8th-12th Grade
  const syllabusData = [
    // Grade 8
    {
      board: 'CBSE', grade: '8', subject: 'Mathematics',
      chapters: [
        { title: 'Rational Numbers', topics: ['Properties', 'Operations', 'Representation'] },
        { title: 'Linear Equations', topics: ['One Variable', 'Word Problems'] },
        { title: 'Quadrilaterals', topics: ['Properties', 'Types', 'Theorems'] },
        { title: 'Data Handling', topics: ['Graphs', 'Probability'] }
      ]
    },
    {
      board: 'CBSE', grade: '8', subject: 'Science',
      chapters: [
        { title: 'Crop Production', topics: ['Agricultural Practices', 'Irrigation'] },
        { title: 'Microorganisms', topics: ['Types', 'Uses', 'Harmful Effects'] },
        { title: 'Force and Pressure', topics: ['Contact Forces', 'Pressure in Fluids'] },
        { title: 'Light', topics: ['Reflection', 'Refraction', 'Human Eye'] }
      ]
    },
    // Grade 9
    {
      board: 'CBSE', grade: '9', subject: 'Mathematics',
      chapters: [
        { title: 'Number Systems', topics: ['Real Numbers', 'Irrational Numbers', 'Rationalization'] },
        { title: 'Polynomials', topics: ['Degree', 'Zeros', 'Remainder Theorem', 'Factorization'] },
        { title: 'Linear Equations in Two Variables', topics: ['Solution', 'Graphical Method'] },
        { title: 'Triangles', topics: ['Congruence', 'Criteria', 'Properties'] },
        { title: 'Circles', topics: ['Chord Properties', 'Angle Subtended'] }
      ]
    },
    {
      board: 'CBSE', grade: '9', subject: 'Science',
      chapters: [
        { title: 'Matter in Our Surroundings', topics: ['States', 'Properties', 'Change of State'] },
        { title: 'Atoms and Molecules', topics: ['Laws', 'Atomic Mass', 'Mole Concept'] },
        { title: 'Motion', topics: ['Uniform Motion', 'Acceleration', 'Equations'] },
        { title: 'Force and Laws of Motion', topics: ['Newton Laws', 'Momentum', 'Conservation'] },
        { title: 'Gravitation', topics: ['Universal Law', 'Free Fall', 'Mass and Weight'] }
      ]
    },
    // Grade 10
    {
      board: 'CBSE', grade: '10', subject: 'Mathematics',
      chapters: [
        { title: 'Real Numbers', topics: ['Euclid Division', 'HCF', 'LCM', 'Fundamental Theorem'] },
        { title: 'Polynomials', topics: ['Zeros', 'Relationship with Coefficients', 'Division Algorithm'] },
        { title: 'Pair of Linear Equations', topics: ['Graphical Solution', 'Algebraic Methods', 'Applications'] },
        { title: 'Quadratic Equations', topics: ['Standard Form', 'Factorization', 'Quadratic Formula'] },
        { title: 'Arithmetic Progressions', topics: ['nth Term', 'Sum of n Terms'] },
        { title: 'Triangles', topics: ['Similarity', 'Pythagoras Theorem', 'Areas'] },
        { title: 'Circles', topics: ['Tangent', 'Number of Tangents'] },
        { title: 'Trigonometry', topics: ['Ratios', 'Identities', 'Heights and Distances'] }
      ]
    },
    {
      board: 'CBSE', grade: '10', subject: 'Science',
      chapters: [
        { title: 'Chemical Reactions and Equations', topics: ['Types', 'Balancing', 'Effects'] },
        { title: 'Acids Bases and Salts', topics: ['pH Scale', 'Indicators', 'Neutralization'] },
        { title: 'Metals and Non-metals', topics: ['Properties', 'Reactivity Series', 'Corrosion'] },
        { title: 'Carbon Compounds', topics: ['Bonding', 'Nomenclature', 'Functional Groups'] },
        { title: 'Life Processes', topics: ['Nutrition', 'Respiration', 'Transportation'] },
        { title: 'Electricity', topics: ['Current', 'Ohm Law', 'Resistance', 'Power'] },
        { title: 'Magnetic Effects', topics: ['Magnetic Field', 'Electromagnetic Induction'] },
        { title: 'Light Reflection and Refraction', topics: ['Laws', 'Mirrors', 'Lenses'] }
      ]
    },
    // Grade 11
    {
      board: 'CBSE', grade: '11', subject: 'Mathematics',
      chapters: [
        { title: 'Sets', topics: ['Representation', 'Operations', 'Venn Diagrams'] },
        { title: 'Relations and Functions', topics: ['Types', 'Domain', 'Range'] },
        { title: 'Trigonometric Functions', topics: ['Angles', 'Identities', 'Equations'] },
        { title: 'Complex Numbers', topics: ['Algebra', 'Argand Plane', 'Modulus'] },
        { title: 'Permutations and Combinations', topics: ['Fundamental Principle', 'Formulas'] },
        { title: 'Binomial Theorem', topics: ['Expansion', 'General Term', 'Middle Term'] },
        { title: 'Straight Lines', topics: ['Slope', 'Equations', 'Distance'] },
        { title: 'Limits and Derivatives', topics: ['Limits', 'Differentiation', 'Rules'] }
      ]
    },
    {
      board: 'CBSE', grade: '11', subject: 'Physics',
      chapters: [
        { title: 'Units and Measurements', topics: ['SI Units', 'Dimensions', 'Errors'] },
        { title: 'Motion in Straight Line', topics: ['Velocity', 'Acceleration', 'Graphs'] },
        { title: 'Laws of Motion', topics: ['Newton Laws', 'Friction', 'Circular Motion'] },
        { title: 'Work Energy and Power', topics: ['Work', 'Kinetic Energy', 'Potential Energy'] },
        { title: 'Thermodynamics', topics: ['Laws', 'Heat Engines', 'Carnot Cycle'] }
      ]
    },
    {
      board: 'CBSE', grade: '11', subject: 'Chemistry',
      chapters: [
        { title: 'Structure of Atom', topics: ['Subatomic Particles', 'Atomic Models', 'Quantum Numbers'] },
        { title: 'Chemical Bonding', topics: ['Ionic', 'Covalent', 'VSEPR Theory'] },
        { title: 'States of Matter', topics: ['Gas Laws', 'Kinetic Theory', 'Liquids'] },
        { title: 'Thermodynamics', topics: ['First Law', 'Enthalpy', 'Entropy'] },
        { title: 'Equilibrium', topics: ['Law of Mass Action', 'Le Chatelier Principle'] }
      ]
    },
    // Grade 12
    {
      board: 'CBSE', grade: '12', subject: 'Mathematics',
      chapters: [
        { title: 'Relations and Functions', topics: ['Types', 'Inverse', 'Binary Operations'] },
        { title: 'Inverse Trigonometric Functions', topics: ['Properties', 'Graphs'] },
        { title: 'Matrices', topics: ['Operations', 'Determinants', 'Inverse'] },
        { title: 'Continuity and Differentiability', topics: ['Limits', 'Derivatives', 'Chain Rule'] },
        { title: 'Applications of Derivatives', topics: ['Rate of Change', 'Maxima Minima', 'Tangents'] },
        { title: 'Integrals', topics: ['Indefinite', 'Definite', 'Methods'] },
        { title: 'Applications of Integrals', topics: ['Area under Curves', 'Volume'] },
        { title: 'Differential Equations', topics: ['Order', 'Degree', 'Solutions'] },
        { title: 'Vectors', topics: ['Operations', 'Dot Product', 'Cross Product'] },
        { title: 'Three Dimensional Geometry', topics: ['Direction Cosines', 'Line', 'Plane'] },
        { title: 'Probability', topics: ['Conditional', 'Bayes Theorem', 'Random Variables'] }
      ]
    },
    {
      board: 'CBSE', grade: '12', subject: 'Physics',
      chapters: [
        { title: 'Electric Charges and Fields', topics: ['Coulomb Law', 'Electric Field', 'Gauss Law'] },
        { title: 'Electrostatic Potential', topics: ['Potential Energy', 'Capacitance'] },
        { title: 'Current Electricity', topics: ['Ohm Law', 'Kirchhoff Laws', 'Wheatstone Bridge'] },
        { title: 'Magnetic Effects of Current', topics: ['Biot Savart Law', 'Ampere Law'] },
        { title: 'Electromagnetic Induction', topics: ['Faraday Law', 'Lenz Law', 'AC Generator'] },
        { title: 'Optics', topics: ['Reflection', 'Refraction', 'Wave Optics'] },
        { title: 'Dual Nature of Matter', topics: ['Photoelectric Effect', 'Matter Waves'] },
        { title: 'Atoms and Nuclei', topics: ['Bohr Model', 'Radioactivity', 'Nuclear Reactions'] }
      ]
    },
    {
      board: 'CBSE', grade: '12', subject: 'Chemistry',
      chapters: [
        { title: 'Solutions', topics: ['Concentration', 'Raoult Law', 'Colligative Properties'] },
        { title: 'Electrochemistry', topics: ['Conductance', 'Electrochemical Cells', 'Nernst Equation'] },
        { title: 'Chemical Kinetics', topics: ['Rate', 'Order', 'Arrhenius Equation'] },
        { title: 'Surface Chemistry', topics: ['Adsorption', 'Colloids', 'Emulsions'] },
        { title: 'Coordination Compounds', topics: ['Nomenclature', 'Isomerism', 'Bonding'] },
        { title: 'Aldehydes Ketones', topics: ['Preparation', 'Properties', 'Reactions'] },
        { title: 'Amines', topics: ['Classification', 'Preparation', 'Chemical Properties'] }
      ]
    }
  ];

  await Syllabus.insertMany(syllabusData);

  // Real Quiz Questions for Grades 8-12
  const quizData = [
    // Grade 8 Math
    {
      subject: 'Mathematics', chapter: 'Rational Numbers', difficulty: 'easy', grade: '8',
      questions: [
        { question: 'Which of the following is a rational number?', options: ['√2', '√3', '3/4', 'π'], correctAnswer: 2, explanation: '3/4 can be expressed as p/q form.', xpReward: 10 },
        { question: 'What is the additive inverse of -5/7?', options: ['5/7', '-7/5', '7/5', '-5/7'], correctAnswer: 0, explanation: 'Additive inverse of a number is its negative.', xpReward: 10 }
      ]
    },
    // Grade 9 Math
    {
      subject: 'Mathematics', chapter: 'Polynomials', difficulty: 'medium', grade: '9',
      questions: [
        { question: 'What is the degree of polynomial 3x² + 2x + 1?', options: ['1', '2', '3', '0'], correctAnswer: 1, explanation: 'Degree is the highest power of variable.', xpReward: 15 },
        { question: 'If p(x) = x² - 5x + 6, what is p(2)?', options: ['0', '2', '4', '6'], correctAnswer: 0, explanation: 'p(2) = 4 - 10 + 6 = 0', xpReward: 15 },
        { question: 'Zero of polynomial x - 5 is?', options: ['0', '5', '-5', '1'], correctAnswer: 1, explanation: 'x - 5 = 0, so x = 5', xpReward: 15 }
      ]
    },
    // Grade 10 Math
    {
      subject: 'Mathematics', chapter: 'Real Numbers', difficulty: 'medium', grade: '10',
      questions: [
        { question: 'HCF of 12 and 18 is?', options: ['2', '3', '6', '9'], correctAnswer: 2, explanation: 'Highest common factor is 6.', xpReward: 15 },
        { question: 'LCM of 4 and 6 is?', options: ['8', '10', '12', '24'], correctAnswer: 2, explanation: 'Least common multiple is 12.', xpReward: 15 },
        { question: 'Euclid division lemma: a = bq + r, where r is?', options: ['r ≥ b', 'r < b', 'r > b', 'r = b'], correctAnswer: 1, explanation: 'Remainder is always less than divisor.', xpReward: 15 }
      ]
    },
    {
      subject: 'Mathematics', chapter: 'Quadratic Equations', difficulty: 'hard', grade: '10',
      questions: [
        { question: 'Roots of x² - 5x + 6 = 0 are?', options: ['2, 3', '1, 6', '-2, -3', '2, -3'], correctAnswer: 0, explanation: 'Factorizing: (x-2)(x-3) = 0', xpReward: 20 },
        { question: 'Discriminant of ax² + bx + c = 0 is?', options: ['b² - 4ac', 'b² + 4ac', '4ac - b²', 'b - 4ac'], correctAnswer: 0, explanation: 'D = b² - 4ac determines nature of roots.', xpReward: 20 }
      ]
    },
    // Grade 10 Science
    {
      subject: 'Science', chapter: 'Chemical Reactions and Equations', difficulty: 'medium', grade: '10',
      questions: [
        { question: 'Which is a decomposition reaction?', options: ['2H₂ + O₂ → 2H₂O', 'CaCO₃ → CaO + CO₂', 'Zn + CuSO₄ → ZnSO₄ + Cu', 'NaOH + HCl → NaCl + H₂O'], correctAnswer: 1, explanation: 'Single reactant breaks into multiple products.', xpReward: 15 },
        { question: 'Rancidity can be prevented by?', options: ['Adding oxygen', 'Adding antioxidants', 'Heating', 'Adding water'], correctAnswer: 1, explanation: 'Antioxidants prevent oxidation.', xpReward: 15 }
      ]
    },
    {
      subject: 'Science', chapter: 'Electricity', difficulty: 'easy', grade: '10',
      questions: [
        { question: 'SI unit of electric current is?', options: ['Volt', 'Ampere', 'Ohm', 'Watt'], correctAnswer: 1, explanation: 'Ampere (A) measures current.', xpReward: 10 },
        { question: 'According to Ohm law, V = ?', options: ['I/R', 'I×R', 'R/I', 'I+R'], correctAnswer: 1, explanation: 'V = I × R', xpReward: 10 },
        { question: 'Power formula is?', options: ['V/I', 'V×I', 'I/V', 'V+I'], correctAnswer: 1, explanation: 'P = V × I', xpReward: 10 }
      ]
    },
    // Grade 11 Math
    {
      subject: 'Mathematics', chapter: 'Trigonometric Functions', difficulty: 'medium', grade: '11',
      questions: [
        { question: 'Value of sin 90° is?', options: ['0', '1', '1/2', '√3/2'], correctAnswer: 1, explanation: 'sin 90° = 1', xpReward: 15 },
        { question: 'sin²θ + cos²θ = ?', options: ['0', '1', '2', 'tan²θ'], correctAnswer: 1, explanation: 'Fundamental trigonometric identity.', xpReward: 15 },
        { question: 'Period of sin x is?', options: ['π', '2π', 'π/2', '4π'], correctAnswer: 1, explanation: 'sin x repeats after 2π.', xpReward: 15 }
      ]
    },
    {
      subject: 'Mathematics', chapter: 'Permutations and Combinations', difficulty: 'hard', grade: '11',
      questions: [
        { question: 'Value of 5! is?', options: ['20', '60', '120', '720'], correctAnswer: 2, explanation: '5! = 5×4×3×2×1 = 120', xpReward: 20 },
        { question: 'Number of ways to arrange 3 objects is?', options: ['3', '6', '9', '12'], correctAnswer: 1, explanation: '3! = 6 ways', xpReward: 20 }
      ]
    },
    // Grade 11 Physics
    {
      subject: 'Physics', chapter: 'Laws of Motion', difficulty: 'medium', grade: '11',
      questions: [
        { question: 'Newton first law is also called?', options: ['Law of inertia', 'Law of acceleration', 'Law of action', 'Law of momentum'], correctAnswer: 0, explanation: 'First law defines inertia.', xpReward: 15 },
        { question: 'F = ma is?', options: ['First law', 'Second law', 'Third law', 'Law of gravitation'], correctAnswer: 1, explanation: 'Newton second law.', xpReward: 15 }
      ]
    },
    // Grade 12 Math
    {
      subject: 'Mathematics', chapter: 'Matrices', difficulty: 'hard', grade: '12',
      questions: [
        { question: 'Order of matrix with 3 rows and 2 columns is?', options: ['2×3', '3×2', '6', '3+2'], correctAnswer: 1, explanation: 'Order is rows × columns.', xpReward: 20 },
        { question: 'Identity matrix has?', options: ['All 1s', 'Diagonal 1s', 'All 0s', 'Random values'], correctAnswer: 1, explanation: 'Identity matrix has 1s on diagonal.', xpReward: 20 }
      ]
    },
    {
      subject: 'Mathematics', chapter: 'Integrals', difficulty: 'hard', grade: '12',
      questions: [
        { question: '∫x dx = ?', options: ['x', 'x²', 'x²/2', 'x³/3'], correctAnswer: 2, explanation: 'Integration of x is x²/2 + C', xpReward: 20 },
        { question: '∫1 dx = ?', options: ['0', '1', 'x', 'x²'], correctAnswer: 2, explanation: 'Integration of 1 is x + C', xpReward: 20 }
      ]
    },
    // Grade 12 Physics
    {
      subject: 'Physics', chapter: 'Electric Charges and Fields', difficulty: 'hard', grade: '12',
      questions: [
        { question: 'Coulomb law: F ∝ ?', options: ['q₁q₂/r²', 'q₁q₂/r', 'q₁+q₂', 'r²/q₁q₂'], correctAnswer: 0, explanation: 'Force is proportional to product of charges and inversely to square of distance.', xpReward: 20 },
        { question: 'SI unit of electric field is?', options: ['N', 'N/C', 'C', 'V'], correctAnswer: 1, explanation: 'Electric field = Force/Charge = N/C', xpReward: 20 }
      ]
    }
  ];

  await Quiz.insertMany(quizData);

  // Learning Content
  const contentData = [
    {
      subject: 'Mathematics', chapter: 'Real Numbers', topic: 'Euclid Division Lemma', grade: '10',
      content: {
        text: 'Euclid Division Lemma states that for any two positive integers a and b, there exist unique integers q and r such that a = bq + r, where 0 ≤ r < b.',
        keyPoints: [
          'a is the dividend',
          'b is the divisor',
          'q is the quotient',
          'r is the remainder (always less than divisor)'
        ],
        examples: ['Divide 17 by 5: 17 = 5×3 + 2', 'Divide 25 by 7: 25 = 7×3 + 4'],
        formulas: ['a = bq + r, where 0 ≤ r < b']
      }
    },
    {
      subject: 'Science', chapter: 'Electricity', topic: 'Ohm Law', grade: '10',
      content: {
        text: 'Ohm Law states that the current flowing through a conductor is directly proportional to the potential difference across its ends, provided temperature remains constant.',
        keyPoints: [
          'V = IR (Voltage = Current × Resistance)',
          'Current is directly proportional to voltage',
          'Resistance opposes current flow',
          'SI units: V (Volt), I (Ampere), R (Ohm)'
        ],
        examples: ['If V=12V and R=4Ω, then I=3A', 'If I=2A and R=5Ω, then V=10V'],
        formulas: ['V = IR', 'I = V/R', 'R = V/I']
      }
    },
    {
      subject: 'Mathematics', chapter: 'Trigonometric Functions', topic: 'Basic Identities', grade: '11',
      content: {
        text: 'Trigonometric identities are equations involving trigonometric functions that are true for all values of the variables.',
        keyPoints: [
          'sin²θ + cos²θ = 1',
          '1 + tan²θ = sec²θ',
          '1 + cot²θ = cosec²θ',
          'These are fundamental Pythagorean identities'
        ],
        examples: ['If sinθ = 3/5, then cosθ = 4/5', 'If tanθ = 1, then secθ = √2'],
        formulas: ['sin²θ + cos²θ = 1', '1 + tan²θ = sec²θ', '1 + cot²θ = cosec²θ']
      }
    },
    {
      subject: 'Physics', chapter: 'Laws of Motion', topic: 'Newton Second Law', grade: '11',
      content: {
        text: 'Newton Second Law states that the rate of change of momentum is directly proportional to the applied force and takes place in the direction of force.',
        keyPoints: [
          'F = ma (Force = mass × acceleration)',
          'Force is a vector quantity',
          'SI unit of force is Newton (N)',
          '1 Newton = 1 kg⋅m/s²'
        ],
        examples: ['If m=2kg and a=3m/s², then F=6N', 'If F=10N and m=5kg, then a=2m/s²'],
        formulas: ['F = ma', 'a = F/m', 'm = F/a']
      }
    }
  ];

  await Content.insertMany(contentData);

  console.log('✅ Complete database seeded with grades 8-12!');
  process.exit(0);
};

seedData().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
