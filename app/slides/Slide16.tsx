// app/presentation/slides/Slide16.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const aiSecurityRisks = [
  {
    id: 1,
    title: "Data Leakage",
    icon: "fa-database",
    color: "#d32f2f",
    description: "Sensitive information shared with AI models",
    severity: "Critical",
    examples: [
      "Source code in prompts",
      "Customer PII data",
      "Internal API keys",
      "Financial information"
    ],
    protections: [
      "Data anonymization",
      "Prompt filtering",
      "Approved use cases",
      "Regular audits"
    ]
  },
  {
    id: 2,
    title: "Model Manipulation",
    icon: "fa-robot",
    color: "#ff9800",
    description: "Adversarial attacks on AI systems",
    severity: "High",
    examples: [
      "Prompt injection attacks",
      "Model poisoning",
      "Data drift exploitation",
      "Evasion attacks"
    ],
    protections: [
      "Input validation",
      "Model monitoring",
      "Regular updates",
      "Red team testing"
    ]
  },
  {
    id: 3,
    title: "Bias & Fairness",
    icon: "fa-balance-scale",
    color: "#2196f3",
    description: "Inherent biases in training data",
    severity: "Medium",
    examples: [
      "Discriminatory outputs",
      "Unfair recommendations",
      "Inaccurate predictions",
      "Echo chamber effects"
    ],
    protections: [
      "Bias testing",
      "Diverse training data",
      "Explainable AI",
      "Human oversight"
    ]
  },
  {
    id: 4,
    title: "Compliance",
    icon: "fa-gavel",
    color: "#4caf50",
    description: "Regulatory requirements for AI",
    severity: "High",
    examples: [
      "GDPR violations",
      "HIPAA non-compliance",
      "Copyright infringement",
      "Export controls"
    ],
    protections: [
      "Compliance frameworks",
      "Data governance",
      "Legal review",
      "Audit trails"
    ]
  }
];

const aiTools = [
  {
    name: "ChatGPT / Copilot",
    type: "LLM",
    riskLevel: "High",
    color: "#10a37f",
    bestPractices: [
      "Never share PII",
      "Use enterprise version",
      "Disable chat history",
      "Review outputs critically"
    ]
  },
  {
    name: "Midjourney / DALL-E",
    type: "Image Generation",
    riskLevel: "Medium",
    color: "#ff6b6b",
    bestPractices: [
      "Avoid trademarked content",
      "Check copyright status",
      "Verify authenticity",
      "Disclose AI generation"
    ]
  },
  {
    name: "GitHub Copilot",
    type: "Code Assistant",
    riskLevel: "Critical",
    color: "#4078c0",
    bestPractices: [
      "Review all generated code",
      "Check for vulnerabilities",
      "Validate licenses",
      "Test thoroughly"
    ]
  },
  {
    name: "AI Analytics",
    type: "Data Analysis",
    riskLevel: "Medium",
    color: "#6f42c1",
    bestPractices: [
      "Anonymize datasets",
      "Validate assumptions",
      "Maintain data lineage",
      "Document methodology"
    ]
  }
];

const promptExamples = {
  safe: [
    "Generate a summary of cybersecurity trends from public sources",
    "Create a fictional company logo description",
    "Write pseudocode for a sorting algorithm",
    "Suggest general email templates for customer service"
  ],
  risky: [
    "Analyze this database schema containing customer SSNs",
    "Generate code using our proprietary API key format",
    "Review this confidential legal document",
    "Create marketing copy using our unreleased product specs"
  ]
};

export default function Slide16({ isActive }: { isActive: boolean }) {
  const [activeRisk, setActiveRisk] = useState(0);
  const [activeTool, setActiveTool] = useState(0);
  const [userPrompt, setUserPrompt] = useState("");
  const [promptRisk, setPromptRisk] = useState(0);
  const [riskFactors, setRiskFactors] = useState<string[]>([]);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzePrompt = () => {
    setIsAnalyzing(true);
    setShowAnalysis(false);
    
    const risks: string[] = [];
    let riskScore = 0;
    
    // Check for sensitive data patterns
    const sensitivePatterns = [
      { pattern: /\b\d{3}-\d{2}-\d{4}\b/, risk: "SSN detected", score: 30 },
      { pattern: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i, risk: "Email addresses", score: 15 },
      { pattern: /\b\d{10,}\b/, risk: "Phone numbers", score: 10 },
      { pattern: /\bAPI[_-]?KEY\s*[:=]\s*\w+/i, risk: "API keys", score: 40 },
      { pattern: /\bpassword\s*[:=]\s*\w+/i, risk: "Passwords", score: 35 },
      { pattern: /\bsecret\b.*\bkey\b/i, risk: "Secret keys", score: 40 },
      { pattern: /\bconfidential\b|\bproprietary\b/i, risk: "Confidential terms", score: 25 },
      { pattern: /\binternal\b|\bprivate\b/i, risk: "Internal terminology", score: 20 },
      { pattern: /\.(java|py|js|ts|cpp|c|cs|go|rs|php|rb)\b/, risk: "Source code", score: 20 }
    ];
    
    sensitivePatterns.forEach(({ pattern, risk, score }) => {
      if (pattern.test(userPrompt)) {
        risks.push(risk);
        riskScore += score;
      }
    });
    
    // Check for context
    if (userPrompt.toLowerCase().includes("customer") || 
        userPrompt.toLowerCase().includes("client")) {
      risks.push("Customer data context");
      riskScore += 15;
    }
    
    if (userPrompt.toLowerCase().includes("financial") || 
        userPrompt.toLowerCase().includes("revenue")) {
      risks.push("Financial data context");
      riskScore += 25;
    }
    
    if (userPrompt.toLowerCase().includes("code") || 
        userPrompt.toLowerCase().includes("program")) {
      risks.push("Code generation request");
      riskScore += 10;
    }
    
    // Length-based risk
    if (userPrompt.length > 500) {
      risks.push("Long prompt may contain hidden sensitive info");
      riskScore += 5;
    }
    
    setTimeout(() => {
      setRiskFactors(risks);
      setPromptRisk(Math.min(riskScore, 100));
      setShowAnalysis(true);
      setIsAnalyzing(false);
    }, 800);
  };

  const getRiskColor = (score: number) => {
    if (score >= 70) return '#d32f2f';
    if (score >= 40) return '#ff9800';
    if (score >= 20) return '#ffeb3b';
    return '#4caf50';
  };

  const getRiskLabel = (score: number) => {
    if (score >= 70) return 'High Risk';
    if (score >= 40) return 'Medium Risk';
    if (score >= 20) return 'Low Risk';
    return 'Safe';
  };

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full display-none'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-br from-purple-50 to-blue-50">
        <SlideHeader />
        
        <div className="flex-1 px-4 md:px-8 py-6 mt-20">
          <div className="max-w-7xl mx-auto h-full flex flex-col">
            {/* Title */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-center mb-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-purple-800 mb-2">
                <i className="fas fa-brain mr-3"></i>
                Artificial Intelligence Security
              </h2>
            </motion.div>

            {/* Animated AI Icon */}
            <motion.div 
              initial={{ scale: 0, rotate: 0 }}
              animate={isActive ? { scale: 1, rotate: 360 } : {}}
              transition={{ duration: 1, type: "spring" }}
              className="flex justify-center mb-8"
            >
              <div className="relative">
                <i 
                  className="fas fa-robot text-8xl"
                  style={{ color: '#6a11cb' }}
                ></i>
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}