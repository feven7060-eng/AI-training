// app/presentation/slides/Slide23.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const attackVectors = [
  {
    id: 1,
    title: "Voice Cloning (Vishing 2.0)",
    icon: "fa-phone-volume",
    color: "#d32f2f",
    description: "Real-time or recorded voice impersonation for phone fraud. Typically targets finance teams for urgent wire transfers or credential sharing.",
    statLabel: "Success Rate",
    statValue: "75%",
    statDetail: "when combined with social engineering",
    examples: ["CEO voice calls to accounting", "CFO urgent transfer requests", "IT credential reset requests"]
  },
  {
    id: 2,
    title: "Video Conferencing Attacks",
    icon: "fa-video",
    color: "#d32f2f",
    description: "Real-time deepfake injection into video calls. Used to authorize transactions, share sensitive information, or instruct teams to bypass protocols.",
    statLabel: "Detection Difficulty",
    statValue: "High",
    statDetail: "real-time rendering improves",
    examples: ["Board meeting impersonation", "Virtual authorization sessions", "Remote team instructions"]
  },
  {
    id: 3,
    title: "Pre-recorded Media",
    icon: "fa-file-video",
    color: "#f57c00",
    description: "Fake announcement videos for stock manipulation, crisis creation, or instructions sent via email/internal communications.",
    statLabel: "Scale",
    statValue: "Mass",
    statDetail: "distribution possible",
    examples: ["Fake earnings calls", "Crisis response videos", "Strategic announcement leaks"]
  },
  {
    id: 4,
    title: "Social Media Manipulation",
    icon: "fa-comment-dollar",
    color: "#f57c00",
    description: "Fake executive posts impacting stock prices, partnerships, or organizational reputation. Often combined with disinformation campaigns.",
    statLabel: "Response Time",
    statValue: "Critical",
    statDetail: "minutes matter",
    examples: ["Twitter account takeover", "LinkedIn fake announcements", "Stock market manipulation"]
  }
];

export default function Slide22({ isActive }: { isActive: boolean }) {
  const [activeVector, setActiveVector] = useState<number | null>(null);
  const [animateVectors, setAnimateVectors] = useState(false);

  // Trigger animations
  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => setAnimateVectors(true), 500);
      return () => {
        clearTimeout(timer);
        setAnimateVectors(false);
        setActiveVector(null);
      };
    }
  }, [isActive]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${!isActive? "dispay-none" : ""}`}
    >
      <div className="h-screen flex flex-col bg-white">
        <SlideHeader />
        
        <div className="flex-1 overflow-hidden px-4 md:px-8 py-4">
          <div className="mx-auto h-full flex flex-col">
            {/* Title */}
            <motion.div 
              initial={{ opacity: 0, y: -30 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.6,
                delay: 0.1,
                type: "spring",
                stiffness: 100
              }}
              className="text-center mb-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Deepfake Attack Vectors
              </h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={isActive ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl text-gray-600"
              >
                Specific methods and scenarios of AI-generated impersonation attacks
              </motion.p>
            </motion.div>

            {/* Main Content */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isActive ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex-1"
            >
              {/* Section Header */}
              <motion.div 
                className="text-center mb-8"
                initial={{ opacity: 0, y: -20 }}
                animate={isActive ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h3 className="text-2xl md:text-3xl font-bold text-blue-700 mb-3 flex items-center justify-center">
                  <motion.i 
                    className="fas fa-vector-square mr-3"
                    animate={isActive ? { 
                      scale: [1, 1.2, 1],
                      color: ["#0056b3", "#d32f2f", "#0056b3"],
                      transition: { duration: 2, repeat: Infinity, delay: 0.5 }
                    } : {}}
                  ></motion.i>
                  Primary Deepfake Attack Channels
                </h3>
              </motion.div>

              {/* Attack Vectors Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100%-100px)] overflow-hidden pr-2">
                {attackVectors.map((vector, index) => (
                  <motion.div
                    key={vector.id}
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={animateVectors ? { 
                      opacity: 1, 
                      y: 0, 
                      scale: 1,
                      transition: {
                        type: "spring",
                        stiffness: 100,
                        damping: 15,
                        delay: 0.5 + (index * 0.2)
                      }
                    } : {}}
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                      transition: { duration: 0.2 }
                    }}
                    onClick={() => setActiveVector(activeVector === index ? null : index)}
                    className={`flex items-start p-6 rounded-xl cursor-pointer transition-all border-2 ${
                      activeVector === index ? 'shadow-lg' : 'hover:shadow-md'
                    }`}
                    style={{ 
                      backgroundColor: `${vector.color}05`,
                      borderLeft: `8px solid ${vector.color}`,
                      borderColor: activeVector === index ? vector.color : '#e5e7eb'
                    }}
                  >
                    {/* Icon */}
                    <motion.div 
                      className="mr-6 flex-shrink-0"
                      animate={activeVector === index ? { 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                        transition: { duration: 0.5 }
                      } : {}}
                    >
                      <div 
                        className="w-16 h-16 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${vector.color}15` }}
                      >
                        <i 
                          className={`fas ${vector.icon} text-2xl`}
                          style={{ color: vector.color }}
                        ></i>
                      </div>
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1">
                      <motion.h4 
                        className="text-xl md:text-2xl font-bold mb-3"
                        style={{ color: vector.color }}
                        animate={activeVector === index ? { 
                          scale: [1, 1.02, 1],
                          transition: { duration: 0.3 }
                        } : {}}
                      >
                        {vector.title}
                      </motion.h4>
                      
                      <motion.p 
                        className="text-gray-700 text-lg mb-4 leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={animateVectors ? { opacity: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.7 + (index * 0.2) }}
                      >
                        {vector.description}
                      </motion.p>

                      {/* Stat Box */}
                      <motion.div
                        className="mt-4 p-4 rounded-lg"
                        style={{ backgroundColor: `${vector.color}10` }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={animateVectors ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.9 + (index * 0.2) }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-sm font-semibold" style={{ color: vector.color }}>
                              {vector.statLabel}:
                            </span>
                            <motion.div 
                              className="text-3xl font-black mt-1"
                              style={{ color: vector.color }}
                              animate={activeVector === index ? { 
                                scale: [1, 1.1, 1],
                                transition: { duration: 0.3, repeat: 1 }
                              } : {}}
                            >
                              {vector.statValue}
                            </motion.div>
                          </div>
                          <span className="text-sm" style={{ color: vector.color }}>
                            {vector.statDetail}
                          </span>
                        </div>
                      </motion.div>

                      {/* Examples Panel */}
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={activeVector === index ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden mt-4"
                      >
                        <div className="pt-4 border-t border-gray-200">
                          <div className="flex items-center mb-3">
                            <i className="fas fa-exclamation-circle mr-2" style={{ color: vector.color }}></i>
                            <span className="text-sm font-semibold text-gray-600">COMMON SCENARIOS:</span>
                          </div>
                          <div className="space-y-2">
                            {vector.examples.map((example, i) => (
                              <motion.div
                                key={i}
                                className="flex items-start p-3 bg-white rounded-lg border border-gray-100"
                                initial={{ opacity: 0, x: -10 }}
                                animate={activeVector === index ? { 
                                  opacity: 1, 
                                  x: 0,
                                  transition: { delay: 0.1 * i }
                                } : {}}
                                whileHover={{ scale: 1.01 }}
                              >
                                <i className="fas fa-bolt text-xs mt-1 mr-3" style={{ color: vector.color }}></i>
                                <span className="text-gray-700">{example}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Arrow Indicator */}
                    <motion.div
                      className="ml-4"
                      animate={activeVector === index ? { rotate: 180 } : { rotate: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <i className="fas fa-chevron-down text-gray-400"></i>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}