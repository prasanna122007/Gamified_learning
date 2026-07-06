import express from 'express';
import Chat from '../models/Chat.js';

const router = express.Router();

router.post('/save', async (req, res) => {
  try {
    const { userId, message, response } = req.body;
    const chat = new Chat({ userId, message, response });
    await chat.save();
    res.json(chat);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/history/:userId', async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.params.userId }).sort({ timestamp: -1 }).limit(50);
    res.json(chats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
