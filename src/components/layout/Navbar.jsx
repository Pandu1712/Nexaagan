import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Search,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Wrench,
  Droplets,
  Bug,
  Cloud,
  Bell,
  Sprout,
  Cpu,
  Leaf,
  Users,
  Newspaper,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  FileText,
  HeartHandshake,
  GraduationCap,
  ClipboardCheck,
  Briefcase,
  Eye,
  Heart,
  Files,
  Trophy,
  Flag,
  MapPin,
  Compass,
  History,
  Layers,
  Globe,
  Award,
  Contact
} from 'lucide-react';
import TopBar from './TopBar';
import NavbarSearch from './NavbarSearch';
import { sectorsData } from '../../data/sectorsData';
import { servicesData } from '../../data/servicesData';
import ourServicesFeatureImg from '../../assets/hero/hero-slide-1.jpg';
import esgFeatureImg from '../../assets/esg/esg-solar-installation.jpg';
import aboutUsFeatureImg from '../../assets/sectors/sector-commercial.jpg';

export default function Navbar({ showTopBar = true }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const navRef = useRef(null);
  const [navHeight, setNavHeight] = useState(showTopBar ? 116 : 80);

  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Measure initial nav height for natural document spacer
  useEffect(() => {
    const measureHeight = () => {
      if (navRef.current) {
        setNavHeight(navRef.current.offsetHeight || (showTopBar ? 116 : 80));
      }
    };
    measureHeight();
    const timeout = setTimeout(measureHeight, 100);
    window.addEventListener('resize', measureHeight);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', measureHeight);
    };
  }, [showTopBar]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileSubmenu(null);
  }, [location.pathname]);

  // Close desktop dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveDropdown(null);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const sectorDropdownDescriptions = {
    'data-centres': 'Supporting mission-critical server halls with 24/7 technical and hygiene teams.',
    aviation: 'Supporting airport and aviation environments.',
    healthcare: 'Supporting healthcare environments with reliable workforce and operational solutions.',
    commercial: 'Supporting corporate offices and business parks with workplace and facility teams.',
    manufacturing: 'Supporting factories and industrial operations with skilled workforce and facility services.',
    education: 'Supporting schools, colleges and educational institutions.',
    retail: 'Supporting shopping malls and retail spaces with high-traffic facility care.',
    hospitality: 'Supporting hotels, resorts and guest venues with hospitality and housekeeping staff.',
  };

  const navItemClass = ({ isActive }) =>
    `inline-flex items-center whitespace-nowrap text-[13px] xl:text-sm font-semibold tracking-wide transition-colors duration-200 py-2 relative after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#F3E2B8] after:to-[#D4AF37] after:origin-left after:transition-transform after:duration-300 ${isActive
      ? 'text-[#E5C158] after:scale-x-100'
      : 'text-white/80 hover:text-white after:scale-x-0 hover:after:scale-x-100'
    }`;

  return (
    <>
      {/* 100% BULLETPROOF FIXED NAVBAR: Stays pinned to the top on every browser and scroll position */}
      <div
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300"
      >
        {/* Secondary Top Contact Bar (Smoothly collapses on scroll to maximize viewport) */}
        {showTopBar && (
          <div
            className={`transition-all duration-300 overflow-hidden ${isScrolled ? 'max-h-0 opacity-0' : 'max-h-14 opacity-100'
              }`}
          >
            <TopBar />
          </div>
        )}

        {/* Main Navigation Header */}
        <header
          className={`relative w-full transition-all duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-[#D4AF37]/60 after:to-transparent ${isScrolled
            ? 'bg-[#0B0414]/90 backdrop-blur-xl shadow-[0_10px_40px_-12px_rgba(0,0,0,0.7)] py-1.5'
            : 'bg-[#0B0414] py-2.5'
            }`}
        >
          <div className="w-full">
            <div className="container-custom flex items-center justify-between gap-4">
              {/* Official Brand Logo */}
              <Link to="/" className="flex items-center group flex-shrink-0" title="Nexaagen Integrated Facility Management">
                <img
                  src="/assets/logo/nexaagen-logo-banner.jpg"
                  alt="Nexaagen Integrated Facility Management"
                  className="h-14 sm:h-14 md:h-16 lg:h-[68px] xl:h-[76px] w-auto aspect-[3/1] object-cover rounded-xl ring-1 ring-[#D4AF37]/35 shadow-[0_6px_24px_-6px_rgba(212,175,55,0.35)] group-hover:ring-[#D4AF37]/70 group-hover:scale-[1.03] transition-all duration-200"
                />
              </Link>

              {/* Desktop Navigation (Responsive spacing for 1024px - 1920px) */}
              <nav className="hidden lg:flex items-center space-x-4 xl:space-x-7">
                {/* Our Sectors Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('sectors')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={`flex items-center whitespace-nowrap text-[13px] xl:text-sm font-semibold tracking-wide py-2 transition-colors relative after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#F3E2B8] after:to-[#D4AF37] after:origin-left after:transition-transform after:duration-300 ${location.pathname.startsWith('/sectors')
                      ? 'text-[#E5C158] after:scale-x-100'
                      : 'text-white/80 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                      }`}
                  >
                    <span>Our Sectors</span>
                    <ChevronDown
                      className={`ml-1 w-4 h-4 transition-transform duration-200 ${activeDropdown === 'sectors' ? 'rotate-180 text-[#E5C158]' : 'text-white/45'
                        }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {activeDropdown === 'sectors' && (
                    <div className="absolute top-full -left-16 w-[600px] pt-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="bg-white rounded-2xl shadow-dropdown border border-slate-200/80 p-5 overflow-hidden">
                        <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-slate-100 mb-3.5">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Building2 className="w-4 h-4 text-brand-orange flex-shrink-0" />
                              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                                OUR SECTORS &mdash; WHERE WE WORK
                              </span>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-orange/10 text-brand-orange border border-brand-orange/20">
                                Industries
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-brand-navy/80 text-left">
                              Healthcare, Manufacturing, Aviation, Education, Retail, Hospitality &amp; more.
                            </p>
                            <p className="text-[11px] text-slate-500 leading-relaxed text-left">
                              Explore the industries and business sectors where Nexaagen delivers specialized workforce and operational solutions.
                            </p>
                          </div>
                          <Link
                            to="/sectors"
                            onClick={() => setActiveDropdown(null)}
                            className="text-xs font-semibold text-brand-orange hover:text-brand-orange-hover flex items-center group/all whitespace-nowrap flex-shrink-0 mt-0.5"
                          >
                            <span>View All Sectors</span>
                            <ArrowRight className="w-3 h-3 ml-1 group-hover/all:translate-x-0.5 transition-transform" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {sectorsData.map((sector) => (
                            <Link
                              key={sector.id}
                              to={`/sectors/${sector.id}`}
                              onClick={() => setActiveDropdown(null)}
                              className="p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 transition-all flex items-start space-x-2.5 group"
                            >
                              <div className="w-2 h-2 rounded-full bg-brand-orange mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform" />
                              <div className="min-w-0">
                                <div className="text-sm font-semibold text-brand-navy group-hover:text-brand-orange transition-colors leading-snug">
                                  {sector.shortTitle || sector.title}
                                </div>
                                <p className="text-[11px] text-slate-500 leading-snug mt-0.5 line-clamp-2 text-left">
                                  {sectorDropdownDescriptions[sector.id] || sector.tagline}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Our Services Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('services')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={`flex items-center whitespace-nowrap text-[13px] xl:text-sm font-semibold tracking-wide py-2 transition-colors relative after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#F3E2B8] after:to-[#D4AF37] after:origin-left after:transition-transform after:duration-300 ${location.pathname.startsWith('/services')
                      ? 'text-[#E5C158] after:scale-x-100'
                      : 'text-white/80 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                      }`}
                  >
                    <span>Our Services</span>
                    <ChevronDown
                      className={`ml-1 w-4 h-4 transition-transform duration-200 ${activeDropdown === 'services' ? 'rotate-180 text-[#E5C158]' : 'text-white/45'
                        }`}
                    />
                  </button>

                  {/* Services Dropdown Menu - Signature Mega-Menu */}
                  {activeDropdown === 'services' && (
                    <div className="absolute top-full -left-52 xl:-left-32 w-[860px] xl:w-[940px] pt-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="bg-white rounded-3xl shadow-dropdown border border-slate-100 p-6 overflow-hidden">
                        <div className="flex items-stretch gap-6">
                          {/* Left Feature Card (with photo of FM & Engineering team & Our Services callout) */}
                          <Link
                            to="/services"
                            onClick={() => setActiveDropdown(null)}
                            className="w-[260px] flex-shrink-0 bg-gradient-to-br from-[#0B1B3D] via-[#13264F] to-[#1D3566] rounded-2xl overflow-hidden border border-[#0B1B3D]/20 flex flex-col justify-between group shadow-lg hover:shadow-xl transition-all"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden">
                              <img
                                src={ourServicesFeatureImg}
                                alt="Our Services - NEXAAGEN Integrated Facility Management"
                                className="w-full h-full object-cover object-[70%_25%] group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="p-4 bg-white/95 backdrop-blur-sm -mt-3 rounded-2xl relative shadow-md border border-slate-100/90 mx-2 mb-2">
                              <div className="flex items-center justify-between">
                                <h4 className="text-base font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
                                  Our Services
                                </h4>
                                <div className="w-7 h-7 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                  <ArrowUpRight className="w-4 h-4" />
                                </div>
                              </div>
                              <p className="text-xs text-slate-500 leading-snug mt-1.5">
                                Explore all 10 specialized facility management and technical engineering practices.
                              </p>
                            </div>
                          </Link>

                          {/* Right Area (Header + 2 Columns of Services) */}
                          <div className="flex-1 flex flex-col justify-center">
                            {/* Highlighted Top Heading (Clear WHAT WE DO distinction) */}
                            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#F4F7FB] via-[#F8FAFC] to-[#FFFFFF] border border-slate-200/80 border-l-4 border-l-brand-orange mb-2.5">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <h4 className="text-sm sm:text-base font-heading font-extrabold uppercase tracking-wide text-brand-navy">
                                  OUR SERVICES &mdash; WHAT WE DO
                                </h4>
                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-navy text-white">
                                  Solutions
                                </span>
                              </div>
                              <p className="text-xs font-semibold text-brand-navy/80 mt-0.5 text-left">
                                Facility Management, Housekeeping, HVAC, Engineering, Cleaning &amp; more.
                              </p>
                              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed text-left">
                                Discover the professional services Nexaagen provides to support facilities, people and day-to-day business operations.
                              </p>
                            </div>

                            <div className="h-px bg-slate-100 my-1.5" />

                            {/* 2-Column Services Grid (5 services in Column 1, 5 in Column 2) */}
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-1">
                              {/* Column 1 */}
                              <div className="space-y-1">
                                <Link
                                  to="/services/integrated-facility-management"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <Building2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">Integrated Facility Management Services</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">Single-contract workforce, maintenance, and daily site operations.</span>
                                  </div>
                                </Link>

                                <Link
                                  to="/services/pharmaceutical-facility-management"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <ShieldCheck className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">Pharmaceutical Facility Management</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">cGMP cleanroom teams and validated pharma plant support.</span>
                                  </div>
                                </Link>

                                <Link
                                  to="/services/hospital-facility-management"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <HeartHandshake className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">Hospital Facility Management</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">Clinical housekeeping, ward support, and 24/7 utility care.</span>
                                  </div>
                                </Link>

                                <Link
                                  to="/services/hotel-facility-management"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <Bell className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">Hotel Facility Management</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">Trained bellboys, room attendants, and 5-star engineering teams.</span>
                                  </div>
                                </Link>

                                <Link
                                  to="/services/industrial-commercial-facility-management"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <Layers className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">Industrial and Commercial Facility Management</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">Reliable technical, hygiene, and site teams for factories and offices.</span>
                                  </div>
                                </Link>
                              </div>

                              {/* Column 2 */}
                              <div className="space-y-1">
                                <Link
                                  to="/services/housekeeping-technical-maintenance"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">Housekeeping and Technical Maintenance</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">Daily facility upkeep paired with preventive MEP maintenance.</span>
                                  </div>
                                </Link>

                                <Link
                                  to="/services/hvac-electrical-mechanical-maintenance"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <Wrench className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">HVAC, Electrical and Mechanical Maintenance</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">Certified technicians keeping chillers, power, and plants running.</span>
                                  </div>
                                </Link>

                                <Link
                                  to="/services/engineering-services-project-management"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <ClipboardCheck className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">Engineering Services and Project Management</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">Turnkey MEP upgrades, retrofits, and facility project delivery.</span>
                                  </div>
                                </Link>

                                <Link
                                  to="/services/cleaning-sanitisation-hygiene"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <Droplets className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">Cleaning, Sanitisation and Hygiene Services</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">Deep disinfection, specialist sanitisation, and janitorial care.</span>
                                  </div>
                                </Link>

                                <Link
                                  to="/services/consultancy-facility-operations"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-start space-x-2.5 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 text-slate-700 hover:text-brand-orange transition-all group"
                                >
                                  <FileText className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <div>
                                    <span className="block text-xs font-semibold text-brand-navy group-hover:text-brand-orange leading-tight">Consultancy and Facility Operations Management</span>
                                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">Operational audits, SOP design, and compliance advisory.</span>
                                  </div>
                                </Link>
                              </div>
                            </div>

                            {/* Bottom Link: A-Z of Places We Service */}
                            <div className="pt-2 mt-1 border-t border-slate-100 flex items-center justify-between">
                              <Link
                                to="/a-z-of-spaces-and-places"
                                onClick={() => setActiveDropdown(null)}
                                className="inline-flex items-center text-xs font-semibold text-brand-orange hover:underline"
                              >
                                <span>A-Z of Places We Service →</span>
                              </Link>
                              <Link
                                to="/services"
                                onClick={() => setActiveDropdown(null)}
                                className="inline-flex items-center text-xs font-bold text-brand-navy hover:text-brand-orange"
                              >
                                <span>View All 10 Services →</span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Technology */}
                <NavLink to="/technology" className={navItemClass}>
                  <span>Technology</span>
                </NavLink>

                {/* ESG Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('esg')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <NavLink
                    to="/esg"
                    className={`flex items-center whitespace-nowrap text-[13px] xl:text-sm font-semibold tracking-wide py-2 transition-colors relative after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#F3E2B8] after:to-[#D4AF37] after:origin-left after:transition-transform after:duration-300 ${location.pathname === '/esg'
                      ? 'text-[#E5C158] after:scale-x-100'
                      : 'text-white/80 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                      }`}
                  >
                    <span>ESG</span>
                    <ChevronDown
                      className={`ml-1 w-4 h-4 transition-transform duration-200 ${activeDropdown === 'esg' ? 'rotate-180 text-[#E5C158]' : 'text-white/45'
                        }`}
                    />
                  </NavLink>

                  {activeDropdown === 'esg' && (
                    <div className="absolute top-full -left-72 xl:-left-64 w-[780px] xl:w-[840px] pt-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="bg-white rounded-3xl shadow-dropdown border border-slate-100 p-6 overflow-hidden">
                        <div className="flex items-stretch gap-6">
                          {/* Left Feature Card */}
                          <Link
                            to="/esg"
                            onClick={() => setActiveDropdown(null)}
                            className="w-[260px] flex-shrink-0 bg-gradient-to-br from-[#0B1B3D] via-[#13264F] to-emerald-900 rounded-2xl overflow-hidden border border-[#0B1B3D]/20 flex flex-col justify-between group shadow-lg hover:shadow-xl transition-all"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden">
                              <img
                                src={esgFeatureImg}
                                alt="ESG - NEXAAGEN Environmental, Social and Governance"
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="p-4 bg-white/95 backdrop-blur-sm -mt-3 rounded-2xl relative shadow-md border border-slate-100/90 mx-2 mb-2">
                              <div className="flex items-center justify-between">
                                <h4 className="text-base font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
                                  ESG
                                </h4>
                                <div className="w-7 h-7 rounded-full bg-[#D8232A] text-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                  <ArrowUpRight className="w-4 h-4" />
                                </div>
                              </div>
                              <p className="text-xs text-slate-500 leading-snug mt-1.5">
                                Environmental, Social and Governance (ESG) targets and initiatives align to our vision and mission.
                              </p>
                            </div>
                          </Link>

                          {/* Right Area (Header + 2 Columns of 12 Links) */}
                          <div className="flex-1 flex flex-col justify-center">
                            {/* Highlighted Top Heading */}
                            <div className="p-3 rounded-2xl bg-gradient-to-r from-[#EEF2F9] via-emerald-50/50 to-white border border-slate-200/80 border-l-4 border-l-emerald-600 mb-3">
                              <h4 className="text-lg font-heading font-extrabold text-brand-navy">
                                Doing the right things in the right way - the NEXAAGEN way
                              </h4>
                              <p className="text-xs text-slate-600 mt-1">
                                Our aim is to make a meaningful and lasting impact for people, planet and purpose.
                              </p>
                            </div>

                            <div className="h-px bg-slate-100 my-2" />

                            {/* 2-Column Links Grid */}
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-1">
                              {/* Column 1 */}
                              <div className="space-y-1">
                                <Link
                                  to="/qhse"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <ShieldCheck className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">QHSE</span>
                                </Link>

                                <Link
                                  to="/environmental"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <Leaf className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Environmental</span>
                                </Link>

                                <Link
                                  to="/governance"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <Building2 className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Governance</span>
                                </Link>

                                <Link
                                  to="/modern-slavery-act"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <FileText className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Modern Slavery Statement</span>
                                </Link>

                                <Link
                                  to="/esg/diversity-equality-and-inclusion"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname.startsWith('/esg/diversity') ? 'text-brand-orange bg-orange-50/50' : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <HeartHandshake className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Diversity, Equity and Inclusion</span>
                                </Link>

                                <Link
                                  to="/apprenticeships-funded-learning"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <GraduationCap className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Apprenticeships & Funded Learning</span>
                                </Link>
                              </div>

                              {/* Column 2 */}
                              <div className="space-y-1">
                                <Link
                                  to="/code-of-conduct"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <ClipboardCheck className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Code of Conduct</span>
                                </Link>

                                <Link
                                  to="/social"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <Users className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Social</span>
                                </Link>

                                <Link
                                  to="/policies"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <Files className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Policies Library</span>
                                </Link>

                                <Link
                                  to="/about/foundation"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname.includes('foundation')
                                      ? 'text-brand-orange bg-orange-50/50'
                                      : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <Heart className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">NEXAAGEN Foundation</span>
                                </Link>

                                <Link
                                  to="/people-into-work"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <Briefcase className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">People into Work</span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* About Us Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('about')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <NavLink
                    to="/about"
                    className={`flex items-center whitespace-nowrap text-[13px] xl:text-sm font-semibold tracking-wide py-2 transition-colors relative after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#F3E2B8] after:to-[#D4AF37] after:origin-left after:transition-transform after:duration-300 ${location.pathname === '/about' || location.pathname === '/vision-mission' || location.pathname === '/our-colleagues' || location.pathname === '/our-frontline-colleagues' || location.pathname === '/leadership-teams' || location.pathname === '/leadership' || location.pathname === '/true-values' || location.pathname === '/values' || location.pathname === '/awards-recognition' || location.pathname === '/awards' || location.pathname === '/service-awards' || location.pathname === '/careers' || location.pathname === '/jobs' || location.pathname === '/india-office-locations' || location.pathname === '/office-locations' || location.pathname === '/history-and-heritage' || location.pathname === '/history' || location.pathname.startsWith('/about')
                      ? 'text-[#E5C158] after:scale-x-100'
                      : 'text-white/80 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                      }`}
                  >
                    <span>About Us</span>
                    <ChevronDown
                      className={`ml-1 w-4 h-4 transition-transform duration-200 ${activeDropdown === 'about' ? 'rotate-180 text-[#E5C158]' : 'text-white/45'
                        }`}
                    />
                  </NavLink>

                  {activeDropdown === 'about' && (
                    <div className="absolute top-full -right-24 xl:-right-12 w-[790px] xl:w-[850px] pt-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="bg-white rounded-3xl shadow-dropdown border border-slate-100 p-6 overflow-hidden">
                        <div className="flex items-stretch gap-6">
                          {/* Left Feature Card */}
                          <Link
                            to="/about"
                            onClick={() => setActiveDropdown(null)}
                            className="w-[260px] flex-shrink-0 bg-gradient-to-br from-[#0B1B3D] via-[#13264F] to-[#1D3566] rounded-2xl overflow-hidden border border-[#0B1B3D]/20 flex flex-col justify-between group shadow-lg hover:shadow-xl transition-all"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden">
                              <img
                                src={aboutUsFeatureImg}
                                alt="About Us - NEXAAGEN"
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="p-4 bg-white/95 backdrop-blur-sm -mt-3 rounded-2xl relative shadow-md border border-slate-100/90 mx-2 mb-2">
                              <div className="flex items-center justify-between">
                                <h4 className="text-base font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
                                  About Us
                                </h4>
                                <div className="w-7 h-7 rounded-full bg-[#D8232A] text-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                  <ArrowUpRight className="w-4 h-4" />
                                </div>
                              </div>
                              <p className="text-xs text-slate-500 leading-snug mt-1.5">
                                Click here or on the links opposite to find out more about our ethos and approach.
                              </p>
                            </div>
                          </Link>

                          {/* Right Area (Header + 2 Columns of Links) */}
                          <div className="flex-1 flex flex-col justify-center">
                            {/* Highlighted Top Heading */}
                            <div className="p-3 rounded-2xl bg-gradient-to-r from-[#EEF2F9] via-[#F4F7FC] to-orange-50/60 border border-slate-200/80 border-l-4 border-l-[#0B1B3D] mb-2">
                              <h4 className="text-lg font-heading font-extrabold text-brand-navy">
                                We're a global facilities services business
                              </h4>
                              <p className="text-xs text-slate-600 mt-1">
                                Join our mission to make people and places the best they can be
                              </p>
                            </div>

                            <div className="h-px bg-slate-100 my-2" />

                            {/* 2-Column Links Grid */}
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-1">
                              {/* Column 1 */}
                              <div className="space-y-0.5">
                                <Link
                                  to="/vision-mission"
                                  onClick={() => setActiveDropdown(null)}
                                  className="flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-brand-orange font-medium transition-all group"
                                >
                                  <Eye className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Vision & Mission</span>
                                </Link>

                                <Link
                                  to="/our-colleagues"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname === '/our-colleagues' ? 'text-brand-orange bg-orange-50/50' : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <Users className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Our Colleagues</span>
                                </Link>

                                <Link
                                  to="/leadership-teams"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname === '/leadership-teams' || location.pathname === '/leadership' ? 'text-brand-orange bg-orange-50/50' : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <Building2 className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Leadership Team</span>
                                </Link>

                                <Link
                                  to="/true-values"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname === '/true-values' || location.pathname === '/values' ? 'text-brand-orange bg-orange-50/50' : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <Award className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">TRUE Values</span>
                                </Link>

                                <Link
                                  to="/awards-recognition"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname === '/awards-recognition' || location.pathname === '/awards' || location.pathname === '/service-awards' ? 'text-brand-orange bg-orange-50/50' : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <Trophy className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Awards & Recognition</span>
                                </Link>

                                <Link
                                  to="/careers"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname === '/careers' || location.pathname === '/jobs' ? 'text-brand-orange bg-orange-50/50' : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <Flag className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Careers</span>
                                </Link>
                              </div>

                              {/* Column 2 */}
                              <div className="space-y-0.5">
                                <Link
                                  to="/history-and-heritage"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname === '/history-and-heritage' || location.pathname === '/history' ? 'text-brand-orange bg-orange-50/50' : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <History className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">History & Heritage</span>
                                </Link>

                                <Link
                                  to="/about/diversity-equality-and-inclusion"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname.startsWith('/about/diversity') || (location.pathname.includes('diversity') && !location.pathname.startsWith('/esg'))
                                      ? 'text-brand-orange bg-orange-50/50'
                                      : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <HeartHandshake className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Diversity, Equity & Inclusion</span>
                                </Link>

                                <Link
                                  to="/about/our-brands"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname.includes('our-brands') || location.pathname.includes('brands')
                                      ? 'text-brand-orange bg-orange-50/50'
                                      : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <Layers className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Our Brands</span>
                                </Link>

                                <Link
                                  to="/about/accreditations"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname.includes('accreditations')
                                      ? 'text-brand-orange bg-orange-50/50'
                                      : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <ShieldCheck className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">Accreditations & Certification</span>
                                </Link>

                                <Link
                                  to="/about/foundation"
                                  onClick={() => setActiveDropdown(null)}
                                  className={`flex items-center space-x-2.5 p-2 rounded-xl hover:bg-slate-50 font-medium transition-all group ${location.pathname.includes('foundation')
                                      ? 'text-brand-orange bg-orange-50/50'
                                      : 'text-slate-700 hover:text-brand-orange'
                                    }`}
                                >
                                  <Heart className="w-4 h-4 flex-shrink-0 text-slate-500 group-hover:text-brand-orange transition-colors" />
                                  <span className="text-xs sm:text-[13px] font-semibold">NEXAAGEN Foundation</span>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </nav>

              {/* Desktop Right Actions: Search & Contact CTA */}
              <div className="hidden lg:flex items-center space-x-2 xl:space-x-4 flex-shrink-0">
                {/* Desktop Search Trigger & Compact Popover (Akkade Chinnaga) */}
                <NavbarSearch
                  isOpen={searchOpen}
                  onToggle={() => setSearchOpen(!searchOpen)}
                  onClose={() => setSearchOpen(false)}
                />

                {/* Contact Us CTA Button (Orange-to-red gradient) */}
                <Link
                  to="/contact"
                  className="group inline-flex items-center rounded-full bg-gradient-to-r from-[#F3E2B8] via-[#E5C158] to-[#D4AF37] text-[#1A0033] font-bold text-xs xl:text-sm py-2 xl:py-2.5 px-4 xl:px-6 shadow-[0_8px_24px_-8px_rgba(229,193,88,0.7)] hover:shadow-[0_10px_30px_-6px_rgba(229,193,88,0.9)] transition-all duration-300 whitespace-nowrap"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>

              {/* Mobile Controls (Search & Hamburger) */}
              <div className="flex lg:hidden items-center space-x-2 flex-shrink-0">
                <button
                  onClick={() => {
                    setSearchOpen(!searchOpen);
                    if (mobileMenuOpen) setMobileMenuOpen(false);
                  }}
                  className={`p-2 rounded-lg transition-colors ${searchOpen
                      ? 'text-[#E5C158] bg-white/10'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                  aria-label="Search"
                >
                  {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(!mobileMenuOpen);
                    if (searchOpen) setSearchOpen(false);
                  }}
                  className="p-2 text-white hover:text-[#E5C158] hover:bg-white/10 rounded-lg transition-colors focus:outline-none"
                  aria-label="Toggle mobile menu"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Inline Search Dropdown (Akkade Chinnaga - No dark popup) */}
          <div className="lg:hidden">
            <NavbarSearch
              isOpen={searchOpen}
              onClose={() => setSearchOpen(false)}
              isMobile={true}
            />
          </div>

          {/* Mobile Slide-down Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-white border-b border-slate-200 shadow-xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-300">
              <div className="p-4 space-y-2 divide-y divide-slate-100">
                <div className="space-y-1 pb-3">
                  <Link
                    to="/"
                    className="block px-3 py-2.5 text-base font-semibold text-brand-navy hover:text-brand-orange rounded-xl hover:bg-slate-50"
                  >
                    Home
                  </Link>

                  {/* Mobile Sectors Accordion */}
                  <div>
                    <button
                      onClick={() => setMobileSubmenu(mobileSubmenu === 'sectors' ? null : 'sectors')}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-base font-semibold text-brand-navy hover:text-brand-orange rounded-xl hover:bg-slate-50"
                    >
                      <span>Our Sectors</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${mobileSubmenu === 'sectors' ? 'rotate-180 text-brand-orange' : 'text-slate-400'
                          }`}
                      />
                    </button>
                    {mobileSubmenu === 'sectors' && (
                      <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50 rounded-xl my-1">
                        <div className="px-3 pt-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-navy/80">
                          WHERE WE WORK — Healthcare, Manufacturing, Aviation, Education, Retail etc.
                        </div>
                        <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200/60 pb-2 mb-1">
                          <Link
                            to="/sectors"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-sm font-semibold text-brand-orange"
                          >
                            All Sectors Overview →
                          </Link>
                        </div>
                        {sectorsData.map((s) => (
                          <Link
                            key={s.id}
                            to={`/sectors/${s.id}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 text-sm text-slate-700 hover:text-brand-orange"
                          >
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Mobile Services Accordion */}
                  <div>
                    <button
                      onClick={() => setMobileSubmenu(mobileSubmenu === 'services' ? null : 'services')}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-base font-semibold text-brand-navy hover:text-brand-orange rounded-xl hover:bg-slate-50"
                    >
                      <span>Our Services</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${mobileSubmenu === 'services' ? 'rotate-180 text-brand-orange' : 'text-slate-400'
                          }`}
                      />
                    </button>
                    {mobileSubmenu === 'services' && (
                      <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50 rounded-xl my-1">
                        <div className="px-3 pt-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-navy/80">
                          WHAT WE DO — Facility Management, Housekeeping, HVAC, Engineering, Cleaning etc.
                        </div>
                        <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200/60 pb-2 mb-1">
                          <Link
                            to="/services"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-sm font-semibold text-brand-orange"
                          >
                            All Services Overview →
                          </Link>
                        </div>
                        <Link
                          to="/a-z-of-spaces-and-places"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center space-x-2 px-3 py-2 text-sm font-semibold text-brand-orange hover:text-red-700"
                        >
                          <svg
                            className="w-4 h-4 flex-shrink-0 text-brand-orange"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >
                            <circle cx="10" cy="10" r="7.5" stroke="currentColor" />
                            <path d="M15.5 15.5L20.5 20.5" stroke="currentColor" strokeLinecap="round" />
                            <text
                              x="10"
                              y="12.5"
                              textAnchor="middle"
                              fontSize="6"
                              fontWeight="bold"
                              fill="currentColor"
                              stroke="none"
                              fontFamily="'Inter', system-ui, -apple-system, sans-serif"
                            >
                              A-Z
                            </text>
                          </svg>
                          <span>A-Z of Places We Service</span>
                        </Link>
                        {servicesData.map((s) => (
                          <Link
                            key={s.id}
                            to={`/services/${s.id}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 text-sm text-slate-700 hover:text-brand-orange"
                          >
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link
                    to="/technology"
                    className="block px-3 py-2.5 text-base font-semibold text-brand-navy hover:text-brand-orange rounded-xl hover:bg-slate-50"
                  >
                    Technology
                  </Link>

                  {/* Mobile ESG Accordion */}
                  <div>
                    <button
                      onClick={() => setMobileSubmenu(mobileSubmenu === 'esg' ? null : 'esg')}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-base font-semibold text-brand-navy hover:text-brand-orange rounded-xl hover:bg-slate-50"
                    >
                      <span>ESG</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${mobileSubmenu === 'esg' ? 'rotate-180 text-brand-orange' : 'text-slate-400'
                          }`}
                      />
                    </button>
                    {mobileSubmenu === 'esg' && (
                      <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50 rounded-xl my-1">
                        <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200/60 pb-2 mb-1">
                          <Link
                            to="/esg"
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-sm font-semibold text-brand-orange"
                          >
                            ESG Overview & Commitments →
                          </Link>
                        </div>
                        <div className="grid grid-cols-1 gap-1 text-xs">
                          <Link to="/qhse" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                            <span>QHSE</span>
                          </Link>
                          <Link to="/environmental" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <Leaf className="w-3.5 h-3.5 text-slate-400" />
                            <span>Environmental</span>
                          </Link>
                          <Link to="/governance" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <Building2 className="w-3.5 h-3.5 text-slate-400" />
                            <span>Governance</span>
                          </Link>
                          <Link to="/modern-slavery-act" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <FileText className="w-3.5 h-3.5 text-slate-400" />
                            <span>Modern Slavery Statement</span>
                          </Link>
                          <Link to="/esg/diversity-equality-and-inclusion" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <HeartHandshake className="w-3.5 h-3.5 text-slate-400" />
                            <span>Diversity, Equity and Inclusion</span>
                          </Link>
                          <Link to="/apprenticeships-funded-learning" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                            <span>Apprenticeships & Funded Learning</span>
                          </Link>
                          <Link to="/code-of-conduct" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <ClipboardCheck className="w-3.5 h-3.5 text-slate-400" />
                            <span>Code of Conduct</span>
                          </Link>
                          <Link to="/social" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <Users className="w-3.5 h-3.5 text-slate-400" />
                            <span>Social</span>
                          </Link>
                          <Link to="/policies" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <Files className="w-3.5 h-3.5 text-slate-400" />
                            <span>Policies Library</span>
                          </Link>
                          <Link to="/foundation" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <Heart className="w-3.5 h-3.5 text-slate-400" />
                            <span>NEXAAGEN Foundation</span>
                          </Link>
                          <Link to="/people-into-work" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange">
                            <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                            <span>People into Work</span>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* About Us Submenu */}
                  <div>
                    <button
                      onClick={() => setMobileSubmenu(mobileSubmenu === 'about' ? null : 'about')}
                      className="flex items-center justify-between w-full px-3 py-2.5 text-base font-semibold text-brand-navy hover:text-brand-orange rounded-xl hover:bg-slate-50"
                    >
                      <span>About Us</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${mobileSubmenu === 'about' ? 'rotate-180 text-brand-orange' : 'text-slate-400'
                          }`}
                      />
                    </button>

                    {mobileSubmenu === 'about' && (
                      <div className="pl-4 pr-2 py-2 space-y-1 bg-slate-50/50 rounded-xl mt-1 text-sm">
                        <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <Building2 className="w-3.5 h-3.5 text-slate-400" />
                          <span>About Us Overview</span>
                        </Link>
                        <Link to="/vision-mission" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <Eye className="w-3.5 h-3.5 text-slate-400" />
                          <span>Vision & Mission</span>
                        </Link>
                        <Link to="/our-colleagues" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          <span>Our Colleagues</span>
                        </Link>
                        <Link to="/leadership-teams" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <Building2 className="w-3.5 h-3.5 text-slate-400" />
                          <span>Leadership Team</span>
                        </Link>
                        <Link to="/true-values" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                          <span>TRUE Values</span>
                        </Link>
                        <Link to="/awards-recognition" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <Trophy className="w-3.5 h-3.5 text-slate-400" />
                          <span>Awards & Recognition</span>
                        </Link>
                        <Link to="/careers" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <Flag className="w-3.5 h-3.5 text-slate-400" />
                          <span>Careers</span>
                        </Link>
                        <Link to="/history-and-heritage" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <History className="w-3.5 h-3.5 text-slate-400" />
                          <span>History & Heritage</span>
                        </Link>
                        <Link to="/about/diversity-equality-and-inclusion" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <HeartHandshake className="w-3.5 h-3.5 text-slate-400" />
                          <span>Diversity, Equity & Inclusion</span>
                        </Link>
                        <Link to="/about/our-brands" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <Layers className="w-3.5 h-3.5 text-slate-400" />
                          <span>Our Brands</span>
                        </Link>
                        <Link to="/about/accreditations" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                          <span>Accreditations & Certification</span>
                        </Link>
                        <Link to="/about/foundation" onClick={() => setMobileMenuOpen(false)} className="flex items-center space-x-2 px-3 py-1.5 text-slate-700 hover:text-brand-orange font-medium">
                          <Heart className="w-3.5 h-3.5 text-slate-400" />
                          <span>NEXAAGEN Foundation</span>
                        </Link>
                      </div>
                    )}
                  </div>

                </div>

                {/* Mobile CTA */}
                <div className="pt-4 pb-2 space-y-3">
                  <Link
                    to="/contact"
                    className="btn-gradient w-full py-3 text-center text-sm"
                  >
                    Connect With Our Team
                  </Link>
                  <div className="text-center text-xs text-slate-500">
                    <span>24/7 Operations Helpdesk: </span>
                    <a href="tel:+919988331575" className="text-brand-navy font-semibold">
                      +91 99 88 33 1575
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Natural document spacer so page content does not jump or hide under the fixed navbar */}
      <div
        className="w-full shrink-0"
        style={{ height: `${navHeight}px` }}
        aria-hidden="true"
      />
    </>
  );
}

