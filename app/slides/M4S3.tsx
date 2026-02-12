'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M4S3({ isActive }: { isActive: boolean }) {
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
                        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border-l-[15px] border-rose-700 relative overflow-hidden">
                            <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-[0.03]">
                                <i className="fas fa-sitemap text-[30rem]"></i>
                            </div>

                            <div className="relative z-10">
                                <h2 className="text-5xl md:text-7xl font-black text-rose-800 mb-2">Graphika</h2>
                                <p className="text-slate-400 font-bold text-xl mb-10 uppercase tracking-[0.3em]">Network Mapping & Bot Detection</p>

                                <div className="space-y-8 max-w-2xl">
                                    <div className="bg-rose-50 p-8 rounded-3xl border border-rose-100 shadow-sm">
                                        <h3 className="text-2xl font-bold text-rose-900 mb-4 flex items-center">
                                            <i className="fas fa-map-marked-alt mr-4"></i> How it helps
                                        </h3>
                                        <p className="text-xl text-rose-800 leading-relaxed font-medium">
                                            Creates a <strong>"Social Map"</strong> to show how a rumor travels from an isolated bot cluster to a mainstream influencer.
                                        </p>
                                    </div>

                                    <div className="bg-slate-900 text-white p-6 rounded-2xl flex items-center justify-between shadow-xl">
                                        <div className="flex items-center">
                                            <div className="bg-rose-600 p-3 rounded-xl mr-5">
                                                <i className="fas fa-lock text-xl"></i>
                                            </div>
                                            <div>
                                                <p className="text-rose-400 font-bold uppercase text-xs tracking-widest mb-1">Access Tier</p>
                                                <p className="text-xl font-bold">Paid (Enterprise)</p>
                                            </div>
                                        </div>
                                        <p className="text-sm opacity-60 text-right max-w-[200px]">Used primarily by National Security units.</p>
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
