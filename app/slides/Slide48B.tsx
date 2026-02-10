'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide48B({ isActive }: { isActive: boolean }) {
    const tools = [
        {
            name: "Graphika",
            focus: "Network Mapping",
            pro: "Unrivaled at bot cluster visualization.",
            con: "National security-level cost.",
            icon: "fas fa-network-wired",
            color: "bg-slate-900"
        },
        {
            name: "NewsGuard",
            focus: "Source Trust",
            pro: "Nutrition Labels for 35,000+ sites.",
            con: "Human-vetted (may miss new sites).",
            icon: "fas fa-shield-alt",
            color: "bg-green-600"
        },
        {
            name: "Blackbird.AI",
            focus: "Attack Defense",
            pro: "Detects manipulated harmful stories.",
            con: "Highly specialized/Risk focused.",
            icon: "fas fa-dove",
            color: "bg-blue-600"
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
                        <h2 className="text-3xl font-black text-slate-800 mb-12 text-center uppercase tracking-widest">
                            Training & Tool Comparison
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {tools.map((tool, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: idx * 0.15 }}
                                    className="bg-white rounded-[2rem] shadow-2xl overflow-hidden group hover:-translate-y-2 transition-transform"
                                >
                                    <div className={`${tool.color} p-6 flex justify-between items-center text-white`}>
                                        <h3 className="text-xl font-black italic">{tool.name}</h3>
                                        <i className={`${tool.icon} text-2xl opacity-50 group-hover:opacity-100 transition-opacity`}></i>
                                    </div>
                                    <div className="p-8">
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Focus: {tool.focus}</p>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-xs font-black text-emerald-600 uppercase mb-1">PRO</p>
                                                <p className="text-sm text-slate-600 font-bold leading-snug">{tool.pro}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-rose-600 uppercase mb-1">CON</p>
                                                <p className="text-sm text-slate-600 font-bold leading-snug">{tool.con}</p>
                                            </div>
                                        </div>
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
