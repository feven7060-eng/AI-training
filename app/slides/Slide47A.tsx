'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide47A({ isActive }: { isActive: boolean }) {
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
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-8 text-center uppercase">
                            Module 3: AI for Social Media Monitoring & Public Sentiment
                        </h2>

                        <div className="bg-slate-900 p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden border-b-8 border-indigo-500">
                            <div className="absolute top-0 right-0 p-10 opacity-10">
                                <i className="fas fa-satellite-dish text-[15rem] text-indigo-400"></i>
                            </div>

                            <h3 className="text-2xl font-bold text-indigo-400 mb-8 flex items-center">
                                <i className="fas fa-compass mr-3"></i> Purpose
                            </h3>
                            <p className="text-3xl text-white leading-tight font-light mb-10">
                                Decoding the <strong>"Global Conversation"</strong>
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-indigo-100 font-medium">
                                <div className="flex items-center bg-slate-800/50 p-4 rounded-xl">
                                    <i className="fas fa-check-circle text-indigo-400 mr-4"></i>
                                    Align policy with public expectations
                                </div>
                                <div className="flex items-center bg-slate-800/50 p-4 rounded-xl">
                                    <i className="fas fa-exclamation-triangle text-rose-400 mr-4"></i>
                                    Detect rising tensions early
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
