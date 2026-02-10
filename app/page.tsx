// app/presentation/page.tsx

'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import dynamic from 'next/dynamic';

// Import individual slides
import Slide1 from './slides/Slide1';
import Slide1_1 from './slides/Slide1.1';
import SlideCIA1 from './slides/SlideCIA1';
import SlideCIA2 from './slides/SlideCIA2';
import SlideCIA3 from './slides/SlideCIA3';
import SlideCIA4 from './slides/SlideCIA4';
import SlideCIA5 from './slides/SlideCIA5';
import Slide2One from './slides/Slide2One';
import Slide2Two from './slides/Slide2Two';
import Slide2Three from './slides/Slide2Three';
import Slide2Four from './slides/Slide2Four';
import Slide2_2 from './slides/Slide2.2';
import Slide2_2A from './slides/Slide2.2A';
import Slide2_2B from './slides/Slide2.2B';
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
import Slide10One from './slides/Slide10One';
import Slide10Two from './slides/Slide10Two';
import Slide10Three from './slides/Slide10Three';
import Slide10Four from './slides/Slide10Four';
import Slide10Five from './slides/Slide10Five';
import Slide10Six from './slides/Slide10Six';
import Slide11 from './slides/Slide11';
import Slide12 from './slides/Slide12';
import Slide12_2One from './slides/Slide12.2One';
import Slide12_2Two from './slides/Slide12.2Two';
import Slide12_2Three from './slides/Slide12.2Three';
import Slide12_2Four from './slides/Slide12.2Four';
import Slide12_2Five from './slides/Slide12.2Five';
import Slide13 from './slides/Slide13';
import Slide14 from './slides/Slide14';
import Slide15 from './slides/Slide15';
import Slide15_1 from './slides/Slide15.1';
import Slide15_2 from './slides/Slide15.2';
import Slide15_3 from './slides/Slide15.3';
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
import Slide45A from './slides/Slide45A';
import Slide45B from './slides/Slide45B';
import Slide45C from './slides/Slide45C';
import Slide45D from './slides/Slide45D';
import Slide45E from './slides/Slide45E';
import Slide45F from './slides/Slide45F';
import Slide46A from './slides/Slide46A';
import Slide46B from './slides/Slide46B';
import Slide46C from './slides/Slide46C';
import Slide46D from './slides/Slide46D';
import Slide46E from './slides/Slide46E';
import Slide46F from './slides/Slide46F';
import Slide47A from './slides/Slide47A';
import Slide47B from './slides/Slide47B';
import Slide47C from './slides/Slide47C';
import Slide47D from './slides/Slide47D';
import Slide47E from './slides/Slide47E';
import Slide48A from './slides/Slide48A';
import Slide48B from './slides/Slide48B';
import Slide48C from './slides/Slide48C';
import Slide48D from './slides/Slide48D';
import Slide48E from './slides/Slide48E';
import Slide49A from './slides/Slide49A';
import Slide49B from './slides/Slide49B';
import Slide49C from './slides/Slide49C';
import Slide49D from './slides/Slide49D';
import Slide49E from './slides/Slide49E';
import Slide49F from './slides/Slide49F';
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
import Slide20One from './slides/Slide22One';

const TOTAL_SLIDES = 127;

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
        {/* Title and Objectives (Slides 1-6) */}
        <Slide1 isActive={currentSlide === 1} />
        <Slide1_1 isActive={currentSlide === 2} />
        <Slide2One isActive={currentSlide === 3} />
        <Slide2Two isActive={currentSlide === 4} />
        <Slide2Three isActive={currentSlide === 5} />
        <Slide2Four isActive={currentSlide === 6} />

        {/* CIA Triad Slides (Slides 7-11) */}
        <SlideCIA1 isActive={currentSlide === 7} />
        <SlideCIA2 isActive={currentSlide === 8} />
        <SlideCIA3 isActive={currentSlide === 9} />
        <SlideCIA4 isActive={currentSlide === 10} />
        <SlideCIA5 isActive={currentSlide === 11} />

        {/* System Components (Slides 12-15) */}
        <Slide2_2 isActive={currentSlide === 12} />
        <Slide2_2One isActive={currentSlide === 13} />
        <Slide2_2Two isActive={currentSlide === 14} />
        <Slide2_2Three isActive={currentSlide === 15} />

        {/* Hackers and Attack Categories (Slides 16-17) */}
        <Slide2_2A isActive={currentSlide === 16} />
        <Slide2_2B isActive={currentSlide === 17} />

        {/* Original Content (Shifted by 7) */}
        {/* Slide 3 */}
        <Slide3One isActive={currentSlide === 7 + 3 + 8} />
        <Slide3Two isActive={currentSlide === 7 + 3 + 9} />
        <Slide3Three isActive={currentSlide === 7 + 3 + 10} />
        <Slide3Four isActive={currentSlide === 7 + 3 + 11} />
        <Slide3Five isActive={currentSlide === 7 + 3 + 12} />

        {/* Slide 4 */}
        <Slide4 isActive={currentSlide === 7 + 7 + 9} />

        {/* Slide 5 */}
        <Slide5One isActive={currentSlide === 7 + 7 + 10} />
        <Slide5Two isActive={currentSlide === 7 + 8 + 10} />
        <Slide5Three isActive={currentSlide === 7 + 9 + 10} />

        {/* Slide 6 */}
        <Slide6 isActive={currentSlide === 7 + 9 + 11} />

        {/* Slide 7 */}
        <Slide7One isActive={currentSlide === 7 + 9 + 12} />
        <Slide7Two isActive={currentSlide === 7 + 9 + 13} />
        <Slide7Three isActive={currentSlide === 7 + 9 + 14} />
        <Slide7Four isActive={currentSlide === 7 + 9 + 15} />
        <Slide7Five isActive={currentSlide === 7 + 9 + 16} />

        {/* Slide 8 */}
        <Slide8 isActive={currentSlide === 7 + 13 + 13} />

        {/* Slide 9 */}
        <Slide9One isActive={currentSlide === 7 + 13 + 14} />
        <Slide9Two isActive={currentSlide === 7 + 13 + 15} />
        <Slide9Three isActive={currentSlide === 7 + 13 + 16} />

        {/* Slide 10 */}
        <Slide10One isActive={currentSlide === 7 + 15 + 15} />
        <Slide10Two isActive={currentSlide === 7 + 15 + 16} />
        <Slide10Three isActive={currentSlide === 7 + 15 + 17} />
        <Slide10Four isActive={currentSlide === 7 + 15 + 18} />
        <Slide10Five isActive={currentSlide === 7 + 15 + 19} />
        <Slide10Six isActive={currentSlide === 7 + 15 + 20} />

        {/* Slide 11 */}
        <Slide11 isActive={currentSlide === 7 + 20 + 16} />

        {/* Slide 12 */}
        <Slide12 isActive={currentSlide === 7 + 20 + 17} />

        {/* Slide 12.2 */}
        <Slide12_2One isActive={currentSlide === 7 + 20 + 18} />
        <Slide12_2Two isActive={currentSlide === 7 + 20 + 19} />
        <Slide12_2Three isActive={currentSlide === 7 + 20 + 20} />
        <Slide12_2Four isActive={currentSlide === 7 + 20 + 21} />
        <Slide12_2Five isActive={currentSlide === 7 + 20 + 22} />

        {/* Slide 13 */}
        <Slide13 isActive={currentSlide === 7 + 24 + 19} />

        {/* Slide 14 */}
        <Slide14 isActive={currentSlide === 7 + 24 + 20} />

        {/* Slide 15 */}
        <Slide15 isActive={currentSlide === 7 + 24 + 21} />

        {/* New Security Slides */}
        <Slide15_1 isActive={currentSlide === 7 + 24 + 22} />
        <Slide15_2 isActive={currentSlide === 7 + 24 + 23} />
        <Slide15_3 isActive={currentSlide === 7 + 24 + 24} />

        {/* Slide 16 */}
        <Slide16 isActive={currentSlide === 7 + 24 + 25} />

        {/* Slide 17 */}
        <Slide17 isActive={currentSlide === 7 + 24 + 26} />

        {/* Slide 18 */}
        <Slide18 isActive={currentSlide === 7 + 24 + 27} />
        <Slide17Three isActive={currentSlide === 7 + 24 + 28} />

        <Slide18Two isActive={currentSlide == 7 + 24 + 29} />
        <Slide18Three isActive={currentSlide == 7 + 24 + 30} />
        <Slide18Four isActive={currentSlide == 7 + 24 + 31} />
        <Slide18Five isActive={currentSlide == 7 + 24 + 32} />
        <Slide18Six isActive={currentSlide == 7 + 24 + 33} />
        <Slide18Seven isActive={currentSlide == 7 + 24 + 34} />
        <Slide17Two isActive={currentSlide === 7 + 26 + 33} />

        <Slide18Eight isActive={currentSlide === 7 + 26 + 34} />
        <Slide18Nine isActive={currentSlide === 7 + 26 + 35} />
        <Slide18Ten isActive={currentSlide === 7 + 26 + 36} />
        <Slide18Eleven isActive={currentSlide === 7 + 26 + 37} />

        <Slide17Four isActive={currentSlide === 7 + 27 + 37} />

        {/* Slide 19 */}
        <Slide19 isActive={currentSlide === 7 + 37 + 28} />

        {/* Slide 20 */}
        <Slide20 isActive={currentSlide === 7 + 37 + 29} />

        {/* Slide 21 */}
        <Slide21 isActive={currentSlide === 7 + 37 + 30} />

        {/* Slide 22 */}
        <Slide22 isActive={currentSlide === 7 + 37 + 31} />
        <Slide20One isActive={currentSlide === 7 + 38 + 31} />

        {/* Slide 23 */}
        <Slide23 isActive={currentSlide === 7 + 38 + 32} />

        {/* Slide 23 */}
        <Slide23_2 isActive={currentSlide === 7 + 38 + 33} />

        {/* Slide 24 */}
        <Slide24 isActive={currentSlide === 7 + 38 + 34} />

        {/* Security Scenarios */}
        <Slide25 isActive={currentSlide === 7 + 73} />
        <Slide26 isActive={currentSlide === 7 + 74} />
        <Slide27 isActive={currentSlide === 7 + 75} />
        <Slide28 isActive={currentSlide === 7 + 76} />
        <Slide29 isActive={currentSlide === 7 + 77} />
        <Slide30 isActive={currentSlide === 7 + 78} />
        <Slide31 isActive={currentSlide === 7 + 79} />
        <Slide32 isActive={currentSlide === 7 + 80} />
        <Slide33 isActive={currentSlide === 7 + 81} />
        <Slide34 isActive={currentSlide === 7 + 82} />
        <Slide35 isActive={currentSlide === 7 + 83} />
        <Slide36 isActive={currentSlide === 7 + 84} />
        <Slide37 isActive={currentSlide === 7 + 85} />
        <Slide38 isActive={currentSlide === 7 + 86} />
        <Slide39 isActive={currentSlide === 7 + 87} />
        <Slide40 isActive={currentSlide === 7 + 88} />
        <Slide41 isActive={currentSlide === 7 + 89} />
        <Slide42 isActive={currentSlide === 7 + 90} />
        <Slide43 isActive={currentSlide === 7 + 91} />
        <Slide44 isActive={currentSlide === 7 + 92} />
        {/* Module 1 */}
        <Slide45A isActive={currentSlide === 7 + 93} />
        <Slide45B isActive={currentSlide === 7 + 94} />
        <Slide45C isActive={currentSlide === 7 + 95} />
        <Slide45D isActive={currentSlide === 7 + 96} />
        <Slide45E isActive={currentSlide === 7 + 97} />
        <Slide45F isActive={currentSlide === 7 + 98} />
        {/* Module 2 */}
        <Slide46A isActive={currentSlide === 7 + 99} />
        <Slide46B isActive={currentSlide === 7 + 100} />
        <Slide46C isActive={currentSlide === 7 + 101} />
        <Slide46D isActive={currentSlide === 7 + 102} />
        <Slide46E isActive={currentSlide === 7 + 103} />
        <Slide46F isActive={currentSlide === 7 + 104} />
        {/* Module 3 */}
        <Slide47A isActive={currentSlide === 7 + 105} />
        <Slide47B isActive={currentSlide === 7 + 106} />
        <Slide47C isActive={currentSlide === 7 + 107} />
        <Slide47D isActive={currentSlide === 7 + 108} />
        <Slide47E isActive={currentSlide === 7 + 109} />
        {/* Module 4 */}
        <Slide48A isActive={currentSlide === 7 + 110} />
        <Slide48B isActive={currentSlide === 7 + 111} />
        <Slide48C isActive={currentSlide === 7 + 112} />
        <Slide48D isActive={currentSlide === 7 + 113} />
        <Slide48E isActive={currentSlide === 7 + 114} />
        {/* Module 5 */}
        <Slide49A isActive={currentSlide === 7 + 115} />
        <Slide49B isActive={currentSlide === 7 + 116} />
        <Slide49C isActive={currentSlide === 7 + 117} />
        <Slide49D isActive={currentSlide === 7 + 118} />
        <Slide49E isActive={currentSlide === 7 + 119} />
        <Slide49F isActive={currentSlide === 7 + 120} />
      </div>
    </div>
  );
}