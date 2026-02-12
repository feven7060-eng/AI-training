'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M4S6({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border-l-[15px] border-slate-900 relative overflow-hidden">
                            <div className="absolute -bottom-20 -left-20 text-slate-100 opacity-20">
                                <i className="fas fa-video-slash text-[30rem]"></i>
                            </div>

                            <div className="relative z-10">
                                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
                                    <div>
                                        <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter">InVID</h2>
                                        <p className="text-slate-500 font-bold text-lg uppercase tracking-widest mt-2">Video & Image Verification</p>
                                    </div>
                                    <div className="mt-4 md:mt-0 flex items-center bg-slate-100 px-6 py-2 rounded-full border border-slate-200">
                                        <div className="w-3 h-3 bg-emerald-500 rounded-full mr-3 animate-pulse"></div>
                                        <span className="font-bold text-slate-700">Open Source Tool</span>
                                    </div>
                                </div>

                                <div className="space-y-12">
                                    <div className="relative">
                                        <i className="fas fa-quote-left absolute -top-8 -left-8 text-slate-100 text-6xl"></i>
                                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-inner relative z-10">
                                            <h3 className="text-2xl font-bold text-slate-800 mb-4">Debunking Mission</h3>
                                            <p className="text-xl text-slate-600 leading-relaxed font-medium">
                                                Allows staff to <strong>"debunk"</strong> fake videos by checking exactly when and where they were truly filmed using advanced keyframe analysis.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col md:flex-row items-center justify-between">
                                        <div className="flex items-center text-slate-800 font-black text-3xl mb-4 md:mb-0">
                                            FREE <span className="text-slate-400 font-normal text-sm ml-4 uppercase tracking-tighter">Plugin Available</span>
                                        </div>
                                        <p className="text-slate-500 text-lg max-w-sm text-right leading-tight">
                                            Highly effective, community-driven tool available as a browser plugin.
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
