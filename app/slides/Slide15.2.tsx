// app/presentation/slides/Slide15.2.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState } from 'react';

const hygieneHabits = [
    {
        id: 1,
        title: "Software Updates",
        icon: "fa-rotate",
        color: "text-blue-600",
        desc: "Keep OS and apps updated to patch vulnerabilities."
    },
    {
        id: 2,
        title: "Data Backups",
        icon: "fa-database",
        color: "text-green-600",
        desc: "Regular 3-2-1 backup strategy for critical data."
    },
    {
        id: 3,
        title: "Lock Your Screen",
        icon: "fa-desktop",
        color: "text-red-600",
        desc: "Always lock device when stepping away (Win+L / Cmd+Ctrl+Q)."
    },
    {
        id: 4,
        title: "Clean Desk Policy",
        icon: "fa-eraser",
        color: "text-orange-600",
        desc: "No sensitive papers or passwords left on desks."
    }
];

export default function Slide15_2({ isActive }: { isActive: boolean }) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
            }`}>
            <div className="h-full flex flex-col bg-gradient-to-b from-blue-50 to-white">
                <SlideHeader />

                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col items-center justify-center">
                    <div className="max-w-6xl w-full">
                        {/* Title */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isActive ? { opacity: 1, scale: 1 } : {}}
                            className="text-center mb-16"
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
                                Cyber Hygiene Basics
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                Daily habits that maintain the health and security of your digital life.
                            </p>
                        </motion.div>

                        {/* Circular Grid Layout */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {hygieneHabits.map((habit, index) => (
                                <motion.div
                                    key={habit.id}
                                    initial={{ opacity: 0, y: 50 }}
                                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: index * 0.15 }}
                                    onMouseEnter={() => setHoveredIndex(index)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 flex flex-col items-center text-center transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                                >
                                    <div className={`w-20 h-20 rounded-full flex items-center justify-center bg-gray-50 mb-6 transition-colors duration-300 ${hoveredIndex === index ? 'bg-blue-100' : ''
                                        }`}>
                                        <i className={`fas ${habit.icon} text-4xl ${habit.color}`}></i>
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                                        {habit.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {habit.desc}
                                    </p>

                                    <motion.div
                                        className="mt-4 w-12 h-1 bg-gray-200 rounded"
                                        animate={hoveredIndex === index ? { width: "50%", backgroundColor: "#3b82f6" } : {}}
                                    />
                                </motion.div>
                            ))}
                        </div>

                        {/* Call to Action */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={isActive ? { opacity: 1 } : {}}
                            transition={{ delay: 1 }}
                            className="mt-16 text-center"
                        >
                            <p className="text-lg font-medium text-gray-500 italic">
                                "Security is not a one-time event, but a continuous practice."
                            </p>
                        </motion.div>

                    </div>
                </div>
            </div>
        </div>
    );
}
