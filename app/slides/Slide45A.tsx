'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide45A({ isActive }: { isActive: boolean }) {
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
                            Module 1: AI for Strategic Communication & Content Creation
                        </h2>

                        <div className="bg-white p-10 rounded-3xl shadow-2xl border-t-8 border-blue-600">
                            <h3 className="text-2xl font-bold text-blue-700 mb-6 flex items-center">
                                <i className="fas fa-bullseye mr-3"></i> Core Objective
                            </h3>
                            <p className="text-2xl text-slate-700 leading-relaxed mb-8">
                                Master the art of <strong>"Persona-Based"</strong> drafting to produce high-stakes diplomatic content that is:
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center">
                                    <i className="fas fa-handshake text-blue-600 mr-3 text-xl"></i>
                                    <span className="text-blue-900 font-semibold">Culturally Resonant</span>
                                </div>
                                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center">
                                    <i className="fas fa-brain text-blue-600 mr-3 text-xl"></i>
                                    <span className="text-blue-900 font-semibold">Logically Sound</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
