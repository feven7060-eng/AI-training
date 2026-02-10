'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide49D({ isActive }: { isActive: boolean }) {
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
                        <div className="flex items-center mb-10 justify-center">
                            <span className="bg-blue-600 text-white px-5 py-1.5 rounded-full text-sm font-black mr-4 uppercase tracking-wider italic">G2G Consistency</span>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tighter uppercase whitespace-nowrap">Message Alignment</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white p-8 rounded-[2rem] shadow-xl border-t-8 border-blue-600">
                                <h4 className="font-black text-slate-800 uppercase mb-4 text-xs tracking-widest">Global Pulse</h4>
                                <p className="text-sm font-bold text-slate-500 mb-6 italic italic">"Detect if your response is working or if confusion is growing."</p>
                                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-900 font-bold text-sm">
                                    Anomaly Detection in Hootsuite: Monitor keywords like "Visa", "Safety", "Evacuation".
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-[2rem] shadow-xl border-t-8 border-blue-900">
                                <h4 className="font-black text-slate-800 uppercase mb-4 text-xs tracking-widest">Sovereign Knowledge</h4>
                                <p className="text-sm font-bold text-slate-500 mb-6 italic italic">"Ensure the Embassy in Tokyo and Geneva are not contradicting each other."</p>
                                <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 text-slate-400 font-mono text-[10px] leading-relaxed">
                                    "Extract top 3 'Talking Points' from classified briefings. Rephrase into 'FAQ format' for global Attachés."
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
