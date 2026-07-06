import { useState, useEffect } from 'react';
import { BookOpen, Lightbulb, CheckCircle, ArrowRight, Loader, Star, Zap, Brain, Languages } from 'lucide-react';

interface ContentProps {
  subject: string;
  chapter: string;
  topic: string;
  grade: string;
  onComplete: () => void;
}

export default function LearningContent({ subject, chapter, topic, grade, onComplete }: ContentProps) {
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isTamil, setIsTamil] = useState(false);
  const [translated, setTranslated] = useState<any>(null);
  const [translating, setTranslating] = useState(false);

  useEffect(() => { loadContent(); }, [subject, chapter, topic, grade]);

  const loadContent = async () => {
    setLoading(true);
    setError('');
    setIsTamil(false);
    setTranslated(null);
    try {
      const res = await fetch(`http://localhost:5000/api/ai-content/generate?subject=${encodeURIComponent(subject)}&chapter=${encodeURIComponent(chapter)}&topic=${encodeURIComponent(topic)}&grade=${grade}`);
      const data = await res.json();
      if (res.ok) setContent(data);
      else setError(data.error || 'Failed to load content');
    } catch (err) {
      setError('Failed to generate content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const translateToTamil = async () => {
    if (translated) { setIsTamil(!isTamil); return; }
    setTranslating(true);
    try {
      const c = content.content;
      const textToTranslate = [
        c.text,
        '---KEYPOINTS---',
        c.keyPoints.join('|||'),
        '---FORMULAS---',
        c.formulas.join('|||'),
        '---EXAMPLES---',
        c.examples.join('|||'),
      ].join('\n');

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${import.meta.env.VITE_GEMINI_KEY || 'AIzaSyAl6gpx0Oay3CabQUm9BCiDikVN_-aZXLM'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: `Translate the following educational content to Tamil language. Keep the same structure with ---KEYPOINTS---, ---FORMULAS---, ---EXAMPLES--- separators and ||| between items:\n\n${textToTranslate}` }] }] })
      });
      const data = await res.json();
      const result = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

      const parts = result.split('---KEYPOINTS---');
      const text = parts[0]?.trim();
      const rest1 = parts[1]?.split('---FORMULAS---');
      const keyPoints = rest1?.[0]?.trim().split('|||').map((s: string) => s.trim()).filter(Boolean) || [];
      const rest2 = rest1?.[1]?.split('---EXAMPLES---');
      const formulas = rest2?.[0]?.trim().split('|||').map((s: string) => s.trim()).filter(Boolean) || [];
      const examples = rest2?.[1]?.trim().split('|||').map((s: string) => s.trim()).filter(Boolean) || [];

      setTranslated({ text, keyPoints, formulas, examples });
      setIsTamil(true);
    } catch (err) {
      alert('Translation failed. Please try again.');
    } finally {
      setTranslating(false);
    }
  };

  const display = isTamil && translated ? translated : content?.content;

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl p-12 shadow-2xl max-w-4xl mx-auto text-center animate-fadeIn">
        <Loader className="animate-spin mx-auto mb-6 text-white" size={64} />
        <h3 className="text-2xl font-black text-white mb-2">Preparing Your Lesson...</h3>
        <p className="text-white/80">AI is creating personalized content 📚</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-3xl p-12 shadow-2xl max-w-4xl mx-auto text-center">
        <div className="text-6xl mb-4">😢</div>
        <p className="text-red-600 text-xl font-bold mb-6">{error}</p>
        <button onClick={loadContent} className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-black text-lg hover:shadow-xl transition transform hover:scale-105">
          Try Again
        </button>
      </div>
    );
  }

  if (!content) return null;

  return (
    <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-gray-100">
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
          <BookOpen size={32} className="text-white" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-black text-gray-800 mb-1">{content.topic}</h1>
          <p className="text-gray-600 font-semibold">{content.chapter} • {content.subject}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={translateToTamil}
            disabled={translating}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all transform hover:scale-105 ${
              isTamil
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
            } disabled:opacity-60`}
          >
            {translating ? <Loader size={16} className="animate-spin" /> : <Languages size={16} />}
            {translating ? 'Translating...' : isTamil ? 'English' : 'தமிழ்'}
          </button>
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 px-4 py-2 rounded-full">
            <span className="text-white font-black">Grade {content.grade}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="prose max-w-none mb-8">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 p-6 rounded-r-2xl mb-8">
          <div className="flex items-start gap-3 mb-3">
            <Brain className="text-blue-600 flex-shrink-0" size={24} />
            <h3 className="text-xl font-black text-blue-900">{isTamil ? 'நீங்கள் கற்றுக்கொள்வது' : "What You'll Learn"}</h3>
          </div>
          <p className="text-gray-800 text-lg leading-relaxed">{display?.text}</p>
        </div>

        {/* Key Points */}
        {display?.keyPoints && display.keyPoints.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-green-400 to-emerald-500 w-10 h-10 rounded-xl flex items-center justify-center">
                <CheckCircle className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-black text-gray-800">{isTamil ? 'முக்கிய புள்ளிகள்' : 'Key Points'}</h3>
            </div>
            <div className="space-y-3">
              {display.keyPoints.map((point: string, idx: number) => (
                <div key={idx} className="flex items-start gap-4 bg-gradient-to-r from-green-50 to-emerald-50 p-5 rounded-2xl border-2 border-green-200 hover:border-green-400 transition group">
                  <div className="bg-gradient-to-br from-green-400 to-emerald-500 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-black">
                    {idx + 1}
                  </div>
                  <span className="text-gray-800 font-semibold text-lg">{point}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Formulas */}
        {display?.formulas && display.formulas.length > 0 && display.formulas[0] && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-purple-400 to-pink-500 w-10 h-10 rounded-xl flex items-center justify-center">
                <Zap className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-black text-gray-800">{isTamil ? 'முக்கியமான சூத்திரங்கள்' : 'Important Formulas'}</h3>
            </div>
            <div className="space-y-3">
              {display.formulas.filter((f: string) => f).map((formula: string, idx: number) => (
                <div key={idx} className="bg-gradient-to-r from-purple-50 to-pink-50 p-5 rounded-2xl border-2 border-purple-300">
                  <code className="text-purple-900 font-mono text-lg font-bold">{formula}</code>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Examples */}
        {display?.examples && display.examples.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-10 h-10 rounded-xl flex items-center justify-center">
                <Lightbulb className="text-white" size={20} />
              </div>
              <h3 className="text-2xl font-black text-gray-800">{isTamil ? 'எடுத்துக்காட்டுகள்' : 'Examples'}</h3>
            </div>
            <div className="space-y-3">
              {display.examples.map((example: string, idx: number) => (
                <div key={idx} className="bg-gradient-to-r from-yellow-50 to-orange-50 p-5 rounded-2xl border-l-4 border-yellow-400">
                  <div className="flex items-start gap-3">
                    <Star className="text-yellow-600 flex-shrink-0" size={20} />
                    <p className="text-gray-800 font-semibold">{example}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Continue Button */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-2xl border-2 border-green-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-xl font-black text-gray-800 mb-1">Ready to Test Your Knowledge?</h4>
            <p className="text-gray-600">Take the quiz and earn XP! 🎯</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center">
            <Zap className="text-white" size={32} />
          </div>
        </div>
        
        <button
          onClick={onComplete}
          className="w-full py-5 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 text-white rounded-2xl font-black text-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
        >
          Continue to Quiz
          <ArrowRight size={28} />
        </button>
      </div>
    </div>
  );
}
