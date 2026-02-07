'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide26({ isActive }: { isActive: boolean }) {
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
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
                            ማስገር (Phishing) - የውሸት መልእክት
                        </h2>

                        <div className="bg-white p-8 rounded-2xl shadow-xl border-t-8 border-blue-600">
                            <div className="flex items-center mb-6">
                                <i className="fas fa-comments text-4xl text-blue-600 mr-4"></i>
                                <h3 className="text-2xl font-bold text-slate-800">የውይይት ጥያቄዎች</h3>
                            </div>

                            <ul className="space-y-6">
                                {[
                                    "አለም ለምን ይህን መልእክት አመነች?",
                                    "ከመጫን ይልቅ ምን ማድረግ ነበረባት?",
                                    "ባንኮች ወይም የመንግስት መስሪያ ቤቶች እንደዚህ አይነት መረጃ ይጠይቃሉ?",
                                    "የውሸት መልእክት፣ ኢሜይል ወይም ድህረ ገጽ እንዴት መለየት ይቻላል?"
                                ].map((question, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={isActive ? { opacity: 1, x: 0 } : {}}
                                        transition={{ delay: idx * 0.2 }}
                                        className="flex items-start text-lg md:text-xl text-slate-700"
                                    >
                                        <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold mr-4 mt-1">
                                            {idx + 1}
                                        </span>
                                        <span>{question}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
