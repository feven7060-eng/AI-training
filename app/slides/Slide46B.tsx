'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide46B({ isActive }: { isActive: boolean }) {
    const tools = [
        {
            name: "DeepL",
            tier: "Free / Pro (~$9/mo)",
            case: "High-Stakes Documentation: Treaties, official communiqués, and policy white papers.",
            icon: "fas fa-file-contract",
            color: "text-blue-900",
            bg: "bg-blue-50"
        },
        {
            name: "Microsoft Translator",
            tier: "Free / Azure (API)",
            case: "Real-Time Connectivity: Multilateral meetings, mission chats, and field interpretation.",
            icon: "fas fa-users-cog",
            color: "text-indigo-600",
            bg: "bg-indigo-50"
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
                        <h2 className="text-3xl font-bold text-slate-800 mb-10 text-center">
                            1. Tool-Specific Deployment Strategy
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {tools.map((tool, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
                                    animate={isActive ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: idx * 0.2 }}
                                    className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all"
                                >
                                    <div className={`${tool.bg} ${tool.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-3xl shadow-sm`}>
                                        <i className={tool.icon}></i>
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-800 mb-2">{tool.name}</h3>
                                    <p className="text-blue-600 font-bold text-sm mb-6 uppercase tracking-wider">{tool.tier}</p>
                                    <div className="h-1 w-20 bg-slate-100 mb-6 rounded-full" />
                                    <p className="text-slate-600 leading-relaxed font-bold">
                                        Strategic Case: <br />
                                        <span className="font-normal text-lg">{tool.case}</span>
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
