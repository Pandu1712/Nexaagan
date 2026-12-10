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
    badge: 'Trained Workforce & Facility Operations',
    title: 'Institute-Trained Teams. Ready for Your Organization.',
    description: 'We source talent from reputed institutes, train every professional from basic to advanced levels, and deploy verified housekeeping, hospitality, clinical support, and engineering teams to your site.',
    primaryCta: {
      text: 'Request Trained Workforce',
      url: '/contact',
    },
    secondaryLink: {
      text: 'Explore Services & Roles',
      url: '/services/facilities-management',
    },
    image: slide1Image,
    imageAlt: 'NEXAAGEN Integrated Facility Management & Modern Corporate Workplace Spaces',
  },
  {
    id: 'hospital-facility-management',
    number: '02',
    badge: 'Healthcare & Hospital Staffing',
    title: 'Hospital-Ready Nurses, Ward Support & Clinical Hygiene',
    description: 'Sourced from accredited healthcare institutes and trained in clinical protocols, infection control, and patient care — delivering dependable 24/7 support for hospitals and medical centres.',
    primaryCta: {
      text: 'Explore Hospital Solutions',
      url: '/sectors/healthcare',
    },
    secondaryLink: {
      text: 'View Hospital FM Services',
      url: '/services/hospital-facility-management',
    },
    image: slide2Image,
    imageAlt: 'NEXAAGEN Hospital Facility Management & Sterile Medical Center Operations',
  },
  {
    id: 'pharma-facility-management',
    number: '03',
    badge: 'Pharmaceutical Facility Management',
    title: 'cGMP-Trained Cleanroom Staff & Validated Operations',
    description: 'Specialised personnel sourced from technical institutes and trained from basic to advanced cGMP standards for pharmaceutical plants, biotech labs, and ISO-classified cleanrooms.',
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
    badge: 'Hospitality & Guest Services',
    title: 'Trained Bellboys, Concierge & Luxury Housekeeping',
    description: 'Poised, hospitality-institute trained bellboys, front-desk executives, room attendants, and MEP teams elevating guest experiences across 5-star hotels, resorts, and premium clubs.',
    primaryCta: {
      text: 'Explore Hospitality Solutions',
      url: '/sectors/hospitality',
    },
    secondaryLink: {
      text: 'Front of house & concierge',
      url: '/services/front-of-house-concierge',
    },
    image: slide4Image,
    imageAlt: 'NEXAAGEN Luxury Hotel Facility Operations & Hospitality Services',
  },
  {
    id: 'hvac-mechanical-engineering',
    number: '05',
    badge: 'HVAC & Technical Engineering',
    title: 'Certified MEP Technicians & Central Plant Operations',
    description: 'ITI & diploma-certified engineers trained on advanced chillers, electrical switchgear, and predictive diagnostics — ensuring 99.98% uptime for your organization.',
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
