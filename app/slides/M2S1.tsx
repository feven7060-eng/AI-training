'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M2S1({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-8 text-center">
                            Slide 1: Module Objective
                        </h2>

                        <div className="bg-white p-8 rounded-3xl shadow-2xl border-t-8 border-cyan-600 mb-8 text-center md:text-left">
                            <h3 className="text-2xl font-bold text-cyan-800 mb-6 uppercase tracking-wide">
                                Module 2 – AI for Translation & Multilingual Engagement
                            </h3>

                            <div className="space-y-8">
                                <div>
                                    <h4 className="text-xl font-bold text-cyan-700 mb-3 flex items-center justify-center md:justify-start">
                                        <i className="fas fa-shield-alt mr-3"></i> Core Goal
                                    </h4>
                                    <p className="text-2xl text-slate-700 leading-snug">
                                        Master <strong>"Sovereign Translation"</strong>—the process of using AI to ensure that diplomatic messages remain unchanged in spirit, intent, and legal authority across all languages.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-xl font-bold text-cyan-700 mb-3 flex items-center justify-center md:justify-start">
                                        <i className="fas fa-globe-americas mr-3"></i> Key Outcome
                                    </h4>
                                    <p className="text-2xl text-slate-700 leading-snug">
                                        Move beyond basic "word-swapping" to high-stakes document preservation and real-time, voice-authentic multilingual collaboration.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-cyan-900 text-white p-6 rounded-2xl shadow-lg border-b-4 border-cyan-400">
                            <h4 className="text-lg font-bold mb-2 flex items-center">
                                <i className="fas fa-clock mr-2"></i> The 2026 Standard
                            </h4>
                            <p className="text-lg italic opacity-90">
                                Utilizing Glossary Locking and Voice Simulation to maintain a consistent national "voice" while eliminating the 2-second lag in international meetings.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
