import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Users,
  Building2,
  ShieldCheck,
  BadgeCheck,
  Sparkles,
  Pause,
  Play,
} from 'lucide-react';
import { heroSlides } from '../../data/heroSlides';
import { companyData } from '../../data/companyData';
import AnimatedCounter from '../common/AnimatedCounter';

const SLIDE_DURATION = 7000;

const PURPLE = '#3B0764';
const PURPLE_DEEP = '#1A0033';

const pipeline = [
  { icon: GraduationCap, label: 'Source' },
  { icon: Sparkles, label: 'Train' },
  { icon: BadgeCheck, label: 'Verify' },
  { icon: Users, label: 'Deploy' },
];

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

// Pull real figures from company data; fall back gracefully if labels change.
const findStat = (label) =>
  companyData?.stats?.find((s) => s.label === label)?.value;

const heroStats = [
  { value: findStat('Indian Cities Served') || '12+', label: 'Cities Served' },
  { value: findStat('Specialist Colleagues') || '150+', label: 'Specialist Colleagues' },
  { value: findStat('Managed Sites') || '25+', label: 'Managed Sites' },
  { value: `${heroSlides.length}`, label: 'Industries Staffed' },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isStopped, setIsStopped] = useState(false);

  const totalSlides = heroSlides.length;
  const current = heroSlides[currentSlide];
  const isPaused = isHovering || isStopped;

  const goTo = useCallback(
    (index) => setCurrentSlide(((index % totalSlides) + totalSlides) % totalSlides),
    [totalSlides]
  );

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setTimeout(() => goTo(currentSlide + 1), SLIDE_DURATION);
    return () => clearTimeout(timer);
  }, [currentSlide, isPaused, goTo]);

  return (
    <section
      className="relative w-full bg-white pb-8 sm:pb-10"
      aria-roledescription="carousel"
      aria-label="NEXAAGEN Hero Section"
    >
      <div
        className="relative w-full overflow-hidden"
        style={{
          background: `radial-gradient(120% 90% at 15% 10%, #4C0D85 0%, ${PURPLE} 38%, ${PURPLE_DEEP} 100%)`,
        }}
      >
        {/* Decorative layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 70% 70% at 30% 40%, black 30%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 70% at 30% 40%, black 30%, transparent 75%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[#D4AF37]/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-40 w-[560px] h-[560px] rounded-full bg-[#7C3AED]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent"
        />

        <div className="container-custom relative z-10 pt-10 sm:pt-14 lg:pt-16 pb-20 sm:pb-24 lg:pb-28">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            {/* LEFT — Brand message */}
            <div className="lg:col-span-6 xl:col-span-6 space-y-6 sm:space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full border border-[#D4AF37]/35 bg-white/[0.06] backdrop-blur-md"
              >
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  Nexaagen
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-[#F3E2B8] tracking-wide">
                  Talent &middot; Training &middot; Workforce Deployment
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="text-[34px] leading-[1.08] sm:text-5xl lg:text-[52px] xl:text-[60px] font-heading font-extrabold text-white tracking-tight"
              >
                We Source Talent.
                <br />
                We Build Skills.
                <br />
                We Deliver{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#F7E7B4] via-[#E5C158] to-[#C99B3B] bg-clip-text text-transparent">
                    Workforce.
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 14"
                    preserveAspectRatio="none"
                    className="absolute left-0 -bottom-2 w-full h-3"
                  >
                    <path
                      d="M2,10 C80,2 220,2 298,9"
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="text-slate-200/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl"
              >
                Bridging the gap between educational institutions and industry through structured
                talent sourcing, industry-focused training and accountable workforce deployment
                &mdash; for hospitals, plants, hotels, data centres and more.
              </motion.p>

              {/* Pipeline */}
              <motion.ol
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="flex flex-wrap items-center gap-x-2 gap-y-2"
                aria-label="Our talent-to-workforce model"
              >
                {pipeline.map(({ icon: Icon, label }, i) => (
                  <li key={label} className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.07] border border-white/10 text-white text-xs sm:text-[13px] font-semibold">
                      <Icon className="w-3.5 h-3.5 text-[#E5C158]" />
                      {label}
                    </span>
                    {i < pipeline.length - 1 && (
                      <span aria-hidden="true" className="w-4 h-px bg-[#D4AF37]/50" />
                    )}
                  </li>
                ))}
              </motion.ol>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28 }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <a
                  href="#contact-form"
                  className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#F3E2B8] via-[#E5C158] to-[#D4AF37] text-[#240046] font-bold text-sm shadow-[0_10px_30px_-8px_rgba(212,175,55,0.65)] hover:shadow-[0_14px_36px_-8px_rgba(212,175,55,0.85)] transition-all duration-300 active:scale-[0.98]"
                >
                  Request Workforce
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#our-approach"
                  className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/25 bg-white/[0.06] hover:bg-white/[0.14] hover:border-white/40 text-white font-semibold text-sm backdrop-blur-md transition-all duration-300"
                >
                  Explore Our Model
                </a>
              </motion.div>

              {/* Stats */}
              <motion.dl
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 pt-6 border-t border-white/10"
              >
                {heroStats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`${i > 0 ? 'sm:pl-5 sm:border-l sm:border-white/10' : ''}`}
                  >
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-2xl sm:text-[28px] font-extrabold text-white leading-none">
                      <AnimatedCounter value={stat.value} />
                    </dd>
                    <dd className="mt-1.5 text-[11px] sm:text-xs uppercase tracking-wider text-[#E5C158]/90 font-semibold">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* RIGHT — Sector showcase */}
            <div
              className="lg:col-span-6 xl:col-span-6 relative"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              onFocus={() => setIsHovering(true)}
              onBlur={() => setIsHovering(false)}
            >
              {/* Gold offset frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 w-full h-full rounded-[28px] border border-[#D4AF37]/40"
              />

              <div className="relative rounded-[28px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/4.4] xl:aspect-[5/5]">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.imageAlt}
                    loading="eager"
                    fetchPriority={currentSlide === 0 ? 'high' : 'auto'}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-[#14002A] via-[#14002A]/35 to-transparent" />

                {/* Top bar: counter + controls */}
                <div className="absolute top-4 inset-x-4 sm:top-5 sm:inset-x-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/15 text-white text-xs font-semibold tabular-nums">
                    <span className="text-[#E5C158]">{current.number}</span>
                    <span className="text-white/40">/</span>
                    <span className="text-white/70">{String(totalSlides).padStart(2, '0')}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsStopped((s) => !s)}
                      aria-label={isStopped ? 'Play slideshow' : 'Pause slideshow'}
                      className="w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors"
                    >
                      {isStopped ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(currentSlide - 1)}
                      aria-label="Previous sector"
                      className="w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(currentSlide + 1)}
                      aria-label="Next sector"
                      className="w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Glass content card */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-white/15 p-5 sm:p-6"
                      aria-live={isPaused ? 'polite' : 'off'}
                    >
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E5C158]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158]" />
                        {current.badge}
                      </span>
                      <h2 className="mt-2 text-lg sm:text-xl xl:text-2xl font-bold text-white leading-snug">
                        {current.title}
                      </h2>
                      <p className="mt-2 text-xs sm:text-sm text-slate-200/85 leading-relaxed line-clamp-3">
                        {current.description}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <Link
                          to={current.primaryCta.url}
                          className="group inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#F3E2B8] transition-colors"
                        >
                          {current.primaryCta.text}
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                        {current.secondaryLink && (
                          <Link
                            to={current.secondaryLink.url}
                            className="text-xs sm:text-sm font-medium text-white/65 hover:text-white underline-offset-4 hover:underline transition-colors"
                          >
                            {current.secondaryLink.text}
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Floating verification badge */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="hidden md:flex absolute -left-6 xl:-left-10 top-[22%] items-center gap-3 px-4 py-3 rounded-2xl bg-white shadow-[0_18px_40px_-12px_rgba(20,0,42,0.55)]"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-sm font-extrabold text-[#3B0764] leading-tight">
                    Verified &amp; Trained
                  </span>
                  <span className="block text-[11px] text-slate-500">Background-checked talent</span>
                </span>
              </motion.div>
            </div>
          </div>

          {/* Sector rail with progress */}
          <div className="mt-10 lg:mt-12">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/55">
                Industries we staff
              </span>
              <Link
                to="/sectors"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#E5C158] hover:text-[#F3E2B8] transition-colors"
              >
                View all sectors <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div
              role="tablist"
              aria-label="Choose a sector"
              className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {heroSlides.map((slide, i) => {
                const active = i === currentSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => goTo(i)}
                    className={`relative flex-shrink-0 overflow-hidden rounded-xl px-4 py-2.5 text-left transition-all duration-300 border ${
                      active
                        ? 'bg-white/[0.12] border-[#D4AF37]/60 text-white'
                        : 'bg-white/[0.04] border-white/10 text-white/60 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-xs font-semibold whitespace-nowrap">
                      <span
                        className={`tabular-nums ${active ? 'text-[#E5C158]' : 'text-white/35'}`}
                      >
                        {slide.number}
                      </span>
                      {slide.badge}
                    </span>
                    {active && (
                      <motion.span
                        key={`${slide.id}-${isPaused}`}
                        aria-hidden="true"
                        className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37]"
                        initial={{ width: isPaused ? '100%' : '0%' }}
                        animate={{ width: '100%' }}
                        transition={{
                          duration: isPaused ? 0 : SLIDE_DURATION / 1000,
                          ease: 'linear',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Floating 4-pillar trust bar */}
      <div className="container-custom relative z-30 -mt-12 sm:-mt-14">
        <div className="relative bg-white rounded-2xl shadow-[0_24px_60px_-20px_rgba(36,0,70,0.28)] border border-slate-100 px-4 sm:px-6 py-5">
          <div
            aria-hidden="true"
            className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full bg-gradient-to-r from-[#3B0764] via-[#D4AF37] to-[#3B0764]"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
            {trustHighlights.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="group flex items-center gap-3.5 lg:px-5 first:lg:pl-1 last:lg:pr-1">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F3EAF3] to-[#E9D8F5] text-[#3B0764] flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:from-[#3B0764] group-hover:to-[#5B1A9A] group-hover:text-[#F3E2B8]">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#3B0764] leading-tight">{title}</div>
                  <div className="text-xs text-slate-500 mt-0.5 leading-snug">{subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
