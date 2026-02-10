'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide45F({ isActive }: { isActive: boolean }) {
    const tableData = [
        { tool: "Claude (Opus 4.6)", pro: "Emotional Intelligence", con: "Slower Generation", guide: "Use 'Projects' for 20-year consistent voice." },
        { tool: "ChatGPT (GPT-5.2)", pro: "Extreme Speed", con: "PR vs. Policy Tone", guide: "Use 'Custom Instructions' for stiffness Level." },
        { tool: "Azure OpenAI", pro: "Sovereign Privacy", con: "Complex Setup", guide: "Use as 'Truth Machine' for non-public data." }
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
                        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                            <i className="fas fa-tasks mr-3 text-blue-600"></i> Summary Guidance (2026 Edition)
                        </h2>

                        <div className="overflow-hidden bg-white rounded-2xl shadow-xl mb-8 border border-slate-200">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-800 text-white">
                                        <th className="p-4 font-bold uppercase text-sm">Tool</th>
                                        <th className="p-4 font-bold uppercase text-sm">Pro (Strategic)</th>
                                        <th className="p-4 font-bold uppercase text-sm">Con (Risk)</th>
                                        <th className="p-4 font-bold uppercase text-sm">Guide to Using</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tableData.map((row, idx) => (
                                        <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                            <td className="p-4 font-bold text-slate-800">{row.tool}</td>
                                            <td className="p-4 text-emerald-600 font-medium text-sm">{row.pro}</td>
                                            <td className="p-4 text-rose-600 font-medium text-sm">{row.con}</td>
                                            <td className="p-4 text-slate-600 text-sm italic">{row.guide}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
                            <h3 className="font-bold flex items-center mb-4">
                                <i className="fas fa-check-double mr-2"></i> Implementation Checklist
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                                <div className="flex items-start">
                                    <i className="fas fa-search mr-2 mt-1"></i>
                                    <span><strong>Verify Facts:</strong> Hallucinations exist. Cross-reference databases.</span>
                                </div>
                                <div className="flex items-start">
                                    <i className="fas fa-filter mr-2 mt-1"></i>
                                    <span><strong>Audit Bias:</strong> Look for Eurocentric/Western-centric assumptions.</span>
                                </div>
                                <div className="flex items-start">
                                    <i className="fas fa-user-check mr-2 mt-1"></i>
                                    <span><strong>Human-in-the-Loop:</strong> Mandatory sign-off for all communiqués.</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
