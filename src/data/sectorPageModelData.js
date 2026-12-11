// Structured Sector Workforce Model Data for all 8 Sectors
// Matches the Campus-to-Workplace Sourcing -> Training -> PO -> Deployment flow

import healthcareHeroImg from '../assets/hero/hero-healthcare-active.jpg';
import hospitalityHeroImg from '../assets/hero/hero-hotel-active.jpg';
import hospitalityLoungeImg from '../assets/hero/hero-hospitality-active.jpg';
import manufacturingHeroImg from '../assets/sectors/sector-manufacturing.jpg';
import pharmaHeroImg from '../assets/hero/hero-pharma-active.jpg';
import dataCentresHeroImg from '../assets/sectors/sector-data-centres.jpg';
import aviationHeroImg from '../assets/news/aviation-global-services.jpg';
import commercialHeroImg from '../assets/sectors/sector-commercial.jpg';
import educationHeroImg from '../assets/sectors/sector-education.jpg';
import retailHeroImg from '../assets/hero/hero-retail-active.jpg';

import nurseCareImg from '../assets/nurses/nurse-patient-care.jpg';
import nurseClinicalImg from '../assets/nurses/nurse-clinical-protective.jpg';
import nurseScrubsImg from '../assets/nurses/nurse-scrubs-stethoscope.jpg';
import pharmaLabImg from '../assets/pharma/pharma-lab-formulation.jpg';
import pharmaCapsulesImg from '../assets/pharma/pharma-manufacturing-capsules.jpg';
import pharmaBiotechImg from '../assets/pharma/pharma-biotech-facility.jpg';
import housekeepingCleanerImg from '../assets/housekeeping/housekeeping-commercial-cleaner.jpg';
import housekeepingMachineImg from '../assets/housekeeping/housekeeping-janitorial-machine.jpg';
import housekeepingRoomImg from '../assets/housekeeping/housekeeping-hotel-room.jpg';
import hotelLobbyImg from '../assets/hotel/hotel-grand-luxury-lobby.jpg';
import hotelReceptionImg from '../assets/hotel/hotel-reception-lounge.jpg';
import eduTeacherImg from '../assets/sectors/education-classroom-teacher.jpg';
import eduTeamImg from '../assets/sectors/education-team-highfive.jpg';
import eduGardenImg from '../assets/sectors/education-garden-sustainable.jpg';
import commercialReceptionistImg from '../assets/sectors/commercial-receptionist.jpg';
import qhseAuditImg from '../assets/qhse/qhse-safety-audit.jpg';

export const SHARED_TRAINING_CARDS = [
  {
    title: 'Clinical & Practical Training',
    image: eduTeacherImg,
  },
  {
    title: 'Hands-on Skill Training',
    image: nurseCareImg,
  },
  {
    title: 'Communication & Workplace Skills',
    image: eduTeamImg,
  },
];

export const SECTOR_PAGE_MODELS = {
  healthcare: {
    heroTitle: 'Healthcare Sector',
    heroSubtitle:
      'Reliable, trained and deployment-ready healthcare workforce for hospitals, clinics and healthcare facilities.',
    heroImage: healthcareHeroImg,
    trustPillars: [
      'Institution Talent Sourcing',
      'Industry-Oriented Training',
      'Skilled Healthcare Professionals',
      'Compliant & Reliable Deployment',
    ],
    servicesHeading: 'Our Services in Healthcare',
    servicesSubheading:
      'Comprehensive workforce solutions to meet diverse healthcare staffing needs.',
    servicesCards: [
      {
        title: 'Registered Nurses',
        desc: 'Qualified, institute-sourced nurses trained for ward, ICU and clinical care.',
        image: nurseScrubsImg,
        to: '/services/hospital-facility-management',
      },
      {
        title: 'Nursing Assistants',
        desc: 'Trained nursing aides supporting clinical teams and daily ward operations.',
        image: nurseClinicalImg,
        to: '/services/hospital-facility-management',
      },
      {
        title: 'Patient Care Assistants',
        desc: 'Compassionate personnel for bedside assistance, mobility and patient support.',
        image: nurseCareImg,
        to: '/services/hospital-facility-management',
      },
      {
        title: 'Hospital Housekeeping',
        desc: 'Certified hospital hygiene crews trained in OT, ICU and NABH infection control.',
        image: housekeepingCleanerImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Medical Equipment Technicians',
        desc: 'Skilled technicians supporting diagnostic, lab and clinical equipment upkeep.',
        image: pharmaLabImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Biomedical Support',
        desc: 'Trained biomedical and hospital utility staff ensuring zero-downtime care.',
        image: pharmaCapsulesImg,
        to: '/services/engineering-services-project-management',
      },
    ],
    howHeading: 'How We Source & Deploy Healthcare Staff',
    sourcingChannels: [
      { title: 'Colleges & Universities', image: educationHeroImg },
      { title: 'Nursing & Allied Health Institutions', image: nurseClinicalImg },
      { title: 'Pharmacy Colleges', image: pharmaBiotechImg },
      { title: 'Partner Training Centers', image: eduTeacherImg },
    ],
    trainingCards: SHARED_TRAINING_CARDS,
  },
  hospitality: {
    heroTitle: 'Hospitality Sector',
    heroSubtitle:
      'Trained bellboys, front-desk executives, room attendants and guest-relations staff for 5-star hotels and resorts.',
    heroImage: hospitalityHeroImg,
    trustPillars: [
      'Hospitality Academy Sourcing',
      '5-Star Etiquette Training',
      'Trained Guest-Care Teams',
      'Compliant & Reliable Deployment',
    ],
    servicesHeading: 'Our Services in Hospitality',
    servicesSubheading:
      'End-to-end hospitality manpower and facility support tailored for premier guest experiences.',
    servicesCards: [
      {
        title: 'Bellboys & Concierge',
        desc: 'Uniformed bell desk and guest-arrival staff trained in 5-star hospitality.',
        image: hospitalityHeroImg,
        to: '/services/front-of-house-concierge',
      },
      {
        title: 'Front-Office & Reception',
        desc: 'Articulate receptionists and lounge hosts for seamless guest check-ins.',
        image: hospitalityLoungeImg,
        to: '/services/hotel-facility-management',
      },
      {
        title: 'Room Attendants & Housekeeping',
        desc: 'Trained room care and public-area housekeeping brigades.',
        image: housekeepingRoomImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Hotel MEP & Maintenance',
        desc: '24/7 HVAC, plumbing, electrical and pool/spa engineering technicians.',
        image: hotelLobbyImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Banquet & F&B Stewards',
        desc: 'Trained banquet setup, lounge and dining-service support staff.',
        image: hotelReceptionImg,
        to: '/services/hotel-facility-management',
      },
      {
        title: 'Resort Grounds & Pest Care',
        desc: 'Horticulture teams and discreet pest-management technicians.',
        image: eduGardenImg,
        to: '/services/landscaping',
      },
    ],
    howHeading: 'How We Source & Deploy Hospitality Staff',
    sourcingChannels: [
      { title: 'Hotel Management Institutes', image: hotelReceptionImg },
      { title: 'Hospitality Academies', image: hospitalityLoungeImg },
      { title: 'ITI Technical Institutes', image: qhseAuditImg },
      { title: 'Partner Training Centers', image: eduTeacherImg },
    ],
    trainingCards: [
      { title: 'Guest Etiquette & Grooming', image: hospitalityLoungeImg },
      { title: 'Hands-on Room & Bell Desk Drills', image: housekeepingRoomImg },
      { title: 'Communication & Workplace Skills', image: eduTeamImg },
    ],
  },
  manufacturing: {
    heroTitle: 'Manufacturing & Pharma Sector',
    heroSubtitle:
      'Skilled plant technicians, cGMP cleanroom operators and industrial housekeeping teams for factories and pharma sites.',
    heroImage: manufacturingHeroImg,
    trustPillars: [
      'ITI & Pharma College Sourcing',
      'cGMP & Industrial Safety Training',
      'Certified Technical Workforce',
      'Compliant & Reliable Deployment',
    ],
    servicesHeading: 'Our Services in Manufacturing & Pharma',
    servicesSubheading:
      'Audit-ready technical, cleanroom and industrial support teams for continuous production uptime.',
    servicesCards: [
      {
        title: 'Production Operators',
        desc: 'Trained assembly-line and production-floor operators for continuous shift output.',
        image: manufacturingHeroImg,
        to: '/services/industrial-commercial-facility-management',
      },
      {
        title: 'ITI Technicians',
        desc: 'Institute-certified ITI trade specialists ready for shop-floor and equipment operations.',
        image: pharmaHeroImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Electrical & Mechanical Technicians',
        desc: 'Skilled technicians handling switchgear, motors, drives, compressors and utilities.',
        image: qhseAuditImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Plant Maintenance',
        desc: 'Preventive and breakdown maintenance teams keeping machinery and lines running smoothly.',
        image: pharmaBiotechImg,
        to: '/services/engineering-services-project-management',
      },
      {
        title: 'Safety Assistants',
        desc: 'EHS-trained safety assistants supporting PPE compliance, permits and hazard checks.',
        image: housekeepingMachineImg,
        to: '/services/consultancy-facility-operations',
      },
      {
        title: 'Industrial Housekeeping',
        desc: '5S shop-floor cleaning, machine-bay upkeep and warehouse sanitisation crews.',
        image: housekeepingCleanerImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
    ],
    howHeading: 'How We Source & Deploy Manufacturing Staff',
    sourcingChannels: [
      { title: 'Engineering & Polytechnic Colleges', image: educationHeroImg },
      { title: 'ITI & Trade Skill Centers', image: manufacturingHeroImg },
      { title: 'Pharmacy & Science Institutes', image: pharmaBiotechImg },
      { title: 'Partner Training Centers', image: eduTeacherImg },
    ],
    trainingCards: [
      { title: 'cGMP & Plant Safety Training', image: pharmaHeroImg },
      { title: 'Hands-on Equipment Drills', image: qhseAuditImg },
      { title: 'Communication & Workplace Skills', image: eduTeamImg },
    ],
  },
  'data-centres': {
    heroTitle: 'Data Centres Sector',
    heroSubtitle:
      'Mission-critical MEP engineers, UPS/chiller operators and contamination-control teams for Tier III & IV facilities.',
    heroImage: dataCentresHeroImg,
    trustPillars: [
      'Technical Institute Sourcing',
      'Zero-Downtime Protocol Training',
      'Certified Critical Engineers',
      '24/7 Shift-Ready Deployment',
    ],
    servicesHeading: 'Our Services in Data Centres',
    servicesSubheading:
      'Specialist critical engineering and white-space hygiene teams protecting 99.99% uptime.',
    servicesCards: [
      {
        title: 'Critical Power & UPS Engineers',
        desc: 'Certified engineers managing HV/LV switchgear, UPS and DG backups.',
        image: dataCentresHeroImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Cooling & Thermal Operators',
        desc: 'Precision CRAC/chiller technicians monitoring server hall environments.',
        image: manufacturingHeroImg,
        to: '/services/engineering-services-project-management',
      },
      {
        title: 'White-Space Cleanroom Care',
        desc: 'ISO 14644 HEPA vacuuming and sub-floor contamination control.',
        image: pharmaHeroImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: '24/7 BMS & Escort Support',
        desc: 'Vetted command-centre operators and vendor access coordinators.',
        image: commercialHeroImg,
        to: '/services/integrated-facility-management',
      },
      {
        title: 'Fire-Suppression Technicians',
        desc: 'Trained specialists inspecting VESDA and clean-agent fire systems.',
        image: qhseAuditImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Facility & Shift Coordinators',
        desc: 'Dedicated site supervisors managing shift handovers and SLA logs.',
        image: commercialReceptionistImg,
        to: '/services/consultancy-facility-operations',
      },
    ],
    howHeading: 'How We Source & Deploy Data Centre Staff',
    sourcingChannels: [
      { title: 'Engineering & Diploma Colleges', image: educationHeroImg },
      { title: 'Electrical & HVAC Institutes', image: dataCentresHeroImg },
      { title: 'Cleanroom Safety Academies', image: pharmaBiotechImg },
      { title: 'Partner Training Centers', image: eduTeacherImg },
    ],
    trainingCards: [
      { title: 'Tier III/IV Uptime Protocols', image: dataCentresHeroImg },
      { title: 'Hands-on Switchgear & Cooling', image: qhseAuditImg },
      { title: 'Communication & Shift Handover', image: eduTeamImg },
    ],
  },
  aviation: {
    heroTitle: 'Aviation Sector',
    heroSubtitle:
      'Security-vetted terminal housekeeping, VIP lounge hospitality and airside technical support for airports.',
    heroImage: aviationHeroImg,
    trustPillars: [
      'Accredited Institute Sourcing',
      'Aviation Hygiene & Etiquette',
      'Security-Cleared Workforce',
      '24/7 Terminal Deployment',
    ],
    servicesHeading: 'Our Services in Aviation',
    servicesSubheading:
      'High-footfall terminal operations, passenger care and technical uptime under one accountable partner.',
    servicesCards: [
      {
        title: 'Terminal Housekeeping Crews',
        desc: '24/7 concourse, boarding-gate and washroom sanitisation teams.',
        image: housekeepingCleanerImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'VIP Lounge & Passenger Concierge',
        desc: 'Uniformed lounge hosts and passenger-assistance specialists.',
        image: hospitalityLoungeImg,
        to: '/services/front-of-house-concierge',
      },
      {
        title: 'Trolley & Airside Support',
        desc: 'Coordinated baggage trolley retrieval and turnaround crews.',
        image: aviationHeroImg,
        to: '/services/integrated-facility-management',
      },
      {
        title: 'Terminal MEP Technicians',
        desc: 'Certified HVAC, lighting and utility maintenance specialists.',
        image: qhseAuditImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Cabin & Hangar Cleaning',
        desc: 'Time-bound turnaround crews for aircraft cabins and hangars.',
        image: housekeepingMachineImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Airside Pest & Hygiene',
        desc: 'Licensed pest management protecting terminal food and cargo zones.',
        image: eduGardenImg,
        to: '/services/pest-control',
      },
    ],
    howHeading: 'How We Source & Deploy Aviation Staff',
    sourcingChannels: [
      { title: 'Aviation & Hospitality Colleges', image: hospitalityLoungeImg },
      { title: 'Colleges & Universities', image: educationHeroImg },
      { title: 'ITI Technical Institutes', image: qhseAuditImg },
      { title: 'Partner Training Centers', image: eduTeacherImg },
    ],
    trainingCards: [
      { title: 'Airport Security & Safety Induction', image: aviationHeroImg },
      { title: 'Hands-on Terminal Hygiene', image: housekeepingMachineImg },
      { title: 'Passenger Care & Communication', image: eduTeamImg },
    ],
  },
  commercial: {
    heroTitle: 'Commercial Sector',
    heroSubtitle:
      'Polished corporate receptionists, office housekeeping and BMS/MEP engineers for modern business parks.',
    heroImage: commercialHeroImg,
    trustPillars: [
      'College & Institute Sourcing',
      'Corporate Etiquette Training',
      'Skilled Workplace Teams',
      'Compliant & Reliable Deployment',
    ],
    servicesHeading: 'Our Services in Commercial',
    servicesSubheading:
      'Complete workplace staffing and facility operations keeping corporate campuses productive.',
    servicesCards: [
      {
        title: 'Corporate Front-of-House',
        desc: 'Trained receptionists, concierge desks and visitor-management staff.',
        image: commercialReceptionistImg,
        to: '/services/front-of-house-concierge',
      },
      {
        title: 'Office Housekeeping & Pantry',
        desc: 'Uniformed janitorial teams and executive boardroom stewards.',
        image: housekeepingCleanerImg,
        to: '/services/housekeeping-technical-maintenance',
      },
      {
        title: 'HVAC & Building Engineers',
        desc: 'On-site MEP technicians managing chillers, power and BMS.',
        image: qhseAuditImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Campus Grounds & Hygiene',
        desc: 'Landscaping, façade cleaning and eco-safe pest management.',
        image: eduGardenImg,
        to: '/services/landscaping',
      },
      {
        title: 'Mailroom & Desk Coordinators',
        desc: 'Trained logistics, AV-room and workplace helpdesk coordinators.',
        image: commercialHeroImg,
        to: '/services/integrated-facility-management',
      },
      {
        title: 'High-Rise Façade Cleaners',
        desc: 'Certified glass and exterior curtain-wall maintenance teams.',
        image: housekeepingMachineImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
    ],
    howHeading: 'How We Source & Deploy Commercial Staff',
    sourcingChannels: [
      { title: 'Colleges & Universities', image: educationHeroImg },
      { title: 'Hospitality & Front-Desk Academies', image: commercialReceptionistImg },
      { title: 'ITI Technical Institutes', image: qhseAuditImg },
      { title: 'Partner Training Centers', image: eduTeacherImg },
    ],
    trainingCards: [
      { title: 'Workplace & SOP Training', image: eduTeacherImg },
      { title: 'Hands-on Facility Operations', image: housekeepingCleanerImg },
      { title: 'Communication & Client Etiquette', image: commercialReceptionistImg },
    ],
  },
  education: {
    heroTitle: 'Education Sector',
    heroSubtitle:
      'Background-verified campus housekeeping, hostel support, lab attendants and maintenance staff for institutions.',
    heroImage: educationHeroImg,
    trustPillars: [
      'Verified Campus Sourcing',
      'Child-Safe & SOP Training',
      'Dedicated Campus Teams',
      'Compliant & Reliable Deployment',
    ],
    servicesHeading: 'Our Services in Education',
    servicesSubheading:
      'Safe, hygienic and well-maintained learning environments across schools, colleges and universities.',
    servicesCards: [
      {
        title: 'Campus & Classroom Housekeeping',
        desc: 'Vetted cleaning teams for lecture halls, libraries and restrooms.',
        image: housekeepingCleanerImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Hostel & Dining Support',
        desc: 'Dependable residential caretakers and hygienic dining-hall staff.',
        image: eduTeamImg,
        to: '/services/housekeeping-technical-maintenance',
      },
      {
        title: 'Campus Electrical & Plumbing',
        desc: 'ITI-certified technicians maintaining classrooms, labs and utilities.',
        image: qhseAuditImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Grounds & Sports Turf Care',
        desc: 'Trained gardeners maintaining athletic fields and green campuses.',
        image: eduGardenImg,
        to: '/services/landscaping',
      },
      {
        title: 'Lab & Workshop Attendants',
        desc: 'Trained assistants supporting science labs and equipment upkeep.',
        image: pharmaLabImg,
        to: '/services/integrated-facility-management',
      },
      {
        title: 'Visitor Desk & Escort Staff',
        desc: 'Background-checked front-office and campus coordination staff.',
        image: commercialReceptionistImg,
        to: '/services/front-of-house-concierge',
      },
    ],
    howHeading: 'How We Source & Deploy Education Staff',
    sourcingChannels: [
      { title: 'Colleges & Universities', image: educationHeroImg },
      { title: 'Vocational Skill Centers', image: eduTeacherImg },
      { title: 'ITI Technical Institutes', image: qhseAuditImg },
      { title: 'Partner Training Centers', image: eduTeamImg },
    ],
    trainingCards: [
      { title: 'Campus Safety & Hygiene Training', image: eduTeacherImg },
      { title: 'Hands-on Maintenance & Grounds', image: eduGardenImg },
      { title: 'Communication & Student Support', image: eduTeamImg },
    ],
  },
  retail: {
    heroTitle: 'Retail Sector',
    heroSubtitle:
      'High-visibility mall housekeeping, customer helpdesk and retail engineering teams for shopping centres.',
    heroImage: retailHeroImg,
    trustPillars: [
      'Retail & Service Sourcing',
      'Peak-Hour Operations Training',
      'Uniformed Atrium Teams',
      'Compliant & Reliable Deployment',
    ],
    servicesHeading: 'Our Services in Retail',
    servicesSubheading:
      'Spotless malls, attentive shopper helpdesks and uninterrupted retail utility operations.',
    servicesCards: [
      {
        title: 'Mall Atrium & Scrubber Crews',
        desc: 'Uniformed operators keeping marble floors and glass railings spotless.',
        image: retailHeroImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Customer Helpdesk & Concierge',
        desc: 'Friendly mall information-desk executives assisting shoppers.',
        image: commercialReceptionistImg,
        to: '/services/front-of-house-concierge',
      },
      {
        title: 'Food-Court & Washroom Care',
        desc: 'Peak-hour sanitisation and table-clearing attendants.',
        image: housekeepingMachineImg,
        to: '/services/housekeeping-technical-maintenance',
      },
      {
        title: 'Mall HVAC & DG Technicians',
        desc: '24/7 central cooling, escalator-area lighting and power support.',
        image: qhseAuditImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Storefront Glass & High-Level',
        desc: 'Specialised cleaners keeping glass balustrades and facades spotless.',
        image: housekeepingCleanerImg,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Loading-Bay & Pest Control',
        desc: 'Trained waste-segregation and food-safe pest control crews.',
        image: eduGardenImg,
        to: '/services/pest-control',
      },
    ],
    howHeading: 'How We Source & Deploy Retail Staff',
    sourcingChannels: [
      { title: 'Colleges & Universities', image: educationHeroImg },
      { title: 'Retail & Hospitality Institutes', image: commercialReceptionistImg },
      { title: 'ITI Technical Institutes', image: qhseAuditImg },
      { title: 'Partner Training Centers', image: eduTeacherImg },
    ],
    trainingCards: [
      { title: 'Shopper Experience & SOP Training', image: eduTeacherImg },
      { title: 'Hands-on Scrubber & Mall Care', image: retailHeroImg },
      { title: 'Communication & Helpdesk Skills', image: eduTeamImg },
    ],
  },
};

export const OTHER_SECTOR_CARDS = [
  { id: 'manufacturing', title: 'Manufacturing', image: manufacturingHeroImg },
  { id: 'healthcare', title: 'Healthcare', image: healthcareHeroImg },
  { id: 'aviation', title: 'Aviation', image: aviationHeroImg },
  { id: 'commercial', title: 'Commercial', image: commercialHeroImg },
  { id: 'education', title: 'Education', image: educationHeroImg },
  { id: 'retail', title: 'Retail', image: retailHeroImg },
  { id: 'hospitality', title: 'Hospitality', image: hospitalityHeroImg },
  { id: 'data-centres', title: 'Data Centres', image: dataCentresHeroImg },
];
