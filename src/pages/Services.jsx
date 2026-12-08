import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Wrench,
  Building2,
  Droplets,
  Bug,
  Cloud,
  Bell,
  Sprout,
  CheckCircle2,
  ShieldCheck,
  HeartHandshake,
  Layers,
  Sparkles,
  ClipboardCheck,
  FileText,
  Search,
  X
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import PageHero from '../components/layout/PageHero';
import SectionTitle from '../components/common/SectionTitle';
import ContactForm from '../components/sections/ContactForm';
import PlacesWeServiceDirectory from '../components/services/PlacesWeServiceDirectory';
import RegulatedSitesProblem from '../components/sections/RegulatedSitesProblem';
import ThreeServiceLayersSection from '../components/sections/ThreeServiceLayersSection';
import HowWeDeliverSection from '../components/sections/HowWeDeliverSection';
import BusinessModelSection from '../components/sections/BusinessModelSection';
import servicesHeroImg from '../assets/hero/hero-slide-1.jpg';

const getServiceIcon = (id) => {
  switch (id) {
    case 'integrated-facility-management':
    case 'facilities-management':
      return Building2;
    case 'pharmaceutical-facility-management':
      return ShieldCheck;
    case 'hospital-facility-management':
      return HeartHandshake;
    case 'hotel-facility-management':
      return Bell;
    case 'industrial-commercial-facility-management':
      return Layers;
    case 'housekeeping-technical-maintenance':
      return Sparkles;
    case 'hvac-electrical-mechanical-maintenance':
    case 'hard-services':
      return Wrench;
    case 'engineering-services-project-management':
      return ClipboardCheck;
    case 'cleaning-sanitisation-hygiene':
    case 'cleaning':
      return Droplets;
    case 'consultancy-facility-operations':
      return FileText;
    default:
      return Wrench;
  }
};

export default function Services() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) return servicesData;
    const q = searchQuery.toLowerCase().trim();
    return servicesData.filter((svc) => {
      const matchText = [
        svc.title,
        svc.shortTitle,
        svc.category,
        svc.tagline,
        svc.overview,
        ...(svc.slugAliases || []),
        ...(svc.benefits || []),
        ...(svc.subServices || []),
        ...(svc.features ? svc.features.map(f => `${f.title} ${f.desc}`) : [])
      ].join(' ').toLowerCase();
      return matchText.includes(q);
    });
  }, [searchQuery]);

  return (
    <div className="w-full flex flex-col flex-1">
      <Breadcrumbs items={[{ label: 'Our Services' }]} />

      {/* Signature Enterprise Hero with Premium Photography & Floating Card */}
      <PageHero
        badge="Enterprise Solutions"
        badgeLinkText="Best practice services"
        badgeLinkUrl="#services-grid"
        title="Best Practice Facilities Services for Best Customer Outcomes"
        description="We're on a mission to make your people and places the best they can be — combining technical MEP engineering rigor, hospital-grade hygiene, sustainable carbon management, and workplace hospitality into a seamless delivery model."
        image={servicesHeroImg}
        imageAlt="Integrated Facilities Management and Technical Engineering"
        stats={[
          { value: "10", label: "Core Practices" },
          { value: "85%", label: "Self-Delivered" },
          { value: "24/7/365", label: "Operations Desk" }
        ]}
        primaryCta={{
          text: "Configure Service Model",
          url: "#contact-form",
          isAnchor: true
        }}
        secondaryCta={{
          text: "A-Z Spaces & Places",
          url: "/a-z-of-spaces-and-places"
        }}
      />

      {/* Why Integrated Compliance-Grade FM Matters */}
      <RegulatedSitesProblem />

      {/* One Contract, Three Service Layers */}
      <ThreeServiceLayersSection />

      {/* How We Deliver */}
      <HowWeDeliverSection />

      {/* Business Model & Unit Economics */}
      <BusinessModelSection />

      {/* Services Grid */}
      <section id="services-grid" className="section-padding bg-transparent">
        <div className="container-custom">
          <SectionTitle
            badge="Full Service Spectrum"
            title="Explore Our Core Facilities Services"
            subtitle="From single-service specialist technical engineering to turnkey multi-site Integrated Facilities Management contracts."
            align="left"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {servicesData.map((svc) => {
              const ServiceIcon = getServiceIcon(svc.id);
              return (
                <Link
                  key={svc.id}
                  to={`/services/${svc.id}`}
                  className="card-fx bg-[#F3EAF3] hover:bg-[#FAF5FC] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#3B0764] text-[#D4AF37] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                      <ServiceIcon className="w-5 h-5" />
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8860B]">
                      {svc.category}
                    </span>

                    <h3 className="text-lg sm:text-xl font-heading font-bold text-[#3B0764] group-hover:text-[#240046] transition-colors mt-1 mb-2">
                      {svc.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed line-clamp-2 mb-4">
                      {svc.tagline || svc.overview}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#3B0764]/10 flex items-center justify-between">
                    <span className="inline-flex items-center text-xs font-bold text-[#3B0764] group-hover:text-[#B8860B] transition-colors">
                      <span>View Service Breakdown</span>
                      <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="text-[11px] text-[#6D4C8A] font-medium">Self-Delivered</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* A-Z of Places We Service Interactive Directory */}
      <PlacesWeServiceDirectory />

      {/* Contact Form Section */}
      <ContactForm
        title="Inquire About Enterprise Facility Services"
        subtitle="Speak with our solutions team to configure a service model tailored to your estate's SLA and operational requirements."
      />
    </div>
  );
}

