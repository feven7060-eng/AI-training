'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide46E({ isActive }: { isActive: boolean }) {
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
                            <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold mr-4 uppercase">2026 Innovation</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Teams Interpreter Agent</h2>
                        </div>

                        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center">
                            <div className="md:w-1/3 flex justify-center mb-8 md:mb-0">
                                <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center relative">
                                    <i className="fas fa-headset text-5xl text-blue-600"></i>
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                        className="absolute inset-0 border-4 border-blue-200 rounded-full opacity-50"
                                    />
                                </div>
                            </div>
                            <div className="md:w-2/3 md:pl-10">
                                <h3 className="text-2xl font-bold text-slate-800 mb-4">Real-Time Interpretation Support</h3>
                                <p className="text-lg text-slate-600 mb-6 italic">
                                    "Use the <strong>'Simulate my voice'</strong> feature so participants hear your translated speech in your own voice profile."
                                </p>
                                <div className="space-y-3 text-sm font-bold text-blue-900">
                                    <p className="flex items-center"><i className="fas fa-check-circle mr-2"></i> Fluid hybrid meetings</p>
                                    <p className="flex items-center"><i className="fas fa-check-circle mr-2"></i> Zero 'robotic' lag</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
