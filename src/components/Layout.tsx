import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Home, BookOpen, UserCircle, Trophy, Wifi, WifiOff, MessageCircle, GraduationCap, Dna, LogOut } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Layout() {
    const { isOnline, dnaProfile } = useStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/auth';
    };

    return (
        <div className="flex h-screen bg-slate-900 text-slate-100 font-sans overflow-hidden selection:bg-primary-500 selection:text-white">
            {/* Sidebar Navigation */}
            <nav className="w-64 glass-panel border-r border-slate-700/50 flex flex-col justify-between hidden md:flex">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/30">
                            LQ
                        </div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-accent-400 tracking-tight">
                            LearnQuest
                        </h1>
                    </div>

                    <ul className="space-y-3">
                        <NavItem to="/" icon={<Home size={22} />} label="Dashboard" />
                        <NavItem to="/subjects" icon={<GraduationCap size={22} />} label="Subjects" />
                        <NavItem to="/chat" icon={<MessageCircle size={22} />} label="AI Chat" />
                        <NavItem to="/dna" icon={<Dna size={22} />} label="My DNA" />
                        <NavItem to="/leaderboard" icon={<Trophy size={22} />} label="Leaderboard" />
                    </ul>
                </div>

                <div className="p-6 border-t border-slate-700/30">
                    <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 mb-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-300">Level {dnaProfile?.xpLevel || 1}</span>
                            <span className="text-xs font-bold text-accent-400">{dnaProfile?.totalXP || 0} XP</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-primary-500 to-accent-500 h-2.5 rounded-full"
                                style={{ width: `${((dnaProfile?.totalXP || 0) % 500) / 5}%` }}
                            ></div>
                        </div>
                    </div>
                    <div className={`flex items-center gap-2 text-sm font-medium mb-3 ${isOnline ? 'text-secondary-500' : 'text-yellow-500'}`}>
                        {isOnline ? <Wifi size={18} /> : <WifiOff size={18} />}
                        {isOnline ? 'Online' : 'Working Offline'}
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition font-medium"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-slate-900 relative">
                {/* Mobile Header */}
                <div className="md:hidden flex items-center justify-between p-4 glass-panel sticky top-0 z-50">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                            LQ
                        </div>
                        <h1 className="text-lg font-bold text-white">LearnQuest</h1>
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${isOnline ? 'text-secondary-500' : 'text-yellow-500'}`}>
                        {isOnline ? <Wifi size={18} /> : <WifiOff size={18} />}
                    </div>
                </div>

                <div className="p-4 md:p-8 max-w-6xl mx-auto h-full pb-24 md:pb-8">
                    <Outlet />
                </div>

                {/* Mobile Bottom Navigation */}
                <nav className="md:hidden glass-panel border-t border-slate-700/50 fixed bottom-0 left-0 right-0 flex justify-around p-3 z-50">
                    <MobileNavItem to="/" icon={<Home size={24} />} />
                    <MobileNavItem to="/subjects" icon={<GraduationCap size={24} />} />
                    <MobileNavItem to="/chat" icon={<MessageCircle size={24} />} />
                    <MobileNavItem to="/dna" icon={<Dna size={24} />} />
                </nav>
            </main>
        </div>
    );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
    return (
        <li>
            <NavLink
                to={to}
                className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${isActive
                        ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/20 translate-x-1'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50 hover:translate-x-1'
                    }`
                }
            >
                {icon}
                {label}
            </NavLink>
        </li>
    );
}

function MobileNavItem({ to, icon }: { to: string; icon: React.ReactNode }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `p-3 rounded-xl transition-all duration-300 ${isActive
                    ? 'text-primary-400 bg-primary-500/20'
                    : 'text-slate-400 hover:text-white'
                }`
            }
        >
            {icon}
        </NavLink>
    );
}
