// app/presentation/slides/Slide21.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const waveHeights = [28, 56, 40, 72, 36, 64, 24];

export default function Slide21({ isActive }: { isActive: boolean }) {
  const [showContent, setShowContent] = useState(false);
  const [showFace, setShowFace] = useState(false);
  const [faceDistortion, setFaceDistortion] = useState(false);
  const [showVoiceWave, setShowVoiceWave] = useState(false);
  const [showThreat, setShowThreat] = useState(false);

  useEffect(() => {
    if (isActive) {
      const timer1 = setTimeout(() => setShowContent(true), 200);
      const timer2 = setTimeout(() => setShowFace(true), 500);
      const timer3 = setTimeout(() => setFaceDistortion(true), 1100);
      const timer4 = setTimeout(() => setShowVoiceWave(true), 1400);
      const timer5 = setTimeout(() => setShowThreat(true), 1800);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
        clearTimeout(timer5);
        setShowContent(false);
        setShowFace(false);
        setFaceDistortion(false);
        setShowVoiceWave(false);
        setShowThreat(false);
      };
    }
  }, [isActive]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={isActive ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${!isActive ? 'hidden' : ''}`}
    >
      <div className="h-screen flex flex-col bg-gradient-to-br from-white via-red-50/40 to-amber-50/50">
        <SlideHeader />

        <div className="flex-1 overflow-hidden px-4 md:px-8 py-3 md:py-4">
          <div className="mx-auto h-full max-w-6xl flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: -24 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-center mb-3 md:mb-4"
            >
              <h2 className="text-3xl md:text-5xl font-black tracking-tight text-gray-900">
                <span className="text-red-600">Deepfake</span> & Impersonation Risks
              </h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={showContent ? { opacity: 1 } : {}}
                transition={{ duration: 0.4 }}
                className="mt-2 text-base md:text-xl text-gray-700"
              >
                A stolen face. A cloned voice. A request that sounds real.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={showContent ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5 flex-1 min-h-0"
            >
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={showContent ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl shadow-xl border-t-8 border-red-600 p-4 md:p-5 h-full flex flex-col"
              >
                <div className="flex items-center justify-center gap-3 mb-3">
                  <motion.i
                    className="fas fa-mask text-3xl md:text-4xl text-red-600"
                    animate={showFace ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ duration: 0.6 }}
                  ></motion.i>
                  <h3 className="text-2xl md:text-3xl font-black text-red-600">
                    Deepfake Technology
                  </h3>
                </div>

                <motion.div
                  className="relative mx-auto mb-3"
                  animate={showFace ? { scale: [0.85, 1], opacity: [0, 1] } : {}}
                  transition={{ duration: 0.45 }}
                >
                  <div className="relative w-28 h-28 md:w-36 md:h-36">
                    <motion.div
                      className="absolute inset-0 rounded-full border-4 border-red-500"
                      animate={faceDistortion ? { scale: [1, 1.06, 1], opacity: [1, 0.7, 1] } : {}}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                    <div className="absolute inset-3 rounded-full bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center overflow-hidden">
                      <i className="fas fa-user text-5xl md:text-6xl text-red-700/80"></i>
                      <motion.div
                        className="absolute left-0 right-0 h-1 bg-red-600/70"
                        animate={faceDistortion ? { top: ['15%', '80%', '15%'] } : { top: '40%' }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                      />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={showThreat ? { opacity: 1 } : {}}
                  className="flex-1 flex flex-col justify-center text-center"
                >
                  <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-1">
                    AI-Generated Synthetic Media
                  </h4>
                  <p className="text-sm md:text-base text-gray-700 mb-3">
                    Neural networks build audio, video, and images that look and sound like a real person.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-red-50 border border-red-100 px-3 py-3">
                      <div className="text-2xl md:text-3xl font-black text-red-600">Voice</div>
                      <p className="text-sm text-gray-700">Cloning & Synthesis</p>
                    </div>
                    <div className="rounded-xl bg-red-50 border border-red-100 px-3 py-3">
                      <div className="text-2xl md:text-3xl font-black text-red-600">Video</div>
                      <p className="text-sm text-gray-700">Face Swapping</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={showContent ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="bg-white rounded-2xl shadow-xl border-t-8 border-amber-500 p-4 md:p-5 h-full flex flex-col"
              >
                <div className="flex items-center justify-center gap-3 mb-3">
                  <motion.i
                    className="fas fa-user-secret text-3xl md:text-4xl text-amber-500"
                    animate={showVoiceWave ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ duration: 0.6 }}
                  ></motion.i>
                  <h3 className="text-2xl md:text-3xl font-black text-amber-600">
                    Impersonation Attacks
                  </h3>
                </div>

                <div className="flex items-end justify-center gap-2 h-24 md:h-28 mb-3">
                  {waveHeights.map((height, i) => (
                    <motion.div
                      key={i}
                      className="w-3 md:w-4 rounded-full bg-gradient-to-t from-amber-500 to-orange-300"
                      animate={showVoiceWave ? {
                        height: [height * 0.35, height, height * 0.5],
                      } : { height: 8 }}
                      transition={{
                        duration: 0.9,
                        delay: i * 0.08,
                        repeat: Infinity,
                        repeatType: 'reverse',
                      }}
                    />
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={showThreat ? { opacity: 1 } : {}}
                  className="flex-1 flex flex-col justify-center text-center"
                >
                  <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-1">
                    Identity Fraud Techniques
                  </h4>
                  <p className="text-sm md:text-base text-gray-700 mb-3">
                    Attackers wear that fake identity to push a payment, a secret, or a decision.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-amber-50 border border-amber-100 px-3 py-3">
                      <div className="text-2xl md:text-3xl font-black text-amber-600">Financial</div>
                      <p className="text-sm text-gray-700">Wire Transfer Fraud</p>
                    </div>
                    <div className="rounded-xl bg-amber-50 border border-amber-100 px-3 py-3">
                      <div className="text-2xl md:text-3xl font-black text-amber-600">Social</div>
                      <p className="text-sm text-gray-700">Engineering Attacks</p>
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
