import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
  Cookie,
} from 'lucide-react';
import { companyData } from '../../data/companyData';
import { sectorsData } from '../../data/sectorsData';
import { servicesData } from '../../data/servicesData';
import CookiePreferencesModal from '../common/CookiePreferencesModal';

/* Original Brand Social SVG Icons */
const LinkedInIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

const XIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const YouTubeIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const InstagramIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

export default function Footer() {
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('nexaagen_cookie_preferences');
      if (!saved) {
        setShowCookieBanner(true);
      }
    } catch {
      setShowCookieBanner(true);
    }
  }, []);

  const handleQuickCookieChoice = (acceptAll) => {
    try {
      localStorage.setItem(
        'nexaagen_cookie_preferences',
        JSON.stringify({
          necessary: true,
          analytics: acceptAll,
          functional: acceptAll,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage write errors
    }
    setShowCookieBanner(false);
  };

  return (
    <footer className="relative bg-gradient-to-br from-[#240046] via-[#3B0764] to-[#2B0548] text-white overflow-hidden">
      {/* Top Metallic Gold Accent Strip */}
      <div className="h-1 w-full bg-gradient-to-r from-[#D4AF37] via-[#F3E2B8] to-[#D4AF37]" />

      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="container-custom relative z-10 pt-10 pb-6 sm:pt-12 sm:pb-7">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-8 border-b border-white/15">
          {/* Column 1: Brand Identity, HQ & Social (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-block w-fit group">
              <img
                src="/assets/logo/nexaagen-logo-banner.jpg"
                alt="Nexaagen Integrated Facility Management"
                className="h-14 sm:h-16 lg:h-20 w-auto aspect-[3/1] object-cover rounded-xl shadow-lg border border-[#D4AF37]/40 group-hover:scale-[1.03] transition-transform duration-200"
              />
            </Link>

            <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-md text-left">
              Nexaagen Integrated Facility Management Services Private Limited delivers structured talent sourcing, skill development, workforce deployment, and integrated facility support across industries.
            </p>

            {/* Glassmorphism Headquarters & Direct Contact Card */}
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3.5 sm:p-4 space-y-2.5 max-w-md">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Shree+Nivasam+Mathrusri+Nagar+Miyapur+Hyderabad+500049"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 group/addr"
              >
                <MapPin className="w-4 h-4 text-[#E5C158] flex-shrink-0 mt-0.5" />
                <span className="text-xs text-slate-100 leading-snug group-hover/addr:text-[#F3E2B8] transition-colors">
                  {companyData.headquarters.address}, {companyData.headquarters.city}
                  <span className="inline-flex items-center gap-0.5 ml-1.5 text-[10px] font-bold text-[#E5C158]">
                    <span>Map</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </span>
              </a>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 border-t border-white/10 text-xs">
                <a
                  href={`tel:${companyData.headquarters.phone.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#E5C158] font-medium transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5C158]" />
                  <span>{companyData.headquarters.phone}</span>
                </a>
                <a
                  href={`mailto:${companyData.headquarters.email}`}
                  className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#E5C158] font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#E5C158]" />
                  <span>{companyData.headquarters.email}</span>
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center space-x-2.5 pt-1">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#0A66C2] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-black text-white flex items-center justify-center shadow-md border border-white/20 hover:scale-110 transition-transform duration-200"
                aria-label="X (formerly Twitter)"
                title="X"
              >
                <XIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-[#FF0000] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
                aria-label="YouTube"
                title="YouTube"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Industry Sectors (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#E5C158]">
              Industry Sectors
            </h4>
            <ul className="space-y-2 text-xs text-slate-200">
              {sectorsData.slice(0, 6).map((sector) => (
                <li key={sector.id}>
                  <Link
                    to={`/sectors/${sector.id}`}
                    className="hover:text-[#E5C158] transition-colors flex items-center justify-between group"
                  >
                    <span>{sector.shortTitle || sector.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#E5C158]" />
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/sectors"
                  className="text-[#E5C158] font-bold hover:underline inline-flex items-center gap-1"
                >
                  <span>View All Sectors</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Enterprise Services (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#E5C158]">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-200">
              {servicesData.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <Link
                    to={`/services/${svc.id}`}
                    className="hover:text-[#E5C158] transition-colors flex items-center justify-between group"
                  >
                    <span className="truncate pr-1">{svc.shortTitle || svc.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#E5C158] flex-shrink-0" />
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/services"
                  className="text-[#E5C158] font-bold hover:underline inline-flex items-center gap-1"
                >
                  <span>View All 10 Services</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Corporate & Workforce Inquiry Card (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#E5C158]">
              Corporate &amp; Governance
            </h4>
            <ul className="space-y-2 text-xs text-slate-200">
              <li>
                <Link to="/about" className="hover:text-[#E5C158] transition-colors">
                  About NEXAAGEN
                </Link>
              </li>
              <li>
                <Link to="/technology" className="hover:text-[#E5C158] transition-colors">
                  Technology &amp; Operations
                </Link>
              </li>
              <li>
                <Link to="/esg" className="hover:text-[#E5C158] transition-colors">
                  ESG &amp; Sustainability
                </Link>
              </li>
              <li>
                <Link to="/policies" className="hover:text-[#E5C158] transition-colors">
                  Policy Download Centre
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E5C158] transition-colors">
                  Contact &amp; Offices
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <div className="rounded-2xl bg-white/10 border border-[#D4AF37]/30 p-3.5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#F3E2B8]">
                  <ShieldCheck className="w-4 h-4 text-[#E5C158] flex-shrink-0" />
                  <span>Need Trained Workforce?</span>
                </div>
                <p className="text-[11px] text-slate-200/85 leading-snug text-left">
                  Share your staffing or facility requirements with our team.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#C59B27] text-[#240046] font-bold text-xs shadow-sm transition-all"
                >
                  <span>Request Workforce</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-300 gap-3">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} {companyData.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <Link to="/privacy-policy" className="hover:text-[#E5C158] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-conditions" className="hover:text-[#E5C158] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/modern-slavery-act" className="hover:text-[#E5C158] transition-colors">
              Modern Slavery Statement
            </Link>
            <Link to="/policies" className="hover:text-[#E5C158] transition-colors">
              Policies
            </Link>
            <button
              type="button"
              onClick={() => setCookieModalOpen(true)}
              className="hover:text-[#E5C158] transition-colors cursor-pointer font-medium"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>

      {/* First-Visit Cookie Consent Banner */}
      {showCookieBanner && !cookieModalOpen && (
        <div
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-xl z-[90] rounded-2xl bg-[#240046] text-[#FDF8EC] p-4 sm:p-5 shadow-2xl border border-[#D4AF37]/50"
          role="region"
          aria-label="Cookie Consent Banner"
        >
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex items-center justify-center flex-shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <h4 className="text-sm font-heading font-bold text-[#FDF8EC]">
                  We value your privacy
                </h4>
                <p className="text-xs text-[#F5E7C6] leading-relaxed mt-1">
                  NEXAAGEN uses essential and performance cookies to deliver a seamless browsing experience. You can accept all cookies or customize your preferences.{' '}
                  <Link to="/privacy-policy" className="underline font-semibold text-[#F3E2B8] hover:text-white">
                    Privacy Policy
                  </Link>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickCookieChoice(true)}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] hover:from-[#E5C158] hover:to-[#B8860B] text-[#240046] transition-all shadow-sm"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickCookieChoice(false)}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-[#FDF8EC] bg-white/10 hover:bg-white/20 transition-colors"
                >
                  Reject Non-Essential
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCookieBanner(false);
                    setCookieModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-[#F5E7C6] hover:text-white underline transition-colors"
                >
                  Manage Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CookiePreferencesModal
        isOpen={cookieModalOpen}
        onClose={() => setCookieModalOpen(false)}
      />
    </footer>
  );
}
