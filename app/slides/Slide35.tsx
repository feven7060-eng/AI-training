'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide35({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-xl border-l-8 border-gray-600"
                    >
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mr-6">
                                <i className="fas fa-mobile-alt text-3xl text-gray-600"></i>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                                ስልክ ሲጠፋ የይለፍ ቃል አለመቀየር
                            </h2>
                        </div>

                        <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed font-sans">
                            <p>
                                ከበደ ሞባይል ስልኩ ይጠፋበታል። ኢሜይሉ እና አንዳንድ አፕሊኬሽኖች ስልኩ ላይ ቀድመው ገብተው (Log in ብለው) ነበር። ስልኩ ስለማይገኝ የይለፍ ቃሎቹን መቀየር አያስፈልግም ብሎ ወሰነ።
                            </p>
                            <p>
                                በኋላ ላይ አንድ ሰው ስልኩን አግኝቶ መለያዎቹን ከፈተበት። የይለፍ ቃሎቹን በፍጥነት ቀይሮ ቢሆን ኖሮ ይህን ችግር ማስቀረት ይችል ነበር።
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
