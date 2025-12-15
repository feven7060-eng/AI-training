// app/presentation/slides/Slide14.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const weakPasswords = [
  { password: "123456", uses: "23 million", timeToCrack: "0.000001s", color: "#d32f2f" },
  { password: "password", uses: "4.9 million", timeToCrack: "0.0001s", color: "#c62828" },
  { password: "12345678", uses: "3.8 million", timeToCrack: "0.000002s", color: "#b71c1c" },
  { password: "qwerty", uses: "3.5 million", timeToCrack: "0.01s", color: "#ff5722" },
  { password: "123456789", uses: "3.1 million", timeToCrack: "0.000003s", color: "#e64a19" },
];


const strongPassword = [
  { password: "Tr0ub4d0r&3", uses: "?", timeToCrack: "3 Years", color: "#00FF7F" },
  { password: "cX7#9mL$2qZ!", uses: "?", timeToCrack: "Centuries", color: "#00FF7F" },
  { password: "W4t3rF@llM0un7@in", uses: "?", timeToCrack: "Milennia", color: "#90EE90" },
  { password: "P@ssw0rdM@n@g3r!", uses: "?", timeToCrack: "Decades", color: "#228B22" },
  { password: "B1gD0g$RunF@st", uses: "?", timeToCrack: "50 Years", color: "#228B22" },
];

export default function Slide14({ isActive }: { isActive: boolean }) {
  const [selectedPassword, setSelectedPassword] = useState(0);
  const [selectedPassword2, setSelectedPassword2] = useState(0);
  const [selectedStat, setSelectedStat] = useState(0);
  const [hackProgress, setHackProgress] = useState(0);
  const [isHacking, setIsHacking] = useState(false);
  const [showImpact, setShowImpact] = useState(false);

  const startHackSimulation = () => {
    setIsHacking(true);
    setHackProgress(0);
    
    const interval = setInterval(() => {
      setHackProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsHacking(false);
          setShowImpact(true);
          setTimeout(() => setShowImpact(false), 3000);
          return 100;
        }
        return prev + 10;
      });
    }, 50);
  };

  const getHackTime = (passwordIndex: number) => {
    const times = ["Instantly", "Instantly", "Instantly", "1 second", "Instantly"];
    return times[passwordIndex];
  };

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col bg-gradient-to-br from-gray-50 to-blue-50">
        <SlideHeader />
        
        <div className="flex-1 px-4 md:px-8 py-6">
          <div className="max-w-7xl mx-auto h-full flex flex-col">
            {/* Title */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-center mb-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-2">
                <i className="fas fa-shield-alt mr-3"></i>
                Common Password Security Issues
              </h2>
              <p className="text-xl text-gray-700">
                Identifying and addressing prevalent password vulnerabilities in organizations
              </p>
            </motion.div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Weak Passwords */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={isActive ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-2xl shadow-xl p-6 border-t-4"
                style={{ borderColor: '#d32f2f' }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold flex items-center" style={{ color: '#d32f2f' }}>
                    <i className="fas fa-chart-pie mr-3"></i>
                    Most Common Weak Passwords
                  </h3>
                  <button
                    onClick={startHackSimulation}
                    disabled={isHacking}
                    className={`px-4 py-2 rounded-lg font-bold text-white transition-all ${
                      isHacking ? 'bg-gray-500' : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {isHacking ? 'Hacking...' : 'Simulate Hack'}
                  </button>
                </div>

                {/* Hack Simulation Progress */}
                {isHacking && (
                  <div className="mb-6 bg-gray-100 p-4 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="font-bold text-gray-700">Cracking: {weakPasswords[selectedPassword].password}</span>
                      <span className="font-bold text-red-600">{hackProgress}%</span>
                    </div>
                    <div className="h-4 bg-gray-300 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-red-500 to-red-700 transition-all duration-100"
                        style={{ width: `${hackProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      Using brute-force attack with 10 billion guesses/second
                    </p>
                  </div>
                )}

                {/* Impact Message */}
                {showImpact && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mb-6 bg-red-100 border border-red-300 p-4 rounded-lg"
                  >
                    <div className="flex items-center">
                      <i className="fas fa-skull-crossbones text-2xl text-red-600 mr-3"></i>
                      <div>
                        <h4 className="font-bold text-red-800">Password Compromised!</h4>
                        <p className="text-red-700">
                          {`"${weakPasswords[selectedPassword].password}"`} was cracked in {getHackTime(selectedPassword)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Password List */}
                <div className="space-y-4">
                  {weakPasswords.map((pw, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setSelectedPassword(index)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isActive ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`w-full p-4 rounded-xl transition-all transform hover:-translate-y-1 ${
                        selectedPassword === index 
                          ? 'ring-2 ring-red-500 shadow-lg' 
                          : 'hover:shadow-md'
                      }`}
                      style={{ 
                        backgroundColor: selectedPassword === index ? `${pw.color}15` : '#f8f9fa',
                        borderLeft: `4px solid ${pw.color}`
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-left">
                          <div className="flex items-center mb-1">
                            <span className="text-lg font-bold text-gray-900 mr-3">{index + 1}.</span>
                            <span className="font-mono text-xl font-bold text-gray-900">{pw.password}</span>
                          </div>
                          <div className="text-gray-600">
                            <span className="mr-4">
                              <i className="fas fa-users mr-1"></i>
                              {pw.uses} uses
                            </span>
                            <span>
                              <i className="fas fa-clock mr-1"></i>
                              Cracks in {pw.timeToCrack}
                            </span>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                          pw.timeToCrack === '0.000001s' ? 'bg-red-100 text-red-800' :
                          pw.timeToCrack === '0.01s' ? 'bg-orange-100 text-orange-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {pw.timeToCrack}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

                    <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={isActive ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-2xl shadow-xl p-6 border-t-4 text-green-700 bg-green-800 border-green-800"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold flex items-center text-green-700">
                    <i className="fas fa-chart-pie mr-3"></i>
                    Example for Strong Passwords
                  </h3>
                </div>

                {/* Password List */}
                <div className="space-y-4">
                  {strongPassword.map((pw, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setSelectedPassword2(index)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isActive ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`w-full p-4 rounded-xl transition-all transform hover:-translate-y-1 ${
                        selectedPassword2 === index 
                          ? 'ring-2 ring-green-500 shadow-lg' 
                          : 'hover:shadow-md'
                      }`}
                      style={{ 
                        backgroundColor: selectedPassword2 === index ? `${pw.color}15` : '#f8f9fa',
                        borderLeft: `4px solid ${pw.color}`
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-left">
                          <div className="flex items-center mb-1">
                            <span className="text-lg font-bold text-gray-900 mr-3">{index + 1}.</span>
                            <span className="font-mono text-xl font-bold text-gray-900">{pw.password}</span>
                          </div>
                          <div className="text-gray-600">
                            <span>
                              <i className="fas fa-clock mr-1"></i>
                              Cracks in {pw.timeToCrack}
                            </span>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                          pw.timeToCrack === '0.000001s' ? 'bg-green-100 text-green-800' :
                          pw.timeToCrack === '0.01s' ? 'bg-green-100 text-green-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {pw.timeToCrack}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}