import express from 'express';
import Syllabus from '../models/Syllabus.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { board, grade, subject } = req.query;
    const query = {};
    if (board) query.board = board;
    if (grade) query.grade = grade;
    if (subject) query.subject = subject;
    
    const syllabus = await Syllabus.find(query);
    res.json(syllabus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const syllabus = new Syllabus(req.body);
    await syllabus.save();
    res.json(syllabus);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/boards', async (req, res) => {
  try {
    const boards = await Syllabus.distinct('board');
    res.json(boards);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
