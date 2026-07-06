import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Crown } from 'lucide-react';
import { useStore } from '../store/useStore';

const MOCK_LEADERBOARD = [
    { id: '1', name: 'Priya S.', xp: 2450, rank: 1, isCurrentUser: false },
    { id: '2', name: 'Rahul M.', xp: 2100, rank: 2, isCurrentUser: false },
    { id: '3', name: 'Anita K.', xp: 1950, rank: 3, isCurrentUser: false },
    { id: '4', name: 'You', xp: 1800, rank: 4, isCurrentUser: true },
    { id: '5', name: 'Vikram B.', xp: 1600, rank: 5, isCurrentUser: false },
    { id: '6', name: 'Sneha D.', xp: 1450, rank: 6, isCurrentUser: false },
    { id: '7', name: 'Arjun P.', xp: 1200, rank: 7, isCurrentUser: false },
];

export default function Leaderboard() {
    const { dnaProfile } = useStore();

    // Inject real XP for current user mock
    const leaderboardData = MOCK_LEADERBOARD.map(u =>
        u.isCurrentUser ? { ...u, xp: dnaProfile?.totalXP || 0 } : u
    ).sort((a, b) => b.xp - a.xp).map((u, i) => ({ ...u, rank: i + 1 }));

    return (
        <div className="max-w-3xl mx-auto space-y-8 pb-20">

            {/* Header */}
            <div className="text-center space-y-2 mb-10">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-yellow-500/20 border border-yellow-500/30 mb-2">
                    <Trophy size={40} className="text-yellow-400" />
                </div>
                <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">
                    Village Leaderboard
                </h2>
                <p className="text-slate-400 text-sm">Compete with your peers even while offline! Results sync when connected.</p>
            </div>

            {/* Podium (Top 3) */}
            <div className="flex justify-center items-end gap-2 md:gap-6 mb-12 h-48 px-4">

                <PodiumStep user={leaderboardData[1]} rank={2} height={120} color="from-slate-300 to-slate-400" />
                <PodiumStep user={leaderboardData[0]} rank={1} height={160} color="from-yellow-300 to-yellow-500" isWinner />
                <PodiumStep user={leaderboardData[2]} rank={3} height={100} color="from-amber-600 to-amber-700" />

            </div>

            {/* List */}
            <div className="space-y-3">
                {leaderboardData.slice(3).map((user, idx) => (
                    <motion.div
                        key={user.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`glass-panel p-4 rounded-2xl flex items-center gap-4 transition-all ${user.isCurrentUser ? 'border-primary-500 shadow-md shadow-primary-500/20 bg-primary-500/10' : 'border-slate-800 hover:border-slate-700'}`}
                    >
                        <div className="w-8 font-bold text-slate-500 text-center">#{user.rank}</div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${user.isCurrentUser ? 'bg-primary-500 text-white' : 'bg-slate-800 text-slate-300'}`}>
                            {user.name.charAt(0)}
                        </div>
                        <div className="flex-1 font-bold text-lg">{user.name}</div>
                        <div className="font-extrabold text-accent-400">{user.xp} <span className="text-xs font-medium text-slate-500">XP</span></div>
                    </motion.div>
                ))}
            </div>

        </div>
    );
}

function PodiumStep({ user, rank, height, color, isWinner }: any) {
    if (!user) return null;

    return (
        <div className="flex flex-col items-center relative w-24 md:w-32">
            {isWinner && <Crown size={32} className="text-yellow-400 absolute -top-10 drop-shadow-lg" />}

            <div className="mb-2 text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-800 border-2 border-slate-700 mx-auto flex items-center justify-center font-bold text-xl shadow-lg relative z-10">
                    {user.name.charAt(0)}
                </div>
                <div className="font-bold text-sm mt-1 truncate w-full px-1">{user.name}</div>
                <div className="text-xs text-accent-400 font-bold">{user.xp} XP</div>
            </div>

            <motion.div
                initial={{ height: 0 }}
                animate={{ height }}
                transition={{ duration: 0.5, delay: rank * 0.1 }}
                className={`w-full rounded-t-lg bg-gradient-to-b ${color} flex justify-center pt-2 shadow-inner`}
            >
                <span className="font-black text-black/50 text-2xl">{rank}</span>
            </motion.div>
        </div>
    );
}
