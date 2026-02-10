'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide49B({ isActive }: { isActive: boolean }) {
    const tools = [
        {
            name: "ChatGPT Secure/Gov",
            role: "Triage & Drafting",
            detail: "Rapidly creating statements and briefings from raw situational data.",
            color: "bg-blue-900",
            icon: "fas fa-lock"
        },
        {
            name: "Hootsuite Insights",
            role: "Pulse Monitoring",
            detail: "Tracking viral narratives and sentiment spikes across 130+ languages.",
            color: "bg-orange-600",
            icon: "fas fa-wave-square"
        }
    ];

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
                        <h2 className="text-3xl font-black text-slate-800 mb-10 text-center uppercase tracking-widest">
                            Tool-Specific Deployment Strategy
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {tools.map((tool, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={isActive ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: idx * 0.2 }}
                                    className="bg-white p-12 rounded-[3rem] shadow-2xl relative group overflow-hidden"
                                >
                                    <div className={`${tool.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-10 text-4xl text-white shadow-xl rotate-3 group-hover:rotate-0 transition-transform`}>
                                        <i className={tool.icon}></i>
                                    </div>
                                    <h3 className="text-3xl font-black text-slate-800 mb-2 italic">{tool.name}</h3>
                                    <p className="text-sm font-black text-blue-600 uppercase tracking-[0.2em] mb-8">{tool.role}</p>
                                    <p className="text-lg text-slate-500 font-bold leading-relaxed">{tool.detail}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
