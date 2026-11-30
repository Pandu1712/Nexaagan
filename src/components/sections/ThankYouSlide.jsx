import React from 'react';
import { Phone, Mail, Globe, MapPin, User } from 'lucide-react';

/**
 * ThankYouSlide
 * Exact visual implementation of presentation Slide 16 (Closing Slide):
 * "BUILDING BETTER FACILITY EXPERIENCES. - NEXAAGEN INTEGRATED FACILITY MANAGEMENT SERVICES PRIVATE LIMITED"
 */
export default function ThankYouSlide({ showSlideBorders = true }) {
  const topBars = [
    "bg-[#00A896]", // Teal
    "bg-[#0066CC]", // Blue
    "bg-[#F58220]", // Orange
    "bg-[#5E50A1]", // Purple
    "bg-[#2E9B63]"  // Green
  ];

  return (
    <section className="section-padding bg-transparent" id="closing-presentation-slide">
      <div className="container-custom">
        {/* Main Slide Card Container matching presentation frame */}
        <div className={`w-full bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-16 ${showSlideBorders ? 'border border-slate-200/80 shadow-xl' : ''} relative overflow-hidden`}>
          
          {/* Top 5 Segmented Accent Bars from Slide */}
          <div className="flex items-center justify-between gap-3 sm:gap-6 mb-10 sm:mb-14">
            {topBars.map((colorClass, idx) => (
              <div 
                key={idx} 
                className={`h-2 sm:h-2.5 flex-1 rounded-full ${colorClass}`} 
              />
            ))}
          </div>

          {/* Main Title & Subtitle */}
          <div className="max-w-4xl text-left">
            {/* Official Brand Logo */}
            <div className="mb-6 sm:mb-8">
              <img
                src="/assets/logo/nexaagen-logo-banner.jpg"
                alt="Nexaagen Integrated Facility Management"
                className="h-14 sm:h-16 md:h-18 w-auto max-w-[280px] sm:max-w-[340px] object-contain rounded-2xl shadow-xl border border-purple-900/20"
              />
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black text-[#0B1B3D] tracking-tight leading-[1.1] mb-6">
              BUILDING BETTER<br />FACILITY EXPERIENCES.
            </h2>

            <p className="text-sm sm:text-base lg:text-lg font-heading font-extrabold text-[#00A3E0] tracking-wider uppercase mb-6 sm:mb-8">
              NEXAAGEN INTEGRATED FACILITY MANAGEMENT SERVICES PRIVATE LIMITED
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-normal leading-relaxed max-w-3xl mb-10 sm:mb-14">
              Proposed business activities cover integrated facility management, sector-specific facility operations, housekeeping, technical maintenance, engineering, project management, hygiene services and consultancy.
            </p>
          </div>

          {/* Contact Details Section */}
          <div className="pt-6 border-t border-slate-100 max-w-3xl">
            <span className="text-xs sm:text-sm font-heading font-extrabold tracking-[0.2em] text-[#F58220] uppercase block mb-4 sm:mb-5">
              CONTACT DETAILS
            </span>

            <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm lg:text-base text-slate-700 font-medium">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                <span className="flex items-center text-slate-600">
                  <User className="w-4 h-4 mr-1.5 text-slate-400" />
                  <span className="text-slate-500 mr-1.5">Contact Person:</span>
                  <strong className="text-[#0B1B3D]">NEXAAGEN Client Solutions</strong>
                </span>
                <span className="text-slate-300 hidden sm:inline">|</span>
                <span className="flex items-center">
                  <Phone className="w-4 h-4 mr-1.5 text-slate-400" />
                  <span className="text-slate-500 mr-1.5">Phone:</span>
                  <a href="tel:+919988331575" className="text-[#0066CC] hover:underline font-semibold">
                    +91 99883 31575
                  </a>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                <span className="flex items-center">
                  <Mail className="w-4 h-4 mr-1.5 text-slate-400" />
                  <span className="text-slate-500 mr-1.5">Email:</span>
                  <a href="mailto:info@nexaagen.com" className="text-[#0066CC] hover:underline font-semibold">
                    info@nexaagen.com
                  </a>
                </span>
                <span className="text-slate-300 hidden sm:inline">|</span>
                <span className="flex items-center">
                  <Globe className="w-4 h-4 mr-1.5 text-slate-400" />
                  <span className="text-slate-500 mr-1.5">Website:</span>
                  <a href="https://www.nexaagen.com" target="_blank" rel="noopener noreferrer" className="text-[#0066CC] hover:underline font-semibold">
                    www.nexaagen.com
                  </a>
                </span>
              </div>

              <div className="flex items-start pt-1">
                <MapPin className="w-4 h-4 mr-1.5 text-slate-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-500 mr-1.5 flex-shrink-0">Registered / Corporate Office:</span>
                <span className="text-[#0B1B3D] font-normal">
                  Nexaagen Integrated Facility Management Services Private Limited, Hyderabad, Telangana, India
                </span>
              </div>
            </div>
          </div>

          {/* Slide Footer Tagline & "Thank you" */}
          <div className="flex items-end justify-between pt-8 sm:pt-12 mt-8 sm:mt-12 border-t border-slate-200/70">
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-slate-400 uppercase">
              NEXAAGEN | INTEGRATED FACILITY MANAGEMENT
            </span>
            <span className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-[#F58220] tracking-tight">
              Thank you
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}

export { ThankYouSlide as ClosingPresentationSlide };
