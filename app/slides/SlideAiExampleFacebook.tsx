'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function SlideAiExampleFacebook({ isActive }: { isActive: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${!isActive ? "hidden" : ""}`}
    >
      <div className="h-screen flex flex-col bg-white">
        <SlideHeader />

        <div className="flex-1 relative w-full h-full overflow-hidden">
          <motion.img
            src="/ai-example-facebook.png"
            alt="A headline claiming Facebook shut down an AI that invented its own language"
            className="w-full h-full object-contain"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isActive ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
