import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  Globe2,
  Award,
  CheckCircle2,
  ArrowRight,
  Building2,
  HeartHandshake,
  Sparkles
} from 'lucide-react';
import { companyData } from '../data/companyData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import PageHero from '../components/layout/PageHero';
import SectionTitle from '../components/common/SectionTitle';
import ContactForm from '../components/sections/ContactForm';
import PresentationCoverSlide from '../components/sections/PresentationCoverSlide';
import CompanyOverviewSlide from '../components/sections/CompanyOverviewSlide';
import VisionMissionValuesSlide from '../components/sections/VisionMissionValuesSlide';
import ProposedMOABusinessActivitiesSlide from '../components/sections/ProposedMOABusinessActivitiesSlide';
import IntegratedFacilityManagementSlide from '../components/sections/IntegratedFacilityManagementSlide';
import PharmaceuticalFacilityManagementSlide from '../components/sections/PharmaceuticalFacilityManagementSlide';
import HospitalFacilityManagementSlide from '../components/sections/HospitalFacilityManagementSlide';
import HotelFacilityManagementSlide from '../components/sections/HotelFacilityManagementSlide';
import IndustrialCommercialFacilityManagementSlide from '../components/sections/IndustrialCommercialFacilityManagementSlide';
import HVACMechanicalEngineeringSlide from '../components/sections/HVACMechanicalEngineeringSlide';
import CleaningSanitisationHygieneSlide from '../components/sections/CleaningSanitisationHygieneSlide';
import ConsultancyFacilityOperationsSlide from '../components/sections/ConsultancyFacilityOperationsSlide';
import ServiceDeliveryFrameworkSlide from '../components/sections/ServiceDeliveryFrameworkSlide';
import PeopleSafetyServiceQualitySlide from '../components/sections/PeopleSafetyServiceQualitySlide';
import ThankYouSlide from '../components/sections/ThankYouSlide';

export default function AboutUs() {
  return (
    <div className="w-full flex flex-col flex-1">
      <Breadcrumbs items={[{ label: 'About Us' }]} />

      {/* Signature OCS Enterprise Hero with Premium Photography & Floating Card */}
      <PageHero
        badge="About NEXAAGEN"
        badgeLinkText="Our Services"
        badgeLinkUrl="/services"
        title="Nexaagen Integrated Facility Management Services Private Limited"
        description={companyData.description}
        image="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80"
        imageAlt="NEXAAGEN Executive Operations Team"
        stats={[
          { value: "10+", label: "Core Practices" },
          { value: "100%", label: "Direct Governance" },
          { value: "24/7/365", label: "Operations Desk" }
        ]}
        primaryCta={{
          text: "Meet Executive Leadership",
          url: "#leadership",
          isAnchor: true
        }}
        secondaryCta={{
          text: "Our Core Values",
          url: "#values",
          isAnchor: true
        }}
      />

      {/* Stats Counter Bar */}
      <section className="bg-brand-navy-dark text-white py-6 sm:py-8 border-b border-slate-800">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {companyData.stats.map((st, idx) => (
              <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-orange">
                  {st.value}
                </div>
                <div className="text-xs text-slate-300 font-semibold mt-1">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRESENTATION COVER SLIDE (Exact Slide 01 Implementation) */}
      <PresentationCoverSlide />

      {/* COMPANY OVERVIEW SLIDE (Exact Slide 02 Implementation) */}
      <CompanyOverviewSlide />

      {/* VISION, MISSION & VALUES SLIDE (Exact Slide 03 Implementation) */}
      <VisionMissionValuesSlide />

      {/* PROPOSED MOA BUSINESS ACTIVITIES SLIDE (Exact Slide 04 Implementation) */}
      <ProposedMOABusinessActivitiesSlide />

      {/* INTEGRATED FACILITY MANAGEMENT SLIDE (Exact Slide 05 Implementation) */}
      <IntegratedFacilityManagementSlide />

      {/* PHARMACEUTICAL FACILITY MANAGEMENT SLIDE (Exact Slide 06 Implementation) */}
      <PharmaceuticalFacilityManagementSlide />

      {/* HOSPITAL FACILITY MANAGEMENT SLIDE (Exact Slide 07 Implementation) */}
      <HospitalFacilityManagementSlide />

      {/* HOTEL FACILITY MANAGEMENT SLIDE (Exact Slide 08 Implementation) */}
      <HotelFacilityManagementSlide />

      {/* INDUSTRIAL & COMMERCIAL FACILITY MANAGEMENT SLIDE (Exact Slide 09 Implementation) */}
      <IndustrialCommercialFacilityManagementSlide />

      {/* HVAC, ELECTRICAL, MECHANICAL & ENGINEERING SERVICES SLIDE (Exact Slide 11 Implementation) */}
      <HVACMechanicalEngineeringSlide />

      {/* CLEANING, SANITISATION & HYGIENE SERVICES SLIDE (Exact Slide 12 Implementation) */}
      <CleaningSanitisationHygieneSlide />

      {/* CONSULTANCY & FACILITY OPERATIONS MANAGEMENT SLIDE (Exact Slide 13 Implementation) */}
      <ConsultancyFacilityOperationsSlide />

      {/* SERVICE DELIVERY FRAMEWORK SLIDE (Exact Slide 14 Implementation) */}
      <ServiceDeliveryFrameworkSlide />

      {/* PEOPLE, SAFETY & SERVICE QUALITY SLIDE (Exact Slide 15 Implementation) */}
      <PeopleSafetyServiceQualitySlide />

      {/* CLOSING / THANK YOU SLIDE (Exact Slide 16 Implementation) */}
      <ThankYouSlide />

      {/* Leadership Team Section */}
      <section id="leadership" className="section-padding bg-transparent border-y border-slate-100">
        <div className="container-custom">
          <SectionTitle
            badge="Executive Leadership"
            title="Guided by Decades of Industry Experience"
            subtitle="Our executive board brings together deep technical engineering acumen, multinational operations mastery, and rigorous corporate governance."
            align="left"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyData.leadership.map((leader, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl overflow-hidden shadow-card-subtle hover:shadow-card-hover border border-slate-100 transition-all duration-300 flex flex-col group"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover card-img-zoom"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-heading font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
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

      {/* Core Values Section */}
      <section id="values" className="section-padding bg-transparent">
        <div className="container-custom">
          <SectionTitle
            badge="Guiding Principles"
            title="The Values That Govern Our Operations"
            subtitle="From the boardroom to the facility floor, these non-negotiable principles guide our dedicated team members every single day."
            align="left"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {companyData.values.map((v, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-brand-orange/30 hover:bg-white transition-all shadow-sm group"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-navy text-white flex items-center justify-center mb-5 group-hover:bg-gradient-to-br group-hover:from-brand-orange group-hover:to-red-600 transition-all shadow-md">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-bold text-brand-navy group-hover:text-brand-orange transition-colors mb-3">
                  {v.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations & Certifications */}
      <section id="certifications" className="section-padding bg-transparent border-t border-slate-100">
        <div className="container-custom">
          <SectionTitle
            badge="Verified Excellence"
            title="International Accreditations & Industry Certifications"
            subtitle="Our operations comply with the highest global statutory, quality, safety, and environmental standards."
            align="left"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
            {companyData.certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center space-x-3"
              >
                <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <ContactForm
        title="Partner With NEXAAGEN"
        subtitle="Discover how our direct self-delivery model and certified technical teams can support your estate operations."
      />
    </div>
  );
}

