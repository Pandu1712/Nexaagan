import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkle,
  GraduationCap,
  Users,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { heroSlides } from '../../data/heroSlides';
import { companyData } from '../../data/companyData';
import AnimatedCounter from '../common/AnimatedCounter';

import collageManufacturing from '../../assets/workforce/workforce-manufacturing.jpg';
import collageHospitality from '../../assets/workforce/workforce-hospitality.jpg';
import collageInspection from '../../assets/workforce/workforce-healthcare.jpg';
import collageDataCentre from '../../assets/workforce/workforce-data-centres.jpg';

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
              </defs>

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

const citiesStat = findStat('Indian Cities Served') || '12+';

const heroStats = [
  { value: citiesStat, label: 'Cities served', short: 'Cities' },
  { value: findStat('Specialist Colleagues') || '150+', label: 'Specialist colleagues', short: 'Colleagues' },
  { value: findStat('Managed Sites') || '25+', label: 'Managed sites', short: 'Sites' },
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

const GoldText = ({ children }) => (
  <span className="italic font-extrabold pr-[0.06em] bg-gradient-to-r from-[#F7E7B4] via-[#E5C158] to-[#C99B3B] bg-clip-text text-transparent">
    {children}
  </span>
);

/* ---------- Right-hand photo collage ---------- */
// Positions are percentages of the square collage box.
const collageCards = [
  { img: collageManufacturing, alt: 'Nexaagen plant team in a pharmaceutical manufacturing facility', pos: 'left-[4%] top-[12%]', tilt: 'rotateY(10deg) rotateZ(-3deg)', float: 0 },
  { img: collageHospitality, alt: 'Nexaagen hospitality team in a luxury hotel lobby', pos: 'right-[4%] top-[3%]', tilt: 'rotateY(-10deg) rotateZ(3deg)', float: 1.2 },
  { img: collageInspection, alt: 'Nexaagen healthcare support team in a hospital', pos: 'left-[8%] bottom-[7%]', tilt: 'rotateY(10deg) rotateZ(3deg)', float: 2.1 },
  { img: collageDataCentre, alt: 'Nexaagen technicians in a data centre server hall', pos: 'right-[2%] bottom-[17%]', tilt: 'rotateY(-10deg) rotateZ(-3deg)', float: 0.6 },
];

const netNodes = [
  [60, 120], [140, 40], [300, 20], [470, 30], [560, 110], [590, 260], [570, 420],
  [520, 560], [380, 600], [220, 590], [70, 520], [20, 360], [30, 220],
];

function CollageNetwork({ reduceMotion }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 620 620" className="absolute inset-0 w-full h-full overflow-visible">
      <defs>
        <radialGradient id="hero-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F7E7B4" stopOpacity="0.5" />
          <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-wave" x1="0" x2="1">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0" />
          <stop offset="50%" stopColor={GOLD} stopOpacity="0.9" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Outer network */}
      {netNodes.map(([x, y], i) => {
        const [nx, ny] = netNodes[(i + 1) % netNodes.length];
        const [cx, cy] = netNodes[(i + 4) % netNodes.length];
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={nx} y2={ny} stroke={GOLD} strokeOpacity="0.22" />
            <line x1={x} y1={y} x2={cx} y2={cy} stroke={GOLD} strokeOpacity="0.08" />
            <circle cx={x} cy={y} r="3" fill={GOLD} fillOpacity="0.7" className="hero-node-glow" style={{ animationDelay: `${(i * 0.4) % 4}s` }} />
          </g>
        );
      })}

      {/* Glowing core + rings */}
      <circle cx="310" cy="310" r="150" fill="url(#hero-core)" />
      <circle cx="310" cy="310" r="120" fill="none" stroke={GOLD} strokeOpacity="0.35" strokeWidth="1.5" />
      <ellipse cx="310" cy="310" rx="170" ry="70" fill="none" stroke={GOLD} strokeOpacity="0.25" transform="rotate(-25 310 310)" />

      {/* Flowing gold waves through the collage */}
      {[0, 1, 2].map((k) => (
        <path
          key={k}
          d={`M -120 ${360 + k * 18} C 120 ${250 - k * 20}, 260 ${470 + k * 10}, 420 ${330 - k * 12} S 640 ${260 + k * 16}, 760 ${300 + k * 10}`}
          fill="none"
          stroke="url(#hero-wave)"
          strokeWidth={k === 0 ? 2 : 1}
          strokeOpacity={k === 0 ? 1 : 0.6}
          className={reduceMotion ? undefined : 'hero-packet'}
          style={reduceMotion ? undefined : { strokeDasharray: '160 420', animationDuration: `${7 + k * 2}s` }}
        />
      ))}
    </svg>
  );
}

function GlassBadge({ className = '', children }) {
  return (
    <div
      className={`hidden sm:block absolute z-20 rounded-xl border border-white/15 bg-white/[0.08] backdrop-blur-md px-3.5 py-2.5 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)] ${className}`}
    >
      {children}
    </div>
  );
}

function HeroCollage({ reduceMotion }) {
  return (
    <div className="relative w-full max-w-[330px] sm:max-w-[560px] lg:max-w-[min(100%,calc(100svh-190px))] aspect-square mx-auto [perspective:1200px]">
      <CollageNetwork reduceMotion={reduceMotion} />

      {collageCards.map((card, i) => (
        <motion.div
          key={i}
          className={`absolute ${card.pos} w-[41%] aspect-[4/3]`}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={
            reduceMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: 1, scale: 1, y: [0, -8, 0] }
          }
          transition={{
            opacity: { duration: 0.8, delay: 0.3 + i * 0.12 },
            scale: { duration: 0.8, delay: 0.3 + i * 0.12 },
            y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: card.float },
          }}
        >
          <div
            className="w-full h-full rounded-2xl overflow-hidden ring-1 ring-[#E5C158]/60 shadow-[0_0_0_4px_rgba(229,193,88,0.08),0_25px_50px_-15px_rgba(0,0,0,0.85)]"
            style={{ transform: card.tilt }}
          >
            <img src={card.img} alt={card.alt} loading="eager" decoding="async" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      ))}

      <GlassBadge className="right-[2%] top-[37%]">
        <div className="text-[11px] sm:text-xs text-white/80 leading-tight">Deployed across</div>
        <div className="text-lg sm:text-2xl font-bold text-[#E5C158] leading-tight">{citiesStat} Cities</div>
      </GlassBadge>

      <GlassBadge className="left-[2%] top-[46%]">
        <div className="text-[11px] sm:text-xs text-white/80 leading-tight">Audit Ready</div>
        <div className="text-lg sm:text-2xl font-bold text-[#E5C158] leading-tight">24/7</div>
      </GlassBadge>

      <GlassBadge className="right-[4%] bottom-[3%]">
        <div className="text-[11px] sm:text-xs text-white/85 leading-snug">
          Certified Training
          <br />
          Programs
        </div>
      </GlassBadge>
    </div>
  );
}

/* ---------- Sector cards row ---------- */
function SectorCard({ slide, hidden = false }) {
  return (
    <Link
      to={slide.primaryCta.url}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="group relative flex-shrink-0 w-[230px] sm:w-[270px] lg:w-[290px] h-[160px] sm:h-[180px] rounded-2xl overflow-hidden border border-[#E5C158]/35 hover:border-[#E5C158]/90 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.85)] transition-all duration-300 text-left"
    >
      <img
        src={slide.image}
        alt={hidden ? '' : slide.imageAlt}
        loading={hidden ? 'lazy' : 'eager'}
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-[#1A0B2E] via-[#1A0B2E]/55 via-40% to-transparent to-75%" />
      <span className="absolute top-3 left-3 text-[11px] font-semibold text-[#E5C158] border border-[#E5C158]/60 bg-black/30 backdrop-blur-sm rounded-full px-2.5 py-0.5">
        {slide.number}
      </span>
      <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight className="w-3.5 h-3.5" />
      </span>
      <span className="absolute bottom-0 inset-x-0 p-4 [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]">
        <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#E5C158] truncate">
          {slide.badge}
        </span>
        <span className="mt-0.5 block text-sm font-medium text-white leading-snug line-clamp-2">
          {slide.service}
        </span>
      </span>
    </Link>
  );
}

function SectorRow({ reduceMotion }) {
  const fade = {
    maskImage: 'linear-gradient(90deg, black 0, black 92%, transparent 100%)',
    WebkitMaskImage: 'linear-gradient(90deg, black 0, black 92%, transparent 100%)',
  };
  if (reduceMotion) {
    return (
      <div className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={fade}>
        {heroSlides.map((slide) => <SectorCard key={slide.id} slide={slide} />)}
      </div>
    );
  }
  return (
    <div className="overflow-hidden" style={fade}>
      <div className="animate-marquee hero-service-marquee [&>*]:mr-4 sm:[&>*]:mr-5">
        {heroSlides.map((slide) => <SectorCard key={slide.id} slide={slide} />)}
        {heroSlides.map((slide) => <SectorCard key={`${slide.id}-copy`} slide={slide} hidden />)}
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
export default function HeroCarousel() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-flush relative w-full bg-white pb-8 sm:pb-10" aria-label="NEXAAGEN Hero Section">
      <div
        className="relative w-full overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 78% 45%, rgba(91,26,154,0.45) 0%, transparent 70%), radial-gradient(ellipse 45% 40% at 5% 95%, rgba(197,155,39,0.18) 0%, transparent 70%), linear-gradient(160deg, #0E0A1C 0%, #160C2A 55%, #1E0F35 100%)',
        }}
      >
        <NetworkBackground reduceMotion={reduceMotion} />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,10,28,0.85)_0%,rgba(14,10,28,0.45)_45%,transparent_70%)]" />

        <div className="container-custom relative z-10 pb-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-6 items-center pt-6 sm:pt-10 lg:pt-4 lg:min-h-[calc(100svh-125px)]">
            {/* Left: copy */}
            <div className="text-left">
              <motion.div
                {...fadeUp(0)}
                className="inline-flex items-center whitespace-nowrap gap-x-1.5 sm:gap-x-3 rounded-full border border-[#E5C158]/45 bg-white/[0.03] px-3 py-1.5 sm:px-4 sm:py-2 shadow-[0_0_24px_-6px_rgba(229,193,88,0.45)] text-[9px] min-[380px]:text-[10px] sm:text-sm font-semibold uppercase tracking-[0.04em] sm:tracking-[0.1em] text-[#E5C158]"
              >
                <Sparkle className="w-3.5 h-3.5 fill-current" />
                Talent
                <span className="w-1 h-1 rounded-full bg-[#E5C158]/70" />
                Training
                <span className="w-1 h-1 rounded-full bg-[#E5C158]/70" />
                Workforce Deployment
              </motion.div>

              <motion.h1
                {...fadeUp(0.1)}
                className="!text-left mt-4 sm:mt-6 font-heading font-bold text-white tracking-[-0.03em] leading-[1.04] text-[31px] sm:text-[54px] lg:text-[50px] xl:text-[58px] 2xl:text-[70px]"
              >
                We source <GoldText>talent,</GoldText>
                <br />
                build skills &amp; <GoldText>deliver</GoldText>
                <br />
                <GoldText>workforce</GoldText>.
              </motion.h1>

              <motion.p
                {...fadeUp(0.2)}
                className="no-justify hidden sm:block !text-left mt-6 max-w-xl text-lg text-white/75 leading-relaxed"
              >
                  Bridging educational institutions and industry through structured talent sourcing,
                  industry-focused training, and accountable workforce deployment.
              </motion.p>

              <motion.div {...fadeUp(0.3)} className="hidden sm:flex mt-8 items-center">
                <a
                  href="#contact-form"
                  className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg whitespace-nowrap bg-gradient-to-r from-[#F3E2B8] via-[#E5C158] to-[#D4AF37] text-[#1A0033] font-bold text-xs sm:text-sm uppercase tracking-[0.06em] shadow-[0_12px_40px_-10px_rgba(229,193,88,0.7)] hover:shadow-[0_16px_48px_-8px_rgba(229,193,88,0.9)] transition-all duration-300 active:scale-[0.98]"
                >
                  Request Workforce
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </motion.div>

              <motion.div
                {...fadeUp(0.4)}
                className="mt-6 sm:mt-9 flex flex-nowrap sm:flex-wrap items-center whitespace-nowrap gap-x-2 sm:gap-x-4 gap-y-1.5 text-[13px] sm:text-[15px]"
              >
                <Sparkle className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 text-[#E5C158] fill-current" aria-hidden="true" />
                {heroStats.map((stat, i) => (
                  <React.Fragment key={stat.label}>
                    {i > 0 && <span aria-hidden="true" className="w-1 h-1 rounded-full bg-white/35" />}
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-bold text-[#E5C158]">
                        <AnimatedCounter value={stat.value} />
                      </span>
                      <span className="text-white/70"><span className="sm:hidden">{stat.short}</span><span className="hidden sm:inline">{stat.label}</span></span>
                    </div>
                  </React.Fragment>
                ))}
              </motion.div>
            </div>

            {/* Right: photo collage */}
            <motion.div {...fadeUp(0.2)} className="relative px-2 sm:px-8 lg:px-0">
              <HeroCollage reduceMotion={reduceMotion} />
              {/* Phones: button sits below the photos */}
              <div className="sm:hidden mt-4 flex justify-center">
                <a
                  href="#contact-form"
                  className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg whitespace-nowrap bg-gradient-to-r from-[#F3E2B8] via-[#E5C158] to-[#D4AF37] text-[#1A0033] font-bold text-xs sm:text-sm uppercase tracking-[0.06em] shadow-[0_12px_40px_-10px_rgba(229,193,88,0.7)] hover:shadow-[0_16px_48px_-8px_rgba(229,193,88,0.9)] transition-all duration-300 active:scale-[0.98]"
                >
                  Request Workforce
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Industries we staff */}
          <motion.div {...fadeUp(0.5)} className="mt-10 lg:mt-2">
            <div className="flex items-center gap-4 mb-5">
              <Sparkle className="w-4 h-4 text-[#E5C158] fill-current flex-shrink-0" aria-hidden="true" />
              <Link
                to="/sectors"
                className="flex-shrink-0 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-white/70 hover:text-[#E5C158] transition-colors"
              >
                Industries we staff &mdash; <span className="text-[#E5C158]">Explore sectors</span>
              </Link>
              <span className="h-px flex-1 bg-gradient-to-r from-[#E5C158]/50 to-transparent" />
            </div>
            <SectorRow reduceMotion={reduceMotion} />
          </motion.div>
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
