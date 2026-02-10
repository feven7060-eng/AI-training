'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide48({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 text-center">
                            Module 4: AI for Disinformation & Influence Detection
                        </h2>

                        <div className="bg-red-50 p-6 rounded-2xl border-2 border-red-200 mb-8">
                            <h3 className="text-xl font-bold text-red-800 mb-2 flex items-center">
                                <i className="fas fa-shield-virus mr-2"></i> Narrative Attack Defense
                            </h3>
                            <p className="text-slate-700">Identifying coordinating attacks that target <strong>national image</strong> rather than just firewalls.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="bg-white p-5 rounded-xl shadow-md flex items-start">
                                    <div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center mr-4 flex-shrink-0 font-bold">G</div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">Graphika: Network Mapping</h4>
                                        <p className="text-sm text-slate-600">Visualizes "bot" clusters and network influence.</p>
                                    </div>
                                </div>
                                <div className="bg-white p-5 rounded-xl shadow-md flex items-start">
                                    <div className="w-12 h-12 bg-green-600 text-white rounded-lg flex items-center justify-center mr-4 flex-shrink-0 font-bold">NG</div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">NewsGuard: Source Trust</h4>
                                        <p className="text-sm text-slate-600">"Nutrition Labels" for news credibility scores.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200">
                                <h4 className="font-bold text-slate-800 mb-4 flex items-center">
                                    <i className="fas fa-search-plus mr-2 text-blue-600"></i> Verification Checklist
                                </h4>
                                <ul className="space-y-3">
                                    <li className="flex items-center text-sm text-slate-700">
                                        <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs mr-3">1</span>
                                        Check Hashtags for non-organic amplification.
                                    </li>
                                    <li className="flex items-center text-sm text-slate-700">
                                        <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs mr-3">2</span>
                                        Verify video frames with <strong>InVID Keyframe</strong> tool.
                                    </li>
                                    <li className="flex items-center text-sm text-slate-700">
                                        <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs mr-3">3</span>
                                        Look for <strong>NewsGuard Red Labels</strong> on sources.
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
