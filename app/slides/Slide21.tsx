// app/presentation/slides/Slide21.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Slide21({ isActive }: { isActive: boolean }) {
  const [showContent, setShowContent] = useState(false);
  const [showFace, setShowFace] = useState(false);
  const [faceDistortion, setFaceDistortion] = useState(false);
  const [showVoiceWave, setShowVoiceWave] = useState(false);
  const [showThreat, setShowThreat] = useState(false);
  const [showProtection, setShowProtection] = useState(false);

  // Trigger animations sequentially
  useEffect(() => {
    if (isActive) {
      const timer1 = setTimeout(() => setShowContent(true), 300);
      const timer2 = setTimeout(() => setShowFace(true), 800);
      const timer3 = setTimeout(() => setFaceDistortion(true), 1500);
      const timer4 = setTimeout(() => setShowVoiceWave(true), 2200);
      const timer5 = setTimeout(() => setShowThreat(true), 3000);
      const timer6 = setTimeout(() => setShowProtection(true), 3800);
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
        clearTimeout(timer5);
        clearTimeout(timer6);
        setShowContent(false);
        setShowFace(false);
        setFaceDistortion(false);
        setShowVoiceWave(false);
        setShowThreat(false);
        setShowProtection(false);
      };
    }
  }, [isActive]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={isActive ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${!isActive? "dispay-none" : ""}`}
    >
      <div className="h-screen flex flex-col bg-white">
        <SlideHeader />
        
        <div className="flex-1 overflow-hidden px-4 md:px-8 py-4">
          <div className="mx-auto h-full flex flex-col">
            {/* Title */}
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
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Deepfake & Impersonation Risks
              </h2>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={showContent ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl text-gray-600"
              >
                Deepfake technology threats targeting executives and mitigation strategies
              </motion.p>
            </motion.div>

            {/* Main Content - Two Columns */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={showContent ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1"
            >
              {/* Left Column - Deepfake Threat */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={showContent ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-gray-50 rounded-xl shadow-lg p-6 h-full border-2"
                style={{ borderTopColor: '#d32f2f', borderColor: '#e5e7eb' }}
              >
                {/* Column Header */}
                <motion.div 
                  className="flex items-center justify-center mb-8"
                  initial={{ opacity: 0, y: -20 }}
                  animate={showContent ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <motion.i 
                    className="fas fa-robot text-4xl mr-4"
                    style={{ color: '#d32f2f' }}
                    animate={showContent ? { 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0],
                      transition: { duration: 0.8, delay: 0.6 }
                    } : {}}
                  ></motion.i>
                  <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#d32f2f' }}>
                    Deepfake Technology
                  </h3>
                </motion.div>

                {/* Face Visualization */}
                <motion.div 
                  className="relative mx-auto mb-8"
                  animate={showFace ? { 
                    scale: [0.8, 1],
                    transition: { duration: 0.5 }
                  } : {}}
                >
                  <div className="relative w-48 h-48 mx-auto">
                    {/* Face Outline */}
                    <motion.div 
                      className="absolute inset-0 rounded-full border-4"
                      style={{ borderColor: '#d32f2f' }}
                      animate={showFace ? { 
                        borderWidth: [4, 6, 4],
                        transition: { duration: 2, repeat: Infinity }
                      } : {}}
                    />
                    
                    {/* Distorted Face Grid */}
                    <div className="absolute inset-4 grid grid-cols-3 grid-rows-3 gap-1">
                      {[...Array(9)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="bg-gradient-to-br from-red-100 to-red-200 rounded"
                          animate={faceDistortion ? { 
                            scale: [1, Math.random() * 0.5 + 0.75, 1],
                            rotate: [0, Math.random() * 10 - 5, 0],
                            transition: { duration: 0.8 }
                          } : {}}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Threat Description */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={showThreat ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="space-y-4"
                >
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-gray-800 mb-3">AI-Generated Synthetic Media</h4>
                    <p className="text-gray-600">
                      Advanced neural networks create realistic but fake audio, video, and images
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-red-50 rounded-lg">
                      <div className="text-3xl font-bold text-red-600 mb-2">Voice</div>
                      <p className="text-sm text-gray-600">Cloning & Synthesis</p>
                    </div>
                    <div className="text-center p-3 bg-red-50 rounded-lg">
                      <div className="text-3xl font-bold text-red-600 mb-2">Video</div>
                      <p className="text-sm text-gray-600">Face Swapping</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Right Column - Impersonation Threat */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={showContent ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-gray-50 rounded-xl shadow-lg p-6 h-full border-2"
                style={{ borderTopColor: '#f59e0b', borderColor: '#e5e7eb' }}
              >
                {/* Column Header */}
                <motion.div 
                  className="flex items-center justify-center mb-8"
                  initial={{ opacity: 0, y: -20 }}
                  animate={showContent ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <motion.i 
                    className="fas fa-user-secret text-4xl mr-4"
                    style={{ color: '#f59e0b' }}
                    animate={showContent ? { 
                      scale: [1, 1.3, 1],
                      transition: { duration: 0.5, delay: 0.7 }
                    } : {}}
                  ></motion.i>
                  <h3 className="text-2xl md:text-3xl font-bold" style={{ color: '#f59e0b' }}>
                    Impersonation Attacks
                  </h3>
                </motion.div>

                {/* Voice Wave Visualization */}
                <motion.div 
                  className="relative mx-auto mb-8"
                  animate={showVoiceWave ? { 
                    scale: [0.8, 1],
                    transition: { duration: 0.5 }
                  } : {}}
                >
                  <div className="w-full h-32 relative">
                    {/* Voice Wave Lines */}
                    {[...Array(7)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                        style={{ 
                          left: `${i * 14}%`,
                          width: '12%'
                        }}
                        animate={showVoiceWave ? { 
                          height: [2, 40, 2],
                          opacity: [0.3, 1, 0.3],
                          transition: { 
                            duration: 1.5,
                            delay: i * 0.1,
                            repeat: Infinity,
                            repeatDelay: 2
                          }
                        } : {}}
                      />
                    ))}
                  </div>
                </motion.div>

                {/* Threat Description */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={showThreat ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  className="space-y-4"
                >
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-gray-800 mb-3">Identity Fraud Techniques</h4>
                    <p className="text-gray-600">
                      Using synthetic media to impersonate executives for fraud and deception
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-amber-50 rounded-lg">
                      <div className="text-3xl font-bold text-amber-600 mb-2">Financial</div>
                      <p className="text-sm text-gray-600">Wire Transfer Fraud</p>
                    </div>
                    <div className="text-center p-3 bg-amber-50 rounded-lg">
                      <div className="text-3xl font-bold text-amber-600 mb-2">Social</div>
                      <p className="text-sm text-gray-600">Engineering Attacks</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}