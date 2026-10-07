// USB Baiting — why it works and how to stop it
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

const stats = [
  {
    value: '48%',
    label: 'of people will plug in a USB they found',
    note: 'Curiosity, wanting to return lost property, or assuming it is work-related.',
  },
  {
    value: '68%',
    label: 'success rate in corporate security tests',
    note: 'Higher than many email attacks, because the device is physical and feels harmless.',
  },
  {
    value: '90%',
    label: 'of plugged-in drives then activate',
    note: 'Once connected, the payload often runs in seconds, sometimes with no click at all.',
  },
];

const defenses = [
  { icon: 'fas fa-ban', text: 'Never plug in a USB you did not expect' },
  { icon: 'fas fa-user-shield', text: 'Hand found drives to security — do not test them' },
  { icon: 'fas fa-toggle-off', text: 'Keep USB autorun turned off' },
  { icon: 'fas fa-lock', text: 'Allow only approved USB devices on work computers' },
];

export default function Slide9Three({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-red-50/40">
        <SlideHeader />

        <div className="flex-1 px-5 md:px-10 py-4 md:py-5 overflow-hidden">
          <div className="max-w-6xl mx-auto h-full flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-4 md:mb-6"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700">
                Why USB Baiting Works
              </h2>
              <p className="mt-2 text-base md:text-xl text-gray-600">
                People trust a physical object more than a suspicious email
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5 mb-4 md:mb-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.value}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
                  className="bg-white rounded-2xl border-t-4 border-red-600 shadow-md p-4 md:p-5 text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-red-600 mb-2">{stat.value}</div>
                  <p className="text-sm md:text-base font-semibold text-gray-800 mb-2">{stat.label}</p>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{stat.note}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="bg-white rounded-2xl shadow-md border border-blue-100 px-4 py-4 md:px-6 md:py-5"
            >
              <p className="text-xs md:text-sm font-bold uppercase tracking-wide text-blue-700 mb-3">
                What to do
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                {defenses.map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                      <i className={`${item.icon} text-blue-700 text-sm`}></i>
                    </div>
                    <p className="text-sm md:text-base text-gray-800">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
