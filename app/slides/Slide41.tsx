'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide41({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-xl border-l-8 border-purple-600"
                    >
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mr-6">
                                <i className="fas fa-video text-3xl text-purple-600"></i>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                                የህዝብ ተወካይ ወይም የስራ ኃላፊ ዲፕፌክ ቪዲዮ
                            </h2>
                        </div>

                        <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed font-sans">
                            <p>
                                በማህበራዊ ሚዲያ ላይ አንድ የመንግስት ባለስልጣን፣ የዩኒቨርሲቲ ፕሬዝዳንት ወይም የድርጅት ስራ አስኪያጅ ሲናገሩ የሚያሳይ ቪዲዮ በስፋት ይሰራጫል። ፊቱ፣ ድምጹ እና እንቅስቃሴው ትክክለኛ ስለሚመስል ብዙ ሰዎች ያምኑታል።
                            </p>
                            <p>
                                በኋላም ቪዲዮው በኤአይ (Deepfake) የተሰራ እና ሰውየው ያን ንግግር እንዳልተናገሩ ይረጋገጣል።
                            </p>

                            <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 text-purple-800 font-medium">
                                <i className="fas fa-robot mr-2"></i>
                                ዲፕፌክ የውሸት መረጃን ለማሰራጨት፣ ድንጋጤ ለመፍጠር ወይም እምነትን ለማጉደል ይጠቅማል።
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
