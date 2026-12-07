// app/presentation/page.tsx

'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import individual slides
import Slide1_1 from './slides/Slide1.1';
import Slide2One from './slides/Slide2One';
import Slide2Two from './slides/Slide2Two';
import Slide2Three from './slides/Slide2Three';
import Slide2Four from './slides/Slide2Four';
import Slide16 from './slides/Slide16';
import Slide17 from './slides/Slide17';
import Slide18 from './slides/Slide18';
import Slide19 from './slides/Slide19';
import Slide20 from './slides/Slide20';
import Slide21 from './slides/Slide21';
import Slide22 from './slides/Slide22';
import Slide23 from './slides/Slide23';
import Slide23One from './slides/Slide23One';
import Slide23_2 from './slides/Slide23.2';
import Slide24 from './slides/Slide24';
import Slide18Three from './slides/Slide18Three';
import Slide18Four from './slides/Slide18Four';
import Slide18Five from './slides/Slide18Five';
import Slide18Six from './slides/Slide18Six';
import Slide18Seven from './slides/Slide18Seven';
import Slide18Eight from './slides/Slide18Eight';
import Slide18Eleven from './slides/Slide18Eleven';
import Slide20One from './slides/Slide22One';

// Expanded AI course (new slides) + trainer notes for original slides
import './slides/ai/originalNotes';
import { M1Divider, M1HowLearns, M1StrengthsLimits } from './slides/ai/Module1';
import { M2Divider, M2Architecture, M2Vision, M2Autonomy, M2AppsWatch, M2AppsHelp, M2AppsTrain, M2Challenges } from './slides/ai/Module2';
import { M3Divider, M3Advantages, M3Examples, M3Teaming } from './slides/ai/Module3';
import { M4VerifiedCases, M4Threat1, M4Threat2, M4Threat3 } from './slides/ai/Module4';
import { M6Forms, M6Timeline, M6Implications, M6Identify } from './slides/ai/Module6';

// Ordered slide list — position in this array is the slide's 1-indexed page number.
// To add/remove/reorder slides, edit this array only; nothing else needs updating.
const slides = [
  // Title and Objectives
  Slide1_1,
  Slide2One,
  Slide2Two,
  Slide2Three,
  Slide2Four,

  // Module 1 — AI Fundamentals
  M1Divider,
  M1HowLearns,
  M1StrengthsLimits,

  // Module 2 — AI and Drone Technology
  M2Divider,
  M2Architecture,
  M2Vision,
  M2Autonomy,
  M2AppsWatch,
  M2AppsHelp,
  M2AppsTrain,
  M2Challenges,

  // Module 3 — Advantages and Military Applications
  M3Divider,
  M3Advantages,
  M3Examples,
  M3Teaming,

  // Module 4 — AI Security
  Slide16,
  Slide17,
  Slide18,
  Slide18Three,
  M4Threat1,
  Slide18Four,
  Slide18Five,
  Slide18Six,
  Slide18Seven,
  Slide18Eight,
  Slide18Eleven,
  M4Threat2,
  M4Threat3,
  M4VerifiedCases,
  Slide19,
  Slide20,

  // Module 6 — Deepfakes and Information Warfare
  Slide21,
  M6Forms,
  Slide22,
  Slide20One,
  M6Timeline,
  M6Implications,
  Slide23,
  M6Identify,
  Slide23One,
  Slide23_2,

  // Closing
  Slide24,
];

const TOTAL_SLIDES = slides.length;

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const currentNotes = (slides[currentSlide - 1] as unknown as { notes?: string } | undefined)?.notes;

  // Handle keyboard navigation
  const handleNext = useCallback(() => {
    const step = new CustomEvent('slide-step-next', { cancelable: true });
    if (!window.dispatchEvent(step) || currentSlide >= TOTAL_SLIDES) return;
    setCurrentSlide(prev => Math.min(prev + 1, TOTAL_SLIDES));
  }, [currentSlide]);

  const handlePrev = useCallback(() => {
    const step = new CustomEvent('slide-step-prev', { cancelable: true });
    if (!window.dispatchEvent(step) || currentSlide <= 1) return;
    setCurrentSlide(prev => Math.max(prev - 1, 1));
  }, [currentSlide]);

  const goToSlide = (slideNumber: number) => {
    if (slideNumber >= 1 && slideNumber <= TOTAL_SLIDES) {
      setCurrentSlide(slideNumber);
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if ((e.key === 'n' || e.key === 'N') && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        // Trainer notes toggle (ignored while typing in a slide's input, e.g. the password tester)
        setShowNotes(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Touch/swipe handling
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    const threshold = 50;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        handleNext(); // Swipe left
      } else {
        handlePrev(); // Swipe right
      }
    }
  };

  return (
    <div
      className="relative w-full min-h-screen bg-white overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >

      {/* Navigation Buttons */}
      <button
        onClick={handlePrev}
        className={`fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 p-3 md:p-4 rounded-full bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-600 hover:text-blue-600 hover:border-blue-400 hover:shadow-lg transition-all duration-300 ${currentSlide <= 1 ? 'opacity-0 invisible' : 'opacity-100 invisible'
          }`}
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      <button
        onClick={handleNext}
        className={`fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 p-3 md:p-4 rounded-full bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-600 hover:text-blue-600 hover:border-blue-400 hover:shadow-lg transition-all duration-300 ${currentSlide >= TOTAL_SLIDES ? 'opacity-0 invisible' : 'opacity-100 invisible'
          }`}
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Slide Counter */}
      <div className="fixed top-6 right-6 md:top-8 md:right-8 z-50 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-700 text-sm md:text-base font-medium">
        {currentSlide} / {TOTAL_SLIDES}
      </div>

      {/* Trainer notes panel — press N to toggle */}
      {showNotes && (
        <div className="fixed bottom-0 inset-x-0 z-50 max-h-[40vh] overflow-y-auto bg-slate-900/95 text-white px-6 md:px-12 py-4 shadow-2xl border-t-4 border-emerald-500">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-emerald-300">Trainer notes · slide {currentSlide}</div>
            <button onClick={() => setShowNotes(false)} className="text-slate-300 hover:text-white text-sm" aria-label="Hide trainer notes">
              Hide (N)
            </button>
          </div>
          <p className="text-sm md:text-base leading-relaxed whitespace-pre-line">{currentNotes ?? 'No notes for this slide.'}</p>
        </div>
      )}

      {/* Slides Container */}
      <div className="w-full h-screen overflow-hidden relative">
        {slides.map((SlideComponent, index) => (
          <SlideComponent key={index} isActive={currentSlide === index + 1} />
        ))}
      </div>
    </div>
  );
}
