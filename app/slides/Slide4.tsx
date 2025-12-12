// app/presentation/slides/Slide4.tsx - Alternative with Animation
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function Slide4({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full display-none'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-red-50">
        <SlideHeader />
        
        <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-8 md:py-12">
          <div className="text-center max-w-4xl mx-auto">
            {/* Animated Main Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8 md:mb-12 lg:mb-16"
            >
              <div className="relative">
                {/* Floating People Icon */}
                <div className="relative mb-6 md:mb-8 lg:mb-10">
                  <i className="fas fa-users text-6xl md:text-8xl lg:text-9xl text-red-600 animate-pulse"></i>
                  <div className="absolute -top-2 -right-2">
                    <i className="fas fa-brain text-2xl md:text-3xl text-blue-600 animate-bounce"></i>
                  </div>
                </div>
                
                {/* Title with Gradient */}
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent mb-4 md:mb-6 lg:mb-8">
                  The Art of Human Hacking
                </h2>
                
                {/* Description with Icon */}
                <div className="flex items-start justify-center">
                  <i className="fas fa-shield text-xl text-gray-400 mr-3 mt-1 hidden md:block"></i>
                  <p className="text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed md:leading-loose text-left">
                    Social engineering bypasses <span className="font-semibold text-red-600">technical defenses</span> by manipulating the <span className="font-semibold text-blue-600">human element</span> - 
                    the most vulnerable link in any security chain.
                  </p>
                </div>
              </div>
            </motion.div>
            
            {/* Animated Warning Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              className="mt-8 md:mt-12 lg:mt-16"
            >
              <div className="inline-flex flex-col md:flex-row items-center bg-gradient-to-r from-red-50 to-orange-50 px-4 md:px-6 lg:px-8 py-4 md:py-5 rounded-2xl border-2 border-red-300 shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-2xl">
                <div className="mb-3 md:mb-0 md:mr-4">
                  <i className="fas fa-exclamation-triangle text-red-600 text-2xl md:text-3xl lg:text-4xl animate-pulse"></i>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-base md:text-lg lg:text-xl text-gray-800 font-medium">
                    <span className="text-red-700 font-bold block md:inline">Critical Insight:</span>{" "}
                    <span className="italic">No firewall can stop a convincing phone call or a persuasive email</span>
                  </p>
                </div>
              </div>
            </motion.div>
            
            {/* Additional Stats (Optional) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto"
            >
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center">
                  <i className="fas fa-chart-line text-blue-600 text-xl mr-3"></i>
                  <div>
                    <p className="text-sm text-gray-600">Success Rate</p>
                    <p className="text-lg font-bold text-red-600">90%+</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex items-center">
                  <i className="fas fa-user-friends text-orange-600 text-xl mr-3"></i>
                  <div>
                    <p className="text-sm text-gray-600">Primary Target</p>
                    <p className="text-lg font-bold text-blue-600">Human Psychology</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}