// app/presentation/slides/Slide15.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const passwordManagers = [
  {
    id: 1,
    name: "Password Managers",
    icon: "fa-database",
    color: "#0056b3",
    description: "Encrypted vaults that store and auto-fill unique, complex passwords",
    benefits: [
      "Single master password",
      "Auto-fill across websites",
      "Cross-device synchronization",
      "Secure password sharing",
      "Breach monitoring"
    ],
    features: [
      { name: "Encryption", level: 100 },
      { name: "Auto-fill", level: 95 },
      { name: "Sync", level: 90 },
      { name: "Security", level: 98 }
    ]
  },
  {
    id: 2,
    name: "Password Generators",
    icon: "fa-gears",
    color: "#388e3c",
    description: "Tools that create random, high-entropy passwords meeting security policies",
    benefits: [
      "Policy compliance",
      "True randomness",
      "No human bias",
      "Customizable length",
      "Character variety"
    ],
    features: [
      { name: "Randomness", level: 99 },
      { name: "Customization", level: 85 },
      { name: "Speed", level: 100 },
      { name: "Security", level: 96 }
    ]
  },
  {
    id: 3,
    name: "Enterprise Features",
    icon: "fa-users-gear",
    color: "#ff6b35",
    description: "Centralized administration, team sharing, and security auditing",
    benefits: [
      "Admin controls",
      "Usage reports",
      "Emergency access",
      "Team sharing",
      "Compliance auditing"
    ],
    features: [
      { name: "Admin Control", level: 95 },
      { name: "Reporting", level: 88 },
      { name: "Security", level: 92 },
      { name: "Compliance", level: 94 }
    ]
  }
];

const generatedPasswords = [
  { password: "Tr0ub4d0r&3", strength: 78, timeToCrack: "3 years" },
  { password: "cX7#9mL$2qZ!", strength: 95, timeToCrack: "Centuries" },
  { password: "W4t3rF@llM0un7@in", strength: 98, timeToCrack: "Millennia" },
  { password: "P@ssw0rdM@n@g3r!", strength: 92, timeToCrack: "Decades" },
  { password: "B1gD0g$RunF@st", strength: 89, timeToCrack: "50 years" }
];

export default function Slide15({ isActive }: { isActive: boolean }) {
  const [activeSolution, setActiveSolution] = useState(0);
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [timeToCrack, setTimeToCrack] = useState("");
  const [passwordLength, setPasswordLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

  const generatePassword = () => {
    setIsGenerating(true);
    
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    
    let charset = "";
    if (includeUppercase) charset += uppercase;
    if (includeLowercase) charset += lowercase;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;
    
    // Ensure at least one character from each selected type
    let password = "";
    if (includeUppercase) password += uppercase.charAt(Math.floor(Math.random() * uppercase.length));
    if (includeLowercase) password += lowercase.charAt(Math.floor(Math.random() * lowercase.length));
    if (includeNumbers) password += numbers.charAt(Math.floor(Math.random() * numbers.length));
    if (includeSymbols) password += symbols.charAt(Math.floor(Math.random() * symbols.length));
    
    // Fill the rest randomly
    for (let i = password.length; i < passwordLength; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    
    // Shuffle the password
    password = password.split('').sort(() => Math.random() - 0.5).join('');
    
    setTimeout(() => {
      setGeneratedPassword(password);
      calculatePasswordStrength(password);
      setIsGenerating(false);
    }, 500);
  };

  const calculatePasswordStrength = (password: string) => {
    let score = 0;
    
    // Length score
    if (password.length >= 20) score += 40;
    else if (password.length >= 16) score += 30;
    else if (password.length >= 12) score += 20;
    else if (password.length >= 8) score += 10;
    
    // Character variety
    if (/[A-Z]/.test(password)) score += 15;
    if (/[a-z]/.test(password)) score += 15;
    if (/[0-9]/.test(password)) score += 15;
    if (/[^A-Za-z0-9]/.test(password)) score += 15;
    
    // No repeated characters
    const uniqueChars = new Set(password).size;
    score += (uniqueChars / password.length) * 20;
    
    // Time to crack estimation
    const charsetSize = 
      (includeUppercase ? 26 : 0) +
      (includeLowercase ? 26 : 0) +
      (includeNumbers ? 10 : 0) +
      (includeSymbols ? 32 : 0);
    
    const combinations = Math.pow(charsetSize, password.length);
    const guessesPerSecond = 1e10; // 10 billion guesses/second
    const seconds = combinations / guessesPerSecond;
    
    if (seconds < 60) setTimeToCrack("Less than a minute");
    else if (seconds < 3600) setTimeToCrack(`${Math.round(seconds/60)} minutes`);
    else if (seconds < 86400) setTimeToCrack(`${Math.round(seconds/3600)} hours`);
    else if (seconds < 31536000) setTimeToCrack(`${Math.round(seconds/86400)} days`);
    else if (seconds < 3153600000) setTimeToCrack(`${Math.round(seconds/31536000)} years`);
    else setTimeToCrack("Centuries");
    
    setPasswordStrength(Math.min(score, 100));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPassword);
    // You could add a toast notification here
  };

  useEffect(() => {
    generatePassword();
  }, [passwordLength, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full display-none'
    }`}>
      <div className="h-full overflow-scroll flex flex-col bg-gradient-to-br from-blue-50 to-green-50">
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
                <i className="fas fa-vault mr-3"></i>
                Password Managers & Generators
              </h2>
              <p className="text-xl text-gray-700">
                Enterprise solutions for secure password management and generation
              </p>
            </motion.div>

            {/* Animated Vault Icon */}
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={isActive ? { scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.8, type: "spring" }}
              className="flex justify-center mb-8"
            >
              <div className="relative">
                <i 
                  className="fas fa-vault text-8xl"
                  style={{ color: '#0056b3' }}
                ></i>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <i className="fas fa-shield-alt text-4xl text-green-500"></i>
                </motion.div>
              </div>
            </motion.div>

            {/* Solutions Selection */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-center flex items-center justify-center mb-6" style={{ color: '#0056b3' }}>
                <i className="fas fa-puzzle-piece mr-3"></i>
                Password Management Ecosystem
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {passwordManagers.map((solution, index) => (
                  <motion.button
                    key={solution.id}
                    onClick={() => setActiveSolution(index)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isActive ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.4 + (index * 0.1) }}
                    className={`p-4 rounded-xl transition-all transform hover:-translate-y-1 ${
                      activeSolution === index 
                        ? 'ring-2 shadow-lg' 
                        : 'hover:shadow-md'
                    }`}
                    style={{ 
                      backgroundColor: activeSolution === index ? `${solution.color}15` : 'white',
                      borderTop: `4px solid ${solution.color}`,
                      borderColor: activeSolution === index ? solution.color : 'transparent'
                    }}
                  >
                    <div className="text-center">
                      <i 
                        className={`fas ${solution.icon} text-4xl mb-4`}
                        style={{ color: solution.color }}
                      ></i>
                      <h4 
                        className="text-lg font-bold mb-2"
                        style={{ color: solution.color }}
                      >
                        {solution.name}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {solution.description}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
              {/* Left Column - Solution Details */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={isActive ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="bg-white rounded-2xl shadow-xl p-6"
              >
                <div className="flex items-center mb-6">
                  <i 
                    className={`fas ${passwordManagers[activeSolution].icon} text-3xl mr-3`}
                    style={{ color: passwordManagers[activeSolution].color }}
                  ></i>
                  <h3 className="text-2xl font-bold" style={{ color: passwordManagers[activeSolution].color }}>
                    {passwordManagers[activeSolution].name}
                  </h3>
                </div>

                {/* Feature Bars */}
                <div className="space-y-4 mb-6">
                  <h4 className="font-bold text-gray-800 mb-2">Key Features</h4>
                  {passwordManagers[activeSolution].features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ width: 0 }}
                      animate={isActive ? { width: `${feature.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.8 + (index * 0.1) }}
                    >
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-700">{feature.name}</span>
                        <span className="font-bold" style={{ color: passwordManagers[activeSolution].color }}>
                          {feature.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full"
                          style={{ 
                            backgroundColor: passwordManagers[activeSolution].color,
                            width: `${feature.level}%`
                          }}
                        ></div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Benefits */}
                <div>
                  <h4 className="font-bold text-gray-800 mb-3">Benefits</h4>
                  <div 
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: `${passwordManagers[activeSolution].color}10` }}
                  >
                    <ul className="space-y-2">
                      {passwordManagers[activeSolution].benefits.map((benefit, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isActive ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.3, delay: 1 + (index * 0.05) }}
                          className="flex items-start"
                        >
                          <i 
                            className="fas fa-check-circle mt-1 mr-2"
                            style={{ color: passwordManagers[activeSolution].color }}
                          ></i>
                          <span className="text-gray-700">{benefit}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Demo Button */}
                {activeSolution === 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 1.5 }}
                    className="mt-6"
                  >
                    <button
                      onClick={() => setShowDemo(!showDemo)}
                      className="w-full py-3 px-4 rounded-lg font-bold text-white transition-all hover:opacity-90"
                      style={{ backgroundColor: passwordManagers[activeSolution].color }}
                    >
                      <i className="fas fa-play mr-2"></i>
                      {showDemo ? 'Hide Live Demo' : 'Show Live Password Generator'}
                    </button>
                  </motion.div>
                )}
              </motion.div>

              {/* Right Column - Password Generator */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={isActive ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="space-y-6"
              >
                {/* Password Generator Card */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold flex items-center" style={{ color: '#388e3c' }}>
                      <i className="fas fa-key mr-3"></i>
                      Password Generator
                    </h3>
                    <button
                      onClick={generatePassword}
                      disabled={isGenerating}
                      className={`px-4 py-2 rounded-lg font-bold text-white transition-all ${
                        isGenerating ? 'bg-gray-500' : 'bg-green-600 hover:bg-green-700'
                      }`}
                    >
                      {isGenerating ? 'Generating...' : 'Generate New'}
                    </button>
                  </div>

                  {/* Generated Password */}
                  <div className="mb-6">
                    <div className="bg-gray-100 p-4 rounded-lg mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700">Generated Password</span>
                        <button
                          onClick={copyToClipboard}
                          className="text-sm text-green-600 hover:text-green-800"
                        >
                          <i className="fas fa-copy mr-1"></i>
                          Copy
                        </button>
                      </div>
                      <div className="font-mono text-xl bg-white p-3 rounded border border-gray-300 text-center">
                        {isGenerating ? (
                          <span className="text-gray-400">Generating secure password...</span>
                        ) : (
                          generatedPassword
                        )}
                      </div>
                    </div>

                    {/* Strength Indicator */}
                    <div className="mb-6">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-700">Strength</span>
                        <span className={`font-bold ${
                          passwordStrength >= 80 ? 'text-green-600' :
                          passwordStrength >= 60 ? 'text-yellow-600' :
                          passwordStrength >= 40 ? 'text-orange-600' :
                          'text-red-600'
                        }`}>
                          {passwordStrength >= 80 ? 'Very Strong' :
                           passwordStrength >= 60 ? 'Strong' :
                           passwordStrength >= 40 ? 'Moderate' :
                           'Weak'}
                        </span>
                      </div>
                      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            passwordStrength >= 80 ? 'bg-green-500' :
                            passwordStrength >= 60 ? 'bg-yellow-500' :
                            passwordStrength >= 40 ? 'bg-orange-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${passwordStrength}%` }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        Time to crack: <span className="font-bold">{timeToCrack}</span>
                      </p>
                    </div>

                    {/* Controls */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-gray-700 mb-2">
                          Password Length: <span className="font-bold">{passwordLength}</span>
                        </label>
                        <input
                          type="range"
                          min="8"
                          max="32"
                          value={passwordLength}
                          onChange={(e) => setPasswordLength(parseInt(e.target.value))}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>8 chars</span>
                          <span>16 chars</span>
                          <span>32 chars</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={includeUppercase}
                            onChange={(e) => setIncludeUppercase(e.target.checked)}
                            className="mr-2"
                          />
                          <span className="text-gray-700">Uppercase (A-Z)</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={includeLowercase}
                            onChange={(e) => setIncludeLowercase(e.target.checked)}
                            className="mr-2"
                          />
                          <span className="text-gray-700">Lowercase (a-z)</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={includeNumbers}
                            onChange={(e) => setIncludeNumbers(e.target.checked)}
                            className="mr-2"
                          />
                          <span className="text-gray-700">Numbers (0-9)</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={includeSymbols}
                            onChange={(e) => setIncludeSymbols(e.target.checked)}
                            className="mr-2"
                          />
                          <span className="text-gray-700">Symbols (!@#$)</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Example Passwords */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                    <i className="fas fa-list-alt mr-2" style={{ color: '#ff6b35' }}></i>
                    Example Strong Passwords
                  </h4>
                  <div className="space-y-3">
                    {generatedPasswords.map((pw, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={isActive ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.3, delay: 1 + (index * 0.1) }}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div>
                          <span className="font-mono text-gray-800">{pw.password}</span>
                          <div className="text-sm text-gray-600 mt-1">
                            Crack time: <span className="font-bold">{pw.timeToCrack}</span>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                          pw.strength >= 90 ? 'bg-green-100 text-green-800' :
                          pw.strength >= 80 ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {pw.strength}%
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isActive ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="mt-6 bg-gradient-to-r from-blue-600 to-green-600 text-white p-4 rounded-xl"
            >
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-4 md:mb-0">
                  <h4 className="font-bold text-lg mb-1">
                    <i className="fas fa-chart-line mr-2"></i>
                    Enterprise Adoption Benefits
                  </h4>
                  <p className="text-blue-100">Reduces password-related breaches by 85%</p>
                </div>
                <div className="flex space-x-6">
                  <div className="text-center">
                    <div className="text-2xl font-black">70%</div>
                    <p className="text-sm text-blue-100">Reduction in helpdesk calls</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-black">92%</div>
                    <p className="text-sm text-blue-100">Password policy compliance</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-black">$150K</div>
                    <p className="text-sm text-blue-100">Annual savings per 1k employees</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}