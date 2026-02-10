'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide48A({ isActive }: { isActive: boolean }) {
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
                        <h2 className="text-3xl md:text-5xl font-black text-slate-800 mb-8 text-center uppercase tracking-tighter">
                            Module 4: AI for Disinformation & Influence Detection
                        </h2>

                        <div className="bg-red-600 p-12 rounded-[3rem] shadow-2xl relative overflow-hidden border-b-[1.5rem] border-red-900">
                            <div className="absolute top-0 right-0 p-10 opacity-10">
                                <i className="fas fa-virus-slash text-[15rem] text-white"></i>
                            </div>

                            <h3 className="text-2xl font-bold text-red-200 mb-8 flex items-center">
                                <i className="fas fa-bullseye mr-3"></i> Purpose
                            </h3>
                            <p className="text-3xl text-white leading-tight font-black mb-10 italic">
                                Identifying <strong>"Narrative Attacks"</strong>
                            </p>

                            <p className="text-xl text-red-100 leading-relaxed font-bold border-l-8 border-red-400 pl-8">
                                "Attacks that don't hit your firewall, but hit your <strong>National Image</strong>."
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
