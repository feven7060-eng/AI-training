'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide25({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-xl border-l-8 border-red-500"
                    >
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mr-6">
                                <i className="fas fa-envelope-open-text text-3xl text-red-600"></i>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                                ማስገር (Phishing) - የውሸት መልእክት
                            </h2>
                        </div>

                        <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed font-sans">
                            <p>
                                አለም ከባንክ ወይም ከመንግስት መስሪያ ቤት የመጣ የሚመስል መልእክት በኢሜይል ወይም በቴሌግራም ይደርሳታል። መልእክቱ መረጃዋን ካላረጋገጠች ሂሳቧ እንደሚዘጋ ይገልጻል። ማስፈንጠሪያ (Link) በመላክ የመግቢያ መረጃዋን እንድትሞላ ይጠይቃታል።
                            </p>
                            <p>
                                መልእክቱ ትክክለኛ መስሏት ማስፈንጠሪያውን ተጭና መረጃዋን ትሰጣለች። በኋላ ግን ሂሳቧ ያለፈቃድ ተከፍቶ ገንዘብ ወይም መረጃ ይወሰድባታል።
                            </p>
                            <div className="bg-red-50 p-4 rounded-lg border border-red-100 text-red-800 font-medium">
                                <i className="fas fa-exclamation-circle mr-2"></i>
                                ይህ የሚሆነው አጥቂዎች ታማኝ ድርጅት በመምሰል ሰዎችን በማታለል መረጃ እንዲሰጡ ስለሚያደርጉ ነው።
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
