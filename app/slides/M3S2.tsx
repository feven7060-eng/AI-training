'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M3S2({ isActive }: { isActive: boolean }) {
    const steps = [
        {
            title: "NLP Analysis",
            icon: "fas fa-brain",
            desc: "Uses Natural Language Processing to detect \"emotion\" (Positive, Negative, Sarcastic) across 130+ languages."
        },
        {
            title: "Trend Clustering",
            icon: "fas fa-project-diagram",
            desc: "Groups thousands of individual posts into \"Narrative Clusters\" (e.g., \"Economic Anxiety\" vs. \"National Pride\")."
        },
        {
            title: "Visual Listening",
            icon: "fas fa-eye",
            desc: "AI scans images and videos to identify national flags, logos, or specific locations even when no text is provided."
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
                            How It Works: Sentiment Analysis
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {steps.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: idx * 0.15 }}
                                    className="bg-white p-8 rounded-3xl shadow-xl border-b-8 border-amber-500 group hover:bg-amber-500 hover:border-amber-600 transition-all duration-300"
                                >
                                    <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors">
                                        <i className={`${step.icon} text-3xl text-amber-600 group-hover:text-white`}></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-white">{step.title}</h3>
                                    <p className="text-slate-600 leading-relaxed group-hover:text-white/90">
                                        {step.desc}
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
