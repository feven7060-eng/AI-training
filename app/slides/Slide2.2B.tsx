// app/presentation/slides/Slide2.2B.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const categories = [
    {
        id: 'app',
        title: "Application (Malware)",
        icon: "fas fa-bug",
        color: "text-red-600",
        bgColor: "bg-red-100",
        borderColor: "border-red-200",
        items: [
            { name: "Viruses", desc: "Self-replicating software that attaches to files" },
            { name: "Worms", desc: "Standalone malware that spreads across networks" },
            { name: "Trojans", desc: "Software that appears legitimate but is malicious" },
            { name: "Ransomware", desc: "Encrypts data and demands payment" },
            { name: "Keyloggers", desc: "Records every keystroke to steal passwords" },
            { name: "Spyware", desc: "Secretly monitors and collects user data" }
        ]
    },
    {
        id: 'human',
        title: "Human Factors",
        icon: "fas fa-users-cog",
        color: "text-blue-600",
        bgColor: "bg-blue-100",
        borderColor: "border-blue-200",
        items: [
            { name: "Insider", desc: "Malicious or negligent acts by employees" },
            { name: "Outsider", desc: "Direct attacks from external hackers" },
            { name: "Partial", desc: "Collaborations between insiders and outsiders" }
        ]
    },
    {
        id: 'natural',
        title: "Natural Threats",
        icon: "fas fa-cloud-showers-heavy",
        color: "text-emerald-600",
        bgColor: "bg-emerald-100",
        borderColor: "border-emerald-200",
        items: [
            { name: "Geological", desc: "Earthquakes, landslides, and volcanoes" },
            { name: "Meteorological", desc: "Floods, hurricanes, and extreme weather" },
            { name: "Biological", desc: "Pandemics or infestations affecting operations" }
        ]
    }
];

export default function Slide2_2B({ isActive }: { isActive: boolean }) {
    const [activeTab, setActiveTab] = useState(categories[0].id);

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
            }`}>
            <div className="h-full flex flex-col">
                <SlideHeader />

                <div className="flex-1 px-8 py-10 max-w-6xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="text-center mb-10"
                    >
                        <h2 className="text-4xl font-extrabold text-blue-950 mb-4">Cyber Attack Categories</h2>
                        <div className="h-1.5 w-32 bg-orange-500 mx-auto rounded-full"></div>
                    </motion.div>

                    {/* Navigation Tabs */}
                    <div className="flex justify-center space-x-4 mb-12">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveTab(cat.id)}
                                className={`flex items-center space-x-3 px-8 py-4 rounded-xl font-bold transition-all duration-300 ${activeTab === cat.id
                                        ? `shadow-xl ${cat.bgColor} ${cat.color} ${cat.borderColor} border-2`
                                        : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'
                                    }`}
                            >
                                <i className={`${cat.icon} text-2xl`}></i>
                                <span className="text-lg">{cat.id === 'app' ? 'Application' : cat.id === 'human' ? 'Human' : 'Natural'}</span>
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="relative min-h-[400px]">
                        <AnimatePresence mode="wait">
                            {categories.map((cat) => cat.id === activeTab && (
                                <motion.div
                                    key={cat.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.4 }}
                                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                >
                                    <div className="flex flex-col justify-center">
                                        <div className={`w-20 h-20 rounded-2xl ${cat.bgColor} flex items-center justify-center mb-6`}>
                                            <i className={`${cat.icon} text-4xl ${cat.color}`}></i>
                                        </div>
                                        <h3 className={`text-3xl font-black mb-4 ${cat.color}`}>{cat.title}</h3>
                                        <p className="text-lg text-gray-600 leading-relaxed">
                                            Classification of threats based on their origin and nature, allowing for targeted defense strategies.
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        {cat.items.map((item, idx) => (
                                            <motion.div
                                                key={item.name}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.1 }}
                                                className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-start space-x-4"
                                            >
                                                <div className={`mt-1 h-3 w-3 rounded-full flex-shrink-0 ${cat.id === 'app' ? 'bg-red-400' : cat.id === 'human' ? 'bg-blue-400' : 'bg-emerald-400'}`}></div>
                                                <div>
                                                    <h4 className="font-bold text-gray-900 text-lg mb-1">{item.name}</h4>
                                                    <p className="text-gray-600 text-sm">{item.desc}</p>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}
