'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M4S4({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border-t-[15px] border-emerald-500 relative overflow-hidden">
                            <div className="absolute -bottom-10 -right-10 opacity-[0.05]">
                                <i className="fas fa-certificate text-[25rem] text-emerald-600"></i>
                            </div>

                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-5xl md:text-7xl font-black text-slate-800">NewsGuard</h2>
                                    <div className="bg-emerald-100 text-emerald-700 px-6 py-2 rounded-full font-bold text-lg border-2 border-emerald-200">
                                        Source Trustworthiness
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <div className="bg-emerald-50 p-8 rounded-3xl border-2 border-dashed border-emerald-300">
                                        <h3 className="text-2xl font-bold text-emerald-800 mb-4 flex items-center">
                                            <i className="fas fa-file-invoice mr-4"></i> The "Nutrition Label"
                                        </h3>
                                        <p className="text-xl text-slate-700 leading-relaxed font-semibold">
                                            Provides a trust score for news sites based on their history of spreading (or correcting) falsehoods.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="bg-slate-50 p-6 rounded-2xl flex items-center space-x-4 border border-slate-200 shadow-sm">
                                            <i className="fas fa-puzzle-piece text-emerald-600 text-3xl"></i>
                                            <div>
                                                <p className="font-bold text-slate-800 leading-tight">Free (Extension)</p>
                                                <p className="text-sm text-slate-500">For individual users</p>
                                            </div>
                                        </div>
                                        <div className="bg-slate-50 p-6 rounded-2xl flex items-center space-x-4 border border-slate-200 shadow-sm">
                                            <i className="fas fa-code text-emerald-600 text-3xl"></i>
                                            <div>
                                                <p className="font-bold text-slate-800 leading-tight">Paid (API)</p>
                                                <p className="text-sm text-slate-500">For enterprise teams</p>
                                            </div>
                                        </div>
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
