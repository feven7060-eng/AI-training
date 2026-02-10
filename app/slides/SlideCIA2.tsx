import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function SlideCIA2({ isActive }: { isActive: boolean }) {
    const points = [
        { title: "Encryption", desc: "Data at rest and in transit must be encrypted.", icon: "fas fa-key" },
        { title: "Access Control", desc: "Strict permissions and multi-factor authentication.", icon: "fas fa-user-shield" },
        { title: "Data Classification", desc: "Identifying and labeling data based on sensitivity.", icon: "fas fa-tags" },
        { title: "Physical Security", desc: "Protecting servers and endpoints from unauthorized access.", icon: "fas fa-door-closed" }
    ];

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
            }`}>
            <div className="h-full flex flex-col bg-gradient-to-b from-white to-blue-50/20">
                <SlideHeader />

                <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isActive ? { opacity: 1, x: 0 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                                <i className="fas fa-lock text-3xl text-white"></i>
                            </div>
                            <h1 className="text-4xl font-bold text-blue-900">Confidentiality</h1>
                        </div>

                        <p className="text-xl text-gray-700 mb-12 leading-relaxed">
                            Confidentiality ensures that only authorized people have access to information. If it's leaked, trust is broken and sensitive information can be misused.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {points.map((p, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                    className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600"
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        <i className={`${p.icon} text-blue-600`}></i>
                                        <h3 className="font-bold text-lg text-blue-800">{p.title}</h3>
                                    </div>
                                    <p className="text-gray-600">{p.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
