// app/presentation/slides/Slide2.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const objectives = [
  {
    id: 1,
    number: "1",
    title: "AI Fundamentals",
    label: "Fundamentals",
    icon: "fas fa-brain",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    shortDesc: "How a model learns, and where it succeeds or fails",
    detailedDesc: "Build the vocabulary for the rest of the course: how an AI model learns from data, what it does well, and where it fails.",
    keyPoints: [
      "Explain how an AI model learns",
      "Follow the steps from data to deployment",
      "Describe what AI does well",
      "Recognise where AI fails"
    ],
    stats: "Five steps from data to deployment"
  },
  {
    id: 2,
    number: "2",
    title: "AI and Drone Technology",
    label: "Drones",
    icon: "fas fa-helicopter",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    shortDesc: "How AI senses, navigates and supports decisions in drones",
    detailedDesc: "Understand how AI fits inside a drone, how computer vision works, where AI-powered drones help, and how those systems can fail.",
    keyPoints: [
      "Describe how AI fits inside a drone system",
      "Explain computer vision and image recognition",
      "Give advantages of AI-powered drones",
      "Identify security and reliability challenges"
    ],
    stats: "Human judgment required (DoDD 3000.09)"
  },
  {
    id: 3,
    number: "3",
    title: "Advantages and Military Applications",
    label: "Advantages",
    icon: "fas fa-chart-line",
    color: "text-green-600",
    bgColor: "bg-green-50",
    shortDesc: "Where AI delivers speed, scale and insight",
    detailedDesc: "Explore the core advantages of AI with military and civilian examples.",
    keyPoints: [
      "Describe six core advantages of AI",
      "Give military and civilian examples",
      "Explain human-machine teaming",
      "Know when the benefits are real"
    ],
    stats: "Up to 40% energy saved (DeepMind, 2016)"
  },
  {
    id: 4,
    number: "4",
    title: "Artificial Intelligence Security",
    label: "Security",
    icon: "fas fa-robot",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    shortDesc: "AI vulnerabilities, threats and safe use",
    detailedDesc: "Explore how AI can fail or be attacked, and how to use LLMs safely.",
    keyPoints: [
      "Recognise hallucinations and bias",
      "Learn from real-world AI failures",
      "Prevent data leakage through AI tools",
      "Apply verification rules for AI outputs"
    ],
    stats: "Bias: 34.7% vs 0.8% error (Gender Shades)"
  },
  {
    id: 5,
    number: "5",
    title: "Deepfakes and Information Warfare",
    label: "Deepfakes",
    icon: "fas fa-skull-crossbones",
    color: "text-red-600",
    bgColor: "bg-red-50",
    shortDesc: "Deepfake and impersonation attacks",
    detailedDesc: "Understand how deepfakes are made, how they threaten security, and how to verify.",
    keyPoints: [
      "Explain how deepfake technology works",
      "Recognise real deepfake incidents",
      "Identify signs of manipulated media",
      "Apply out-of-band verification"
    ],
    stats: "People spot AI faces 48.2% of the time"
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
                AI technology, security and deepfake focus areas
              </p>
            </motion.div>

            {/* Numbered Navigation Buttons */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center gap-2 md:gap-4 mb-4 md:mb-6"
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
                    {objective.label}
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
                <span>Click numbers 1 to 5 to explore each objective</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}