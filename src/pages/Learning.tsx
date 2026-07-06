import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, CheckCircle2, Lock, Play, Cpu, ArrowLeft } from 'lucide-react';
import LearningContent from '../components/LearningContent';

export default function Learning() {
    const [syllabus, setSyllabus] = useState<any[]>([]);
    const [activeSubject, setActiveSubject] = useState<any>(null);
    const [activeChapter, setActiveChapter] = useState<string | null>(null);
    const [selectedLesson, setSelectedLesson] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSyllabus();
    }, []);

    const loadSyllabus = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/syllabus');
            const data = await res.json();
            setSyllabus(data);
            if (data.length > 0) {
                setActiveSubject(data[0]);
                setActiveChapter(data[0].chapters[0]?.title);
            }
        } catch (err) {
            console.error('Failed to load syllabus');
        } finally {
            setLoading(false);
        }
    };

    if (selectedLesson) {
        return (
            <div className="animate-fadeIn">
                <button
                    onClick={() => setSelectedLesson(null)}
                    className="mb-4 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold transition transform hover:scale-105 flex items-center gap-2"
                >
                    <ArrowLeft size={20} />
                    Back to Lessons
                </button>
                <LearningContent
                    subject={activeSubject.subject}
                    chapter={selectedLesson.chapter}
                    topic={selectedLesson.topic}
                    grade={activeSubject.grade}
                    onComplete={() => setSelectedLesson(null)}
                />
            </div>
        );
    }

    if (loading) {
        return (
            <div className="text-center text-white py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
                <p className="text-xl font-bold">Loading syllabus...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-20">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-extrabold flex items-center gap-2 text-white">
                    📚 Learning Path
                </h2>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    <Cpu className="text-emerald-400" size={16} />
                    <span className="text-sm font-bold text-emerald-400">AI Powered</span>
                </div>
            </div>

            {/* Subject Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {syllabus.map((s, idx) => (
                    <button
                        key={idx}
                        onClick={() => {
                            setActiveSubject(s);
                            setActiveChapter(s.chapters[0]?.title);
                        }}
                        className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all ${
                            activeSubject?.subject === s.subject
                                ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg'
                                : 'bg-white/10 text-white/70 hover:bg-white/20 border border-white/20'
                        }`}
                    >
                        {s.subject} - Grade {s.grade}
                    </button>
                ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-6">
                {/* Chapters */}
                <div className="md:col-span-2 space-y-4">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSubject?.subject}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-3"
                        >
                            {activeSubject?.chapters.map((chapter: any, idx: number) => (
                                <div
                                    key={idx}
                                    className={`bg-white/10 backdrop-blur-sm border rounded-2xl overflow-hidden transition-all duration-300 ${
                                        activeChapter === chapter.title
                                            ? 'border-green-400/50 shadow-lg shadow-green-500/10'
                                            : 'border-white/20'
                                    }`}
                                >
                                    <button
                                        onClick={() =>
                                            setActiveChapter(activeChapter === chapter.title ? null : chapter.title)
                                        }
                                        className="w-full flex items-center justify-between p-5 text-left"
                                    >
                                        <div className="flex gap-4 items-center">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center font-bold text-white shrink-0">
                                                {idx + 1}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-lg text-white">{chapter.title}</h4>
                                                <p className="text-xs text-white/60 mt-1">
                                                    {chapter.topics.length} topics
                                                </p>
                                            </div>
                                        </div>
                                        <ChevronRight
                                            className={`transition-transform duration-300 ${
                                                activeChapter === chapter.title
                                                    ? 'rotate-90 text-green-400'
                                                    : 'text-white/50'
                                            }`}
                                        />
                                    </button>

                                    <AnimatePresence>
                                        {activeChapter === chapter.title && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden border-t border-white/10 bg-black/20"
                                            >
                                                <div className="p-2 space-y-1">
                                                    {chapter.topics.map((topic: string, tidx: number) => (
                                                        <button
                                                            key={tidx}
                                                            onClick={() =>
                                                                setSelectedLesson({
                                                                    chapter: chapter.title,
                                                                    topic: topic,
                                                                })
                                                            }
                                                            className="w-full flex items-center justify-between p-4 rounded-xl transition-all bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md hover:-translate-y-0.5 hover:shadow-lg"
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-white/20">
                                                                    <Play size={16} className="fill-white" />
                                                                </div>
                                                                <span className="font-bold text-sm text-left">{topic}</span>
                                                            </div>
                                                            <span className="text-xs font-bold opacity-70">Learn →</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Progress Panel */}
                <div className="hidden md:block">
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl sticky top-24 border border-white/20">
                        <h3 className="font-bold text-lg mb-4 text-white">🎯 Your Progress</h3>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">
                                0%
                            </div>
                            <div className="text-sm font-medium text-white/70 leading-tight">
                                Start Learning<br />Today!
                            </div>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-2 mb-6 shadow-inner">
                            <div className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full w-[0%]"></div>
                        </div>

                        <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-xl p-4 flex gap-3">
                            <div className="mt-0.5">
                                <CheckCircle2 className="text-emerald-400" size={18} />
                            </div>
                            <div>
                                <h4 className="font-bold text-emerald-400 text-sm">AI Ready!</h4>
                                <p className="text-xs text-white/70 mt-1">
                                    Click any topic to start learning with AI-generated content.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}