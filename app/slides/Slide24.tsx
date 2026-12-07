// app/presentation/slides/Slide27.tsx - Interactive Version
'use client';

import SlideHeader from '../components/SlideHeader';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const takeaways = [
  {
    id: 1,
    text: "AI and Drones: Humans Stay in Control",
    icon: "fa-check",
    color: "#388e3c"
  },
  {
    id: 2,
    text: "Advantages of AI in Military Applications",
    icon: "fa-check",
    color: "#388e3c"
  },
  {
    id: 3,
    text: "AI Security: Hallucination, Bias and Data Leakage",
    icon: "fa-check",
    color: "#388e3c"
  },
  {
    id: 4,
    text: "Deepfake and Impersonation Risks",
    icon: "fa-check",
    color: "#388e3c"
  }
];

const socialLinks = [
  { name: "X", icon: "fa-x-twitter", color: "#000000", href: "https://eaii-coss.vercel.app/api/count?redirect=https://x.com/EthiopianAII" },
  { name: "TikTok", icon: "fa-tiktok", color: "#000000", href: "https://eaii-coss.vercel.app/api/count?redirect=https://www.tiktok.com/tag/eaii" },
  { name: "Facebook", icon: "fa-facebook", color: "#1877f2", href: "https://eaii-coss.vercel.app/api/count?redirect=https://www.facebook.com/ArtificialIntelligenceInstituteOfficial/" },
  { name: "YouTube", icon: "fa-youtube", color: "#ff0000", href: "https://eaii-coss.vercel.app/api/count?redirect=https://www.youtube.com/c/EthiopianArtificialIntelligenceInstitute" },
  { name: "Telegram", icon: "fa-telegram", color: "#0088cc", href: "https://eaii-coss.vercel.app/api/count?redirect=https://t.me/s/EthiopianAII" }
];

export default function Slide27({ isActive }: { isActive: boolean }) {
  const [showTakeaways, setShowTakeaways] = useState(false);
  const [showSocial, setShowSocial] = useState(false);
  const [animateChecks, setAnimateChecks] = useState(false);
  const [pulseAnimation, setPulseAnimation] = useState(false);

  // Trigger animations sequentially
  useEffect(() => {
    if (isActive) {
      const timer1 = setTimeout(() => setShowTakeaways(true), 300);
      const timer2 = setTimeout(() => setShowSocial(true), 1500);
      const timer3 = setTimeout(() => setAnimateChecks(true), 800);
      
      // Pulse animation for emphasis
      const pulseInterval = setInterval(() => {
        setPulseAnimation(true);
        setTimeout(() => setPulseAnimation(false), 1000);
      }, 4000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearInterval(pulseInterval);
        setShowTakeaways(false);
        setShowSocial(false);
        setAnimateChecks(false);
        setPulseAnimation(false);
      };
    }
  }, [isActive]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={isActive ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
      className={`absolute inset-0 ${!isActive? "hidden" : ""}`}
    >
      <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white">
        <SlideHeader />
        
        <div className="flex-1 overflow-hidden px-4 md:px-8 py-4">
          <div className="mx-auto h-full flex flex-col items-center justify-center">
            {/* Key Takeaways Section */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={showTakeaways ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-full max-w-4xl mb-12"
            >
              <div className="bg-blue-50 p-8 rounded-2xl shadow-lg border border-blue-100">
                <motion.h3 
                  initial={{ opacity: 0, y: -20 }}
                  animate={showTakeaways ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="text-3xl md:text-4xl font-bold text-blue-700 mb-8 text-center"
                >
                  Key Takeaways
                </motion.h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {takeaways.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                      animate={showTakeaways ? { 
                        opacity: 1, 
                        x: 0,
                        transition: {
                          type: "spring",
                          stiffness: 100,
                          damping: 15,
                          delay: 0.7 + (index * 0.2)
                        }
                      } : {}}
                      whileHover={{ 
                        scale: 1.03,
                        backgroundColor: '#e6f0ff',
                        transition: { duration: 0.2 }
                      }}
                      className="flex items-start p-5 rounded-xl bg-white border border-gray-200"
                    >
                      {/* Check Icon */}
                      <motion.div 
                        className="mr-4 flex-shrink-0"
                        animate={animateChecks ? { 
                          scale: [1, 1.3, 1],
                          rotate: [0, 10, -10, 0],
                          transition: { 
                            duration: 0.5,
                            delay: 0.9 + (index * 0.3)
                          }
                        } : {}}
                      >
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${item.color}20` }}
                        >
                          <i 
                            className={`fas ${item.icon} text-xl`}
                            style={{ color: item.color }}
                          ></i>
                        </div>
                      </motion.div>

                      {/* Text */}
                      <motion.p 
                        className="text-lg md:text-xl text-gray-800 leading-relaxed"
                        animate={pulseAnimation ? { 
                          scale: [1, 1.02, 1],
                          transition: { duration: 0.3 }
                        } : {}}
                      >
                        {item.text}
                      </motion.p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Connect With Us Section */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={showSocial ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center"
            >
              <motion.h4 
                initial={{ opacity: 0 }}
                animate={showSocial ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 1 }}
                className="text-2xl md:text-3xl font-bold text-blue-700 mb-8"
              >
                Connect With Us
              </motion.h4>

              <div className="flex flex-wrap justify-center gap-6">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={showSocial ? { 
                      opacity: 1, 
                      scale: 1, 
                      rotate: 0,
                      transition: {
                        type: "spring",
                        stiffness: 200,
                        damping: 15,
                        delay: 1.2 + (index * 0.15)
                      }
                    } : {}}
                    whileHover={{ 
                      scale: 1.2,
                      rotate: 10,
                      transition: { duration: 0.2 }
                    }}
                    className="flex flex-col items-center p-4 rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300"
                    style={{ 
                      minWidth: '100px',
                      border: `2px solid ${link.color}30`
                    }}
                  >
                    <motion.div 
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-3"
                      style={{ backgroundColor: `${link.color}15` }}
                      whileHover={{ scale: 1.1 }}
                    >
                      {link.icon === 'fa-x-twitter' ? (
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" style={{ color: link.color }} aria-hidden="true">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      ) : (
                        <i
                          className={`fab ${link.icon} text-2xl`}
                          style={{ color: link.color }}
                        ></i>
                      )}
                    </motion.div>
                    <span className="font-medium text-gray-700">{link.name}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>     
          </div>
        </div>
      </div>
    </motion.div>
  );
}