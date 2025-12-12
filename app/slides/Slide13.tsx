// app/presentation/slides/Slide13.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const commonIssues = [
  {
    id: 1,
    title: "Password Reuse",
    percentage: "65%",
    description: "Using same password across multiple accounts",
    color: "red"
  },
  {
    id: 2,
    title: "Weak Patterns",
    percentage: "23M",
    description: '"123456" used 23 million times',
    color: "red"
  },
  {
    id: 3,
    title: "Written Down",
    percentage: "30%",
    description: "Passwords stored physically",
    color: "orange"
  },
  {
    id: 4,
    title: "Shared Credentials",
    percentage: "45%",
    description: "Team password sharing",
    color: "orange"
  }
];

const passwordExamples = {
  weak: [
    "password123",
    "qwerty123",
    "welcome2024",
    "letmein",
    "admin123"
  ],
  strong: [
    "Tr0ub4d0r&3",
    "cX7#9mL$2qZ!",
    "W4t3rF@llM0un7@in",
    "P@ssw0rdM@n@g3r!",
    "B1gD0g$RunF@st"
  ]
};

export default function Slide13({ isActive }: { isActive: boolean }) {
  const [activeIssue, setActiveIssue] = useState(0);
  const [testPassword, setTestPassword] = useState("");
  const [strength, setStrength] = useState(0);
  const [strengthLabel, setStrengthLabel] = useState("Very Weak");
  const [strengthColor, setStrengthColor] = useState("red");

  const checkPasswordStrength = (password: string) => {
    let score = 0;
    
    // Length
    if (password.length >= 12) score += 30;
    else if (password.length >= 8) score += 15;
    
    // Character variety
    if (/[A-Z]/.test(password)) score += 15;
    if (/[a-z]/.test(password)) score += 15;
    if (/[0-9]/.test(password)) score += 15;
    if (/[^A-Za-z0-9]/.test(password)) score += 15;
    
    // No common patterns
    if (!/(.)\1{2,}/.test(password)) score += 10;
    
    score = Math.min(score, 100);
    
    if (score >= 80) {
      setStrengthLabel("Very Strong");
      setStrengthColor("green");
    } else if (score >= 60) {
      setStrengthLabel("Strong");
      setStrengthColor("green");
    } else if (score >= 40) {
      setStrengthLabel("Moderate");
      setStrengthColor("yellow");
    } else if (score >= 20) {
      setStrengthLabel("Weak");
      setStrengthColor("orange");
    } else {
      setStrengthLabel("Very Weak");
      setStrengthColor("red");
    }
    
    setStrength(score);
  };

  useEffect(() => {
    checkPasswordStrength(testPassword);
  }, [testPassword]);

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full display-none'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />
        
        <div className="flex-1 px-4 md:px-8 py-8">
          <div className="max-w-6xl mx-auto h-full flex flex-col justify-center">
            {/* Title */}
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">
                Password Security Issues
              </h2>
              <p className="text-xl text-gray-700">
                Common vulnerabilities and how to address them
              </p>
            </div>

            {/* Issues Navigation */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {commonIssues.map((issue, index) => (
                <button
                  key={issue.id}
                  onClick={() => setActiveIssue(index)}
                  className={`p-4 rounded-lg transition-all ${
                    activeIssue === index 
                      ? 'bg-white shadow-lg border-2 border-blue-500' 
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-2xl font-bold text-${issue.color}-600 mb-2`}>
                      {issue.percentage}
                    </div>
                    <h4 className="font-bold text-gray-800 mb-1">{issue.title}</h4>
                    <p className="text-sm text-gray-600">{issue.description}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Issue Details */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-blue-700 mb-4">
                {commonIssues[activeIssue].title} Issue
              </h3>
              
              <div className="mb-4">
                <div className={`text-3xl font-bold text-${commonIssues[activeIssue].color}-600 mb-2`}>
                  {commonIssues[activeIssue].percentage}
                </div>
                <p className="text-gray-700">
                  {commonIssues[activeIssue].description}
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-800">
                  {activeIssue === 0 && "One compromised password gives access to all accounts using the same credentials."}
                  {activeIssue === 1 && "Automated tools can crack these passwords in seconds using dictionary attacks."}
                  {activeIssue === 2 && "Physical notes can be seen by visitors, photographed, or stolen."}
                  {activeIssue === 3 && "Shared credentials eliminate accountability and violate compliance requirements."}
                </p>
              </div>
            </div>

            {/* Password Strength Checker */}
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-8 border border-blue-200">
              <h4 className="text-xl font-bold text-blue-700 mb-4">
                <i className="fas fa-shield-alt mr-2"></i>
                Password Strength Tester
              </h4>
              
              <div className="mb-4">
                <input
                  type="text"
                  value={testPassword}
                  onChange={(e) => setTestPassword(e.target.value)}
                  placeholder="Type a password to test its strength"
                  className="w-full p-3 rounded-lg border border-gray-300 mb-4"
                />
                
                {/* Strength Meter */}
                <div className="mb-2">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700">Password Strength</span>
                    <span className={`font-bold text-${strengthColor}-600`}>
                      {strengthLabel}
                    </span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-${strengthColor}-600 transition-all duration-300`}
                      style={{ width: `${strength}%` }}
                    ></div>
                  </div>
                </div>
                
                {/* Requirements */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
                  <div className={`text-sm ${testPassword.length >= 12 ? 'text-green-600' : 'text-gray-500'}`}>
                    <i className={`fas fa-${testPassword.length >= 12 ? 'check' : 'times'} mr-1`}></i>
                    12+ chars
                  </div>
                  <div className={`text-sm ${/[A-Z]/.test(testPassword) ? 'text-green-600' : 'text-gray-500'}`}>
                    <i className={`fas fa-${/[A-Z]/.test(testPassword) ? 'check' : 'times'} mr-1`}></i>
                    Uppercase
                  </div>
                  <div className={`text-sm ${/[0-9]/.test(testPassword) ? 'text-green-600' : 'text-gray-500'}`}>
                    <i className={`fas fa-${/[0-9]/.test(testPassword) ? 'check' : 'times'} mr-1`}></i>
                    Numbers
                  </div>
                  <div className={`text-sm ${/[^A-Za-z0-9]/.test(testPassword) ? 'text-green-600' : 'text-gray-500'}`}>
                    <i className={`fas fa-${/[^A-Za-z0-9]/.test(testPassword) ? 'check' : 'times'} mr-1`}></i>
                    Symbols
                  </div>
                </div>
              </div>
            </div>

            {/* Examples */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-50 p-4 rounded-lg">
                <h5 className="font-bold text-red-600 mb-3">
                  <i className="fas fa-times-circle mr-2"></i>
                  Weak Examples (Avoid)
                </h5>
                <ul className="space-y-2">
                  {passwordExamples.weak.map((pw, i) => (
                    <li key={i} className="font-mono text-gray-700">{pw}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h5 className="font-bold text-green-600 mb-3">
                  <i className="fas fa-check-circle mr-2"></i>
                  Strong Examples
                </h5>
                <ul className="space-y-2">
                  {passwordExamples.strong.map((pw, i) => (
                    <li key={i} className="font-mono text-gray-700">{pw}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}