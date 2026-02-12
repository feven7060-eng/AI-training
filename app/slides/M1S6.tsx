'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M1S6({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
                            Slide 6: Scenario B – Multilingual "Transcreation"
                        </h2>

                        <div className="bg-emerald-50 p-6 rounded-2xl border-l-8 border-emerald-600 mb-6">
                            <h3 className="text-xl font-bold text-emerald-800 mb-2">Objective</h3>
                            <p className="text-lg text-slate-700">
                                Adapt a statement for a specific cultural context (Japan) where direct translation would fail to convey the intended respect.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                                <h4 className="font-bold text-slate-900 mb-3 flex items-center">
                                    <div className="bg-slate-900 text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs">1</div>
                                    Prompt 1 (The Adaptation)
                                </h4>
                                <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-100">
                                    "Translate this official statement on renewable energy into Japanese. Instead of a direct translation, adapt the tone to be more 'Harmonious' (Wa), focusing on long-term sustainability. Use the formal 'Desu/Masu' style appropriate for a government-to-government communication."
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                                <h4 className="font-bold text-slate-900 mb-3 flex items-center">
                                    <div className="bg-slate-900 text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs">2</div>
                                    Prompt 2 (The Back-Translation)
                                </h4>
                                <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-100">
                                    "Now, provide a literal English back-translation of the Japanese text you just created. Explain why you chose specific honorifics and how they align with Japanese diplomatic protocol."
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
