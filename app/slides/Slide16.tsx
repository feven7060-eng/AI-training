// app/presentation/slides/Slide1.tsx
import SlideHeader from '../components/SlideHeader';

export default function Slide16({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />

        <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-purple-700 mb-12 text-center">
            Aritifical Intelligence Security
          </h1>
          
          <div className="text-9xl text-purple-600 mb-12">
            <i className="fas fa-robot"></i>
          </div>
        </div>
      </div>
    </div>
  );
}