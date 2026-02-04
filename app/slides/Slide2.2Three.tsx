// app/presentation/slides/Slide1.tsx
import { useState } from 'react';
import SlideHeader from '../components/SlideHeader';

export default function Slide1({ isActive }: { isActive: boolean }) {
  const [activeElement, setActiveElement] = useState<'human' | 'tech' | 'policy' | null>('policy');

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-8 py-8">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-2 text-center">
            System Components
          </h1>
          <div className="text-xl md:text-2xl text-orange-600 font-semibold mb-8">
            system components interaction
          </div>

          {/* Interactive Triangle System */}
          <div className="relative w-full max-w-4xl h-[500px] flex items-center justify-center">
            
            {/* Center Display */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 w-64 h-64">
              {activeElement === 'human' && (
                <div className="animate-scaleIn w-full h-full bg-gradient-to-br from-blue-100 to-blue-300 rounded-full flex flex-col items-center justify-center p-6 border-4 border-blue-600 shadow-2xl">
                  <div className="text-5xl text-blue-800 mb-3 animate-bounce">
                    <i className="fas fa-user"></i>
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-2">Human Factor</h3>
                  <p className="text-gray-800 text-center text-sm">Training, awareness, and human-centered security practices</p>
                </div>
              )}
              
              {activeElement === 'tech' && (
                <div className="animate-scaleIn w-full h-full bg-gradient-to-br from-green-100 to-green-300 rounded-full flex flex-col items-center justify-center p-6 border-4 border-green-600 shadow-2xl">
                  <div className="text-5xl text-green-800 mb-3 animate-spin-slow">
                    <i className="fas fa-microchip"></i>
                  </div>
                  <h3 className="text-xl font-bold text-green-900 mb-2">Technology</h3>
                  <p className="text-gray-800 text-center text-sm">AI systems, security tools, and technical infrastructure</p>
                </div>
              )}
              
              {activeElement === 'policy' && (
                <div className="animate-scaleIn w-full h-full bg-gradient-to-br from-purple-100 to-purple-300 rounded-full flex flex-col items-center justify-center p-6 border-4 border-purple-600 shadow-2xl">
                  <div className="text-5xl text-purple-800 mb-3 animate-pulse">
                    <i className="fas fa-gavel"></i>
                  </div>
                  <h3 className="text-xl font-bold text-purple-900 mb-2">Policy & Governance</h3>
                  <p className="text-gray-800 text-center text-sm">Regulations, standards, and organizational policies</p>
                </div>
              )}
            </div>

            {/* Equilateral Triangle Positioning */}
            {/* Connection Lines */}
            <svg className="absolute top-0 left-0 w-full h-full z-10">
              {/* Human to Center */}
              <line 
                x1="25%" 
                y1="75%" 
                x2="50%" 
                y2="50%" 
                className={`transition-all duration-500 ${activeElement ? 'stroke-blue-600' : 'stroke-gray-400'}`}
                strokeWidth="2"
                strokeDasharray="5,5"
              />
              {/* Technology to Center */}
              <line 
                x1="50%" 
                y1="50%" 
                x2="75%" 
                y2="75%" 
                className={`transition-all duration-500 ${activeElement ? 'stroke-green-600' : 'stroke-gray-400'}`}
                strokeWidth="2"
                strokeDasharray="5,5"
              />
              {/* Policy to Center */}
              <line 
                x1="50%" 
                y1="25%" 
                x2="50%" 
                y2="50%" 
                className={`transition-all duration-500 ${activeElement ? 'stroke-purple-600' : 'stroke-gray-400'}`}
                strokeWidth="2"
                strokeDasharray="5,5"
              />
            </svg>

            {/* Human Circle (Bottom Left - Fixed Position) */}
            <button 
              onClick={() => setActiveElement('policy')}
              className={`absolute left-[25%] top-[75%] transform -translate-x-1/2 -translate-y-1/2 z-10 w-20 h-20 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 hover:scale-110 ${
                activeElement === 'human' 
                  ? 'bg-blue-500 border-4 border-blue-700 shadow-2xl animate-pulse' 
                  : 'bg-blue-100 border-4 border-blue-400 shadow-lg'
              }`}
            >
              <div className="text-2xl text-blue-700">
                <i className="fas fa-user"></i>
              </div>
            </button>

            {/* Technology Circle (Bottom Right) */}
            <button 
              onClick={() => setActiveElement('policy')}
              className={`absolute left-[75%] top-[75%] transform -translate-x-1/2 -translate-y-1/2 z-10 w-20 h-20 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 hover:scale-110 ${
                activeElement === 'tech' 
                  ? 'bg-green-500 border-4 border-green-700 shadow-2xl animate-pulse' 
                  : 'bg-green-100 border-4 border-green-400 shadow-lg'
              }`}
            >
              <div className="text-2xl text-green-700">
                <i className="fas fa-microchip"></i>
              </div>
            </button>

            {/* Policy Circle (Top Center) */}
            <button 
              onClick={() => setActiveElement('policy')}
              className={`absolute left-[50%] top-[25%] transform -translate-x-1/2 -translate-y-1/2 z-10 w-20 h-20 rounded-full flex items-center justify-center cursor-pointer transition-all duration-500 hover:scale-110 ${
                activeElement === 'policy' 
                  ? 'bg-purple-500 border-4 border-purple-700 shadow-2xl animate-pulse' 
                  : 'bg-purple-100 border-4 border-purple-400 shadow-lg'
              }`}
            >
              <div className="text-2xl text-purple-700">
                <i className="fas fa-gavel"></i>
              </div>
            </button>

            {/* Labels - Fixed Positioning */}
            <div className="absolute left-[25%] top-[75%] transform -translate-x-1/2 translate-y-16 text-center">
              <span className="text-lg font-bold text-blue-800">Human</span>
            </div>
            <div className="absolute left-[75%] top-[75%] transform -translate-x-1/2 translate-y-16 text-center">
              <span className="text-lg font-bold text-green-800">Technology</span>
            </div>
            <div className="absolute left-[50%] top-[25%] transform -translate-x-1/2 -translate-y-16 text-center">
              <span className="text-lg font-bold text-purple-800">Policy</span>
            </div>

            {/* Interaction Indicators */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0">
              <div className="flex space-x-12">
                <div className={`text-xl transition-all duration-500 ${activeElement === 'human' ? 'text-blue-600 animate-bounce' : 'text-gray-500'}`}>
                  <i className="fas fa-arrow-left"></i>
                </div>
                <div className={`text-xl transition-all duration-500 ${activeElement === 'policy' ? 'text-purple-600 animate-bounce' : 'text-gray-500'}`}>
                  <i className="fas fa-arrow-up"></i>
                </div>
                <div className={`text-xl transition-all duration-500 ${activeElement === 'tech' ? 'text-green-600 animate-bounce' : 'text-gray-500'}`}>
                  <i className="fas fa-arrow-right"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-12 text-center text-gray-700 animate-fadeIn">
            <p className="text-lg mb-2">Click on any circle to see its role in cybersecurity</p>
            <p className="text-sm">The interconnected system shows how all three elements work together</p>
          </div>

          {/* Quick Navigation */}
          <div className="flex space-x-4 mt-8">
            <button 
              onClick={() => setActiveElement('human')}
              className="flex items-center space-x-2 px-5 py-2.5 bg-blue-100 text-blue-800 rounded-full hover:bg-blue-200 transition-colors font-semibold shadow-md hover:shadow-lg"
            >
              <span className="text-xl">1</span>
              <span>Human</span>
            </button>
            <button 
              onClick={() => setActiveElement('tech')}
              className="flex items-center space-x-2 px-5 py-2.5 bg-green-100 text-green-800 rounded-full hover:bg-green-200 transition-colors font-semibold shadow-md hover:shadow-lg"
            >
              <span className="text-xl">2</span>
              <span>Technology</span>
            </button>
            <button 
              onClick={() => setActiveElement('policy')}
              className="flex items-center space-x-2 px-5 py-2.5 bg-purple-100 text-purple-800 rounded-full hover:bg-purple-200 transition-colors font-semibold shadow-md hover:shadow-lg"
            >
              <span className="text-xl">3</span>
              <span>Policy</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}