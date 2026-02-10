import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function SlideCIA5({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
            }`}>
            <div className="h-full flex flex-col bg-gradient-to-b from-white to-gray-50/20">
                <SlideHeader />

                <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isActive ? { opacity: 1, scale: 1 } : {}}
                        className="max-w-4xl text-center"
                    >
                        <h1 className="text-4xl font-bold text-blue-800 mb-8">Balancing the Triad</h1>

                        <p className="text-xl text-gray-700 mb-12 leading-relaxed">
                            Cybersecurity is the art of balancing these three principles. Increasing one often means decreasing another.
                        </p>

                        <div className="relative h-80 flex items-center justify-center">
                            {/* Central Circle */}
                            <motion.div
                                animate={isActive ? { rotate: 360 } : {}}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="w-64 h-64 border-4 border-dashed border-blue-200 rounded-full flex items-center justify-center"
                            >
                                <div className="w-48 h-48 bg-blue-50 rounded-full flex items-center justify-center border-4 border-blue-100 italic font-bold text-blue-600">
                                    Security Strategy
                                </div>
                            </motion.div>

                            {/* Principle nodes */}
                            <div className="absolute top-0 flex flex-col items-center">
                                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg mb-2">C</div>
                                <span className="font-bold text-blue-800">Confidentiality</span>
                            </div>
                            <div className="absolute bottom-4 left-0 flex flex-col items-center">
                                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg mb-2">I</div>
                                <span className="font-bold text-green-800">Integrity</span>
                            </div>
                            <div className="absolute bottom-4 right-0 flex flex-col items-center">
                                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg mb-2">A</div>
                                <span className="font-bold text-orange-800">Availability</span>
                            </div>
                        </div>

                        <p className="mt-12 text-gray-600 italic">
                            "A perfectly secure system is one that is buried 50 feet underground and turned off, but then it's not very available."
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
