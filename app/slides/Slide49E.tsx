'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide49E({ isActive }: { isActive: boolean }) {
    const tableData = [
        { tool: "ChatGPT (Secure)", pro: "Speed: Multiple version drafts in seconds.", con: "Factual Drift: May hallucinate if facts not strict.", guide: "Always paste verified facts. Never ask to 'guess'." },
        { tool: "Hootsuite Insights", pro: "Early Warning: Catches misinformation early.", con: "Data Overload: Can lead to analysis paralysis.", guide: "Use 'Saved Replies' for common AI-identified questions." }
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
                        <h2 className="text-2xl font-black text-slate-800 mb-8 uppercase tracking-widest text-center">
                            Pros, Cons & Guidance (Crisis Edition)
                        </h2>

                        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-50">
                            <table className="w-full text-left">
                                <thead className="bg-slate-900 text-white">
                                    <tr>
                                        <th className="p-6 font-black uppercase text-[10px] tracking-[0.3em]">Tool</th>
                                        <th className="p-6 font-black uppercase text-[10px] tracking-[0.3em]">Pro (Crisis)</th>
                                        <th className="p-6 font-black uppercase text-[10px] tracking-[0.3em]">Con (Risk)</th>
                                        <th className="p-6 font-black uppercase text-[10px] tracking-[0.3em]">Guide to Using</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tableData.map((row, idx) => (
                                        <tr key={idx} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                                            <td className="p-6 font-black text-slate-800 text-xl italic">{row.tool}</td>
                                            <td className="p-6 text-sm font-black text-orange-600">{row.pro}</td>
                                            <td className="p-6 text-sm font-black text-rose-600">{row.con}</td>
                                            <td className="p-6 text-xs text-slate-500 font-bold leading-relaxed">{row.guide}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
