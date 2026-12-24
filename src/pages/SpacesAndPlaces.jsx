import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, MapPin, Search } from 'lucide-react';
import PageHero from '../components/layout/PageHero';
import PlacesWeServiceDirectory from '../components/services/PlacesWeServiceDirectory';

export default function SpacesAndPlaces() {
  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans">
      <PageHero
        breadcrumbs={[
          { label: 'Our Services', link: '/services' },
          { label: 'A-Z of Spaces and Places' }
        ]}
        badge="View India"
        badgeLinkText="Locations"
        badgeLinkUrl="/sectors"
        title="Our A-Z of spaces and places"
        description="Our teams' experience spans various industry sectors where we aim to make a difference and deliver the best experience and outcomes."
        image="/assets/library/photo-1506973035872-a4ec16b8e8d9.jpg"
        imageAlt="A-Z of Spaces and Places - Waterfront Skyline"
        imagePosition="center center"
        primaryCta={{ text: 'Explore A-Z Directory', url: '#places-we-service', isAnchor: true }}
        secondaryCta={{ text: 'Contact Our Team', url: '#contact-form', isAnchor: true }}
      />

      {/* FULL A-Z OF PLACES WE SERVICE DIRECTORY */}
      <PlacesWeServiceDirectory />

    </div>
  );
}

