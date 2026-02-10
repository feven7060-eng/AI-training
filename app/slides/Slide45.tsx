'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide45({ isActive }: { isActive: boolean }) {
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
                            Module 1: AI for Strategic Communication & Content Creation
                        </h2>

                        <div className="bg-white p-6 rounded-2xl shadow-xl border-t-8 border-blue-600 mb-6">
                            <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center">
                                <i className="fas fa-bullseye mr-2"></i> Core Objective
                            </h3>
                            <p className="text-lg text-slate-700 mb-4">
                                Master the art of <strong>"Persona-Based"</strong> drafting to produce high-stakes diplomatic content that is culturally resonant and logically sound.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-indigo-500">
                                <h4 className="font-bold text-indigo-700 mb-3 text-lg">Tool Selection</h4>
                                <ul className="space-y-3">
                                    <li className="flex items-start">
                                        <span className="text-indigo-600 mr-2 font-bold">•</span>
                                        <span className="text-slate-700"><strong>ChatGPT (GPT-5):</strong> Rapid brainstorming & social media.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-indigo-600 mr-2 font-bold">•</span>
                                        <span className="text-slate-700"><strong>Claude (Opus 4.6):</strong> Long-form reports & nuanced speeches.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-indigo-600 mr-2 font-bold">•</span>
                                        <span className="text-slate-700"><strong>Azure OpenAI:</strong> Secure, internal strategy memos.</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-emerald-500">
                                <h4 className="font-bold text-emerald-700 mb-3 text-lg">High-Impact Methods</h4>
                                <ul className="space-y-3 text-slate-700">
                                    <li className="flex items-start">
                                        <span className="text-emerald-600 mr-2 font-bold">•</span>
                                        <span><strong>"Double-Grounding":</strong> Use policy papers + audience data.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-emerald-600 mr-2 font-bold">•</span>
                                        <span><strong>"Transcreation":</strong> Localized impact over literal translation.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-emerald-600 mr-2 font-bold">•</span>
                                        <span><strong>"Reaction Simulation":</strong> Predict group interpretations.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
