// app/presentation/slides/Slide1.tsx
import SlideHeader from '../components/SlideHeader';

export default function Slide16({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-purple-50/20">
        <SlideHeader />

        <div className="flex-1 flex flex-col items-center justify-center px-8 py-8">
          <div className="text-7xl md:text-8xl text-purple-600 mb-6">
            <i className="fas fa-robot"></i>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-700 mb-4 text-center">
            Artificial Intelligence Security
          </h1>
          <p className="text-lg md:text-xl text-gray-600 text-center max-w-2xl">
            How AI tools introduce new risks for leadership, and how to use them safely
          </p>
        </div>
      </div>
    </div>
  );
}