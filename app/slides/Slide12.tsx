// app/presentation/slides/Slide1.tsx
import SlideHeader from '../components/SlideHeader';

export default function Slide12({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-blue-50/20">
        <SlideHeader />

        <div className="flex-1 flex flex-col items-center justify-center px-8 py-8">
          <div className="text-7xl md:text-8xl text-blue-600 mb-6">
            <i className="fas fa-lock"></i>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-700 mb-4 text-center">
            Password Security
          </h1>
          <p className="text-lg md:text-xl text-gray-600 text-center max-w-2xl">
            Your first line of defense — how weak passwords fail, and what makes them strong
          </p>
        </div>
      </div>
    </div>
  );
}