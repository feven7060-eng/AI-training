'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M4S1({ isActive }: { isActive: boolean }) {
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
                            Module 4: Disinformation & Influence Detection
                        </h2>

                        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border-t-8 border-rose-600 relative overflow-hidden">
                            <h3 className="text-2xl font-bold text-rose-700 mb-6 flex items-center">
                                <i className="fas fa-bullseye mr-3"></i> Core Objective
                            </h3>

                            <div className="space-y-6">
                                <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100">
                                    <h4 className="text-xl font-bold text-rose-800 mb-2">Goal</h4>
                                    <p className="text-2xl text-slate-700 leading-snug">
                                        Identifying and neutralizing <strong>"Narrative Attacks."</strong>
                                    </p>
                                </div>

                                <div className="px-2 space-y-4">
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-800 mb-2">Purpose</h4>
                                        <p className="text-lg text-slate-600 leading-relaxed">
                                            Protecting the national image from coordinated disinformation campaigns that seek to manipulate public perception or create artificial unrest.
                                        </p>
                                    </div>
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                                        <p className="text-lg font-bold text-slate-700">
                                            <i className="fas fa-search-dollar mr-2 text-rose-500"></i> Key Distinction:
                                            <span className="font-normal border-b-2 border-rose-200 ml-2">Genuine "grassroots" vs. "astroturfing" (state-sponsored bot farms).</span>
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
