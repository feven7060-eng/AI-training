'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M2S3({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
                            Slide 3: Microsoft Translator – The Global Connector
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-indigo-600">
                                    <h3 className="text-xl font-bold text-indigo-700 mb-2">How it Works</h3>
                                    <p className="text-slate-700">
                                        Leveraging the Azure backbone, it's designed for scale. Integrates directly into the 2026 Teams "Interpreter Agent," using a "Speech-to-Speech" (S2S) pipeline to translate live audio almost instantly.
                                    </p>
                                </div>

                                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-200">
                                    <h3 className="text-xl font-bold text-indigo-800 mb-2">Best Strategic Use</h3>
                                    <p className="text-indigo-900 font-semibold text-lg">
                                        Real-time multilateral meetings, mission-wide chats, and field-level community engagement.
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
                                            <span className="text-slate-700"><strong>Unrivaled Reach:</strong> Supports 130+ languages, including many regional dialects.</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-emerald-600 mr-2 font-bold">•</span>
                                            <span className="text-slate-700"><strong>Voice Simulation:</strong> Can clone a diplomat's voice to deliver translation in their own "audio profile."</span>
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
                                            <span className="text-slate-700"><strong>Literalism:</strong> Can occasionally miss deep metaphors, resulting in "stiff" policy phrasing.</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-red-600 mr-2 font-bold">•</span>
                                            <span className="text-slate-700"><strong>Setup Complexity:</strong> Requires enterprise Azure configuration for full security.</span>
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
