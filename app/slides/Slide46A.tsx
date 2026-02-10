'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide46A({ isActive }: { isActive: boolean }) {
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
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-8 text-center uppercase tracking-wide">
                            Module 2: AI for Translation & Multilingual Engagement
                        </h2>

                        <div className="bg-white p-12 rounded-[2rem] shadow-2xl border-t-8 border-cyan-500 relative overflow-hidden">
                            <div className="absolute -right-20 -bottom-20 opacity-[0.03] rotate-12">
                                <i className="fas fa-globe-americas text-[20rem]"></i>
                            </div>

                            <h3 className="text-2xl font-bold text-cyan-700 mb-6 flex items-center">
                                <i className="fas fa-medal mr-3"></i> Core Objective
                            </h3>
                            <p className="text-3xl text-slate-700 leading-tight font-medium mb-8">
                                Master <strong>"Sovereign Translation"</strong>
                            </p>
                            <p className="text-xl text-slate-600 leading-relaxed border-l-4 border-cyan-200 pl-6 italic">
                                "Ensuring your message remains unchanged in spirit and legal weight across all supported languages."
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
