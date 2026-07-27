// app/presentation/page.tsx

'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import individual slides
import Slide1 from './slides/Slide1';
import Slide1_1 from './slides/Slide1.1';
import Slide2One from './slides/Slide2One';
import Slide2Two from './slides/Slide2Two';
import Slide2Three from './slides/Slide2Three';
import Slide2Four from './slides/Slide2Four';
import Slide2_2 from './slides/Slide2.2';
import Slide2_2One from './slides/Slide2.2One';
import Slide2_2Two from './slides/Slide2.2Two';
import Slide2_2Three from './slides/Slide2.2Three';
import Slide3One from './slides/Slide3One';
import Slide3Two from './slides/Slide3Two';
import Slide3Three from './slides/Slide3Three';
import Slide3Four from './slides/Slide3Four';
import Slide3Five from './slides/Slide3Five';
import Slide4 from './slides/Slide4';
import Slide5One from './slides/Slide5One';
import Slide5Two from './slides/Slide5Two';
import Slide5Three from './slides/Slide5Three';
import Slide6 from './slides/Slide6';
import Slide7One from './slides/Slide7One';
import Slide7Two from './slides/Slide7Two';
import Slide7Three from './slides/Slide7Three';
import Slide7Four from './slides/Slide7Four';
import Slide7Five from './slides/Slide7Five';
import Slide8 from './slides/Slide8';
import Slide9One from './slides/Slide9One';
import Slide9Two from './slides/Slide9Two';
import Slide9Three from './slides/Slide9Three';
import Slide12 from './slides/Slide12';
import Slide12_2One from './slides/Slide12.2One';
import Slide12_2Two from './slides/Slide12.2Two';
import Slide12_2Three from './slides/Slide12.2Three';
import Slide12_2Four from './slides/Slide12.2Four';
import Slide12_2Five from './slides/Slide12.2Five';
import Slide13 from './slides/Slide13';
import Slide14 from './slides/Slide14';
import Slide15 from './slides/Slide15';
import Slide16 from './slides/Slide16';
import Slide17 from './slides/Slide17';
import Slide18 from './slides/Slide18';
import Slide19 from './slides/Slide19';
import Slide20 from './slides/Slide20';
import Slide21 from './slides/Slide21';
import Slide22 from './slides/Slide22';
import Slide23 from './slides/Slide23';
import Slide23_2 from './slides/Slide23.2';
import Slide24 from './slides/Slide24';
import Slide25 from './slides/Slide25';
import Slide26 from './slides/Slide26';
import Slide27 from './slides/Slide27';
import Slide28 from './slides/Slide28';
import Slide29 from './slides/Slide29';
import Slide30 from './slides/Slide30';
import Slide31 from './slides/Slide31';
import Slide32 from './slides/Slide32';
import Slide33 from './slides/Slide33';
import Slide34 from './slides/Slide34';
import Slide35 from './slides/Slide35';
import Slide36 from './slides/Slide36';
import Slide37 from './slides/Slide37';
import Slide38 from './slides/Slide38';
import Slide39 from './slides/Slide39';
import Slide40 from './slides/Slide40';
import Slide41 from './slides/Slide41';
import Slide42 from './slides/Slide42';
import Slide43 from './slides/Slide43';
import Slide44 from './slides/Slide44';
import Slide17Two from './slides/Slide17Two';
import Slide17Three from './slides/Slide17Three';
import Slide17Four from './slides/Slide17Four';
import Slide18Two from './slides/Slide18Two';
import Slide18Three from './slides/Slide18Three';
import Slide18Four from './slides/Slide18Four';
import Slide18Five from './slides/Slide18Five';
import Slide18Six from './slides/Slide18Six';
import Slide18Seven from './slides/Slide18Seven';
import Slide18Eight from './slides/Slide18Eight';
import Slide18Nine from './slides/Slide18Nine';
import Slide18Ten from './slides/Slide18Ten';
import Slide18Eleven from './slides/Slide18Eleven';
import SlidePromptEngineeringBasics from './slides/SlidePromptEngineeringBasics';
import Slide20One from './slides/Slide22One';

// Ordered slide list — position in this array is the slide's 1-indexed page number.
// To add/remove/reorder slides, edit this array only; nothing else needs updating.
const slides = [
  // Title and Objectives
  Slide1,
  Slide1_1,
  Slide2One,
  Slide2Two,
  Slide2Three,
  Slide2Four,

  // System Components
  Slide2_2,
  Slide2_2One,
  Slide2_2Two,
  Slide2_2Three,

  // Slide 3 — Social Engineering
  Slide3One,
  Slide3Two,
  Slide3Three,
  Slide3Four,
  Slide3Five,

  // Slide 4 — Human Hacking
  Slide4,

  // Slide 5
  Slide5One,
  Slide5Two,
  Slide5Three,

  // Slide 6
  Slide6,

  // Slide 7
  Slide7One,
  Slide7Two,
  Slide7Three,
  Slide7Four,
  Slide7Five,

  // Slide 8
  Slide8,

  // Slide 9 — USB Baiting
  Slide9One,
  Slide9Two,
  Slide9Three,

  // Slide 12
  Slide12,

  // Slide 12.2
  Slide12_2One,
  Slide12_2Two,
  Slide12_2Three,
  Slide12_2Four,
  Slide12_2Five,

  // Slide 13-15
  Slide13,
  Slide14,
  Slide15,

  // Slide 16-18
  Slide16,
  Slide17,
  Slide18,
  Slide17Three,
  Slide18Two,
  Slide18Three,
  Slide18Four,
  Slide18Five,
  Slide18Six,
  Slide18Seven,
  Slide17Two,
  Slide18Eight,
  Slide18Nine,
  Slide18Ten,
  Slide18Eleven,
  Slide17Four,
  SlidePromptEngineeringBasics,

  // Slide 19-24
  Slide19,
  Slide20,
  Slide21,
  Slide22,
  Slide20One,
  Slide23,
  Slide23_2,
  Slide24,

  // Security Scenarios
  Slide25,
  Slide26,
  Slide27,
  Slide28,
  Slide29,
  Slide30,
  Slide31,
  Slide32,
  Slide33,
  Slide34,
  Slide35,
  Slide36,
  Slide37,
  Slide38,
  Slide39,
  Slide40,
  Slide41,
  Slide42,
  Slide43,
  Slide44,
];

const TOTAL_SLIDES = slides.length;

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

      {/* Slides Container */}
      <div className="w-full h-screen overflow-hidden relative">
        {slides.map((SlideComponent, index) => (
          <SlideComponent key={index} isActive={currentSlide === index + 1} />
        ))}
      </div>
    </div>
  );
}
