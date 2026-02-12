'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M3S4({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isActive ? { opacity: 1, x: 0 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border-r-[12px] border-amber-400 relative overflow-hidden">
                            <div className="absolute bottom-8 left-8 text-amber-100 opacity-20">
                                <i className="fas fa-broadcast-tower text-[10rem]"></i>
                            </div>

                            <div className="relative z-10 text-right">
                                <h2 className="text-4xl md:text-6xl font-black text-slate-800 mb-2">Meltwater</h2>
                                <p className="text-amber-500 font-bold text-xl mb-8 uppercase tracking-widest">Global Media Intelligence</p>

                                <div className="space-y-8 flex flex-col items-end">
                                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 max-w-2xl text-left w-full">
                                        <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center">
                                            <i className="fas fa-globe mr-3 text-amber-400"></i> How it helps
                                        </h3>
                                        <p className="text-lg text-slate-600 leading-relaxed">
                                            Offers the widest reach into regional news sources and non-Western platforms like <strong>WeChat</strong> or <strong>Telegram</strong>.
                                        </p>
                                    </div>

                                    <div className="flex items-center space-x-4 flex-row-reverse">
                                        <span className="bg-amber-400 text-white px-4 py-2 rounded-full font-bold shadow-lg ml-4">Access Note</span>
                                        <p className="text-lg font-bold text-slate-800">
                                            Paid (High) <span className="font-normal text-slate-500 mr-2">– Includes human-led support.</span>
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
