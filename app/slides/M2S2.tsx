'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M2S2({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isActive ? { opacity: 1, x: 0 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
                            Slide 2: DeepL – The Scholar of Precision
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-blue-600">
                                    <h3 className="text-xl font-bold text-blue-700 mb-2">How it Works</h3>
                                    <p className="text-slate-700">
                                        DeepL uses a specialized Neural Machine Translation (NMT) architecture that prioritizes "contextual blocks." Unlike other tools, it looks at surrounding sentences to decide if a word should be formal or informal.
                                    </p>
                                </div>

                                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200">
                                    <h3 className="text-xl font-bold text-blue-800 mb-2">Best Strategic Use</h3>
                                    <p className="text-blue-900 font-semibold text-lg">
                                        High-stakes documentation like treaties, official communiqués, and policy white papers.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-emerald-500">
                                    <h3 className="text-xl font-bold text-emerald-700 mb-4 flex items-center">
                                        <i className="fas fa-check-circle mr-2 text-emerald-500"></i> Pros
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <span className="text-emerald-600 mr-2 font-bold">•</span>
                                            <span className="text-slate-700"><strong>Nuance & Flow:</strong> Highest accuracy for European and major Asian idioms (e.g., German, Japanese).</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-emerald-600 mr-2 font-bold">•</span>
                                            <span className="text-slate-700"><strong>Glossary Locking:</strong> Manually forces specific legal terms (e.g., ensuring "Shall" never becomes "Should").</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-red-500">
                                    <h3 className="text-xl font-bold text-red-700 mb-4 flex items-center">
                                        <i className="fas fa-exclamation-triangle mr-2 text-red-500"></i> Cons
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <span className="text-red-600 mr-2 font-bold">•</span>
                                            <span className="text-slate-700"><strong>Limited Reach:</strong> Supports fewer languages (~30+) compared to Microsoft’s 130+.</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-red-600 mr-2 font-bold">•</span>
                                            <span className="text-slate-700"><strong>Strictly Text-Centric:</strong> Less integrated into live video/voice workflows.</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
