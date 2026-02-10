'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide47D({ isActive }: { isActive: boolean }) {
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
                            <span className="bg-rose-600 text-white px-5 py-1.5 rounded-full text-sm font-bold mr-4 uppercase tracking-wider">Scenario 2</span>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-800">Reputational Risk</h2>
                        </div>

                        <div className="bg-white p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden border border-rose-100">
                            <div className="flex items-center mb-8">
                                <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mr-6 text-3xl shadow-sm">
                                    <i className="fas fa-fire-alt"></i>
                                </div>
                                <h3 className="text-3xl font-bold text-slate-800">Detection before Escalation</h3>
                            </div>

                            <p className="text-2xl text-slate-500 mb-10 font-light leading-relaxed">
                                <strong>"Finding the smoke before the fire."</strong>
                            </p>

                            <div className="bg-rose-50 border-2 border-rose-200 p-8 rounded-3xl">
                                <h4 className="font-bold text-rose-800 text-xl mb-4">Method: Anomaly Alerts</h4>
                                <p className="text-slate-700 leading-relaxed text-lg">
                                    "Set an alert in <strong>Talkwalker</strong>: If mentions of 'Embassy Protest' spike <span className="text-rose-600 font-black">300% above 7-day average</span>, send high-priority push notification."
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
