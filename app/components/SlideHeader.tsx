// app/presentation/components/SlideHeader.tsx
import Image from 'next/image';

export default function SlideHeader({ transparent = false }: { transparent?: boolean }) {
  return (
    <div className={`flex items-center px-8 pt-2 pb-3 ${transparent ? 'relative z-20 bg-transparent border-b-0' : 'border-b-2 border-gray-200'}`}>
      <div className={`relative mr-8 shrink-0 ${transparent ? 'w-16 h-16 rounded-full overflow-hidden' : 'w-15 h-15'}`}>
        <Image
          src="/logo.png"
          alt="EAII Logo"
          fill
          className={transparent ? 'object-cover' : 'object-contain'}
          priority
        />
      </div>
      <div className="flex flex-col">
        <div className="text-2xl font-bold text-blue-700">
          Ethiopian Artificial Intelligence Institute
        </div>
        <div className={`text-lg font-bold ${transparent ? 'text-blue-700' : 'text-orange-500'}`}>
          Cyber and System Security Division
        </div>
      </div>
    </div>
  );
}