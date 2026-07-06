import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Trophy, Zap, Loader, Star, Flame, Heart, Languages } from 'lucide-react';

interface QuizProps {
  subject: string;
  chapter: string;
  grade: string;
}

export default function QuizGameAI({ subject, chapter, grade }: QuizProps) {
  const [quiz, setQuiz] = useState<any>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [streak, setStreak] = useState(0);
  const [isTamil, setIsTamil] = useState(false);
  const [translatedQuiz, setTranslatedQuiz] = useState<any>(null);
  const [translating, setTranslating] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => { loadQuiz(); }, [subject, chapter, grade]);

  const translateQuiz = async (quizData: any) => {
    setTranslating(true);
    try {
      const prompt = `Translate the following quiz questions to Tamil language. Return ONLY a valid JSON array with the same structure. Translate: question, options array, and explanation fields to Tamil. Keep correctAnswer number unchanged.

Input JSON:
${JSON.stringify(quizData.questions)}

Return only the JSON array, no extra text.`;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=AIzaSyAl6gpx0Oay3CabQUm9BCiDikVN_-aZXLM`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await res.json();
      const result = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const jsonMatch = result.match(/\[\s*\{[\s\S]*\}\s*\]/);
      if (!jsonMatch) throw new Error('Invalid response');
      const translatedQuestions = JSON.parse(jsonMatch[0]);
      setTranslatedQuiz({ ...quizData, questions: translatedQuestions });
      setIsTamil(true);
    } catch (err) {
      alert('Translation failed. Please try again.');
    } finally {
      setTranslating(false);
    }
  };

  const toggleTamil = () => {
    if (translatedQuiz) { setIsTamil(!isTamil); return; }
    translateQuiz(quiz);
  };

  const activeQuiz = isTamil && translatedQuiz ? translatedQuiz : quiz;

  useEffect(() => {
    loadQuiz();
  }, [subject, chapter, grade]);

  const loadQuiz = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`http://localhost:5000/api/ai-quiz/generate?subject=${encodeURIComponent(subject)}&chapter=${encodeURIComponent(chapter)}&grade=${grade}`);
      const data = await res.json();
      if (res.ok) setQuiz(data);
      else setError(data.error || 'Failed to generate quiz');
    } catch (err) {
      setError('Failed to generate quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);

    const question = quiz.questions[currentQ];
    if (idx === question.correctAnswer) {
      setScore(score + 1);
      setXp(xp + question.xpReward);
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    if (currentQ < quiz.questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      submitQuiz();
    }
  };

  const submitQuiz = async () => {
    try {
      await fetch('http://localhost:5000/api/ai-quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          quizData: quiz,
          score,
          totalQuestions: quiz.questions.length,
          xpEarned: xp
        })
      });
      setShowResult(true);
    } catch (err) {
      console.error('Failed to submit quiz');
      setShowResult(true);
    }
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-12 text-center shadow-2xl animate-fadeIn">
        <Loader className="animate-spin mx-auto mb-6 text-white" size={64} />
        <h3 className="text-2xl font-black text-white mb-2">Creating Your Quiz...</h3>
        <p className="text-white/80">AI is preparing personalized questions 🎯</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center shadow-2xl">
        <div className="text-6xl mb-4">😢</div>
        <p className="text-red-600 text-xl font-bold mb-6">{error}</p>
        <button onClick={loadQuiz} className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full font-black text-lg hover:shadow-xl transition transform hover:scale-105">
          Try Again
        </button>
      </div>
    );
  }

  if (!quiz) return null;

  if (showResult) {
    const percentage = (score / quiz.questions.length) * 100;
    const isPerfect = score === quiz.questions.length;
    
    return (
      <div className="bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 rounded-3xl p-12 text-center shadow-2xl animate-fadeIn">
        <div className="animate-bounce-slow mb-6">
          {isPerfect ? (
            <div className="text-8xl">🏆</div>
          ) : percentage >= 70 ? (
            <div className="text-8xl">🎉</div>
          ) : (
            <div className="text-8xl">💪</div>
          )}
        </div>
        
        <h2 className="text-5xl font-black text-white mb-4 drop-shadow-lg">
          {isPerfect ? 'PERFECT!' : percentage >= 70 ? 'Great Job!' : 'Keep Going!'}
        </h2>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 mb-6">
          <div className="text-7xl font-black text-white mb-2">{score}/{quiz.questions.length}</div>
          <p className="text-white/90 text-xl">Questions Correct</p>
        </div>
        
        <div className="flex justify-center gap-4 mb-8">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-2">
            <Zap className="text-yellow-300" size={32} />
            <div>
              <div className="text-3xl font-black text-white">+{xp}</div>
              <div className="text-white/80 text-sm">XP Earned</div>
            </div>
          </div>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-2">
            <Star className="text-yellow-300 fill-yellow-300" size={32} />
            <div>
              <div className="text-3xl font-black text-white">{percentage.toFixed(0)}%</div>
              <div className="text-white/80 text-sm">Score</div>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => window.location.reload()}
          className="px-10 py-5 bg-white text-orange-600 rounded-full font-black text-xl hover:shadow-2xl transition transform hover:scale-110"
        >
          Try Another Quiz 🚀
        </button>
      </div>
    );
  }

  const question = activeQuiz.questions[currentQ];
  const progress = ((currentQ + 1) / activeQuiz.questions.length) * 100;

  return (
    <div className="bg-white rounded-3xl p-8 shadow-2xl animate-fadeIn">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-lg">
            {currentQ + 1}
          </div>
          <span className="text-gray-600 font-bold">of {activeQuiz.questions.length}</span>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTamil}
            disabled={translating}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105 ${
              isTamil
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
            } disabled:opacity-60`}
          >
            {translating ? <Loader size={14} className="animate-spin" /> : <Languages size={14} />}
            {translating ? '...' : isTamil ? 'English' : 'தமிழ்'}
          </button>

          {streak > 0 && (
            <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full">
              <Flame className="text-orange-500" size={20} />
              <span className="font-black text-orange-600">{streak} 🔥</span>
            </div>
          )}
          <div className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full">
            <Zap className="text-green-600" size={20} />
            <span className="font-black text-green-600">{xp} XP</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-4 mb-8 overflow-hidden">
        <div
          className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 h-4 rounded-full transition-all duration-500 relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
        </div>
      </div>

      {/* Question */}
      <div className="mb-8">
        <h3 className="text-3xl font-black text-gray-800 mb-2">{question.question}</h3>
        <p className="text-gray-500">{isTamil ? 'சரியான விடையை தேர்ந்தெடுக்கவும்' : 'Choose the correct answer'}</p>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option: string, idx: number) => {
          const isCorrect = idx === question.correctAnswer;
          const isSelected = idx === selected;
          
          let bgColor = 'bg-gray-50 hover:bg-gray-100 border-2 border-gray-200';
          let textColor = 'text-gray-800';
          
          if (answered) {
            if (isCorrect) {
              bgColor = 'bg-gradient-to-r from-green-400 to-emerald-500 border-2 border-green-600';
              textColor = 'text-white';
            } else if (isSelected) {
              bgColor = 'bg-gradient-to-r from-red-400 to-pink-500 border-2 border-red-600';
              textColor = 'text-white';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={answered}
              className={`w-full p-5 rounded-2xl text-left font-bold transition-all duration-300 transform hover:scale-102 ${bgColor} ${textColor} flex items-center justify-between group`}
            >
              <span className="text-lg">{option}</span>
              {answered && isCorrect && (
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <CheckCircle className="text-white" size={24} />
                </div>
              )}
              {answered && isSelected && !isCorrect && (
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <XCircle className="text-white" size={24} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {answered && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl mb-6 border-2 border-blue-200 animate-fadeIn">
          <div className="flex items-start gap-3">
            <div className="bg-blue-500 rounded-full p-2 flex-shrink-0">
              <Star className="text-white" size={20} />
            </div>
            <div>
              <h4 className="font-black text-blue-900 mb-2">{isTamil ? 'விளக்கம்' : 'Explanation'}</h4>
              <p className="text-blue-800">{question.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Next Button */}
      {answered && (
        <button
          onClick={nextQuestion}
          className="w-full py-5 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 text-white rounded-2xl font-black text-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
        >
          {currentQ < quiz.questions.length - 1 ? 'Next Question →' : 'Finish Quiz 🎉'}
        </button>
      )}
    </div>
  );
}
