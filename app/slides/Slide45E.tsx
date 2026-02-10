'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide45E({ isActive }: { isActive: boolean }) {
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
                            <span className="bg-rose-600 text-white px-4 py-1 rounded-full text-sm font-bold mr-4">METHOD</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">"Reaction Simulation"</h2>
                        </div>

                        <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl relative overflow-hidden text-white">
                            <div className="flex items-center mb-6">
                                <i className="fas fa-user-secret text-4xl text-rose-500 mr-4"></i>
                                <h3 className="text-2xl font-bold">Red-Teaming Your Content</h3>
                            </div>

                            <p className="text-lg text-slate-300 mb-8">
                                Use the AI to predict how different groups will interpret your words before you hit "Publish".
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                    <h4 className="font-bold text-rose-400 mb-2">1. Analyze</h4>
                                    <p className="text-xs text-slate-400 leading-tight">Predict perception by SMEs, NGOs, and opposing parties.</p>
                                </div>
                                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                    <h4 className="font-bold text-rose-400 mb-2">2. Highlight</h4>
                                    <p className="text-xs text-slate-400 leading-tight">Find unintentionally inflammatory phrases.</p>
                                </div>
                                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                    <h4 className="font-bold text-rose-400 mb-2">3. Neutralize</h4>
                                    <p className="text-xs text-slate-400 leading-tight">Suggest balanced alternatives that preserve intent.</p>
                                </div>
                            </div>

                            <p className="text-center font-mono text-cyan-400 italic">"Find the smoke before there is fire."</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
