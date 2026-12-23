import BrandLogo from '../common/BrandLogo';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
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
import ContactNumbers from '../common/ContactNumbers';
import SocialLinks from '../common/SocialLinks';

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
              <BrandLogo />
            </Link>

            <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-md text-left">
              Nexaagen Integrated Facility Management Services Private Limited delivers structured talent sourcing, skill development, workforce deployment, and integrated facility support across industries.
            </p>

            {/* Glassmorphism Headquarters & Direct Contact Card */}
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-3.5 sm:p-4 space-y-2.5 max-w-md">
              <a
                href={companyData.headquarters.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 group/addr"
              >
                <MapPin className="w-4 h-4 text-[#E5C158] flex-shrink-0 mt-0.5" />
                <span className="text-xs text-slate-100 leading-snug group-hover/addr:text-[#F3E2B8] transition-colors">
                  <span className="font-semibold">Head office:</span> {companyData.headquarters.fullAddress}
                </span>
              </a>

              <div className="flex flex-col gap-y-1.5 pt-1 border-t border-white/10 text-xs">
                <ContactNumbers
                  className="flex flex-col gap-y-1.5 text-slate-100"
                  linkClassName="text-slate-100 hover:text-[#E5C158] font-medium transition-colors"
                  iconClassName="w-3.5 h-3.5 text-[#E5C158]"
                  labelClassName="text-slate-300"
                />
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
            <SocialLinks className="flex flex-wrap items-center gap-2.5 pt-1" />
          </div>

          {/* Column 2: Industry Sectors (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#E5C158]">
              Industry Sectors
            </h4>
            <ul className="space-y-2 text-xs text-slate-200">
              {sectorsData.map((sector) => (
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
                <Link to="/locations" className="hover:text-[#E5C158] transition-colors">
                  Pan-India Presence
                </Link>
              </li>
              <li>
                <Link to="/career-location" className="hover:text-[#E5C158] transition-colors">
                  Career Location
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
