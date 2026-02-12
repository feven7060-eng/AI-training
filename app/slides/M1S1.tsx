'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M1S1({ isActive }: { isActive: boolean }) {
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
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-8 text-center">
                            Slide 1: Module Objective
                        </h2>

                        <div className="bg-white p-8 rounded-3xl shadow-2xl border-t-8 border-blue-600 mb-8">
                            <h3 className="text-2xl font-bold text-blue-800 mb-4">
                                AI for Strategic Communication & Content Creation
                            </h3>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-xl font-bold text-blue-700 mb-2 flex items-center">
                                        <i className="fas fa-bullseye mr-2"></i> Core Goal
                                    </h4>
                                    <p className="text-xl text-slate-700">
                                        To master <strong>"Persona-Based"</strong> drafting—moving beyond generic text to produce high-stakes diplomatic content that is culturally resonant, logically sound, and strategically aligned.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-xl font-bold text-blue-700 mb-2 flex items-center">
                                        <i className="fas fa-check-circle mr-2"></i> Key Outcome
                                    </h4>
                                    <p className="text-xl text-slate-700">
                                        Equip staff with the ability to leverage AI as a <strong>"force multiplier"</strong> for speeches, policy drafting, and cross-border communication while maintaining the highest standards of diplomatic nuance.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-blue-900 text-white p-6 rounded-2xl shadow-lg">
                            <h4 className="text-lg font-bold mb-2 flex items-center">
                                <i className="fas fa-calendar-alt mr-2"></i> The 2026 Standard
                            </h4>
                            <p className="text-lg italic">
                                Shifting from "AI-Generated" to "AI-Augmented" workflows where human judgment remains the final arbiter of intent.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
