// app/presentation/slides/Slide9.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const usbStats = [
  {
    id: 1,
    number: "1",
    title: "Curiosity Factor",
    icon: "fas fa-search",
    color: "text-red-600",
    bgColor: "bg-red-50",
    mainStat: "48%",
    subText: "of people will plug in a found USB",
    detailedDesc: "Nearly half of all people will connect an unknown USB device out of curiosity. This human behavior is exploited by attackers who drop infected USB drives in parking lots, restrooms, or common areas.",
    keyPoints: [
      "Curiosity is the primary driver (65%)",
      "Desire to return lost property (25%)",
      "Belief it's work-related (10%)",
      "Average response time: 6 minutes"
    ],
    recommendation: "Never plug in unknown USB devices"
  },
  {
    id: 2,
    number: "2",
    title: "Success Rate",
    icon: "fas fa-chart-line",
    color: "text-red-600",
    bgColor: "bg-red-50",
    mainStat: "68%",
    subText: "success rate in corporate tests",
    detailedDesc: "In controlled security tests, USB baiting achieves a 68% success rate. This is significantly higher than many digital attack vectors because it bypasses technical security controls and exploits human psychology directly.",
    keyPoints: [
      "Corporate environments: 68% success",
      "Government offices: 72% success",
      "Educational institutions: 80% success",
      "Healthcare facilities: 65% success"
    ],
    recommendation: "Implement USB port controls"
  },
  {
    id: 3,
    number: "3",
    title: "Activation Rate",
    icon: "fas fa-power-off",
    color: "text-red-600",
    bgColor: "bg-red-50",
    mainStat: "90%",
    subText: "of dropped USBs are activated",
    detailedDesc: "Once a USB device is plugged in, 90% of them successfully execute their payload. Modern USB attacks can bypass Autorun restrictions and execute automatically or with minimal user interaction.",
    keyPoints: [
      "Automatic execution: 60%",
      "Manual file opening: 30%",
      "OS autorun features: 10%",
      "Average infection time: 3 seconds"
    ],
    recommendation: "Disable USB autorun features"
  }
];

const attackComparison = [
  {
    id: 1,
    title: "USB Baiting",
    stat: "68%",
    color: "red",
    description: "Higher success rate due to physical element and curiosity",
    details: "Physical access bypasses technical defenses. People feel less threatened by physical objects than digital communications.",
    icon: "fas fa-usb"
  },
  {
    id: 2,
    title: "Phishing",
    stat: "25%",
    color: "blue",
    description: "Average click-through rate in corporate environments",
    details: "Email filtering and awareness training have reduced success rates, but phishing remains prevalent due to scale.",
    icon: "fas fa-envelope"
  }
];

export default function Slide9({ isActive }: { isActive: boolean }) {
  const [selectedStat, setSelectedStat] = useState<number | null>(1);

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full display-none'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-red-50/20">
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
                USB Baiting
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-700">
                Physical social engineering attack exploiting human curiosity with infected storage devices
              </p>
            </motion.div>

            {/* USB Icon */}
            <div className="flex justify-center mb-8 md:mb-12">
              <div className="relative">
                <i className="fas fa-usb text-6xl md:text-8xl text-red-600 animate-pulse"></i>
                <div className="absolute -top-2 -right-2">
                  <i className="fas fa-exclamation-triangle text-2xl text-orange-500 animate-bounce"></i>
                </div>
              </div>
            </div>

            {/* Numbered Navigation Buttons */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center space-x-4 md:space-x-8 mb-8 md:mb-12"
            >
              {usbStats.map((stat) => (
                <motion.button
                  key={stat.id}
                  onClick={() => setSelectedStat(stat.id)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center justify-center transition-all duration-300 ${
                    selectedStat === stat.id ? 'scale-110' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-3 border-4 ${
                    selectedStat === stat.id 
                      ? 'border-red-500 bg-white shadow-xl' 
                      : 'border-gray-300 bg-white'
                  }`}>
                    <span className={`text-2xl md:text-3xl font-bold ${
                      selectedStat === stat.id ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {stat.number}
                    </span>
                  </div>
                  <span className={`text-sm md:text-base font-semibold ${
                    selectedStat === stat.id ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {stat.title}
                  </span>
                </motion.button>
              ))}
            </motion.div>

            {/* Main Stats Display - Always Visible */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-16">
              {usbStats.map((stat) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: stat.id * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className={`bg-white rounded-xl p-6 md:p-8 shadow-lg border-t-4 border-red-600 transition-all ${
                    selectedStat === stat.id ? 'ring-2 ring-red-400 ring-offset-2' : 'invisible'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-red-600 mb-3 md:mb-4">
                      {stat.mainStat}
                    </div>
                    <div className="text-base md:text-lg lg:text-xl font-medium text-gray-700">
                      {stat.subText}
                    </div>
                    {selectedStat === stat.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-4 pt-4 border-t border-gray-200"
                      >
                        <div className="text-sm text-red-600 font-semibold flex items-center justify-center">
                          <i className="fas fa-lightbulb mr-1"></i>
                          {stat.recommendation}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}