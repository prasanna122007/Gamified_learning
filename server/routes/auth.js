import express from 'express';
import Auth from '../models/Auth.js';

const router = express.Router();

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await Auth.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already exists' });
    
    const user = new Auth({ name, email, password });
    await user.save();
    res.json({ user: { id: user._id, name: user.name, email: user.email, xp: user.xp, level: user.level } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Auth.findOne({ email, password });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    
    user.lastActive = Date.now();
    await user.save();
    res.json({ user: { id: user._id, name: user.name, email: user.email, xp: user.xp, level: user.level, streak: user.streak, gems: user.gems, hearts: user.hearts } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/profile/:id', async (req, res) => {
  try {
    const user = await Auth.findById(req.params.id);
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/update/:id', async (req, res) => {
  try {
    const user = await Auth.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
