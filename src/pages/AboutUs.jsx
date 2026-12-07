import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  Award,
  CheckCircle2,
  ArrowRight,
  Building2,
  Sparkles,
  Target,
  Activity,
  FileText,
  BarChart3,
  Phone,
  Mail,
  MapPin,
  Compass,
  Stethoscope,
  Hotel,
  Cpu,
  Layers,
  Wrench,
  Sparkle,
  Clock,
  Eye,
  CheckCircle,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import DocumentationWedgeSection from '../components/sections/DocumentationWedgeSection';
import CompetitiveLandscapeSection from '../components/sections/CompetitiveLandscapeSection';
import { companyData } from '../data/companyData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import SectionTitle from '../components/common/SectionTitle';
import ContactForm from '../components/sections/ContactForm';

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState('all');

  const strategicPillars = [
    {
      id: 'people',
      title: 'People',
      subtitle: 'Capable Teams & Active Supervision',
      icon: Users,
      color: 'from-blue-600 to-indigo-700',
      textColor: 'text-blue-500',
      description: 'Vetted, safety-trained on-site teams led by dedicated supervisors.',
      points: [
        'Site-critical role deployment & induction',
        'Continuous technical training & oversight'
      ]
    },
    {
      id: 'processes',
      title: 'Processes',
      subtitle: 'Structured SOPs & Digital Checklists',
      icon: Layers,
      color: 'from-teal-600 to-cyan-700',
      textColor: 'text-teal-500',
      description: 'Standardised SOPs and digital checklists ensuring multi-site consistency.',
      points: [
        'Site-specific SOPs & task schedules',
        'Digital audit logs & escalation protocols'
      ]
    },
    {
      id: 'assets',
      title: 'Assets',
      subtitle: 'Preventative Care & Statutory Compliance',
      icon: Wrench,
      color: 'from-amber-500 to-orange-600',
      textColor: 'text-amber-500',
      description: 'Safeguarding MEP and plant infrastructure via scheduled PPM.',
      points: [
        'Asset tagging & preventative maintenance',
        'Electrical, HVAC & fire compliance'
      ]
    },
    {
      id: 'performance',
      title: 'Performance',
      subtitle: 'Measurable SLAs & Transparent Review',
      icon: TrendingUp,
      color: 'from-purple-600 to-pink-700',
      textColor: 'text-purple-500',
      description: 'KPI-driven SLA tracking and regular reviews for optimal value.',
      points: [
        'Live KPI dashboards & monthly reporting',
        'Root-cause closure & cost optimisation'
      ]
    }
  ];

  const coreValues = [
    {
      title: 'Integrity',
      desc: 'Doing the right things in the right way — uncompromised honesty and ethical governance in every client partnership.',
      icon: ShieldCheck,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Safety',
      desc: 'Zero-harm mindset with active hazard identification, mandatory PPE, and empowering every colleague with STOP authority.',
      icon: AlertTriangle,
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    },
    {
      title: 'Ownership',
      desc: 'Taking personal responsibility for facility uptime, spotless hygiene, and seamless operational delivery.',
      icon: Target,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      title: 'Professionalism',
      desc: 'Exemplary conduct, immaculate grooming, punctual delivery, and courteous stakeholder communication.',
      icon: Award,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      title: 'Accountability',
      desc: 'Transparent reporting, rigorous SLA tracking, and standing firmly behind our commitments and deliverables.',
      icon: Activity,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50'
    },
    {
      title: 'Quality',
      desc: 'Uncompromising attention to detail across technical maintenance, deep sanitisation, and facility aesthetics.',
      icon: CheckCircle2,
      color: 'text-rose-600',
      bg: 'bg-rose-50'
    },
    {
      title: 'Continuous Improvement',
      desc: 'Adopting modern cleaning technologies, smart IoT diagnostics, and ongoing process innovations to raise standards.',
      icon: TrendingUp,
      color: 'text-teal-600',
      bg: 'bg-teal-50'
    }
  ];

  const moaActivities = [
    {
      num: '01',
      title: 'Integrated Facility Management Services',
      tag: 'Core Offering',
      desc: 'Single-point accountability for engineering, soft services, safety, and administrative operations under unified SLA governance.',
      link: '/services/integrated-facility-management',
      image: 'https://images.unsplash.com/photo-1657524433787-a30cefc92661?auto=format&fit=crop&w=800&q=80',
      badgeColor: 'bg-blue-600',
      bullets: ['Hard & Soft FM integration', 'Single SLA & vendor management', '24/7 helpdesk & escalation']
    },
    {
      num: '02',
      title: 'Pharmaceutical Facility Management',
      tag: 'Life Sciences',
      desc: 'Contamination-free cleanroom environments, cGMP compliance, HVAC differential pressure monitoring, and sterile formulation support.',
      link: '/services/pharmaceutical-facility-management',
      image: '/assets/pharma/pharma-cleanroom-technician.jpg',
      badgeColor: 'bg-teal-600',
      bullets: ['ISO-classified cleanroom upkeep', 'cGMP statutory compliance', 'Airflow & HEPA filter monitoring']
    },
    {
      num: '03',
      title: 'Hospital Facility Management',
      tag: 'Critical Care',
      desc: 'Infection prevention, sterile OT & ICU maintenance, biomedical waste coordination, and 24/7 technical continuity for healthcare campuses.',
      link: '/services/hospital-facility-management',
      image: '/assets/sectors/sector-healthcare.jpg',
      badgeColor: 'bg-[#F58220]',
      bullets: ['NABH-aligned hygiene protocols', 'Medical gas & electrical uptime', 'Biomedical waste management']
    },
    {
      num: '04',
      title: 'Hotel Facility Management',
      tag: 'Luxury Standards',
      desc: 'Pristine 5-star housekeeping, round-the-clock MEP reliability, front-of-house concierge, and guest-experience engineering.',
      link: '/services/hotel-facility-management',
      image: '/assets/hotel/hotel-grand-luxury-lobby.jpg',
      badgeColor: 'bg-purple-600',
      bullets: ['Luxury guest-room upkeep', 'Public area & banquet maintenance', 'Kitchen exhaust & chiller operations']
    },
    {
      num: '05',
      title: 'Industrial and Commercial Facility Management',
      tag: 'Enterprise & Plants',
      desc: 'Integrated management of corporate towers, production facilities, high-bay warehouses, and multi-tenant business parks.',
      link: '/services/industrial-commercial-facility-management',
      image: 'https://images.unsplash.com/photo-1697530152990-2c47d3cf7d7a?auto=format&fit=crop&w=800&q=80',
      badgeColor: 'bg-emerald-600',
      bullets: ['Heavy industrial plant uptime', 'Commercial Grade-A tower FM', 'Zero-Harm HSE governance']
    },
    {
      num: '06',
      title: 'Housekeeping and Technical Maintenance',
      tag: 'Workplace Upkeep',
      desc: 'Daily routine upkeep, mechanized floor scrubbing, high-touch point sanitisation, and first-line technical asset maintenance.',
      link: '/services/housekeeping-technical-maintenance',
      image: '/assets/housekeeping/housekeeping-commercial-cleaner.jpg',
      badgeColor: 'bg-cyan-600',
      bullets: ['Scheduled housekeeping cycles', 'First-line technical response', 'Restroom & consumable management']
    },
    {
      num: '07',
      title: 'HVAC, Electrical and Mechanical Maintenance',
      tag: 'Critical MEP',
      desc: 'Central water-cooled chiller plants, AHUs, LT/HT switchgear, DG sets, pumping cascades, and predictive vibration diagnostics.',
      link: '/services/hvac-electrical-mechanical-maintenance',
      image: 'https://images.unsplash.com/photo-1734067508667-f005bffaf01c?auto=format&fit=crop&w=800&q=80',
      badgeColor: 'bg-blue-700',
      bullets: ['Central chiller & AHU management', 'Electrical substation maintenance', 'Statutory equipment safety audits']
    },
    {
      num: '08',
      title: 'Engineering Services and Project Management',
      tag: 'Capital Projects',
      desc: 'Turnkey plant replacements, energy retrofit projects, workspace fit-outs, and capital equipment modernisation.',
      link: '/services/engineering-services-project-management',
      image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80',
      badgeColor: 'bg-emerald-700',
      bullets: ['Turnkey MEP capital works', 'Decarbonisation retrofits', 'PMO & vendor supervision']
    },
    {
      num: '09',
      title: 'Cleaning, Sanitisation and Hygiene Services',
      tag: 'Hygiene Science',
      desc: 'Clinical disinfection regimes, autonomous robotic scrubbers, high-rise external façade glazing cleaning, and deep sanitisation.',
      link: '/services/cleaning-sanitisation-hygiene',
      image: 'https://images.unsplash.com/photo-1733758036781-91f32a366982?auto=format&fit=crop&w=800&q=80',
      badgeColor: 'bg-[#F58220]',
      bullets: ['Deep disinfection programmes', 'Specialized floor care & polishing', 'Façade & external access cleaning']
    },
    {
      num: '10',
      title: 'Consultancy and Facility Operations Management',
      tag: 'Advisory & Audits',
      desc: 'Facility operational due diligence, ESG carbon reduction roadmaps, CAFM PropTech integration, and transition management.',
      link: '/services/consultancy-facility-operations',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      badgeColor: 'bg-purple-700',
      bullets: ['Operational due diligence & SOPs', 'ESG & energy efficiency roadmaps', 'Transition & vendor governance']
    }
  ];

  const deliverySteps = [
    {
      step: '01',
      name: 'ASSESS',
      title: 'Site Survey & Operational Gap Review',
      desc: 'Thorough on-site evaluation of facility infrastructure, current vendor scopes, operational gaps, and statutory compliance status.',
      deliverables: ['Baseline audit report', 'Asset condition survey', 'Compliance gap analysis'],
      badgeColor: 'bg-blue-600'
    },
    {
      step: '02',
      name: 'PLAN',
      title: 'Resources, SOPs & Governance Design',
      desc: 'Developing tailored manpower deployment models, site-specific SOPs, maintenance calendars, SLA matrices, and consumable budgets.',
      deliverables: ['Customized SOP manuals', 'Manpower allocation plan', 'PPM maintenance calendar'],
      badgeColor: 'bg-teal-600'
    },
    {
      step: '03',
      name: 'MOBILISE',
      title: 'Team Induction & Tooling Readiness',
      desc: 'Seamless transition management including staff site-induction, safety training, tooling deployment, and digital system integration.',
      deliverables: ['Induction completion sign-off', 'PPE & machine readiness', 'Helpdesk system setup'],
      badgeColor: 'bg-amber-500'
    },
    {
      step: '04',
      name: 'DELIVER',
      title: 'SLA-Governed Daily Operations',
      desc: 'Executing round-the-clock facility operations with active supervisory oversight, daily checklists, and real-time response.',
      deliverables: ['Daily inspection logs', '24/7 escalation response', 'Consumable inventory control'],
      badgeColor: 'bg-purple-600'
    },
    {
      step: '05',
      name: 'REVIEW',
      title: 'KPI Reporting & Continuous Optimisation',
      desc: 'Structured monthly governance meetings, transparent KPI reporting, cost-saving initiatives, and process enhancements.',
      deliverables: ['Monthly executive report', 'SLA compliance scorecard', 'Continuous improvement roadmap'],
      badgeColor: 'bg-emerald-600'
    }
  ];

  return (
    <div className="w-full flex flex-col flex-1 bg-[#FDF8EC]">
      <Breadcrumbs items={[{ label: 'About Us' }]} />

      {/* ULTRA-PREMIUM EXECUTIVE HERO SECTION (Equal to Navbar Width) */}
      <section className="w-full py-2 sm:py-3.5 bg-transparent overflow-hidden">
        <div className="container-custom">
          <div className="relative w-full rounded-2xl sm:rounded-[28px] lg:rounded-[36px] overflow-hidden bg-[#3B0764] bg-gradient-to-br from-[#3B0764] via-[#240046] to-[#3B0764] text-[#FDF8EC] p-6 sm:p-10 lg:p-12 shadow-xl">
            {/* Subtle Ambient Lighting Accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 w-full space-y-6 sm:space-y-8">
              
              {/* Header Row: Official Logo + Corporate Profile Badge */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center">
                  <img
                    src="/assets/logo/nexaagen-logo-banner.jpg"
                    alt="Nexaagen Integrated Facility Management"
                    className="h-16 sm:h-20 md:h-24 w-auto aspect-[3/1] object-cover rounded-2xl shadow-2xl ring-1 ring-purple-400/35 backdrop-blur-md"
                  />
                </div>
                <span className="inline-block px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-heading font-extrabold tracking-widest text-[#F5E7C6] bg-[#D4AF37]/15 border border-[#D4AF37]/30 uppercase">
                  Corporate Profile | Core Business Activities
                </span>
              </div>

              {/* Title & Tagline */}
              <div className="space-y-2 max-w-4xl text-left">
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-black tracking-tight leading-[1.15] text-[#FDF8EC]">
                  Nexaagen Integrated Facility Management Services Private Limited
                </h1>
                <p className="text-base sm:text-xl font-heading font-bold text-[#F3E2B8] tracking-wider uppercase">
                  SMARTER SPACES. SEAMLESS OPERATIONS.
                </p>
                <p className="text-xs sm:text-sm lg:text-base text-[#F3EAF3] font-normal leading-relaxed pt-1">
                  An integrated facility management partner for specialized and everyday operating environments, delivering safe, efficient, and dependable operations across corporate, healthcare, pharmaceutical, hospitality, and industrial sectors.
                </p>
              </div>

              {/* Executive Stats Pills Grid (Spanning full width equal to navbar) */}
              <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full text-left">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <span className="text-2xl sm:text-3xl font-black text-[#F58220] block">04</span>
                  <span className="text-xs text-slate-300 font-medium">Strategic Pillars</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <span className="text-2xl sm:text-3xl font-black text-[#00A3E0] block">05</span>
                  <span className="text-xs text-slate-300 font-medium">Delivery Stages</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <span className="text-2xl sm:text-3xl font-black text-emerald-400 block">07</span>
                  <span className="text-xs text-slate-300 font-medium">Core Values</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <span className="text-2xl sm:text-3xl font-black text-purple-400 block">10</span>
                  <span className="text-xs text-slate-300 font-medium">MOA Activities</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#strategic-pillars"
                  className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#FF5722] to-[#D8232A] hover:shadow-lg hover:shadow-orange-500/30 transition-all"
                >
                  Explore Operating Model
                </a>
                <a
                  href="#capabilities"
                  className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
                >
                  Core Activities (10 Objects)
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: COMPANY OVERVIEW & 4 STRATEGIC PILLARS */}
      <section id="strategic-pillars" className="py-8 sm:py-12 bg-slate-50">
        <div className="container-custom">
          
          <div className="max-w-3xl mb-8 sm:mb-10 text-left">
            <span className="text-xs font-heading font-extrabold tracking-widest text-[#0066CC] uppercase block mb-1.5">
              Our Operating Philosophy
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-black text-[#0B1B3D] tracking-tight">
              Company Overview & Strategic Pillars
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Coordinating capable people, standardised processes, resilient assets, and transparent SLA performance.
            </p>
          </div>

          {/* 4 Pillars Compact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {strategicPillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.id}
                  className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    {/* Pillar Icon & Index */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${pillar.color} text-white flex items-center justify-center shadow-md`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-heading font-extrabold text-slate-400 tracking-widest">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-lg sm:text-xl font-heading font-black text-[#0B1B3D] group-hover:text-brand-orange transition-colors mb-0.5">
                      {pillar.title}
                    </h3>
                    <p className={`text-[11px] font-semibold ${pillar.textColor} mb-2.5`}>
                      {pillar.subtitle}
                    </p>

                    {/* Concise Description */}
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {pillar.description}
                    </p>

                    {/* Compact Bullet Points */}
                    <ul className="space-y-1.5 pt-3 border-t border-slate-100">
                      {pillar.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start text-[11.5px] text-slate-700 leading-snug">
                          <CheckCircle className={`w-3.5 h-3.5 ${pillar.textColor} mr-2 flex-shrink-0 mt-0.5`} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 2: VISION, MISSION & VALUES SHOWCASE */}
      <section className="py-10 sm:py-14 bg-[#FDF8EC]">
        <div className="container-custom">
          
          <div className="w-full mb-8 sm:mb-10 text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#3B0764] tracking-tight">
              Vision, mission &amp; values
            </h2>
            <p className="text-sm sm:text-base text-[#4C2A69] mt-2 leading-relaxed">
              A service culture built on reliability, accountability and continuous improvement.
            </p>
          </div>

          {/* Vision, Mission & Core Values 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {/* Vision Card */}
            <div className="card-fx group rounded-2xl p-6 sm:p-7 bg-[#F3EAF3] hover:bg-[#FAF5FC] shadow-sm hover:shadow-lg transition-all duration-300 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3B0764] to-[#240046] text-[#D4AF37] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-sm sm:text-base font-heading font-extrabold tracking-wider text-[#3B0764] uppercase">
                VISION
              </h3>
              <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed">
                To become a trusted integrated facility management and engineering services partner across key industry sectors.
              </p>
            </div>

            {/* Mission Card */}
            <div className="card-fx group rounded-2xl p-6 sm:p-7 bg-[#F3EAF3] hover:bg-[#FAF5FC] shadow-sm hover:shadow-lg transition-all duration-300 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3B0764] to-[#240046] text-[#D4AF37] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-sm sm:text-base font-heading font-extrabold tracking-wider text-[#3B0764] uppercase">
                MISSION
              </h3>
              <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed">
                To deliver safe, efficient and dependable facility operations through skilled teams, structured processes and responsive management.
              </p>
            </div>

            {/* Core Values Card */}
            <div className="card-fx group rounded-2xl p-6 sm:p-7 bg-[#F3EAF3] hover:bg-[#FAF5FC] shadow-sm hover:shadow-lg transition-all duration-300 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3B0764] to-[#240046] text-[#D4AF37] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm sm:text-base font-heading font-extrabold tracking-wider text-[#3B0764] uppercase">
                CORE VALUES
              </h3>
              <div className="space-y-1.5 text-xs sm:text-sm text-[#4C2A69] font-medium leading-relaxed">
                <p>Integrity • Safety • Ownership</p>
                <p>Customer focus • Accountability</p>
                <p>Quality • Continuous improvement</p>
              </div>
            </div>
          </div>

          {/* Core Values 7-Card Continuous Scrolling Marquee */}
          <div>
            <div className="w-full text-left mb-6">
              <span className="text-xs font-heading font-bold text-[#F58220] tracking-wider uppercase">
                THE 7 FOUNDATIONAL PILLARS
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-[#0B1B3D] mt-1">
                Our Core Values
              </h3>
            </div>

            <div className="relative w-full overflow-hidden py-3">
              {/* Soft Left & Right Edge Fade Masks */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10" />

              <div className="animate-marquee flex items-stretch gap-5 sm:gap-6">
                {[...coreValues, ...coreValues].map((val, idx) => {
                  const IconComp = val.icon;
                  return (
                    <div
                      key={`${val.title}-${idx}`}
                      className="w-[260px] sm:w-[290px] flex-shrink-0 p-5 sm:p-6 rounded-2xl bg-slate-50/90 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-lg group hover:-translate-y-1 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3.5">
                          <div className={`w-10 h-10 rounded-xl ${val.bg} ${val.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            <IconComp className="w-5 h-5" />
                          </div>
                          <span className="text-[11px] font-heading font-extrabold text-slate-300 tracking-wider">
                            0{(idx % coreValues.length) + 1}
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-heading font-bold text-[#0B1B3D] group-hover:text-brand-orange transition-colors mb-1.5">
                          {val.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {val.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* STRATEGIC SECTOR ROLLOUT WEDGE */}
      <DocumentationWedgeSection />

      {/* COMPETITIVE LANDSCAPE & POSITIONING */}
      <CompetitiveLandscapeSection />

      {/* SECTION 3: CORE MOA BUSINESS ACTIVITIES */}
      <section id="capabilities" className="py-16 sm:py-24 bg-slate-50">
        <div className="container-custom">
          
          <div className="max-w-3xl mb-12 sm:mb-14 text-left">
            <span className="text-xs font-heading font-extrabold tracking-widest text-[#0066CC] uppercase block mb-2">
              Comprehensive Service Matrix
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-[#0B1B3D] tracking-tight">
              MOA Business Activities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Core business streams for NEXAAGEN in its Memorandum of Association, spanning specialized and everyday facility operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {moaActivities.map((act, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1.5"
              >
                {/* Real High-Resolution Photography with Tag & Number */}
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={act.image}
                    alt={act.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/80 via-transparent to-transparent" />
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-heading font-black uppercase tracking-wider text-white ${act.badgeColor} shadow-md border border-white/20`}>
                    {act.num} • {act.tag}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-1.5">
                      <span className="text-xs font-mono font-black text-slate-400">OBJECT {act.num}</span>
                    </div>
                    <h3 className="text-xl font-heading font-bold text-[#0B1B3D] group-hover:text-brand-orange transition-colors">
                      {act.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {act.desc}
                    </p>

                    {/* Feature Bullets */}
                    <ul className="mt-4 space-y-2 pt-4 border-t border-slate-100">
                      {act.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-center text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mr-2 flex-shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Explore Link */}
                  <Link
                    to={act.link}
                    className="inline-flex items-center text-xs font-bold text-brand-orange hover:text-orange-700 transition-colors pt-2 group-hover:translate-x-1"
                  >
                    <span>Explore Solutions</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: SERVICE DELIVERY FRAMEWORK (5-STAGE OPERATIONAL TIMELINE) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container-custom">
          
          <div className="max-w-3xl mb-12 sm:mb-14 text-left">
            <span className="text-xs font-heading font-extrabold tracking-widest text-[#0066CC] uppercase block mb-2">
              Operational Rigour
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-[#0B1B3D] tracking-tight">
              Service Delivery Framework
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              A structured operating cycle from initial site assessment through ongoing SLA performance review and continuous optimization.
            </p>
          </div>

          {/* Horizontal 5-Step Process Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {deliverySteps.map((st, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-brand-navy/30 transition-all shadow-sm flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`w-10 h-10 rounded-xl ${st.badgeColor} text-white font-black text-sm flex items-center justify-center shadow-md`}>
                      {st.step}
                    </span>
                    <span className="text-xs font-heading font-black text-[#0B1B3D] tracking-widest uppercase">
                      {st.name}
                    </span>
                  </div>

                  <h3 className="text-base font-heading font-bold text-[#0B1B3D] mb-2 leading-snug">
                    {st.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {st.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/60">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1.5">
                    {st.deliverables.map((deliv, dIdx) => (
                      <li key={dIdx} className="text-[11px] text-slate-700 flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-2" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-5 rounded-2xl bg-blue-50/60 border border-blue-200/60 text-left w-full">
            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
              <strong>Note:</strong> Service levels, staffing, deliverables, and reporting frequency will be finalized in the client-specific scope of work.
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 5: PEOPLE, SAFETY & SERVICE QUALITY */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="container-custom">
          
          <div className="w-full mb-10 sm:mb-12 text-left">
            <span className="text-xs font-heading font-extrabold tracking-widest text-[#0066CC] uppercase block mb-2">
              Operational Assurance
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-[#0B1B3D] tracking-tight">
              People, Safety & Service Quality
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Consistent service depends on capable teams, safe work practices, and active daily supervision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: People & Training */}
            <div className="bg-white rounded-3xl p-8 border-l-4 border-l-[#0066CC] border border-slate-200/80 shadow-md flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0066CC] flex items-center justify-center font-bold">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#0B1B3D]">
                  People & Training
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Structured manpower deployment models combined with regular upskilling and frontline supervision.
                </p>
                <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#0066CC] mr-2 flex-shrink-0" /> Role-based deployment</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#0066CC] mr-2 flex-shrink-0" /> Site induction and orientation</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#0066CC] mr-2 flex-shrink-0" /> Task-specific technical training</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#0066CC] mr-2 flex-shrink-0" /> Active supervisor oversight</li>
                </ul>
              </div>
            </div>

            {/* Card 2: Safety & Compliance */}
            <div className="bg-white rounded-3xl p-8 border-l-4 border-l-[#F58220] border border-slate-200/80 shadow-md flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#F58220] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#0B1B3D]">
                  Safety & Compliance
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Zero-harm safety culture backed by statutory adherence, mandatory PPE, and clear escalation protocols.
                </p>
                <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#F58220] mr-2 flex-shrink-0" /> Risk awareness & safe work methods</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#F58220] mr-2 flex-shrink-0" /> Full PPE protocols as applicable</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#F58220] mr-2 flex-shrink-0" /> Structured incident escalation</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#F58220] mr-2 flex-shrink-0" /> Client-site rules and work permits</li>
                </ul>
              </div>
            </div>

            {/* Card 3: Quality & Reporting */}
            <div className="bg-white rounded-3xl p-8 border-l-4 border-l-[#2E9B63] border border-slate-200/80 shadow-md flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#2E9B63] flex items-center justify-center font-bold">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#0B1B3D]">
                  Quality & Reporting
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Transparent service auditing, daily checklists, digital records, and proactive corrective follow-up.
                </p>
                <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#2E9B63] mr-2 flex-shrink-0" /> Daily checklists and inspections</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#2E9B63] mr-2 flex-shrink-0" /> Complaint tracking and swift closure</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#2E9B63] mr-2 flex-shrink-0" /> Comprehensive maintenance records</li>
                  <li className="flex items-center"><CheckCircle2 className="w-4 h-4 text-[#2E9B63] mr-2 flex-shrink-0" /> Corrective-action follow-up</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 6: EXECUTIVE LEADERSHIP */}
      <section id="leadership" className="py-16 sm:py-24 bg-white">
        <div className="container-custom">
          <SectionTitle
            badge="Executive Leadership"
            title="Guided by Decades of Industry Experience"
            subtitle="Our executive team brings together deep technical engineering acumen, multinational operations mastery, and rigorous corporate governance."
            align="left"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyData.leadership.map((leader, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 transition-all duration-300 flex flex-col group hover:-translate-y-1"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/80 via-transparent to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-heading font-bold text-[#0B1B3D] group-hover:text-brand-orange transition-colors">
                      {leader.name}
                    </h3>
                    <span className="text-xs font-semibold text-brand-orange block mb-2">
                      {leader.title}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {leader.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CORPORATE ENGAGEMENT & CONTACT SUMMARY */}
      <section className="py-16 sm:py-20 bg-[#3B0764] bg-gradient-to-br from-[#3B0764] via-[#240046] to-[#3B0764] text-[#FDF8EC]">
        <div className="container-custom">
          <div className="rounded-3xl p-8 sm:p-14 bg-white/5 border border-white/10 backdrop-blur-md">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Title & Mission */}
              <div className="lg:col-span-7 space-y-4">
                <img
                  src="/assets/logo/nexaagen-logo-banner.jpg"
                  alt="Nexaagen Integrated Facility Management"
                  className="h-16 sm:h-20 w-auto aspect-[3/1] object-cover rounded-2xl shadow-xl ring-1 ring-purple-400/30 mb-3"
                />
                <h2 className="text-3xl sm:text-4xl font-heading font-black tracking-tight text-white leading-tight">
                  Building Better Facility Experiences.
                </h2>
                <p className="text-sm sm:text-base text-[#F3E2B8] font-heading font-bold uppercase tracking-wider">
                  NEXAAGEN INTEGRATED FACILITY MANAGEMENT SERVICES PRIVATE LIMITED
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  Business activities cover integrated facility management, sector-specific operations, housekeeping, technical maintenance, engineering, project management, hygiene services and consultancy.
                </p>
              </div>

              {/* Right Column: Direct Contact Details Box */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white/10 border border-white/15 space-y-4">
                <span className="text-xs font-heading font-extrabold tracking-widest text-[#F58220] uppercase block">
                  CONTACT DETAILS
                </span>
                
                <div className="space-y-3 text-xs sm:text-sm text-slate-200">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>+91 99 88 33 1575</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-[#00A3E0] flex-shrink-0" />
                    <span>nexaagen@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>Hyderabad, Telangana</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center font-bold text-white px-6 py-3 rounded-full text-xs sm:text-sm bg-gradient-to-r from-[#FF5722] to-[#D8232A] hover:shadow-lg transition-all"
                  >
                    <span>Request Operational Consultation</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Interactive Contact Form */}
      <ContactForm
        title="Partner With NEXAAGEN"
        subtitle="Discover how our structured operating cycle and dedicated technical teams can elevate your facility performance."
      />
    </div>
  );
}
