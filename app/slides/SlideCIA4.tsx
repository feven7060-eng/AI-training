import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';

export default function SlideCIA4({ isActive }: { isActive: boolean }) {
    const points = [
        { title: "Redundancy", desc: "Backup systems and data centers in case of failure.", icon: "fas fa-copy" },
        { title: "Disaster Recovery", desc: "Plans to restore services after catastrophic events.", icon: "fas fa-ambulance" },
        { title: "System Maintenance", desc: "Regular updates to prevent unexpected downtime.", icon: "fas fa-tools" },
        { title: "DDoS Protection", desc: "Mitigating attacks that aim to take systems offline.", icon: "fas fa-shield-virus" }
    ];

    return (
        <div className={`absolute inset-0 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
            }`}>
            <div className="h-full flex flex-col bg-gradient-to-b from-white to-orange-50/20">
                <SlideHeader />

                <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isActive ? { opacity: 1, x: 0 } : {}}
                        className="max-w-4xl w-full"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 bg-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                                <i className="fas fa-clock text-3xl text-white"></i>
                            </div>
                            <h1 className="text-4xl font-bold text-orange-900">Availability</h1>
                        </div>

                        <p className="text-xl text-gray-700 mb-12 leading-relaxed">
                            Availability means systems and data are ready to use when needed. If an organization's systems go down, it can't function properly.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {points.map((p, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                    className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-600"
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        <i className={`${p.icon} text-orange-600`}></i>
                                        <h3 className="font-bold text-lg text-orange-800">{p.title}</h3>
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
