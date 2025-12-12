// app/presentation/slides/Slide12.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const passwordEssentials = [
  {
    id: 1,
    number: "1",
    title: "Length Matters",
    icon: "fa-solid fa-ruler-combined",
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-500",
    mainStat: "12+",
    subText: "Characters minimum",
    detailedDesc: "Password length is the most important factor in security. Each additional character exponentially increases the time required to crack. A 12-character password has 95^12 (540,360,087,662,636,962,890,625) possible combinations.",
    keyPoints: [
      "8 chars: Cracked in 2 hours",
      "10 chars: Cracked in 2 months",
      "12 chars: Cracked in 200+ years",
      "14 chars: Cracked in 1 million+ years"
    ],
    recommendation: "Always use 12+ characters minimum"
  },
  {
    id: 2,
    number: "2",
    title: "Complexity Required",
    icon: "fa-solid fa-shuffle",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-500",
    mainStat: "4",
    subText: "Character types",
    detailedDesc: "Using multiple character types (uppercase, lowercase, numbers, symbols) dramatically increases password strength. Each additional character type multiplies the possible combinations attackers must try.",
    keyPoints: [
      "Uppercase letters (A-Z): 26 options",
      "Lowercase letters (a-z): 26 options",
      "Numbers (0-9): 10 options",
      "Symbols (!@#$%): 10+ options"
    ],
    recommendation: "Use all 4 character types in every password"
  },
  {
    id: 3,
    number: "3",
    title: "Uniqueness Critical",
    icon: "fa-solid fa-repeat",
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-500",
    mainStat: "0",
    subText: "Password reuse",
    detailedDesc: "Password reuse across multiple accounts creates a single point of failure. If one account is compromised, all accounts with the same password become vulnerable. The average person reuses passwords across 5-10 accounts.",
    keyPoints: [
      "65% of users reuse passwords",
      "Average user has 100+ accounts",
      "Data breaches expose 24 billion passwords annually",
      "Password managers can generate unique passwords"
    ],
    recommendation: "Use unique passwords for every account"
  },
  {
    id: 4,
    number: "4",
    title: "Cracking Comparsion",
    icon: "fa-solid fa-bolt",
    color: "text-red-500",
    bgColor: "bg-red-50",
    borderColor: "border-red-500",
    mainStat: "200+ yrs",
    subText: "2 hour for 8 character and 200 years for 12+ character",
    detailedDesc: "Password reuse across multiple accounts creates a single point of failure. If one account is compromised, all accounts with the same password become vulnerable. The average person reuses passwords across 5-10 accounts.",
    keyPoints: [
      "65% of users reuse passwords",
      "Average user has 100+ accounts",
      "Data breaches expose 24 billion passwords annually",
      "Password managers can generate unique passwords"
    ],
    recommendation: "Use long passwords for every account"
  },
  {
    id: 5,
    number: "5",
    title: "Attacks",
    icon: "fa-solid fa-crosshairs",
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-500",
    mainStat: "81%",
    subText: "of breaches involve weak/stolen passwords",
    detailedDesc: "Password reuse across multiple accounts creates a single point of failure. If one account is compromised, all accounts with the same password become vulnerable. The average person reuses passwords across 5-10 accounts.",
    keyPoints: [
      "65% of users reuse passwords",
      "Average user has 100+ accounts",
      "Data breaches expose 24 billion passwords annually",
      "Password managers can generate unique passwords"
    ],
    recommendation: "Use long passwords for every account"
  }
];

export default function Slide12({ isActive }: { isActive: boolean }) {
  const [selectedEssential, setSelectedEssential] = useState<number | null>(1);

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full display-none'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-green-50/20">
        <SlideHeader />
        
        <div className="flex-1 px-4 md:px-8 py-6 md:py-10">
          <div className="max-w-7xl mx-auto h-full flex flex-col justify-center">
            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 md:mb-12"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700 mb-3 md:mb-4">
                Password Security Fundamentals
              </h2>
            </motion.div>

            {/* Lock Icon */}
            <div className="flex justify-center mb-8 md:mb-12">
              <div className="relative">
                <i className="fas fa-lock text-6xl md:text-8xl text-blue-600 animate-pulse"></i>
                <div className="absolute -top-2 -right-2">
                  <i className="fas fa-shield-alt text-2xl text-green-600 animate-bounce"></i>
                </div>
              </div>
            </div>

            {/* Numbered Navigation Buttons */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center space-x-4 md:space-x-8 mb-8 md:mb-12"
            >
              {passwordEssentials.map((essential) => (
                <motion.button
                  key={essential.id}
                  onClick={() => setSelectedEssential(essential.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center justify-center transition-all duration-300 ${
                    selectedEssential === essential.id ? 'scale-110' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-3 border-4 ${
                    selectedEssential === essential.id 
                      ? `${essential.borderColor} bg-white shadow-xl` 
                      : 'border-gray-300 bg-white'
                  }`}>
                    <span className={`text-2xl md:text-3xl font-bold ${
                      selectedEssential === essential.id ? essential.color : 'text-gray-600'
                    }`}>
                      {essential.number}
                    </span>
                  </div>
                  <span className={`text-sm md:text-base font-semibold ${
                    selectedEssential === essential.id ? essential.color : 'text-gray-600'
                  }`}>
                    {essential.title.split(' ')[0]}
                  </span>
                </motion.button>
              ))}
            </motion.div>

            {/* Essentials Cards - Always Visible */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-16">
              {passwordEssentials.map((essential) => (
                <motion.div
                  key={essential.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: essential.id * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className={`${essential.bgColor} rounded-xl p-6 md:p-8 shadow-lg border-t-4 ${essential.borderColor} transition-all ${
                    selectedEssential === essential.id ? 'ring-2 ring-blue-400 ring-offset-2' : essential.id > 3? 'hidden':'invisible'
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-4xl md:text-5xl mb-4 ${essential.color}`}>
                      <i className={essential.icon}></i>
                    </div>
                    <h4 className={`text-xl md:text-2xl font-bold ${essential.color} mb-4`}>
                      {essential.title}
                    </h4>
                    <div className={`text-4xl md:text-5xl lg:text-6xl font-bold ${essential.color} mb-3`}>
                      {essential.mainStat}
                    </div>
                    <div className="text-base md:text-lg lg:text-xl font-medium text-gray-700">
                      {essential.subText}
                    </div>
                    {selectedEssential === essential.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-4 pt-4 border-t border-gray-300"
                      >
                        <div className={`text-sm ${essential.color} font-semibold flex items-center justify-center`}>
                          <i className="fas fa-lightbulb mr-1"></i>
                          {essential.recommendation}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Detailed Essential Information */}
            <AnimatePresence mode="wait">
              {selectedEssential && (
                <motion.div
                  key={selectedEssential}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="mb-8 md:mb-12"
                >
                  <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
                      {/* Left: Icon and Basic Info */}
                      <div className="flex items-center space-x-4">
                        <div className={`p-4 rounded-xl ${passwordEssentials[selectedEssential - 1].bgColor}`}>
                          <i className={`${passwordEssentials[selectedEssential - 1].icon} text-3xl md:text-4xl ${passwordEssentials[selectedEssential - 1].color}`}></i>
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-blue-700">
                            {passwordEssentials[selectedEssential - 1].title}
                          </h3>
                          <p className="text-gray-600">
                            {passwordEssentials[selectedEssential - 1].subText}
                          </p>
                        </div>
                      </div>
                    </div>                                       
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}