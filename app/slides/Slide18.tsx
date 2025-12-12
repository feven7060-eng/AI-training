// app/presentation/slides/Slide18.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const executiveStats = [
  {
    id: 1,
    title: "Executive Attack Statistics",
    icon: "fa-chart-line",
    color: "#d32f2f",
    stats: [
      { value: "85%", description: "of executives have used public LLMs for work-related tasks", size: 50 },
      { value: "63%", description: "admitted inputting potentially sensitive company information", size: 75 }
    ]
  },
  {
    id: 2,
    title: "Response Time Impact",
    icon: "fa-clock",
    color: "#0056b3",
    stats: [
      { value: "3.5x", description: "Faster executive decision-making using LLMs", size: 50 },
      { value: "40%", description: "Higher likelihood of data leakage at executive level", size: 75 }
    ]
  }
];

export default function Slide18({ isActive }: { isActive: boolean }) {
  const [activeStat, setActiveStat] = useState(0);
  const [statProgress, setStatProgress] = useState([0, 0]);
  const [pulseAnimation, setPulseAnimation] = useState(false);

  // Animate stat numbers counting up
  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        setStatProgress([85, 63]);
      }, 500);

      const pulseInterval = setInterval(() => {
        setPulseAnimation(true);
        setTimeout(() => setPulseAnimation(false), 600);
      }, 3000);

      return () => {
        clearTimeout(timer);
        clearInterval(pulseInterval);
      };
    } else {
      setStatProgress([0, 0]);
    }
  }, [isActive]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${!isActive? "dispay-none" : ""}`}
    >
      <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-50">
        <SlideHeader />
        
        <div className="flex-1 overflow-hidden px-4 md:px-8 py-4">
          <div className="mx-auto h-full flex flex-col">
            {/* Title - Compact */}
            <motion.div 
              initial={{ opacity: 0, y: -30 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.6,
                delay: 0.1,
                type: "spring",
                stiffness: 100
              }}
              className="text-center mb-4"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
                <motion.i 
                  className="fas fa-crown mr-3"
                  animate={isActive ? { rotate: [0, 10, -10, 0] } : {}}
                  transition={{ duration: 0.5, delay: 0.3 }}
                ></motion.i>
                Executive LLM Security
              </h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={isActive ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-gray-700"
              >
                Best practices for C-level leaders when using Large Language Models
              </motion.p>
            </motion.div>

            {/* Main Content Grid */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isActive ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="h-full flex items-center justify-center"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl">
                {executiveStats.map((stat, index) => (
                  <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                    animate={isActive ? { 
                      opacity: 1, 
                      y: 0, 
                      scale: 1,
                      transition: {
                        type: "spring",
                        stiffness: 100,
                        damping: 12,
                        delay: 0.4 + (index * 0.2)
                      }
                    } : {}}
                    whileHover={{ 
                      scale: 1.03,
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                      transition: { duration: 0.3 }
                    }}
                    onClick={() => setActiveStat(index)}
                    className={`bg-white rounded-xl shadow-xl p-8 cursor-pointer transition-all ${
                      activeStat === index ? 'ring-4' : ''
                    }`}
                    style={{ 
                      borderTop: `8px solid ${stat.color}`,
                      borderColor: activeStat === index ? stat.color : 'transparent'
                    }}
                  >
                    {/* Card Header */}
                    <motion.div 
                      className="text-center mb-8"
                      initial={{ opacity: 0 }}
                      animate={isActive ? { opacity: 1 } : {}}
                      transition={{ duration: 0.5, delay: 0.6 + (index * 0.1) }}
                    >
                      <motion.i 
                        className={`fas ${stat.icon} text-5xl mb-4`}
                        style={{ color: stat.color }}
                        animate={activeStat === index ? { 
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.1, 1]
                        } : {}}
                        transition={{ duration: 0.5 }}
                      ></motion.i>
                      <motion.h4 
                        className="font-bold text-3xl mb-2"
                        style={{ color: stat.color }}
                        animate={activeStat === index ? { 
                          scale: [1, 1.02, 1],
                          transition: { duration: 0.3 }
                        } : {}}
                      >
                        {stat.title}
                      </motion.h4>
                    </motion.div>

                    {/* Statistics */}
                    <div className="space-y-10">
                      {stat.stats.map((item, statIndex) => (
                        <motion.div
                          key={statIndex}
                          className="text-center"
                          initial={{ opacity: 0, y: 20 }}
                          animate={isActive ? { opacity: 1, y: 0 } : {}}
                          transition={{ duration: 0.5, delay: 0.8 + (index * 0.2) + (statIndex * 0.15) }}
                        >
                          {/* Animated percentage/number */}
                          <motion.div 
                            className={`font-black ${pulseAnimation && activeStat === index ? 'animate-pulse' : ''}`}
                            style={{ 
                              color: stat.color,
                              fontSize: `${item.size}px`,
                              lineHeight: 1
                            }}
                            animate={isActive ? { 
                              scale: [1, 1.05, 1],
                              transition: { 
                                duration: 0.5, 
                                delay: 1 + (index * 0.3) + (statIndex * 0.2),
                                repeat: statIndex === 0 ? 0 : 1,
                                repeatDelay: 2
                              }
                            } : {}}
                          >
                            {/* Counting animation for percentage stats */}
                            {item.value.includes('%') ? (
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                              >
                                {statProgress[statIndex]}%
                              </motion.span>
                            ) : (
                              item.value
                            )}
                          </motion.div>
                          
                          {/* Description */}
                          <motion.p 
                            className="text-xl text-gray-700 mt-4"
                            initial={{ opacity: 0 }}
                            animate={isActive ? { opacity: 1 } : {}}
                            transition={{ duration: 0.5, delay: 1.2 + (index * 0.2) + (statIndex * 0.15) }}
                          >
                            {item.description}
                          </motion.p>

                          {/* Progress bar for percentage stats */}
                          {item.value.includes('%') && (
                            <motion.div 
                              className="mt-6"
                              initial={{ scaleX: 0 }}
                              animate={isActive ? { scaleX: 1 } : {}}
                              transition={{ duration: 1.5, delay: 1.5 + (index * 0.3) + (statIndex * 0.2) }}
                              style={{ originX: 0 }}
                            >
                              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                                <motion.div 
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: stat.color }}
                                  initial={{ width: 0 }}
                                  animate={{ 
                                    width: `${item.value.replace('%', '')}%`,
                                    transition: { 
                                      duration: 2, 
                                      delay: 1.5 + (index * 0.3) + (statIndex * 0.2),
                                      ease: "easeOut"
                                    }
                                  }}
                                ></motion.div>
                              </div>
                              
                              {/* Comparison label */}
                              <motion.div 
                                className="flex justify-between text-sm text-gray-600 mt-2"
                                initial={{ opacity: 0 }}
                                animate={isActive ? { opacity: 1 } : {}}
                                transition={{ duration: 0.5, delay: 2 + (index * 0.3) + (statIndex * 0.2) }}
                              >
                                <span>Industry Average</span>
                                <span className="font-bold">{item.value}</span>
                                <span>Executive Level</span>
                              </motion.div>
                            </motion.div>
                          )}
                        </motion.div>
                      ))}
                    </div>

                    {/* Interactive indicator */}
                    <motion.div 
                      className="text-center mt-8"
                      initial={{ opacity: 0 }}
                      animate={isActive ? { opacity: 1 } : {}}
                      transition={{ duration: 0.5, delay: 2 }}
                    >
                      <motion.div 
                        className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${
                          stat.color === '#d32f2f' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                        }`}
                        animate={activeStat === index ? { 
                          scale: [1, 1.1, 1],
                          transition: { duration: 0.5, repeat: Infinity, repeatDelay: 2 }
                        } : {}}
                      >
                        <i className="fas fa-mouse-pointer mr-2"></i>
                        Click for details
                      </motion.div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Bottom info bar */}
            <motion.div 
              className="mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 2.5 }}
            >
              <div className="bg-gradient-to-r from-blue-600 to-red-600 text-white p-4 rounded-xl shadow-lg">
                <div className="flex flex-col md:flex-row items-center justify-between">
                  <div className="mb-4 md:mb-0">
                    <h4 className="font-bold text-lg mb-1 flex items-center">
                      <motion.i 
                        className="fas fa-exclamation-triangle mr-2"
                        animate={isActive ? { 
                          rotate: [0, 10, -10, 0],
                          transition: { duration: 0.5, repeat: Infinity, repeatDelay: 3 }
                        } : {}}
                      ></motion.i>
                      Critical Insight
                    </h4>
                    <p className="text-blue-100">
                      Executive LLM usage requires specialized security protocols
                    </p>
                  </div>
                  <motion.div 
                    className="text-center"
                    animate={isActive ? { 
                      scale: [1, 1.1, 1],
                      transition: { duration: 0.5, repeat: Infinity, repeatDelay: 2 }
                    } : {}}
                  >
                    <div className="text-2xl font-black">85% vs 40%</div>
                    <p className="text-sm text-blue-100">Usage vs Awareness Gap</p>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Background animated elements */}
            <motion.div 
              className="absolute inset-0 pointer-events-none z-0"
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 0.05 } : {}}
              transition={{ duration: 2 }}
            >
              {/* Animated chart lines */}
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Red chart line */}
                <motion.path 
                  d="M 100 300 Q 250 100, 400 200 Q 550 300, 700 250 Q 850 200, 1000 300"
                  fill="none" 
                  stroke="#d32f2f"
                  strokeWidth="4"
                  strokeDasharray="1000"
                  strokeDashoffset="1000"
                  initial={{ pathLength: 0 }}
                  animate={isActive ? { pathLength: 1, strokeDashoffset: 0 } : {}}
                  transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
                />
                
                {/* Blue chart line */}
                <motion.path 
                  d="M 100 400 Q 250 350, 400 450 Q 550 380, 700 420 Q 850 350, 1000 400"
                  fill="none" 
                  stroke="#0056b3"
                  strokeWidth="4"
                  strokeDasharray="1000"
                  strokeDashoffset="1000"
                  initial={{ pathLength: 0 }}
                  animate={isActive ? { pathLength: 1, strokeDashoffset: 0 } : {}}
                  transition={{ duration: 3, delay: 1, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}