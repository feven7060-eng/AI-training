// app/presentation/slides/Slide10.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const tailgatingScenarios = [
  {
    id: 1,
    number: "1",
    title: "Hold the Door",
    icon: "fa-solid fa-hands-helping",
    color: "text-red-600",
    detailedDesc: "The attacker politely asks to be let in, often carrying items or appearing rushed. This exploits people's natural tendency to be helpful and courteous.",
    technique: "Social Engineering",
    prevention: "Politely refuse and direct to proper entry procedures",
    frequency: "35% of successful tailgating attempts"
  },
  {
    id: 2,
    number: "2",
    title: "Delivery Person",
    icon: "fa-solid fa-box",
    color: "text-blue-600",
    detailedDesc: "Posing as delivery personnel with packages, food, or equipment. Attackers use uniforms, clipboards, or fake delivery manifests to appear legitimate.",
    technique: "Impersonation",
    prevention: "Verify delivery schedules, use separate delivery entrances",
    frequency: "25% of successful tailgating attempts"
  },
  {
    id: 3,
    number: "3",
    title: "Forgot My Badge",
    icon: "fa-solid fa-id-card",
    color: "text-orange-500",
    detailedDesc: "Claiming to have forgotten access credentials, often targeting busy entry times. May pretend to be a new employee or visiting professional.",
    technique: "Deception",
    prevention: "Require verification through security or reception",
    frequency: "20% of successful tailgating attempts"
  },
  {
    id: 4,
    number: "4",
    title: "Coffee/Water Break",
    icon: "fa-solid fa-coffee",
    color: "text-red-600",
    detailedDesc: "Following employees returning from breaks, often holding a coffee cup or water bottle to appear as part of the workforce.",
    technique: "Blending In",
    prevention: "Maintain awareness of surroundings, challenge unfamiliar faces",
    frequency: "12% of successful tailgating attempts"
  },
  {
    id: 5,
    number: "5",
    title: "Maintenance Worker",
    icon: "fa-solid fa-toolbox",
    color: "text-blue-600",
    detailedDesc: "Dressed as maintenance, IT, or cleaning staff with tools or equipment. Often uses technical jargon to appear legitimate.",
    technique: "Professional Impersonation",
    prevention: "Validate work orders, use escort procedures",
    frequency: "5% of successful tailgating attempts"
  },
  {
    id: 6,
    number: "6",
    title: "Distracted Entry",
    icon: "fa-solid fa-phone",
    color: "text-orange-500",
    detailedDesc: "Entering behind employees who are distracted by phones, conversations, or other activities. Relies on lack of attention at entry points.",
    technique: "Opportunistic",
    prevention: "Focus on security procedures, avoid distractions",
    frequency: "3% of successful tailgating attempts"
  }
];

const tailgatingStats = [
  {
    id: 1,
    title: "Success Rate",
    icon: "fa-solid fa-chart-line",
    color: "red",
    stat: "70-80%",
    description: "of tailgating attempts are successful",
    details: "In penetration tests, tailgating has a 70-80% success rate, making it one of the most effective physical security breaches."
  },
  {
    id: 2,
    title: "Time to Breach",
    icon: "fa-solid fa-clock",
    color: "blue",
    stat: "Under 30s",
    description: "average time to gain unauthorized access",
    details: "Most tailgating incidents occur in under 30 seconds, often exploiting brief moments when doors are propped open or multiple people enter."
  }
];

export default function Slide10({ isActive }: { isActive: boolean }) {
  const [selectedScenario, setSelectedScenario] = useState<number | null>(1);

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full display-none'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-blue-50/20">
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
                Tailgating
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-700">
                Physical security breach where unauthorized persons follow authorized individuals into restricted areas
              </p>
            </motion.div>

            {/* Scenario Title */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 md:mb-8"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-blue-700 mb-4 flex items-center justify-center">
                <i className="fa-solid fa-list-check mr-3"></i>
                Common Tailgating Scenarios
              </h3>
              <p className="text-gray-600 text-center">
                Click on any scenario to see detailed information
              </p>
            </motion.div>

            {/* Scenario Cards - 6 Columns */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mb-8 md:mb-12">
              {tailgatingScenarios.map((scenario) => (
                <motion.button
                  key={scenario.id}
                  onClick={() => setSelectedScenario(scenario.id)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: scenario.id * 0.05 }}
                  whileHover={{ 
                    scale: 1.05,
                    y: -5
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 ${
                    selectedScenario === scenario.id
                      ? 'bg-white shadow-xl border-2 border-blue-500'
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <div className={`text-3xl md:text-4xl mb-3 ${scenario.color}`}>
                    <i className={scenario.icon}></i>
                  </div>
                  <h4 className="text-sm md:text-base font-bold text-gray-800 text-center leading-tight">
                    {scenario.title}
                  </h4>
                  <div className="mt-2">
                    <div className={`h-1 w-6 rounded-full ${
                      scenario.color === 'text-red-600' ? 'bg-red-600' :
                      scenario.color === 'text-blue-600' ? 'bg-blue-600' :
                      'bg-orange-500'
                    }`}></div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Detailed Scenario Information */}
            <AnimatePresence mode="wait">
              {selectedScenario && (
                <motion.div
                  key={selectedScenario}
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
                        <div className={`p-4 rounded-xl ${
                          tailgatingScenarios[selectedScenario - 1].color === 'text-red-600' ? 'bg-red-50' :
                          tailgatingScenarios[selectedScenario - 1].color === 'text-blue-600' ? 'bg-blue-50' :
                          'bg-orange-50'
                        }`}>
                          <i className={`${tailgatingScenarios[selectedScenario - 1].icon} text-3xl md:text-4xl ${
                            tailgatingScenarios[selectedScenario - 1].color
                          }`}></i>
                        </div>
                        <div>
                          <div className="flex items-center mb-2">
                            <div className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center mr-3">
                              <span className="font-bold">{selectedScenario}</span>
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold text-blue-700">
                              {tailgatingScenarios[selectedScenario - 1].title}
                            </h3>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <i className="fas fa-chart-pie mr-1"></i>
                            <span>{tailgatingScenarios[selectedScenario - 1].frequency}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Right: Technique Tag */}
                      <div className="ml-auto">
                        <div className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
                          <i className="fas fa-user-secret mr-1"></i>
                          {tailgatingScenarios[selectedScenario - 1].technique}
                        </div>
                      </div>
                    </div>
                    
                    {/* Detailed Description */}
                    <div className="mb-6">
                      <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                        <i className="fas fa-info-circle text-blue-600 mr-2"></i>
                        How It Works
                      </h4>
                      <p className="text-gray-700 leading-relaxed">
                        {tailgatingScenarios[selectedScenario - 1].detailedDesc}
                      </p>
                    </div>
                    
                    {/* Prevention */}
                    <div>
                      <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                        <i className="fas fa-shield-alt text-green-600 mr-2"></i>
                        Prevention Strategy
                      </h4>
                      <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                        <p className="text-gray-700">
                          <strong>Recommended Action:</strong> {tailgatingScenarios[selectedScenario - 1].prevention}
                        </p>
                        <div className="flex items-center mt-2 text-green-700">
                          <i className="fas fa-lightbulb mr-2"></i>
                          <span className="text-sm">
                            Always verify credentials before allowing entry
                          </span>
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