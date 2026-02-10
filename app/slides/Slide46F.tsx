'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide46F({ isActive }: { isActive: boolean }) {
    const tableData = [
        { tool: "DeepL Pro", pro: "Nuance & Flow: Highest accuracy for European/Asian idioms.", con: "Limited Reach: Fewer languages (approx 30+).", guide: "Use desktop app (Ctrl+C x2) for instant cables." },
        { tool: "Microsoft Translator", pro: "Scale & Reach: 130+ languages, full Office 365.", con: "Literalism: Can miss subtle diplomatic metaphors.", guide: "Use 'Presenter Mode' for community leaders in field." }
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
                            <i className="fas fa-clipboard-list mr-3 text-cyan-600"></i> Summary & Staff Checklist
                        </h2>

                        <div className="overflow-x-auto bg-white rounded-3xl shadow-xl mb-10 border border-slate-100">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-800 text-white">
                                        <th className="p-5 font-bold uppercase text-xs">Tool</th>
                                        <th className="p-5 font-bold uppercase text-xs">Pro (Strategic)</th>
                                        <th className="p-5 font-bold uppercase text-xs">Con (Risk)</th>
                                        <th className="p-5 font-bold uppercase text-xs">Guidance</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tableData.map((row, idx) => (
                                        <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                                            <td className="p-5 font-bold text-slate-800">{row.tool}</td>
                                            <td className="p-5 text-sm font-semibold text-emerald-700">{row.pro}</td>
                                            <td className="p-5 text-sm font-semibold text-rose-700">{row.con}</td>
                                            <td className="p-5 text-xs italic text-slate-600 leading-relaxed font-medium">{row.guide}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-amber-500 text-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition-transform">
                                <h4 className="font-bold mb-2 flex items-center"><i className="fas fa-exclamation-triangle mr-2"></i> False Cognates</h4>
                                <p className="text-xs opacity-90 leading-relaxed">Check words like 'actual' (Spanish vs English) in diplomatic contexts.</p>
                            </div>
                            <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition-transform">
                                <h4 className="font-bold mb-2 flex items-center"><i className="fas fa-server mr-2"></i> Data Residency</h4>
                                <p className="text-xs opacity-90 leading-relaxed">Use Pro/Azure to ensure sensitive texts are deleted immediately.</p>
                            </div>
                            <div className="bg-emerald-600 text-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition-transform">
                                <h4 className="font-bold mb-2 flex items-center"><i className="fas fa-image mr-2"></i> Visual Context</h4>
                                <p className="text-xs opacity-90 leading-relaxed">Use Image Translation for infographics to preserve alignment.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
