'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide49C({ isActive }: { isActive: boolean }) {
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
                            <span className="bg-orange-600 text-white px-5 py-1.5 rounded-full text-sm font-black mr-4 uppercase tracking-wider">The AAA Structure</span>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tighter">Emergency Statements</h2>
                        </div>

                        <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl border-l-[1.5rem] border-orange-600 relative overflow-hidden">
                            <h3 className="text-2xl font-black text-slate-800 mb-10 text-center italic">
                                release a "holding statement" within minutes.
                            </h3>

                            <div className="space-y-6 mb-10">
                                <div className="flex items-center bg-slate-50 p-5 rounded-2xl border-2 border-slate-100 opacity-90">
                                    <span className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-black mr-6 text-xl">A</span>
                                    <span className="text-xl font-black text-slate-700 uppercase italic">Acknowledge the event</span>
                                </div>
                                <div className="flex items-center bg-slate-50 p-5 rounded-2xl border-2 border-slate-100 opacity-90">
                                    <span className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-black mr-6 text-xl">A</span>
                                    <span className="text-xl font-black text-slate-700 uppercase italic">Action being taken</span>
                                </div>
                                <div className="flex items-center bg-slate-50 p-5 rounded-2xl border-2 border-slate-100 opacity-90">
                                    <span className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center font-black mr-6 text-xl">A</span>
                                    <span className="text-xl font-black text-slate-700 uppercase italic">Assurance of safety</span>
                                </div>
                            </div>

                            <div className="bg-slate-900 text-orange-400 p-4 rounded-xl font-mono text-center text-xs font-black">
                                // TONE: URGENT, TRANSPARENT, AND CALM.
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
