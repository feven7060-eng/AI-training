// app/presentation/components/SlideHeader.tsx
import Image from 'next/image';

export default function SlideHeader() {
  return (
    <div className="flex items-center px-8 py-6 border-b-2 border-gray-200">
      <div className="relative w-20 h-20 mr-6">
        <Image
          src="/logo.png"
          alt="EAII Logo"
          fill
          className="object-contain"
        />
      </div>
      <div className="flex flex-col">
        <div className="text-xl md:text-2xl font-bold text-blue-600">
          Ethiopian Artificial Intelligence Institute
        </div>
        <div className="text-base md:text-lg font-semibold text-orange-500 mt-1">
          Cybersecurity Division
        </div>
      </div>
    </div>
  );
}