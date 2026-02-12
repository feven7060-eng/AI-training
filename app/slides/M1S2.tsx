'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M1S2({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isActive ? { opacity: 1, x: 0 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
                            Slide 2: ChatGPT (GPT-5.2) – The Engine of Ideation
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-emerald-500">
                                    <h3 className="text-xl font-bold text-emerald-700 mb-2">How it Works</h3>
                                    <p className="text-slate-700">
                                        Uses a multi-modal transformer architecture optimized for speed and creative breadth. It predicts the most effective engagement patterns based on real-time internet trends and vast social datasets.
                                    </p>
                                </div>

                                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200">
                                    <h3 className="text-xl font-bold text-emerald-800 mb-2">Best Strategic Use</h3>
                                    <p className="text-emerald-900 font-semibold">
                                        Rapid brainstorming, social media engagement, and public-facing creative content.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-blue-500">
                                    <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center">
                                        <i className="fas fa-plus-circle mr-2 text-blue-500"></i> Pros
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <span className="text-blue-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Extreme Speed:</strong> Unmatched for rapid-fire responses during unfolding global events.</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-blue-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Versatility:</strong> Seamlessly switches between video scripts, tweets, and blog posts.</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-red-500">
                                    <h3 className="text-xl font-bold text-red-700 mb-4 flex items-center">
                                        <i className="fas fa-minus-circle mr-2 text-red-500"></i> Cons
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <span className="text-red-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>"Glittering Generalities":</strong> Tendency toward "PR-speak" that can lack policy depth.</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-red-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Tone Drift:</strong> May default to an overly enthusiastic "AI voice" without strict custom instructions.</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
