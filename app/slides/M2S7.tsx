'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M2S7({ isActive }: { isActive: boolean }) {
    const checklistItems = [
        { title: "False Cognate Check", text: "Manually audit words like \"Actual\" (English: current; Spanish: current, but often confused with real)." },
        { title: "Data Shredding", text: "In DeepL Pro/Azure settings, verify \"Store for training\" is OFF. Documents must be purged after translation." },
        { title: "Visual Alignment", text: "Use Image Translation for infographics to ensure text growth (e.g., German is 30% longer) doesn't break layout." },
        { title: "Formality Toggle", text: "Always verify the \"Formal/Informal\" switch is set to Formal before generating G2G cables." }
    ];

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-8">
                            Slide 7: Implementation Checklist: Sovereignty & Safety
                        </h2>

                        <div className="bg-white p-8 rounded-3xl shadow-2xl border-t-8 border-cyan-500 text-left">
                            <h3 className="text-2xl font-bold text-cyan-800 mb-8 flex items-center justify-center md:justify-start">
                                <i className="fas fa-tasks mr-3"></i> The Professional Translation Protocol
                            </h3>

                            <div className="space-y-8">
                                {checklistItems.map((item, index) => (
                                    <div key={index} className="flex items-start group">
                                        <div className="mr-6 mt-1 flex-shrink-0">
                                            <div className="w-8 h-8 border-2 border-cyan-500 rounded-lg flex items-center justify-center group-hover:bg-cyan-50 transition-colors">
                                                <div className="w-4 h-4 bg-cyan-500 rounded-sm"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-xl mb-1">{item.title}</h4>
                                            <p className="text-slate-600 text-lg leading-relaxed">{item.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
