import { useState, useEffect } from 'react';
import { Brain, Target, TrendingUp, Award, Clock, Zap } from 'lucide-react';

export default function DNAProfile() {
  const [dna, setDna] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    loadDNA();
  }, []);

  const loadDNA = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/dna/${user.id}`);
      const data = await res.json();
      setDna(data);
    } catch (err) {
      console.error('Failed to load DNA');
    }
  };

  const updateDNA = async (updates: any) => {
    try {
      const res = await fetch(`http://localhost:5000/api/dna/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const data = await res.json();
      setDna(data);
      setEditing(false);
    } catch (err) {
      console.error('Failed to update DNA');
    }
  };

  if (!dna) return <div className="text-white text-center p-8">Loading your DNA profile...</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 mb-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <Brain size={48} />
          <div>
            <h1 className="text-3xl font-bold">Your Learning DNA</h1>
            <p className="opacity-90">Personalized insights about your learning journey</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <Target className="text-blue-500" size={32} />
            <h2 className="text-2xl font-bold text-gray-800">Learning Style</h2>
          </div>
          {editing ? (
            <select
              value={dna.learningStyle}
              onChange={(e) => setDna({ ...dna, learningStyle: e.target.value })}
              className="w-full p-3 border-2 border-black rounded-xl"
            >
              <option value="visual"  >Visual (Pictures, Diagrams)</option>
              <option value="auditory">Auditory (Listening, Discussion)</option>
              <option value="kinesthetic">Kinesthetic (Hands-on, Practice)</option>
              <option value="reading">Reading/Writing</option>
            </select>
          ) : (
            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-lg font-bold text-blue-800 capitalize">{dna.learningStyle}</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-yellow-500" size={32} />
            <h2 className="text-2xl font-bold text-gray-800">Learning Pace</h2>
          </div>
          {editing ? (
            <select
              value={dna.pace}
              onChange={(e) => setDna({ ...dna, pace: e.target.value })}
              className="w-full p-3 border-2 border-gray-200 rounded-xl"
            >
              <option value="slow">Slow & Steady</option>
              <option value="medium">Medium</option>
              <option value="fast">Fast Track</option>
            </select>
          ) : (
            <div className="bg-yellow-50 p-4 rounded-xl">
              <p className="text-lg font-bold text-yellow-800 capitalize">{dna.pace}</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="text-green-500" size={32} />
            <h2 className="text-2xl font-bold text-gray-800">Best Study Time</h2>
          </div>
          {editing ? (
            <select
              value={dna.studyTime}
              onChange={(e) => setDna({ ...dna, studyTime: e.target.value })}
              className="w-full p-3 border-2 border-gray-200 rounded-xl"
            >
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
              <option value="night">Night</option>
            </select>
          ) : (
            <div className="bg-green-50 p-4 rounded-xl">
              <p className="text-lg font-bold text-green-800 capitalize">{dna.studyTime}</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="text-purple-500" size={32} />
            <h2 className="text-2xl font-bold text-gray-800">Analytics</h2>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Study Time:</span>
              <span className="font-bold">{dna.analytics.totalStudyTime || 0} mins</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Score:</span>
              <span className="font-bold">{dna.analytics.averageScore || 0}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-xl mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Award className="text-orange-500" size={32} />
          <h2 className="text-2xl font-bold text-gray-800">Strengths & Goals</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold text-green-600 mb-2">💪 Strengths</h3>
            <div className="flex flex-wrap gap-2">
              {dna.strengths && dna.strengths.length > 0 ? (
                dna.strengths.map((s: string, i: number) => (
                  <span key={i} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                    {s}
                  </span>
                ))
              ) : (
                <p className="text-gray-400">Complete quizzes to discover your strengths</p>
              )}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-blue-600 mb-2">🎯 Goals</h3>
            <div className="flex flex-wrap gap-2">
              {dna.goals && dna.goals.length > 0 ? (
                dna.goals.map((g: string, i: number) => (
                  <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                    {g}
                  </span>
                ))
              ) : (
                <p className="text-gray-400">Set your learning goals</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">🏆 Recent Achievements</h2>
        {dna.achievements && dna.achievements.length > 0 ? (
          <div className="space-y-3">
            {dna.achievements.slice(-5).reverse().map((achievement: any, idx: number) => (
              <div key={idx} className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border-l-4 border-yellow-500">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-800">{achievement.title}</span>
                  <span className="text-yellow-600 font-bold">+{achievement.xp} XP</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">Complete quizzes to earn achievements!</p>
        )}
      </div>

      <button
        onClick={() => editing ? updateDNA(dna) : setEditing(true)}
        className="mt-6 w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold text-lg hover:shadow-lg transition"
      >
        {editing ? 'Save Changes' : 'Edit Profile'}
      </button>
    </div>
  );
}
