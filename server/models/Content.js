import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  chapter: { type: String, required: true },
  topic: { type: String, required: true },
  grade: { type: String, required: true },
  content: {
    text: String,
    examples: [String],
    keyPoints: [String],
    formulas: [String],
    diagrams: [String]
  },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' }
});

export default mongoose.model('Content', contentSchema);
