'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M5S4({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border-t-[15px] border-amber-500 relative overflow-hidden">
                            <div className="absolute -bottom-10 -right-10 opacity-[0.05]">
                                <i className="fas fa-satellite text-[20rem] text-amber-600 rotate-12"></i>
                            </div>

                            <h2 className="text-5xl md:text-7xl font-black text-slate-800 mb-2">Hootsuite Insights</h2>
                            <p className="text-amber-500 font-bold text-xl mb-12 uppercase tracking-[0.2em] flex items-center justify-center">
                                <span className="h-px bg-amber-200 w-12 mr-4"></span>
                                Role: Pulse Monitoring
                                <span className="h-px bg-amber-200 w-12 ml-4"></span>
                            </p>

                            <div className="space-y-10 text-left">
                                <div className="bg-amber-50 p-8 rounded-3xl border-2 border-amber-100 shadow-xl relative">
                                    <div className="absolute top-0 right-8 -translate-y-1/2 bg-amber-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">Early Warning System</div>
                                    <h3 className="text-2xl font-bold text-amber-900 mb-4 flex items-center">
                                        <i className="fas fa-microphone-alt mr-4"></i> Keyword Tracking
                                    </h3>
                                    <p className="text-xl text-slate-700 leading-relaxed font-medium">
                                        Tracking specific keywords like <strong>"Evacuation,"</strong> <strong>"Safety,"</strong> or <strong>"Attack"</strong> across 100+ languages to detect threats instantly.
                                    </p>
                                </div>

                                <div className="flex items-center justify-center space-x-8">
                                    <div className="flex flex-col items-center">
                                        <div className="text-4xl font-black text-slate-800">PAID</div>
                                        <p className="text-sm font-bold text-slate-400 tracking-tighter uppercase">Enterprise Tier</p>
                                    </div>
                                    <div className="h-12 w-px bg-slate-200"></div>
                                    <p className="text-slate-500 italic max-w-xs leading-tight">
                                        "Part of the professional Hootsuite social management suite."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
