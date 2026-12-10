import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { sectorServicesData } from '../../data/sectorServicesData';

export default function SectorServicesGrid() {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  // Seamless infinite auto-scroll (pauses on hover/touch)
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationFrameId;
    const speed = 0.65;

    const step = () => {
      if (!isPaused && container) {
        container.scrollLeft += speed;
        const halfWidth = container.scrollWidth / 2;
        if (halfWidth > 0 && container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        }
      }
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const handleManualScroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    const delta = direction === 'left' ? -360 : 360;
    container.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const loopItems = [...sectorServicesData, ...sectorServicesData];

  return (
    <section className="w-full py-6 sm:py-8 bg-[#F5E7C6]/65 overflow-hidden">
      <div className="container-custom">
        <div className="w-full">

          {/* Section Header + Manual Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
                Industries we serve – trained teams tailored to your organization
              </h2>
              <p className="text-[#4C2A69] text-xs sm:text-sm lg:text-base mt-2 font-normal leading-relaxed">
                Explore the sector-specific personnel, housekeeping, clinical support, hospitality, and technical operations we deploy for your facility.
              </p>
            </div>

            <div className="flex items-center space-x-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => handleManualScroll('left')}
                className="w-9 h-9 rounded-full bg-[#3B0764] text-[#F5E7C6] hover:bg-[#240046] flex items-center justify-center transition-colors"
                aria-label="Scroll sectors left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleManualScroll('right')}
                className="w-9 h-9 rounded-full bg-[#3B0764] text-[#F5E7C6] hover:bg-[#240046] flex items-center justify-center transition-colors"
                aria-label="Scroll sectors right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Borderless Auto-Scrolling Horizontal Track */}
          <div
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="flex gap-5 sm:gap-7 mt-5 sm:mt-6 overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {loopItems.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                to={item.link}
                className="card-fx group flex flex-col flex-shrink-0 w-[270px] sm:w-[310px] lg:w-[340px] xl:w-[370px] focus:outline-none bg-[#F3EAF3] hover:bg-[#FAF5FC] rounded-2xl p-3.5 border-0 hover:-translate-y-1.5"
              >
                {/* Sector Image (Rounded, Borderless) */}
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-3.5 sm:mb-4 bg-[#3B0764]/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                </div>

                {/* Title Row: Bold Heading + Gold Arrow Button */}
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <h3 className="font-heading font-bold text-[#3B0764] group-hover:text-[#B8860B] text-lg sm:text-[19px] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-r from-[#E5C158] to-[#C59B27] text-[#240046] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Short Description */}
                <p className="text-[#4C2A69] text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

