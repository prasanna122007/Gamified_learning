import React from 'react';
import { useStore } from '../store/useStore';
import { UserCircle, Fingerprint, Award, TrendingUp, Compass, Target } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Profile() {
    const { dnaProfile } = useStore();

    if (!dnaProfile) return null;

    return (
        <div className="space-y-8 pb-20">
            <div className="flex flex-col md:flex-row gap-8 items-start">

                {/* Profile Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel w-full md:w-1/3 p-6 rounded-3xl border border-slate-700/50 flex flex-col items-center text-center relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 to-transparent pointer-events-none"></div>

                    <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-700 flex items-center justify-center mb-4 relative z-10 shadow-xl shadow-black/50">
                        <UserCircle size={48} className="text-slate-400" />
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center font-bold text-xs border-2 border-slate-900 shadow-lg">
                            {dnaProfile.xpLevel}
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold mb-1 z-10">Alex Student</h2>
                    <p className="text-slate-400 text-sm mb-6 z-10 flex items-center gap-1 justify-center">
                        School: Local Village High
                    </p>

                    <div className="w-full grid grid-cols-2 gap-3 z-10">
                        <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/30">
                            <div className="text-xs text-slate-400 mb-1">Total XP</div>
                            <div className="text-xl font-bold text-primary-400">{dnaProfile.totalXP}</div>
                        </div>
                        <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/30">
                            <div className="text-xs text-slate-400 mb-1">Rank</div>
                            <div className="text-xl font-bold text-yellow-400">#4</div>
                        </div>
                    </div>
                </motion.div>

                {/* DNA Visualization */}
                <div className="w-full md:w-2/3 space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                            <Fingerprint size={24} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold">Your Learning DNA</h3>
                            <p className="text-slate-400 text-sm">How your brain works best.</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <DNATraitCard
                            icon={<Compass className="text-primary-400" />}
                            title="Learning Style"
                            value={dnaProfile.preferredLearningStyle}
                            color="primary"
                            desc="You learn best by doing and visual cues."
                        />
                        <DNATraitCard
                            icon={<ZapIcon className="text-yellow-400" />}
                            title="Learning Speed"
                            value="Fast"
                            color="yellow"
                            desc="You pick up new concepts quickly."
                        />
                        <DNATraitCard
                            icon={<Target className="text-emerald-400" />}
                            title="Accuracy Rate"
                            value={`${dnaProfile.accuracyRate}%`}
                            color="emerald"
                            desc="High precision in quizzes."
                        />
                        <DNATraitCard
                            icon={<TrendingUp className="text-orange-400" />}
                            title="Strongest Subject"
                            value={dnaProfile.strongestSubject}
                            color="orange"
                            desc="Keep it up!"
                        />
                    </div>

                    {/* Achievements */}
                    <h3 className="text-xl font-bold flex items-center gap-2 mt-8 mb-4">
                        <Award size={20} className="text-yellow-400" />
                        Recent Achievements
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <Badge title="First Blood" desc="Completed first lesson" icon="🎯" active={true} />
                        <Badge title="3 Day Streak" desc="Logged in 3 days" icon="🔥" active={true} />
                        <Badge title="Math Genius" desc="100% in Math Quiz" icon="🧠" active={false} />
                    </div>
                </div>
            </div>
        </div>
    );
}

function ZapIcon(props: any) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>;
}

function DNATraitCard({ icon, title, value, desc, color }: any) {
    const bgClasses: any = {
        primary: 'bg-primary-500/10 border-primary-500/20',
        yellow: 'bg-yellow-500/10 border-yellow-500/20',
        emerald: 'bg-emerald-500/10 border-emerald-500/20',
        orange: 'bg-orange-500/10 border-orange-500/20',
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`glass-panel p-5 rounded-2xl border ${bgClasses[color]}`}
        >
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-slate-800/50">
                    {icon}
                </div>
                <h4 className="font-bold text-slate-300">{title}</h4>
            </div>
            <div className="text-2xl font-extrabold text-white capitalize mb-1">{value}</div>
            <p className="text-xs text-slate-400">{desc}</p>
        </motion.div>
    );
}

function Badge({ title, desc, icon, active }: { title: string; desc: string; icon: string; active: boolean }) {
    return (
        <div className={`p-4 rounded-xl border flex flex-col items-center text-center transition-all ${active ? 'glass-panel border-yellow-500/30 bg-gradient-to-b from-yellow-500/10 to-transparent' : 'border-slate-800 bg-slate-800/20 opacity-50 grayscale'}`}>
            <div className="text-4xl mb-2 drop-shadow-md">{icon}</div>
            <h5 className="font-bold text-sm mb-1">{title}</h5>
            <p className="text-[10px] text-slate-400">{desc}</p>
        </div>
    );
}
