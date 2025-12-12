// app/presentation/slides/Slide5.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const phishingStats = [
  {
    id: 1,
    number: "1",
    title: "Attack Prevalence",
    icon: "fas fa-chart-line",
    color: "text-red-600",
    bgColor: "bg-red-50",
    mainStat: "91%",
    subText: "of all cyber attacks start with phishing",
    detailedDesc: "Phishing remains the #1 attack vector, accounting for 91% of all cyber attacks globally. This includes both targeted spear phishing and broad spam campaigns. Email remains the primary delivery method (96%), with mobile phishing growing at 85% annually.",
    keyPoints: [
      "96% delivered via email",
      "85% annual growth in mobile phishing",
      "Average organization receives 1,185 phishing emails per month",
      "Spear phishing accounts for 65% of targeted attacks"
    ],
    trend: "Increasing by 15% annually"
  },
  {
    id: 2,
    number: "2",
    title: "Success Rate",
    icon: "fas fa-percentage",
    color: "text-red-600",
    bgColor: "bg-red-50",
    mainStat: "25%",
    subText: "average phishing success rate",
    detailedDesc: "Despite security awareness, 25% of phishing emails are still opened by employees. This leads to credential theft, malware installation, and data breaches. The success rate varies by industry, with healthcare (35%) and education (30%) being most vulnerable.",
    keyPoints: [
      "Healthcare: 35% success rate",
      "Education: 30% success rate",
      "Finance: 20% success rate",
      "Technology: 15% success rate"
    ],
    trend: "Decreasing by 5% annually with training"
  },
  {
    id: 3,
    number: "3",
    title: "Financial Impact",
    icon: "fas fa-dollar-sign",
    color: "text-red-600",
    bgColor: "bg-red-50",
    mainStat: "$4.65M",
    subText: "average cost of phishing attack",
    detailedDesc: "The average cost of a phishing attack has risen to $4.65 million per incident. This includes direct financial loss, business disruption, recovery costs, and reputational damage. Ransomware attacks via phishing average $1.85 million in ransom demands.",
    keyPoints: [
      "Ransomware average: $1.85M ransom",
      "Business email compromise: $1.77M average loss",
      "Recovery costs: $1.2M average",
      "Reputational damage: Hard to quantify"
    ],
    trend: "Increasing by 30% annually"
  }
];

const trainingComparison = [
  {
    id: 1,
    title: "With Regular Training",
    icon: "fas fa-graduation-cap",
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-500",
    stat: "↓ 70%",
    description: "Reduction in phishing susceptibility",
    details: "Organizations with regular security awareness training see phishing click rates drop by up to 70%. Monthly simulated phishing exercises and immediate feedback are most effective."
  },
  {
    id: 2,
    title: "Without Training",
    icon: "fas fa-exclamation-triangle",
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-500",
    stat: "↑ 300%",
    description: "Increase in phishing attack success",
    details: "Organizations without regular training see phishing success rates increase by 300%. New employees are 3x more likely to fall for phishing attacks without proper onboarding."
  }
];

export default function Slide5({ isActive }: { isActive: boolean }) {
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
                Phishing Statistics
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-700">
                The most prevalent social engineering attack targeting organizations worldwide
              </p>
            </motion.div>

            {/* Numbered Navigation Buttons */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center space-x-4 md:space-x-8 mb-8 md:mb-12"
            >
              {phishingStats.map((stat) => (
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
              {phishingStats.map((stat) => (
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
                        <div className="text-sm text-red-600 font-semibold">
                          <i className="fas fa-arrow-trend-up mr-1"></i>
                          Trend: {stat.trend}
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