// app/presentation/slides/Slide2.2A.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState } from 'react';

const hackerTypes = [
    {
        id: 1,
        name: "Black Hat",
        icon: "fas fa-user-secret",
        color: "text-gray-900",
        bgColor: "bg-gray-100",
        description: "Malicious hackers who violate computer security for personal gain or malice.",
        traits: ["Illegal motives", "Destructive", "Data theft"]
    },
    {
        id: 2,
        name: "White Hat",
        icon: "fas fa-user-shield",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        description: "Ethical hackers who use their skills to improve security and find vulnerabilities.",
        traits: ["Legal & Authorized", "Defensive", "Security audits"]
    },
    {
        id: 3,
        name: "Gray Hat",
        icon: "fas fa-user-ninja",
        color: "text-gray-500",
        bgColor: "bg-gray-50",
        description: "Hackers who may violate laws but usually without malicious intent.",
        traits: ["Moral ambiguity", "Unsolicited help", "Bounty seekers"]
    },
    {
        id: 4,
        name: "Script Kiddies",
        icon: "fas fa-baby",
        color: "text-orange-500",
        bgColor: "bg-orange-50",
        description: "Inexperienced hackers who use existing scripts and tools developed by others.",
        traits: ["Limited skills", "High volume", "Low sophistication"]
    },
    {
        id: 5,
        name: "Hacktivists",
        icon: "fas fa-fist-raised",
        color: "text-red-600",
        bgColor: "bg-red-50",
        description: "Hackers who use their skills to promote a social or political agenda.",
        traits: ["Ideological", "Publicity-focused", "Web defacement"]
    },
    {
        id: 6,
        name: "State-Sponsored",
        icon: "fas fa-flag",
        color: "text-purple-600",
        bgColor: "bg-purple-50",
        description: "Highly sophisticated hackers employed by governments for espionage.",
        traits: ["Unlimited budget", "Advanced techniques", "Strategic targets"]
    },
    {
        id: 7,
        name: "Insiders",
        icon: "fas fa-user-tie",
        color: "text-amber-600",
        bgColor: "bg-amber-50",
        description: "Employees or contractors who use their authorized access to cause harm.",
        traits: ["Internal access", "Broken trust", "Hard to detect"]
    }
];

export default function Slide2_2A({ isActive }: { isActive: boolean }) {
    const [selected, setSelected] = useState<number | null>(null);

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
            }`}>
            <div className="h-full flex flex-col">
                <SlideHeader />

                <div className="flex-1 px-8 py-10 flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="text-center mb-10"
                    >
                        <h2 className="text-4xl font-bold text-blue-900 mb-2">Hackers Category</h2>
                        <p className="text-xl text-gray-600">The diverse spectrum of actors in the cyber world</p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 w-full max-w-7xl">
                        {hackerTypes.map((hacker, index) => (
                            <motion.div
                                key={hacker.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={isActive ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10 }}
                                onClick={() => setSelected(selected === hacker.id ? null : hacker.id)}
                                className={`cursor-pointer group p-6 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center ${selected === hacker.id
                                        ? `shadow-2xl scale-105 border-transparent ${hacker.bgColor}`
                                        : 'bg-white border-gray-100 hover:border-blue-200'
                                    }`}
                            >
                                <div className={`text-5xl mb-4 ${hacker.color} transition-transform group-hover:scale-110`}>
                                    <i className={hacker.icon}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-800 text-center mb-2">{hacker.name}</h3>

                                {selected === hacker.id && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="text-center"
                                    >
                                        <p className="text-sm text-gray-700 mb-3">{hacker.description}</p>
                                        <div className="flex flex-wrap justify-center gap-1">
                                            {hacker.traits.map(trait => (
                                                <span key={trait} className="px-2 py-0.5 bg-white/50 text-[10px] font-bold uppercase tracking-wider rounded border border-gray-200">
                                                    {trait}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    {!selected && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-12 text-blue-500 font-medium animate-pulse"
                        >
                            Click on a category to learn more
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
