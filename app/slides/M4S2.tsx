'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M4S2({ isActive }: { isActive: boolean }) {
    const steps = [
        {
            title: "Network Mapping",
            icon: "fas fa-project-diagram",
            desc: "Visualizes information flow. If 500 accounts post the same message simultaneously, the AI flags it as \"Inorganic.\""
        },
        {
            title: "Credibility Scoring",
            icon: "fas fa-shield-alt",
            desc: "Compares news sources against a database of known propaganda outlets and journalistic standards."
        },
        {
            title: "Metadata Analysis",
            icon: "fas fa-file-code",
            desc: "Checks video \"keyframes\" to see if a \"breaking news\" video is actually recycled footage from years ago."
        }
    ];

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-10 text-center">
                            How It Works: Combatting Disinformation
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {steps.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: idx * 0.15 }}
                                    className="bg-white p-8 rounded-3xl shadow-xl border-b-8 border-rose-600 transition-all duration-300 hover:-translate-y-2"
                                >
                                    <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center mb-6">
                                        <i className={`${step.icon} text-3xl text-rose-600`}></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800 mb-4">{step.title}</h3>
                                    <p className="text-slate-600 leading-relaxed italic">
                                        "{step.desc}"
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
