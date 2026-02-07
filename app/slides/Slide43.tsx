'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide43({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="max-w-4xl w-full bg-white p-8 rounded-2xl shadow-xl border-l-8 border-indigo-600"
                    >
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mr-6">
                                <i className="fas fa-microphone-alt text-3xl text-indigo-600"></i>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                                የዲፕፌክ የድምጽ መልእክት
                            </h2>
                        </div>

                        <div className="space-y-6 text-lg md:text-xl text-slate-700 leading-relaxed font-sans">
                            <p>
                                አንድ ሰራተኛ ከአለቃው የሚመስል የድምጽ መልእክት በስልክ ወይም በቴሌግራም ይደርሰዋል። መልእክቱ በአስቸኳይ ገንዘብ እንዲልክ ወይም ሚስጥራዊ መረጃ እንዲሰጥ ያዛል።
                            </p>
                            <p>
                                ድምጹ ትክክለኛ ይመስላል፣ ነገር ግን በዲፕፌክ ቴክኖሎጂ የተሰራ ድምጽ ነው።
                            </p>

                            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100 text-indigo-800 font-medium">
                                <i className="fas fa-exclamation-triangle mr-2"></i>
                                ይህ ጥቃት ውጤታማ የሚሆነው ስልጣንን እና አጣዳፊነትን ተጠቅሞ ሰዎችን ስለሚያስጨንቅ ነው።
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
