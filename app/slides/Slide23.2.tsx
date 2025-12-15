// app/presentation/slides/Slide6.tsx
'use client';

import SlideHeader from '../components/SlideHeader';
import { useState, useEffect } from 'react';

export default function Slide6({ isActive }: { isActive: boolean }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => setIsVisible(true), 100);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isActive]);

  const contactInfo = {
    division: "Cybersecurity & Digital Forensics Division",
    email: "incident.response@security.gov",
    phone: "1-800-555-EMERGENCY (3637)",
    hours: "24/7 Emergency Hotline",
    website: "www.security.gov/incident-reporting",
    alternativeEmail: "digital.forensics@security.gov"
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    alert("Email copied to clipboard!");
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(contactInfo.phone.replace(/\D+/g, ''));
    alert("Phone number copied to clipboard!");
  };

  return (
    <div className={`absolute inset-0 transition-all duration-500 ${
      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full hidden'
    }`}>
      <div className="h-full flex flex-col">
        <SlideHeader />
        
        <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-8">
          <div className="text-center max-w-6xl mx-auto w-full">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-red-600 mb-6">
              Incident Reporting Contacts
            </h2>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-700 mb-12">
              Immediate response for Deepfake-related incidents
            </p>

            {/* Contact Information Container */}
            <div className="bg-gradient-to-br from-red-50 to-blue-50 rounded-3xl overflow-hidden shadow-2xl max-w-4xl mx-auto w-full p-8 md:p-12 border-4 border-red-200">
              
              {/* Division Name - Most Prominent */}
              <div className="mb-12">
                <div className="inline-block bg-red-600 text-white px-6 py-3 rounded-full mb-4">
                  <i className="fas fa-shield-alt mr-3"></i>
                  Official Division
                </div>
                <h3 className={`text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  {contactInfo.division}
                </h3>
                <p className="text-gray-600 text-lg">
                  Specialized unit for digital media authenticity verification
                </p>
              </div>

              {/* Contact Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                
                {/* Email Section */}
                <div className={`bg-white p-8 rounded-2xl shadow-lg border-l-4 border-red-500 transition-all duration-700 delay-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <div className="flex items-center justify-center mb-6">
                    <div className="bg-red-100 p-4 rounded-full">
                      <i className="fas fa-envelope text-3xl text-red-600"></i>
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-700 mb-4">Primary Email Contact</h4>
                  <div 
                    className="group cursor-pointer"
                    onClick={handleCopyEmail}
                  >
                    <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 break-all">
                      {contactInfo.email}
                    </p>
                    <div className="flex items-center justify-center text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <i className="fas fa-copy mr-2"></i>
                      <span className="text-sm">Click to copy</span>
                    </div>
                  </div>
                  <p className="text-gray-500 mt-4">Response time: Within 2 hours</p>
                </div>

                {/* Phone Section */}
                <div className={`bg-white p-8 rounded-2xl shadow-lg border-l-4 border-blue-500 transition-all duration-700 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <div className="flex items-center justify-center mb-6">
                    <div className="bg-blue-100 p-4 rounded-full">
                      <i className="fas fa-phone-alt text-3xl text-blue-600"></i>
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-700 mb-4">Emergency Hotline</h4>
                  <div 
                    className="group cursor-pointer"
                    onClick={handleCopyPhone}
                  >
                    <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                      {contactInfo.phone}
                    </p>
                    <div className="flex items-center justify-center text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <i className="fas fa-copy mr-2"></i>
                      <span className="text-sm">Click to copy</span>
                    </div>
                  </div>
                  <p className="text-blue-600 font-semibold mt-4">
                    <i className="fas fa-clock mr-2"></i>
                    {contactInfo.hours}
                  </p>
                </div>
              </div>

              {/* Additional Information */}
              <div className={`bg-gradient-to-r from-red-100 to-blue-100 p-6 rounded-2xl border border-red-200 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <h4 className="text-xl font-bold text-gray-800 mb-4">
                  <i className="fas fa-info-circle mr-2 text-red-600"></i>
                  Important Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600 mb-2">↗️</div>
                    <p className="font-semibold">Website</p>
                    <p className="text-gray-600 break-all">{contactInfo.website}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">📧</div>
                    <p className="font-semibold">Alternative Email</p>
                    <p className="text-gray-600 break-all">{contactInfo.alternativeEmail}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">🚨</div>
                    <p className="font-semibold">Urgent Cases</p>
                    <p className="text-gray-600">Include "URGENT" in subject line</p>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={handleCopyEmail}
                  className="px-8 py-4 bg-red-600 text-white rounded-full font-semibold text-lg hover:bg-red-700 transition-colors flex items-center justify-center"
                >
                  <i className="fas fa-copy mr-3"></i>
                  Copy Email Address
                </button>
                <a 
                  href={`tel:${contactInfo.phone.replace(/\D+/g, '')}`}
                  className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  <i className="fas fa-phone-alt mr-3"></i>
                  Call Now
                </a>
              </div>
            </div>

            {/* Footer Note */}
            <div className="mt-8 text-gray-600 max-w-2xl mx-auto">
              <p className="text-sm">
                <i className="fas fa-exclamation-triangle text-yellow-500 mr-2"></i>
                For immediate threats to national security or public safety, contact local law enforcement first, then report to this division.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}