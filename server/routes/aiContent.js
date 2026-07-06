import express from 'express';

const router = express.Router();

// Generate learning content using Gemini AI
router.get('/generate', async (req, res) => {
  try {
    const { subject, chapter, topic, grade } = req.query;
    
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    
    if (!GEMINI_API_KEY) {
      return res.status(400).json({ error: 'Gemini API key not configured' });
    }
    
    const prompt = `Create learning content for Tamil Nadu State Board Grade ${grade} students.\n\nSubject: ${subject}\nChapter: ${chapter}\nTopic: ${topic}\n\nProvide:\n1. A clear 200-word explanation\n2. 5 key points\n3. 3 formulas or important facts\n4. 3 examples\n\nFormat as:\nEXPLANATION:\n[text]\n\nKEY POINTS:\n- [point 1]\n- [point 2]\n- [point 3]\n- [point 4]\n- [point 5]\n\nFORMULAS:\n- [formula 1]\n- [formula 2]\n- [formula 3]\n\nEXAMPLES:\n- [example 1]\n- [example 2]\n- [example 3]`;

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
      
      // Fallback to mock content
      return res.json({
        subject, chapter, topic, grade,
        content: {
          text: `${topic} is an important concept in ${subject}. This topic covers fundamental principles that are essential for understanding ${chapter}. Students will learn key concepts, formulas, and practical applications through examples and exercises.`,
          keyPoints: [
            `Understanding the basics of ${topic}`,
            `Key principles and their applications`,
            `Problem-solving techniques`,
            `Real-world applications`,
            `Practice exercises and examples`
          ],
          formulas: [
            `Basic formula for ${topic}`,
            `Advanced calculation method`,
            `Practical application formula`
          ],
          examples: [
            `Example 1: Basic application of ${topic}`,
            `Example 2: Intermediate problem solving`,
            `Example 3: Advanced real-world scenario`
          ]
        },
        difficulty: 'medium'
      });
    }

    const data = await response.json();
    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    const explanation = aiText.match(/EXPLANATION:[\s\S]*?(?=KEY POINTS:|$)/)?.[0]?.replace('EXPLANATION:', '').trim() || aiText;
    const keyPoints = aiText.match(/KEY POINTS:[\s\S]*?(?=FORMULAS:|EXAMPLES:|$)/)?.[0]?.split('\n').filter(l => l.trim().startsWith('-')).map(l => l.replace('-', '').trim()) || [];
    const formulas = aiText.match(/FORMULAS:[\s\S]*?(?=EXAMPLES:|$)/)?.[0]?.split('\n').filter(l => l.trim().startsWith('-')).map(l => l.replace('-', '').trim()) || [];
    const examples = aiText.match(/EXAMPLES:[\s\S]*$/)?.[0]?.split('\n').filter(l => l.trim().startsWith('-')).map(l => l.replace('-', '').trim()) || [];

    res.json({
      subject, chapter, topic, grade,
      content: {
        text: explanation,
        keyPoints: keyPoints.slice(0, 5),
        formulas: formulas.slice(0, 3),
        examples: examples.slice(0, 3)
      },
      difficulty: 'medium'
    });
  } catch (error) {
    console.error('AI Content Error:', error.message);
    const { subject, chapter, topic, grade } = req.query;
    res.json({
      subject, chapter, topic, grade,
      content: {
        text: `${topic} is an important concept in ${subject}. This topic covers fundamental principles that are essential for understanding ${chapter}.`,
        keyPoints: [
          `Understanding the basics of ${topic}`,
          `Key principles and applications`,
          `Problem-solving techniques`,
          `Real-world applications`,
          `Practice and examples`
        ],
        formulas: [
          `Basic formula for ${topic}`,
          `Calculation method`,
          `Application formula`
        ],
        examples: [
          `Example 1: Basic application`,
          `Example 2: Problem solving`,
          `Example 3: Real-world scenario`
        ]
      },
      difficulty: 'medium'
    });
  }
});

export default router;
