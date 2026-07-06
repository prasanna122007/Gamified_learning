import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, Cpu, CheckCircle, XCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

interface QuizProps {
    question: string;
    context: string;
    options: string[];
    correctAnswer: number;
    onComplete: (score: boolean) => void;
}

export default function Quiz({ question, context, options, correctAnswer, onComplete }: QuizProps) {
    const [selected, setSelected] = useState<number | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // AI State
    const [hint, setHint] = useState<string | null>(null);
    const [aiStatus, setAiStatus] = useState<'idle' | 'loading' | 'progress' | 'generating' | 'complete' | 'error'>('idle');
    const [aiProgress, setAiProgress] = useState<any>(null);
    const workerRef = useRef<Worker | null>(null);

    useEffect(() => {
        // Initialize Web Worker
        workerRef.current = new Worker(new URL('../lib/ai.worker.ts', import.meta.url), {
            type: 'module'
        });

        workerRef.current.onmessage = (event) => {
            const { status, result, progress, error, message } = event.data;
            setAiStatus(status);

            if (status === 'progress') {
                setAiProgress(progress);
            } else if (status === 'complete') {
                setHint(result);
            } else if (status === 'error') {
                console.error('AI Error:', error);
            }
        };

        return () => {
            workerRef.current?.terminate();
        };
    }, []);

    const requestHint = () => {
        if (aiStatus !== 'idle') return;

        setAiStatus('loading');
        workerRef.current?.postMessage({
            action: 'generate_hint',
            text: question,
            context: context
        });
    };

    const handleSubmit = () => {
        if (selected === null) return;
        setIsSubmitted(true);

        // Slight delay before completing to show answer
        setTimeout(() => {
            onComplete(selected === correctAnswer);
        }, 2000);
    };

    return (
        <div className="glass-panel p-6 rounded-3xl border border-slate-700/50 max-w-2xl mx-auto mt-8">

            {/* Header and Question */}
            <div className="mb-8">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full inline-block">
                        Practice Quiz
                    </span>
                    <button
                        onClick={requestHint}
                        disabled={aiStatus !== 'idle' && aiStatus !== 'complete'}
                        className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-yellow-400 transition-colors disabled:opacity-50"
                    >
                        <Lightbulb size={16} className={aiStatus === 'complete' ? 'text-yellow-400' : ''} />
                        {aiStatus === 'idle' ? 'Get AI Hint' : aiStatus === 'complete' ? 'Hint Ready' : 'Processing...'}
                    </button>
                </div>
                <h3 className="text-2xl font-bold">{question}</h3>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-8">
                {options.map((opt, idx) => {
                    let styleClass = 'border-slate-700 hover:border-primary-500 hover:bg-slate-800/50';

                    if (selected === idx) {
                        styleClass = 'border-primary-500 bg-primary-500/20';
                    }

                    if (isSubmitted) {
                        if (idx === correctAnswer) {
                            styleClass = 'border-emerald-500 bg-emerald-500/20 text-emerald-400';
                        } else if (selected === idx) {
                            styleClass = 'border-red-500 bg-red-500/20 text-red-500';
                        } else {
                            styleClass = 'border-slate-800 opacity-50';
                        }
                    }

                    return (
                        <button
                            key={idx}
                            disabled={isSubmitted}
                            onClick={() => setSelected(idx)}
                            className={`w-full text-left p-4 rounded-xl border-2 transition-all font-medium flex justify-between items-center ${styleClass}`}
                        >
                            {opt}
                            {isSubmitted && idx === correctAnswer && <CheckCircle size={20} className="text-emerald-500" />}
                            {isSubmitted && selected === idx && idx !== correctAnswer && <XCircle size={20} className="text-red-500" />}
                        </button>
                    );
                })}
            </div>

            {/* Footer / Hint Area */}
            <div className="border-t border-slate-700/50 pt-6">
                <AnimatePresence>
                    {aiStatus !== 'idle' && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mb-6 bg-slate-800/50 rounded-xl p-4 border border-slate-700/50"
                        >
                            <div className="flex gap-3">
                                <div className="mt-1"><Cpu size={20} className="text-yellow-400" /></div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-bold text-yellow-400 mb-1">Local AI Assistant</h4>

                                    {aiStatus === 'loading' || aiStatus === 'progress' || aiStatus === 'generating' ? (
                                        <div className="space-y-2">
                                            <p className="text-xs text-slate-400 animate-pulse">
                                                {aiStatus === 'progress' && aiProgress ? `Downloading model: ${Math.round(aiProgress.progress || 0)}% (Only required once)` : 'Thinking...'}
                                            </p>
                                            <div className="w-full bg-slate-900 rounded-full h-1">
                                                <div className="bg-yellow-400 h-1 rounded-full animate-pulse" style={{ width: aiProgress ? `${aiProgress.progress}%` : '50%' }}></div>
                                            </div>
                                        </div>
                                    ) : aiStatus === 'error' ? (
                                        <p className="text-sm text-red-400">Sorry, could not generate a hint offline right now.</p>
                                    ) : (
                                        <p className="text-sm text-slate-300 italic">"{hint}"</p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    onClick={handleSubmit}
                    disabled={selected === null || isSubmitted}
                    className="w-full py-4 rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-primary-600 to-primary-500 hover:shadow-lg hover:shadow-primary-500/25 text-white"
                >
                    {isSubmitted ? 'Checking...' : 'Check Answer'}
                </button>
            </div>

        </div>
    );
}
