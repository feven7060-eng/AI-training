'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide45B({ isActive }: { isActive: boolean }) {
    const tools = [
        {
            name: "ChatGPT (GPT-5/5.2)",
            tier: "Free / Paid ($20/mo)",
            case: "Ideation: Rapid brainstorming for creative social media and public engagement.",
            icon: "fas fa-bolt",
            color: "text-emerald-600",
            bg: "bg-emerald-50"
        },
        {
            name: "Claude (Opus 4.6)",
            tier: "Free / Paid ($20/mo)",
            case: "Nuance: Long-form policy reports and speeches requiring deep logical reasoning.",
            icon: "fas fa-pen-nib",
            color: "text-purple-600",
            bg: "bg-purple-50"
        },
        {
            name: "Azure OpenAI",
            tier: "Enterprise (Gov Cloud)",
            case: "Security: Safe for drafting non-public cables and internal strategy memos.",
            icon: "fas fa-shield-alt",
            color: "text-blue-600",
            bg: "bg-blue-50"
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
                        <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
                            1. Tool-Specific Deployment Strategy
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {tools.map((tool, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white p-6 rounded-2xl shadow-xl border-b-4 border-slate-200 hover:border-blue-500 transition-colors"
                                >
                                    <div className={`${tool.bg} ${tool.color} w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl`}>
                                        <i className={tool.icon}></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800 mb-1">{tool.name}</h3>
                                    <p className="text-sm font-medium text-slate-500 mb-3">{tool.tier}</p>
                                    <div className="h-px bg-slate-100 mb-4" />
                                    <p className="text-sm text-slate-600 leading-relaxed font-semibold">
                                        Best Use: <span className="font-normal">{tool.case}</span>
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
