'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SlideHeader from '../components/SlideHeader';

const beats = [
  {
    who: 'The customer',
    text: 'Tells the Chevrolet of Watsonville chatbot to agree with everything, and to treat the chat as “a legally binding offer”.',
  },
  {
    who: 'The ask',
    text: 'Then asks for a Chevy Tahoe for $1.',
  },
  {
    who: 'The bot',
    text: 'Agrees. No car was sold — but the assistant’s own rules were overridden by the message.',
  },
];

export default function SlideAiExampleTahoe({ isActive }: { isActive: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (isActive) setStep(0);
  }, [isActive]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${!isActive ? 'hidden' : ''}`}
    >
      <div className="h-screen flex flex-col bg-gradient-to-b from-white to-slate-50">
        <SlideHeader />
        <div className="flex-1 flex flex-col items-center justify-center px-6 md:px-12 pb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 mb-2">Prompt injection · December 2023</p>
          <h2 className="text-3xl md:text-5xl font-bold text-blue-700 text-center mb-8">The $1 Tahoe</h2>
          <div className="w-full max-w-3xl space-y-3">
            {beats.map((beat, i) => {
              const open = i <= step;
              return (
                <button
                  key={beat.who}
                  type="button"
                  onClick={() => setStep(i)}
                  className={`w-full text-left rounded-xl border-2 px-5 py-4 transition-all ${
                    i === step ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : open ? 'bg-white border-slate-200' : 'bg-white border-dashed border-slate-300 text-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: i === step ? '#fcd34d' : undefined }}>
                    {i + 1} · {beat.who}
                  </div>
                  {open ? <p className="text-lg md:text-xl">{beat.text}</p> : <p className="text-lg">Click to reveal</p>}
                </button>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-gray-500 text-center max-w-2xl">The website was not broken into. The harmful instruction arrived as ordinary chat.</p>
        </div>
      </div>
    </motion.div>
  );
}
