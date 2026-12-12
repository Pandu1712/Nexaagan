import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  GraduationCap,
  Users,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { heroSlides } from '../../data/heroSlides';

const trustHighlights = [
  {
    icon: GraduationCap,
    title: 'Our Institution Network',
    subtitle: 'Academic, Technical & Skill Sources',
  },
  {
    icon: Users,
    title: 'Trained Talent',
    subtitle: 'Industry-Ready Professionals',
  },
  {
    icon: Building2,
    title: 'Multiple Industries',
    subtitle: 'Healthcare, Pharma, Manufacturing & More',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Deployment',
    subtitle: 'Right Talent, Right Time',
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const totalSlides = heroSlides.length;
  const current = heroSlides[currentSlide];

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 6000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentSlide, isPaused, totalSlides]);

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      className="w-full bg-white pb-6 sm:pb-8 overflow-visible"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="NEXAAGEN Hero Section"
    >
      {/* Main Split Hero Banner */}
      <div className="relative w-full bg-[#3B0764] overflow-hidden min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex items-center">
        {/* Right-Side Realistic Active-Work Image with Curved Gold Edge */}
        <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[56%] z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="w-full h-full relative"
            >
              <img
                src={current.image}
                alt={current.imageAlt}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover object-[center_20%]"
              />
              {/* Soft subtle edge fade into left purple */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#3B0764]/45 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Curved Purple + Gold Separator SVG */}
          <svg
            viewBox="0 0 180 500"
            preserveAspectRatio="none"
            className="absolute inset-y-0 -left-1 h-full w-32 xl:w-44 z-10 pointer-events-none"
          >
            <path
              d="M0,0 L110,0 C35,165 35,335 160,500 L0,500 Z"
              fill="#3B0764"
            />
            <path
              d="M110,0 C35,165 35,335 160,500"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="6"
            />
          </svg>
        </div>

        {/* Mobile/Tablet Subtle Background Image */}
        <div className="lg:hidden absolute inset-0 z-0 opacity-25">
          <img
            src={current.image}
            alt={current.imageAlt}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#240046] via-[#3B0764]/90 to-[#3B0764]/75" />
        </div>

        {/* Foreground Content */}
        <div className="container-custom relative z-20 py-10 sm:py-12 lg:py-14 pb-16 sm:pb-20">
          <div className="max-w-[600px] space-y-4 sm:space-y-5">
            {/* Gold Pill Eyebrow */}
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046] text-[11px] sm:text-xs font-bold tracking-wide shadow-md">
              Talent &nbsp;|&nbsp; Training &nbsp;|&nbsp; Workforce Deployment
            </div>

            {/* Bold 3-Line Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-heading font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-sm">
              We Source Talent.
              <br />
              We Build Skills.
              <br />
              We Deliver <span className="text-[#E5C158]">Workforce.</span>
            </h1>

            {/* Description */}
            <p className="text-slate-100/90 text-xs sm:text-sm lg:text-base leading-relaxed max-w-lg font-normal text-left">
              Bridging the gap between educational institutions and industry through structured talent sourcing, industry-focused training and workforce deployment.
            </p>

            {/* CTAs + Slide Arrows */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200 active:scale-[0.98]"
              >
                <span>Request Workforce</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </a>

              <a
                href="#our-approach"
                className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-sm transition-all duration-200"
              >
                Explore Our Model
              </a>

              {/* Subtle Slide Navigation Arrows + Active Sector Tag */}
              <div className="flex items-center gap-2 ml-auto sm:ml-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous sector slide"
                  className="w-8 h-8 rounded-full border border-white/25 bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next sector slide"
                  className="w-8 h-8 rounded-full border border-white/25 bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <Link
                  to={current.primaryCta.url}
                  className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-[#F3E2B8] border border-white/15 transition-colors"
                >
                  {current.badge}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating 4-Pillar Trust Bar Overlapping Bottom of Hero */}
      <div className="container-custom relative z-30 -mt-8 sm:-mt-10">
        <div className="bg-white rounded-2xl shadow-[0_12px_36px_-8px_rgba(36,0,70,0.14)] border border-slate-100 px-4 sm:px-6 py-4 sm:py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
            {trustHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5 lg:px-5 first:lg:pl-1 last:lg:pr-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#3B0764] leading-tight">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
