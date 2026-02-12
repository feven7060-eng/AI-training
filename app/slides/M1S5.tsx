'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M1S5({ isActive }: { isActive: boolean }) {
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
                            Slide 5: Scenario A – High-Stakes Speechwriting
                        </h2>

                        <div className="bg-blue-50 p-6 rounded-2xl border-l-8 border-blue-600 mb-6">
                            <h3 className="text-xl font-bold text-blue-800 mb-2">Objective</h3>
                            <p className="text-lg text-slate-700">
                                Use <strong>"Double-Grounding"</strong> to ensure a speech is visionary yet strictly tethered to current National Security Strategy.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                                <h4 className="font-bold text-slate-900 mb-3 flex items-center">
                                    <div className="bg-slate-900 text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs">1</div>
                                    Prompt 1 (The Draft)
                                </h4>
                                <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-100">
                                    "Act as a Senior Speechwriter for the Ministry of Foreign Affairs. Using the attached National Security Strategy (NSS) 2026 as your primary source, draft a 10-minute keynote for the 'Digital Solidarity' conference... Constraint: Ensure the speech does not contradict our stance on data residency in Section 4.2 of the NSS."
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                                <h4 className="font-bold text-slate-900 mb-3 flex items-center">
                                    <div className="bg-slate-900 text-white rounded-full w-6 h-6 flex items-center justify-center mr-2 text-xs">2</div>
                                    Prompt 2 (The Polish)
                                </h4>
                                <div className="bg-slate-50 p-4 rounded-xl text-sm font-mono text-slate-700 border border-slate-100">
                                    "Review the draft above. Insert three rhetorical 'hooks' that specifically appeal to developing nations' interests in tech sovereignty. Cross-check these against Section 4.2 again to ensure no policy overreach."
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
