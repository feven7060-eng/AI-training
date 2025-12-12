// app/presentation/slides/Slide19.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const executiveRules = [
  {
    id: 1,
    number: 1,
    title: "Use Approved Enterprise LLMs Only",
    description: "Never use public/free LLM services (ChatGPT, Bard, etc.) for any work-related tasks. Only use company-approved, secured AI platforms with data protection guarantees.",
    color: "#0056b3",
    icon: "fa-building-shield",
    examples: ["Microsoft Copilot for Enterprise", "Google Duet AI Enterprise", "Claude for Teams", "Company-hosted models"]
  },
  {
    id: 2,
    number: 2,
    title: "Data Classification Before Input",
    description: "Never input Confidential or Restricted information. Treat all proprietary data, strategic plans, financial projections, and personnel information as off-limits.",
    color: "#ff6b35",
    icon: "fa-file-shield",
    examples: ["M&A documents", "Financial forecasts", "Employee data", "Product roadmaps"]
  },
  {
    id: 3,
    number: 3,
    title: "Verification Mandate",
    description: "All AI-generated content must be independently verified before use in decisions, communications, or presentations. Never delegate critical thinking to AI.",
    color: "#388e3c",
    icon: "fa-check-double",
    examples: ["Legal review", "Financial validation", "Technical assessment", "Strategic alignment"]
  },
  {
    id: 4,
    number: 4,
    title: "Multi-Person Authorization",
    description: "Critical decisions based on AI analysis require approval from at least one other executive or subject matter expert.",
    color: "#7b1fa2",
    icon: "fa-user-group",
    examples: ["CFO + CEO approval", "CTO + Security review", "Legal + Compliance sign-off"]
  },
  {
    id: 5,
    number: 5,
    title: "Continuous Training & Auditing",
    description: "Regular security awareness training specific to AI risks. Monthly audits of executive AI usage patterns.",
    color: "#d81b60",
    icon: "fa-graduation-cap",
    examples: ["Quarterly AI security training", "Monthly usage reports", "Annual policy review", "Incident simulations"]
  }
];

export default function Slide19({ isActive }: { isActive: boolean }) {
  const [activeRule, setActiveRule] = useState(0);
  const [completedRules, setCompletedRules] = useState<number[]>([]);
  const [pulse, setPulse] = useState(false);

  // Animate rules appearing one by one
  useEffect(() => {
    if (isActive) {
      const timeouts: NodeJS.Timeout[] = [];
      
      // Show rules sequentially
      executiveRules.forEach((_, index) => {
        timeouts.push(
          setTimeout(() => {
            setCompletedRules(prev => [...prev, index]);
          }, 500 + (index * 400))
        );
      });

      // Pulse animation for active rule
      const pulseInterval = setInterval(() => {
        setPulse(true);
        setTimeout(() => setPulse(false), 300);
      }, 2000);

      return () => {
        timeouts.forEach(timeout => clearTimeout(timeout));
        clearInterval(pulseInterval);
        setCompletedRules([]);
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
      <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-50">
        <SlideHeader />
        
        <div className="flex-1 overflow-hidden px-4 md:px-8 py-4">
          <div className="mx-auto h-full flex flex-col">
            {/* Main Content Header */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isActive ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center mb-8"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-blue-700 mb-3 flex items-center justify-center">
                <motion.i 
                  className="fas fa-list-check mr-3"
                  animate={isActive ? { 
                    scale: [1, 1.2, 1],
                    color: ["#0056b3", "#388e3c", "#0056b3"]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                ></motion.i>
                5 Essential Executive LLM Security Rules
              </h3>
            </motion.div>

            {/* Rules Container - Scrollable */}
            <div className="flex-1 overflow-hidden pb-8">
              <div className="space-y-6 max-w-4xl mx-auto">
                {executiveRules.map((rule, index) => (
                  <motion.div
                    key={rule.id}
                    initial={{ opacity: 0, x: -50, scale: 0.9 }}
                    animate={isActive && completedRules.includes(index) ? { 
                      opacity: 1, 
                      x: 0, 
                      scale: 1,
                      transition: {
                        type: "spring",
                        stiffness: 100,
                        damping: 15,
                        delay: 0.5 + (index * 0.4)
                      }
                    } : {}}
                    whileHover={{ 
                      scale: 1.02,
                      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                      transition: { duration: 0.2 }
                    }}
                    onClick={() => setActiveRule(index)}
                    className={`bg-white rounded-xl p-6 cursor-pointer transition-all ${
                      activeRule === index ? 'ring-4 ring-offset-2' : ''
                    } ${pulse && activeRule === index ? 'animate-pulse' : ''}`}
                    style={{ 
                      backgroundColor: `${rule.color}08`,
                      borderLeft: `8px solid ${rule.color}`,
                      borderColor: activeRule === index ? rule.color : 'transparent'
                    }}
                  >
                    <div className="flex items-start">
                      {/* Rule Number Circle */}
                      <motion.div 
                        className="flex-shrink-0 mr-6"
                        initial={{ scale: 0 }}
                        animate={isActive && completedRules.includes(index) ? { scale: 1 } : {}}
                        transition={{ 
                          type: "spring",
                          stiffness: 200,
                          damping: 15,
                          delay: 0.7 + (index * 0.4)
                        }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <div 
                          className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                          style={{ backgroundColor: rule.color }}
                        >
                          <motion.span 
                            className="text-white font-bold text-2xl"
                            animate={activeRule === index ? { 
                              scale: [1, 1.2, 1],
                              transition: { duration: 0.3, repeat: 1 }
                            } : {}}
                          >
                            {rule.number}
                          </motion.span>
                        </div>
                      </motion.div>

                      {/* Rule Content */}
                      <div className="flex-1">
                        {/* Rule Header */}
                        <div className="flex items-center mb-4">
                          <motion.i 
                            className={`fas ${rule.icon} text-2xl mr-3`}
                            style={{ color: rule.color }}
                            animate={activeRule === index ? { 
                              rotate: [0, 10, -10, 0],
                              scale: [1, 1.1, 1]
                            } : {}}
                            transition={{ duration: 0.5 }}
                          ></motion.i>
                          <motion.h4 
                            className="font-bold text-xl md:text-2xl"
                            style={{ color: rule.color }}
                            animate={activeRule === index ? { 
                              scale: [1, 1.02, 1],
                              transition: { duration: 0.3 }
                            } : {}}
                          >
                            {rule.title}
                          </motion.h4>
                        </div>
                      </div>

                      {/* Checkmark indicator */}
                      <motion.div
                        className="ml-4"
                        initial={{ scale: 0 }}
                        animate={completedRules.includes(index) ? { scale: 1 } : {}}
                        transition={{ 
                          type: "spring",
                          stiffness: 200,
                          damping: 15,
                          delay: 1.5 + (index * 0.4)
                        }}
                      >
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${rule.color}30` }}
                        >
                          <motion.i 
                            className="fas fa-check"
                            style={{ color: rule.color }}
                            animate={completedRules.includes(index) ? { 
                              scale: [0, 1.2, 1],
                              rotate: [0, 360]
                            } : {}}
                            transition={{ duration: 0.5 }}
                          ></motion.i>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Background animated elements */}
            <motion.div 
              className="absolute inset-0 pointer-events-none z-0"
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 0.03 } : {}}
              transition={{ duration: 2 }}
            >
              {/* Animated numbers in background */}
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {[1, 2, 3, 4, 5].map((num, index) => (
                  <motion.text
                    key={num}
                    x={`${15 + index * 15}%`}
                    y={`${20 + index * 15}%`}
                    fontSize="120"
                    fill="currentColor"
                    className="text-gray-300"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isActive ? { 
                      opacity: 0.1, 
                      scale: 1,
                      transition: { 
                        duration: 1, 
                        delay: index * 0.3,
                        ease: "easeOut"
                      }
                    } : {}}
                  >
                    {num}
                  </motion.text>
                ))}
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}