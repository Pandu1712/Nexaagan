import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  CheckCircle2,
  GraduationCap,
  ArrowRight,
  Stethoscope,
  Bell,
  Wrench,
  Droplets,
  ShieldCheck,
  Sprout,
  Cpu,
  Plane,
  Building2,
  ShoppingBag,
  BookOpen,
  Factory,
} from 'lucide-react';

const SECTOR_MANPOWER_MAP = {
  healthcare: {
    badge: 'Healthcare Manpower Supplied',
    heading: 'Fields & Staff Roles We Supply for Hospitals & Healthcare',
    subtext:
      'Sourced from reputed nursing & healthcare institutes and trained from basic to advanced clinical hygiene and patient-care standards.',
    roles: [
      {
        title: 'Nurses & Ward Support Aides',
        field: 'Clinical & Patient Care',
        desc: 'Institute-sourced nursing aides and ward assistants trained in vitals support, patient mobility, and ward protocols.',
        icon: Stethoscope,
      },
      {
        title: 'ICU & Sterile Housekeeping',
        field: 'Infection Control & Hygiene',
        desc: 'Certified hospital cleaners trained in colour-coded disinfection, OT/ICU decontamination, and NABH hygiene norms.',
        icon: Droplets,
      },
      {
        title: 'Patient Care & Transport Attendants',
        field: 'Patient Experience',
        desc: 'Compassionate, uniformed attendants for wheelchair transport, diagnostics escort, and bedside assistance.',
        icon: Users,
      },
      {
        title: 'Hospital Reception & Helpdesk',
        field: 'Front Office & OPD Desk',
        desc: 'Trained front-desk coordinators managing OPD visitor flow, admissions guidance, and patient family queries.',
        icon: Bell,
      },
      {
        title: 'Medical Gas, HVAC & MEP Technicians',
        field: 'Critical Hospital Engineering',
        desc: '24/7 ITI/diploma technicians maintaining chillers, negative-pressure isolation rooms, DG sets, and UPS backups.',
        icon: Wrench,
      },
      {
        title: 'Biomedical Waste & Pest Control Crew',
        field: 'Sanitation & Safety Compliance',
        desc: 'Licensed staff handling bio-hazard segregation, deep sanitisation, and odourless clinical pest management.',
        icon: ShieldCheck,
      },
    ],
  },
  hospitality: {
    badge: 'Hospitality & Hotel Manpower Supplied',
    heading: 'Fields & Staff Roles We Supply for Hotels & Hospitality',
    subtext:
      'Recruited from hospitality academies and trained in 5-star guest etiquette, grooming, and operational discipline.',
    roles: [
      {
        title: 'Bellboys & Luggage Porters',
        field: 'Bell Desk & Arrivals',
        desc: 'Poised, uniformed bellboys trained in warm guest welcomes, luggage handling, and lobby coordination.',
        icon: Bell,
      },
      {
        title: 'Front-Desk & Concierge Executives',
        field: 'Guest Relations',
        desc: 'Articulate receptionists and concierge specialists managing check-ins, VIP requests, and travel desks.',
        icon: Users,
      },
      {
        title: 'Room Attendants & Luxury Housekeeping',
        field: 'Accommodation & Suites',
        desc: 'Detail-oriented room attendants trained in turndown service, linen care, and spotless public-area upkeep.',
        icon: Droplets,
      },
      {
        title: 'Banquet, Lounge & Pantry Support',
        field: 'F&B & Event Support',
        desc: 'Trained stewards and setup crews supporting conferences, executive lounges, and high-volume banquets.',
        icon: ShieldCheck,
      },
      {
        title: '24/7 Hotel MEP & Pool/Spa Technicians',
        field: 'Engineering & Maintenance',
        desc: 'Multi-skilled technicians handling guest-room HVAC, plumbing, boilers, kitchen exhausts, and pool filtration.',
        icon: Wrench,
      },
      {
        title: 'Resort Grounds & Pest Management Crew',
        field: 'Landscaping & Hygiene',
        desc: 'Horticulture teams and discreet pest-control technicians keeping lawns, poolsides, and kitchens immaculate.',
        icon: Sprout,
      },
    ],
  },
  manufacturing: {
    badge: 'Manufacturing & Pharma Manpower Supplied',
    heading: 'Fields & Staff Roles We Supply for Factories & Pharma Plants',
    subtext:
      'Technical and cleanroom personnel sourced from ITIs and science/pharma institutes, trained in cGMP and industrial safety.',
    roles: [
      {
        title: 'cGMP Cleanroom & Lab Operators',
        field: 'Pharma & Biotech Areas',
        desc: 'Trained cleanroom personnel proficient in gowning protocols, ISO-classified hygiene, and contamination control.',
        icon: ShieldCheck,
      },
      {
        title: 'ITI-Certified MEP & Utility Technicians',
        field: 'Plant Engineering',
        desc: 'Skilled electricians, fitters, and mechanics maintaining compressors, chillers, boilers, and HT/LT switchgear.',
        icon: Wrench,
      },
      {
        title: 'Production-Floor & Warehouse Housekeeping',
        field: 'Industrial Cleaning',
        desc: 'Trained industrial crews operating ride-on scrubbers, oil/spill cleanups, and 5S shop-floor upkeep.',
        icon: Droplets,
      },
      {
        title: 'Material Handling & Dispatch Support',
        field: 'Logistics & Stores',
        desc: 'Vetted loaders, store assistants, and dock coordinators supporting raw-material movement and staging.',
        icon: Factory,
      },
      {
        title: 'EHS & Fire-Safety Marshals',
        field: 'Occupational Safety',
        desc: 'Safety-certified personnel conducting PPE checks, permit-to-work monitoring, and emergency readiness drills.',
        icon: CheckCircle2,
      },
      {
        title: 'Canteen, Locker & Grounds Support',
        field: 'Employee Welfare Facilities',
        desc: 'Hygienic pantry/canteen stewards, change-room attendants, and industrial campus gardening staff.',
        icon: Users,
      },
    ],
  },
  'data-centres': {
    badge: 'Data Centre Manpower Supplied',
    heading: 'Fields & Staff Roles We Supply for Data Centres',
    subtext:
      'Mission-critical engineers and contamination-control teams trained for Tier III & Tier IV uptime environments.',
    roles: [
      {
        title: 'Critical Power & UPS Engineers',
        field: 'Electrical & Power Continuity',
        desc: 'Certified engineers managing HV/LV switchgear, UPS banks, battery health, and DG synchronization 24/7.',
        icon: Cpu,
      },
      {
        title: 'Chiller, CRAC & Thermal Operators',
        field: 'Precision Cooling',
        desc: 'HVAC specialists monitoring hot/cold aisle containment, chilled water loops, and humidity tolerances.',
        icon: Wrench,
      },
      {
        title: 'Data Hall Cleanroom Technicians',
        field: 'Contamination Control',
        desc: 'ISO 14644-trained specialists performing HEPA vacuuming, sub-floor plenum cleaning, and anti-static care.',
        icon: Droplets,
      },
      {
        title: 'BMS & Command-Centre Operators',
        field: '24/7 Monitoring',
        desc: 'Trained technicians tracking DCIM/BMS alarms, PUE metrics, and shift handovers around the clock.',
        icon: ShieldCheck,
      },
      {
        title: 'Escort & Access-Control Coordinators',
        field: 'Physical Security Support',
        desc: 'Background-verified staff managing vendor escorts, visitor logs, and white-space access protocols.',
        icon: Users,
      },
      {
        title: 'Fire-Suppression & Safety Technicians',
        field: 'Life & Asset Safety',
        desc: 'Trained personnel inspecting VESDA smoke detection, clean-agent suppression, and statutory fire compliance.',
        icon: CheckCircle2,
      },
    ],
  },
  aviation: {
    badge: 'Aviation Manpower Supplied',
    heading: 'Fields & Staff Roles We Supply for Airports & Aviation',
    subtext:
      'Background-verified, security-cleared staff trained for high-footfall terminals, lounges, and airside support.',
    roles: [
      {
        title: 'Terminal Housekeeping & Sanitisation Crew',
        field: 'Concourse & Washrooms',
        desc: 'Rapid-response teams keeping boarding gates, security queues, and high-traffic washrooms spotless 24/7.',
        icon: Droplets,
      },
      {
        title: 'VIP Lounge & Passenger Concierge',
        field: 'Passenger Hospitality',
        desc: 'Uniformed lounge hosts, bell/trolley assistants, and PRM passenger care staff trained in aviation etiquette.',
        icon: Plane,
      },
      {
        title: 'Trolley Retrieval & Curbside Support',
        field: 'Terminal Operations',
        desc: 'Coordinated teams ensuring baggage trolley availability across arrivals, departures, and parking bays.',
        icon: Users,
      },
      {
        title: 'Terminal HVAC, Lighting & MEP Crew',
        field: 'Airport Engineering',
        desc: 'Certified technicians maintaining terminal air-handling units, baggage-area utilities, and high-bay lighting.',
        icon: Wrench,
      },
      {
        title: 'Aircraft Cabin & Hangar Cleaning',
        field: 'Turnaround & Airside Support',
        desc: 'Time-bound turnaround crews trained in cabin deep-cleaning and hangar floor maintenance.',
        icon: ShieldCheck,
      },
      {
        title: 'Airside Pest & Wildlife-Safe Hygiene',
        field: 'Compliance & Hygiene',
        desc: 'Licensed pest management technicians protecting food courts, cargo zones, and terminal perimeters.',
        icon: Sprout,
      },
    ],
  },
  commercial: {
    badge: 'Commercial & Corporate Manpower Supplied',
    heading: 'Fields & Staff Roles We Supply for Offices & IT Parks',
    subtext:
      'Vetted workplace staff sourced and trained to keep corporate campuses welcoming, productive, and audit-ready.',
    roles: [
      {
        title: 'Corporate Reception & Concierge',
        field: 'Front-of-House Experience',
        desc: 'Polished receptionists and guest-relations executives managing visitor badges, couriers, and meeting rooms.',
        icon: Bell,
      },
      {
        title: 'Office Housekeeping & Pantry Staff',
        field: 'Workplace Hygiene',
        desc: 'Uniformed janitorial teams and executive pantry stewards keeping workstations, boardrooms, and cafés spotless.',
        icon: Droplets,
      },
      {
        title: 'HVAC, Electrical & BMS Technicians',
        field: 'Building Engineering',
        desc: 'On-site technical teams managing chillers, DG sets, lighting automation, and preventive MEP maintenance.',
        icon: Wrench,
      },
      {
        title: 'Mailroom & Workspace Coordinators',
        field: 'Office Operations',
        desc: 'Trained support staff handling internal logistics, AV room checks, and workplace helpdesk tickets.',
        icon: Building2,
      },
      {
        title: 'High-Rise Façade & Glass Cleaners',
        field: 'Exterior Maintenance',
        desc: 'Certified rope-access and water-fed pole teams maintaining commercial glass facades and atriums.',
        icon: ShieldCheck,
      },
      {
        title: 'Campus Landscaping & Pest Control',
        field: 'Grounds & Estate Care',
        desc: 'Trained gardeners and eco-safe pest technicians maintaining indoor plants, lawns, and cafeterias.',
        icon: Sprout,
      },
    ],
  },
  education: {
    badge: 'Education Campus Manpower Supplied',
    heading: 'Fields & Staff Roles We Supply for Schools & Universities',
    subtext:
      'Police-verified, child-safe campus personnel trained for academic blocks, labs, hostels, and sports grounds.',
    roles: [
      {
        title: 'Classroom & Restroom Housekeeping',
        field: 'Campus Hygiene',
        desc: 'Vetted housekeeping staff maintaining lecture halls, libraries, corridors, and high-frequency washrooms.',
        icon: Droplets,
      },
      {
        title: 'Hostel Wardens & Dining Hall Support',
        field: 'Residential & Catering',
        desc: 'Dependable hostel caretakers, housekeeping aides, and hygienic mess/canteen service teams.',
        icon: Users,
      },
      {
        title: 'Laboratory & Workshop Attendants',
        field: 'Academic Support',
        desc: 'Trained assistants supporting science labs, equipment upkeep, and safe chemical/glassware storage.',
        icon: BookOpen,
      },
      {
        title: 'Campus Electrical, Plumbing & AC Crew',
        field: 'Estates Maintenance',
        desc: 'ITI-qualified technicians handling classroom AV power, water coolers, plumbing, and hostel MEP.',
        icon: Wrench,
      },
      {
        title: 'Visitor Desk & Campus Escort Staff',
        field: 'Campus Coordination',
        desc: 'Background-checked front-office and gate-coordination staff supporting parent visits and events.',
        icon: ShieldCheck,
      },
      {
        title: 'Sports Turf & Garden Maintenance',
        field: 'Groundskeeping',
        desc: 'Trained groundskeepers caring for athletic fields, campus greenery, and eco-friendly pest control.',
        icon: Sprout,
      },
    ],
  },
  retail: {
    badge: 'Retail & Mall Manpower Supplied',
    heading: 'Fields & Staff Roles We Supply for Retail & Shopping Malls',
    subtext:
      'High-visibility housekeeping, concierge, and technical teams trained for bustling shopping centres and showrooms.',
    roles: [
      {
        title: 'Mall Atrium & Scrubber Operators',
        field: 'Floor & Public Area Care',
        desc: 'Uniformed teams operating walk-behind and ride-on scrubbers to keep marble atriums mirror-clean.',
        icon: Droplets,
      },
      {
        title: 'Customer Helpdesk & Concierge',
        field: 'Shopper Experience',
        desc: 'Friendly mall information-desk executives assisting shoppers with store directions, wheelchairs, and lost-and-found.',
        icon: ShoppingBag,
      },
      {
        title: 'Food-Court & Washroom Attendants',
        field: 'High-Traffic Hygiene',
        desc: 'Dedicated table-clearing, sanitisation, and washroom attendants ensuring peak-hour cleanliness.',
        icon: Users,
      },
      {
        title: 'Mall HVAC, Escalator & DG Technicians',
        field: 'Retail Engineering',
        desc: '24/7 technical crews maintaining central cooling, anchor-store power, signage lighting, and backup generators.',
        icon: Wrench,
      },
      {
        title: 'Storefront Glass & High-Level Crew',
        field: 'Visual Presentation',
        desc: 'Specialised cleaners keeping glass balustrades, escalators, and luxury retail facades spotless.',
        icon: ShieldCheck,
      },
      {
        title: 'Loading-Bay & Pest Control Teams',
        field: 'Back-of-House & Hygiene',
        desc: 'Trained waste-segregation staff and food-safe pest control technicians protecting back-of-house corridors.',
        icon: Sprout,
      },
    ],
  },
};

export default function SectorManpowerRoles({ sectorId, sectorTitle }) {
  const normalizedKey =
    sectorId === 'commercial-real-estate'
      ? 'commercial'
      : sectorId === 'manufacturing-industry'
      ? 'manufacturing'
      : sectorId;

  const config = SECTOR_MANPOWER_MAP[normalizedKey];
  if (!config) return null;

  return (
    <section
      className="w-full py-10 sm:py-12 bg-[#F3EAF3]/55 overflow-hidden"
      aria-label={`Manpower roles supplied for ${sectorTitle}`}
    >
      <div className="container-custom space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-[#F5E7C6] text-[#3B0764]">
                <GraduationCap className="w-3.5 h-3.5 text-[#C59B27]" />
                <span>{config.badge}</span>
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white text-[#3B0764] border border-[#3B0764]/15">
                Institute-Sourced &bull; Basic-to-Advanced Trained
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#3B0764] tracking-tight leading-tight">
              {config.heading}
            </h2>
            <p className="text-[#4C2A69] text-xs sm:text-sm lg:text-base leading-relaxed">
              {config.subtext}
            </p>
          </div>

          <Link
            to={`/contact?sector=${encodeURIComponent(sectorTitle)}`}
            className="btn-gradient inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap self-start lg:self-auto"
          >
            <span>Request {sectorTitle} Staff</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
        </div>

        {/* 6 Manpower Role Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {config.roles.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.title}
                className="card-fx bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-[0_6px_24px_-10px_rgba(59,7,100,0.1)] border border-[#3B0764]/10 flex flex-col justify-between gap-3"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-[#3B0764] text-[#F5E7C6] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FDF8EC] text-[#3B0764] border border-[#3B0764]/10">
                      {role.field}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-heading font-bold text-[#3B0764] leading-snug">
                    {role.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4C2A69] leading-relaxed">
                    {role.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#3B0764]/10 flex items-center justify-between text-[11px] font-semibold text-[#3B0764]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>Vetted &amp; Shift-Ready</span>
                  </span>
                  <span className="text-[#4C2A69]/80">PF / ESIC Compliant</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
