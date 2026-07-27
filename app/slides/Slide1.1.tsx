// app/presentation/slides/Slide1.tsx
import SlideHeader from '../components/SlideHeader';

export default function Slide1_1({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-b from-white to-blue-50/20">
        <SlideHeader />

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-8">
            <i className="fas fa-globe text-5xl text-blue-600"></i>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3 text-center">
            Follow Along on Your Device
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 text-center max-w-2xl">
            This full presentation and its resources are available online for the duration of the training.
          </p>
          <div className="bg-white px-8 py-5 rounded-2xl shadow-xl border-2 border-blue-200">
            <span className="text-2xl md:text-4xl font-bold text-blue-700 font-mono break-all text-center block">
              eaii-coss.vercel.app
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}