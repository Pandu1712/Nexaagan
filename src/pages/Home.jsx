import IndiaPresence from '../components/sections/IndiaPresence';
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

/*
 * Home page narrative:
 *   1. Who we are (hero)            -> 2. Who we serve (industries)
 *   3. How it works (approach)      -> 4. Where talent comes from (institutions + training)
 *   5. What we offer (services)     -> 6. Why choose us
 *   7. How to engage (PO flow)      -> 8. CTA -> 9. Request form
 */
export default function Home() {
  return (
    <div className="w-full flex flex-col flex-1 bg-white">
      {/* 1. DARK NETWORK HERO + FLOATING 4-PILLAR TRUST BAR */}
      <HeroCarousel />

      {/* 2. OUR SECTORS: INDUSTRIES WE SUPPORT (visual, answers "do you serve my industry?") */}
      <HomeSectorsStrip />

      {/* 3. OUR APPROACH: 4-STEP TALENT TO WORKFORCE MODEL */}
      <IndiaPresence />

      <ApproachSection />

      {/* 4. TALENT SOURCING & TRAINING CHANNELS */}
      <TalentSourcingSection />

      {/* 5. OUR SERVICES: END-TO-END WORKFORCE & FACILITY SUPPORT */}
      <HomeServicesShowcase />

      {/* 6. WHY NEXAAGEN: 6 TRUST PILLARS */}
      <WhyNexaagenSection />

      {/* 7. NEXAAGEN WORKFORCE DEPLOYMENT MODEL (7-STEP PO FLOW) */}
      <WorkforceDeploymentModelSection />

      {/* 8. CTA BANNER */}
      <WorkforceCTABanner />

      {/* 9. WORKFORCE REQUEST & CONSULTATION FORM */}
      <ContactForm />
    </div>
  );
}
