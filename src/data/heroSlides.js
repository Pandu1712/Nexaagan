// NEXAAGEN Corporate Hero Carousel Data
// 9 Realistic slides scrolling across all core sectors & facility services:
// Hospitality, Data Centres, Healthcare, Aviation, Pharma, Hotel, Manufacturing, Retail & Commercial

import hospitalityImg from '../assets/hero/hero-hospitality-active.jpg';
import dataCentresImg from '../assets/sectors/sector-data-centres.jpg';
import healthcareImg from '../assets/hero/hero-healthcare-active.jpg';
import aviationImg from '../assets/news/aviation-global-services.jpg';
import pharmaImg from '../assets/hero/hero-pharma-active.jpg';
import hotelImg from '../assets/hero/hero-hotel-active.jpg';
import manufacturingImg from '../assets/sectors/sector-manufacturing.jpg';
import retailImg from '../assets/hero/hero-retail-active.jpg';
import commercialImg from '../assets/sectors/sector-commercial.jpg';

export const heroSlides = [
  {
    id: 'hospitality',
    number: '01',
    badge: 'Hospitality Services',
    service: 'Concierge & Guest Service Teams',
    title: 'Trained Bellboys, Concierge & Guest Experience Teams',
    description:
      'Sourced from reputed hospitality institutes and trained from basic to advanced service etiquette — delivering attentive guest care, front-of-house, and housekeeping teams for premier venues.',
    primaryCta: {
      text: 'Explore Hospitality Solutions',
      url: '/sectors/hospitality',
    },
    secondaryLink: {
      text: 'Front of house & concierge',
      url: '/services/front-of-house-concierge',
    },
    image: hospitalityImg,
    imageAlt: 'NEXAAGEN Hospitality Front-of-House & Guest Reception Operations',
  },
  {
    id: 'data-centres',
    number: '02',
    badge: 'Data Centres',
    service: 'Critical Uptime & MEP Technicians',
    title: 'Mission-Critical Uptime & Certified Technical Staff',
    description:
      'Institute-certified MEP engineers, UPS/chiller operators, and contamination-control teams deployed 24/7 to protect Tier III and Tier IV data centre availability.',
    primaryCta: {
      text: 'Explore Data Centre Solutions',
      url: '/sectors/data-centres',
    },
    secondaryLink: {
      text: 'HVAC & MEP Engineering',
      url: '/services/hvac-electrical-mechanical-maintenance',
    },
    image: dataCentresImg,
    imageAlt: 'NEXAAGEN Critical Data Centre Infrastructure & Server Hall Operations',
  },
  {
    id: 'healthcare',
    number: '03',
    badge: 'Healthcare & Hospitals',
    service: 'Nurses, Ward Support & Clinical Hygiene',
    title: 'Institute-Trained Nurses, Ward Support & Clinical Hygiene',
    description:
      'Recruited from accredited healthcare institutes and trained in clinical protocols, infection prevention, and patient care — delivering dependable 24/7 support for hospitals and clinics.',
    primaryCta: {
      text: 'Explore Healthcare Solutions',
      url: '/sectors/healthcare',
    },
    secondaryLink: {
      text: 'Hospital Facility Management',
      url: '/services/hospital-facility-management',
    },
    image: healthcareImg,
    imageAlt: 'NEXAAGEN Healthcare Nursing Support & Hospital Station Operations',
  },
  {
    id: 'aviation',
    number: '04',
    badge: 'Aviation & Terminals',
    service: 'Terminal Operations & Passenger Hygiene',
    title: 'High-Footfall Terminal Operations & Passenger Hygiene',
    description:
      'Background-verified terminal housekeeping, lounge hospitality, airside facility support, and MEP technicians keeping airport terminals spotless, safe, and running on schedule.',
    primaryCta: {
      text: 'Explore Aviation Solutions',
      url: '/sectors/aviation',
    },
    secondaryLink: {
      text: 'Cleaning & Sanitisation',
      url: '/services/cleaning-sanitisation-hygiene',
    },
    image: aviationImg,
    imageAlt: 'NEXAAGEN Aviation Terminal Facility Operations & Passenger Services',
  },
  {
    id: 'pharma',
    number: '05',
    badge: 'Pharmaceutical Facilities',
    service: 'cGMP Cleanroom & Plant Staff',
    title: 'cGMP-Trained Cleanroom Staff & Validated Operations',
    description:
      'Specialised personnel sourced from technical institutes and trained from basic to advanced cGMP standards for pharmaceutical plants, biotech labs, and ISO-classified cleanrooms.',
    primaryCta: {
      text: 'Explore Pharma Solutions',
      url: '/services/pharmaceutical-facility-management',
    },
    secondaryLink: {
      text: 'Quality & QHSE Compliance',
      url: '/qhse',
    },
    image: pharmaImg,
    imageAlt: 'NEXAAGEN Pharmaceutical Cleanroom Technician & Sterile Operations',
  },
  {
    id: 'hotel',
    number: '06',
    badge: 'Hotel Facility Management',
    service: 'Bell Desk, Housekeeping & Engineering',
    title: 'Immaculate Room Care, Bell Desk & 5-Star Engineering',
    description:
      'Dedicated hotel housekeeping brigades, uniformed bellboys, banquet support, and 24/7 MEP technicians tailored for luxury hotels, resorts, and executive clubs.',
    primaryCta: {
      text: 'Explore Hotel Solutions',
      url: '/services/hotel-facility-management',
    },
    secondaryLink: {
      text: 'Request Staff Deployment',
      url: '/contact',
    },
    image: hotelImg,
    imageAlt: 'NEXAAGEN Luxury Hotel Lobby & Hospitality Facility Management',
  },
  {
    id: 'manufacturing',
    number: '07',
    badge: 'Manufacturing & Industrial',
    service: 'Plant Maintenance & Industrial Safety',
    title: 'Plant Maintenance, Industrial Safety & Skilled Workforce',
    description:
      'ITI-certified technicians, production-floor housekeeping, and utility maintenance teams trained in industrial safety and audit readiness for factories and industrial parks.',
    primaryCta: {
      text: 'Explore Manufacturing Solutions',
      url: '/sectors/manufacturing',
    },
    secondaryLink: {
      text: 'Industrial & Commercial FM',
      url: '/services/industrial-commercial-facility-management',
    },
    image: manufacturingImg,
    imageAlt: 'NEXAAGEN Manufacturing Plant Operations & Industrial Facility Services',
  },
  {
    id: 'retail',
    number: '08',
    badge: 'Retail & Shopping Malls',
    service: 'Mall Housekeeping & Helpdesk Teams',
    title: 'Spotless Mall Environments & High-Traffic Support Teams',
    description:
      'Trained atrium housekeeping, washroom hygiene teams, concierge desks, and technical maintenance crews creating welcoming retail experiences for shoppers and brands.',
    primaryCta: {
      text: 'Explore Retail Solutions',
      url: '/sectors/retail',
    },
    secondaryLink: {
      text: 'Pest Control & Hygiene',
      url: '/services/pest-control',
    },
    image: retailImg,
    imageAlt: 'NEXAAGEN Retail & Shopping Mall Facility Operations',
  },
  {
    id: 'commercial',
    number: '09',
    badge: 'Commercial & Corporate Campuses',
    service: 'Integrated Workplace & Front Desk Teams',
    title: 'Integrated Workplace Teams for Modern Enterprises',
    description:
      'From corporate receptionists and housekeeping teams to HVAC engineers and groundskeeping, we supply trained, compliance-ready manpower under one accountable contract.',
    primaryCta: {
      text: 'Explore Commercial Solutions',
      url: '/sectors/commercial',
    },
    secondaryLink: {
      text: 'Integrated Facility Management',
      url: '/services/integrated-facility-management',
    },
    image: commercialImg,
    imageAlt: 'NEXAAGEN Commercial Corporate Campus & Workplace Facility Management',
  },
];

export default heroSlides;
