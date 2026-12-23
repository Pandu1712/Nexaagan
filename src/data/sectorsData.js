import educationClassroomImg from '../assets/sectors/education-classroom-students.jpg';
import { img } from './imageLibrary';
import { SECTOR_PAGE_MODELS } from './sectorPageModelData';

const sectorDetails = [
  {
    id: "data-centres",
    title: "Data Centre Services",
    shortTitle: "Data Centres",
    tagline: "Keeping critical environments operational, compliant, and energy-efficient around the clock.",
    heroImage: img.dcSectorsHero,
    introImage: img.dcIntro,
    heroCtaText: "Connect with Our Data Centre Experts",
    heroCtaUrl: "#contact-form",
    performanceHeading: "Built for Performance",
    performanceSubtitle: "We operate with the controls, training, and maintenance processes required to keep every environment stable and compliant 24/7.",
    whyChooseHeading: "Why Leading Data Centres Choose NEXAAGEN",
    whyChooseSubtitle: "Human-Inspired, Data-Informed, Technology-Powered.",
    whyChooseCtaText: "Connect with our Team",
    whyChooseCtaUrl: "#contact-form",
    whyChooseImage: img.dcWhyChoose,
    whyChoosePillars: [
      {
        id: "trusted-execution",
        title: "Trusted Execution in Critical Environments",
        description: "NEXAAGEN teams manage work directly on-site, trained and cleared for high-security environments. This self-delivery approach keeps control close to the operation, ensuring work is completed safely, on time, and in line with site protocols."
      },
      {
        id: "safeguarding-uptime",
        title: "Safeguarding Infrastructure Uptime",
        description: "Every service is curated for high-availability sites. Cleaning follows ISO 14644 standards, assets are maintained to strict schedules, and emergency plans are tested for readiness, protecting performance around the clock."
      },
      {
        id: "global-best-practice",
        title: "National Best Practice, Local Expertise",
        description: "operating frameworks set clear requirements for audit control, critical supplier governance, and compliance across all locations. Local trained teams execute consistently to applicable Indian standards."
      }
    ],
    overview: "In hyperscale and colocation data centres, downtime is measured in lakhs of rupees per minute. NEXAAGEN provides Tier III and Tier IV certified critical engineering teams managing UPS systems, generators, chilled water loops, and clean-agent fire suppression.",
    introHeading: "Mission critical resilience where failure is not an option",
    introParagraphs: [
      "The explosion of cloud computing and artificial intelligence has pushed data centre power densities to historic highs. Managing this requires deep thermal engineering, rigorous change-management protocols, and meticulous preventive maintenance.",
      "NEXAAGEN’s critical environment specialists follow standard operating procedures (SOPs), emergency operating procedures (EOPs), and methods of procedure (MOPs) with military precision, guaranteeing 100% electrical and thermal uptime."
    ],
    keyBenefits: [
      { title: "Data Centre Certified Engineers (CDCE/CDCP)", desc: "Fully accredited critical power and cooling specialists." },
      { title: "PUE & Water Consumption Optimization", desc: "Advanced airflow containment and adiabatic cooling tuning." },
      { title: "Sub-Floor Particle Decontamination", desc: "ISO 14644-1 Class 8 anti-static cleanroom vacuuming." },
      { title: "Comprehensive Black-Start Testing", desc: "Rigorous live generator load-bank synchronization trials." }
    ],
    solutionsHeading: "Critical Engineering Solutions for Hyperscale & Enterprise Facilities",
    solutionsIntro: "Ensuring zero-interruption digital infrastructure for cloud providers, fintech leaders, and telecoms.",
    solutions: [
      {
        id: "critical-power",
        tabName: "Power Infrastructure",
        title: "Dual-Bus UPS, Switchgear & Generator Farms",
        description: "Complete lifecycle management of HV/LV switchgear, rotary and static UPS configurations, and multi-megawatt diesel/HVO backup generators.",
        image: img.upsSwitchgear,
        deliverables: [
          "Quarterly thermal infrared scanning of all electrical busways",
          "Automated fuel polishing and storage testing for emergency generators",
          "Battery impedance and conductance testing across all UPS banks",
          "Strict Method of Procedure (MOP) execution with peer reviews"
        ],
        metrics: "100.000% electrical uptime sustained over 8 consecutive years"
      },
      {
        id: "thermal-cooling",
        tabName: "Thermal Management & Cooling",
        title: "CRAH, Liquid Cooling & Chilled Water Loops",
        description: "Optimizing containment aisles, direct-to-chip liquid cooling loops, and variable-speed fan walls to maintain strict ASHRAE thermal envelopes.",
        image: img.chilledWaterLoops,
        deliverables: [
          "Hot and cold aisle containment airflow velocity balancing",
          "Ultrasonic leak detection sensors throughout raised flooring",
          "Free-cooling chiller cycle automation reducing compressor usage",
          "Fluid quality analysis for closed-loop cooling circuits"
        ],
        metrics: "PUE reduction from 1.34 to 1.18 across 6 major sites"
      }
    ],
    esg: {
      image: img.dcGreenCooling,
      environmental: {
        title: "Green Data Centre Leadership",
        description: "Transitioning backup generators from fossil diesel to Hydrotreated Vegetable Oil (HVO), reducing net greenhouse gas emissions by up to 90%."
      },
      social: {
        title: "Safety in High-Voltage Environments",
        description: "Stringent arc-flash mitigation protocols, continuous technician training, and digital lockout-tagout (LOTO) tracking."
      },
      governance: {
        title: "Strict Security & Data Privacy Compliance",
        description: "SOC 2 Type II, ISO 27001, and Uptime Institute standards strictly embedded in every operational contract."
      }
    },
    caseStudies: [
      {
        id: "cs-dc-1",
        title: "Tier IV Colocation Campus Resilience",
        client: "EquiCloud Infrastructure",
        category: "Critical Engineering",
        image: img.dcColocationCampus,
        description: "Turnkey hard FM, black-start testing, and thermal management for an 80MW hyperscale facility.",
        results: ["Zero seconds of client downtime in 5 years", "18% annual energy efficiency savings"]
      }
    ]
  },
  {
    id: "aviation",
    title: "Aviation",
    shortTitle: "Aviation",
    hiringBadge: "We're hiring",
    hiringLinkText: "NEXAAGEN Careers →",
    hiringLinkUrl: "/careers",
    tagline: "Facility services for airport terminals and passenger areas in India.",
    heroImage: img.aviationSectorsHero,
    introImage: img.aviationIntro,
    overview: "Aviation environments operate under relentless scrutiny and strict Indian aviation safety and security requirements. NEXAAGEN delivers end-to-end facilities management, baggage system mechanics, critical terminal HVAC, and airside hygiene that enhance passenger experience while guaranteeing 24/7 operational continuity.",
    introHeading: "Delivering excellent passenger experiences with zero flight disruption",
    introParagraphs: [
      "Modern airports and transit hubs are complex multi-stakeholder ecosystems where efficiency, security, and cleanliness directly determine reputation and revenue. NEXAAGEN coordinates thousands of synchronized ground tasks, from rapid aircraft turnaround hygiene to primary terminal electrical distribution.",
      "Our specialist aviation division combines rigorous ICAO-compliant safety protocols with IoT smart sensors that monitor air quality, restroom sanitization cycles, and passenger queue densities in real time, delivering quantifiable operational enhancements."
    ],
    keyBenefits: [
      { title: "Airside & Landside Security Cleared Teams", desc: "100% vetted, security-badged engineering and cleaning personnel." },
      { title: "Predictive Baggage & HVAC Maintenance", desc: "Minimizing gate delays and terminal temperature deviations." },
      { title: "Autonomous Robotic Floor Care", desc: "Continuous daytime floor maintenance without disrupting passenger traffic." },
      { title: "Turnaround Time Acceleration", desc: "Precision-timed cabin cleaning and waste handling within tight turnaround windows." }
    ],
    solutionsHeading: "Targeted Solutions for Aviation & Transit Infrastructure",
    solutionsIntro: "Explore our specialized service packages designed specifically to meet the high-capacity, high-security demands of modern international aviation hubs.",
    solutions: [
      {
        id: "terminal-engineering",
        tabName: "Terminal Critical Engineering",
        title: "24/7 Mechanical, Electrical & Baggage Handling Engineering",
        description: "Comprehensive planned preventative maintenance (PPM) and reactive rapid-response teams ensuring uninterrupted power, baggage conveyor reliability, escalators, and building management systems.",
        image: img.airportBaggage,
        deliverables: [
          "HVAC and central chiller plant management with redundant failovers",
          "Baggage handling system (BHS) mechanical support & motor servicing",
          "Emergency power generation and uninterrupted UPS circuit testing",
          "Automated passenger transit (people mover) preventative maintenance"
        ],
        metrics: "99.98% mechanical asset availability across peak flight schedules"
      },
      {
        id: "passenger-hygiene",
        tabName: "High-Traffic Terminal Hygiene",
        title: "Day & Night Specialist Terminal Sanitization & Cleaning",
        description: "Enterprise hygiene services deployed across departure gates, lounges, immigration halls, and retail zones using hospital-grade biocidal disinfectants and IoT-driven demand-based restocking.",
        image: img.terminalSanitization,
        deliverables: [
          "IoT washroom sensor management for on-demand cleaning dispatch",
          "Autonomous robotic floor scrubbers operating safely among crowds",
          "Touchpoint sanitization protocols at security checkpoints and kiosks",
          "Specialist exterior glass and high-level architectural roof cleaning"
        ],
        metrics: "4.8/5.0 passenger satisfaction audit score in Skytrax surveys"
      },
      {
        id: "aircraft-cabin",
        tabName: "Aircraft Turnaround Support",
        title: "Rapid Aircraft Deep-Clean & Waste Offloading",
        description: "Fast, disciplined turnaround cleaning teams adhering to tight 25-to-40 minute gate turnaround schedules without compromising security, bio-safety, or passenger comfort standards.",
        image: img.aircraftCabin,
        deliverables: [
          "Flight deck sanitization & cabin deep-cleaning protocols",
          "Hazardous waste and food waste handling under applicable Indian rules",
          "Galley hygiene certification and lavatory servicing coordination",
          "Strict contraband inspection protocols before boarding"
        ],
        metrics: "Under 28 min average wide-body turnaround hygiene clearance"
      },
      {
        id: "aviation-esg",
        tabName: "Decarbonisation & Waste",
        title: "Zero-to-Landfill Aviation Waste & Energy Efficiency",
        description: "Empowering airport authorities and airlines to achieve Net Zero targets through organic waste composting, gate electrification optimization, and single-use plastic eradication.",
        image: img.aviationZeroLandfill,
        deliverables: [
          "On-site organic waste dehydrators reducing volume by 80%",
          "LED conversion and intelligent terminal lighting zone control",
          "Potable water management and greywater recovery systems",
          "Scope 1, 2, and 3 carbon auditing for Airport Carbon Accreditation"
        ],
        metrics: "7,400 tonnes of terminal waste diverted from landfill annually"
      }
    ],
    esg: {
      image: img.envSolarFarm,
      environmental: {
        title: "Environmental Responsibility",
        description: "Implementing circular economy principles across terminal waste streams, phasing out diesel ground fleet in favor of electric maintenance vehicles, and achieving 100% LED intelligent lighting schedules."
      },
      social: {
        title: "Social Impact & Community Safety",
        description: "Supporting local employment corridors around major airport nodes, ensuring fair statutory wages to all ground operatives, and fostering an inclusive, multi-lingual workforce."
      },
      governance: {
        title: "Transparent & Auditable Governance",
        description: "Zero-compromise aviation safety compliance, strict security badging protocols, regular third-party ISO audits, and direct dashboard reporting to airport boards and civil aviation authorities."
      }
    },
    caseStudies: [
      {
        id: "cs-aviation-1",
        title: "Terminal 5 Operational Transformation",
        client: "Metropolitan International Airport",
        category: "Aviation & Engineering",
        image: img.terminalTransformation,
        description: "Complete integration of mechanical maintenance, baggage line support, and smart sensor hygiene across a 350,000 m² international terminal.",
        results: ["42% drop in passenger washroom complaints", "99.98% baggage system operational uptime", "₹18 Cr in annual utility efficiency savings"]
      },
      {
        id: "cs-aviation-2",
        title: "Airside Decarbonisation & Robotic Sanitization",
        client: "Metro Transit Hub Authority",
        category: "Sustainability & Robotics",
        image: img.airsideDecarb,
        description: "Fleet deployment of autonomous cleaning robots and smart energy management cutting nighttime energy consumption by 35%.",
        results: ["85% waste diversion from landfill", "Zero flight delays attributable to ground hygiene"]
      }
    ]
  },
  {
    id: "commercial",
    title: "Commercial",
    shortTitle: "Commercial",
    hiringBadge: "We're hiring",
    hiringLinkText: "NEXAAGEN Careers →",
    hiringLinkUrl: "/careers",
    tagline: "Working with you and facing the modern-day challenges and creating efficient environments that are remarkable and help attract, retain and motivate your teams.",
    heroImage: img.commercialSectorsHero,
    introImage: img.commercialIntro,
    overview: "As businesses navigate the complexities of bringing teams back to the office, facilities services play a critical role in the current commercial landscape. NEXAAGEN combines five-star concierge hospitality with intelligent BMS optimization that elevates asset values.",
    introHeading: "Driving the best productivity and outcomes for commerce",
    introParagraphs: [
      "As businesses navigate the complexities of bringing teams back to the office, facilities services play a critical role in the current commercial landscape.",
      "Our services, from regular cleaning to specialised technical support, are designed to meet commercial spaces' diverse needs, allowing businesses to concentrate on their primary operations and ensure that their office environments are well-maintained and welcoming for returning teams."
    ],
    keyBenefits: [
      { title: "Five-Star Front of House Concierge", desc: "Executive receptionists, meeting room curators, and event managers." },
      { title: "NABERS & BREEAM Optimization", desc: "Proactive energy trimming achieving premier sustainability certifications." },
      { title: "Dynamic Space & Cleaning Analytics", desc: "Sensor-driven cleaning based on actual desk and floor occupancy." },
      { title: "Tenant Engagement Portals", desc: "Seamless mobile service requests with sub-15 minute response times." }
    ],
    solutionsHeading: "Workplace Solutions for Corporate Excellence",
    solutionsIntro: "Engineered for institutional landlords, multinational corporate headquarters, and high-density commercial campuses.",
    solutions: [
      {
        id: "corporate-concierge",
        tabName: "Hospitality & Front of House",
        title: "Executive Reception, Guest Experience & Event Management",
        description: "Transforming the lobby into an inspiring corporate welcome with multilingual concierges, seamless badge management, and barista-grade executive lounge services.",
        image: img.execReception,
        deliverables: [
          "Bespoke uniform styling aligned with corporate brand aesthetics",
          "Automated visitor kiosk check-in with facial recognition or QR code",
          "VIP board meeting preparation and audiovisual coordination",
          "Curated wellness events and tenant appreciation programs"
        ],
        metrics: "99.2% tenant satisfaction in annual corporate amenity surveys"
      },
      {
        id: "smart-engineering",
        tabName: "Smart Building Engineering",
        title: "Chiller Optimization, Air Filtration & BMS Tuning",
        description: "Continuous remote commissioning and predictive maintenance of HVAC, elevators, electrical risers, and life safety infrastructure.",
        image: img.bmsThermostat,
        deliverables: [
          "MERV 14 / HEPA indoor air filtration ensuring optimal CO2 levels",
          "Automated temperature adjustments tracking solar gain patterns",
          "Thermal imaging and vibration analysis on all primary pump sets",
          "Full compliance with fire alarm and life safety statutory standards"
        ],
        metrics: "31% reduction in HVAC energy consumption across 12 tower assets"
      },
      {
        id: "sustainable-janitorial",
        tabName: "Green Janitorial Services",
        title: "Chemical-Free Cleaning & Zero-Plastics Facility Care",
        description: "Utilizing stabilized aqueous ozone (SAO) and plant-based cleaning solutions, micro-fiber technology, and smart waste sorting at every desk cluster.",
        image: img.chemFreeCleaning,
        deliverables: [
          "Daytime unobtrusive cleaning reducing overnight lighting consumption",
          "Zero single-use plastic bin liners via washable recycled liners",
          "Food waste compost collection partnership with local organic farms",
          "Sanitary hygiene and air fragrancing using non-VOC formulas"
        ],
        metrics: "92% reduction in chemical cleaning agents across client spaces"
      }
    ],
    esg: {
      image: img.carbonNeutralWorkplace,
      environmental: {
        title: "Carbon-Neutral Workplace Pathways",
        description: "Detailed tenant energy dashboards, waste diversion tracking, and integration with LEED Platinum and WELL Platinum standards."
      },
      social: {
        title: "Wellness & Inclusivity in the Workplace",
        description: "Enhancing cognitive health through indoor air purity, ergonomic audits, and certified mental health first-aid trained personnel."
      },
      governance: {
        title: "Robust Asset Governance",
        description: "Transparent tenant service charge apportionment, digital maintenance logs, and rigorous vendor compliance auditing."
      }
    },
    caseStudies: [
      {
        id: "cs-comm-1",
        title: "Financial District Tower",
        client: "Starlight Asset Management",
        category: "Commercial Real Estate",
        image: img.financialTower,
        description: "Comprehensive Hard & Soft FM and front-of-house hospitality for a 52-storey landmark tower in the financial core.",
        results: ["Achieved BREEAM In-Use Outstanding", "Reduced tenant turnover to historical low of 1.2%", "28% peak electrical demand reduction"]
      }
    ]
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    shortTitle: "Manufacturing",
    hiringBadge: "Connect with Our Team",
    hiringLinkText: "Contact →",
    hiringLinkUrl: "#contact-form",
    tagline: "In manufacturing, every line has to keep running. We know your equipment has to perform, safety processes have to hold, and facilities have to be audit–ready at all times. NEXAAGEN manages these demands on site every day, so production stays steady, and targets stay on track.",
    heroImage: img.mfgSectorsHero,
    introImage: img.mfgIntro,
    overview: "Manufacturing environments require robust, safety-obsessed partners who understand the heavy financial cost of unexpected production line stoppages. NEXAAGEN provides industrial cleaning, hazardous materials management, boilerhouse maintenance, and plant engineering.",
    introHeading: "Maximizing industrial plant uptime through engineering precision and zero-harm safety",
    introParagraphs: [
      "Heavy industrial plants, automotive assembly lines, and chemical processing facilities operate under demanding environmental conditions where heat, machinery vibrations, and hazardous substances converge.",
      "NEXAAGEN’s industrial solutions team integrates directly into your plant maintenance schedules during planned shutdown turnarounds, executing deep tank cleans, conveyor overhauls, high-pressure water jetting, and robotic duct cleaning."
    ],
    keyBenefits: [
      { title: "Confined Space & ATEX Certified Specialists", desc: "Qualified technicians for explosive atmospheres and enclosed silos." },
      { title: "Plant Shutdown Turnaround Mastery", desc: "Mobilizing 200+ specialized technicians for 48-hour scheduled maintenance." },
      { title: "Paint Shop & Clean Room Maintenance", desc: "Silicone-free, lint-free cleaning for automotive spray booths." },
      { title: "Total Waste Management & Solvent Recycling", desc: "Hazardous waste treatment and cradle-to-grave compliance manifests." }
    ],
    solutionsHeading: "Industrial & Manufacturing Engineering Solutions",
    solutionsIntro: "Engineered to keep factories humming, workers safe, and industrial footprints clean.",
    solutions: [
      {
        id: "plant-engineering",
        tabName: "Heavy Plant Maintenance",
        title: "Substation, Steam & Compressed Air Management",
        description: "Operating and maintaining steam boilers, high-pressure compressed air manifolds, cooling towers, and 11kV electrical substations.",
        image: img.substationSteam,
        deliverables: [
          "Compressed air leak detection saving up to 20% in compressor load",
          "Water treatment and chemical dosing for steam boiler systems",
          "Transformer oil analysis and high-voltage circuit breaker testing",
          "Automated motor vibration monitoring with IoT sensors"
        ],
        metrics: "Zero unplanned boiler outages across 40 industrial sites"
      },
      {
        id: "industrial-cleaning",
        tabName: "Specialist Industrial Cleaning",
        title: "Dry-Ice Blasting, Silo Cleaning & High-Pressure Jetting",
        description: "Heavy-duty cleaning for automotive stamping presses, paint booths, overhead crane gantries, and chemical reactor vessels.",
        image: img.industrialSilos,
        deliverables: [
          "Dry-ice blast cleaning without dismantling delicate tooling",
          "High-pressure hydro-jetting up to 40,000 PSI for stubborn deposits",
          "Combustible dust remediation complying with NFPA standards",
          "Paint shop booth scrubbing and filter change cycles"
        ],
        metrics: "40% reduction in equipment downtime during tooling switches"
      }
    ],
    esg: {
      image: img.circularEcology,
      environmental: {
        title: "Circular Industrial Ecology",
        description: "Reclaiming industrial cutting fluids, recycling scrap metals and polymers, and heat recovery from compressor exhausts."
      },
      social: {
        title: "Zero Harm Safety Culture",
        description: "Behavioral safety coaching, strict permit-to-work systems, and continuous hearing and respiratory protection monitoring."
      },
      governance: {
        title: "Statutory Environmental Compliance",
        description: "Site-specific pollution control approvals, hazardous waste registers and disposal records under applicable Indian rules."
      }
    },
    caseStudies: [
      {
        id: "cs-mfg-1",
        title: "Automotive EV Gigafactory Maintenance",
        client: "NextGen Mobility Group",
        category: "Industrial Engineering",
        image: img.evGigafactory,
        description: "Turnkey plant facility management and dry-room climate control for a 1.2M sq ft lithium-ion battery plant.",
        results: ["Sub-1% relative humidity maintained flawlessly", "99.99% substation reliability", "Zero lost-time injuries over 1,500,000 man-hours"]
      }
    ]
  },
  {
    id: "education",
    title: "Education Sector",
    shortTitle: "Education",
    hiringBadge: "We're hiring",
    hiringLinkText: "NEXAAGEN Careers →",
    hiringLinkUrl: "/careers",
    tagline: "We empower secondary schools, colleges, and universities to unlock their potential through our innovative approach to creating energy-efficient environments for students and staff.",
    heroImage: educationClassroomImg,
    introImage: img.educationIntro,
    overview: "Universities are vibrant 24/7 micro-cities encompassing lecture halls, research laboratories, student residences, athletic grounds, and dining facilities. NEXAAGEN coordinates integrated services that foster vibrant student well-being and campus decarbonisation.",
    introHeading: "Empowering academic excellence through vibrant, sustainable campus spaces",
    introParagraphs: [
      "Modern universities compete for top academic talent and students. The quality of physical spaces, sustainability credentials, and personal safety significantly influence student enrollment and satisfaction.",
      "NEXAAGEN’s higher education team balances student-friendly hospitality with scheduled lecture hall deep-cleaning, student residence turnarounds during summer breaks, and grounds keeping for heritage architecture."
    ],
    keyBenefits: [
      { title: "Summer Turnaround Rapid Mobilization", desc: "Fast-track refurbishment and cleaning of 500+ student rooms in 6 weeks." },
      { title: "Campus-Wide Net Zero Roadmaps", desc: "Solar panel maintenance, district heating tuning, and biodiversity groundskeeping." },
      { title: "Safeguarding & Student Welfare Trained", desc: "Friendly security and concierge teams trained in student mental wellness." },
      { title: "Smart Locker & Parcel Logistics", desc: "Automated student parcel delivery hubs reducing front-desk congestion." }
    ],
    solutionsHeading: "Holistic Solutions for University Estates",
    solutionsIntro: "Scalable across expansive multi-site campus footprints and urban college campuses.",
    solutions: [
      {
        id: "campus-cleaning",
        tabName: "Lecture Halls & Residences",
        title: "Intelligent Campus Cleaning & Turnarounds",
        description: "Scheduled cleaning of massive lecture theatres, science laboratories, communal kitchens, and student dormitories.",
        image: img.emptyClassroom,
        deliverables: [
          "Rapid-cycle cleaning between scheduled university lectures",
          "Automated air quality monitoring in high-occupancy examination halls",
          "Comprehensive summer residence deep cleaning and linen exchange",
          "Sustainable waste separation stations across academic quads"
        ],
        metrics: "96% student satisfaction in campus accommodation surveys"
      },
      {
        id: "campus-estates",
        tabName: "Historic Estates & Grounds",
        title: "Heritage Building Preservation & Grounds Maintenance",
        description: "Specialist maintenance for historic sandstone lecture halls, modern STEM labs, synthetic sports pitches, and botanic grounds.",
        image: img.heritageGrounds,
        deliverables: [
          "Sympathetic masonry and slate roof maintenance on listed buildings",
          "Eco-friendly groundskeeping with electric mowers and wild meadow planting",
          "Sports turf maintenance for inter-collegiate athletics",
          "District heating and energy metering across historic building networks"
        ],
        metrics: "Campus landscaping and grounds maintenance"
      }
    ],
    esg: {
      image: img.campusSolarRoof,
      environmental: {
        title: "Pioneering University Decarbonisation",
        description: "Assisting universities in achieving carbon-neutral campuses through solar PV installations, smart LED lighting, and comprehensive food waste biodigestion."
      },
      social: {
        title: "Fostering Student Wellbeing",
        description: "Creating quiet contemplation zones, well-lit nighttime pathways, and offering student apprenticeships within NEXAAGEN engineering programs."
      },
      governance: {
        title: "Ethical Procurement & Governance",
        description: "Full supply chain transparency, living wage compliance for all campus contractors, and open student-union engagement forums."
      }
    },
    caseStudies: [
      {
        id: "cs-edu-1",
        title: "Major Collegiate Campus Net Zero Initiative",
        client: "Royal Russell University Network",
        category: "Higher Education",
        image: img.campusNetZero,
        description: "Total campus facility management, student accommodation cleaning, and solar energy optimization across 180 acres.",
        results: ["45% reduction in campus scope 1 and 2 emissions", "12,000 student rooms turned around with zero handover delays", "Voted #1 Cleanest Campus in National Student Survey"]
      }
    ]
  },
];

const industries = [
  ['pharma', 'Pharma', 'Pharmaceutical facilities'],
  ['hospitals', 'Hospitals', 'Patient support and hygiene'],
  ['hotel-industry', 'Hotel Industry', 'Guest services and room care'],
  ['data-centres', 'Data Centres', 'Critical infrastructure'],
  ['aviation', 'Aviation', 'Terminal operations'],
  ['commercial', 'Commercial', 'Workplace services'],
  ['manufacturing', 'Manufacturing', 'Industrial facilities'],
  ['residential-gated-communities', 'Residential Gated Communities', 'Community upkeep'],
  ['education', 'Education', 'Campus services'],
];

export const sectorsData = industries.map(([id, title, service]) => {
  const model = SECTOR_PAGE_MODELS[id];
  const details = sectorDetails.find(item => item.id === id);
  return {
    ...details,
    id, title, shortTitle: title, service,
    heroImage: model.heroImage,
    tagline: model.heroSubtitle,
    overview: details?.overview || model.servicesSubheading,
  };
});

export const sectorCards = sectorsData.map(({ id, title, heroImage }) => ({ id, title, image: heroImage }));
