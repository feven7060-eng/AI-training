// app/presentation/slides/Slide2.tsx
import Image from 'next/image';
import SlideHeader from '../components/SlideHeader';

export default function Slide2({ isActive }: { isActive: boolean }) {
  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />
        
        <div className="flex-1 px-8 py-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-6 border-b-3 border-orange-500 pb-4">
            Objective
          </h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-12">
            Understanding critical Cybersecurity and AI focus areas for executive leadership
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1 */}
            <div className="bg-gray-50 rounded-xl p-8 shadow-lg border-t-4 border-blue-600">
              <h3 className="text-2xl font-bold text-blue-600 mb-6">Social Engineering Threats</h3>
              <div className="text-center">
                <i className="fas fa-user-secret text-6xl text-red-600 mb-6"></i>
                <p className="text-xl text-gray-700">Human manipulation techniques exploiting psychology</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-50 rounded-xl p-8 shadow-lg border-t-4 border-blue-600">
              <h3 className="text-2xl font-bold text-blue-600 mb-6">AI for Leadership</h3>
              <div className="text-center">
                <i className="fas fa-robot text-6xl text-blue-600 mb-6"></i>
                <p className="text-xl text-gray-700">Strategic AI integration for leadership</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-50 rounded-xl p-8 shadow-lg border-t-4 border-blue-600">
              <h3 className="text-2xl font-bold text-blue-600 mb-6">Dark Side of AI</h3>
              <div className="text-center">
                <i className="fas fa-skull-crossbones text-6xl text-red-600 mb-6"></i>
                <p className="text-xl text-gray-700">Malicious AI applications and adversarial threats</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}