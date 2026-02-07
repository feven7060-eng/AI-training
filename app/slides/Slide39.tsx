'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide39({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center overflow-y-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-5xl w-full bg-white p-8 rounded-2xl shadow-xl border-l-8 border-blue-600 my-auto"
                    >
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                                <i className="fas fa-robot text-3xl text-blue-600"></i>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                                ኤአይ (AI) እና ሚስጥራዊ መረጃን ማጋለጥ
                            </h2>
                        </div>

                        <div className="space-y-4 text-base md:text-lg text-slate-700 leading-relaxed font-sans">
                            <p>
                                ሰላም አዲስ አበባ ውስጥ በምትገኝ ትንሽ ድርጅት ውስጥ ትሰራለች። አንድ ቀን ከሰዓት የስራ ሪፖርት በአስቸኳይ ማቅረብ ነበረባት። ጊዜ ለመቆጠብ፣ ነጻ የሆነ የኤአይ (AI) ድህረ ገጽ ተጠቅማ ሪፖርቱን ለማዘጋጀት ወሰነች። ሪፖርቱ ውስጡ የሰራተኞች ስም፣ ስልክ ቁጥር እና ሌሎች ሚስጥራዊ መረጃዎችን ይዞ ነበር።
                            </p>
                            <p>
                                ኤአዩ ቆንጆ ሪፖርት አዘጋጀላት፣ እሷም ለኃላፊዋ ላከች። ነገር ግን ከቀናት በኋላ ኃላፊዋ ሚስጥራዊ መረጃው ለኤአይ ድርጅቱ መጋለጡን አወቁ። ይህ ነጻ ድህረ ገጽ የመረጃ ደህንነት ዋስትና አልነበረውም። ይህም ለድርጅቱ ትልቅ የደህንነት ስጋት ፈጠረ።
                            </p>

                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-blue-800 font-medium text-sm md:text-base">
                                <i className="fas fa-shield-alt mr-2"></i>
                                ሰላም በዚህ ስህተት ለወደፊቱ ማንኛውንም ሚስጥራዊ መረጃ ለነጻ ኤአይ መስጠት እንደሌለባት ተማረች።
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
