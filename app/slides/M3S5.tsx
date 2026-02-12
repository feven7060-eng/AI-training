'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M3S5({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border-t-[12px] border-amber-700 relative overflow-hidden">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-amber-50 opacity-[0.05]">
                                <i className="fas fa-video text-[25rem]"></i>
                            </div>

                            <div className="relative z-10">
                                <h2 className="text-4xl md:text-6xl font-black text-slate-800 mb-2 text-center">Talkwalker</h2>
                                <p className="text-amber-700 font-bold text-xl mb-12 uppercase tracking-widest text-center">Real-time Visual & Social Listening</p>

                                <div className="space-y-10">
                                    <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100 shadow-inner">
                                        <h3 className="text-2xl font-bold text-amber-800 mb-4 flex items-center">
                                            <i className="fas fa-robot mr-4"></i> Blue Silk™ AI
                                        </h3>
                                        <p className="text-xl text-slate-700 leading-relaxed">
                                            Recognizes visual symbols (like an Embassy’s crest) in viral TikToks or Reels instantly.
                                        </p>
                                    </div>

                                    <div className="flex flex-col md:flex-row items-center justify-between px-4">
                                        <div className="flex items-center mb-4 md:mb-0">
                                            <i className="fas fa-credit-card text-amber-600 text-2xl mr-4"></i>
                                            <div>
                                                <p className="font-bold text-slate-800">Paid (High)</p>
                                                <p className="text-slate-500">Enterprise Level</p>
                                            </div>
                                        </div>
                                        <div className="h-px bg-slate-200 w-12 hidden md:block"></div>
                                        <p className="text-lg italic text-slate-600 font-medium">
                                            "Focuses on real-time alerting rather than long-term archives."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
