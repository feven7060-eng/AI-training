'use client';

// Module 3 — Advantages and Military Applications (new slides)

import { motion } from 'framer-motion';
import { defineSlide, Frame, DividerSlide, Source, Photo, Card, useStepAdvance } from '../../components/ai/ui';

export const M3Divider = defineSlide(
  'M3Divider',
  ({ isActive }) => (
    <DividerSlide
      isActive={isActive}
      title="Advantages and Military Applications of AI"
      subtitle="Why armed forces and civilian organisations invest in AI — and the conditions under which those benefits are real."
      icon="fa-chart-line"
    />
  ),
  'Balance matters: this module presents genuine benefits so trainees understand why AI is being adopted. The security modules that follow are about adopting it safely, not rejecting it.'
);

const advantages = [
  ['fa-gears', 'Automation & efficiency', 'Routine work done faster, with fewer people and fewer errors from fatigue'],
  ['fa-bolt', 'Faster information processing', 'Analyse hours of video, thousands of documents or signals in minutes'],
  ['fa-eye', 'Surveillance & situational awareness', 'Persistent monitoring; fuse sensors into one operating picture'],
  ['fa-chess-knight', 'Decision support', 'Rank options, flag risks, simulate outcomes — humans decide'],
  ['fa-chart-line', 'Predictive analysis', 'Forecast equipment failure, supply needs, weather and threats'],
  ['fa-rotate', 'Fewer repetitive human tasks', 'Free skilled personnel from monotonous screening and data entry'],
] as const;

export const M3Advantages = defineSlide(
  'M3Advantages',
  ({ isActive }) => {
    const pick = useStepAdvance(isActive, advantages.length);
    const chosen = advantages[pick];
    return (
      <Frame isActive={isActive} title="Six Core Advantages of AI" subtitle="Press next for the next advantage.">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {advantages.map(([ic, t], i) => {
              const on = pick === i;
              return (
                <div
                  key={t}
                  className={`rounded-xl border-2 px-4 py-4 ${on ? 'bg-blue-50 border-blue-500 shadow-md' : 'bg-white border-gray-200 opacity-70'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black text-blue-700">{String(i + 1).padStart(2, '0')}</span>
                    <i className={`fas ${ic} text-blue-700`} aria-hidden="true"></i>
                  </div>
                  <div className="font-bold mt-2 text-base md:text-lg text-slate-800">{t}</div>
                </div>
              );
            })}
          </div>
          <motion.div
            key={chosen[1]}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-blue-50 border border-blue-200 p-6 flex items-start gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl shrink-0">
              <i className={`fas ${chosen[0]}`} aria-hidden="true"></i>
            </div>
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-blue-700">Advantage {pick + 1}</div>
              <p className="text-xl md:text-2xl font-semibold text-slate-800 mt-1">{chosen[2]}</p>
            </div>
          </motion.div>
        </div>
      </Frame>
    );
  },
  'For each advantage, ask the room for an example from their own experience before showing the next slide. Automation: routine work with fewer people. Faster processing: volumes no human team could read or watch. Situational awareness: persistent monitoring and fusing sources into a common operating picture. Decision support: ranking options — the human still decides. Predictive analysis: forecasting failures, demand or threats. Reducing repetitive tasks: freeing skilled people for judgement work.'
);

function TeamingSide({ isActive }: { isActive: boolean }) {
  const step = useStepAdvance(isActive, 2);
  const watch = step === 1;
  const items = watch
    ? ['What the AI filtered out is never seen', 'Audit samples of rejected items', 'Humans must keep the skill to work without AI']
    : ['Volume, speed, consistency', 'Screening and prioritising', 'Pattern and anomaly detection'];
  return (
    <div className="space-y-3">
      <Photo active={isActive} src="/human-ai-team.jpg" alt="Analyst reviewing clips an AI system has highlighted" className="h-24 md:h-28" />
      <motion.div
        key={watch ? 'watch' : 'does'}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl overflow-hidden border shadow-sm border-emerald-300"
        style={{ borderColor: watch ? '#fcd34d' : undefined }}
      >
        <div className={`${watch ? 'bg-amber-500' : 'bg-emerald-600'} text-white px-4 py-3 font-bold uppercase tracking-wider text-sm flex items-center gap-2`}>
          <i className={`fas ${watch ? 'fa-eye' : 'fa-check'}`} aria-hidden="true"></i>
          {watch ? 'Watch for' : 'AI does'}
          <span className="ml-auto font-medium normal-case tracking-normal opacity-90">{watch ? '2 of 2' : '1 of 2'}</span>
        </div>
        <ul className="bg-white p-4 space-y-3">
          {items.map((item) => (
            <li key={item} className="text-base md:text-lg text-slate-800">{item}</li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export const M3Examples = defineSlide(
  'M3Examples',
  ({ isActive }) => (
    <Frame isActive={isActive} title="Real-World Examples">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-5 max-w-6xl mx-auto items-center">
        <Photo active={isActive} src="/vision-detection.jpg" alt="Vehicles on a highway outlined for review" className="h-56 md:h-80" />
        <div className="space-y-3">
          {[
            ['Sort the video', 'Project Maven (2017) uses computer vision so analysts look at the important drone footage, not every hour of it.'],
            ['Forecast the weather', 'GraphCast (2023) is a learning model that produces 10-day weather forecasts.'],
            ['Waste less energy', 'DeepMind (2016) cut data-centre cooling energy by up to 40%.'],
          ].map(([t, d]) => (
            <Card key={t}>
              <div className="font-bold text-blue-700">{t}</div>
              <p className="text-gray-700 mt-1">{d}</p>
            </Card>
          ))}
        </div>
      </div>
      <Source>Sources: DoD memo (Apr 2017); Lam et al., Science (2023); DeepMind blog (Jul 2016).</Source>
    </Frame>
  ),
  'Three documented examples only. Maven (2017): computer vision triages drone video. GraphCast (Science, 2023): 10-day weather forecasts. DeepMind (July 2016): up to 40% less energy for data-centre cooling.'
);

export const M3Teaming = defineSlide(
  'M3Teaming',
  ({ isActive }) => (
    <Frame isActive={isActive} title="Human-Machine Teaming: AI Narrows, Humans Decide">
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-2">
          {[
            ['All incoming data', 'e.g., 1,000 hours of drone video', 'w-full', 'bg-slate-700'],
            ['AI screening', 'detect · classify · prioritise', 'w-[85%]', 'bg-slate-900'],
            ['Flagged items', 'e.g., 40 clips for review', 'w-[68%]', 'bg-emerald-900'],
            ['Human analyst', 'verifies & adds context', 'w-[52%]', 'bg-emerald-700'],
            ['Commander decides', 'accountable', 'w-[40%]', 'bg-amber-600'],
          ].map(([t, d, w, bg]) => (
            <div key={t} className={`${w} ${bg} text-white rounded-lg py-2 text-center`}>
              <div className="font-bold">{t}</div>
              <div className="text-xs md:text-sm opacity-90">{d}</div>
            </div>
          ))}
          <div className="text-xs italic text-gray-500">Illustrative numbers</div>
        </div>
        <TeamingSide isActive={isActive} />
      </div>
    </Frame>
  ),
  'This illustrative funnel (numbers are not from a specific programme) shows the ideal division of labour: AI handles volume, humans handle judgement and remain accountable. Risk: if the filter is wrong (bias, adversarial deception, poisoning), the human never sees what was filtered out — so sample "rejected" items and audit periodically.'
);

