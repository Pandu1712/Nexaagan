import commercialPhoto from '../assets/industry/commercial.webp';
import pharmaPhoto from '../assets/hero/hero-pharma-active.jpg';
import hospitalPhoto from '../assets/hero/hero-healthcare-active.jpg';
import hotelPhoto from '../assets/hero/hero-hotel-active.jpg';
import industrialPhoto from '../assets/workforce/workforce-manufacturing.jpg';
import housekeepingPhoto from '../assets/industry/industrial.webp';
import hvacPhoto from '../assets/hero/hero-slide-5.jpg';
import engineeringPhoto from '../assets/qhse/qhse-safety-audit.jpg';
import cleaningPhoto from '../assets/housekeeping/housekeeping-commercial-cleaner.jpg';
import { img } from './imageLibrary';
export const servicesData = [
  {
    id: "integrated-facility-management",
    slugAliases: ["facilities-management", "ifm"],
    title: "Integrated Facility Management Services",
    shortTitle: "Integrated FM",
    category: "Turnkey Enterprise Operations",
    tagline: "Coordinate cleaning, maintenance, suppliers and site reporting through one facility management team.",
    heroImage: commercialPhoto,
    imageAlt: "A facility manager and technician reviewing an inspection",
    overview: "NEXAAGEN brings daily workplace services and engineering support under one site plan. A designated lead coordinates shifts, follows up on service requests and reports outstanding issues.",
    benefits: [
      "Single point of contact and unified contract governance across nationwide portfolios",
      "Consolidated multi-site supply chain reducing operating overhead by 15-25%",
      "Proprietary NEXA-Pulse CAFM dashboard for live ticket tracking and KPI reporting",
      "Consistent service delivery standards tailored to local statutory compliance"
    ],
    features: [
      {
        title: "Unified CAFM & Telemetry",
        desc: "Centralized computer-aided facility management integrating work orders, asset tags, and IoT telemetry into a single pane of glass."
      },
      {
        title: "Self-Delivered Delivery Model",
        desc: "Replacing fragmented subcontractors with NEXAAGEN self-delivered technical teams, eliminating margin-on-margin costs."
      },
      {
        title: "Outcome-Based Performance SLAs",
        desc: "Agreements tied directly to your business outcomes: machine uptime, indoor air quality, occupant satisfaction, and carbon milestones."
      },
      {
        title: "Strategic Asset Life-Cycle Governance",
        desc: "ISO 55001-aligned condition monitoring and capital replacement forecasting that prolongs equipment useful life."
      }
    ],
    subServices: [
      "Hard & Soft FM Harmonisation",
      "CAFM / CMMS Deployment & 24/7 Helpdesk",
      "Multi-Site Supply Chain Rationalisation",
      "Statutory Health & Safety Compliance"
    ]
  },
  {
    id: "pharmaceutical-facility-management",
    slugAliases: ["pharma-fm"],
    title: "Pharmaceutical Facility Management",
    shortTitle: "Pharmaceutical FM",
    category: "Life Sciences & Critical Environments",
    tagline: "Plan controlled-area cleaning, utility maintenance and documentation around production schedules.",
    heroImage: pharmaPhoto,
    imageAlt: "Technicians in protective clothing in a pharmaceutical production area",
    overview: "We coordinate work in production areas, laboratories and utilities with the site quality team. Staff follow approved cleaning procedures and maintain service records for review.",
    benefits: [
      "cGMP-compliant standard operating procedures (SOPs) with comprehensive audit trails",
      "Precision cleanroom maintenance from ISO Class 5 to Class 8 environments",
      "Zero-cross-contamination protocols verified through automated particulate monitoring",
      "24/7 validated BMS telemetry ensuring continuous temperature, humidity, and pressure compliance"
    ],
    features: [
      {
        title: "Cleanroom Validation & Particle Control",
        desc: "Strict protocol adherence for sterile environments including air velocity testing, HEPA integrity validation, and continuous particulate count logging."
      },
      {
        title: "Critical Process Utilities",
        desc: "Operation and preventative maintenance of Water for Injection (WFI), Purified Water (PW), Clean Steam, and specialty laboratory gases."
      },
      {
        title: "Differential Pressure Cascades",
        desc: "Precision calibration of AHU supply/return volumes to prevent airborne cross-contamination between processing bays and sterile corridors."
      },
      {
        title: "Regulatory Audit Readiness",
        desc: "Comprehensive calibration logs, SOP compliance folders, and maintenance history to support inspections by Indian drug regulatory authorities."
      }
    ],
    subServices: [
      "Cleanroom Classification & Sanitisation",
      "Critical Utilities (WFI, PW, Clean Steam)",
      "Environmental Particulate Monitoring",
      "GMP Validation & Regulatory Audit Readiness"
    ]
  },
  {
    id: "hospital-facility-management",
    slugAliases: ["healthcare-fm"],
    title: "Hospital Facility Management",
    shortTitle: "Hospital FM",
    category: "Hospitals",
    tagline: "Support hospital wards with housekeeping, patient assistance and equipment maintenance.",
    heroImage: hospitalPhoto,
    imageAlt: "Hospital staff at a ward reception desk",
    overview: "We work with hospital teams to organise ward support, cleaning rounds and maintenance requests. Site supervisors coordinate tasks with clinical teams to minimise interruptions to patient care.",
    benefits: [
      "Stringent healthcare-associated infection (HAI) prevention protocols with verified ATP assays",
      "100% emergency generator & UPS backup testing for intensive care and operating theatres",
      "NABH, JCI, and ISO 14644 compliance documentation managed continuously",
      "Rapid-response biohazard remediation and specialized clinical waste handling"
    ],
    features: [
      {
        title: "Critical Clinical Area Sanitisation",
        desc: "Operating theatres, ICUs, and neonatal units maintained with terminal cleaning standards and non-toxic antimicrobial barrier treatments."
      },
      {
        title: "Medical Gas Pipeline Systems (MGPS)",
        desc: "Routine leak detection, manifold pressure monitoring, and emergency cylinder reserve verification for oxygen, nitrous oxide, and medical air."
      },
      {
        title: "Biomedical & Clinical Waste Handling",
        desc: "Color-coded segregation, secure transport, and statutory tracking compliant with Biomedical Waste Management rules."
      },
      {
        title: "Uninterrupted Clinical Power Systems",
        desc: "Sub-second automatic transfer switch (ATS) testing, isolated power supply (IPS) checks, and hospital-grade UPS maintenance."
      }
    ],
    subServices: [
      "Operating Theatre (OT) & ICU Environmental Maintenance",
      "Medical Gas Pipeline Systems (MGPS) Inspection",
      "Hospital-Grade Bio-Sanitisation & Infection Control",
      "Clinical Waste Governance & Statutory Reporting"
    ]
  },
  {
    id: "hotel-facility-management",
    slugAliases: ["hospitality-fm"],
    title: "Hotel Facility Management",
    shortTitle: "Hotel FM",
    category: "Hotel Industry",
    tagline: "Coordinate guest arrivals, room preparation, banquet support and maintenance between stays.",
    heroImage: hotelPhoto,
    imageAlt: "Hotel staff welcoming visitors in a lobby",
    overview: "Front desk, housekeeping and engineering teams plan work around arrivals and events. Supervisors check room readiness, coordinate repairs and follow up on guest requests.",
    benefits: [
      "Quiet-hours predictive engineering preventing disruptive guestroom interventions",
      "5-star turnaround housekeeping standards with rigorous quality scorecards",
      "Commercial kitchen exhaust, grease trap, and refrigeration maintenance",
      "Energy reduction programs lowering guest estate carbon footprint by up to 25%"
    ],
    features: [
      {
        title: "Discreet Guestroom Engineering",
        desc: "Rapid preventative audits of fan coil units (FCUs), luxury plumbing fixtures, and automated lighting during low-occupancy windows."
      },
      {
        title: "Commercial Kitchen Infrastructure",
        desc: "Heavy-duty degreasing of kitchen hoods, electrostatic precipitator (ESP) servicing, walk-in chiller telemetry, and gas safety interlocks."
      },
      {
        title: "Pool, Spa & Water Treatment",
        desc: "Automated pH, chlorine, and ozone dosing systems keeping swimming pools, jacuzzis, and hydrothermal suites crystal clear and compliant."
      },
      {
        title: "Aesthetic Fabric & Marble Care",
        desc: "Periodic crystallization of Italian marble lobbies, carpet dry-extraction, and architectural wood detailing maintain luxury brand prestige."
      }
    ],
    subServices: [
      "Luxury Housekeeping & Public Area Valeting",
      "Commercial Kitchen & Cold Room Maintenance",
      "Swimming Pool, Spa & Water Treatment Engineering",
      "Smart Guestroom Energy Telemetry (IoT)"
    ]
  },
  {
    id: "industrial-commercial-facility-management",
    slugAliases: ["commercial-industrial-fm"],
    title: "Industrial and Commercial Facility Management",
    shortTitle: "Industrial & Commercial FM",
    category: "Enterprise & Production Facilities",
    tagline: "Keep factories and offices running with scheduled inspections, housekeeping and repair coordination.",
    heroImage: industrialPhoto,
    imageAlt: "Facility staff on a manufacturing floor",
    overview: "Our supervisors agree work zones and service windows with production and office managers. Teams coordinate equipment checks, cleaning rounds and repairs around working hours.",
    benefits: [
      "Maximized industrial asset uptime through vibration analysis and thermal imaging",
      "End-to-end statutory health, safety, and environmental (HSE) governance",
      "Multi-tenant commercial building reception, security, and common-area upkeep",
      "Tailored SLA metrics aligned directly to production continuity and tenant satisfaction"
    ],
    features: [
      {
        title: "Industrial MEP & Heavy Utilities",
        desc: "Managing high-voltage substations, industrial air compressors, cooling towers, and effluent treatment plant (ETP) operations."
      },
      {
        title: "High-Bay Lighting & Structural Access",
        desc: "Certified rope access and scissor lift teams maintaining lighting, roof envelopes, and structural guttering across expansive factory floors."
      },
      {
        title: "Commercial Tower Common-Area FM",
        desc: "Elevator monitoring, turnstile access controls, façade maintenance, and high-traffic lobby sanitation for Grade-A multi-tenancy assets."
      },
      {
        title: "Zero-Harm HSE Governance",
        desc: "Permit-to-work (PTW) protocols, toolbox safety briefings, and ISO 45001 safety audits ingrained into everyday shift handovers."
      }
    ],
    subServices: [
      "Plant Mechanical & Heavy Equipment Upkeep",
      "High-Bay Lighting & Industrial Roof Maintenance",
      "Commercial Tower Facilities Management",
      "Hazardous Substance & Effluent Management Oversight"
    ]
  },
  {
    id: "housekeeping-technical-maintenance",
    slugAliases: ["housekeeping-maintenance"],
    title: "Housekeeping and Technical Maintenance",
    shortTitle: "Housekeeping & Maintenance",
    category: "Workplace & Asset Upkeep",
    tagline: "Combine routine housekeeping with checks for leaks, lighting faults and minor repairs.",
    heroImage: housekeepingPhoto,
    imageAlt: "A housekeeping technician operating a floor scrubber",
    overview: "Housekeeping teams care for floors, washrooms and shared spaces. They flag defects during rounds so technicians can prioritise repairs and record completion.",
    benefits: [
      "Hybrid frontline teams addressing both hygiene and minor technical repairs simultaneously",
      "Reduced ticket turnaround times for everyday workplace maintenance requests",
      "Color-coded, eco-friendly chemical protocols compliant with Green Seal standards",
      "Detailed daily inspection checklists verified digitally via tablet CAFM apps"
    ],
    features: [
      {
        title: "Daily Housekeeping & Floor Care",
        desc: "High-traffic floor stripping, burnishing, mechanized scrubbing, and electrostatic dusting ensuring spotlessly presentable office environments."
      },
      {
        title: "First-Line Technical Diagnostics",
        desc: "Trained multi-trade technicians replacing lighting ballasts, repairing door hardware, fixing washroom sensor taps, and resolving minor leaks."
      },
      {
        title: "Restroom Hygiene & Supply Chain",
        desc: "Continuous restocking of eco-certified consumables, automated air-freshening systems, and frequent touchpoint sanitisation."
      },
      {
        title: "Workstation & Fabric Care",
        desc: "Upholstery extraction, acoustic divider cleaning, ergonomic chair servicing, and minor architectural paint touch-ups."
      }
    ],
    subServices: [
      "Commercial Housekeeping & Floor Crystallisation",
      "First-Line Electrical & Plumbing Maintenance",
      "Restroom Sanitisation & Consumables Replenishment",
      "Building Fabric, Carpentry & Aesthetic Remediation"
    ]
  },
  {
    id: "hvac-electrical-mechanical-maintenance",
    slugAliases: ["hard-services", "mep-maintenance", "hvac-mechanical-engineering", "hvac-services"],
    title: "HVAC, Electrical and Mechanical Maintenance",
    shortTitle: "HVAC & Mechanical",
    category: "Critical Hard Engineering",
    tagline: "Schedule servicing and fault response for air conditioning, ventilation, electrical panels and pumps.",
    heroImage: hvacPhoto,
    imageAlt: "Maintenance engineers inspecting a plant room",
    overview: "Technicians inspect heating, ventilation and air conditioning systems alongside electrical and mechanical equipment. We plan maintenance windows, record readings and track faults through repair.",
    benefits: [
      "Condition-based predictive maintenance reducing emergency equipment breakdowns by 40%",
      "Indoor Air Quality (IAQ) optimization guided by applicable Indian ventilation and workplace safety requirements",
      "Thermographic electrical panel audits identifying hot-spots before component failure",
      "24/7 on-site emergency engineering teams with rapid response SLAs"
    ],
    features: [
      {
        title: "Central HVAC & Chiller Plant Management",
        desc: "Centrifugal, screw, and magnetic-bearing chiller servicing, cooling tower biological treatments, and primary/secondary pumping balancing."
      },
      {
        title: "HT / LT Electrical Systems & Substations",
        desc: "Transformer oil filtration, relay testing, breaker calibration, power factor correction, and emergency diesel generator (DG) load banks."
      },
      {
        title: "Mechanical Plumbing & Fluid Systems",
        desc: "Hydro-pneumatic booster pumps, domestic hot water boilers, sewage treatment plants (STP), and backflow preventer certifications."
      },
      {
        title: "Building Management System (BMS) Calibration",
        desc: "Fine-tuning DDC controllers, actuator valves, and temperature sensors to prevent simultaneous heating and cooling inefficiencies."
      }
    ],
    subServices: [
      "Chiller, VRF & AHU Preventative Overhauls",
      "Substations, Transformers & DG Set Servicing",
      "Water Treatment, Pumps & Hydro-Pneumatic Systems",
      "Fire Fighting Systems & Life Safety Equipment Maintenance"
    ]
  },
  {
    id: "engineering-services-project-management",
    slugAliases: ["engineering-projects", "engineering-services"],
    title: "Engineering Services and Project Management",
    shortTitle: "Engineering & Projects",
    category: "Capital Projects & Modernisation",
    tagline: "Plan facility upgrades, coordinate contractors and check completed work before handover.",
    heroImage: engineeringPhoto,
    imageAlt: "Project team reviewing building plans",
    overview: "We help define the scope, schedule and responsibilities for fit-outs and plant upgrades. Project teams coordinate contractors, track open items and collect handover records.",
    benefits: [
      "End-to-end PMO governance ensuring zero downtime during live facility renovations",
      "Energy retrofits delivering verified 20-35% reductions in baseline utility expenditure",
      "BIM-enabled clash detection and precision digital asset registers",
      "Rigorous vendor qualification and strict quality-cost-schedule contract enforcement"
    ],
    features: [
      {
        title: "Turnkey MEP Capital Replacements",
        desc: "Seamless replacement of aging chillers, cooling towers, and switchgear with modular, high-efficiency equipment while premises remain occupied."
      },
      {
        title: "Project Management Office (PMO)",
        desc: "Dedicated project directors overseeing design review, procurement, contractor scheduling, safety audits, and formal commissioning."
      },
      {
        title: "Clean Energy & Decarbonisation Engineering",
        desc: "Rooftop solar PV installations, battery storage integration, heat-pump retrofits, and EV charging station deployment."
      },
      {
        title: "Workplace Fit-Out & Space Modernisation",
        desc: "Architectural partitioning, acoustic ceiling upgrades, smart metering installations, and ergonomic furniture installation management."
      }
    ],
    subServices: [
      "Turnkey MEP Retrofits & Plant Replacements",
      "BMS / IoT Modernisation & Energy Upgrades",
      "Corporate Interior Reconfiguration & Fit-Out Management",
      "Capital Expenditure (CapEx) Planning & Asset Due Diligence"
    ]
  },
  {
    id: "cleaning-sanitisation-hygiene",
    slugAliases: [
      "cleaning",
      "hygiene-services",
      "cleaning-services",
      "cleaning-sanitisation-hygiene-services",
      "cleaning-sanitisation-and-hygiene-services"
    ],
    title: "Cleaning, Sanitisation and Hygiene Services",
    shortTitle: "Cleaning & Sanitisation",
    category: "Specialist Hygiene",
    tagline: "Set cleaning schedules for busy areas, high-touch surfaces and spaces that need deeper cleaning.",
    heroImage: cleaningPhoto,
    imageAlt: "A cleaner wiping a workplace window",
    overview: "We select cleaning methods for each surface and level of use. Teams follow site hygiene procedures, replenish supplies and document checks in shared areas.",
    benefits: [
      "Hospital-grade surface sanitisation verified through scientific ATP luminescence tests",
      "90%+ reduction in chemical runoff using stabilized aqueous ozone and green biocides",
      "Autonomous robotic scrubbers operating quietly in live enterprise environments",
      "Flexible day and night schedules tailored to peak foot-traffic flows"
    ],
    features: [
      {
        title: "Clinical-Grade Infection Control",
        desc: "Systematic biosecurity protocols designed for healthcare, commercial, and research settings to neutralize pathogens and viral loads."
      },
      {
        title: "Autonomous Floor Care Robotics",
        desc: "AI-guided autonomous scrubbers with 3D obstacle avoidance that scrub, squeegee, and dry vast floor plates without human supervision."
      },
      {
        title: "Deep Kitchen & Extraction Cleaning",
        desc: "Complete removal of combustible grease from ductwork, exhaust fans, and cooking appliances in accordance with TR19 safety standards."
      },
      {
        title: "High-Rise Façade & External Glazing",
        desc: "IRATA-certified rope access specialists and water-fed pole operators maintaining architectural glass curtains and building facades."
      }
    ],
    subServices: [
      "Deep Periodic Disinfection & Fogging Protocols",
      "High-Level Façade & Window Glazing Cleaning",
      "Cleanroom & Laboratory Decontamination",
      "Washroom Hygiene & Touchpoint Sanitisation Systems"
    ]
  },
  {
    id: "consultancy-facility-operations",
    slugAliases: [
      "facility-consultancy",
      "operations-management",
      "consultancy-and-facility-operations-management",
      "consultancy-facility-operations-management",
      "facility-operations-management"
    ],
    title: "Consultancy and Facility Operations Management",
    shortTitle: "Consultancy & Operations",
    category: "Strategic Advisory & Auditing",
    tagline: "Review staffing, maintenance plans and supplier performance to identify gaps in site operations.",
    heroImage: img.documentReview,
    imageAlt: "A team reviewing operational documents",
    overview: "We compare site routines, staffing patterns and service records with client requirements. The review identifies practical changes, responsibilities and measures for tracking progress.",
    benefits: [
      "Actionable operational cost optimization unlocking 15-30% lifecycle efficiencies",
      "Comprehensive statutory health, safety, and energy compliance risk audits",
      "Strategic CAFM / CMMS selection, data migration, and telemetry architecture",
      "Decarbonisation roadmaps aligned with ISO 50001, GHG Protocol, and LEED/BREEAM"
    ],
    features: [
      {
        title: "Estate Operational Due Diligence",
        desc: "Rigorous benchmarking of existing contracts, labor allocation, utility consumption, and equipment asset health against industry best practice."
      },
      {
        title: "ESG Decarbonisation & Net Zero Roadmaps",
        desc: "Targeted energy-efficiency audits, carbon emissions accounting (Scope 1, 2, and 3), and SBTi guidance for target planning."
      },
      {
        title: "CAFM / PropTech Digital Transformation",
        desc: "Advising on smart sensor deployment, digital twin integration, automated work-order dispatch rules, and executive telemetry reporting."
      },
      {
        title: "Procurement & Tender Specification",
        desc: "Developing performance-based service level agreements, transparent pricing models, and key performance indicator (KPI) scorecards."
      }
    ],
    subServices: [
      "Estate Operational Auditing & SLA Benchmarking",
      "ESG Net-Zero & Decarbonisation Strategy Advisory",
      "Statutory Compliance & ISO Management Certification Prep",
      "Tender Specification Authoring & Procurement Advisory"
    ]
  }
];
