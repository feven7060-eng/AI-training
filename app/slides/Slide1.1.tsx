// app/presentation/slides/Slide1.tsx
import SlideHeader from '../components/SlideHeader';

export default function Slide1_1({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
          <h1 className="text-9xl md:text-9xl lg:text-9xl font-bold text-blue-700 mb-4 text-center">
            https://eaii-coss.vercel.app
          </h1>
        </div>
      </div>
    </div>
  );
}