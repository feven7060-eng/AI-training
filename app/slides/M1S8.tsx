'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M1S8({ isActive }: { isActive: boolean }) {
    const checklistItems = [
        { title: "Fact Verification", text: "Treat AI as a \"confident intern.\" Always manually verify dates, treaty names, and statistics against the Official Registry." },
        { title: "Bias Audit", text: "Explicitly prompt the AI: \"Identify any Eurocentric or Western-centric assumptions in this draft that might alienate a Global South audience.\"" },
        { title: "Data Tiering", text: "Ensure no Sensitive Compartmented Information (SCI) is entered into Free/Paid consumer tiers. Use Azure Gov Cloud for all non-public drafting." },
        { title: "Human-in-the-Loop (HITL)", text: "No document leaves the office without a \"Human Sign-off.\" AI handles the prose; the Diplomat handles the intent." },
        { title: "Watermarking Disclosure", text: "In accordance with 2026 transparency standards, log all AI-augmented public releases in the internal departmental registry." }
    ];

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-8">
                            Slide 8: Implementation Checklist: Security & Integrity
                        </h2>

                        <div className="bg-white p-8 rounded-3xl shadow-2xl border-t-8 border-orange-500 text-left">
                            <h3 className="text-2xl font-bold text-orange-700 mb-8 flex items-center justify-center md:justify-start">
                                <i className="fas fa-shield-alt mr-3"></i> The Diplomatic Safeguard Protocol
                            </h3>

                            <div className="space-y-6">
                                {checklistItems.map((item, index) => (
                                    <div key={index} className="flex items-start">
                                        <div className="mr-4 mt-1">
                                            <div className="w-6 h-6 border-2 border-orange-500 rounded flex items-center justify-center">
                                                <div className="w-3 h-3 bg-orange-500 rounded-sm"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800 text-lg">{item.title}</h4>
                                            <p className="text-slate-600">{item.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
