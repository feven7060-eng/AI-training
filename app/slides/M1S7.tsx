'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M1S7({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
                            Slide 7: Scenario C – Red-Teaming & Risk Mitigation
                        </h2>

                        <div className="bg-red-50 p-6 rounded-2xl border-l-8 border-red-600 mb-6">
                            <h3 className="text-xl font-bold text-red-800 mb-2">Objective</h3>
                            <p className="text-lg text-slate-700">
                                Simulate <strong>"worst-case"</strong> interpretations of a press release before it goes live.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                                <h4 className="font-bold text-slate-900 mb-3 flex items-center">
                                    <div className="bg-slate-900 text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs">1</div>
                                    Prompt 1 (The Analysis)
                                </h4>
                                <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-100">
                                    "Analyze the following draft press release. Predict how it will be perceived by: 1) Local small-business owners, 2) International human rights NGOs, and 3) An opposition leader. Highlight any phrases that might be unintentionally inflammatory."
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                                <h4 className="font-bold text-slate-900 mb-3 flex items-center">
                                    <div className="bg-slate-900 text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs">2</div>
                                    Prompt 2 (The Neutralizer)
                                </h4>
                                <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-100">
                                    "Based on the risks identified for the 'International NGOs' group, rewrite the second paragraph to emphasize 'transparency' and 'independent oversight' without weakening our primary policy stance."
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
