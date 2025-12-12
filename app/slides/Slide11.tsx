// app/presentation/slides/Slide6.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { useRef, useState } from 'react';

export default function Slide6({ isActive }: { isActive: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(true);

  const handlePlay = () => {
    setIsPlaying(true);
    setShowPlaceholder(false);
  };

  const handlePause = () => {
    setIsPlaying(false);
    if (videoRef.current?.currentTime === 0) {
      setShowPlaceholder(true);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setShowPlaceholder(true);
  };

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />
        
        <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-8">
          <div className="text-center max-w-6xl mx-auto w-full">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700 mb-4">
              Video Demonstration
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-700 mb-8 md:mb-12">
              Visual example of Information disclosure attack process via Tailgating
            </p>

            {/* Video Container */}
            <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl max-w-4xl mx-auto w-full">
              {/* Video Placeholder */}
              {showPlaceholder && (
                <div 
                  className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-red-900/80 to-blue-900/80 backdrop-blur-sm cursor-pointer z-10 p-8"
                  onClick={() => videoRef.current?.play()}
                >
                  <div className="text-center">
                    <div className="mb-6">
                      <i className="fas fa-play-circle text-6xl md:text-8xl text-white opacity-80 hover:opacity-100 transition-opacity"></i>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      Click to Play Demonstration
                    </h3>
                    <p className="text-white/80 text-lg">
                      See how Tailgating leads to infection
                    </p>
                    <div className="mt-6 flex items-center justify-center space-x-4 text-white/70">
                      <i className="fas fa-clock"></i>
                      <span>Duration: 2:30</span>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Video Player */}
              <video
                ref={videoRef}
                controls
                className="w-full h-auto max-h-[70vh]"
                onPlay={handlePlay}
                onPause={handlePause}
                onEnded={handleEnded}
                poster="/video-poster.jpg" // Optional: Add a poster image
              >
                <source src="/tailgating.mp4" type="video/mp4" />
                <track
                  src="/captions.vtt"
                  kind="subtitles"
                  srcLang="en"
                  label="English"
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}