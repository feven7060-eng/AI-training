'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide46C({ isActive }: { isActive: boolean }) {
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
                        <div className="flex items-center mb-8 justify-center">
                            <span className="bg-cyan-600 text-white px-4 py-1 rounded-full text-sm font-bold mr-4 uppercase">Advanced Method</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Glossary Locking</h2>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-xl border-b-8 border-cyan-600 mb-8">
                            <h3 className="text-2xl font-bold text-slate-800 mb-6 italic text-center">
                                "Ensuring legal precision (e.g., 'shall' vs. 'should')"
                            </h3>

                            <div className="flex items-start bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <div className="w-12 h-12 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                                    <i className="fas fa-lock text-xl"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-lg mb-2">The Process:</h4>
                                    <p className="text-slate-600 leading-relaxed italic">
                                        "Use DeepL Pro to upload a <strong>'Protected Terms'</strong> list. Ensure all disputed territory names and technical tariff codes are locked."
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
                            <p className="text-cyan-400 font-mono text-sm leading-relaxed">
                                &gt; Setting: Set formality to 'Formal' for all European target languages to maintain diplomatic decorum.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
