'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide27({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-xl border-l-8 border-orange-500"
                    >
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mr-6">
                                <i className="fab fa-usb text-3xl text-orange-600"></i>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                                ማባበል (Baiting) - አጓጊ ነገር
                            </h2>
                        </div>

                        <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed font-sans">
                            <p>
                                በቢሮ ወይም በግቢ ውስጥ 'የደመወዝ ዝርዝር' ወይም 'የፈተና ውጤት' የሚል ጽሁፍ የተለጠፈበት ፍላሽ ዲስክ ተጥሎ ይገኛል። አንድ ሰው በጉጉት አንስቶ ኮምፒውተሩ ላይ ይሰካዋል።
                            </p>
                            <p>
                                ፍላሽ ዲስኩ ኮምፒውተሩን የሚጎዳ ቫይረስ ይይዛል።
                            </p>
                            <div className="bg-orange-50 p-4 rounded-lg border border-orange-100 text-orange-800 font-medium">
                                <i className="fas fa-exclamation-triangle mr-2"></i>
                                አጥቂዎች የሰዎችን ጉጉት በመጠቀም ይህን ጥቃት ይፈጽማሉ።
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
