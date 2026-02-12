'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M5S2({ isActive }: { isActive: boolean }) {
    const steps = [
        {
            title: "Triage Engine",
            icon: "fas fa-filter",
            desc: "Secure AI takes raw field reports and summarizes them into SITREPs for leadership."
        },
        {
            title: "Anomaly Detection",
            icon: "fas fa-bolt",
            desc: "Monitoring tools set a \"normal\" baseline for chatter; detection of spikes triggers alerts."
        },
        {
            title: "Consistency Audit",
            icon: "fas fa-check-double",
            desc: "AI cross-checks Ministry output with Embassy social media to ensure the unified \"National Voice.\""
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
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-10 text-center uppercase tracking-widest font-mono">
                            How It Works: Rapid Response AI
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {steps.map((step, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={isActive ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl relative group overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-bl-full translate-x-8 -translate-y-8 group-hover:bg-cyan-500/20 transition-all"></div>
                                    <div className="w-14 h-14 bg-cyan-900/50 rounded-xl flex items-center justify-center mb-6 border border-cyan-500/30">
                                        <i className={`${step.icon} text-2xl text-cyan-400 group-hover:scale-110 transition-transform`}></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors uppercase tracking-wider font-mono">{step.title}</h3>
                                    <p className="text-slate-400 leading-relaxed font-medium">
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
