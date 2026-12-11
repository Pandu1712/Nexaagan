import React from 'react';
import HeroCarousel from '../components/sections/HeroCarousel';
import ApproachSection from '../components/sections/ApproachSection';
import TalentSourcingSection from '../components/sections/TalentSourcingSection';
import HomeSectorsStrip from '../components/sections/HomeSectorsStrip';
import HomeServicesShowcase from '../components/sections/HomeServicesShowcase';
import WhyNexaagenSection from '../components/sections/WhyNexaagenSection';
import WorkforceDeploymentModelSection from '../components/sections/WorkforceDeploymentModelSection';
import WorkforceCTABanner from '../components/sections/WorkforceCTABanner';
import ContactForm from '../components/sections/ContactForm';

export default function Home() {
  return (
    <div className="w-full flex flex-col flex-1 bg-white">
      {/* 1. SPLIT CURVED HERO + FLOATING 4-PILLAR TRUST BAR */}
      <HeroCarousel />

      {/* 2. OUR APPROACH: 4-STEP TALENT TO WORKFORCE MODEL */}
      <ApproachSection />

      {/* 3. TALENT SOURCING & TRAINING CHANNELS */}
      <TalentSourcingSection />

      {/* 3. OUR SECTORS: 8 INDUSTRIES WE SUPPORT */}
      <HomeSectorsStrip />

      {/* 4. OUR SERVICES: END-TO-END WORKFORCE & FACILITY SUPPORT */}
      <HomeServicesShowcase />

      {/* 5. WHY NEXAAGEN: 6 TRUST PILLARS */}
      <WhyNexaagenSection />

      {/* 6. NEXAAGEN WORKFORCE DEPLOYMENT MODEL (7-STEP PO FLOW) */}
      <WorkforceDeploymentModelSection />

      {/* 6. SPLIT CURVED CTA BANNER */}
      <WorkforceCTABanner />

      {/* 7. WORKFORCE REQUEST & CONSULTATION FORM */}
      <ContactForm />
    </div>
  );
}
