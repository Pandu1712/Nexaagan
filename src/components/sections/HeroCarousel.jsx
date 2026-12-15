import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Users,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { heroSlides } from '../../data/heroSlides';
import { companyData } from '../../data/companyData';
import AnimatedCounter from '../common/AnimatedCounter';

const GOLD = '#E5C158';
const VIOLET = '#8B5CF6';

/* ---------- Network background geometry (viewBox 1440 x 820) ---------- */
const nodes = [
  { x: 250, y: 120, c: VIOLET, r: 7 },
  { x: 430, y: 330, c: GOLD, r: 9 },
  { x: 380, y: 560, c: VIOLET, r: 8 },
  { x: 470, y: 760, c: GOLD, r: 8 },
  { x: 720, y: 60, c: VIOLET, r: 5 },
  { x: 720, y: 480, c: GOLD, r: 10 },
  { x: 1010, y: 330, c: GOLD, r: 9 },
  { x: 1070, y: 560, c: VIOLET, r: 8 },
  { x: 980, y: 760, c: GOLD, r: 8 },
  { x: 1190, y: 120, c: VIOLET, r: 7 },
  { x: 90, y: 380, c: VIOLET, r: 4 },
  { x: 1350, y: 400, c: VIOLET, r: 4 },
  { x: 160, y: 700, c: VIOLET, r: 4 },
  { x: 1290, y: 700, c: VIOLET, r: 4 },
];

const edges = [
  [0, 1], [1, 2], [2, 3], [1, 5], [2, 5], [5, 3], [0, 4], [4, 9],
  [4, 5], [5, 6], [5, 7], [5, 8], [6, 7], [7, 8], [9, 6], [6, 11],
  [1, 10], [2, 12], [7, 13], [1, 6],
];

function NetworkBackground({ reduceMotion }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
    >
      <defs>
        <radialGradient id="hero-node-gold">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.55" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-node-violet">
          <stop offset="0%" stopColor={VIOLET} stopOpacity="0.6" />
          <stop offset="100%" stopColor={VIOLET} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-vignette" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#2A0B52" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#05010B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1440" height="820" fill="url(#hero-vignette)" />

      {/* Orbit rings */}
      <circle cx="720" cy="440" r="430" fill="none" stroke="#ffffff" strokeOpacity="0.05" />
      <circle cx="720" cy="440" r="300" fill="none" stroke="#ffffff" strokeOpacity="0.04" />
      <line x1="720" y1="0" x2="720" y2="820" stroke="#ffffff" strokeOpacity="0.05" />

      {/* Edges */}
      {edges.map(([a, b], i) => {
        const p = nodes[a];
        const q = nodes[b];
        return (
          <g key={`e-${i}`}>
            <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#A78BFA" strokeOpacity="0.16" strokeWidth="1.2" />
            {!reduceMotion && (
              <line
                x1={p.x}
                y1={p.y}
                x2={q.x}
                y2={q.y}
                stroke={i % 3 === 0 ? GOLD : '#A78BFA'}
                strokeOpacity="0.85"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="hero-packet"
                style={{ animationDelay: `${(i * 0.7) % 6}s`, animationDuration: `${5 + (i % 4)}s` }}
              />
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={`n-${i}`}>
          <circle
            cx={n.x}
            cy={n.y}
            r={n.r * 5}
            fill={`url(#hero-node-${n.c === GOLD ? 'gold' : 'violet'})`}
            className="hero-node-glow"
            style={{ animationDelay: `${(i * 0.6) % 4.5}s` }}
          />
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} fillOpacity="0.35" />
          <circle cx={n.x} cy={n.y} r={n.r * 0.45} fill="#F5F3FF" fillOpacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Content ---------- */
const findStat = (label) => companyData?.stats?.find((s) => s.label === label)?.value;

const heroStats = [
  { value: findStat('Indian Cities Served') || '12+', label: 'Cities served' },
  { value: findStat('Specialist Colleagues') || '150+', label: 'Specialist colleagues' },
  { value: findStat('Managed Sites') || '25+', label: 'Managed sites' },
  { value: `${heroSlides.length}`, label: 'Industries staffed' },
];

const trustHighlights = [
  { icon: GraduationCap, title: 'Our Institution Network', subtitle: 'Academic, Technical & Skill Sources' },
  { icon: Users, title: 'Trained Talent', subtitle: 'Industry-Ready Professionals' },
  { icon: Building2, title: 'Multiple Industries', subtitle: 'Healthcare, Pharma, Manufacturing & More' },
  { icon: ShieldCheck, title: 'Reliable Deployment', subtitle: 'Right Talent, Right Time' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

/* ---------- 9-service photo strip ---------- */
function ServiceCard({ slide, hidden = false }) {
  return (
    <Link
      to={slide.primaryCta.url}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="group relative flex-shrink-0 w-[210px] sm:w-[240px] h-[150px] sm:h-[168px] rounded-2xl overflow-hidden ring-1 ring-white/10 hover:ring-[#D4AF37]/70 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)] transition-all duration-300 text-left"
    >
      <img
        src={slide.image}
        alt={hidden ? '' : slide.imageAlt}
        loading={hidden ? 'lazy' : 'eager'}
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-[#14002A]/95 via-[#14002A]/60 via-45% to-transparent to-80%" />
      <span className="absolute top-3 left-3 font-mono text-[10px] font-bold tracking-widest text-[#E5C158] bg-black/35 backdrop-blur-sm rounded-full px-2 py-0.5">
        {slide.number}
      </span>
      <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight className="w-3.5 h-3.5" />
      </span>
      <span className="absolute bottom-0 inset-x-0 p-3.5 [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]">
        <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#E5C158] truncate">
          {slide.badge}
        </span>
        <span className="mt-0.5 block text-[13px] sm:text-sm font-semibold text-white leading-snug line-clamp-2">
          {slide.service}
        </span>
      </span>
    </Link>
  );
}

function HeroServiceStrip({ reduceMotion }) {
  const fade = {
    maskImage: 'linear-gradient(90deg, transparent 0, black 6%, black 94%, transparent 100%)',
    WebkitMaskImage: 'linear-gradient(90deg, transparent 0, black 6%, black 94%, transparent 100%)',
  };
  if (reduceMotion) {
    // Static, swipeable row when motion is reduced
    return (
      <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={fade}>
        {heroSlides.map((slide) => <ServiceCard key={slide.id} slide={slide} />)}
      </div>
    );
  }
  return (
    <div className="overflow-hidden" style={fade}>
      <div className="animate-marquee hero-service-marquee [&>*]:mr-3 sm:[&>*]:mr-4">
        {heroSlides.map((slide) => <ServiceCard key={slide.id} slide={slide} />)}
        {heroSlides.map((slide) => <ServiceCard key={`${slide.id}-copy`} slide={slide} hidden />)}
      </div>
    </div>
  );
}

export default function HeroCarousel() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-flush relative w-full bg-white pb-8 sm:pb-10" aria-label="NEXAAGEN Hero Section">
      <div className="relative w-full overflow-hidden bg-[#05010B]">
        <NetworkBackground reduceMotion={reduceMotion} />

        {/* Readability scrim behind the headline */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 50% 48%, rgba(5,1,11,0.72) 0%, rgba(5,1,11,0.25) 60%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#05010B] to-transparent"
        />

        <div className="container-custom relative z-10 flex flex-col items-center text-center pt-12 sm:pt-14 lg:pt-16 pb-20 sm:pb-24 lg:pb-24 min-h-[520px] lg:min-h-[600px] justify-center">
          {/* Eyebrow */}
          <motion.p
            {...fadeUp(0)}
            className="inline-flex items-center justify-center gap-2 sm:gap-2.5 font-mono text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.28em] text-white/60 text-center"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158] shadow-[0_0_12px_#E5C158]" />
            Talent &middot; Training &middot; Workforce Deployment
          </motion.p>

          {/* Headline */}
          <motion.h1
            {...fadeUp(0.1)}
            className="!text-center mt-5 sm:mt-6 font-heading font-medium text-[#ECEAF2] tracking-[-0.035em] leading-[0.98] text-[36px] sm:text-[52px] lg:text-[68px] xl:text-[76px]"
          >
            We source talent,
            <br />
            build skills &amp;{' '}
            <span className="bg-gradient-to-r from-[#F7E7B4] via-[#E5C158] to-[#C99B3B] bg-clip-text text-transparent">
              deliver
            </span>
            <br />
            workforce.
          </motion.h1>

          {/* Sub copy */}
          <motion.p
            {...fadeUp(0.2)}
            className="!text-center mt-5 sm:mt-6 max-w-2xl text-sm sm:text-base text-white/65 leading-relaxed"
          >
            Bridging educational institutions and industry through structured talent sourcing,
            industry-focused training and accountable workforce deployment.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.3)} className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href="#contact-form"
              className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-md bg-gradient-to-r from-[#F3E2B8] via-[#E5C158] to-[#D4AF37] text-[#1A0033] font-mono font-bold text-xs sm:text-sm uppercase tracking-[0.16em] shadow-[0_12px_40px_-10px_rgba(229,193,88,0.7)] hover:shadow-[0_16px_48px_-8px_rgba(229,193,88,0.9)] transition-all duration-300 active:scale-[0.98]"
            >
              Request Workforce
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#our-approach"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-md border border-white/25 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/45 text-white font-mono font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] backdrop-blur-sm transition-all duration-300"
            >
              Explore Our Model
            </a>
          </motion.div>

          {/* 9 service areas, each with a photo that matches it */}
          <motion.div {...fadeUp(0.4)} className="mt-10 sm:mt-12 w-full">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/55">
                {heroSlides.length} industries we staff
              </span>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
            </div>
            <HeroServiceStrip reduceMotion={reduceMotion} />
          </motion.div>

          {/* Stats strip */}
          <motion.dl
            {...fadeUp(0.5)}
            className="mt-9 sm:mt-10 w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 border-t border-white/10"
          >
            {heroStats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col pt-5 px-4 ${i % 2 === 1 ? 'border-l border-white/10' : ''} ${i === 2 ? 'sm:border-l sm:border-white/10' : ''}`}
              >
                <dt className="order-2 mt-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/45">
                  {stat.label}
                </dt>
                <dd className="text-2xl sm:text-3xl font-medium text-white tracking-tight">
                  <AnimatedCounter value={stat.value} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>

      {/* Floating 4-pillar trust bar */}
      <div className="container-custom relative z-30 -mt-10 sm:-mt-12">
        <div className="relative bg-white rounded-2xl shadow-[0_24px_60px_-20px_rgba(20,0,42,0.35)] border border-slate-100 px-4 sm:px-6 py-5">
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
