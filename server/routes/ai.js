import express from 'express';
import Chat from '../models/Chat.js';

const router = express.Router();

router.post('/message', async (req, res) => {
  try {
    const { userId, message } = req.body;
    
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    
    if (!GEMINI_API_KEY) {
      return res.status(400).json({ error: 'Gemini API key not configured' });
    }
    
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: `You are a helpful learning tutor. Answer this question clearly and concisely: ${message}` }]
        }]
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Gemini API Error:', response.status, errorData);
      
      // Fallback response
      const aiResponse = `I understand you're asking about "${message}". This is an interesting topic! Let me help you learn more about it. Could you be more specific about what aspect you'd like to understand better?`;
      const chat = new Chat({ userId, message, response: aiResponse });
      await chat.save();
      return res.json({ response: aiResponse, chat });
    }
    
    const data = await response.json();
    const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 'I am here to help you learn! Ask me anything about your subjects.';
    
    const chat = new Chat({ userId, message, response: aiResponse });
    await chat.save();
    
    res.json({ response: aiResponse, chat });
  } catch (error) {
    console.error('AI API Error:', error.message);
    const { userId, message } = req.body;
    const aiResponse = `I'm having trouble connecting right now, but I'm here to help! Your question about "${message}" is important. Please try again in a moment.`;
    try {
      const chat = new Chat({ userId, message, response: aiResponse });
      await chat.save();
      res.json({ response: aiResponse, chat });
    } catch (err) {
      res.status(500).json({ error: error.message });
    }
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

router.delete('/clear/:userId', async (req, res) => {
  try {
    await Chat.deleteMany({ userId: req.params.userId });
    res.json({ message: 'Chat history cleared' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
