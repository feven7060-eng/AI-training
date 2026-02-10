'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide48D({ isActive }: { isActive: boolean }) {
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
                            <span className="bg-green-600 text-white px-5 py-1.5 rounded-full text-sm font-black mr-4 uppercase tracking-wider">Scenario 2</span>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tighter">Detecting Fake Sources</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={isActive ? { opacity: 1, x: 0 } : {}}
                                className="bg-white p-8 rounded-[2rem] shadow-xl border-t-8 border-green-600"
                            >
                                <h4 className="font-black text-slate-800 mb-4 uppercase text-sm">Media Credibility</h4>
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center mr-4 font-black">X</div>
                                    <p className="text-sm font-bold text-slate-600 leading-tight">If NewsGuard shows a <strong>'Red Label'</strong>, it fails basic trust standards.</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-xl text-xs italic font-bold text-slate-500">
                                    "Nutrition Label for News"
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                animate={isActive ? { opacity: 1, x: 0 } : {}}
                                className="bg-white p-8 rounded-[2rem] shadow-xl border-t-8 border-blue-600"
                            >
                                <h4 className="font-black text-slate-800 mb-4 uppercase text-sm">Video Verification</h4>
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-4 font-black">
                                        <i className="fas fa-play"></i>
                                    </div>
                                    <p className="text-sm font-bold text-slate-600 leading-tight">Use <strong>InVID Keyframes</strong> to see if a 'live' video was filmed years ago.</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-xl text-xs italic font-bold text-slate-500">
                                    "Historical Metadata Mapping"
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
