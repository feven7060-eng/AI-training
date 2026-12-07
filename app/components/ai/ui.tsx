'use client';

// Shared building blocks for the AI-security training slides added in the
// expanded course (Modules 1–6). Original slides are untouched.

import { useEffect, useLayoutEffect, useRef, useState, type FC, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import SlideHeader from '../SlideHeader';

/** Reveal steps on a timer while the slide is showing. Does not use the Next button. */
export function useAutoSteps(isActive: boolean, count: number, ms = 1600) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!isActive) return;
    setStep(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      if (i >= count) {
        window.clearInterval(id);
        return;
      }
      setStep(i);
    }, ms);
    return () => window.clearInterval(id);
  }, [isActive, count, ms]);
  return step;
}

/** Next / previous advance an in-slide step before they change the slide. */
export function useStepAdvance(isActive: boolean, count: number) {
  const [step, setStep] = useState(0);
  const stepRef = useRef(0);

  useEffect(() => {
    if (!isActive) return;
    stepRef.current = 0;
    setStep(0);
    const onNext = (e: Event) => {
      if (stepRef.current < count - 1) {
        e.preventDefault();
        stepRef.current += 1;
        setStep(stepRef.current);
      }
    };
    const onPrev = (e: Event) => {
      if (stepRef.current > 0) {
        e.preventDefault();
        stepRef.current -= 1;
        setStep(stepRef.current);
      }
    };
    window.addEventListener('slide-step-next', onNext);
    window.addEventListener('slide-step-prev', onPrev);
    return () => {
      window.removeEventListener('slide-step-next', onNext);
      window.removeEventListener('slide-step-prev', onPrev);
    };
  }, [isActive, count]);

  return step;
}

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const } },
};

/** Stagger direct `Rise` children when the slide becomes active. */
export function Stagger({
  active,
  children,
  className = '',
  delay = 0.06,
}: {
  active: boolean;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate={active ? 'show' : 'hidden'}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.08, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Rise({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={rise}>
      {children}
    </motion.div>
  );
}

export function Photo({
  active,
  src,
  alt,
  className = '',
}: {
  active: boolean;
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <motion.img
      src={src}
      alt={alt}
      className={`w-full object-cover rounded-xl shadow-md ${className}`}
      initial={false}
      animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    />
  );
}

export type SlideProps = { isActive: boolean };
export type SlideComponent = FC<SlideProps> & { notes?: string };

/** Wrap a render function as a slide component, with optional trainer notes (press N). */
export function defineSlide(name: string, render: FC<SlideProps>, notes?: string): SlideComponent {
  const C = render as SlideComponent;
  C.displayName = name;
  if (notes) C.notes = notes;
  return C;
}

/** Attach trainer notes to an existing (original) slide component without editing its file. */
export function attachNotes(component: unknown, notes: string) {
  Object.assign(component as object, { notes });
}

export type Tone = 'blue' | 'red' | 'amber' | 'emerald' | 'slate' | 'purple';

export const TONES: Record<Tone, { solid: string; text: string; soft: string; border: string }> = {
  blue: { solid: 'bg-blue-700', text: 'text-blue-700', soft: 'bg-blue-50', border: 'border-blue-200' },
  red: { solid: 'bg-red-600', text: 'text-red-600', soft: 'bg-red-50', border: 'border-red-200' },
  amber: { solid: 'bg-amber-600', text: 'text-amber-700', soft: 'bg-amber-50', border: 'border-amber-200' },
  emerald: { solid: 'bg-emerald-700', text: 'text-emerald-700', soft: 'bg-emerald-50', border: 'border-emerald-200' },
  slate: { solid: 'bg-slate-800', text: 'text-slate-800', soft: 'bg-slate-50', border: 'border-slate-200' },
  purple: { solid: 'bg-purple-700', text: 'text-purple-700', soft: 'bg-purple-50', border: 'border-purple-200' },
};

/**
 * Scale slide content up (CSS zoom) to fill the space below the title, like the
 * original slides, while never overflowing. Re-fits on resize and image load.
 */
function useFitToBox(isActive: boolean, max = 1.5) {
  const boxRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = boxRef.current;
    const inner = innerRef.current;
    if (!isActive || !box || !inner) return;
    let cancelled = false;
    const fit = () => {
      if (cancelled || box.clientHeight <= 0) return;
      // Measure with the scrollbar hidden: a scrollbar narrows the content and makes it
      // wrap more, which would otherwise make the result depend on the previous zoom.
      box.style.overflowY = 'hidden';
      // Binary search for the largest zoom at which the box does not overflow
      const fits = (z: number) => {
        inner.style.zoom = String(z);
        return box.scrollHeight <= box.clientHeight;
      };
      let lo = 0.6;
      let hi = max;
      if (fits(hi)) lo = hi;
      else {
        for (let i = 0; i < 9; i++) {
          const mid = (lo + hi) / 2;
          if (fits(mid)) lo = mid;
          else hi = mid;
        }
        inner.style.zoom = String(lo);
      }
      box.style.overflowY = '';
    };
    fit();
    // Re-fit after late layout (icons, web fonts, images) and when the window resizes.
    let raf = requestAnimationFrame(() => (raf = requestAnimationFrame(fit)));
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);
    const imgs = Array.from(inner.querySelectorAll('img'));
    imgs.forEach((img) => img.addEventListener('load', fit));
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      imgs.forEach((img) => img.removeEventListener('load', fit));
    };
  }, [isActive, max]);
  return { boxRef, innerRef };
}

export function Frame({
  isActive,
  title,
  subtitle,
  children,
}: {
  isActive: boolean;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const { boxRef, innerRef } = useFitToBox(isActive);
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${!isActive ? 'hidden' : ''}`}
    >
      <div className="h-screen flex flex-col bg-gradient-to-b from-white to-slate-50">
        <SlideHeader />
        <div className="px-6 md:px-12 pt-4 pb-2 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700 leading-tight">{title}</h2>
          {subtitle && <p className="text-lg md:text-xl text-gray-600 mt-2">{subtitle}</p>}
        </div>
        <motion.div
          ref={boxRef}
          initial={{ opacity: 0, y: 16 }}
          animate={isActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex-1 min-h-0 overflow-y-auto px-6 md:px-12 pb-6 pt-3"
        >
          <div ref={innerRef}>{children}</div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl bg-white shadow-md border border-gray-100 p-4 ${className}`}>{children}</div>;
}

export function IconCircle({ icon, tone = 'blue', size = 'md' }: { icon: string; tone?: Tone; size?: 'sm' | 'md' | 'lg' }) {
  const dims = size === 'sm' ? 'w-9 h-9 text-base' : size === 'lg' ? 'w-16 h-16 text-2xl' : 'w-12 h-12 text-xl';
  return (
    <div className={`${dims} ${TONES[tone].solid} rounded-full flex items-center justify-center text-white shrink-0`}>
      <i className={`fas ${icon}`} aria-hidden="true"></i>
    </div>
  );
}

export function Badge({ children, tone = 'blue' }: { children: ReactNode; tone?: Tone }) {
  return (
    <span className={`${TONES[tone].solid} w-7 h-7 rounded-full inline-flex items-center justify-center text-white text-sm font-bold shrink-0`}>
      {children}
    </span>
  );
}

export function Label({ children, tone = 'emerald' }: { children: ReactNode; tone?: Tone }) {
  return <div className={`text-xs md:text-sm font-bold tracking-widest uppercase ${TONES[tone].text}`}>{children}</div>;
}

export function Source({ children }: { children: ReactNode }) {
  return <p className="text-xs md:text-sm italic text-gray-500 mt-3">{children}</p>;
}

/** Bullet list. "Lead: rest" renders the lead in bold. */
export function Bullets({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`list-disc pl-5 space-y-1 ${className}`}>
      {items.map((it) => {
        const m = it.match(/^([^:]{2,40}):\s(.*)$/);
        return (
          <li key={it}>
            {m ? (
              <>
                <span className="font-semibold">{m[1]}:</span> {m[2]}
              </>
            ) : (
              it
            )}
          </li>
        );
      })}
    </ul>
  );
}

// ---------------- templates ----------------

export function DividerSlide({
  isActive,
  title,
  subtitle,
  icon,
}: {
  isActive: boolean;
  title: string;
  subtitle: string;
  icon: string;
}) {
  // Same layout, size and purple colouring as the original "Artificial Intelligence Security" title slide
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 ${!isActive ? 'hidden' : ''}`}
    >
      <div className="h-screen flex flex-col bg-gradient-to-b from-white to-purple-50/20">
        <SlideHeader />
        <div className="flex-1 flex flex-col items-center justify-center px-8 py-8">
          <motion.div
            className="text-7xl md:text-8xl text-purple-600 mb-6"
            animate={isActive ? { y: [0, -8, 0] } : { y: 0 }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <i className={`fas ${icon}`} aria-hidden="true"></i>
          </motion.div>
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-700 mb-4 text-center"
            initial={false}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45 }}
          >
            {title}
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-600 text-center max-w-3xl"
            initial={false}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            {subtitle}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}

export type ThreatData = {
  n: number;
  title: string;
  icon: string;
  what: string;
  hook: { value: string; label: string };
  how: string[];
  exTitle: string;
  ex: string[];
  src: string;
  cons: string[];
  mit: string[];
};

type ThreatTab = 'how' | 'case' | 'cons' | 'mit';

const THREAT_TABS: { id: ThreatTab; label: string; icon: string; tone: Tone }[] = [
  { id: 'how', label: 'How it happens', icon: 'fa-gears', tone: 'blue' },
  { id: 'case', label: 'Real case', icon: 'fa-scale-balanced', tone: 'amber' },
  { id: 'cons', label: 'Consequences', icon: 'fa-burst', tone: 'red' },
  { id: 'mit', label: 'What to do', icon: 'fa-shield-halved', tone: 'emerald' },
];

function Panel({ num, label, tone, children, className = '' }: { num: number; label: string; tone: Tone; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl ${TONES[tone].soft} border ${TONES[tone].border} p-4 ${className}`}>
      <div className="flex items-center gap-2 mb-2">
        <Badge tone={tone}>{num}</Badge>
        <Label tone={tone}>{label}</Label>
      </div>
      <div className="text-sm md:text-base text-gray-800">{children}</div>
    </div>
  );
}

export function ThreatSlide({ isActive, d }: { isActive: boolean; d: ThreatData }) {
  const step = useStepAdvance(isActive, THREAT_TABS.length);
  const tab = THREAT_TABS[step].id;

  return (
    <Frame isActive={isActive} title={d.title}>
      <div className="max-w-6xl mx-auto space-y-4">
        <div className="rounded-xl bg-blue-50 border border-blue-200 text-slate-800 px-5 py-4 flex flex-col md:flex-row md:items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl shrink-0">
            <i className={`fas ${d.icon}`} aria-hidden="true"></i>
          </div>
          <p className="text-base md:text-lg leading-snug">{d.what}</p>
          <div className="md:ml-auto md:text-right shrink-0">
            <div className="text-3xl md:text-4xl font-black text-amber-600">{d.hook.value}</div>
            <div className="text-xs md:text-sm text-slate-600 max-w-48">{d.hook.label}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {THREAT_TABS.map((t, i) => {
            const on = tab === t.id;
            const seen = i <= step;
            return (
              <div
                key={t.id}
                className={`rounded-xl border-2 px-3 py-3 text-left transition-all ${
                  on ? `${TONES[t.tone].soft} ${TONES[t.tone].border} shadow-md` : seen ? 'bg-white border-gray-200' : 'bg-white border-dashed border-gray-200 opacity-60'
                }`}
              >
                <i className={`fas ${t.id === 'case' ? d.icon : t.icon} ${TONES[t.tone].text}`} aria-hidden="true"></i>
                <div className={`font-bold mt-2 text-sm md:text-base ${on ? TONES[t.tone].text : 'text-slate-800'}`}>{t.label}</div>
              </div>
            );
          })}
        </div>

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {tab === 'how' && (
            <Panel num={1} label="How it happens" tone="blue">
              <Bullets items={d.how} />
            </Panel>
          )}
          {tab === 'case' && (
            <Panel num={2} label="Real-world example" tone="amber">
              <div className="font-bold text-slate-800 text-base md:text-lg mb-2">{d.exTitle}</div>
              <Bullets items={d.ex} />
              <p className="text-xs italic text-gray-500 mt-2">Source: {d.src}</p>
            </Panel>
          )}
          {tab === 'cons' && (
            <Panel num={3} label="Potential consequences" tone="red">
              <Bullets items={d.cons} />
            </Panel>
          )}
          {tab === 'mit' && (
            <Panel num={4} label="What to do" tone="emerald">
              <Bullets items={d.mit} />
            </Panel>
          )}
        </motion.div>
        <p className="text-center text-sm text-gray-500">Press next to open the following section. This one starts at “How it happens”.</p>
      </div>
    </Frame>
  );
}
