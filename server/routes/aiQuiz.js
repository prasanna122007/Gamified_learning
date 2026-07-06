import express from 'express';
import Progress from '../models/Progress.js';
import Auth from '../models/Auth.js';

const router = express.Router();

// Generate quiz using Gemini AI
router.get('/generate', async (req, res) => {
  try {
    const { subject, chapter, grade } = req.query;
    
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    
    if (!GEMINI_API_KEY) {
      return res.status(400).json({ error: 'Gemini API key not configured' });
    }
    
    const prompt = `Create a 5-question quiz for Tamil Nadu State Board Grade ${grade} students.\n\nSubject: ${subject}\nChapter: ${chapter}\n\nFor each question provide:\n- Question text\n- 4 options (A, B, C, D)\n- Correct answer (0, 1, 2, or 3)\n- Brief explanation\n\nFormat each question as:\nQ1: [question]?\nA) [option]\nB) [option]\nC) [option]\nD) [option]\nCorrect: [0-3]\nExplanation: [why]`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Gemini API Error:', response.status, errorData);
      
      // Fallback to mock quiz
      return res.json({
        subject, chapter, grade,
        difficulty: 'mixed',
        questions: [
          {
            question: `What is the main concept of ${chapter}?`,
            options: ['Option A', 'Option B', 'Option C', 'Option D'],
            correctAnswer: 0,
            explanation: 'This is the fundamental concept.',
            xpReward: 10
          },
          {
            question: `Which principle applies to ${subject}?`,
            options: ['First principle', 'Second principle', 'Third principle', 'Fourth principle'],
            correctAnswer: 1,
            explanation: 'The second principle is most relevant.',
            xpReward: 10
          },
          {
            question: `How do you solve problems in ${chapter}?`,
            options: ['Method 1', 'Method 2', 'Method 3', 'Method 4'],
            correctAnswer: 2,
            explanation: 'Method 3 is the standard approach.',
            xpReward: 10
          },
          {
            question: `What is an example of ${subject} application?`,
            options: ['Example A', 'Example B', 'Example C', 'Example D'],
            correctAnswer: 1,
            explanation: 'Example B demonstrates the concept well.',
            xpReward: 10
          },
          {
            question: `Which formula is used in ${chapter}?`,
            options: ['Formula 1', 'Formula 2', 'Formula 3', 'Formula 4'],
            correctAnswer: 0,
            explanation: 'Formula 1 is the basic formula.',
            xpReward: 10
          }
        ]
      });
    }

    const data = await response.json();
    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    const questions = [];
    const qBlocks = aiText.split(/Q\d+:/).filter(b => b.trim());
    
    for (const block of qBlocks.slice(0, 5)) {
      const lines = block.split('\n').filter(l => l.trim());
      const question = lines[0]?.trim();
      const options = lines.filter(l => /^[A-D]\)/.test(l.trim())).map(l => l.replace(/^[A-D]\)\s*/, '').trim());
      const correctMatch = block.match(/Correct:\s*(\d)/);
      const correct = correctMatch ? parseInt(correctMatch[1]) : 0;
      const explanationMatch = block.match(/Explanation:\s*(.+)/);
      const explanation = explanationMatch ? explanationMatch[1].trim() : 'Check your answer.';
      
      if (question && options.length === 4) {
        questions.push({
          question,
          options,
          correctAnswer: correct,
          explanation,
          xpReward: 10
        });
      }
    }

    if (questions.length === 0) {
      throw new Error('Could not parse quiz questions');
    }

    res.json({
      subject, chapter, grade,
      difficulty: 'mixed',
      questions
    });
  } catch (error) {
    console.error('AI Quiz Error:', error.message);
    const { subject, chapter, grade } = req.query;
    res.json({
      subject, chapter, grade,
      difficulty: 'mixed',
      questions: [
        {
          question: `What is ${chapter} about?`,
          options: ['Concept A', 'Concept B', 'Concept C', 'Concept D'],
          correctAnswer: 0,
          explanation: 'This covers the main concept.',
          xpReward: 10
        },
        {
          question: `Which method is used in ${subject}?`,
          options: ['Method 1', 'Method 2', 'Method 3', 'Method 4'],
          correctAnswer: 1,
          explanation: 'Method 2 is commonly used.',
          xpReward: 10
        },
        {
          question: `How to apply ${chapter} principles?`,
          options: ['Way 1', 'Way 2', 'Way 3', 'Way 4'],
          correctAnswer: 2,
          explanation: 'Way 3 is the standard approach.',
          xpReward: 10
        },
        {
          question: `What is an important formula?`,
          options: ['Formula A', 'Formula B', 'Formula C', 'Formula D'],
          correctAnswer: 0,
          explanation: 'Formula A is fundamental.',
          xpReward: 10
        },
        {
          question: `Which example demonstrates ${subject}?`,
          options: ['Example 1', 'Example 2', 'Example 3', 'Example 4'],
          correctAnswer: 1,
          explanation: 'Example 2 shows it clearly.',
          xpReward: 10
        }
      ]
    });
  }
});

// Submit quiz results
router.post('/submit', async (req, res) => {
  try {
    const { userId, quizData, score, totalQuestions, xpEarned } = req.body;
    
    const progress = new Progress({ 
      userId, 
      quizId: null,
      score, 
      totalQuestions, 
      xpEarned 
    });
    await progress.save();
    
    const user = await Auth.findById(userId);
    if (user) {
      user.xp += xpEarned;
      user.level = Math.floor(user.xp / 100) + 1;
      user.gems += score === totalQuestions ? 5 : Math.floor(score / 2);
      await user.save();
    }
    
    res.json({ progress, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
