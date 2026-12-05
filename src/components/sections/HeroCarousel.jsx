import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '../../data/heroSlides';

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const timerRef = useRef(null);

  const totalSlides = heroSlides.length;
  const current = heroSlides[currentSlide];

  // Minimum swipe distance in px to register touch swipe
  const minSwipeDistance = 50;

  // Auto-play timer: 6 seconds per slide, paused on hover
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

  const handleDotClick = (index) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setCurrentSlide(index);
  };

  // Touch Swipe Handlers for mobile & tablet
  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  // Counter format: "01/04"
  const counterFormatted = `${current.number}/${totalSlides < 10 ? `0${totalSlides}` : totalSlides}`;

  return (
    <section
      className="w-full py-1.5 sm:py-2.5 bg-gradient-to-b from-[#F3EAF3]/60 via-[#FDF8EC] to-[#FDF8EC] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      aria-label="Homepage Featured Hero Carousel"
    >
      <div className="container-custom">
        {/* Highlighted Brand-Tinted Outer Frame (Logo Purple & Gold) */}
        <div className="p-1 sm:p-1.5 rounded-[22px] sm:rounded-[30px] lg:rounded-[36px] bg-gradient-to-br from-[#3B0764] via-[#581C87] to-[#D4AF37] shadow-[0_22px_55px_-12px_rgba(59,7,100,0.3)]">
          {/* Full-width Rounded Hero Frame with Shadow & Border */}
          <div className="relative w-full rounded-[18px] sm:rounded-[26px] lg:rounded-[32px] overflow-hidden min-h-[260px] sm:min-h-[320px] md:min-h-[360px] lg:min-h-[400px] xl:min-h-[420px] flex items-center bg-[#240046]">

            {/* Background Images Layer with Smooth Framer Motion Crossfade */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={current.image}
                    alt={current.imageAlt}
                    className="w-full h-full object-cover object-[center_25%]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Dark Subtle Image Overlay for Text Readability directly on background */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#240046]/90 via-[#3B0764]/45 to-transparent lg:bg-gradient-to-r lg:from-[#240046]/90 lg:via-[#3B0764]/40 lg:to-transparent pointer-events-none" />
            </div>

            {/* Content Positioned on the Left (Directly on Image, No White Box) */}
            <div className="relative z-20 w-full p-4 sm:p-6 md:p-8 lg:p-10 flex items-center">
              <div className="w-full max-w-[660px] lg:max-w-[700px]">

                {/* Framer Motion Animated Slide Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="space-y-3 sm:space-y-4"
                  >
                    {/* Top Row: Category Badge */}
                    <div>
                      {/* Small Category Badge */}
                      <span className="inline-flex items-center px-3.5 sm:px-4 py-1 rounded-full text-[#240046] font-bold text-[11px] sm:text-xs bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] shadow-md uppercase tracking-wider">
                        {current.badge}
                      </span>
                    </div>

                    {/* Large Bold Heading */}
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-heading font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
                      {current.title}
                    </h1>

                    {/* Description Paragraph */}
                    <p className="text-slate-100 text-xs sm:text-sm lg:text-base leading-relaxed font-normal max-w-xl drop-shadow-sm">
                      {current.description}
                    </p>

                    {/* Action Row: Primary CTA Button + Circular Navigation Arrows */}
                    <div className="pt-1.5 sm:pt-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
                      {/* Primary CTA Button (Soft Champagne Gold) */}
                      <Link
                        to={current.primaryCta.url}
                        className="inline-flex items-center justify-center font-bold text-brand-navy px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm bg-gradient-to-r from-[#F3E2B8] to-[#E5C988] hover:from-[#ECD59E] hover:to-[#D9B668] border border-[#C9A452]/80 shadow-lg transition-all duration-300 ease-out active:scale-[0.98] whitespace-nowrap flex-shrink-0"
                      >
                        <span>{current.primaryCta.text}</span>
                      </Link>

                      {/* Previous and Next Navigation Buttons (Frosted Glass on Dark Image) */}
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <button
                          onClick={handlePrev}
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 bg-white/10 hover:bg-white/25 text-white flex items-center justify-center shadow-lg backdrop-blur-md transition-all duration-200 active:scale-95 focus:outline-none"
                          aria-label="Previous slide"
                          title="Previous slide"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={handleNext}
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 bg-white/10 hover:bg-white/25 text-white flex items-center justify-center shadow-lg backdrop-blur-md transition-all duration-200 active:scale-95 focus:outline-none"
                          aria-label="Next slide"
                          title="Next slide"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Slide Indicators & Current Slide Counter (01/04) */}
                    <div className="flex items-center justify-between pt-2.5 border-t border-white/15">
                      {/* Four Slide Indicators */}
                      <div className="flex items-center space-x-2.5" role="tablist" aria-label="Slide indicators">
                        {heroSlides.map((s, dotIdx) => (
                          <button
                            key={s.id}
                            onClick={() => handleDotClick(dotIdx)}
                            className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${dotIdx === currentSlide
                              ? 'w-8 sm:w-10 bg-brand-orange shadow-md shadow-orange-500/50'
                              : 'w-2.5 bg-white/30 hover:bg-white/60'
                              }`}
                            aria-label={`Go to slide ${dotIdx + 1}: ${s.badge}`}
                            aria-selected={dotIdx === currentSlide}
                            role="tab"
                          />
                        ))}
                      </div>

                      {/* Current Slide Counter: 01/04 */}
                      <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                        <span className="text-xs font-mono font-bold text-white tracking-widest">
                          {counterFormatted}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
