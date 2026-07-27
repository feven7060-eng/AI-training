'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

const tips = [
  {
    id: 1,
    title: "Be Specific",
    icon: "fa-bullseye",
    color: "#0056b3",
    description: "State exactly what you want: the topic, the audience, the length, and the format."
  },
  {
    id: 2,
    title: "Give Context",
    icon: "fa-circle-info",
    color: "#0056b3",
    description: "Background info — the situation, the goal, who it's for — helps the AI respond correctly."
  },
  {
    id: 3,
    title: "Set Boundaries",
    icon: "fa-ban",
    color: "#f57c00",
    description: "Say what NOT to include and how much to generate, so it doesn't add more than you asked for."
  },
  {
    id: 4,
    title: "Ask for Sources",
    icon: "fa-magnifying-glass",
    color: "#f57c00",
    description: "Request reasoning or sources for claims — it makes hallucinations easier to catch."
  },
  {
    id: 5,
    title: "Review & Refine",
    icon: "fa-arrows-rotate",
    color: "#388e3c",
    description: "Treat the first answer as a draft. If it's not right, adjust your instructions and try again."
  }
];

export default function SlidePromptEngineeringBasics({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-blue-50/20">
        <SlideHeader />

        <div className="flex-1 px-4 md:px-8 py-4 flex flex-col justify-center">
          <div className="max-w-6xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-2">
                <i className="fas fa-comment-dots mr-3"></i>
                Prompt Engineering Basics
              </h2>
              <p className="text-lg md:text-xl text-gray-700">
                No coding required — clear instructions are the real skill
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white p-4 md:p-5 rounded-xl border border-blue-100 mb-6 text-center max-w-3xl mx-auto"
            >
              <p className="text-gray-700">
                A <strong>prompt</strong> is simply the instructions you give an AI tool in plain
                language. Better instructions produce better, safer, more predictable results —
                and directly prevent risks like hidden bugs and unrequested extras.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {tips.map((tip, index) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isActive ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="bg-white rounded-xl p-5 shadow-lg border-t-4 text-center"
                  style={{ borderColor: tip.color }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                    style={{ backgroundColor: `${tip.color}15` }}
                  >
                    <i className={`fas ${tip.icon} text-xl`} style={{ color: tip.color }}></i>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{tip.title}</h3>
                  <p className="text-sm text-gray-600">{tip.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
