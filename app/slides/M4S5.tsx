'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M4S5({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="bg-slate-900 text-white p-12 rounded-[3.5rem] shadow-2xl border-b-[15px] border-rose-600 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8">
                                <i className="fas fa-shield-virus text-6xl text-rose-600 opacity-50"></i>
                            </div>

                            <div className="relative z-10">
                                <h2 className="text-5xl md:text-7xl font-black mb-2">Blackbird.AI</h2>
                                <p className="text-rose-500 font-bold text-xl mb-12 uppercase tracking-widest">Narrative Attack Defense</p>

                                <div className="space-y-8">
                                    <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/20">
                                        <h3 className="text-2xl font-bold text-rose-400 mb-4 flex items-center">
                                            <i className="fas fa-exclamation-triangle mr-4"></i> Weaponized Narratives
                                        </h3>
                                        <p className="text-xl text-slate-200 leading-relaxed">
                                            Specifically designed to detect "Weaponized Narratives" and identifies the <strong>risk level</strong> of a trending story.
                                        </p>
                                    </div>

                                    <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
                                        <div className="bg-rose-600 px-8 py-4 rounded-2xl font-bold text-xl shadow-lg border-b-4 border-rose-800">
                                            Paid (Enterprise)
                                        </div>
                                        <p className="text-slate-400 text-lg italic">
                                            "Specialized risk-assessment for governments and large corporations."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
