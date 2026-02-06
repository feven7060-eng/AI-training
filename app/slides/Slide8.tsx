// app/presentation/slides/Slide8.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Slide8({ isActive }: { isActive: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-blue-50">
        <SlideHeader />
        
        <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-8">
          <div className="text-center mx-auto">
            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 md:mb-12"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700 mb-3 md:mb-4">
                Phishing Practice
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-700">
                Interactive exercise to identify phishing attempts
              </p>
            </motion.div>

            {/* Google Phishing Quiz Link */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative mb-8 md:mb-12"
            >
              <a 
                href="https://phishing-exam-eaii-coss.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative bg-white rounded-2xl shadow-xl p-6 md:p-8 border-2 border-transparent hover:border-blue-500 transition-all duration-300 group">
                  {/* Badge */}
                  <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 bg-red-600 text-white text-xs md:text-sm font-bold px-3 py-1 rounded-full z-10 animate-pulse">
                    <i className="fas fa-external-link-alt mr-1"></i>
                    Interactive
                  </div>
                  
                  {/* Main Image */}
                  <div className="relative w-full mx-auto">
                    <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg mb-6">
                      {!imageError ? (
                        <Image
                          src="/phishing.png"
                          alt="Google Phishing Quiz Interface"
                          fill
                          className="group-hover:scale-105 transition-transform duration-500"
                          priority
                          onError={() => setImageError(true)}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-100 to-red-100 flex items-center justify-center">
                          <div className="text-center">
                            <i className="fas fa-shield-alt text-6xl text-blue-600 mb-4"></i>
                            <p className="text-xl text-gray-700">Google Phishing Quiz</p>
                          </div>
                        </div>
                      )}     
                      </div>           
                    
                    {/* Play Button Animation */}
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                      >
                        <div className="bg-white/80 backdrop-blur-sm w-20 h-20 rounded-full flex items-center justify-center shadow-2xl">
                          <i className="fas fa-play text-3xl text-red-600"></i>
                        </div>
                      </motion.div>
                    )}
                  </div>                              
                </div>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}