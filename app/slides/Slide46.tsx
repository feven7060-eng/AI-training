'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide46({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 text-center">
                            Module 2: AI for Translation & Multilingual Engagement
                        </h2>

                        <div className="bg-white p-6 rounded-2xl shadow-xl border-t-8 border-cyan-600 mb-6 text-center">
                            <h3 className="text-xl font-bold text-cyan-700 mb-4">Core Objective</h3>
                            <p className="text-xl text-slate-700">
                                Master <strong>"Sovereign Translation"</strong>—ensuring your message remains unchanged in spirit and legal weight across all languages.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-5 rounded-2xl shadow-md border-b-4 border-blue-500">
                                <h4 className="font-bold text-blue-700 mb-2">Accurate Diplomatic Translation</h4>
                                <p className="text-sm text-slate-600 mb-3"><strong>Method:</strong> Glossary Locking</p>
                                <p className="text-sm text-slate-700 italic">"Use DeepL Pro to upload 'Protected Terms' for legal precision."</p>
                            </div>

                            <div className="bg-white p-5 rounded-2xl shadow-md border-b-4 border-purple-500">
                                <h4 className="font-bold text-purple-700 mb-2">Multilingual Social Media</h4>
                                <p className="text-sm text-slate-600 mb-3"><strong>Method:</strong> Back-Translation Audit</p>
                                <p className="text-sm text-slate-700 italic">"Translate to Target, then back to English to check sentiment match."</p>
                            </div>

                            <div className="bg-white p-5 rounded-2xl shadow-md border-b-4 border-orange-500">
                                <h4 className="font-bold text-orange-700 mb-2">Real-Time Interpretation</h4>
                                <p className="text-sm text-slate-600 mb-3"><strong>Method:</strong> AI Voice Simulation</p>
                                <p className="text-sm text-slate-700 italic">"Use Teams Interpreter (2026) to simulate your own voice profile."</p>
                            </div>
                        </div>

                        <div className="mt-8 bg-amber-50 p-4 rounded-xl border-2 border-amber-200">
                            <h4 className="font-bold text-amber-800 mb-2 flex items-center">
                                <i className="fas fa-exclamation-triangle mr-2"></i> Implementation Tip for Staff
                            </h4>
                            <p className="text-slate-700 text-sm">
                                Check for <strong>"False Cognates"</strong> (e.g., 'actual' in Spanish vs English) and verify <strong>Data Residency</strong> to ensure sensitive texts aren't used for training public models.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
