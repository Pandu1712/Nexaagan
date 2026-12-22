import industrialHousekeeping from '../assets/industry/industrial.webp';
import campusCanteen from '../assets/industry/canteen.webp';
import banquetService from '../assets/industry/banquet.webp';
import hotelInstitute from '../assets/industry/institute.webp';
import guestEtiquette from '../assets/industry/etiquette.webp';
import workplaceTraining from '../assets/industry/sop.webp';
// Structured Sector Workforce Model Data for all sectors
// Matches the Campus-to-Workplace Sourcing -> Training -> PO -> Deployment flow

import { img } from './imageLibrary';
import healthcareHeroImg from '../assets/hero/hero-healthcare-active.jpg';
import hospitalityHeroImg from '../assets/hero/hero-hotel-active.jpg';
import hospitalityLoungeImg from '../assets/hero/hero-hospitality-active.jpg';
import manufacturingHeroImg from '../assets/sectors/sector-manufacturing.jpg';
import pharmaHeroImg from '../assets/hero/hero-pharma-active.jpg';
import dataCentresHeroImg from '../assets/sectors/sector-data-centres.jpg';
import aviationHeroImg from '../assets/news/aviation-global-services.jpg';
import commercialHeroImg from '../assets/industry/commercial.webp';
import educationHeroImg from '../assets/sectors/sector-education.jpg';

import nurseCareImg from '../assets/nurses/nurse-patient-care.jpg';
import nurseStethoscopeImg from '../assets/nurses/nurse-scrubs-stethoscope.jpg';
import clinicalEquipmentRoomImg from '../assets/nurses/nurses-hospital-station.jpg';
import pharmacyTabletsImg from '../assets/pharma/pharma-lab-formulation.jpg';
import hotelElevation from '../assets/industry/hotel.webp';
import hotelRoomTurndownImg from '../assets/housekeeping/housekeeping-hotel-room.jpg';
import ppeCleanerImg from '../assets/housekeeping/housekeeping-commercial-cleaner.jpg';
import pharmaBiotechImg from '../assets/pharma/pharma-biotech-facility.jpg';
import commercialReceptionistImg from '../assets/sectors/commercial-receptionist.jpg';

import workforceHealthcareImg from '../assets/workforce/workforce-healthcare.jpg';
import workforceHospitalityImg from '../assets/workforce/workforce-hospitality.jpg';
import workforceManufacturingImg from '../assets/workforce/workforce-manufacturing.jpg';
import workforceDataCentresImg from '../assets/workforce/workforce-data-centres.jpg';
import workforceAviationImg from '../assets/workforce/workforce-aviation.jpg';
import workforceCommercialImg from '../assets/workforce/workforce-commercial.jpg';
import workforceEducationImg from '../assets/workforce/workforce-education.jpg';

export const SHARED_TRAINING_CARDS = [
  {
    title: 'Clinical & Practical Training',
    image: img.clinicalTech,
  },
  {
    title: 'Hands-on Skill Training',
    image: nurseCareImg,
  },
  {
    title: 'Communication & Workplace Skills',
    image: img.presentation,
  },
];

export const SECTOR_PAGE_MODELS = {
  hospitals: {
    heroTitle: 'Hospitals',
    heroSubtitle:
      'Reliable, trained and deployment-ready hospital teams for wards, operating theatres and patient support.',
    heroImage: healthcareHeroImg,
    housekeepingImage: ppeCleanerImg,
    trustPillars: [
      'Institution Talent Sourcing',
      'Industry-Oriented Training',
      'Skilled Hospital Professionals',
      'Compliant & Reliable Deployment',
    ],
    servicesHeading: 'Our Services for Hospitals',
    servicesSubheading:
      'Comprehensive workforce solutions to meet diverse hospital staffing needs.',
    servicesCards: [
      {
        title: 'Registered Nurses',
        desc: 'Qualified, institute-sourced nurses trained for ward, ICU and clinical care.',
        image: img.hospitalCorridor,
        to: '/services/hospital-facility-management',
      },
      {
        title: 'Nursing Assistants',
        desc: 'Trained nursing aides supporting clinical teams and daily ward operations.',
        image: nurseStethoscopeImg,
        to: '/services/hospital-facility-management',
      },
      {
        title: 'Patient Care Assistants',
        desc: 'Compassionate personnel for bedside assistance, mobility and patient support.',
        image: img.patientCare,
        to: '/services/hospital-facility-management',
      },
      {
        title: 'Hospital Housekeeping',
        desc: 'Certified hospital hygiene crews trained in OT, ICU and NABH infection control.',
        image: img.surfaceCleaning,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Medical Equipment Technicians',
        desc: 'Skilled technicians supporting diagnostic, lab and clinical equipment upkeep.',
        image: clinicalEquipmentRoomImg,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Biomedical Support',
        desc: 'Trained biomedical and hospital utility staff ensuring zero-downtime care.',
        image: img.labMicroscope,
        to: '/services/engineering-services-project-management',
      },
    ],
    howHeading: 'How We Source & Deploy Hospital Staff',
    sourcingChannels: [
      { title: 'Colleges & Universities', image: img.students },
      { title: 'Nursing & Allied Health Institutions', image: img.hospitalWard },
      { title: 'Pharmacy Colleges', image: pharmacyTabletsImg },
      { title: 'Skill & Training Centers', image: img.trainingRoom },
    ],
    trainingCards: SHARED_TRAINING_CARDS,
    uniformShowcase: {
      title: 'Hospital Workforce & Branded Uniforms',
      subtitle:
        'Designed around the Nexaagen royal purple & metallic gold emblem, our clinical and hospital hygiene attire ensures instant role recognition, infection-control compliance, and patient confidence.',
      image: workforceHealthcareImg,
      roles: [
        {
          role: 'Nurses & Clinical Technicians',
          attire: 'Deep royal purple antimicrobial scrubs with metallic gold V-neck & pocket piping and embroidered chest emblem.',
        },
        {
          role: 'Hospital Housekeeping',
          attire: 'Crisp white & royal purple utility tunic with gold collar trim and colour-coded ward ID lanyard.',
        },
        {
          role: 'Biomedical & Support Staff',
          attire: 'Breathable purple-trimmed clinical coat with badge-verified Nexaagen branding.',
        },
      ],
    },
  },
  'hotel-industry': {
    heroTitle: 'Hotel Industry',
    heroSubtitle:
      'Trained bellboys, front-desk executives, room attendants and guest-relations staff for 5-star hotels and resorts.',
    heroImage: hotelElevation,
    housekeepingImage: img.dustMop,
    trustPillars: [
      'Hotel Management Institutes',
      '5-Star Etiquette Training',
      'Trained Guest-Care Teams',
      'Compliant & Reliable Deployment',
    ],
    servicesHeading: 'Our Services for Hotels',
    servicesSubheading:
      'End-to-end hotel staffing and facility support tailored for premier guest experiences.',
    servicesCards: [
      {
        title: 'Bellboys & Concierge Staff',
        desc: 'Uniformed bell desk and guest-arrival staff trained in 5-star hospitality.',
        image: hospitalityHeroImg,
        to: '/services/front-of-house-concierge',
      },
      {
        title: 'Front-Office & Receptionists',
        desc: 'Articulate receptionists and lounge hosts for seamless guest check-ins.',
        image: hospitalityLoungeImg,
        to: '/services/hotel-facility-management',
      },
      {
        title: 'Room Attendants & Housekeeping',
        desc: 'Trained room care and public-area housekeeping brigades.',
        image: img.hotelRoom,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Hotel MEP Technicians',
        desc: '24/7 HVAC, plumbing, electrical and pool/spa engineering technicians.',
        image: img.plantEngineers,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Banquet & F&B Stewards',
        desc: 'Trained banquet setup, lounge and dining-service support staff.',
        image: banquetService,
        to: '/services/hotel-facility-management',
      },
      {
        title: 'Resort Grounds & Pool Staff',
        desc: 'Horticulture teams and discreet pool & perimeter care technicians.',
        image: img.resortPool,
        to: '/services/landscaping',
      },
    ],
    howHeading: 'How We Source & Deploy Hotel Staff',
    sourcingChannels: [
      { title: 'Hotel Management Institutes', image: hotelInstitute },
      { title: 'Hospitality Academies', image: img.barista },
      { title: 'ITI Technical Institutes', image: img.apprentices },
      { title: 'Skill & Training Centers', image: img.trainingRoom },
    ],
    trainingCards: [
      { title: 'Guest Etiquette & Grooming', image: guestEtiquette },
      { title: 'Hands-on Room & Bell Desk Drills', image: hotelRoomTurndownImg },
      { title: 'Communication & Workplace Skills', image: img.presentation },
    ],
    uniformShowcase: {
      title: 'Hotel Workforce & 5-Star Attire',
      subtitle:
        'Tailored in Nexaagen’s signature deep royal purple with brushed gold accents, our hospitality uniforms project understated luxury across lobbies, lounges, and guest floors.',
      image: workforceHospitalityImg,
      roles: [
        {
          role: 'Front-Desk Executives',
          attire: 'Tailored royal purple formal blazer with metallic gold lapel piping, crisp white shirt & embroidered emblem.',
        },
        {
          role: 'Concierge & Bell Desk',
          attire: 'Structured royal purple bandhgala jacket with gold buttons and signature Nexaagen chest crest.',
        },
        {
          role: 'Room & Floor Attendants',
          attire: 'Asymmetric royal purple & cream hospitality tunic with gold piping for effortless movement.',
        },
      ],
    },
  },
  manufacturing: {
    heroTitle: 'Manufacturing Sector',
    heroSubtitle:
      'Skilled plant technicians, cGMP cleanroom operators and industrial housekeeping teams for industrial plants.',
    heroImage: manufacturingHeroImg,
    housekeepingImage: ppeCleanerImg,
    trustPillars: [
      'Technical Institute Sourcing',
      'cGMP & Industrial Safety Training',
      'Certified Technical Workforce',
      'Compliant & Reliable Deployment',
    ],
    servicesHeading: 'Our Services in Manufacturing',
    servicesSubheading:
      'Audit-ready technical, cleanroom and industrial support teams for continuous production uptime.',
    servicesCards: [
      {
        title: 'Production Operators',
        desc: 'Trained assembly-line and production-floor operators for continuous shift output.',
        image: img.plantLaptop,
        to: '/services/industrial-commercial-facility-management',
      },
      {
        title: 'ITI Technicians',
        desc: 'Institute-certified ITI trade specialists ready for shop-floor and equipment operations.',
        image: img.electricianWiring,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Electrical & Mechanical Technicians',
        desc: 'Skilled technicians handling switchgear, motors, drives, compressors and utilities.',
        image: img.electricianPanel,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Plant Maintenance',
        desc: 'Preventive and breakdown maintenance teams keeping machinery and lines running smoothly.',
        image: img.plantEngineers,
        to: '/services/engineering-services-project-management',
      },
      {
        title: 'Safety Assistants',
        desc: 'EHS-trained safety assistants supporting PPE compliance, permits and hazard checks.',
        image: img.safetyAudit,
        to: '/services/consultancy-facility-operations',
      },
      {
        title: 'Industrial Housekeeping',
        desc: '5S shop-floor cleaning, machine-bay upkeep and warehouse sanitisation crews.',
        image: industrialHousekeeping,
        to: '/services/cleaning-sanitisation-hygiene',
      },
    ],
    howHeading: 'How We Source & Deploy Manufacturing Staff',
    sourcingChannels: [
      { title: 'Engineering & Polytechnic Colleges', image: img.students },
      { title: 'ITI & Trade Skill Centers', image: img.apprentices },
      { title: 'Pharmacy & Science Institutes', image: pharmaBiotechImg },
      { title: 'Skill & Training Centers', image: img.trainingRoom },
    ],
    trainingCards: [
      { title: 'cGMP & Plant Safety Training', image: pharmaHeroImg },
      { title: 'Hands-on Equipment Drills', image: img.factoryEngineer },
      { title: 'Communication & Workplace Skills', image: img.presentation },
    ],
    uniformShowcase: {
      title: 'Manufacturing Workforce Uniforms',
      subtitle:
        'Built for shop-floor visibility and cleanroom discipline, combining high-durability royal purple workwear with metallic gold reflective accents and full PPE integration.',
      image: workforceManufacturingImg,
      roles: [
        {
          role: 'Plant & Maintenance Engineers',
          attire: 'Heavy-duty royal purple utility jacket with gold reflective shoulder stripes, safety helmet & eyewear.',
        },
        {
          role: 'Quality & Cleanroom Technicians',
          attire: 'Lint-free royal purple & gold-trimmed technical polo paired with cGMP-compliant PPE.',
        },
        {
          role: '5S & Safety Housekeeping',
          attire: 'High-visibility purple workwear coveralls with embroidered Nexaagen emblem and protective gear.',
        },
      ],
    },
  },
  'data-centres': {
    heroTitle: 'Data Centres Sector',
    heroSubtitle:
      'Mission-critical MEP engineers, UPS/chiller operators and contamination-control teams for Tier III & IV facilities.',
    heroImage: dataCentresHeroImg,
    housekeepingImage: img.dustMop,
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
        title: 'Data Centre Operators',
        desc: '24/7 command-centre operators monitoring DCIM, BMS alarms and shift handovers.',
        image: img.controlRoom,
        to: '/services/integrated-facility-management',
      },
      {
        title: 'Electrical Technicians',
        desc: 'Certified technicians managing HV/LV switchgear, UPS banks and DG backups.',
        image: img.switchgear,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'HVAC Technicians',
        desc: 'Precision CRAC, chiller and thermal cooling specialists protecting server halls.',
        image: img.plantEngineers,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Server Infrastructure Support',
        desc: 'Trained white-space cleanroom and rack-area support staff for Tier III/IV sites.',
        image: img.serverRacks,
        to: '/services/engineering-services-project-management',
      },
      {
        title: 'Facility Technicians',
        desc: 'Multi-skilled facility technicians maintaining access, fire-safety and site upkeep.',
        image: img.plantLaptop,
        to: '/services/consultancy-facility-operations',
      },
    ],
    howHeading: 'How We Source & Deploy Data Centre Staff',
    sourcingChannels: [
      { title: 'Engineering & Diploma Colleges', image: img.students },
      { title: 'Electrical & HVAC Institutes', image: img.networkCabling },
      { title: 'Cleanroom Safety Academies', image: img.pharmaCleanroom },
      { title: 'Skill & Training Centers', image: img.trainingRoom },
    ],
    trainingCards: [
      { title: 'Tier III/IV Uptime Protocols', image: img.serverAisle },
      { title: 'Hands-on Switchgear & Cooling', image: img.electricianWiring },
      { title: 'Communication & Shift Handover', image: img.presentation },
    ],
    uniformShowcase: {
      title: 'Critical Environment & ESD-Safe Uniforms',
      subtitle:
        'Engineered for Tier III/IV white-space and power zones, our anti-static royal purple and gold uniforms meet strict data centre security and particle-control protocols.',
      image: workforceDataCentresImg,
      roles: [
        {
          role: 'Critical Facility Engineers',
          attire: 'ESD-safe royal purple technical polo with metallic gold collar trim and charcoal anti-static trousers.',
        },
        {
          role: 'White-Space Technicians',
          attire: 'Lightweight anti-static royal purple zip jacket with gold cuff piping and embroidered chest logo.',
        },
        {
          role: 'Cleared Site Operations',
          attire: 'Integrated biometric access badge holder and zero-lint fabric construction.',
        },
      ],
    },
  },
  aviation: {
    heroTitle: 'Aviation Sector',
    heroSubtitle:
      'Security-vetted terminal housekeeping, VIP lounge hospitality and airside technical support for airports.',
    heroImage: aviationHeroImg,
    housekeepingImage: img.retailCleaning,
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
        title: 'Ground Support Staff',
        desc: 'Security-cleared ramp, baggage-trolley and turnaround support crews.',
        image: img.aircraftAtGate,
        to: '/services/integrated-facility-management',
      },
      {
        title: 'Terminal Housekeeping',
        desc: '24/7 concourse, boarding-gate and high-traffic washroom sanitisation teams.',
        image: img.disinfection,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Facility Technicians',
        desc: 'Certified HVAC, lighting and terminal utility maintenance specialists.',
        image: img.electricianWiring,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Customer Support',
        desc: 'Uniformed lounge hosts, helpdesk and passenger-assistance staff.',
        image: img.airportLounge,
        to: '/services/front-of-house-concierge',
      },
      {
        title: 'Operations Assistants',
        desc: 'Trained terminal coordinators supporting flight-bay and facility operations.',
        image: img.airportArrivals,
        to: '/services/consultancy-facility-operations',
      },
    ],
    howHeading: 'How We Source & Deploy Aviation Staff',
    sourcingChannels: [
      { title: 'Aviation & Hospitality Colleges', image: hospitalityLoungeImg },
      { title: 'Colleges & Universities', image: img.students },
      { title: 'ITI Technical Institutes', image: img.apprentices },
      { title: 'Skill & Training Centers', image: img.trainingRoom },
    ],
    trainingCards: [
      { title: 'Airport Security & Safety Induction', image: img.airportConcourse },
      { title: 'Hands-on Terminal Hygiene', image: img.surfaceCleaning },
      { title: 'Passenger Care & Communication', image: img.presentation },
    ],
    uniformShowcase: {
      title: 'Aviation & Terminal Workforce Attire',
      subtitle:
        'Crafted for high-visibility passenger service and airside operations, uniting authoritative royal purple tailoring with gold trim and airport-cleared credentialing.',
      image: workforceAviationImg,
      roles: [
        {
          role: 'Guest Services & Lounges',
          attire: 'Tailored royal purple waistcoat over crisp white shirt with gold trim, scarf accent & chest crest.',
        },
        {
          role: 'Terminal Operations Supervisors',
          attire: 'Structured royal purple & gold-piped aviation blazer with security lanyard and gold tie.',
        },
        {
          role: 'Ground & Hygiene Technicians',
          attire: 'Durable royal purple utility polo with gold shoulder piping for 24/7 concourse deployment.',
        },
      ],
    },
  },
  commercial: {
    heroTitle: 'Commercial Sector',
    heroSubtitle:
      'Polished corporate receptionists, office housekeeping and BMS/MEP engineers for modern business parks.',
    heroImage: commercialHeroImg,
    housekeepingImage: ppeCleanerImg,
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
        title: 'Front Desk & Reception Staff',
        desc: 'Trained receptionists, concierge desks and visitor-management staff.',
        image: commercialReceptionistImg,
        to: '/services/front-of-house-concierge',
      },
      {
        title: 'Corporate Housekeeping Staff',
        desc: 'Uniformed janitorial teams keeping workstations and boardrooms spotless.',
        image: img.surfaceCleaning,
        to: '/services/housekeeping-technical-maintenance',
      },
      {
        title: 'HVAC & Electrical Technicians',
        desc: 'On-site MEP technicians managing chillers, power and BMS.',
        image: img.electricianPanel,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Pantry & Office Support',
        desc: 'Executive pantry stewards, mailroom and AV-room support staff.',
        image: img.barista,
        to: '/services/integrated-facility-management',
      },
      {
        title: 'Facility Coordinators',
        desc: 'Dedicated site coordinators handling workplace helpdesk and vendor logs.',
        image: img.fmWorkplace,
        to: '/services/consultancy-facility-operations',
      },
      {
        title: 'Grounds & Façade Crew',
        desc: 'Certified exterior glass cleaning, landscaping and pest-care teams.',
        image: img.groundsMower,
        to: '/services/landscaping',
      },
    ],
    howHeading: 'How We Source & Deploy Commercial Staff',
    sourcingChannels: [
      { title: 'Colleges & Universities', image: img.students },
      { title: 'Hospitality & Front-Desk Academies', image: img.classroom },
      { title: 'ITI Technical Institutes', image: img.apprentices },
      { title: 'Skill & Training Centers', image: img.trainingRoom },
    ],
    trainingCards: [
      { title: 'Workplace & SOP Training', image: workplaceTraining },
      { title: 'Hands-on Facility Operations', image: img.dustMop },
      { title: 'Communication & Client Etiquette', image: img.handshake },
    ],
    uniformShowcase: {
      title: 'Corporate & Grade-A Office Uniforms',
      subtitle:
        'Polished executive styling in Nexaagen’s royal purple and metallic gold palette, elevating front-of-house hospitality and workplace operations in corporate towers.',
      image: workforceCommercialImg,
      roles: [
        {
          role: 'Corporate Concierge',
          attire: 'Modern royal purple tailored blazer with subtle gold lapel trim and embroidered chest emblem.',
        },
        {
          role: 'Facility & Floor Managers',
          attire: 'Executive royal purple jacket over crisp white shirt for seamless client-facing supervision.',
        },
        {
          role: 'Workplace Housekeeping',
          attire: 'Smart royal purple collared polo tunic with gold sleeve trim and dark tailored trousers.',
        },
      ],
    },
  },
  education: {
    heroTitle: 'Education Sector',
    heroSubtitle:
      'Background-verified campus housekeeping, hostel support, lab attendants and maintenance staff for institutions.',
    heroImage: educationHeroImg,
    housekeepingImage: ppeCleanerImg,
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
        title: 'Campus Housekeeping Staff',
        desc: 'Vetted cleaning teams for lecture halls, libraries and restrooms.',
        image: img.dustMop,
        to: '/services/cleaning-sanitisation-hygiene',
      },
      {
        title: 'Campus Canteen & Hostel Support',
        desc: 'Dependable residential caretakers and hygienic dining-hall staff.',
        image: campusCanteen,
        to: '/services/housekeeping-technical-maintenance',
      },
      {
        title: 'Electrical & Plumbing Technicians',
        desc: 'ITI-certified technicians maintaining classrooms, labs and utilities.',
        image: img.electricianWiring,
        to: '/services/hvac-electrical-mechanical-maintenance',
      },
      {
        title: 'Sports & Grounds Staff',
        desc: 'Trained gardeners maintaining athletic fields and green campuses.',
        image: img.groundsMower,
        to: '/services/landscaping',
      },
      {
        title: 'Lab & Classroom Assistants',
        desc: 'Trained assistants supporting science labs and equipment upkeep.',
        image: img.labMicroscope,
        to: '/services/integrated-facility-management',
      },
      {
        title: 'Visitor Desk & Coordination',
        desc: 'Background-checked front-office and campus coordination staff.',
        image: commercialReceptionistImg,
        to: '/services/front-of-house-concierge',
      },
    ],
    howHeading: 'How We Source & Deploy Education Staff',
    sourcingChannels: [
      { title: 'Colleges & Universities', image: img.students },
      { title: 'Vocational Skill Centers', image: img.apprentices },
      { title: 'ITI Technical Institutes', image: img.electricianPanel },
      { title: 'Skill & Training Centers', image: img.trainingRoom },
    ],
    trainingCards: [
      { title: 'Campus Safety & Hygiene Training', image: img.teamBriefing },
      { title: 'Hands-on Maintenance & Grounds', image: img.planting },
      { title: 'Communication & Student Support', image: img.presentation },
    ],
    uniformShowcase: {
      title: 'Education Campus Workforce Uniforms',
      subtitle:
        'Approachable, durable, and instantly identifiable campus uniforms in royal purple and gold, ensuring student safety and well-maintained academic environments.',
      image: workforceEducationImg,
      roles: [
        {
          role: 'Campus Facility Coordinators',
          attire: 'Lightweight royal purple zip-up campus jacket with embroidered Nexaagen chest crest & ID lanyard.',
        },
        {
          role: 'Lab & IT Support Staff',
          attire: 'Smart-casual royal purple collared polo with metallic gold collar stripes and dark trousers.',
        },
        {
          role: 'Hostel & Grounds Attendants',
          attire: 'Breathable royal purple & gold-piped utility polo designed for all-day campus mobility.',
        },
      ],
    },
  },
  pharma: {
    heroTitle: 'Pharma',
    heroSubtitle: 'Facility teams for pharmaceutical production areas, laboratories and utilities.',
    heroImage: pharmaHeroImg,
    housekeepingImage: ppeCleanerImg,
    trustPillars: ['Technical Recruitment', 'Site Induction', 'Hygiene Training', 'Shift Coordination'],
    servicesHeading: 'Pharmaceutical facility services',
    servicesSubheading: 'We coordinate housekeeping and engineering work around production schedules and site procedures.',
    servicesCards: [
      { title: 'Controlled-area housekeeping', desc: 'Dedicated cleaning teams follow approved area schedules and record completed work.', image: ppeCleanerImg, to: '/services/pharmaceutical-facility-management' },
      { title: 'Utility maintenance', desc: 'Technicians schedule checks and maintenance for ventilation and electrical systems.', image: img.electricianPanel, to: '/services/hvac-electrical-mechanical-maintenance' },
      { title: 'Laboratory support', desc: 'Support staff coordinate supplies, housekeeping requests and service records.', image: img.labMicroscope, to: '/services/pharmaceutical-facility-management' },
      { title: 'Shift supervision', desc: 'Supervisors review checklists, document handovers and escalate maintenance requests.', image: img.trainingRoom, to: '/services/integrated-facility-management' },
    ],
    howHeading: 'How we prepare pharmaceutical facility teams',
    sourcingChannels: [
      { title: 'Pharmacy colleges', image: pharmacyTabletsImg },
      { title: 'Technical institutes', image: img.apprentices },
      { title: 'Engineering colleges', image: img.students },
      { title: 'Skills centres', image: img.trainingRoom },
    ],
    trainingCards: [
      { title: 'Site procedures and hygiene', image: ppeCleanerImg },
      { title: 'Equipment maintenance', image: img.electricianPanel },
      { title: 'Documentation and handovers', image: img.presentation },
    ],
  },
  'residential-gated-communities': {
    heroTitle: 'Residential Gated Communities',
    heroSubtitle: 'Daily upkeep for apartment complexes and gated communities, from entrance lobbies to shared gardens.',
    heroImage: img.gardenPath,
    housekeepingImage: img.dustMop,
    trustPillars: ['Site Supervisors', 'Resident Support', 'Common Area Care', 'Planned Maintenance'],
    servicesHeading: 'Services for residents and housing associations',
    servicesSubheading: 'Site supervisors coordinate routine work and maintenance requests with the association.',
    servicesCards: [
      { title: 'Common area cleaning', desc: 'Keep entrances, lifts, staircases and clubhouses clean throughout the day.', image: img.dustMop, to: '/services/housekeeping-technical-maintenance' },
      { title: 'Building maintenance', desc: 'Plan checks for common lighting, pumps and electrical systems.', image: img.electricianWiring, to: '/services/hvac-electrical-mechanical-maintenance' },
      { title: 'Garden care', desc: 'Schedule lawn care and upkeep of shared outdoor spaces.', image: img.groundsMower, to: '/services/integrated-facility-management' },
      { title: 'Resident helpdesk', desc: 'Log service requests, coordinate visits and update residents on progress.', image: img.fmWorkplace, to: '/services/integrated-facility-management' },
    ],
    howHeading: 'How we staff residential communities',
    sourcingChannels: [
      { title: 'Technical institutes', image: img.apprentices },
      { title: 'Skills centres', image: img.trainingRoom },
      { title: 'Local colleges', image: img.students },
      { title: 'Training partners', image: img.presentation },
    ],
    trainingCards: [
      { title: 'Shared space hygiene', image: img.dustMop },
      { title: 'Grounds maintenance', image: img.groundsMower },
      { title: 'Resident communication', image: img.presentation },
    ],
  },
};
