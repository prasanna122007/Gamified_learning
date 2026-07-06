import mongoose from 'mongoose';

const dnaSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Auth', required: true },
  learningStyle: { type: String, enum: ['visual', 'auditory', 'kinesthetic', 'reading'], default: 'visual' },
  strengths: [String],
  weaknesses: [String],
  preferredSubjects: [String],
  studyTime: { type: String, default: 'evening' },
  pace: { type: String, enum: ['slow', 'medium', 'fast'], default: 'medium' },
  goals: [String],
  achievements: [{
    title: String,
    date: Date,
    xp: Number
  }],
  analytics: {
    totalStudyTime: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
    strongTopics: [String],
    needsImprovement: [String]
  }
});

export default mongoose.model('DNA', dnaSchema);
