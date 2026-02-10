'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide46D({ isActive }: { isActive: boolean }) {
    const steps = [
        { title: "Translate", text: "English → Target (e.g., Arabic) using Microsoft Translator." },
        { title: "Back-Translate", text: "Target result back to English using a different AI (e.g., Gemini)." },
        { title: "Sentiment Check", text: "Check if the core sentiment matches. If not, refine the original." }
    ];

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
                        <div className="flex items-center mb-8 justify-center">
                            <span className="bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-bold mr-4 uppercase">Method</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Back-Translation Auditing</h2>
                        </div>

                        <p className="text-xl text-slate-600 text-center mb-10 max-w-2xl mx-auto">
                            The Goal: Rapid global deployment while avoiding <strong>"translation fails"</strong> or regional slang pitfalls.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -z-10" />

                            {steps.map((step, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-2xl shadow-xl border-t-4 border-purple-500 text-center">
                                    <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                                        {idx + 1}
                                    </div>
                                    <h4 className="font-bold text-slate-800 mb-2">{step.title}</h4>
                                    <p className="text-sm text-slate-600 leading-relaxed font-medium">{step.text}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
