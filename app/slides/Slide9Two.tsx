// BadUSB — definition and illustration
'use client';

import SlideHeader from '../components/SlideHeader';
import Image from 'next/image';
import { motion } from 'framer-motion';

const points = [
  {
    icon: 'fas fa-eye',
    title: 'It looks ordinary',
    text: 'From the outside it is a normal flash drive. Nothing about the case shows that the firmware has been changed.',
  },
  {
    icon: 'fas fa-keyboard',
    title: 'The computer trusts it',
    text: 'The operating system does not see storage. It sees a keyboard or another trusted device and accepts its input.',
  },
  {
    icon: 'fas fa-bolt',
    title: 'No file has to be opened',
    text: 'Commands can run as soon as the drive is plugged in, before anyone clicks a document or agrees to anything.',
  },
];

export default function Slide9Two({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-red-50/40">
        <SlideHeader />

        <div className="flex-1 px-5 md:px-10 py-3 md:py-5 overflow-hidden">
          <div className="max-w-6xl mx-auto h-full flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-3 md:mb-4"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700">
                USB Baiting
              </h2>
              <p className="mt-1 text-base md:text-xl text-gray-600">
                The device behind many USB baiting attacks
              </p>
            </motion.div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 items-center min-h-0">
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-3 md:p-4"
              >
                <Image
                  src="/bad-usb.jpg"
                  alt="A USB drive that looks like storage to one computer and acts like a keyboard on another"
                  width={1024}
                  height={768}
                  className="w-full h-auto rounded-xl"
                  priority
                />
              </motion.div>

              <div className="flex flex-col gap-3 md:gap-4">
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="bg-white rounded-2xl border border-red-100 shadow-md px-4 py-3 md:px-5 md:py-4"
                >
                  <p className="text-xs md:text-sm font-bold uppercase tracking-wide text-red-600 mb-1">
                    Definition
                  </p>
                  <p className="text-sm md:text-base lg:text-lg text-gray-800 leading-relaxed">
                    USB baiting is when an attacker deliberately leaves a USB device where someone is likely to find it and plug it into a computer. The device is the bait. Connecting it can install malware or give the attacker control of the machine.
                  </p>
                </motion.div>

                {points.map((point, index) => (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.22 + index * 0.07 }}
                    className="flex items-start gap-3 bg-white rounded-xl shadow-sm border border-gray-100 px-4 py-3"
                  >
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
                      <i className={`${point.icon} text-red-600`}></i>
                    </div>
                    <div>
                      <h3 className="font-bold text-blue-700 text-sm md:text-base">{point.title}</h3>
                      <p className="text-xs md:text-sm text-gray-700 leading-relaxed">{point.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
