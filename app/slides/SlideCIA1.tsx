import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function SlideCIA1({ isActive }: { isActive: boolean }) {
    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
            }`}>
            <div className="h-full flex flex-col bg-gradient-to-b from-white to-blue-50/20">
                <SlideHeader />

                <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={isActive ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-700 mb-8 text-center"
                    >
                        The CIA Triad
                    </motion.h1>

                    <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Confidentiality */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isActive ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border-2 border-blue-100 flex flex-col items-center"
                        >
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                                <i className="fas fa-lock text-4xl text-blue-600"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-blue-800 mb-4">Confidentiality</h2>
                            <p className="text-gray-600 text-center">
                                Ensuring that sensitive information is accessible only to authorized individuals.
                            </p>
                        </motion.div>

                        {/* Integrity */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isActive ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border-2 border-green-100 flex flex-col items-center"
                        >
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                <i className="fas fa-check-circle text-4xl text-green-600"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-green-800 mb-4">Integrity</h2>
                            <p className="text-gray-600 text-center">
                                Maintaining the accuracy and consistency of data throughout its entire life cycle.
                            </p>
                        </motion.div>

                        {/* Availability */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isActive ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border-2 border-orange-100 flex flex-col items-center"
                        >
                            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                                <i className="fas fa-clock text-4xl text-orange-600"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-orange-800 mb-4">Availability</h2>
                            <p className="text-gray-600 text-center">
                                Ensuring that information and systems are available when needed by authorized users.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
