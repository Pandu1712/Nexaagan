import React from 'react';
import { newsData } from '../data/newsData';
import HeroCarousel from '../components/sections/HeroCarousel';
import NexaagenAtAGlance from '../components/sections/NexaagenAtAGlance';
import WorkforcePipelineSection from '../components/sections/WorkforcePipelineSection';
import SectorServicesGrid from '../components/sections/SectorServicesGrid';
import HistoryVisionMetrics from '../components/sections/HistoryVisionMetrics';
import ESGCommitmentCard from '../components/sections/ESGCommitmentCard';
import NewsCarousel from '../components/sections/NewsCarousel';
import IndustryAccreditations from '../components/sections/IndustryAccreditations';
import ContactForm from '../components/sections/ContactForm';

export default function Home() {
  return (
    <div className="w-full flex flex-col flex-1">
      {/* 1. HERO CAROUSEL */}
      <HeroCarousel />

      {/* 2. NEXAAGEN AT A GLANCE */}
      <NexaagenAtAGlance />

      {/* 3. WORKFORCE SOURCING, TRAINING & DEPLOYMENT PIPELINE */}
      <WorkforcePipelineSection />

      {/* 3. SECTOR SPECIFIC SERVICES */}
      <SectorServicesGrid />

      {/* 3. HISTORY, COLLEAGUES, CUSTOMERS AND VISION */}
      <HistoryVisionMetrics />

      {/* 4. NEXAAGEN ESG COMMITMENT */}
      <ESGCommitmentCard />

      {/* 5. NEXAAGEN INSIGHTS AND UPDATES */}
      <NewsCarousel news={newsData} />

      {/* 6. INDUSTRY ACCREDITATIONS */}
      <IndustryAccreditations />

      {/* 7. CONTACT FORM SECTION */}
      <ContactForm />
    </div>
  );
}
