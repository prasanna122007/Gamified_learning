import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  chapter: { type: String, required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
  questions: [{
    question: String,
    options: [String],
    correctAnswer: Number,
    explanation: String,
    xpReward: { type: Number, default: 10 }
  }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Quiz', quizSchema);
