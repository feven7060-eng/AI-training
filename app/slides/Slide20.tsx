// app/presentation/slides/Slide20.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const approvedUses = [
  {
    id: 1,
    title: "Drafting non-sensitive communications",
    icon: "fa-comment-dots",
    color: "#0056b3",
    examples: ["Internal newsletters", "Blog posts", "Social media drafts"],
    details: "Generic content that doesn't contain company-specific information"
  },
  {
    id: 2,
    title: "Market research analysis (public data)",
    icon: "fa-chart-line",
    color: "#0056b3",
    examples: ["Industry reports", "Public financial data", "Market trends"],
    details: "Using publicly available information for competitive analysis"
  },
  {
    id: 3,
    title: "Presentation formatting and structuring",
    icon: "fa-presentation-screen",
    color: "#0056b3",
    examples: ["Slide design", "Content organization", "Visual layout"],
    details: "Structural improvements without revealing sensitive content"
  },
  {
    id: 4,
    title: "Competitor analysis (public information)",
    icon: "fa-bullseye",
    color: "#0056b3",
    examples: ["Public announcements", "Press releases", "Website content"],
    details: "Analysis based solely on public domain information"
  },
  {
    id: 5,
    title: "Industry trend summarization",
    icon: "fa-trend-up",
    color: "#0056b3",
    examples: ["Technology trends", "Regulatory changes", "Market shifts"],
    details: "Compiling publicly available industry information"
  }
];

const prohibitedUses = [
  {
    id: 1,
    title: "Financial projections or sensitive data",
    icon: "fa-coins",
    color: "#d32f2f",
    examples: ["Revenue forecasts", "Budget planning", "Financial statements"],
    risks: "Data leakage, insider trading risks, competitive disadvantage"
  },
  {
    id: 2,
    title: "Legal document analysis or creation",
    icon: "fa-gavel",
    color: "#d32f2f",
    examples: ["Contracts", "Legal agreements", "Compliance documents"],
    risks: "Attorney-client privilege violation, legal exposure"
  },
  {
    id: 3,
    title: "Employee performance evaluations",
    icon: "fa-users",
    color: "#d32f2f",
    examples: ["Performance reviews", "Compensation planning", "Promotion decisions"],
    risks: "Privacy violations, discrimination risks, morale impact"
  },
  {
    id: 4,
    title: "Merger/acquisition strategy",
    icon: "fa-handshake",
    color: "#d32f2f",
    examples: ["Target analysis", "Valuation models", "Integration plans"],
    risks: "Market manipulation, insider information leakage"
  },
  {
    id: 5,
    title: "Board meeting preparations",
    icon: "fa-chess-board",
    color: "#d32f2f",
    examples: ["Board presentations", "Strategy discussions", "Confidential reports"],
    risks: "Governance breaches, shareholder trust erosion"
  }
];

export default function Slide20({ isActive }: { isActive: boolean }) {
  const [activeApproved, setActiveApproved] = useState<number | null>(null);
  const [activeProhibited, setActiveProhibited] = useState<number | null>(null);
  const [animateApproved, setAnimateApproved] = useState(false);
  const [animateProhibited, setAnimateProhibited] = useState(false);

  // Trigger animations
  useEffect(() => {
    if (isActive) {
      const timer1 = setTimeout(() => setAnimateApproved(true), 500);
      const timer2 = setTimeout(() => setAnimateProhibited(true), 1000);
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    } else {
      setAnimateApproved(false);
      setAnimateProhibited(false);
      setActiveApproved(null);
      setActiveProhibited(null);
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
              <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
                <motion.i 
                  className="fas fa-crown mr-3"
                  animate={isActive ? { rotate: [0, 10, -10, 0] } : {}}
                  transition={{ duration: 0.5, delay: 0.3 }}
                ></motion.i>
                Executive LLM Security Guidelines
              </h2>
            </motion.div>

            {/* Main Content Grid */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isActive ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 overflow-hidden"
            >
              {/* Approved Uses Column */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isActive ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white rounded-xl shadow-xl p-6 h-full"
                style={{ 
                  borderTop: `8px solid #0056b3`,
                  backgroundColor: 'rgba(0, 86, 179, 0.05)'
                }}
              >
                {/* Column Header */}
                <motion.div 
                  className="flex items-center justify-center mb-8"
                  initial={{ opacity: 0, y: -20 }}
                  animate={animateApproved ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <motion.i 
                    className="fas fa-check-circle text-4xl mr-4"
                    style={{ color: '#0056b3' }}
                    animate={animateApproved ? { 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0],
                      transition: { duration: 0.8, delay: 0.6 }
                    } : {}}
                  ></motion.i>
                  <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#0056b3' }}>
                    Approved Executive Uses
                  </h3>
                </motion.div>

                {/* Uses List */}
                <div className="space-y-4 h-[calc(100%-80px)] overflow-y-auto pr-2">
                  {approvedUses.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -30, scale: 0.9 }}
                      animate={animateApproved ? { 
                        opacity: 1, 
                        x: 0, 
                        scale: 1,
                        transition: {
                          type: "spring",
                          stiffness: 100,
                          damping: 15,
                          delay: 0.7 + (index * 0.15)
                        }
                      } : {}}
                      whileHover={{ 
                        scale: 1.02,
                        boxShadow: "0 10px 15px -3px rgba(0, 86, 179, 0.1), 0 4px 6px -2px rgba(0, 86, 179, 0.05)",
                        transition: { duration: 0.2 }
                      }}
                      onClick={() => setActiveApproved(activeApproved === index ? null : index)}
                      className={`bg-white p-5 rounded-lg cursor-pointer transition-all border-2 ${
                        activeApproved === index ? 'border-blue-500 shadow-lg' : 'border-transparent hover:border-blue-200'
                      }`}
                    >
                      <div className="flex items-start">
                        {/* Icon */}
                        <motion.div 
                          className="mr-4 flex-shrink-0"
                          animate={activeApproved === index ? { 
                            scale: [1, 1.1, 1],
                            rotate: [0, 360],
                            transition: { duration: 0.5 }
                          } : {}}
                        >
                          <div 
                            className="w-12 h-12 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${item.color}20` }}
                          >
                            <i 
                              className={`fas ${item.icon} text-xl`}
                              style={{ color: item.color }}
                            ></i>
                          </div>
                        </motion.div>

                        {/* Content */}
                        <div className="flex-1">
                          <motion.h4 
                            className="font-bold text-lg mb-2"
                            style={{ color: item.color }}
                            animate={activeApproved === index ? { 
                              scale: [1, 1.02, 1],
                              transition: { duration: 0.3 }
                            } : {}}
                          >
                            {item.title}
                          </motion.h4>

                          {/* Details Panel */}
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={activeApproved === index ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-3 mt-3">
                              <div>
                                <span className="text-sm font-semibold text-gray-600 flex items-center">
                                  <i className="fas fa-list mr-2 text-blue-500"></i>
                                  Examples:
                                </span>
                                <div className="flex flex-wrap gap-2 mt-1">
                                  {item.examples.map((example, i) => (
                                    <motion.span
                                      key={i}
                                      className="px-3 py-1 rounded-full text-sm"
                                      style={{ 
                                        backgroundColor: `${item.color}15`,
                                        color: item.color
                                      }}
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={activeApproved === index ? { 
                                        opacity: 1, 
                                        scale: 1,
                                        transition: { delay: 0.1 * i }
                                      } : {}}
                                      whileHover={{ scale: 1.05 }}
                                    >
                                      {example}
                                    </motion.span>
                                  ))}
                                </div>
                              </div>
                              
                              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                                <span className="text-sm font-semibold text-blue-700 flex items-center">
                                  <i className="fas fa-info-circle mr-2"></i>
                                  Guidelines:
                                </span>
                                <p className="text-sm text-blue-800 mt-1">{item.details}</p>
                              </div>
                            </div>
                          </motion.div>
                        </div>

                        {/* Arrow Indicator */}
                        <motion.div
                          className="ml-4"
                          animate={activeApproved === index ? { rotate: 180 } : { rotate: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <i className="fas fa-chevron-down text-gray-400"></i>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Prohibited Uses Column */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={isActive ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-white rounded-xl shadow-xl p-6 h-full"
                style={{ 
                  borderTop: `8px solid #d32f2f`,
                  backgroundColor: 'rgba(211, 47, 47, 0.05)'
                }}
              >
                {/* Column Header */}
                <motion.div 
                  className="flex items-center justify-center mb-8"
                  initial={{ opacity: 0, y: -20 }}
                  animate={animateProhibited ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <motion.i 
                    className="fas fa-ban text-4xl mr-4"
                    style={{ color: '#d32f2f' }}
                    animate={animateProhibited ? { 
                      scale: [1, 1.3, 1],
                      transition: { duration: 0.5, delay: 0.7 }
                    } : {}}
                  ></motion.i>
                  <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#d32f2f' }}>
                    Prohibited Executive Uses
                  </h3>
                </motion.div>

                {/* Uses List */}
                <div className="space-y-4 h-[calc(100%-80px)] overflow-y-auto pr-2">
                  {prohibitedUses.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 30, scale: 0.9 }}
                      animate={animateProhibited ? { 
                        opacity: 1, 
                        x: 0, 
                        scale: 1,
                        transition: {
                          type: "spring",
                          stiffness: 100,
                          damping: 15,
                          delay: 0.8 + (index * 0.15)
                        }
                      } : {}}
                      whileHover={{ 
                        scale: 1.02,
                        boxShadow: "0 10px 15px -3px rgba(211, 47, 47, 0.1), 0 4px 6px -2px rgba(211, 47, 47, 0.05)",
                        transition: { duration: 0.2 }
                      }}
                      onClick={() => setActiveProhibited(activeProhibited === index ? null : index)}
                      className={`bg-white p-5 rounded-lg cursor-pointer transition-all border-2 ${
                        activeProhibited === index ? 'border-red-500 shadow-lg' : 'border-transparent hover:border-red-200'
                      }`}
                    >
                      <div className="flex items-start">
                        {/* Icon with warning animation */}
                        <motion.div 
                          className="mr-4 flex-shrink-0"
                          animate={activeProhibited === index ? { 
                            scale: [1, 1.2, 1],
                            transition: { duration: 0.3, repeat: 1 }
                          } : {}}
                        >
                          <div 
                            className="w-12 h-12 rounded-full flex items-center justify-center relative"
                            style={{ backgroundColor: `${item.color}20` }}
                          >
                            <i 
                              className={`fas ${item.icon} text-xl`}
                              style={{ color: item.color }}
                            ></i>
                            {/* Warning overlay */}
                            {activeProhibited === index && (
                              <motion.div
                                className="absolute inset-0 rounded-full"
                                style={{ backgroundColor: `${item.color}30` }}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.3 }}
                              />
                            )}
                          </div>
                        </motion.div>

                        {/* Content */}
                        <div className="flex-1">
                          <motion.h4 
                            className="font-bold text-lg mb-2"
                            style={{ color: item.color }}
                            animate={activeProhibited === index ? { 
                              scale: [1, 1.02, 1],
                              transition: { duration: 0.3 }
                            } : {}}
                          >
                            {item.title}
                          </motion.h4>

                          {/* Details Panel */}
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={activeProhibited === index ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-3 mt-3">
                              <div>
                                <span className="text-sm font-semibold text-gray-600 flex items-center">
                                  <i className="fas fa-exclamation-triangle mr-2 text-red-500"></i>
                                  Prohibited Examples:
                                </span>
                                <div className="flex flex-wrap gap-2 mt-1">
                                  {item.examples.map((example, i) => (
                                    <motion.span
                                      key={i}
                                      className="px-3 py-1 rounded-full text-sm line-through"
                                      style={{ 
                                        backgroundColor: `${item.color}15`,
                                        color: item.color
                                      }}
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={activeProhibited === index ? { 
                                        opacity: 1, 
                                        scale: 1,
                                        transition: { delay: 0.1 * i }
                                      } : {}}
                                      whileHover={{ scale: 1.05 }}
                                    >
                                      {example}
                                    </motion.span>
                                  ))}
                                </div>
                              </div>
                              
                              <div className="bg-red-50 p-3 rounded-lg border border-red-100">
                                <span className="text-sm font-semibold text-red-700 flex items-center">
                                  <i className="fas fa-shield-alt mr-2"></i>
                                  Security Risks:
                                </span>
                                <p className="text-sm text-red-800 mt-1">{item.risks}</p>
                              </div>
                            </div>
                          </motion.div>
                        </div>

                        {/* Warning Indicator */}
                        <motion.div
                          className="ml-4"
                          animate={activeProhibited === index ? { 
                            scale: [1, 1.2, 1],
                            transition: { duration: 0.3, repeat: Infinity }
                          } : {}}
                        >
                          <i className="fas fa-exclamation-circle text-red-500"></i>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}