import express from 'express';
import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';
import Auth from '../models/Auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { subject, chapter, difficulty } = req.query;
    const query = {};
    if (subject) query.subject = subject;
    if (chapter) query.chapter = chapter;
    if (difficulty) query.difficulty = difficulty;
    
    const quizzes = await Quiz.find(query);
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const quiz = new Quiz(req.body);
    await quiz.save();
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/submit', async (req, res) => {
  try {
    const { userId, quizId, score, totalQuestions, xpEarned } = req.body;
    
    const progress = new Progress({ userId, quizId, score, totalQuestions, xpEarned });
    await progress.save();
    
    const user = await Auth.findById(userId);
    user.xp += xpEarned;
    user.level = Math.floor(user.xp / 100) + 1;
    user.gems += score === totalQuestions ? 5 : Math.floor(score / 2);
    await user.save();
    
    res.json({ progress, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/progress/:userId', async (req, res) => {
  try {
    const progress = await Progress.find({ userId: req.params.userId }).populate('quizId');
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
