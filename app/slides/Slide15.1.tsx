// app/presentation/slides/Slide15.1.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState } from 'react';

const opSecPoints = [
    {
        id: 1,
        title: "Need to Know Principle",
        icon: "fa-user-lock",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        description: "Grant access only to information essential for performing specific tasks."
    },
    {
        id: 2,
        title: "Environment Awareness",
        icon: "fa-eye",
        color: "text-orange-600",
        bgColor: "bg-orange-50",
        description: "Be aware of your surroundings when discussing sensitive information or using devices."
    },
    {
        id: 3,
        title: "Device Security",
        icon: "fa-mobile-alt",
        color: "text-green-600",
        bgColor: "bg-green-50",
        description: "Physical control of devices. Never leave unlocked devices unattended."
    },
    {
        id: 4,
        title: "Information Handling",
        icon: "fa-file-shield",
        color: "text-red-600",
        bgColor: "bg-red-50",
        description: "Proper classification, storage, and disposal of sensitive documents and data."
    }
];

export default function Slide15_1({ isActive }: { isActive: boolean }) {
    const [activePoint, setActivePoint] = useState<number | null>(null);

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
            }`}>
            <div className="h-full flex flex-col bg-gradient-to-br from-white to-gray-50">
                <SlideHeader />

                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center">
                    <div className="max-w-6xl mx-auto w-full">
                        {/* Title */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={isActive ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5 }}
                            className="text-center mb-12"
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4">
                                Operational Security (OpSec) Basics
                            </h2>
                            <p className="text-xl text-gray-600">
                                Protecting critical information from adversaries
                            </p>
                        </motion.div>

                        {/* Content Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {opSecPoints.map((point, index) => (
                                <motion.div
                                    key={point.id}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                    animate={isActive ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.5, delay: index * 0.15 }}
                                    onMouseEnter={() => setActivePoint(point.id)}
                                    onMouseLeave={() => setActivePoint(null)}
                                    className={`p-6 rounded-xl shadow-lg border-l-4 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer bg-white ${activePoint === point.id ? 'shadow-2xl ring-2 ring-opacity-50' : ''
                                        }`}
                                    style={{ borderColor: point.color.replace('text-', '#').replace('-600', '') }}
                                // Note: The border color logic above is a simplification, relying on standard tailwind colors or we can use specific hex if needed.
                                // For better reliability with Tailwind classes:
                                >
                                    <div className="flex items-start space-x-4">
                                        <div className={`p-4 rounded-full ${point.bgColor} ${point.color} text-3xl flex-shrink-0`}>
                                            <i className={`fas ${point.icon}`}></i>
                                        </div>
                                        <div>
                                            <h3 className={`text-2xl font-bold mb-2 ${point.color}`}>{point.title}</h3>
                                            <p className="text-gray-700 text-lg leading-relaxed">
                                                {point.description}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Bottom Insight */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={isActive ? { opacity: 1 } : {}}
                            transition={{ delay: 1 }}
                            className="mt-12 text-center"
                        >
                            <div className="inline-block bg-blue-100 text-blue-800 px-6 py-3 rounded-full font-semibold text-lg">
                                <i className="fas fa-info-circle mr-2"></i>
                                OpSec is a process, not a product. It requires constant vigilance.
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>
        </div>
    );
}
