'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide48C({ isActive }: { isActive: boolean }) {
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
                            <span className="bg-red-600 text-white px-5 py-1.5 rounded-full text-sm font-black mr-4 uppercase tracking-wider">Scenario 1</span>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-800">Coordinated Influence</h2>
                        </div>

                        <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden border-2 border-slate-100">
                            <h3 className="text-2xl font-black text-slate-800 mb-6 italic text-center">
                                "Is it Grassroots or a Bot Farm?"
                            </h3>

                            <p className="text-xl text-slate-500 mb-10 font-bold text-center">
                                Method: Multi-Source Informational Network Mapping
                            </p>

                            <div className="bg-slate-900 text-white p-8 rounded-3xl font-mono text-sm leading-relaxed border-l-[1.5rem] border-red-600">
                                <p className="text-red-400 mb-4 uppercase text-xs font-black tracking-widest">// DEEP ANALYSIS PROMPT</p>
                                <p>
                                    "Map the <strong>'Information Network'</strong> for hashtag #Ban[Policy]. Is amplification from organic users or a <strong>'Cohort'</strong> of newly created accounts?
                                    Identify the <strong>Origin Point</strong> of the first viral post."
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
