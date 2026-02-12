'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M2S5({ isActive }: { isActive: boolean }) {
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
                            Slide 5: Scenario B – The "Back-Translation" Audit
                        </h2>

                        <div className="bg-emerald-50 p-6 rounded-2xl border-l-8 border-emerald-600 mb-8">
                            <h3 className="text-xl font-bold text-emerald-800 mb-2">Objective</h3>
                            <p className="text-lg text-slate-700">
                                A safety-first workflow for social media to ensure a message intended for a global audience doesn't contain hidden regional insults.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                                <h4 className="font-bold text-slate-900 mb-4 flex items-center">
                                    <div className="bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 font-bold">1</div>
                                    The Translation
                                </h4>
                                <p className="text-slate-600 mb-4 italic">Use Microsoft Translator to move:</p>
                                <div className="text-center font-bold text-2xl text-emerald-700">
                                    English <i className="fas fa-arrow-right mx-4 px-2"></i> Arabic
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                                <h4 className="font-bold text-slate-900 mb-4 flex items-center">
                                    <div className="bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 font-bold">2</div>
                                    The Audit
                                </h4>
                                <p className="text-slate-600 mb-4 italic">Paste Arabic result into Gemini/Claude:</p>
                                <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-200">
                                    "Translate this Arabic text back to English. Does the tone remain 'Collaborative'? Identify any words that might be interpreted as aggressive..."
                                </div>
                            </div>
                        </div>

                        <div className="bg-emerald-900 text-white p-6 rounded-3xl shadow-xl">
                            <h4 className="font-bold mb-2 flex items-center text-xl">
                                <i className="fas fa-microscope mr-3"></i> Why this works
                            </h4>
                            <p className="text-lg leading-relaxed opacity-90">
                                Different AI architectures "hallucinate" differently. If multiple independent models agree on the meaning, the translation is verified as safe for public release.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
