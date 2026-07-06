import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Mail, Lock, User, Star, Rocket, Trophy, Zap } from 'lucide-react';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = '/';
      } else {
        setError(data.error || 'Something went wrong');
      }
    } catch (err) {
      setError('Connection error. Make sure backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-green-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating icons */}
      <div className="absolute top-10 left-10 animate-bounce">
        <Star className="text-yellow-400 fill-yellow-400" size={40} />
      </div>
      <div className="absolute top-20 right-20 animate-pulse">
        <Sparkles className="text-pink-400" size={50} />
      </div>
      <div className="absolute bottom-20 left-20 animate-bounce" style={{ animationDelay: '0.5s' }}>
        <Trophy className="text-orange-400 fill-orange-400" size={45} />
      </div>
      <div className="absolute bottom-10 right-10 animate-pulse" style={{ animationDelay: '0.3s' }}>
        <Rocket className="text-blue-400" size={50} />
      </div>

      <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl shadow-2xl w-full max-w-md p-8 relative z-10 border border-slate-700/50">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 via-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg animate-pulse">
            <span className="text-4xl">🎓</span>
          </div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 mb-2">
            LearnQuest
          </h1>
          <p className="text-lg font-bold text-slate-300">🚀 Learn • Play • Win! 🏆</p>
        </div>

        {/* Toggle buttons */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 rounded-2xl font-black text-lg transition-all transform ${
              isLogin 
                ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg scale-105' 
                : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700'
            }`}
          >
            🔑 Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 rounded-2xl font-black text-lg transition-all transform ${
              !isLogin 
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg scale-105' 
                : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700'
            }`}
          >
            ✨ Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 bg-gradient-to-br from-purple-500 to-pink-500 w-10 h-10 rounded-full flex items-center justify-center">
                <User className="text-white" size={20} />
              </div>
              <input
                type="text"
                placeholder="Your Cool Name 😎"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-16 pr-4 py-4 bg-slate-700/50 border-2 border-slate-600 rounded-2xl focus:border-purple-500 focus:outline-none text-lg font-semibold text-white placeholder:text-slate-400"
                required={!isLogin}
              />
            </div>
          )}

          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 bg-gradient-to-br from-blue-500 to-cyan-500 w-10 h-10 rounded-full flex items-center justify-center">
              <Mail className="text-white" size={20} />
            </div>
            <input
              type="email"
              placeholder="Your Email 📧"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full pl-16 pr-4 py-4 bg-slate-700/50 border-2 border-slate-600 rounded-2xl focus:border-blue-500 focus:outline-none text-lg font-semibold text-white placeholder:text-slate-400"
              required
            />
          </div>

          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 bg-gradient-to-br from-green-500 to-emerald-500 w-10 h-10 rounded-full flex items-center justify-center">
              <Lock className="text-white" size={20} />
            </div>
            <input
              type="password"
              placeholder="Secret Password 🔒"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full pl-16 pr-4 py-4 bg-slate-700/50 border-2 border-slate-600 rounded-2xl focus:border-green-500 focus:outline-none text-lg font-semibold text-white placeholder:text-slate-400"
              required
            />
          </div>

          {error && (
            <div className="bg-red-500/20 border-2 border-red-500/50 text-red-300 px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-2">
              <span>⚠️</span>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-white py-5 rounded-2xl font-black text-xl hover:shadow-2xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-6 w-6 border-4 border-white border-t-transparent"></div>
                Loading...
              </>
            ) : (
              <>
                {isLogin ? '🚀 Let\'s Go!' : '🎉 Join the Fun!'}
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <div className="bg-slate-700/50 rounded-2xl p-4 border border-slate-600">
            <p className="text-sm font-bold text-slate-300">
              {isLogin ? "🆕 New here? " : "👋 Already a member? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-400 hover:text-pink-400 underline font-black"
              >
                {isLogin ? 'Create Account!' : 'Login Now!'}
              </button>
            </p>
          </div>
        </div>

        {/* Fun facts */}
        <div className="mt-6 grid grid-cols-3 gap-2">
          <div className="bg-yellow-500/20 rounded-xl p-3 text-center border border-yellow-500/30">
            <div className="text-2xl mb-1">🎮</div>
            <p className="text-xs font-bold text-yellow-300">Fun Games</p>
          </div>
          <div className="bg-green-500/20 rounded-xl p-3 text-center border border-green-500/30">
            <div className="text-2xl mb-1">🏆</div>
            <p className="text-xs font-bold text-green-300">Win Prizes</p>
          </div>
          <div className="bg-blue-500/20 rounded-xl p-3 text-center border border-blue-500/30">
            <div className="text-2xl mb-1">🌟</div>
            <p className="text-xs font-bold text-blue-300">Level Up</p>
          </div>
        </div>
      </div>
    </div>
  );
}
