// app/presentation/slides/Slide17.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const executiveRisks = [
  {
    id: 1,
    title: "Confidential Data Exposure",
    icon: "fa-file-contract",
    color: "#d32f2f",
    description: "Strategic plans, M&A details, or financial data exposure",
    severity: "Critical",
    scenario: "CEO pastes acquisition strategy into public AI tool",
    consequences: [
      "Competitive intelligence loss",
      "Regulatory violations",
      "Stock price impact",
      "Legal liability"
    ],
    protection: "Use enterprise-grade AI with data isolation"
  },
  {
    id: 2,
    title: "AI Hallucinations and Misinformation",
    icon: "fa-scale-balanced",
    color: "#f57c00",
    description: "Over-reliance on AI-generated analysis without validation",
    severity: "High",
    scenario: "CFO makes investment decisions based on unverified AI analysis",
    consequences: [
      "Poor strategic decisions",
      "Financial losses",
      "Reputation damage",
      "Investor confidence erosion"
    ],
    protection: "Always validate AI outputs with expert teams"
  },
  {
    id: 3,
    title: "Model Bias and Discrimination",
    icon: "fa-user-secret",
    color: "#d32f2f",
    description: "AI models can be biased due to there trained dataset",
    severity: "Critical",
    scenario: "Deepfake CEO voice authorizes fraudulent wire transfer",
    consequences: [
      "Financial fraud",
      "Identity theft",
      "Market manipulation",
      "Crisis management"
    ],
    protection: "Multi-factor authentication and verification protocols"
  },
  {
    id: 4,
    title: "Hidden Bugs",
    icon: "fa-bug",
    color: "#f57c00",
    description: "Flaws that look correct at generation but only surface once the AI-generated output is actually used",
    severity: "High",
    scenario: "AI-generated code passes a quick review, then fails silently in production under real-world conditions",
    consequences: [
      "Production outages",
      "Data corruption or loss",
      "Costly late-stage fixes",
      "Eroded trust in AI-assisted work"
    ],
    protection: "Test and review AI-generated output thoroughly before relying on it"
  },
  {
    id: 5,
    title: "More Than Asked",
    icon: "fa-expand",
    color: "#1976d2",
    description: "Without clear limits, AI tends to generate more than what was actually requested",
    severity: "High",
    scenario: "An executive asks for a short summary and gets unrequested recommendations presented as vetted conclusions",
    consequences: [
      "Unintended scope creep",
      "Decisions based on unvetted additions",
      "Wasted time reviewing extras",
      "Risk of unauthorized actions in agentic tools"
    ],
    protection: "Understanding prompt engineering — set clear scope and limits"
  }
];

export default function Slide17Three({ isActive }: { isActive: boolean }) {
  const [activeRisk, setActiveRisk] = useState(2)
  const [activeGuideline, setActiveGuideline] = useState(0);
  const [simulationStep, setSimulationStep] = useState(0);
  const [showCaseStudy, setShowCaseStudy] = useState(false);

  const caseStudies = [
    {
      title: "M&A Data Leak",
      company: "Fortune 500 Tech",
      year: "2023",
      impact: "$2.1B",
      description: "Executive shared acquisition targets in public AI, competitor learned and made counter-bid",
      lesson: "Never share strategic data with public AI"
    },
    {
      title: "Deepfake Fraud",
      company: "European Bank",
      year: "2023",
      impact: "$35M",
      description: "AI-generated CEO voice authorized fraudulent wire transfer to offshore account",
      lesson: "Implement voice verification protocols"
    },
    {
      title: "AI Market Manipulation",
      company: "Investment Firm",
      year: "2024",
      impact: "Stock -15%",
      description: "Fake AI-generated executive statements caused stock price volatility",
      lesson: "Monitor and quickly respond to fake content"
    }
  ];

  const startSimulation = () => {
    setSimulationStep(1);
    const steps = [1, 2, 3, 4, 5];
    steps.forEach((step, index) => {
      setTimeout(() => {
        setSimulationStep(step);
        if (step === 5) {
          setTimeout(() => setSimulationStep(0), 3000);
        }
      }, index * 1000);
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${!isActive? "hidden" : ""}`}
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

            {/* Main Content Grid - Uses remaining height efficiently */}
            <div className="h-full overflow-hidden">
              {/* Left Column - Risks */}
              <div className="h-full">
                {/* Risks Header */}
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={isActive ? { scale: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-white rounded-xl shadow-lg p-4 m-4"
                >
                  <motion.h3 
                    initial={{ opacity: 0, y: 20 }}
                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex items-center justify-center text-5xl font-bold text-blue-700 mb-3"
                  >
                    <motion.i 
                      className="fas fa-triangle-exclamation mr-3"
                      animate={isActive ? { 
                        scale: [1, 1.2, 1],
                        color: ["#0056b3", "#d32f2f", "#0056b3"]
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    ></motion.i>
                    Executive-Specific LLM Risks
                  </motion.h3>
                  
                  {/* Risk Cards Grid - Compact */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {executiveRisks.map((risk, index) => (
                      <motion.button
                        key={risk.id}
                        onClick={() => setActiveRisk(index)}
                        initial={{ opacity: 0, y: 50, scale: 0.8 }}
                        animate={isActive ? { 
                          opacity: 1, 
                          y: 0, 
                          scale: 1,
                          transition: {
                            type: "spring",
                            stiffness: 100,
                            damping: 12,
                            delay: 0.5 + (index * 0.15)
                          }
                        } : {}}
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                          transition: { duration: 0.2 }
                        }}
                        whileTap={{ scale: 0.98 }}
                        className={`h-full p-5 rounded-lg transition-all transform m-5 ${
                          activeRisk === index 
                            ? 'ring-4 shadow-2xl' 
                            : 'shadow-lg hover:shadow-xl'
                        }`}
                        style={{ 
                          backgroundColor: activeRisk === index ? `${risk.color}15` : 'white',
                          borderTop: `8px solid ${risk.color}`,
                          borderColor: activeRisk === index ? risk.color : 'transparent'
                        }}
                      >
                        <div className="text-center">
                          <motion.i 
                            className={`fas ${risk.icon} text-4xl mb-4`}
                            style={{ color: risk.color }}
                            animate={activeRisk === index ? { 
                              rotate: [0, 5, -5, 0],
                              scale: [1, 1.1, 1]
                            } : {}}
                            transition={{ duration: 0.5 }}
                          ></motion.i>
                          <motion.h4 
                            className="font-bold text-4xl mb-3"
                            style={{ color: risk.color }}
                            animate={activeRisk === index ? { 
                              scale: [1, 1.02, 1],
                              transition: { duration: 0.3 }
                            } : {}}
                          >
                            {risk.title}
                          </motion.h4>
                          <motion.p 
                            className="text-xl text-gray-600 mb-4"
                            initial={{ opacity: 0 }}
                            animate={isActive ? { opacity: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.7 + (index * 0.1) }}
                          >
                            {risk.description}
                          </motion.p>
                          <motion.div 
                            className={`mt-2 text-xl px-4 py-2 rounded-full inline-block ${
                              risk.severity === 'Critical' ? 'bg-red-100 text-red-800' :
                              'bg-orange-100 text-orange-800'
                            }`}
                            initial={{ scale: 0 }}
                            animate={isActive ? { scale: 1 } : {}}
                            transition={{ 
                              type: "spring",
                              stiffness: 200,
                              damping: 15,
                              delay: 0.8 + (index * 0.1)
                            }}
                            whileHover={{ scale: 1.1 }}
                          >
                            {risk.severity}
                          </motion.div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}