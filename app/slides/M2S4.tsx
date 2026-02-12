'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M2S4({ isActive }: { isActive: boolean }) {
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
                            Slide 4: Scenario A – Protecting Legal Integrity
                        </h2>

                        <div className="bg-blue-50 p-6 rounded-2xl border-l-8 border-blue-600 mb-8">
                            <h3 className="text-xl font-bold text-blue-800 mb-2">Objective</h3>
                            <p className="text-lg text-slate-700">
                                Use <strong>"Glossary Locking"</strong> to ensure technical tariff codes or disputed territory names are never "hallucinated" or changed by the AI.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 flex flex-col justify-between">
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-4 flex items-center text-xl">
                                        <span className="bg-blue-600 text-white rounded-lg px-3 py-1 mr-3 text-sm">Prompt</span>
                                        Instruction
                                    </h4>
                                    <div className="bg-slate-900 p-6 rounded-2xl text-emerald-400 font-mono text-sm leading-relaxed mb-6 italic">
                                        "Upload [Treaty_Draft.docx] to DeepL. Apply the 'Bilateral Trade Glossary' to ensure all disputed territory names and technical tariff codes are locked. Set formality to 'Formal' for all European target languages."
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-center">
                                <h4 className="font-bold mb-4 flex items-center text-xl">
                                    <i className="fas fa-lightbulb mr-3"></i> Why this works
                                </h4>
                                <p className="text-lg leading-relaxed opacity-90">
                                    DeepL Pro’s <strong>"Locked Terms"</strong> feature prevents the AI’s creativity from interfering with legal definitions. It treats your glossary as a <strong>"Non-Negotiable Truth."</strong>
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
