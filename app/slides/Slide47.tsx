'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide47({ isActive }: { isActive: boolean }) {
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
                            Module 3: AI for Social Media Monitoring & Public Sentiment
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-indigo-600">
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                                        <i className="fas fa-chart-line text-indigo-600"></i>
                                    </div>
                                    <h3 className="font-bold text-slate-800">Brandwatch</h3>
                                </div>
                                <p className="text-sm text-slate-600 mb-3">Consumer & Citizen Research</p>
                                <ul className="text-xs text-slate-500 space-y-1">
                                    <li>• Deep demographic insights</li>
                                    <li>• Exceptional historical data</li>
                                </ul>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-teal-600">
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                                        <i className="fas fa-globe text-teal-600"></i>
                                    </div>
                                    <h3 className="font-bold text-slate-800">Meltwater</h3>
                                </div>
                                <p className="text-sm text-slate-600 mb-3">Media & Social Intelligence</p>
                                <ul className="text-xs text-slate-500 space-y-1">
                                    <li>• Best-in-class global reach</li>
                                    <li>• Includes WeChat & regional news</li>
                                </ul>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-rose-600">
                                <div className="flex items-center mb-4">
                                    <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center mr-3">
                                        <i className="fas fa-eye text-rose-600"></i>
                                    </div>
                                    <h3 className="font-bold text-slate-800">Talkwalker</h3>
                                </div>
                                <p className="text-sm text-slate-600 mb-3">Real-time Visual Listening</p>
                                <ul className="text-xs text-slate-500 space-y-1">
                                    <li>• Detects flags/logos in video/image</li>
                                    <li>• High-priority anomaly alerts</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-slate-800 p-6 rounded-2xl text-white shadow-2xl">
                            <h3 className="text-xl font-bold mb-4 flex items-center text-blue-400">
                                <i className="fas fa-terminal mr-2"></i> Strategic Use Case: Narrative Tracking
                            </h3>
                            <div className="bg-slate-900 font-mono text-sm p-4 rounded-lg border border-slate-700">
                                <p className="text-blue-300 mb-2"># Prompt Example</p>
                                <p className="text-slate-300">
                                    "Analyze the conversation around <strong>'[Treaty Name]'</strong> in South Asia over the last 24 hours. Cluster the sentiment into <strong>'Economic Hope'</strong>, <strong>'Sovereignty Concerns'</strong>, and <strong>'Neutral'</strong>. Identify the top 3 influencers."
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
