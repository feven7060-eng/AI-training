'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide47C({ isActive }: { isActive: boolean }) {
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
                        <div className="flex items-center mb-10 justify-center">
                            <span className="bg-indigo-600 text-white px-5 py-1.5 rounded-full text-sm font-bold mr-4 uppercase tracking-wider">Scenario 1</span>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-800">Narrative Tracking</h2>
                        </div>

                        <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                            <h3 className="text-2xl font-bold text-slate-800 mb-6 border-b-4 border-indigo-100 pb-2">
                                Tracking Foreign Policy Reception
                            </h3>

                            <p className="text-xl text-slate-600 mb-10 italic">
                                "Goal: Measure how a new treaty is received in a specific region."
                            </p>

                            <div className="bg-slate-900 text-white p-8 rounded-2xl font-mono text-sm leading-relaxed border-l-[1rem] border-indigo-500">
                                <p className="text-indigo-400 mb-4 uppercase text-xs font-bold tracking-widest">// AI PROMPT TOOL</p>
                                <p>
                                    "Analyze conversation around <strong>'[Treaty Name]'</strong> in South Asia (24h).
                                    Cluster sentiment: <strong>'Economic Hope'</strong>, <strong>'Sovereignty'</strong>, <strong>'Neutral'</strong>.
                                    Identify top 3 influencers."
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
