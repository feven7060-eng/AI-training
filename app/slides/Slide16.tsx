// app/presentation/slides/Slide1.tsx
'use client';

import { motion } from 'framer-motion';
import SlideHeader from '../components/SlideHeader';

export default function Slide16({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-purple-50/20">
        <SlideHeader />

        <div className="flex-1 flex flex-col items-center justify-center px-8 py-8">
          <motion.div
            className="text-7xl md:text-8xl text-purple-600 mb-6"
            animate={isActive ? { y: [0, -8, 0] } : { y: 0 }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <i className="fas fa-robot"></i>
          </motion.div>
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-700 mb-4 text-center"
            initial={false}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45 }}
          >
            Artificial Intelligence Security
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-600 text-center max-w-2xl"
            initial={false}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            How AI tools introduce new risks for leadership, and how to use them safely
          </motion.p>
        </div>
      </div>
    </div>
  );
}