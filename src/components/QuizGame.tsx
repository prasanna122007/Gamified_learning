import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Trophy, Zap } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  xpReward: number;
}

interface QuizProps {
  subject: string;
  chapter: string;
}

export default function QuizGame({ subject, chapter }: QuizProps) {
  const [quiz, setQuiz] = useState<any>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    loadQuiz();
  }, [subject, chapter]);

  const loadQuiz = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/quiz?subject=${subject}&chapter=${chapter}`);
      const data = await res.json();
      if (data.length > 0) setQuiz(data[0]);
    } catch (err) {
      console.error('Failed to load quiz');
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
      await fetch('http://localhost:5000/api/quiz/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          quizId: quiz._id,
          score,
          totalQuestions: quiz.questions.length,
          xpEarned: xp
        })
      });
      setShowResult(true);
    } catch (err) {
      console.error('Failed to submit quiz');
    }
  };

  if (!quiz) return <div className="text-center p-8">Loading quiz...</div>;

  if (showResult) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center shadow-xl">
        <Trophy size={80} className="mx-auto text-yellow-500 mb-4" />
        <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
        <div className="text-6xl font-bold text-green-500 mb-2">{score}/{quiz.questions.length}</div>
        <p className="text-gray-600 mb-6">You earned {xp} XP!</p>
        <button
          onClick={() => window.location.reload()}
          className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full font-bold hover:shadow-lg transition"
        >
          Try Another Quiz
        </button>
      </div>
    );
  }

  const question = quiz.questions[currentQ];

  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl">
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm font-bold text-gray-600">
          Question {currentQ + 1}/{quiz.questions.length}
        </div>
        <div className="flex items-center gap-2 text-green-600 font-bold">
          <Zap size={20} />
          {xp} XP
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
        <div
          className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all"
          style={{ width: `${((currentQ + 1) / quiz.questions.length) * 100}%` }}
        />
      </div>

      <h3 className="text-2xl font-bold mb-6 text-gray-800">{question.question}</h3>

      <div className="space-y-3 mb-6">
        {question.options.map((option: string, idx: number) => {
          const isCorrect = idx === question.correctAnswer;
          const isSelected = idx === selected;
          
          let bgColor = 'bg-gray-100 hover:bg-gray-200';
          if (answered) {
            if (isCorrect) bgColor = 'bg-green-100 border-2 border-green-500';
            else if (isSelected) bgColor = 'bg-red-100 border-2 border-red-500';
          }

          return (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={answered}
              className={`w-full p-4 rounded-xl text-left font-medium transition ${bgColor} flex items-center justify-between`}
            >
              <span>{option}</span>
              {answered && isCorrect && <CheckCircle className="text-green-600" />}
              {answered && isSelected && !isCorrect && <XCircle className="text-red-600" />}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="bg-blue-50 p-4 rounded-xl mb-4">
          <p className="text-sm text-gray-700">{question.explanation}</p>
        </div>
      )}

      {answered && (
        <button
          onClick={nextQuestion}
          className="w-full py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-bold hover:shadow-lg transition"
        >
          {currentQ < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
        </button>
      )}
    </div>
  );
}
