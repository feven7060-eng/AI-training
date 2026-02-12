'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M1S3({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
                            Slide 3: Claude (Opus 4.6) – The Architect of Nuance
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-indigo-500">
                                    <h3 className="text-xl font-bold text-indigo-700 mb-2">How it Works</h3>
                                    <p className="text-slate-700">
                                        Built on "Constitutional AI" principles, Opus 4.6 focuses on long-context windows and "Reasoning Chains." It processes text by looking for logical consistency and emotional subtext.
                                    </p>
                                </div>

                                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-200">
                                    <h3 className="text-xl font-bold text-indigo-800 mb-2">Best Strategic Use</h3>
                                    <p className="text-indigo-900 font-semibold">
                                        Long-form policy reports, complex speeches, and subtle diplomatic cables.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-blue-500">
                                    <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center">
                                        <i className="fas fa-plus-circle mr-2 text-blue-500"></i> Pros
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <span className="text-blue-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>High EQ:</strong> Superior at detecting sarcasm, irony, and cultural subtext.</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-blue-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Context Capacity:</strong> Can "read" hundreds of pages of past cables to mirror unit voice.</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-red-500">
                                    <h3 className="text-xl font-bold text-red-700 mb-4 flex items-center">
                                        <i className="fas fa-minus-circle mr-2 text-red-500"></i> Cons
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <span className="text-red-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Computational Weight:</strong> Slower generation speeds compared to GPT models.</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-red-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Conservative Output:</strong> Sometimes refuses creative prompts if it detects risk.</span>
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
