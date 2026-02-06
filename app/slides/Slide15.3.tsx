// app/presentation/slides/Slide15.3.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState } from 'react';

const manipulationTactics = [
    {
        id: 1,
        title: "Disinformation",
        icon: "fa-newspaper",
        color: "text-red-600",
        desc: "Deliberate creation/sharing of false information to deceive."
    },
    {
        id: 2,
        title: "Fake Accounts",
        icon: "fa-users-slash",
        color: "text-gray-700",
        desc: "Bots and trolls amplifying divisive content or scams."
    },
    {
        id: 3,
        title: "Influence Ops",
        icon: "fa-bullhorn",
        color: "text-purple-600",
        desc: "Coordinated campaigns to manipulate public opinion."
    },
    {
        id: 4,
        title: "Algorithmic Gaming",
        icon: "fa-chess",
        color: "text-blue-600",
        desc: "Exploiting system rules to boost harmful content visibility."
    }
];

export default function Slide15_3({ isActive }: { isActive: boolean }) {

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
            }`}>
            <div className="h-full flex flex-col bg-slate-50">
                <SlideHeader />

                <div className="flex-1 px-4 md:px-8 py-8 flex flex-col justify-center items-center">

                    <motion.div
                        initial={{ opacity: 0, y: -30 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">
                            Platform Manipulation
                        </h2>
                        <p className="text-xl text-slate-600">
                            Understanding how digital platforms are weaponized
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full">
                        {manipulationTactics.map((tactic, index) => (
                            <motion.div
                                key={tactic.id}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                animate={isActive ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: index * 0.2 }}
                                className="bg-white p-8 rounded-xl shadow-lg border-l-8 border-slate-200 hover:border-slate-400 transition-all group"
                            >
                                <div className="flex items-center mb-4">
                                    <i className={`fas ${tactic.icon} text-3xl mr-4 ${tactic.color} group-hover:scale-110 transition-transform`}></i>
                                    <h3 className="text-2xl font-bold text-slate-800">{tactic.title}</h3>
                                </div>
                                <p className="text-lg text-slate-600">{tactic.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isActive ? { opacity: 1 } : {}}
                        transition={{ delay: 1.2 }}
                        className="mt-12 bg-red-50 border border-red-200 text-red-800 px-8 py-4 rounded-lg shadow-sm"
                    >
                        <div className="flex items-center font-bold text-xl">
                            <i className="fas fa-exclamation-triangle mr-3"></i>
                            Defense: Critic Think & Verify Sources
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
