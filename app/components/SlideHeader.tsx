// app/presentation/components/SlideHeader.tsx
import Image from 'next/image';

export default function SlideHeader() {
  return (
    <div className="flex items-center px-8 pt-2 pb-3 border-b-2 border-gray-200">
      <div className="relative w-15 h-15 mr-8">
        <Image
          src="/logo.png"
          alt="EAII Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
      <div className="flex flex-col">
        <div className="text-2xl font-bold text-blue-700">
          Ethiopian Artificial Intelligence Institute
        </div>
        <div className="text-lg font-bold text-orange-500">
          Cyber and System Security Division
        </div>
      </div>
    </div>
  );
}