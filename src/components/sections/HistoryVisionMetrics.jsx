import React from 'react';
import { motion } from 'framer-motion';
import { visionMetricsData } from '../../data/visionMetricsData';

function AnimatedMetricValue({ value }) {
  const [displayValue, setDisplayValue] = React.useState(value);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const str = String(value || '');
    const match = str.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);

    if (!match) {
      setDisplayValue(str);
      return;
    }

    const prefix = match[1] || '';
    const rawNumStr = match[2] || '';
    const suffix = match[3] || '';

    const hasCommas = rawNumStr.includes(',');
    const cleanNumStr = rawNumStr.replace(/,/g, '');
    const targetNum = parseFloat(cleanNumStr);

    if (isNaN(targetNum)) {
      setDisplayValue(str);
      return;
    }

    const decimalPlaces = cleanNumStr.includes('.')
      ? cleanNumStr.split('.')[1].length
      : 0;

    const formatNumber = (num) => {
      const fixed = num.toFixed(decimalPlaces);
      if (hasCommas) {
        const parts = fixed.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return parts.join('.');
      }
      return fixed;
    };

    let animationFrameId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const startTime = performance.now();
            const duration = targetNum <= 10 ? 700 : 1400;

            const step = (currentTime) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easeOut = 1 - Math.pow(1 - progress, 3);
              const currentNum = targetNum * easeOut;

              setDisplayValue(`${prefix}${formatNumber(currentNum)}${suffix}`);

              if (progress < 1) {
                animationFrameId = requestAnimationFrame(step);
              } else {
                setDisplayValue(`${prefix}${formatNumber(targetNum)}${suffix}`);
              }
            };

            if (animationFrameId) {
              cancelAnimationFrame(animationFrameId);
            }
            animationFrameId = requestAnimationFrame(step);
          } else {
            if (animationFrameId) {
              cancelAnimationFrame(animationFrameId);
            }
            setDisplayValue(`${prefix}${formatNumber(0)}${suffix}`);
          }
        });
      },
      { threshold: 0.2 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, [value]);

  return <span ref={ref} className="inline-block tabular-nums">{displayValue}</span>;
}

const cardAccents = [
  {
    glow: 'bg-orange-500/15',
    iconBox: 'bg-orange-50 text-[#FF5722] group-hover:bg-gradient-to-br group-hover:from-[#FF5722] group-hover:to-[#D8232A] group-hover:text-white',
    bar: 'from-[#FF5722] to-[#D8232A]',
    numberColor: 'text-[#D8232A]',
    tagBg: 'bg-orange-50 text-[#FF5722]',
    tagText: 'Heritage',
  },
  {
    glow: 'bg-blue-500/15',
    iconBox: 'bg-blue-50 text-[#0066CC] group-hover:bg-gradient-to-br group-hover:from-[#0066CC] group-hover:to-[#0B1B3D] group-hover:text-white',
    bar: 'from-[#0066CC] to-[#0B1B3D]',
    numberColor: 'text-brand-navy',
    tagBg: 'bg-blue-50 text-[#0066CC]',
    tagText: 'Global Team',
  },
  {
    glow: 'bg-emerald-500/15',
    iconBox: 'bg-emerald-50 text-emerald-600 group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-teal-700 group-hover:text-white',
    bar: 'from-emerald-500 to-teal-700',
    numberColor: 'text-emerald-700',
    tagBg: 'bg-emerald-50 text-emerald-700',
    tagText: 'Partnerships',
  },
  {
    glow: 'bg-amber-500/15',
    iconBox: 'bg-amber-50 text-amber-600 group-hover:bg-gradient-to-br group-hover:from-amber-500 group-hover:to-[#FF5722] group-hover:text-white',
    bar: 'from-amber-500 to-[#FF5722]',
    numberColor: 'text-[#D8232A]',
    tagBg: 'bg-amber-50 text-amber-700',
    tagText: 'Shared Mission',
  },
];

export default function HistoryVisionMetrics() {
  return (
    <section className="w-full py-4 sm:py-6 bg-transparent overflow-hidden relative">
      {/* Subtle Dotted Matrix Watermark Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1.2px, transparent 1.2px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full text-left space-y-2 mb-8 sm:mb-10"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight whitespace-normal break-words xl:whitespace-nowrap">
            History, colleagues, customers and vision
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed font-normal max-w-3xl">
            We share a group-wide vision and mission to become the best provider of facilities services for colleagues, customers and communities by making people and places the best they can be.
          </p>
        </motion.div>

        {/* 4 Metrics Cards Grid with Interactive Effects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 sm:mt-14">
          {visionMetricsData.map((item, idx) => {
            const Icon = item.icon;
            const accent = cardAccents[idx % cardAccents.length];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -8 }}
                className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-[0_6px_28px_-8px_rgba(15,23,42,0.08)] hover:shadow-[0_22px_45px_-12px_rgba(15,23,42,0.16)] transition-shadow duration-300 flex flex-col justify-between items-start overflow-hidden group cursor-default"
              >
                {/* Ambient Corner Glow on Hover */}
                <div
                  className={`absolute -right-10 -top-10 w-32 h-32 ${accent.glow} rounded-full blur-2xl opacity-40 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500 pointer-events-none`}
                />

                {/* Subtle Background Icon Watermark */}
                <Icon className="absolute -right-4 -bottom-4 w-24 h-24 text-slate-100/80 group-hover:text-slate-200/70 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500 pointer-events-none" />

                <div className="relative z-10 w-full space-y-4">
                  {/* Top Row: Animated Icon Badge + Pill Tag */}
                  <div className="flex items-center justify-between w-full">
                    <div
                      className={`w-12 h-12 rounded-2xl ${accent.iconBox} flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-md transition-all duration-300`}
                    >
                      <Icon className="w-5 h-5 transition-transform duration-300" />
                    </div>
                    <span
                      className={`text-[11px] font-heading font-bold px-2.5 py-1 rounded-full ${accent.tagBg} uppercase tracking-wider opacity-85 group-hover:opacity-100 transition-opacity`}
                    >
                      {accent.tagText}
                    </span>
                  </div>

                  {/* Bold Highlight Number with Scroll Auto-Increment */}
                  <div className={`text-3xl sm:text-4xl font-heading font-extrabold ${accent.numberColor} tracking-tight pt-1 group-hover:scale-[1.03] origin-left transition-transform duration-300`}>
                    <AnimatedMetricValue value={item.value} />
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 group-hover:text-slate-800 font-medium leading-relaxed transition-colors duration-300">
                    {item.label}
                  </p>
                </div>

                {/* Animated Expanding Bottom Accent Line */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r ${accent.bar} transition-all duration-500 ease-out`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
