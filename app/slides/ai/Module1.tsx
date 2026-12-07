'use client';

// Course map + Module 1 — AI Fundamentals (new slides)

import { motion } from 'framer-motion';
import { defineSlide, Frame, DividerSlide, IconCircle, Label, Badge, Card, useAutoSteps, TONES, type Tone } from '../../components/ai/ui';



export const M1Divider = defineSlide(
  'M1Divider',
  ({ isActive }) => (
    <DividerSlide
      isActive={isActive}
      title="AI Fundamentals"
      subtitle="The vocabulary and mental model needed for everything that follows."
      icon="fa-brain"
    />
  ),
  'Purpose: give everyone the same vocabulary. Many security problems later (bias, poisoning, hallucination) only make sense once trainees understand that AI learns patterns from data rather than following hand-written rules.'
);



const steps = [
  ['Collect data', 'images, text, sensor feeds'],
  ['Label & prepare', 'clean, annotate, split'],
  ['Train', 'adjust weights to reduce error'],
  ['Test & validate', 'measure on unseen data'],
  ['Deploy (inference)', 'predict on new input'],
];

export const M1HowLearns = defineSlide(
  'M1HowLearns',
  ({ isActive }) => {
    const shown = useAutoSteps(isActive, steps.length, 700);
    return (
      <Frame isActive={isActive} title="How an AI Model Learns">
        <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
          <div className="lg:w-1/2 space-y-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ai training.png" alt="AI training in progress: processing global datasets" className="w-full rounded-xl shadow-md" />
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 text-base md:text-lg text-slate-800">
              <span className="font-bold text-emerald-700">Feedback loop:</span> real-world results are often fed back as new training data — useful for improvement, but also an entry point for manipulation.
            </div>
          </div>
          <div className="lg:w-1/2 flex flex-col">
            {steps.slice(0, shown + 1).map(([t, d], i) => (
              <div key={t}>
                {i > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex justify-center py-1 text-lg ${i === 4 ? 'text-emerald-600' : 'text-blue-600'}`}
                  >
                    <i className="fas fa-arrow-down" aria-hidden="true"></i>
                  </motion.div>
                )}
                <motion.div
                  initial={{ opacity: 0, x: -50, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                  className={`flex items-center gap-4 rounded-xl border-l-8 bg-white px-4 py-3 shadow-md ${i === shown ? 'ring-2 ring-blue-300' : ''} ${i === 4 ? 'border-emerald-600 bg-emerald-50' : 'border-blue-600'}`}
                >
                  <Badge tone={i === 4 ? 'emerald' : 'blue'}>{i + 1}</Badge>
                  <div className="font-bold text-slate-800 text-base md:text-lg w-48">{t}</div>
                  <div className="text-gray-600 text-sm md:text-base">{d}</div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  },
  'Walk through the five stages. Three points come back later: (1) the model only knows what is in its data — this is where bias and poisoning enter; (2) training produces a file of numbers (weights) that can be copied, stolen or tampered with — supply-chain and model-manipulation risks; (3) inference happens on new, unseen input — this is where adversarial examples and prompt injection attack. The image is from the original course materials.'
);

const strengths = ['Pattern recognition in huge data volumes', 'Speed: milliseconds per decision', 'Consistency — does not tire or lose focus', 'Fusing many sensor and data sources', 'Repetitive monitoring and triage', 'Prediction from historical patterns'];
const limits = ['Context, intent and common sense', 'Situations unlike its training data', 'Knowing when it is wrong', 'Explaining its reasoning', 'Ethical and legal judgement', 'Accountability — it cannot be held responsible'];

export const M1StrengthsLimits = defineSlide(
  'M1StrengthsLimits',
  ({ isActive }) => {
    const shown = useAutoSteps(isActive, strengths.length + limits.length, 700);
    const strengthCount = Math.min(shown + 1, strengths.length);
    const limitCount = Math.max(0, shown + 1 - strengths.length);
    return (
      <Frame isActive={isActive} title="What AI Does Well — and Where It Fails">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {[
            { head: 'Strengths', items: strengths.slice(0, strengthCount), tone: 'emerald' as Tone, icon: 'fa-check' },
            { head: 'Limitations', items: limits.slice(0, limitCount), tone: 'red' as Tone, icon: 'fa-xmark' },
          ].map((col) => (
            <Card key={col.head} className="p-0 overflow-hidden">
              <div className={`${TONES[col.tone].soft} px-5 py-3`}>
                <Label tone={col.tone}>{col.head}</Label>
              </div>
              <ul className="p-5 space-y-3 min-h-24">
                {col.items.map((it) => (
                  <motion.li
                    key={it}
                    initial={{ opacity: 0, x: -40, scale: 0.92 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 110, damping: 14 }}
                    className="flex items-center gap-3 text-base md:text-lg text-gray-800"
                  >
                    <IconCircle icon={col.icon} tone={col.tone} size="sm" />
                    {it}
                  </motion.li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Frame>
    );
  },
  'This comparison sets up Module 3 (advantages) and Module 5 (disadvantages). Key message: AI is excellent at narrow, data-rich pattern tasks and weak at context, common sense and responsibility. Military decisions usually need both — which is why the goal is human-machine teaming, not replacement.'
);

