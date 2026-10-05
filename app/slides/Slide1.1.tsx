// app/presentation/slides/Slide1.tsx
import SlideHeader from '../components/SlideHeader';

export default function Slide1_1({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="relative h-full flex flex-col bg-white">
        <img
          src="/ai-security-phishing-cover.jpg"
          alt="A phishing warning on a laptop beside an AI profile protected by a shield"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/55" />
        <SlideHeader transparent />

        <div className="relative z-10 flex-1 overflow-hidden">
          <div className="h-full flex flex-col items-center justify-center px-6 text-center">
            <p className="mb-3 text-sm md:text-base font-semibold uppercase tracking-[0.25em] text-orange-500">
              Live training
            </p>
            <h1 className="text-4xl md:text-6xl font-black text-blue-700 mb-4">
              Follow Along on Your Device
            </h1>
            <p className="text-lg md:text-2xl text-gray-700 mb-8 max-w-2xl">
              This full presentation and its resources are available online for the duration of the training.
            </p>
            <div className="bg-white px-8 py-5 rounded-2xl border-2 border-blue-200 shadow-xl">
              <span className="text-2xl md:text-4xl font-bold text-blue-700 font-mono break-all text-center block">
                eaii-coss.vercel.app
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
