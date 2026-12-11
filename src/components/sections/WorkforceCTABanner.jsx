import React from 'react';
import { ArrowRight } from 'lucide-react';
import ctaTeamImg from '../../assets/sectors/commercial-receptionist.jpg';

export default function WorkforceCTABanner() {
  return (
    <section
      className="w-full py-6 sm:py-8 bg-white overflow-hidden"
      aria-label="Looking for the Right Workforce"
    >
      <div className="container-custom">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2B0548] via-[#3B0764] to-[#531285] shadow-xl min-h-[210px] sm:min-h-[240px] flex items-center">
          {/* Left Side Realistic Photo with Curved Gold Divider */}
          <div className="hidden md:block absolute top-0 left-0 bottom-0 w-[40%] z-0">
            <img
              src={ctaTeamImg}
              alt="NEXAAGEN Workforce Coordination Team"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <svg
              viewBox="0 0 140 300"
              preserveAspectRatio="none"
              className="absolute inset-y-0 -right-1 h-full w-24 z-10 pointer-events-none"
            >
              <path
                d="M140,0 L45,0 C110,95 110,205 20,300 L140,300 Z"
                fill="#3B0764"
              />
              <path
                d="M45,0 C110,95 110,205 20,300"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="6"
              />
            </svg>
          </div>

          {/* Right Content */}
          <div className="relative z-20 w-full md:pl-[42%] p-6 sm:p-10 flex flex-col justify-center">
            <div className="max-w-xl space-y-3">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-tight leading-tight">
                Looking for the Right Workforce?
              </h2>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed text-left">
                Tell us your workforce requirements. Our team will connect with you to discuss a suitable solution.
              </p>
              <div className="pt-1">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200 active:scale-[0.98]"
                >
                  <span>Request Workforce</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
