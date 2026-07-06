import mongoose from 'mongoose';

const syllabusSchema = new mongoose.Schema({
  board: { type: String, required: true },
  grade: { type: String, required: true },
  subject: { type: String, required: true },
  chapters: [{
    title: String,
    topics: [String],
    completed: { type: Boolean, default: false }
  }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Syllabus', syllabusSchema);
