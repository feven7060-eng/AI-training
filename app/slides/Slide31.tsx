'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide31({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-xl border-l-8 border-yellow-500"
                    >
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mr-6">
                                <i className="fas fa-key text-3xl text-yellow-600"></i>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                                አንድ የይለፍ ቃል ለሁሉም መለያዎች መጠቀም
                            </h2>
                        </div>

                        <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed font-sans">
                            <p>
                                አቤል ለኢሜይሉ፣ ለማህበራዊ ሚዲያው፣ ለቴሌብሩ እና ለስራ ቦታው ሲስተም አንድ አይነት የይለፍ ቃል ይጠቀማል። ይህን የሚያደርገው ብዙ የይለፍ ቃላትን እንዳይረሳ ፈርቶ ነው። አንድ ቀን አንዱ መለያው ፓስወርዱ ተሰርቆ ይከፈትበታል። ወዲያውኑ ሌሎች መለያዎቹም ላይ ችግር መፈጠር ይጀምራል።
                            </p>
                            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 text-yellow-800 font-medium">
                                <i className="fas fa-exclamation-circle mr-2"></i>
                                ይህ የሚሆነው አንድ የይለፍ ቃል ሲታወቅ፣ ያን የይለፍ ቃል የሚጠቀሙ ሁሉም መለያዎች አደጋ ላይ ስለሚወድቁ ነው።
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
