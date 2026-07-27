// app/presentation/slides/Slide7.tsx - Carousel Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const phishingTypes = [
  {
    id: 1,
    name: "Spear Phishing",
    icon: "fa-solid fa-bullseye",
    color: "red",
    gradient: "from-red-600 to-orange-500",
    description: "Highly personalized attacks on specific individuals or roles",
    details: "Uses personal information to create convincing emails targeting specific employees",
    stats: "65% are targeted attacks"
  },
  {
    id: 2,
    name: "Mass Phishing",
    icon: "fa-solid fa-broadcast-tower",
    color: "blue",
    gradient: "from-blue-600 to-orange-500",
    description: "Generic attacks sent to thousands of recipients simultaneously",
    details: "Spam emails with malicious links sent to broad audiences",
    stats: "35% of phishing attacks"
  },
  {
    id: 3,
    name: "Whaling",
    icon: "fa-solid fa-crown",
    color: "orange",
    gradient: "from-orange-500 to-red-600",
    description: "Sophisticated attacks focused on C-level executives and leadership",
    details: "Targets CEOs, CFOs with urgent business requests",
    stats: "Avg. $1.5M loss per attack"
  },
  {
    id: 4,
    name: "Vishing",
    icon: "fa-solid fa-phone-slash",
    color: "green",
    gradient: "from-red-600 to-green-700",
    description: "Phishing attacks conducted through phone calls",
    details: "Voice calls pretending to be IT support or authorities",
    stats: "300% increase since 2020"
  },
  {
    id: 5,
    name: "Smishing",
    icon: "fa-solid fa-mobile-screen-button",
    color: "purple",
    gradient: "from-green-700 to-purple-900",
    description: "Phishing attacks conducted through text messages",
    details: "Text messages with malicious links or urgent requests",
    stats: "23% increase since 2020"
  }
];

export default function Slide7Three({ isActive }: { isActive: boolean }) {
  const [selectedType, setSelectedType] = useState(2);

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />
        
        <div className="flex-1 px-4 md:px-8 py-3 md:py-5">
          <div className="max-w-7xl mx-auto h-full flex flex-col justify-center">
            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mb-4 md:mb-6"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700 mb-3 md:mb-4">
                Phishing Types
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-700">
                Different categories of phishing attacks based on target and methodology
              </p>
            </motion.div>

            {/* Type Selection */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 mb-4 md:mb-6"
            >
              {phishingTypes.map((type, index) => (
                <motion.button
                  key={type.id}
                  onClick={() => setSelectedType(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 ${
                    selectedType === index 
                      ? 'bg-white shadow-xl border-2 border-blue-500' 
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <i className={`${type.icon} text-3xl md:text-4xl mb-3 ${
                    type.color === 'red' ? 'text-red-600' :
                    type.color === 'blue' ? 'text-blue-600' :
                    type.color === 'orange' ? 'text-orange-500' :
                    type.color === 'green' ? 'text-green-700' : 'text-purple-900'
                  }`}></i>
                  <span className="text-sm md:text-base font-semibold text-gray-800 text-center">
                    {type.name}
                  </span>
                </motion.button>
              ))}
            </motion.div>

            {/* Details Display */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedType}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row items-center">
                  {/* Left: Icon and Stats */}
                  <div className="md:w-1/3 text-center mb-6 md:mb-0">
                    <div className="inline-block p-6 rounded-full bg-gradient-to-r from-gray-50 to-white mb-4">
                      <i className={`${phishingTypes[selectedType].icon} text-6xl ${
                        phishingTypes[selectedType].color === 'red' ? 'text-red-600' :
                        phishingTypes[selectedType].color === 'blue' ? 'text-blue-600' :
                        phishingTypes[selectedType].color === 'orange' ? 'text-orange-500' :
                        phishingTypes[selectedType].color === 'green' ? 'text-green-700' : 'text-purple-900'
                      }`}></i>
                    </div>
                    <div className={`text-3xl font-bold mb-2 ${
                      phishingTypes[selectedType].color === 'red' ? 'text-red-600' :
                      phishingTypes[selectedType].color === 'blue' ? 'text-blue-600' :
                      phishingTypes[selectedType].color === 'orange' ? 'text-orange-500' :
                      phishingTypes[selectedType].color === 'green' ? 'text-green-700' : 'text-purple-900'
                    }`}>
                      {phishingTypes[selectedType].stats}
                    </div>
                  </div>
                  
                  {/* Right: Details */}
                  <div className="md:w-2/3 md:pl-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-blue-700 mb-4">
                      {phishingTypes[selectedType].name}
                    </h3>
                    <p className="text-lg text-gray-700 mb-4">
                      {phishingTypes[selectedType].description}
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-800">
                        {phishingTypes[selectedType].details}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Gradient Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <div className="h-2 rounded-full bg-gradient-to-r from-red-600 via-orange-500 via-blue-600 via-green-700 to-purple-900"></div>
              <div className="flex justify-between mt-2 text-xs text-gray-600">
                <span>Targeted</span>
                <span>Broad</span>
                <span>Executive</span>
                <span>Voice</span>
                <span>SMS</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}