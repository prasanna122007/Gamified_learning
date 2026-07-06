import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Star, BookOpen, Clock, Activity, Zap } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const { dnaProfile } = useStore();

    if (!dnaProfile) return null;

    return (
        <div className="space-y-8 pb-10 relative">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-extrabold mb-1">Welcome Back!</h2>
                    <p className="text-slate-400">Ready to level up your knowledge today?</p>
                </div>
            </div>

            {/* Top Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard
                    icon={<Flame size={24} className="text-orange-500" />}
                    label="Day Streak"
                    value={dnaProfile.streakDays.toString()}
                    delay={0.1}
                    color="bg-orange-500/10 border-orange-500/20"
                />
                <StatCard
                    icon={<Star size={24} className="text-yellow-400" />}
                    label="XP Level"
                    value={dnaProfile.xpLevel.toString()}
                    delay={0.2}
                    color="bg-yellow-400/10 border-yellow-400/20"
                />
                <StatCard
                    icon={<Zap size={24} className="text-primary-400" />}
                    label="Total XP"
                    value={dnaProfile.totalXP.toString()}
                    delay={0.3}
                    color="bg-primary-500/10 border-primary-500/20"
                />
                <StatCard
                    icon={<Activity size={24} className="text-emerald-400" />}
                    label="Accuracy"
                    value={`${dnaProfile.accuracyRate}%`}
                    delay={0.4}
                    color="bg-emerald-500/10 border-emerald-500/20"
                />
            </div>

            <div className="grid md:grid-cols-3 gap-8">

                {/* Main Continue Learning Section */}
                <div className="md:col-span-2 space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <BookOpen size={20} className="text-accent-400" />
                        Continue Learning
                    </h3>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-panel p-6 rounded-2xl border border-slate-700/50 relative overflow-hidden group hover:border-accent-500/50 transition-colors"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-500/10 rounded-bl-full -z-10 group-hover:bg-accent-500/20 transition-colors"></div>

                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <span className="text-xs font-bold px-3 py-1 bg-accent-500/20 text-accent-400 rounded-full mb-3 inline-block">
                                    Mathematics
                                </span>
                                <h4 className="text-2xl font-bold mb-1">Linear Equations</h4>
                                <p className="text-slate-400 text-sm">Chapter 3 • 2 Lessons remaining</p>
                            </div>
                            <div className="w-16 h-16 rounded-full border-4 border-slate-800 flex items-center justify-center relative">
                                <svg className="absolute w-full h-full -rotate-90">
                                    <circle cx="28" cy="28" r="28" className="stroke-slate-700" strokeWidth="4" fill="none" />
                                    <circle cx="28" cy="28" r="28" className="stroke-accent-500" strokeWidth="4" fill="none" strokeDasharray="175" strokeDashoffset="87.5" />
                                </svg>
                                <span className="font-bold text-sm">50%</span>
                            </div>
                        </div>

                        <Link to="/learning" className="block w-full py-3 mt-6 bg-gradient-to-r from-accent-600 to-accent-500 rounded-xl font-bold text-center hover:shadow-lg hover:shadow-accent-500/25 transition-all text-white">
                            Resume Lesson
                        </Link>
                    </motion.div>

                    <h3 className="text-xl font-bold mt-8 mb-4">Recommended Quests</h3>
                    <div className="space-y-3">
                        <QuestItem title="Complete 2 Math Lessons" xp={50} progress={1} total={2} />
                        <QuestItem title="Score 100% in any Quiz" xp={100} progress={0} total={1} />
                        <QuestItem title="Learn for 30 minutes" xp={20} progress={12} total={30} />
                    </div>
                </div>

                {/* Sidebar Widgets */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-panel p-6 rounded-2xl"
                    >
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Clock size={18} className="text-primary-400" />
                            Focus Time
                        </h3>
                        <div className="flex items-end gap-2 mb-2">
                            <span className="text-4xl font-extrabold text-white">{dnaProfile.focusTime}</span>
                            <span className="text-slate-400 mb-1">mins</span>
                        </div>
                        <p className="text-sm text-slate-400">This week</p>
                    </motion.div>

                    {/* DNA Snippet */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-panel p-6 rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-900/80"
                    >
                        <h3 className="text-lg font-bold mb-4">Learning DNA</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Strongest</span>
                                <span className="font-bold text-emerald-400">{dnaProfile.strongestSubject}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">To Improve</span>
                                <span className="font-bold text-orange-400">{dnaProfile.weakestSubject}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-slate-400">Style</span>
                                <span className="font-bold text-primary-400 capitalize">{dnaProfile.preferredLearningStyle}</span>
                            </div>
                        </div>
                        <Link to="/profile" className="block w-full py-2 mt-4 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium text-center transition-colors">
                            View Full Profile
                        </Link>
                    </motion.div>
                </div>

            </div>
        </div>
    );
}

function StatCard({ icon, label, value, delay, color }: { icon: React.ReactNode; label: string; value: string; delay: number; color: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className={`glass-panel p-5 rounded-2xl border ${color} flex flex-col items-center justify-center text-center`}
        >
            <div className="mb-3">
                {icon}
            </div>
            <span className="text-2xl font-extrabold text-white mb-1">{value}</span>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</span>
        </motion.div>
    );
}

function QuestItem({ title, xp, progress, total }: { title: string; xp: number; progress: number; total: number }) {
    const percent = (progress / total) * 100;

    return (
        <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-slate-800 flex flex-col items-center justify-center shrink-0 border border-slate-700">
                <span className="text-xs font-bold text-accent-400">+{xp}</span>
                <span className="text-[10px] text-slate-500 font-medium">XP</span>
            </div>
            <div className="flex-1">
                <div className="flex justify-between mb-1 text-sm">
                    <span className="font-bold">{title}</span>
                    <span className="text-slate-400">{progress}/{total}</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-1.5">
                    <div
                        className="bg-accent-500 h-1.5 rounded-full"
                        style={{ width: `${percent}%` }}
                    ></div>
                </div>
            </div>
        </div>
    );
}
