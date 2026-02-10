'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide49F({ isActive }: { isActive: boolean }) {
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
                        <h2 className="text-3xl md:text-5xl font-black text-slate-800 mb-10 text-center tracking-tighter italic">
                            Implementation Checklist
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isActive ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.1 }}
                                className="bg-rose-600 text-white p-10 rounded-[2.5rem] shadow-2xl flex flex-col justify-center text-center group hover:bg-rose-700 transition-colors"
                            >
                                <i className="fas fa-hand-paper text-5xl mb-6 group-hover:scale-110 transition-transform"></i>
                                <h3 className="text-3xl font-black mb-4 uppercase">Stop Content</h3>
                                <p className="text-lg font-black opacity-[0.85]">
                                    Immediately pause all pre-scheduled, non-crisis social media posts.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isActive ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.2 }}
                                className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl flex flex-col justify-center text-center group hover:bg-black transition-colors"
                            >
                                <i className="fas fa-check-double text-5xl mb-6 group-hover:scale-110 transition-transform text-orange-500"></i>
                                <h3 className="text-3xl font-black mb-4 uppercase">Verify, then Prompt</h3>
                                <p className="text-lg font-black opacity-[0.85]">
                                    Only use AI to rephrase verified facts. Do not use it for data discovery.
                                </p>
                            </motion.div>
                        </div>

                        <div className="mt-12 text-center text-slate-400 font-black uppercase text-xs tracking-[1em]">
                            End of Module 5
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
