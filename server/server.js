import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import syllabusRoutes from './routes/syllabus.js';
import aiRoutes from './routes/ai.js';
import dnaRoutes from './routes/dna.js';
import aiContentRoutes from './routes/aiContent.js';
import aiQuizRoutes from './routes/aiQuiz.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gamified')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/syllabus', syllabusRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/dna', dnaRoutes);
app.use('/api/ai-content', aiContentRoutes);
app.use('/api/ai-quiz', aiQuizRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
