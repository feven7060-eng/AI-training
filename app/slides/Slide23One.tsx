'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { Phone, Shield } from 'lucide-react';

const rules = [
  {
    number: '01',
    title: 'Out-of-Band Verification (OOBV)',
    text: 'Never verify a request on the same channel it was received.',
    icon: 'phone' as const,
    accent: 'text-blue-700',
    iconBg: 'bg-blue-600',
    border: 'border-blue-200',
    wash: 'from-blue-50 to-white',
  },
  {
    number: '02',
    title: 'Challenge the Urgency',
    text: 'Attackers use panic to bypass protocol. Always pause.',
    icon: 'stop' as const,
    accent: 'text-red-600',
    iconBg: 'bg-red-600',
    border: 'border-red-200',
    wash: 'from-red-50 to-white',
  },
  {
    number: '03',
    title: 'Dual Authorization',
    text: 'High-risk actions require independent confirmation.',
    icon: 'shield' as const,
    accent: 'text-orange-600',
    iconBg: 'bg-orange-500',
    border: 'border-orange-200',
    wash: 'from-orange-50 to-white',
  },
];

function RuleIcon({ kind }: { kind: 'phone' | 'stop' | 'shield' }) {
  if (kind === 'phone') return <Phone className="w-8 h-8 md:w-9 md:h-9 text-white" strokeWidth={2.25} />;
  if (kind === 'shield') return <Shield className="w-8 h-8 md:w-9 md:h-9 text-white" strokeWidth={2.25} />;
  return (
    <span className="relative flex items-center justify-center w-10 h-10">
      <span
        className="absolute inset-0 bg-white"
        style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)' }}
      />
      <span className="relative text-[10px] md:text-xs font-black tracking-tight text-red-600">STOP</span>
    </span>
  );
}

export default function Slide23One({ isActive }: { isActive: boolean }) {
  return (
    <div
      className={`absolute inset-0 transition-all duration-500 ${
        isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
      }`}
    >
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-slate-50">
        <SlideHeader />

        <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-10 py-6">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={isActive ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-8 md:mb-12"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700">
              Deepfake Defense: The Verification Protocol
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-8 w-full max-w-6xl">
            {rules.map((rule, index) => (
              <motion.div
                key={rule.number}
                initial={{ opacity: 0, y: 28 }}
                animate={isActive ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.15 + index * 0.12 }}
                className={`bg-gradient-to-b ${rule.wash} rounded-2xl border-2 ${rule.border} shadow-lg px-6 py-8 md:px-8 md:py-10 flex flex-col items-center text-center`}
              >
                <div
                  className={`${rule.iconBg} w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-md mb-5`}
                >
                  <RuleIcon kind={rule.icon} />
                </div>
                <p className={`text-sm font-bold tracking-widest uppercase mb-2 ${rule.accent}`}>
                  Rule {rule.number}
                </p>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-snug">
                  {rule.title}
                </h3>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                  {rule.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
