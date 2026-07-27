// app/presentation/slides/Slide3.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const threatCategories = [
  {
    id: 1,
    name: "Ransomware",
    icon: "fas fa-lock",
    color: "red",
    description: "Encrypts data and demands payment for decryption",
    details: "Ransomware encrypts files on a victim's computer and demands payment (usually in cryptocurrency) for the decryption key. Recent variants also steal data before encryption to enable double-extortion attacks.",
    examples: ["WannaCry", "Ryuk", "REvil"],
    impact: "Business disruption, financial loss, data breach",
    prevention: "Regular backups, security updates, email filtering"
  },
  {
    id: 2,
    name: "Trojan",
    icon: "fas fa-gift",
    color: "orange",
    description: "Disguised as legitimate software to gain access",
    details: "Trojans masquerade as legitimate software to trick users into installing them. Once installed, they can create backdoors, steal information, or download additional malware.",
    examples: ["Zeus", "Emotet", "Remote Access Trojans (RATs)"],
    impact: "Unauthorized access, data theft, system compromise",
    prevention: "Verify software sources, use application whitelisting"
  },
  {
    id: 3,
    name: "Key Logger",
    icon: "fas fa-keyboard",
    color: "red",
    description: "Records keystrokes to capture sensitive information",
    details: "Keyloggers monitor and record every keystroke made on a computer. They are often used to steal passwords, credit card numbers, and other sensitive data without the user's knowledge.",
    examples: ["Spyrix", "Refog", "Ardamax"],
    impact: "Credential theft, identity theft, financial loss",
    prevention: "Anti-malware software, regular system scans"
  },
  {
    id: 4,
    name: "Spyware",
    icon: "fas fa-user-ninja",
    color: "blue",
    description: "Stealthily monitors user activity and collects data",
    details: "Spyware is designed to secretly monitor user activity and collect information such as browsing habits, login credentials, and personal data. It often operates without the user's consent.",
    examples: ["CoolWebSearch", "Gator", "FinSpy"],
    impact: "Privacy invasion, data theft, unauthorized monitoring",
    prevention: "Regular software updates, anti-spyware tools"
  },
  {
    id: 5,
    name: "Social Engineering",
    icon: "fas fa-question",
    color: "blue",
    description: "Human manipulation techniques that exploit psychology",
    details: "Social engineering attacks manipulate people into breaking security procedures or giving away confidential information. These attacks exploit human psychology rather than technical vulnerabilities.",
    examples: ["Phishing", "Pretexting", "Baiting", "Tailgating"],
    impact: "Credential theft, data breach, unauthorized access",
    prevention: "Security awareness training, verification procedures"
  }
];

export default function Slide3Four({ isActive }: { isActive: boolean }) {
  const [selectedThreat, setSelectedThreat] = useState<number | null>(4);

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />
        
        <div className="flex-1 px-4 md:px-8 py-3 md:py-5">
          <div className="max-w-7xl mx-auto h-full flex flex-col">
            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-4 md:mb-6"
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-blue-700 mb-2 md:mb-3">
                Threat Categories
              </h2>
              <p className="text-base md:text-lg lg:text-xl text-gray-700">
                Understanding different types of cybersecurity threats and their characteristics
              </p>
            </motion.div>

            {/* Threat Cards in Single Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-4 md:mb-6"
            >
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
                {threatCategories.map((threat, index) => (
                  <motion.button
                    key={threat.id}
                    onClick={() => setSelectedThreat(threat.id)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ 
                      scale: 1.05,
                      y: -5
                    }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 ${
                      selectedThreat === threat.id
                        ? 'bg-white shadow-xl border-2 border-blue-500 transform scale-105'
                        : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                    }`}
                  >
                    <div className={`text-3xl md:text-4xl mb-3 ${
                      threat.color === 'red' ? 'text-red-600' :
                      threat.color === 'blue' ? 'text-blue-600' :
                      'text-orange-500'
                    }`}>
                      <i className={threat.icon}></i>
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-gray-800 text-center leading-tight">
                      {threat.name}
                    </h3>
                    <div className={`mt-2 h-1 w-8 rounded-full ${
                      threat.color === 'red' ? 'bg-red-600' :
                      threat.color === 'blue' ? 'bg-blue-600' :
                      'bg-orange-500'
                    }`}></div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Details Panel */}
            <AnimatePresence mode="wait">
              {selectedThreat !== null ? (
                <motion.div
                  key={selectedThreat}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex-1 overflow-hidden"
                >
                  <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200 h-full">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-5 mb-6">
                      {/* Left: Icon and Basic Info */}
                      <div className="flex items-center space-x-4 md:space-x-6">
                        <div className={`p-4 rounded-xl ${
                          threatCategories[selectedThreat - 1].color === 'red' ? 'bg-red-50' :
                          threatCategories[selectedThreat - 1].color === 'blue' ? 'bg-blue-50' :
                          'bg-orange-50'
                        }`}>
                          <i className={`${threatCategories[selectedThreat - 1].icon} text-4xl md:text-5xl ${
                            threatCategories[selectedThreat - 1].color === 'red' ? 'text-red-600' :
                            threatCategories[selectedThreat - 1].color === 'blue' ? 'text-blue-600' :
                            'text-orange-500'
                          }`}></i>
                        </div>
                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-blue-700">
                            {threatCategories[selectedThreat - 1].name}
                          </h3>
                          <p className="text-lg text-gray-600">
                            {threatCategories[selectedThreat - 1].description}
                          </p>
                        </div>
                      </div>
                      
                      {/* Status Indicator */}
                      <div className="ml-auto">
                        <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          threatCategories[selectedThreat - 1].color === 'red' ? 'bg-red-100 text-red-700' :
                          threatCategories[selectedThreat - 1].color === 'blue' ? 'bg-blue-100 text-blue-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          <i className="fas fa-chart-line mr-1"></i>
                          High Risk
                        </div>
                      </div>
                    </div>
                    
                    {/* Detailed Information */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
                      {/* Main Description */}
                      <div className="lg:col-span-2">
                        <h4 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                          <i className="fas fa-info-circle text-blue-600 mr-2"></i>
                          Detailed Overview
                        </h4>
                        <p className="text-gray-700 leading-relaxed">
                          {threatCategories[selectedThreat - 1].details}
                        </p>
                      </div>
                      
                      {/* Examples, Impact & Prevention */}
                      <div className="space-y-4">
                        {/* Examples */}
                        <div>
                          <h4 className="text-lg font-bold text-gray-800 mb-2 flex items-center">
                            <i className="fas fa-bug text-red-600 mr-2"></i>
                            Known Examples
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {threatCategories[selectedThreat - 1].examples.map((example, idx) => (
                              <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                {example}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Impact */}
                        <div>
                          <h4 className="text-lg font-bold text-gray-800 mb-2 flex items-center">
                            <i className="fas fa-exclamation-triangle text-orange-600 mr-2"></i>
                            Impact
                          </h4>
                          <p className="text-sm text-gray-600">{threatCategories[selectedThreat - 1].impact}</p>
                        </div>

                        {/* Prevention */}
                        <div>
                          <h4 className="text-lg font-bold text-gray-800 mb-2 flex items-center">
                            <i className="fas fa-shield-alt text-green-600 mr-2"></i>
                            Prevention
                          </h4>
                          <p className="text-sm text-gray-600">{threatCategories[selectedThreat - 1].prevention}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex items-center justify-center"
                >
                  <div className="text-center">
                    <div className="inline-block p-6 bg-blue-50 rounded-full mb-4">
                      <i className="fas fa-mouse-pointer text-4xl text-blue-600"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-700 mb-2">
                      Select a Threat Category
                    </h3>
                    <p className="text-gray-600">
                      Click on any threat card above to view detailed information
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-center"
            >
              <div className="inline-flex items-center text-sm text-gray-500">
                <i className="fas fa-hand-pointer mr-2"></i>
                <span>Click cards to explore details • Click again to close</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}