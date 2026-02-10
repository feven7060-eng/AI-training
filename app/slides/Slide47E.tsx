'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide47E({ isActive }: { isActive: boolean }) {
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
                        <h2 className="text-3xl md:text-5xl font-black text-slate-800 mb-12 text-center">
                            Digital Attaché Quick Guide
                        </h2>

                        <div className="space-y-6">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={isActive ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 0.1 }}
                                className="bg-white p-8 rounded-3xl shadow-xl flex items-center border-l-[1.5rem] border-indigo-600 group hover:scale-[1.02] transition-transform"
                            >
                                <div className="w-16 text-center text-4xl mr-8 opacity-20 group-hover:opacity-100 transition-opacity">
                                    <i className="fas fa-heart text-indigo-600"></i>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-800 mb-1 uppercase tracking-tighter">"Vibe Checks" (Sentiment)</h3>
                                    <p className="text-xl text-slate-500">Use <strong>Brandwatch</strong>. Tells you how people feel.</p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={isActive ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 0.2 }}
                                className="bg-white p-8 rounded-3xl shadow-xl flex items-center border-l-[1.5rem] border-teal-600 group hover:scale-[1.02] transition-transform"
                            >
                                <div className="w-16 text-center text-4xl mr-8 opacity-20 group-hover:opacity-100 transition-opacity">
                                    <i className="fas fa-globe text-teal-600"></i>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-800 mb-1 uppercase tracking-tighter">"Global Coverage"</h3>
                                    <p className="text-xl text-slate-500">Use <strong>Meltwater</strong>. Tells you what the world is reading.</p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={isActive ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 0.3 }}
                                className="bg-white p-8 rounded-3xl shadow-xl flex items-center border-l-[1.5rem] border-rose-600 group hover:scale-[1.02] transition-transform"
                            >
                                <div className="w-16 text-center text-4xl mr-8 opacity-20 group-hover:opacity-100 transition-opacity">
                                    <i className="fas fa-shield-alt text-rose-600"></i>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-800 mb-1 uppercase tracking-tighter">"Counter-Propaganda"</h3>
                                    <p className="text-xl text-slate-500">Use <strong>Blackbird.AI</strong>. Tells you who is attacking.</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
