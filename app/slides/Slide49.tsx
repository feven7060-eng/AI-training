'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide49({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 text-center">
                            Module 5: AI for Crisis Communication & Rapid Response
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div className="bg-white p-6 rounded-2xl shadow-xl border-t-8 border-orange-500">
                                <h3 className="text-xl font-bold text-orange-700 mb-4 flex items-center">
                                    <i className="fas fa-bolt mr-2"></i> Rapid Triage
                                </h3>
                                <p className="text-slate-700 mb-4">Use <strong>ChatGPT Secure/Gov</strong> to draft holding statements in minutes using the <strong>AAA Structure</strong>:</p>
                                <div className="space-y-2">
                                    <div className="flex items-center text-slate-600">
                                        <span className="w-5 h-5 bg-orange-100 text-orange-600 rounded flex items-center justify-center mr-2 font-bold text-xs">A</span>
                                        Acknowledge the event
                                    </div>
                                    <div className="flex items-center text-slate-600">
                                        <span className="w-5 h-5 bg-orange-100 text-orange-600 rounded flex items-center justify-center mr-2 font-bold text-xs">A</span>
                                        Action being taken
                                    </div>
                                    <div className="flex items-center text-slate-600">
                                        <span className="w-5 h-5 bg-orange-100 text-orange-600 rounded flex items-center justify-center mr-2 font-bold text-xs">A</span>
                                        Assurance of safety
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-xl border-t-8 border-blue-500">
                                <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center">
                                    <i className="fas fa-link mr-2"></i> Message Alignment
                                </h3>
                                <p className="text-slate-700 mb-4">Ensuring consistent messaging across global missions.</p>
                                <div className="bg-blue-50 p-4 rounded-xl italic text-sm text-slate-600 border border-blue-100">
                                    "Extract top 3 Talking Points from classified briefings rephrase into FAQ format for all Social Media Attachés."
                                </div>
                            </div>
                        </div>

                        <div className="bg-rose-600 text-white p-6 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center">
                            <i className="fas fa-hand-paper text-4xl mb-4 md:mb-0 md:mr-6 opacity-80"></i>
                            <div>
                                <h4 className="font-bold text-xl mb-2">CRITICAL CRISIS GUIDANCE</h4>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm opacity-90">
                                    <li>• Stop all pre-scheduled social content immediately.</li>
                                    <li>• Always paste verified facts into prompts.</li>
                                    <li>• Never ask AI to "guess" situational data.</li>
                                    <li>• Human sign-off is mandatory for all statements.</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
