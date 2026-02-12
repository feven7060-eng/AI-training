'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M2S6({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={isActive ? { opacity: 1, x: 0 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
                            Slide 6: Scenario C – Real-Time Voice Interpretation
                        </h2>

                        <div className="bg-indigo-50 p-6 rounded-2xl border-l-8 border-indigo-600 mb-8">
                            <h3 className="text-xl font-bold text-indigo-800 mb-2">Objective</h3>
                            <p className="text-lg text-slate-700">
                                Conduct a hybrid diplomatic meeting where the speaker's voice is heard in the listener's native language, preserving authority and tone.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-6 text-xl flex items-center">
                                    <i className="fas fa-list-ol mr-3 text-indigo-600"></i> The 2026 Workflow
                                </h4>
                                <ol className="space-y-6">
                                    <li className="flex items-start">
                                        <div className="bg-indigo-100 text-indigo-700 rounded-full w-6 h-6 flex-shrink-0 flex items-center justify-center mr-4 mt-1 font-bold">1</div>
                                        <span className="text-lg text-slate-700">Open Teams <i className="fas fa-chevron-right mx-2 opacity-30 text-xs"></i> Turn on Interpreter Agent.</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="bg-indigo-100 text-indigo-700 rounded-full w-6 h-6 flex-shrink-0 flex items-center justify-center mr-4 mt-1 font-bold">2</div>
                                        <span className="text-lg text-slate-700">Select <strong>"Simulate My Voice"</strong> (uses a 3-second sample to match pitch).</span>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="bg-indigo-100 text-indigo-700 rounded-full w-6 h-6 flex-shrink-0 flex items-center justify-center mr-4 mt-1 font-bold">3</div>
                                        <span className="text-lg text-slate-700">Participants hear your exact tone, but in their native language (e.g., Mandarin).</span>
                                    </li>
                                </ol>
                            </div>

                            <div className="bg-indigo-600 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-center relative overflow-hidden">
                                <i className="fas fa-microphone-alt absolute -right-4 -bottom-4 text-white opacity-10 text-[12rem]"></i>
                                <h4 className="font-bold mb-4 flex items-center text-xl">
                                    <i className="fas fa-info-circle mr-3"></i> Why this works

                                </h4>
                                <p className="text-xl leading-relaxed opacity-90 relative z-10">
                                    Standard computer voices are <strong>"flat"</strong> and can undermine authority. Voice simulation preserves the <strong>emotional intent</strong> and weight of the diplomat's delivery.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
