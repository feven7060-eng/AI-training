'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide48E({ isActive }: { isActive: boolean }) {
    const list = [
        { title: "Vibe Checks (Sentiment)", tool: "Brandwatch", detail: "How people feel.", color: "text-indigo-600" },
        { title: "Global News Coverage", tool: "Meltwater", detail: "What the world is reading.", color: "text-teal-600" },
        { title: "Counter-Propaganda", tool: "Blackbird.AI", detail: "Who is attacking the narrative.", color: "text-rose-600" }
    ];

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-black text-slate-800 mb-12 text-center tracking-tighter">
                            Summary Guide for Staff
                        </h2>

                        <div className="bg-white rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden">
                            {list.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={isActive ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: idx * 0.1 }}
                                    className={`p-10 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors flex items-center`}
                                >
                                    <div className={`w-3 h-10 rounded-full mr-10 ${item.color.replace('text', 'bg')}`} />
                                    <div>
                                        <h4 className="text-2xl font-black text-slate-800 mb-1">{item.title}</h4>
                                        <p className="text-lg text-slate-500 font-bold">
                                            Use <span className={item.color}>{item.tool}</span>—{item.detail}
                                        </p>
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
