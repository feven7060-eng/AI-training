'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M5S3({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isActive ? { opacity: 1, x: 0 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border-l-[15px] border-emerald-600 relative overflow-hidden">
                            <div className="absolute top-8 right-8 text-emerald-500/10">
                                <i className="fas fa-file-signature text-[12rem]"></i>
                            </div>

                            <div className="relative z-10">
                                <h2 className="text-4xl md:text-6xl font-black text-slate-800 mb-2">ChatGPT Secure / Gov Cloud</h2>
                                <p className="text-emerald-600 font-bold text-xl mb-10 uppercase tracking-widest">Role: Drafting & Triage</p>

                                <div className="space-y-8">
                                    <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 shadow-sm">
                                        <h3 className="text-2xl font-bold text-emerald-900 mb-4 flex items-center">
                                            <i className="fas fa-pencil-alt mr-4"></i> How it helps
                                        </h3>
                                        <p className="text-xl text-slate-700 leading-relaxed">
                                            Takes verified data points and instantly formats them into social media posts, press releases, or internal emails.
                                        </p>
                                    </div>

                                    <div className="flex flex-col md:flex-row items-center justify-between p-2">
                                        <div className="flex items-center space-x-4 mb-4 md:mb-0">
                                            <div className="bg-emerald-600 px-4 py-2 rounded-lg text-white font-bold text-sm shadow-md">Paid</div>
                                            <p className="font-bold text-slate-800 text-lg">Sovereign / Enterprise</p>
                                        </div>
                                        <p className="text-slate-500 italic text-right max-w-sm font-medium">
                                            "Must be the non-public version to handle sensitive data."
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
