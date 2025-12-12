// app/presentation/page.tsx

'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import dynamic from 'next/dynamic';

// Import individual slides
import Slide1 from './slides/Slide1';
import Slide2 from './slides/Slide2';
// import Slide3 from './slides/Slide3';
// import Slide4 from './slides/Slide4';
// import Slide5 from './slides/Slide5';
// import Slide6 from './slides/Slide6';
// import Slide7 from './slides/Slide7';
// import Slide8 from './slides/Slide8';
// import Slide9 from './slides/Slide9';
// import Slide10 from './slides/Slide10';
// import Slide11 from './slides/Slide11';
// import Slide12 from './slides/Slide12';
// import Slide13 from './slides/Slide13';
// import Slide14 from './slides/Slide14';
// import Slide15 from './slides/Slide15';
// import Slide16 from './slides/Slide16';
// import Slide17 from './slides/Slide17';
// import Slide18 from './slides/Slide18';
// import Slide19 from './slides/Slide19';
// import Slide20 from './slides/Slide20';
// import Slide21 from './slides/Slide21';
// import Slide22 from './slides/Slide22';
// import Slide23 from './slides/Slide23';
// import Slide24 from './slides/Slide24';
// import Slide25 from './slides/Slide25';
// import Slide26 from './slides/Slide26';
// import Slide27 from './slides/Slide27';

const TOTAL_SLIDES = 27;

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
      {/* Navigation Dots */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex flex-wrap justify-center gap-2 max-w-80">
        {Array.from({ length: TOTAL_SLIDES }, (_, i) => i + 1).map((slide) => (
          <button
            key={slide}
            onClick={() => goToSlide(slide)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              currentSlide === slide 
                ? 'bg-blue-600 scale-125' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${slide}`}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={handlePrev}
        className={`fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 p-3 md:p-4 rounded-full bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-600 hover:text-blue-600 hover:border-blue-400 hover:shadow-lg transition-all duration-300 ${
          currentSlide <= 1 ? 'opacity-0 invisible' : 'opacity-100 visible'
        }`}
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      <button
        onClick={handleNext}
        className={`fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 p-3 md:p-4 rounded-full bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-600 hover:text-blue-600 hover:border-blue-400 hover:shadow-lg transition-all duration-300 ${
          currentSlide >= TOTAL_SLIDES ? 'opacity-0 invisible' : 'opacity-100 visible'
        }`}
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* Slide Counter */}
      <div className="fixed top-6 right-6 md:top-8 md:right-8 z-50 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-700 text-sm md:text-base font-medium">
        {currentSlide} / {TOTAL_SLIDES}
      </div>

      {/* Instruction Hint */}
      <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm border border-gray-300 text-gray-600 text-xs md:text-sm hidden md:block">
        Use ← → keys or spacebar to navigate
      </div>

      {/* Slides Container */}
      <div className="w-full h-screen overflow-hidden relative">
        {/* Slide 1 */}
        <Slide1 isActive={currentSlide === 1} />
        
        {/* Slide 2 */}
        <Slide2 isActive={currentSlide === 2} />
        
        {/* Slide 3 */}
        {/* <Slide3 isActive={currentSlide === 3} /> */}
        
        {/* Slide 4 */}
        {/* <Slide4 isActive={currentSlide === 4} /> */}
        
        {/* Slide 5 */}
        {/* <Slide5 isActive={currentSlide === 5} /> */}
        
        {/* Slide 6 */}
        {/* <Slide6 isActive={currentSlide === 6} /> */}
        
        {/* Slide 7 */}
        {/* <Slide7 isActive={currentSlide === 7} /> */}
        
        {/* Slide 8 */}
        {/* <Slide8 isActive={currentSlide === 8} /> */}
        
        {/* Slide 9 */}
        {/* <Slide9 isActive={currentSlide === 9} /> */}
        
        {/* Slide 10 */}
        {/* <Slide10 isActive={currentSlide === 10} /> */}
        
        {/* Slide 11 */}
        {/* <Slide11 isActive={currentSlide === 11} /> */}
        
        {/* Slide 12 */}
        {/* <Slide12 isActive={currentSlide === 12} /> */}
        
        {/* Slide 13 */}
        {/* <Slide13 isActive={currentSlide === 13} /> */}
        
        {/* Slide 14 */}
        {/* <Slide14 isActive={currentSlide === 14} /> */}
        
        {/* Slide 15 */}
        {/* <Slide15 isActive={currentSlide === 15} /> */}
        
        {/* Slide 16 */}
        {/* <Slide16 isActive={currentSlide === 16} /> */}
        
        {/* Slide 17 */}
        {/* <Slide17 isActive={currentSlide === 17} /> */}
        
        {/* Slide 18 */}
        {/* <Slide18 isActive={currentSlide === 18} /> */}
        
        {/* Slide 19 */}
        {/* <Slide19 isActive={currentSlide === 19} /> */}
        
        {/* Slide 20 */}
        {/* <Slide20 isActive={currentSlide === 20} /> */}
        
        {/* Slide 21 */}
        {/* <Slide21 isActive={currentSlide === 21} /> */}
        
        {/* Slide 22 */}
        {/* <Slide22 isActive={currentSlide === 22} /> */}
        
        {/* Slide 23 */}
        {/* <Slide23 isActive={currentSlide === 23} /> */}
        
        {/* Slide 24 */}
        {/* <Slide24 isActive={currentSlide === 24} /> */}
        
        {/* Slide 25 */}
        {/* <Slide25 isActive={currentSlide === 25} /> */}
        
        {/* Slide 26 */}
        {/* <Slide26 isActive={currentSlide === 26} /> */}
        
        {/* Slide 27 */}
        {/* <Slide27 isActive={currentSlide === 27} /> */}
      </div>
    </div>
  );
}