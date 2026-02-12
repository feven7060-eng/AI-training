'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M3S3({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border-l-[12px] border-amber-600 relative overflow-hidden">
                            <div className="absolute top-8 right-8 text-amber-100 opacity-20">
                                <i className="fas fa-chart-line text-[10rem]"></i>
                            </div>

                            <div className="relative z-10">
                                <h2 className="text-4xl md:text-6xl font-black text-slate-800 mb-2">Brandwatch</h2>
                                <p className="text-amber-600 font-bold text-xl mb-8 uppercase tracking-widest">Citizen & Consumer Research</p>

                                <div className="space-y-8 max-w-2xl">
                                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                        <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center">
                                            <i className="fas fa-hands-helping mr-3 text-amber-500"></i> How it helps
                                        </h3>
                                        <p className="text-lg text-slate-600 leading-relaxed">
                                            Provides deep historical data to see how public opinion has shifted over years, not just days.
                                        </p>
                                    </div>

                                    <div className="flex items-center space-x-4">
                                        <span className="bg-amber-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">Access Note</span>
                                        <p className="text-lg font-bold text-slate-800">
                                            Paid (High) <span className="font-normal text-slate-500 ml-2">– Requires enterprise subscription.</span>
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
