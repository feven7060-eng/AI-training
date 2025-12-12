// app/presentation/slides/Slide1.tsx
import SlideHeader from '../components/SlideHeader';

export default function Slide1({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full display-none'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-700 mb-4 text-center">
            Cyber Security and Dark Side of AI
          </h1>
          <div className="text-xl md:text-2xl text-orange-500 font-semibold mb-12">
            Adaptive Security Intelligence
          </div>

          {/* AI Battle Container */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 max-w-6xl mx-auto">
            {/* Good AI */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-white border-2 border-blue-500/30 hover:border-blue-500 hover:shadow-xl transition-all duration-300 w-full lg:w-1/3 max-w-md">
              <div className="text-2xl font-bold text-blue-700 bg-blue-50 px-6 py-3 rounded-lg mb-6">
                Good AI
              </div>
              <div className="text-8xl text-blue-700 mb-6">
                <i className="fas fa-shield-alt"></i>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed text-center">
                AI-powered security systems that protect, detect, and respond to threats in real-time.
              </p>
            </div>

            {/* VS Container */}
            <div className="relative flex flex-col items-center my-8 lg:my-0">
              <div className="hidden lg:block w-0.5 h-40 bg-gradient-to-b from-blue-500 via-orange-500 to-red-500"></div>
              <div className="lg:hidden w-40 h-0.5 bg-gradient-to-r from-blue-500 via-orange-500 to-red-500"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-2xl font-bold text-orange-500 border-4 border-orange-500 rounded-full w-20 h-20 flex items-center justify-center">
                VS
              </div>
            </div>

            {/* Dark AI */}
            <div className="flex flex-col items-center p-8 rounded-2xl bg-white border-2 border-red-500/30 hover:border-red-500 hover:shadow-xl transition-all duration-300 w-full lg:w-1/3 max-w-md">
              <div className="text-2xl font-bold text-red-600 bg-red-50 px-6 py-3 rounded-lg mb-6">
                Bad AI
              </div>
              <div className="text-8xl text-red-600 mb-6">
                <i className="fas fa-robot"></i>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed text-center">
                AI-driven attacks that evolve, adapt, and exploit vulnerabilities autonomously.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}