'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M5S5({ isActive }: { isActive: boolean }) {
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
                        <div className="bg-indigo-950 text-white p-12 rounded-[3.5rem] shadow-2xl border-b-[20px] border-indigo-500 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-20">
                                <i className="fas fa-university text-[10rem]"></i>
                            </div>

                            <div className="relative z-10">
                                <h2 className="text-4xl md:text-6xl font-black mb-2 leading-tight">Azure OpenAI (Gov Cloud)</h2>
                                <p className="text-indigo-400 font-bold text-xl mb-10 uppercase tracking-widest">Role: Truth & Alignment Auditor</p>

                                <div className="space-y-8">
                                    <div className="bg-indigo-900 shadow-inner p-8 rounded-3xl border border-indigo-800">
                                        <h3 className="text-2xl font-bold text-indigo-300 mb-4 flex items-center">
                                            <i className="fas fa-check-circle mr-4"></i> Secure Verification
                                        </h3>
                                        <p className="text-xl text-slate-200 leading-relaxed font-medium">
                                            A secure environment where sensitive briefings can be uploaded to ensure all global spokespeople are using the <strong>exact same talking points.</strong>
                                        </p>
                                    </div>

                                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-2">
                                        <div className="flex items-center space-x-6">
                                            <div className="bg-white text-indigo-950 px-6 py-3 rounded-2xl font-black text-xl shadow-xl">Gov Cloud</div>
                                        </div>
                                        <p className="text-indigo-300/70 text-lg italic text-right max-w-sm leading-snug">
                                            "Requires government-level IT infrastructure and strict data residency controls."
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
