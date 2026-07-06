import express from 'express';
import Content from '../models/Content.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { subject, chapter, topic, grade } = req.query;
    const query = {};
    if (subject) query.subject = subject;
    if (chapter) query.chapter = chapter;
    if (topic) query.topic = topic;
    if (grade) query.grade = grade;
    
    const content = await Content.find(query);
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const content = new Content(req.body);
    await content.save();
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
