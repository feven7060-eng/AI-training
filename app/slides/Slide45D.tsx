'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide45D({ isActive }: { isActive: boolean }) {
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
                            <span className="bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-bold mr-4">METHOD</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">"Transcreation"</h2>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-xl mb-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <i className="fas fa-language text-8xl"></i>
                            </div>

                            <h3 className="text-2xl font-bold text-emerald-700 mb-6">Localization vs. Translation</h3>
                            <p className="text-xl text-slate-700 leading-relaxed mb-6">
                                Moving beyond words to <strong>localized impact</strong>. It's not about what you say, but <strong>how it feels</strong> in the target culture.
                            </p>

                            <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl">
                                <h4 className="font-bold text-emerald-800 mb-3 flex items-center">
                                    <i className="fas fa-lightbulb mr-2"></i> Prompt Strategy (Japanese Example)
                                </h4>
                                <p className="text-slate-600 italic">
                                    "Instead of a direct translation, adapt the tone to be more <strong>'Harmonious' (Wa)</strong>. Use formal <strong>'Desu/Masu'</strong> style appropriate for G2G communication."
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
