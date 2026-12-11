// Configurable detail-page data for all 10 core services in servicesData.js
// No invented certifications, fake partnerships, or exaggerated workforce counts.

import ifmImg from '../assets/housekeeping/housekeeping-commercial-cleaner.jpg';
import pharmaImg from '../assets/hero/hero-pharma-active.jpg';
import hospitalImg from '../assets/hero/hero-healthcare-active.jpg';
import hotelImg from '../assets/hero/hero-hotel-active.jpg';
import industrialImg from '../assets/sectors/sector-manufacturing.jpg';
import housekeepingImg from '../assets/housekeeping/housekeeping-janitorial-machine.jpg';
import hvacImg from '../assets/sectors/sector-data-centres.jpg';
import engineeringImg from '../assets/qhse/qhse-safety-audit.jpg';
import cleaningImg from '../assets/housekeeping/housekeeping-hotel-room.jpg';
import consultancyImg from '../assets/sectors/commercial-receptionist.jpg';

export const SHARED_DELIVERY_METHODOLOGY = [
  {
    step: '01',
    title: 'Requirement Analysis',
    desc: 'Understand site scope, shift coverage, headcount, and compliance expectations.',
  },
  {
    step: '02',
    title: 'Site Assessment & Planning',
    desc: 'Map workflows, SOPs, supervision ratios, and mobilisation timelines.',
  },
  {
    step: '03',
    title: 'Resource Deployment',
    desc: 'Deploy screened, inducted, and client-approved teams on schedule.',
  },
  {
    step: '04',
    title: 'Service Execution',
    desc: 'Deliver daily operations with structured checklists and site supervision.',
  },
  {
    step: '05',
    title: 'Monitoring & Reporting',
    desc: 'Track attendance, SLA adherence, and quality inspections transparently.',
  },
  {
    step: '06',
    title: 'Continuous Improvement',
    desc: 'Review client feedback and refine processes for sustained efficiency.',
  },
];

export const SERVICE_DETAIL_MODELS = {
  'integrated-facility-management': {
    heroImage: ifmImg,
    overview:
      'Nexaagen delivers Integrated Facility Management (IFM) under a single accountable operating framework—combining trained manpower, preventive technical maintenance, housekeeping, and workplace support for enterprise and multi-site organisations.',
    scope: [
      'Unified soft services, housekeeping, and workplace support management',
      'Preventive and routine MEP, electrical, and utility maintenance coordination',
      'Vendor, consumables, and site-logistics coordination under one SLA',
      'Shift scheduling, attendance governance, and leave-replacement coverage',
      'Workplace safety checks, checklists, and operational reporting',
    ],
    workforceCategories: [
      'Facility Supervisors & Site Coordinators',
      'Multi-Skilled Maintenance Technicians',
      'Housekeeping & Sanitisation Teams',
      'Front-Desk & Concierge Personnel',
      'Pantry & Workplace Support Staff',
    ],
    qualifications: [
      'Relevant ITI, diploma, graduate, or trade-specific qualifications based on role',
      'Prior operational experience in commercial, industrial, or institutional campuses',
      'Identity verification, background checks, and statutory compliance readiness',
    ],
    sourcingApproach:
      'Candidates are identified across Our Institution Network—including skill development centres, ITIs, polytechnics, and hospitality/management institutes—and recruited with candidate consent after structured qualification and suitability screening.',
    trainingProcess:
      'Selected personnel undergo site-SOP orientation, workplace safety and hygiene awareness, equipment handling practice, and client-etiquette training before deployment following client approval and Purchase Order confirmation.',
  },
  'pharmaceutical-facility-management': {
    heroImage: pharmaImg,
    overview:
      'Designed for pharmaceutical manufacturing plants, formulation units, and life sciences laboratories, this service provides disciplined facility operations, cleanroom support, and controlled-environment upkeep aligned with client SOPs.',
    scope: [
      'Cleanroom and controlled-area housekeeping and gowning-zone upkeep',
      'Utility, HVAC, and critical environment support operations',
      'Material-movement, warehouse, and ancillary plant facility support',
      'Strict documentation, logbook discipline, and shift-handover adherence',
      'Safety-compliant waste handling and sanitisation routines',
    ],
    workforceCategories: [
      'Pharmacy Assistants & Pharma Support Staff',
      'Cleanroom Housekeeping & Gowning Attendants',
      'HVAC, Chiller & Utility Operators',
      'EHS & Plant Safety Assistants',
      'Documentation & Shift Support Coordinators',
    ],
    qualifications: [
      'Pharmacy diploma/degree or science/technical background for controlled-area roles',
      'Demonstrated understanding of hygiene discipline and contamination-control rules',
      'Verified identity, medical fitness, and background screening',
    ],
    sourcingApproach:
      'We source eligible candidates through Our Institution Network—focusing on pharmacy colleges, science institutes, and technical centres—with consent-based recruitment and strict credential verification.',
    trainingProcess:
      'Before site placement, candidates complete controlled-area hygiene orientation, gowning and PPE compliance drills, safety training, and role competency checks. Regulated technical or pharmacy roles remain subject to applicable qualifications and statutory compliance.',
  },
  'hospital-facility-management': {
    heroImage: hospitalImg,
    overview:
      'Supporting hospitals, clinics, and diagnostic centres with dependable clinical support personnel, infection-control housekeeping, and uninterrupted hospital utility operations so medical teams can focus on patient care.',
    scope: [
      '24/7 clinical support, ward assistance, and patient-mobility coordination',
      'OT, ICU, OPD, and general-ward infection-control housekeeping',
      'Hospital front-desk, OPD coordination, and visitor-flow support',
      'Hospital HVAC, electrical, and medical-utility maintenance support',
      'Bio-medical equipment coordination and compliant hygiene routines',
    ],
    workforceCategories: [
      'Registered Nurses (licensed & verified)',
      'Nursing Assistants & Ward Aides',
      'Patient Care Assistants',
      'Hospital Housekeeping & Sanitisation Staff',
      'Medical Equipment & Biomedical Support Technicians',
    ],
    qualifications: [
      'Recognised nursing qualifications, applicable council registration, and clinical competency verification are mandatory for Registered Nurses',
      'Relevant allied-health, paramedical, or technical training for support and technician roles',
      'Verified background checks, vaccination/health readiness, and patient-care aptitude',
    ],
    sourcingApproach:
      'Eligible candidates are sourced through Our Institution Network—including nursing colleges, allied-health institutes, and technical academies—with full candidate consent and thorough verification of qualifications and registrations.',
    trainingProcess:
      'Candidates complete hospital infection-control awareness, patient-handling etiquette, workplace safety, and role-readiness assessments prior to deployment. Training alone never replaces mandatory professional nursing licensing or statutory registrations.',
  },
  'hotel-facility-management': {
    heroImage: hotelImg,
    overview:
      'Tailored for hotels, resorts, and hospitality venues, Nexaagen provides well-groomed front-office staff, bellboys, room attendants, and 24/7 engineering teams that elevate guest comfort and property upkeep.',
    scope: [
      'Guest arrival, bell desk, concierge, and front-office support',
      'Guest-room housekeeping, turndown, and public-area upkeep',
      'Banquet, lounge, and dining-area support staffing',
      '24/7 guest-room HVAC, plumbing, lighting, and pool/utility maintenance',
      'Property groundskeeping and discreet hygiene management',
    ],
    workforceCategories: [
      'Bellboys & Concierge Staff',
      'Front-Office & Reception Executives',
      'Room Attendants & Luxury Housekeeping',
      'Banquet & F&B Support Stewards',
      'Hotel MEP & Maintenance Technicians',
    ],
    qualifications: [
      'Hospitality institute training or prior hotel/service-sector experience',
      'Strong grooming standards, guest etiquette, and communication skills',
      'Verified identity and background clearance for guest-facing environments',
    ],
    sourcingApproach:
      'Talent is sourced via Our Institution Network—covering hospitality management institutes, skill centres, and direct experienced recruitment—using consent-based selection and practical service-aptitude interviews.',
    trainingProcess:
      'Selected staff undergo 5-star guest-etiquette workshops, room-readiness and luggage-handling drills, workplace safety orientation, and communication coaching prior to client approval and deployment.',
  },
  'industrial-commercial-facility-management': {
    heroImage: industrialImg,
    overview:
      'Structured operational, technical, and housekeeping support for manufacturing plants, industrial parks, and commercial office campuses—built for shift reliability, safety discipline, and consistent upkeep.',
    scope: [
      'Shop-floor, warehouse, and corporate office housekeeping routines',
      'Plant utility, electrical, and mechanical maintenance support',
      'Safety assistance, 5S discipline, and workplace compliance checks',
      'Front-desk, mailroom, and campus facility coordination',
      'Canteen, locker-room, and campus grounds upkeep',
    ],
    workforceCategories: [
      'Production & Plant Support Operators',
      'ITI & Electrical/Mechanical Technicians',
      'Safety Assistants & Supervisors',
      'Industrial & Office Housekeeping Teams',
      'Commercial Front-Desk & Facility Coordinators',
    ],
    qualifications: [
      'ITI, polytechnic, or trade qualifications for technical and operator roles',
      'Safety awareness and shift-discipline readiness for industrial sites',
      'Verified identity, medical fitness, and background checks',
    ],
    sourcingApproach:
      'Candidates are identified through Our Institution Network—including ITI colleges, polytechnics, engineering colleges, and skill centres—alongside direct recruitment for experienced plant supervisors.',
    trainingProcess:
      'Candidates complete role-specific technical checks, PPE and workplace safety training, 5S/housekeeping SOPs, and final readiness evaluation before mobilisation against a confirmed Purchase Order.',
  },
  'housekeeping-technical-maintenance': {
    heroImage: housekeepingImg,
    overview:
      'Combining daily workplace housekeeping with preventive technical maintenance under one coordinated team—ensuring clean, presentable spaces and reliable building utilities without managing separate vendors.',
    scope: [
      'Daily sweeping, mopping, workstation, and washroom upkeep',
      'Mechanised floor care and scheduled deep-cleaning routines',
      'Routine electrical, plumbing, carpentry, and AC upkeep',
      'Daily inspection checklists and rapid snag-resolution support',
      'Consumables tracking and supervised shift handovers',
    ],
    workforceCategories: [
      'Commercial & Institutional Housekeeping Staff',
      'Mechanised Cleaning Machine Operators',
      'Multi-Skilled Maintenance Technicians',
      'Plumbers, Electricians & Handymen',
      'Housekeeping & Maintenance Supervisors',
    ],
    qualifications: [
      'Vocational or skill-centre training for housekeeping and machine-care roles',
      'Relevant ITI or trade certification for electrical, plumbing, and AC technicians',
      'Background verification and shift-reliability screening',
    ],
    sourcingApproach:
      'Recruited through Our Institution Network—specifically Skill Development Centres and ITI Colleges—with candidate consent and practical verification of cleaning and basic maintenance skills.',
    trainingProcess:
      'Staff complete chemical-dilution safety, equipment handling, electrical/plumbing safety protocols, and workplace etiquette training prior to site deployment.',
  },
  'hvac-electrical-mechanical-maintenance': {
    heroImage: hvacImg,
    overview:
      'Dedicated preventive and corrective maintenance teams for critical building systems—keeping chillers, air-handling units, HT/LT electrical panels, DG sets, and mechanical utilities operating safely and reliably.',
    scope: [
      'HVAC chiller, AHU, FCU, and ventilation system operation and upkeep',
      'LT/HT electrical switchgear, UPS, and backup DG monitoring',
      'Mechanical pumps, compressors, and plumbing infrastructure maintenance',
      'Preventive maintenance schedules, meter logs, and fault diagnostics',
      'Lockout/tagout (LOTO) and electrical safety compliance on-site',
    ],
    workforceCategories: [
      'HVAC & Chiller Operators',
      'Licensed / Certified Electricians',
      'Mechanical & Utility Fitters',
      'BMS & Critical Plant Operators',
      'MEP Shift Supervisors',
    ],
    qualifications: [
      'ITI, polytechnic diploma, or engineering qualification in Electrical, Mechanical, or HVAC trades',
      'Valid wireman/electrical permits where required by statutory norms',
      'Hands-on fault-finding and preventive maintenance competence',
    ],
    sourcingApproach:
      'We source qualified technical talent via Our Institution Network—spanning ITI Colleges, Polytechnic Colleges, and Engineering Colleges—and screen candidates through practical technical assessments.',
    trainingProcess:
      'Technicians undergo equipment-specific SOP familiarisation, LOTO and electrical safety training, shift-logging discipline, and final technical evaluation before client approval.',
  },
  'engineering-services-project-management': {
    heroImage: engineeringImg,
    overview:
      'Structured engineering support and project coordination for facility upgrades, utility retrofits, equipment commissioning, and site infrastructure improvements across enterprise properties.',
    scope: [
      'MEP retrofit planning, execution coordination, and vendor supervision',
      'Equipment installation support, testing, and commissioning checklists',
      'Utility optimisation, energy-efficiency upgrades, and asset audits',
      'Site-safety compliance, permit-to-work, and quality inspections',
      'Progress tracking, snag-list closure, and handover documentation',
    ],
    workforceCategories: [
      'Project & Site Engineers',
      'MEP Supervisors & Coordinators',
      'Quality & Safety Assistants',
      'Commissioning Support Technicians',
      'Technical Documentation Coordinators',
    ],
    qualifications: [
      'Diploma or degree in Electrical, Mechanical, or Civil Engineering',
      'Ability to read technical drawings, BOQs, and maintenance schedules',
      'Strong site-coordination and safety-compliance discipline',
    ],
    sourcingApproach:
      'Identified through Our Institution Network (Engineering and Polytechnic Colleges) and direct experienced recruitment, screened for technical fundamentals and project coordination capability.',
    trainingProcess:
      'Engineers and coordinators complete safety-permit orientation, project-tracking discipline, and site-execution readiness reviews prior to assignment.',
  },
  'cleaning-sanitisation-hygiene': {
    heroImage: cleaningImg,
    overview:
      'Professional cleaning, deep sanitisation, and hygiene management designed to maintain healthy, audit-ready interiors across offices, hospitals, malls, campuses, and hospitality properties.',
    scope: [
      'Daily surface cleaning, high-touchpoint disinfection, and washroom hygiene',
      'Scheduled deep-cleaning, carpet/upholstery care, and floor scrubbing',
      'Hospital and food-area colour-coded cleaning protocols',
      'Glass, atrium, and facade-level upkeep routines',
      'Safe chemical handling and hygiene checklist verification',
    ],
    workforceCategories: [
      'Trained Housekeeping & Hygiene Attendants',
      'Deep-Cleaning & Disinfection Specialists',
      'Floor-Scrubber & Buffing Operators',
      'Washroom & Pantry Hygiene Staff',
      'Hygiene Quality Supervisors',
    ],
    qualifications: [
      'Skill-centre training or hospitality/facility housekeeping orientation',
      'Knowledge of colour-coded cloths, safe chemical usage, and personal hygiene',
      'Background verification and physical readiness for active shifts',
    ],
    sourcingApproach:
      'Candidates are sourced via Our Institution Network—principally Skill Development Centres and Hospitality Institutes—using consent-based recruitment and practical hygiene screening.',
    trainingProcess:
      'Personnel complete step-by-step SOP drills covering dilution ratios, infection-prevention hygiene, equipment safety, and client-premises conduct prior to deployment.',
  },
  'consultancy-facility-operations': {
    heroImage: consultancyImg,
    overview:
      'Practical advisory and operational management support helping organisations structure their facility SOPs, workforce planning, safety readiness, and multi-site service governance.',
    scope: [
      'Workforce requirement mapping, shift planning, and role structuring',
      'Facility SOP creation, inspection checklists, and SLA frameworks',
      'Workplace safety, statutory readiness, and operational gap reviews',
      'Transition planning for onboarding outsourced facility teams',
      'Periodic performance reviews and continuous improvement roadmaps',
    ],
    workforceCategories: [
      'Facility Operations Managers',
      'Workforce Planning & Transition Leads',
      'QHSE & Compliance Coordinators',
      'Site Audit & Quality Analysts',
      'Client Account Coordinators',
    ],
    qualifications: [
      'Graduate/postgraduate or engineering/operations management background',
      'Proven experience in multi-site facility governance and team supervision',
      'Strong analytical, reporting, and client-coordination skills',
    ],
    sourcingApproach:
      'Sourced through direct recruitment of experienced operations professionals alongside Our Institution Network for junior operational analysts and coordinators.',
    trainingProcess:
      'Consultancy and operations leads align on client SLAs, reporting cadence, statutory compliance checklists, and governance workflows ahead of site mobilisation.',
  },
};
