// USB Baiting — definition
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Drop',
    text: 'An attacker leaves a USB drive where people will notice it: a parking lot, lobby, meeting room, or desk.',
    icon: 'fas fa-map-marker-alt',
  },
  {
    number: '02',
    title: 'Label',
    text: 'A sticker such as “Payroll,” “Confidential,” or “Photos” makes the drive look lost, important, or personal.',
    icon: 'fas fa-tag',
  },
  {
    number: '03',
    title: 'Plug in',
    text: 'Curiosity does the rest. Once someone connects the drive, the attack can start without an email or a link.',
    icon: 'fas fa-plug',
  },
];

export default function Slide9One({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-red-50/40">
        <SlideHeader />

        <div className="flex-1 px-5 md:px-10 py-4 md:py-6 overflow-hidden">
          <div className="max-w-6xl mx-auto h-full flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-4 md:mb-6"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700">
                USB Baiting
              </h2>
              <p className="mt-2 text-base md:text-xl text-gray-600">
                A physical social engineering attack that uses a USB device as bait
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl border border-red-100 shadow-md px-5 py-4 md:px-8 md:py-6 mb-4 md:mb-6"
            >
              <div className="flex items-start gap-4">
                <div className="hidden sm:flex shrink-0 w-12 h-12 rounded-xl bg-red-50 items-center justify-center">
                  <i className="fas fa-book-open text-xl text-red-600"></i>
                </div>
                <div>
                  <p className="text-xs md:text-sm font-bold uppercase tracking-wide text-red-600 mb-1">
                    Definition
                  </p>
                  <p className="text-base md:text-lg lg:text-xl text-gray-800 leading-relaxed">
                    USB baiting is when an attacker deliberately leaves a USB device where someone is likely to find it and plug it into a computer. The device is the bait. Connecting it can install malware or give the attacker control of the machine.
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                  className="bg-white rounded-2xl border-t-4 border-red-600 shadow-md p-4 md:p-5"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl font-bold text-red-600">{step.number}</span>
                    <i className={`${step.icon} text-lg text-blue-700`}></i>
                    <h3 className="text-lg md:text-xl font-bold text-blue-700">{step.title}</h3>
                  </div>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">{step.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
