import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Learning from './pages/Learning';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import Chat from './pages/Chat';
import Auth from './pages/Auth';
import Subjects from './pages/Subjects';
import DNAProfile from './pages/DNAProfile';
import { useStore } from './store/useStore';

function App() {
  const initApp = useStore(state => state.initApp);
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('user'));

  useEffect(() => {
    initApp();
    // Listen for storage changes
    const checkAuth = () => setIsAuth(!!localStorage.getItem('user'));
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, [initApp]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={!isAuth ? <Auth /> : <Navigate to="/" replace />} />
        <Route path="/" element={isAuth ? <Layout /> : <Navigate to="/auth" replace />}>
          <Route index element={<Dashboard />} />
          <Route path="learning/*" element={<Learning />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="chat" element={<Chat />} />
          <Route path="profile" element={<Profile />} />
          <Route path="dna" element={<DNAProfile />} />
          <Route path="leaderboard" element={<Leaderboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
