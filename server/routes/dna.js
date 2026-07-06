import express from 'express';
import DNA from '../models/DNA.js';

const router = express.Router();

router.get('/:userId', async (req, res) => {
  try {
    let dna = await DNA.findOne({ userId: req.params.userId });
    if (!dna) {
      dna = new DNA({ userId: req.params.userId });
      await dna.save();
    }
    res.json(dna);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:userId', async (req, res) => {
  try {
    const dna = await DNA.findOneAndUpdate(
      { userId: req.params.userId },
      req.body,
      { new: true, upsert: true }
    );
    res.json(dna);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/:userId/achievement', async (req, res) => {
  try {
    const dna = await DNA.findOne({ userId: req.params.userId });
    dna.achievements.push(req.body);
    await dna.save();
    res.json(dna);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
