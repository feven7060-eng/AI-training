'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide29({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-xl border-l-8 border-purple-500"
                    >
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mr-6">
                                <i className="fas fa-door-open text-3xl text-purple-600"></i>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                                ተከትሎ መግባት (Tailgating) - ወደ ተከለከለ ቦታ
                            </h2>
                        </div>

                        <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed font-sans">
                            <p>
                                በቢሮ ወይም በመኖሪያ ህንጻ፣ አንድ ያልታወቀ ሰው 'መታወቂያ ረስቻለሁ' በማለት ሰራተኞችን ተከትሎ ወደ ውስጥ ይገባል። ሰራተኛውም በትህትና ያስገባዋል።
                            </p>
                            <p>
                                ሰውየው ወደማይፈቀድለት ቦታ ወይም ሲስተም ይገባል። ይህ የሚሆነው አጥቂዎች ትህትናን እንደ ክፍተት ስለሚጠቀሙበት ነው።
                            </p>
                            <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 text-purple-800 font-medium">
                                <i className="fas fa-user-secret mr-2"></i>
                                ትህትና ጥሩ ቢሆንም ከጥንቃቄ ጋር መሆን አለበት።
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
