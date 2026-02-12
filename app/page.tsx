// app/page.tsx

'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Module 1 New Slides
import M1S1 from './slides/M1S1';
import M1S2 from './slides/M1S2';
import M1S3 from './slides/M1S3';
import M1S4 from './slides/M1S4';
import M1S5 from './slides/M1S5';
import M1S6 from './slides/M1S6';
import M1S7 from './slides/M1S7';
import M1S8 from './slides/M1S8';

// Module 2 New Slides
import M2S1 from './slides/M2S1';
import M2S2 from './slides/M2S2';
import M2S3 from './slides/M2S3';
import M2S4 from './slides/M2S4';
import M2S5 from './slides/M2S5';
import M2S6 from './slides/M2S6';
import M2S7 from './slides/M2S7';

// Module 3 New Slides
import M3S1 from './slides/M3S1';
import M3S2 from './slides/M3S2';
import M3S3 from './slides/M3S3';
import M3S4 from './slides/M3S4';
import M3S5 from './slides/M3S5';

// Module 4 New Slides
import M4S1 from './slides/M4S1';
import M4S2 from './slides/M4S2';
import M4S3 from './slides/M4S3';
import M4S4 from './slides/M4S4';
import M4S5 from './slides/M4S5';
import M4S6 from './slides/M4S6';

// Module 5 New Slides
import M5S1 from './slides/M5S1';
import M5S2 from './slides/M5S2';
import M5S3 from './slides/M5S3';
import M5S4 from './slides/M5S4';
import M5S5 from './slides/M5S5';

const TOTAL_SLIDES = 31;

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // Handle keyboard navigation
  const handleNext = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES) {
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const handlePrev = useCallback(() => {
    if (currentSlide > 1) {
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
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
        className={`fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 p-3 md:p-4 rounded-full bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-600 hover:text-blue-600 hover:border-blue-400 hover:shadow-lg transition-all duration-300 ${currentSlide <= 1 ? 'opacity-0 invisible' : 'opacity-100'
          }`}
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      <button
        onClick={handleNext}
        className={`fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 p-3 md:p-4 rounded-full bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-600 hover:text-blue-600 hover:border-blue-400 hover:shadow-lg transition-all duration-300 ${currentSlide >= TOTAL_SLIDES ? 'opacity-0 invisible' : 'opacity-100'
          }`}
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Slides Container */}
      <div className="w-full h-screen overflow-hidden relative">
        {/* Module 1 Slides */}
        <M1S1 isActive={currentSlide === 1} />
        <M1S2 isActive={currentSlide === 2} />
        <M1S3 isActive={currentSlide === 3} />
        <M1S4 isActive={currentSlide === 4} />
        <M1S5 isActive={currentSlide === 5} />
        <M1S6 isActive={currentSlide === 6} />
        <M1S7 isActive={currentSlide === 7} />
        <M1S8 isActive={currentSlide === 8} />

        {/* Module 2 Slides */}
        <M2S1 isActive={currentSlide === 9} />
        <M2S2 isActive={currentSlide === 10} />
        <M2S3 isActive={currentSlide === 11} />
        <M2S4 isActive={currentSlide === 12} />
        <M2S5 isActive={currentSlide === 13} />
        <M2S6 isActive={currentSlide === 14} />
        <M2S7 isActive={currentSlide === 15} />

        {/* Module 3 Slides */}
        <M3S1 isActive={currentSlide === 16} />
        <M3S2 isActive={currentSlide === 17} />
        <M3S3 isActive={currentSlide === 18} />
        <M3S4 isActive={currentSlide === 19} />
        <M3S5 isActive={currentSlide === 20} />

        {/* Module 4 Slides */}
        <M4S1 isActive={currentSlide === 21} />
        <M4S2 isActive={currentSlide === 22} />
        <M4S3 isActive={currentSlide === 23} />
        <M4S4 isActive={currentSlide === 24} />
        <M4S5 isActive={currentSlide === 25} />
        <M4S6 isActive={currentSlide === 26} />

        {/* Module 5 Slides */}
        <M5S1 isActive={currentSlide === 27} />
        <M5S2 isActive={currentSlide === 28} />
        <M5S3 isActive={currentSlide === 29} />
        <M5S4 isActive={currentSlide === 30} />
        <M5S5 isActive={currentSlide === 31} />
      </div>
    </div>
  );
}