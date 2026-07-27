// app/presentation/slides/Slide2.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const objectives = [
  {
    id: 1,
    number: "1",
    title: "Social Engineering Threats",
    icon: "fas fa-user-secret",
    color: "text-green-600",
    bgColor: "bg-green-50",
    shortDesc: "Human manipulation techniques exploiting psychology",
    detailedDesc: "Understand how attackers exploit human psychology through social engineering tactics and learn defense strategies.",
    keyPoints: [
      "Identify common social engineering tactics",
      "Recognize psychological triggers used by attackers",
      "Implement effective security measures",
      "Establish verification procedures for sensitive requests"
    ],
    stats: "91% of cyber attacks start with social engineering"
  },
  {
    id: 2,
    number: "2",
    title: "Password Security",
    icon: "fas fa-lock",
    color: "text-red-600",
    bgColor: "bg-red-50",
    shortDesc: "Password vulnerabilities and protection strategies",
    detailedDesc: "Understand how password vulnerabilities are exploited and learn effective protection strategies.",
    keyPoints: [
      "Recognize weak and reused password patterns",
      "Apply strong password creation best practices",
      "Promote multi-factor authentication (MFA)",
      "Enforce organization-wide password policies"
    ],
    stats: "81% of cyber attacks include exploiting weak passwords"
  },
  {
    id: 3,
    number: "3",
    title: "Artificial Intelligence Security",
    icon: "fas fa-robot",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    shortDesc: "AI security and Leadership decision-makings",
    detailedDesc: "Explore how AI can endanger and empower leadership decision-making in cybersecurity contexts.",
    keyPoints: [
      "Risk of AI-driven misinformation",
      "Risk of AI-driven decision-making",
      "Implementing AI security frameworks",
      "Establishing verification protocols for AI outputs"
    ],
    stats: "AI can improve decision accuracy by 40%"
  },
  {
    id: 4,
    number: "4",
    title: "Dark Side of AI",
    icon: "fas fa-skull-crossbones",
    color: "text-red-600",
    bgColor: "bg-red-50",
    shortDesc: "Deepfake and Impersonation Attacks",
    detailedDesc: "Delve into the dark side of AI, focusing on deepfake technology and impersonation attacks that threaten cybersecurity.",
    keyPoints: [
      "Deepfake generation techniques",
      "Impersonation attack methods",
      "Implementing detection tools",
      "Raising awareness and training"
    ],
    stats: "AI-powered attacks have increased by 300% since 2020"
  }
];

export default function Slide2Three({ isActive }: { isActive: boolean }) {
  const [selectedObjective, setSelectedObjective] = useState<number | null>(3);

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-blue-50/20">
        <SlideHeader />
        
        <div className="flex-1 px-4 md:px-8 py-4 md:py-6">
          <div className="max-w-6xl mx-auto h-full flex flex-col justify-center">
            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-4 md:mb-6"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700 mb-3 md:mb-4">
                Objectives
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-700">
                Critical Cybersecurity and AI focus areas for executive leadership
              </p>
            </motion.div>

            {/* Numbered Navigation Buttons */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center space-x-4 md:space-x-8 mb-4 md:mb-6"
            >
              {objectives.map((objective) => (
                <motion.button
                  key={objective.id}
                  onClick={() => setSelectedObjective(objective.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center justify-center transition-all duration-300 ${
                    selectedObjective === objective.id ? 'scale-110' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-3 border-4 ${
                    selectedObjective === objective.id 
                      ? 'border-blue-500 bg-white shadow-xl' 
                      : 'border-gray-300 bg-white'
                  }`}>
                    <span className={`text-2xl md:text-3xl font-bold ${
                      selectedObjective === objective.id ? 'text-blue-600' : 'text-gray-600'
                    }`}>
                      {objective.number}
                    </span>
                  </div>
                  <span className={`text-sm md:text-base font-semibold ${
                    selectedObjective === objective.id ? 'text-blue-600' : 'text-gray-600'
                  }`}>
                    {objective.title.split(' ')[0]}
                  </span>
                </motion.button>
              ))}
            </motion.div>

            {/* Detailed Objective Display */}
            <AnimatePresence mode="wait">
              {selectedObjective && (
                <motion.div
                  key={selectedObjective}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200"
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-5 mb-6 md:mb-8">
                    {/* Left: Icon and Title */}
                    <div className="flex items-center space-x-4 md:space-x-6">
                      <div className={`p-4 md:p-5 rounded-xl ${objectives[selectedObjective - 1].bgColor}`}>
                        <i className={`${objectives[selectedObjective - 1].icon} text-4xl md:text-5xl ${objectives[selectedObjective - 1].color}`}></i>
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-blue-700 mb-2">
                          {objectives[selectedObjective - 1].title}
                        </h3>
                        <p className="text-lg text-gray-600">
                          {objectives[selectedObjective - 1].shortDesc}
                        </p>
                      </div>
                    </div>
                    
                    {/* Right: Stats */}
                    <div className="ml-auto">
                      <div className="bg-gradient-to-r from-blue-50 to-red-50 px-4 py-2 rounded-lg border border-blue-200">
                        <p className="text-sm md:text-base font-semibold text-blue-700">
                          <i className="fas fa-chart-line mr-2"></i>
                          {objectives[selectedObjective - 1].stats}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Detailed Description */}
                  <div className="mb-6 md:mb-8">
                    <h4 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                      <i className="fas fa-info-circle text-blue-600 mr-2"></i>
                      Detailed Objective
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {objectives[selectedObjective - 1].detailedDesc}
                    </p>
                  </div>
                  
                  {/* Key Points */}
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <i className="fas fa-key text-orange-600 mr-2"></i>
                      Key Focus Areas
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {objectives[selectedObjective - 1].keyPoints.map((point, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="flex items-start"
                        >
                          <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1 mr-3">
                            <i className="fas fa-check text-xs"></i>
                          </div>
                          <span className="text-gray-700">{point}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Instructions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-center"
            >
              <div className="inline-flex items-center text-sm text-gray-500 bg-gray-50 px-4 py-2 rounded-full">
                <i className="fas fa-mouse-pointer mr-2"></i>
                <span>Click numbers 1, 2, or 3 to explore each objective</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}