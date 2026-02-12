'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M3S1({ isActive }: { isActive: boolean }) {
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
                            Module 3: Social Media Monitoring & Public Sentiment
                        </h2>

                        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border-t-8 border-amber-500 relative overflow-hidden">
                            <h3 className="text-2xl font-bold text-amber-700 mb-6 flex items-center">
                                <i className="fas fa-bullseye mr-3"></i> Core Objective
                            </h3>

                            <div className="space-y-6">
                                <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                                    <h4 className="text-xl font-bold text-amber-800 mb-2">Goal</h4>
                                    <p className="text-2xl text-slate-700 leading-snug">
                                        Decode the <strong>"global conversation"</strong> by transforming billions of data points into a <strong>Sentiment Map</strong>.
                                    </p>
                                </div>

                                <div className="px-2">
                                    <h4 className="text-xl font-bold text-slate-800 mb-2">Purpose</h4>
                                    <p className="text-lg text-slate-600 leading-relaxed italic">
                                        "Align foreign policy with public expectations and detect rising tensions before they escalate into physical protests or diplomatic crises."
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 bg-slate-800 text-white p-6 rounded-2xl shadow-lg border-b-4 border-amber-400">
                            <h4 className="text-lg font-bold mb-2 flex items-center">
                                <i className="fas fa-microscope mr-2 text-amber-400"></i> 2026 Focus
                            </h4>
                            <p className="text-lg opacity-90 font-medium">
                                Moving from "keyword counting" to understanding <strong>cultural context</strong> and emotional subtext.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
