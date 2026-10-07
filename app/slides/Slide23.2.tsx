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
    division: "EAII Cyber Security Division",
    email: "security@aii.et",
    phone: "+251..............",
    hours: "24/7 Emergency Hotline",
    website: "www.security.gov/incident-reporting",
    alternativeEmail: "digital.forensics@security.gov"
  };

  const copyText = (text: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  };

  const handleCopyEmail = () => {
    copyText(contactInfo.email);
    alert("Email copied to clipboard!");
  };

  const handleCopyPhone = () => {
    copyText(contactInfo.phone.replace(/\D+/g, ''));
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
              Immediate response for Security incidents
            </p>

            {/* Contact Information Container */}
            <div className="bg-linear-to-br from-red-50 to-blue-50 rounded-3xl overflow-hidden shadow-2xl max-w-4xl mx-auto w-full p-8 md:p-12 border-4 border-red-200">
              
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
