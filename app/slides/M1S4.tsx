'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function M1S4({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'}`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />
                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-5xl w-full"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 text-center">
                            Slide 4: Azure OpenAI (Gov Cloud) – The Secure Vault
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-slate-700">
                                    <h3 className="text-xl font-bold text-slate-800 mb-2">How it Works</h3>
                                    <p className="text-slate-700">
                                        Provides a private "tenant" of OpenAI’s models. Your data is siloed within government-approved data centers; it is not used to train the global model and never leaves the protected environment.
                                    </p>
                                </div>

                                <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-lg">
                                    <h3 className="text-xl font-bold mb-2">Best Strategic Use</h3>
                                    <p className="text-slate-200">
                                        Drafting non-public internal memos, summarizing classified briefings, and sensitive strategy development.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-emerald-500">
                                    <h3 className="text-xl font-bold text-emerald-700 mb-4 flex items-center">
                                        <i className="fas fa-shield-alt mr-2 text-emerald-500"></i> Pros
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <span className="text-emerald-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Sovereign Privacy:</strong> Data residency is guaranteed within the "Gov Tenant."</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-emerald-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Enterprise Reliability:</strong> Highest uptime and integration with existing software.</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-orange-500">
                                    <h3 className="text-xl font-bold text-orange-700 mb-4 flex items-center">
                                        <i className="fas fa-clock mr-2 text-orange-500"></i> Cons
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <span className="text-orange-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Administrative Friction:</strong> Requires rigorous IT clearance and complex setup.</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-orange-600 mr-2">•</span>
                                            <span className="text-slate-700"><strong>Update Lag:</strong> Features may arrive later than consumer versions due to vetting.</span>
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
