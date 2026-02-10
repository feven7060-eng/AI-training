'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide45C({ isActive }: { isActive: boolean }) {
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
                        <div className="flex items-center mb-8 justify-center">
                            <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold mr-4">METHOD</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">"Double-Grounding"</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div className="bg-white p-8 rounded-2xl shadow-lg border-l-8 border-blue-500">
                                <h3 className="text-xl font-bold text-slate-800 mb-4">The Logic</h3>
                                <p className="text-slate-600 text-lg">
                                    Feed the AI your <strong>Official Policy Papers</strong> (e.g., 2026 White Paper) and combine it with <strong>Target Audience Demographics</strong>.
                                </p>
                            </div>
                            <div className="bg-slate-800 p-8 rounded-2xl shadow-xl text-white">
                                <h3 className="text-xl font-bold text-blue-400 mb-4">Prompt Example</h3>
                                <div className="font-mono text-sm space-y-2 opacity-90 cursor-default">
                                    <p>"Act as a Senior Speechwriter..."</p>
                                    <p>"Using the attached National Security Strategy 2026..."</p>
                                    <p>"Draft a 10-minute keynote for the 'Digital Solidarity' conference."</p>
                                    <p className="text-yellow-400">"Constraint: Do not contradict Section 4.2..."</p>
                                </div>
                            </div>
                        </div>

                        <div className="text-center italic text-slate-500">
                            Result: A speech that is <span className="text-blue-600 font-bold">Visionary but Pragmatic</span>.
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
