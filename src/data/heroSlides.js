// NEXAAGEN Corporate Hero Carousel Data
// 5 Realistic slides reflecting NEXAAGEN's core Integrated Facility Management activities

import slide1Image from '../assets/hero/hero-slide-1.jpg';
import slide2Image from '../assets/hero/hero-slide-2.jpg';
import slide3Image from '../assets/hero/hero-slide-3.jpg';
import slide4Image from '../assets/hero/hero-slide-4.jpg';
import slide5Image from '../assets/hero/hero-slide-5.jpg';

export const heroSlides = [
  {
    id: 'integrated-facility-management',
    number: '01',
    badge: 'Integrated Facility Management',
    title: 'Smarter Spaces. Seamless Operations.',
    description: 'Compliance-grade facility management for pharmaceutical, healthcare and industrial sites — delivering integrated operations, technical maintenance, and audit-ready workplace excellence.',
    primaryCta: {
      text: 'Explore Facility Solutions',
      url: '/services/facilities-management',
    },
    secondaryLink: {
      text: 'Corporate Profile & About Us',
      url: '/about',
    },
    image: slide1Image,
    imageAlt: 'NEXAAGEN Integrated Facility Management & Modern Corporate Workplace Spaces',
  },
  {
    id: 'hospital-facility-management',
    number: '02',
    badge: 'Hospital Facility Management',
    title: 'Critical Care Facilities & Clinical Hygiene Excellence',
    description: 'Providing 24/7 technical continuity, hospital-grade sanitisation, biomedical support, and patient-first operating standards for super-specialty hospitals and healthcare campuses.',
    primaryCta: {
      text: 'Explore Hospital Solutions',
      url: '/sectors/healthcare',
    },
    secondaryLink: {
      text: 'View clinical hygiene standards',
      url: '/sectors/healthcare',
    },
    image: slide2Image,
    imageAlt: 'NEXAAGEN Hospital Facility Management & Sterile Medical Center Operations',
  },
  {
    id: 'pharma-facility-management',
    number: '03',
    badge: 'Pharmaceutical Facility Management',
    title: 'Validated Cleanroom Operations & cGMP Compliance',
    description: 'Specialised facility operations for pharmaceutical manufacturing plants, biotech formulation labs, and ISO-classified cleanrooms with continuous environmental monitoring.',
    primaryCta: {
      text: 'Explore Pharma Solutions',
      url: '/services/pharmaceutical-facility-management',
    },
    secondaryLink: {
      text: 'Quality & QHSE compliance',
      url: '/qhse',
    },
    image: slide3Image,
    imageAlt: 'NEXAAGEN Pharmaceutical Cleanroom Facility Operations & Sterile Laboratories',
  },
  {
    id: 'hotel-facility-management',
    number: '04',
    badge: 'Hotel Facility Management',
    title: 'Elevating Guest Experiences Across Luxury Hospitality',
    description: 'End-to-end guest service operations, immaculate housekeeping, MEP technical uptime, and front-of-house excellence tailored for 5-star hotels, luxury resorts, and premium clubs.',
    primaryCta: {
      text: 'Explore Hospitality Solutions',
      url: '/sectors/hospitality',
    },
    secondaryLink: {
      text: 'Front of house services',
      url: '/services/front-of-house-concierge',
    },
    image: slide4Image,
    imageAlt: 'NEXAAGEN Luxury Hotel Facility Operations & Hospitality Services',
  },
  {
    id: 'hvac-mechanical-engineering',
    number: '05',
    badge: 'HVAC & Engineering Services',
    title: 'Reliable Technical Maintenance & Central Chiller Operations',
    description: 'Round-the-clock MEP engineering, central chiller plant operations, electrical switchgear maintenance, and predictive diagnostics ensuring 99.98% statutory equipment uptime.',
    primaryCta: {
      text: 'Explore Engineering Services',
      url: '/services/hvac-electrical-mechanical-maintenance',
    },
    secondaryLink: {
      text: 'Energy & sustainability roadmap',
      url: '/services/carbon-energy-management',
    },
    image: slide5Image,
    imageAlt: 'NEXAAGEN HVAC Engineering & Central Chiller Plant Operations',
  },
];

export default heroSlides;
