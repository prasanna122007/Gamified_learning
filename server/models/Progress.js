import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Auth', required: true },
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
  score: { type: Number, default: 0 },
  totalQuestions: { type: Number, default: 0 },
  xpEarned: { type: Number, default: 0 },
  completedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Progress', progressSchema);
