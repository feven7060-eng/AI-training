'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide49A({ isActive }: { isActive: boolean }) {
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
                        <h2 className="text-3xl md:text-5xl font-black text-slate-800 mb-8 text-center uppercase tracking-tight">
                            Module 5: AI for Crisis Communication & Rapid Response
                        </h2>

                        <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl border-t-[1.5rem] border-orange-500 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-10 opacity-10">
                                <i className="fas fa-bullhorn text-[15rem] text-orange-400"></i>
                            </div>

                            <h3 className="text-2xl font-black text-orange-600 mb-8 flex items-center italic">
                                <i className="fas fa-clock mr-3"></i> Core Objective
                            </h3>
                            <p className="text-3xl text-slate-800 leading-tight font-black mb-10">
                                Master the use of <strong>Secure AI</strong> to:
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-orange-50 p-6 rounded-2xl border-2 border-orange-100 text-center">
                                    <h4 className="font-bold text-orange-900 mb-2 uppercase text-xs">Triage</h4>
                                    <p className="text-sm font-bold text-orange-700">Information Flow</p>
                                </div>
                                <div className="bg-orange-50 p-6 rounded-2xl border-2 border-orange-100 text-center">
                                    <h4 className="font-bold text-orange-900 mb-2 uppercase text-xs">Align</h4>
                                    <p className="text-sm font-bold text-orange-700">Global Missions</p>
                                </div>
                                <div className="bg-orange-50 p-6 rounded-2xl border-2 border-orange-100 text-center">
                                    <h4 className="font-bold text-orange-900 mb-2 uppercase text-xs">Manage</h4>
                                    <p className="text-sm font-bold text-orange-700">Public Sentiment</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
