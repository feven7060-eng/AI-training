'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide47B({ isActive }: { isActive: boolean }) {
    const tools = [
        {
            name: "Brandwatch",
            focus: "Citizen Research",
            pro: "Deep demographics; exceptional historical data.",
            con: "Steep learning curve; laggy interface.",
            color: "border-indigo-600",
            icon: "fas fa-user-friends"
        },
        {
            name: "Meltwater",
            focus: "Global Intelligence",
            pro: "Best for global reach (WeChat, regional news).",
            con: "Complex pricing; requires experts.",
            color: "border-teal-600",
            icon: "fas fa-newspaper"
        },
        {
            name: "Talkwalker",
            focus: "Visual Listening",
            pro: "Blue Silk™ AI detects flags/logos instantly.",
            con: "Limited free features; focus is real-time.",
            color: "border-rose-600",
            icon: "fas fa-image"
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
                        className="max-w-6xl w-full"
                    >
                        <h2 className="text-3xl font-bold text-slate-800 mb-10 text-center">
                            Training & Tool Comparison
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {tools.map((tool, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: idx * 0.1 }}
                                    className={`bg-white p-8 rounded-3xl shadow-xl border-t-8 ${tool.color}`}
                                >
                                    <h3 className="text-2xl font-bold text-slate-800 mb-2">{tool.name}</h3>
                                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">{tool.focus}</p>

                                    <div className="space-y-4 mb-6">
                                        <div>
                                            <p className="text-xs font-bold text-emerald-600 mb-1 uppercase tracking-tighter">Pro</p>
                                            <p className="text-sm text-slate-600 font-medium leading-relaxed">{tool.pro}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-rose-600 mb-1 uppercase tracking-tighter">Con</p>
                                            <p className="text-sm text-slate-600 font-medium leading-relaxed">{tool.con}</p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex justify-end opacity-20">
                                        <i className={`${tool.icon} text-4xl`}></i>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
