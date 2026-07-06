import mongoose from 'mongoose';
import Syllabus from './models/Syllabus.js';
import Quiz from './models/Quiz.js';

mongoose.connect('mongodb://localhost:27017/gamified');

const seedData = async () => {
  // Clear existing data
  await Syllabus.deleteMany({});
  await Quiz.deleteMany({});

  // Seed Syllabus
  const syllabusData = [
    {
      board: 'CBSE',
      grade: '10',
      subject: 'Mathematics',
      chapters: [
        { title: 'Real Numbers', topics: ['Euclid Division', 'HCF', 'LCM', 'Rational Numbers'] },
        { title: 'Polynomials', topics: ['Degree', 'Zeros', 'Factorization'] },
        { title: 'Linear Equations', topics: ['Two Variables', 'Graphical Method', 'Algebraic Method'] }
      ]
    },
    {
      board: 'CBSE',
      grade: '10',
      subject: 'Science',
      chapters: [
        { title: 'Chemical Reactions', topics: ['Types', 'Equations', 'Balancing'] },
        { title: 'Acids and Bases', topics: ['pH Scale', 'Indicators', 'Neutralization'] },
        { title: 'Electricity', topics: ['Current', 'Voltage', 'Resistance', 'Ohms Law'] }
      ]
    },
    {
      board: 'State Board',
      grade: '9',
      subject: 'English',
      chapters: [
        { title: 'Grammar', topics: ['Tenses', 'Voice', 'Narration'] },
        { title: 'Writing Skills', topics: ['Essay', 'Letter', 'Article'] }
      ]
    }
  ];

  await Syllabus.insertMany(syllabusData);

  // Seed Quizzes
  const quizData = [
    {
      subject: 'Mathematics',
      chapter: 'Real Numbers',
      difficulty: 'easy',
      questions: [
        {
          question: 'What is the HCF of 12 and 18?',
          options: ['2', '3', '6', '9'],
          correctAnswer: 2,
          explanation: 'The highest common factor of 12 and 18 is 6.',
          xpReward: 10
        },
        {
          question: 'Which of these is a rational number?',
          options: ['√2', '√3', '1/2', 'π'],
          correctAnswer: 2,
          explanation: '1/2 can be expressed as p/q where q ≠ 0, making it rational.',
          xpReward: 10
        },
        {
          question: 'What is the LCM of 4 and 6?',
          options: ['8', '10', '12', '24'],
          correctAnswer: 2,
          explanation: 'The least common multiple of 4 and 6 is 12.',
          xpReward: 10
        }
      ]
    },
    {
      subject: 'Science',
      chapter: 'Chemical Reactions',
      difficulty: 'medium',
      questions: [
        {
          question: 'What type of reaction is photosynthesis?',
          options: ['Decomposition', 'Combination', 'Displacement', 'Redox'],
          correctAnswer: 1,
          explanation: 'Photosynthesis combines CO2 and H2O to form glucose.',
          xpReward: 15
        },
        {
          question: 'Which gas is released when acid reacts with metal?',
          options: ['Oxygen', 'Hydrogen', 'Nitrogen', 'Carbon dioxide'],
          correctAnswer: 1,
          explanation: 'Metals react with acids to produce hydrogen gas.',
          xpReward: 15
        }
      ]
    },
    {
      subject: 'Science',
      chapter: 'Electricity',
      difficulty: 'easy',
      questions: [
        {
          question: 'What is the SI unit of electric current?',
          options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
          correctAnswer: 1,
          explanation: 'Ampere (A) is the SI unit of electric current.',
          xpReward: 10
        },
        {
          question: 'According to Ohms Law, V = ?',
          options: ['I/R', 'I×R', 'R/I', 'I+R'],
          correctAnswer: 1,
          explanation: 'Ohms Law states V = I × R (Voltage = Current × Resistance).',
          xpReward: 10
        }
      ]
    }
  ];

  await Quiz.insertMany(quizData);

  console.log('✅ Database seeded successfully!');
  process.exit(0);
};

seedData().catch(err => {
  console.error('Error seeding database:', err);
  process.exit(1);
});
