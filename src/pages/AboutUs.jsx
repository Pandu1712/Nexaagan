import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  UserCheck,
  Presentation,
  Users,
  ShieldCheck,
  Award,
  Activity,
  AlertTriangle,
  HeartHandshake,
  TrendingUp,
  Eye,
  Target,
  Building2,
  Wrench,
  Layers,
  ClipboardCheck,
  Briefcase,
  User,
} from 'lucide-react';
import { companyData } from '../data/companyData';
import ContactForm from '../components/sections/ContactForm';

import heroImg from '../assets/sectors/sector-commercial.jpg';
import whoWeAreImg from '../assets/sectors/commercial-receptionist.jpg';
import healthcarePeopleImg from '../assets/hero/hero-healthcare-active.jpg';
import techPeopleImg from '../assets/sectors/sector-data-centres.jpg';
import industrialPeopleImg from '../assets/sectors/sector-manufacturing.jpg';
import trainingPeopleImg from '../assets/sectors/education-classroom-teacher.jpg';
import whyNexaagenImg from '../assets/qhse/qhse-safety-audit.jpg';

import manufacturingImg from '../assets/sectors/sector-manufacturing.jpg';
import healthcareImg from '../assets/hero/hero-healthcare-active.jpg';
import aviationImg from '../assets/news/aviation-global-services.jpg';
import commercialImg from '../assets/sectors/sector-commercial.jpg';
import educationImg from '../assets/sectors/sector-education.jpg';
import retailImg from '../assets/hero/hero-retail-active.jpg';
import hospitalityImg from '../assets/hero/hero-hotel-active.jpg';
import dataCentresImg from '../assets/sectors/sector-data-centres.jpg';

const strategicPillars = [
  {
    title: 'People',
    desc: 'Vetted, safety-trained on-site teams led by dedicated supervisors.',
    icon: Users,
  },
  {
    title: 'Processes',
    desc: 'Standardised SOPs and digital checklists ensuring multi-site consistency.',
    icon: Layers,
  },
  {
    title: 'Assets',
    desc: 'Safeguarding MEP and plant infrastructure via scheduled preventive care.',
    icon: Wrench,
  },
  {
    title: 'Performance',
    desc: 'KPI-driven SLA tracking and regular reviews for dependable value.',
    icon: TrendingUp,
  },
];

const approachStages = [
  {
    step: '01',
    title: 'Institution Network',
    desc: 'Identify eligible candidates across Our Institution Network with full candidate consent.',
    icon: GraduationCap,
  },
  {
    step: '02',
    title: 'Talent Identification & Screening',
    desc: 'Verify qualifications, experience, credentials, and role suitability thoroughly.',
    icon: UserCheck,
  },
  {
    step: '03',
    title: 'Industry-Oriented Training',
    desc: 'Prepare candidates through role-based practical, safety, and workplace etiquette training.',
    icon: Presentation,
  },
  {
    step: '04',
    title: 'Workforce Deployment',
    desc: 'Deploy approved professionals to client organizations with ongoing coordination.',
    icon: Briefcase,
  },
];

const coreValues = [
  {
    title: 'Integrity',
    desc: 'Building trust through transparency, honesty, and ethical practices in every engagement.',
    icon: ShieldCheck,
  },
  {
    title: 'Excellence',
    desc: 'Maintaining exemplary professional standards across technical maintenance, hygiene, and service delivery.',
    icon: Award,
  },
  {
    title: 'Accountability',
    desc: 'Taking responsibility for commitments, transparent SLA reporting, and measurable outcomes.',
    icon: Activity,
  },
  {
    title: 'Safety',
    desc: 'Prioritizing zero-harm mindsets, PPE discipline, and responsible work environments.',
    icon: AlertTriangle,
  },
  {
    title: 'Collaboration',
    desc: 'Building strong, respectful relationships across Our Institution Network, candidates, and clients.',
    icon: HeartHandshake,
  },
  {
    title: 'Continuous Growth',
    desc: 'Encouraging ongoing learning, skill development, and continuous operational improvement.',
    icon: TrendingUp,
  },
];

const peopleGallery = [
  {
    title: 'Healthcare Workforce',
    subtitle: 'Clinical & hospital support teams',
    image: healthcarePeopleImg,
  },
  {
    title: 'Technical & Engineering',
    subtitle: 'MEP, HVAC & critical operations',
    image: techPeopleImg,
  },
  {
    title: 'Industrial Workforce',
    subtitle: 'Manufacturing & plant specialists',
    image: industrialPeopleImg,
  },
  {
    title: 'Training & Learning',
    subtitle: 'Structured skill development',
    image: trainingPeopleImg,
  },
];

// Configurable leadership placeholders (no invented names or bios)
const leadershipSlots = [
  {
    role: 'Executive Leadership',
    focus: 'Corporate strategy, client governance, and multi-sector expansion.',
  },
  {
    role: 'Operations & Workforce Delivery',
    focus: 'Site mobilisation, SLA governance, and pan-India service continuity.',
  },
  {
    role: 'Talent Sourcing & Training',
    focus: 'Our Institution Network coordination, screening, and readiness programs.',
  },
  {
    role: 'Quality, Safety & Compliance',
    focus: 'Statutory adherence, workplace safety standards, and operational audits.',
  },
];

const whyBenefits = [
  'Institution-Based Talent Sourcing',
  'Structured Candidate Screening',
  'Industry-Oriented Training',
  'Requirement-Based Workforce Planning',
  'Integrated Facility Support',
  'Workforce Deployment Coordination',
];

const industrySectors = [
  { id: 'healthcare', title: 'Healthcare', image: healthcareImg },
  { id: 'manufacturing', title: 'Manufacturing', image: manufacturingImg },
  { id: 'data-centres', title: 'Data Centres', image: dataCentresImg },
  { id: 'aviation', title: 'Aviation', image: aviationImg },
  { id: 'commercial', title: 'Commercial', image: commercialImg },
  { id: 'education', title: 'Education', image: educationImg },
  { id: 'retail', title: 'Retail', image: retailImg },
  { id: 'hospitality', title: 'Hospitality', image: hospitalityImg },
];

export default function AboutUs() {
  return (
    <div className="w-full flex flex-col flex-1 bg-white">
      {/* SECTION 1 – ABOUT US HERO */}
      <section className="w-full bg-white pb-6 sm:pb-8 overflow-hidden">
        <div className="relative w-full bg-[#3B0764] overflow-hidden min-h-[340px] sm:min-h-[400px] flex items-center">
          <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[55%] z-0">
            <img
              src={heroImg}
              alt="NEXAAGEN Corporate Workforce and Facility Operations"
              loading="eager"
              fetchPriority="high"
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
              src={heroImg}
              alt="About NEXAAGEN"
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
                <span className="text-[#E5C158] font-semibold">About Us</span>
              </div>

              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046] text-[11px] font-bold uppercase tracking-widest shadow-sm">
                ABOUT NEXAAGEN
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-heading font-extrabold text-white tracking-tight leading-[1.12]">
                Building People.{' '}
                <span className="text-[#E5C158]">Empowering Businesses.</span>
              </h1>

              <p className="text-slate-100/90 text-xs sm:text-sm lg:text-base leading-relaxed text-left">
                {companyData.description}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href="#who-we-are"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all duration-200"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </a>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-sm transition-all duration-200"
                >
                  Explore Our Solutions
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – WHO WE ARE (PRESERVING PPT COMPANY DATA & PILLARS) */}
      <section id="who-we-are" className="w-full py-10 sm:py-12 bg-white overflow-hidden">
        <div className="container-custom space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/70 aspect-[4/3] bg-slate-100">
                <img
                  src={whoWeAreImg}
                  alt={companyData.legalName}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-6 bg-[#D4AF37]" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                    WHO WE ARE
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
                  Connecting Talent, People and Possibilities.
                </h2>
                <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed text-left">
                  <span className="font-bold text-[#3B0764]">{companyData.legalName}</span>{' '}
                  is a multi-sector facility management, engineering services, and structured workforce company delivering safe, efficient and dependable operations.
                </p>
              </div>

              {/* PPT Core Capabilities */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {companyData.aboutBullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF8FC] border border-slate-200/70 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#C99B3B] flex-shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              {/* 3 Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {[
                  '1. Talent Sourcing & Development',
                  '2. Workforce Solutions',
                  '3. Integrated Facility Support',
                ].map((hl) => (
                  <div
                    key={hl}
                    className="px-4 py-3 rounded-xl bg-[#FAF5EB] border border-[#E8DCC4] text-xs font-bold text-[#3B0764]"
                  >
                    {hl}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 PPT Strategic Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {strategicPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-[#FAF8FC] rounded-2xl border border-slate-200/80 p-5 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#3B0764] text-[#F5E7C6] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-heading font-bold text-[#1E1B4B]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed text-left">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 – OUR APPROACH */}
      <section className="w-full py-10 sm:py-12 bg-[#FAF8FC] overflow-hidden">
        <div className="container-custom space-y-7">
          <div className="text-left max-w-3xl space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                OUR APPROACH
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
              From Potential to Performance.
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed text-left">
              How Nexaagen connects Our Institution Network, eligible candidates, and client organizations through structured screening, training, and deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {approachStages.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md p-6 space-y-3 transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#FAF5EB] text-[#854D0E] border border-[#E8DCC4]">
                      {stage.step}
                    </span>
                  </div>
                  <h3 className="text-base font-heading font-bold text-[#1E1B4B]">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed text-left">
                    {stage.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 – OUR VISION & MISSION (EXACT PPT STATEMENTS) */}
      <section className="w-full py-10 sm:py-12 bg-white overflow-hidden">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#2B0548] via-[#3B0764] to-[#531285] p-7 sm:p-9 text-white shadow-xl overflow-hidden space-y-3">
            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 text-[#E5C158] flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#E5C158]">
              OUR VISION
            </div>
            <p className="text-lg sm:text-xl font-heading font-bold leading-snug text-white text-left">
              &ldquo;{companyData.vision}&rdquo;
            </p>
          </div>

          <div className="relative rounded-3xl bg-[#FAF5EB] border border-[#E8DCC4] p-7 sm:p-9 text-[#1E1B4B] shadow-md overflow-hidden space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#3B0764] text-[#F5E7C6] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
              OUR MISSION
            </div>
            <p className="text-lg sm:text-xl font-heading font-bold leading-snug text-[#1E1B4B] text-left">
              &ldquo;{companyData.mission}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5 – OUR CORE VALUES */}
      <section className="w-full py-10 sm:py-12 bg-[#FAF8FC]">
        <div className="container-custom space-y-7">
          <div className="text-left max-w-3xl space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                OUR CORE VALUES
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
              Principles That Guide Every Engagement
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-[#1E1B4B]">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-left">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 – OUR PEOPLE & CONFIGURABLE LEADERSHIP TEAM */}
      <section className="w-full py-10 sm:py-12 bg-white space-y-10">
        <div className="container-custom space-y-6">
          <div className="text-left max-w-3xl space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#D4AF37]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                OUR PEOPLE
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
              People Are at the Heart of Everything We Do.
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed text-left">
              Our approach is built around people, their capabilities and the value they bring to organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {peopleGallery.map((item) => (
              <div
                key={item.title}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md bg-[#1E1B4B]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1633]/90 via-[#0A1633]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                  <div className="text-sm font-bold text-white">{item.title}</div>
                  <div className="text-[11px] text-[#E5C158]">{item.subtitle}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Configurable Leadership Subsection (No invented profiles) */}
          <div className="bg-[#FAF8FC] rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="space-y-1 text-left">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                  LEADERSHIP STRUCTURE
                </div>
                <h3 className="text-xl font-heading font-bold text-[#1E1B4B]">
                  Leadership &amp; Operational Governance
                </h3>
                <p className="text-xs text-slate-600 text-left">
                  Configurable leadership profiles — official names and photographs are published once finalised.
                </p>
              </div>
              <Link
                to="/leadership-teams"
                className="text-xs font-bold text-[#3B0764] hover:text-brand-orange inline-flex items-center self-start sm:self-auto"
              >
                <span>Leadership Overview</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {leadershipSlots.map((slot) => (
                <div
                  key={slot.role}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-3"
                >
                  <div className="w-11 h-11 rounded-full bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1E1B4B]">{slot.role}</div>
                    <div className="text-[11px] font-semibold text-[#C99B3B] mt-0.5">
                      Profile Configurable
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed text-left">
                    {slot.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 – WHY NEXAAGEN */}
      <section className="w-full py-10 sm:py-12 bg-[#FAF5EB]">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#D4AF37]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                  WHY NEXAAGEN
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
                Your Partner in Building a Capable Workforce.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {whyBenefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#E8DCC4] shadow-sm"
                >
                  <ClipboardCheck className="w-5 h-5 text-[#3B0764] flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-[#1E1B4B]">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-[#E8DCC4] aspect-[4/3] bg-white">
              <img
                src={whyNexaagenImg}
                alt="NEXAAGEN Workforce Quality and Safety Coordination"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 – OUR INDUSTRY PRESENCE (8 SECTORS) */}
      <section className="w-full py-10 sm:py-12 bg-white">
        <div className="container-custom space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="text-left space-y-1">
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-[#D4AF37]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#3B0764]">
                  OUR INDUSTRY PRESENCE
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1E1B4B] tracking-tight text-left">
                Sectors We Support
              </h2>
            </div>

            <Link
              to="/sectors"
              className="inline-flex items-center text-xs sm:text-sm font-bold text-[#3B0764] hover:text-brand-orange self-start sm:self-auto"
            >
              <span>View All Sectors</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-3.5">
            {industrySectors.map((sec) => (
              <Link
                key={sec.id}
                to={`/sectors/${sec.id}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-[#1E1B4B]"
              >
                <img
                  src={sec.image}
                  alt={sec.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1633]/90 via-[#0A1633]/25 to-transparent" />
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

      {/* SECTION 9 – FINAL CTA + CONTACT FORM */}
      <section className="w-full py-8 sm:py-10 bg-white">
        <div className="container-custom">
          <div className="rounded-3xl bg-gradient-to-r from-[#2B0548] via-[#3B0764] to-[#531285] p-7 sm:p-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl text-left">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white tracking-tight text-left">
                Let&apos;s Build a Stronger Workforce Together.
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed text-left">
                Whether you are looking for skilled professionals, workforce solutions or facility support, Nexaagen is ready to understand your requirements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs sm:text-sm shadow-lg transition-all whitespace-nowrap"
              >
                <span>Request Workforce</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-all whitespace-nowrap"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactForm
        title="Connect With NEXAAGEN"
        subtitle="Share your workforce or facility support requirements with our Hyderabad team."
      />
    </div>
  );
}
