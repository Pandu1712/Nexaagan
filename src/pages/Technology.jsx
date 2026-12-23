import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Eye,
  Users,
  Activity,
  Gauge,
  Building2,
  Wrench,
  Layers,
  FileText,
  Thermometer,
  Zap,
  Sliders,
  Leaf,
  CalendarCheck,
  ClipboardList,
  MessageSquare,
  BarChart3,
  LayoutDashboard,
  FileSpreadsheet,
  TrendingUp,
} from 'lucide-react';
import {
  TECH_IMAGES,
  TECH_APPROACH_PILLARS,
  DIGITAL_FM_CARDS,
  SMART_INFRASTRUCTURE_CARDS,
  WORKFORCE_TECH_CARDS,
  DATA_REPORTING_CARDS,
  TECH_SECTOR_CARDS,
} from '../data/techPageModelData';

const APPROACH_ICONS = [Eye, Users, Activity, Gauge];
const DIGITAL_FM_ICONS = [Activity, Wrench, Layers, FileText];
const SMART_INFRA_ICONS = [Thermometer, Zap, Sliders, Leaf];
const WORKFORCE_TECH_ICONS = [Users, CalendarCheck, ClipboardList, MessageSquare];
const DATA_REPORTING_ICONS = [Gauge, LayoutDashboard, FileSpreadsheet, TrendingUp];

export default function Technology() {
  return (
    <div className="w-full flex flex-col flex-1 bg-white">
      {/* 1. TECHNOLOGY HERO */}
      <section className="w-full bg-white pb-6 sm:pb-8 overflow-hidden">
        <div className="relative w-full bg-[#3B0764] overflow-hidden min-h-[340px] sm:min-h-[390px] flex items-center">
          <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[55%] z-0">
            <img
              src={TECH_IMAGES.hero}
              alt="Smart Facility Operations and Infrastructure Monitoring"
              loading="eager"
              fetchpriority="high"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#3B0764]/45 via-transparent to-transparent" />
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

          <div className="lg:hidden absolute inset-0 z-0 opacity-25">
            <img
              loading="lazy"
              decoding="async"
              src={TECH_IMAGES.hero}
              alt="Technology That Powers Smarter Operations"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#240046] via-[#3B0764]/90 to-[#3B0764]/75" />
          </div>

          <div className="container-custom relative z-20 py-10 sm:py-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="max-w-[600px] space-y-4"
            >
              <div className="text-xs text-slate-300 font-medium flex items-center gap-1.5">
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <span>&gt;</span>
                <span className="text-[#E5C158] font-semibold">Technology</span>
              </div>

              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                Connected Facility &amp; Workforce Operations
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-white tracking-tight leading-[1.12]">
                Technology That Powers{' '}
                <span className="text-[#E5C158]">Smarter Operations.</span>
              </h1>

              <p className="text-slate-100/90 text-xs sm:text-sm lg:text-base leading-relaxed text-left">
                Bringing together people, processes and technology to support efficient, connected and future-ready operational environments.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href="#technology-approach"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200"
                >
                  <span>Explore Our Approach</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-sm transition-all duration-200"
                >
                  Contact Our Team
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. OUR TECHNOLOGY APPROACH (IMAGE-TEXT SPLIT) */}
      <section
        id="technology-approach"
        className="w-full py-10 sm:py-12 bg-white overflow-hidden"
      >
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5 text-left">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#D4AF37]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                  OUR TECHNOLOGY APPROACH
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
                Supporting People &amp; Processes with Practical Systems
              </h2>
              <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed text-left">
                We integrate structured digital workflows with trained on-site teams to strengthen day-to-day oversight, coordination, and reporting across client facilities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TECH_APPROACH_PILLARS.map((item, idx) => {
                const Icon = APPROACH_ICONS[idx % APPROACH_ICONS.length];
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[#FAF8FC] border border-slate-200/80 space-y-1.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#3B0764] text-white flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-heading font-bold text-[#1E1B4B]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed text-left">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/70 aspect-[16/10] bg-slate-100">
              <img
                src={TECH_IMAGES.approach}
                alt="Connected Commercial Workplace Operations"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. DIGITAL FACILITY MANAGEMENT */}
      <section className="w-full py-10 sm:py-12 bg-[#FAF5EB]">
        <div className="container-custom space-y-6">
          <div className="text-left space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                OPERATIONAL CONTROL
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
              Digital Facility Management
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 text-left">
              Structured workflows to keep daily facility operations organised, auditable, and accountable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIGITAL_FM_CARDS.map((card, idx) => {
              const Icon = DIGITAL_FM_ICONS[idx % DIGITAL_FM_ICONS.length];
              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-[#E8DCC4] p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-[#1E1B4B]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed text-left">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SMART INFRASTRUCTURE (IMAGE-TEXT SPLIT) */}
      <section className="w-full py-10 sm:py-12 bg-white overflow-hidden">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/70 aspect-[4/3] bg-slate-100">
              <img
                src={TECH_IMAGES.smartInfra}
                alt="Smart Building and Engineering Infrastructure"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5 text-left">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#D4AF37]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                  UTILITIES &amp; SYSTEMS
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
                Smart Infrastructure
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 text-left">
                Supporting critical building utilities with disciplined monitoring and maintenance coordination.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SMART_INFRASTRUCTURE_CARDS.map((card, idx) => {
                const Icon = SMART_INFRA_ICONS[idx % SMART_INFRA_ICONS.length];
                return (
                  <div
                    key={card.title}
                    className="p-4 rounded-2xl bg-[#FAF8FC] border border-slate-200/80 space-y-1.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F5E7C6] text-[#3B0764] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-heading font-bold text-[#1E1B4B]">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed text-left">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WORKFORCE TECHNOLOGY (IMAGE-TEXT SPLIT) */}
      <section className="w-full py-10 sm:py-12 bg-[#FAF8FC] overflow-hidden">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#D4AF37]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                  TEAM ENABLEMENT
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
                Workforce Technology
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 text-left">
                Coordinating shift schedules, attendance, and site tasks across deployed teams.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WORKFORCE_TECH_CARDS.map((card, idx) => {
                const Icon = WORKFORCE_TECH_ICONS[idx % WORKFORCE_TECH_ICONS.length];
                return (
                  <div
                    key={card.title}
                    className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-1.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#3B0764] text-white flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-heading font-bold text-[#1E1B4B]">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed text-left">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/70 aspect-[4/3] bg-slate-100">
              <img
                src={TECH_IMAGES.workforceTech}
                alt="Workforce Coordination and Operational Communication"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. DATA & REPORTING */}
      <section className="w-full py-10 sm:py-12 bg-white">
        <div className="container-custom space-y-6">
          <div className="text-left space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                VISIBILITY &amp; GOVERNANCE
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
              Data &amp; Reporting
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 text-left">
              Clear operational records and structured reporting supporting informed client decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DATA_REPORTING_CARDS.map((card, idx) => {
              const Icon = DATA_REPORTING_ICONS[idx % DATA_REPORTING_ICONS.length];
              return (
                <div
                  key={card.title}
                  className="bg-[#FAF8FC] rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#3B0764] text-[#F5E7C6] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-[#1E1B4B]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed text-left">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGY ACROSS SECTORS */}
      <section className="w-full py-8 sm:py-10 bg-[#FAF8FC]">
        <div className="container-custom space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="text-left space-y-1">
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-[#D4AF37]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                  INDUSTRY COVERAGE
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
                Technology Across Sectors
              </h2>
            </div>

            <Link
              to="/sectors"
              className="inline-flex items-center text-xs sm:text-sm font-bold text-[#3B0764] hover:text-brand-orange self-start sm:self-auto"
            >
              <span>Explore All Sectors</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-3.5">
            {TECH_SECTOR_CARDS.map((sec) => (
              <Link
                key={sec.id}
                to={`/sectors/${sec.id}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-[5/3] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-[#1E1B4B]"
              >
                <img
                  src={sec.image}
                  alt={sec.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#240046]/90 via-[#240046]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 text-center">
                  <span className="text-xs font-bold text-white leading-tight">
                    {sec.title}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="w-full py-8 sm:py-10 bg-white">
        <div className="container-custom">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2B0548] via-[#3B0764] to-[#531285] shadow-xl min-h-[210px] sm:min-h-[240px] flex items-center">
            <div className="hidden md:block absolute top-0 left-0 bottom-0 w-[40%] z-0">
              <img
                src={TECH_IMAGES.cta}
                alt="NEXAAGEN Operations and Compliance Team"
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

            <div className="relative z-20 w-full md:pl-[42%] p-6 sm:p-10 flex flex-col justify-center">
              <div className="max-w-xl space-y-3">
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-tight leading-tight text-left">
                  Ready for Smarter Operations?
                </h2>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed text-left">
                  Connect with our operations team to discuss how structured workforce coordination, monitoring, and reporting can support your facilities.
                </p>
                <div className="pt-1">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200"
                  >
                    <span>Contact Our Team</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
