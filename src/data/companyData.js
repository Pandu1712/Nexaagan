const operatingLocations = [
  { city: 'Delhi', region: 'West & North India', state: 'Delhi' },
  { city: 'Mumbai', region: 'West & North India', state: 'Maharashtra' },
  { city: 'Kolkata', region: 'East India', state: 'West Bengal' },
  { city: 'Hyderabad', region: 'South India', state: 'Telangana', isHQ: true },
  { city: 'Bangalore', region: 'South India', state: 'Karnataka', alias: 'Bengaluru' },
  { city: 'Ahmedabad', region: 'West & North India', state: 'Gujarat' },
  { city: 'Pune', region: 'West & North India', state: 'Maharashtra' },
];

import { img } from './imageLibrary';
export const companyData = {
  name: "NEXAAGEN",
  legalName: "Nexaagen Integrated Facility Management Services Private Limited",
  tagline: "Integrated Facility Management Services & Engineering Solutions",
  leadership: [
    { name: 'Mounu', title: 'CEO' },
    { name: 'Vamshi Karasu', title: 'Managing Director' },
    { name: 'Shabana', title: 'Admin' },
    { name: 'Sandhya', title: 'Business Development' }
  ],
  profileDate: "April 11, 2025",
  description: "NEXAAGEN is a pan-India facility management company based in Hyderabad. Our teams provide housekeeping, technical maintenance and engineering support for workplaces, hospitals, pharmaceutical plants and industrial sites.",
  aboutUs: "The operating locations and sectors shown for Nexagen India cover India operations only. They exclude Nexaagen Group totals.",
  aboutBullets: [
    "Integrated management of facility operations, upkeep and support services",
    "Specialised solutions for pharmaceutical plants, hospitals, hotels and other facilities",
    "Housekeeping, hygiene, technical maintenance and engineering coordination",
    "Consultancy, project management and operational improvement support"
  ],
  vision: "To become a trusted integrated facility management and engineering services partner across key industry sectors.",
  mission: "To deliver safe, efficient and dependable facility operations through skilled teams, structured processes and responsive management.",
  operatingLocations,
  // Single source of truth for contact details — every page reads from here.
  // Street address intentionally removed until the new office address is confirmed.
  // Colleague count shown across the site (client-confirmed: 150+).
  colleagueCount: "150+",
  headquarters: {
    city: "Hyderabad",
    country: "India",
    // Mobile number used for both calls and WhatsApp
    phone: "+91 99 88 33 1575",
    whatsapp: "+91 99 88 33 1575",
    whatsappLink: "https://wa.me/919988331575",
    landline: "+91 4031 897 905",
    // Head office address
    address: "#411, Flat No:201, Shree Nivasam, Mathrusri Nagar, Near Miyapur Metro Station, Miyapur",
    postcode: "500 049",
    fullAddress: "#411, Flat No:201, Shree Nivasam, Mathrusri Nagar, Near Miyapur Metro Station, Miyapur, Hyderabad, 500 049",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Shree+Nivasam+Mathrusri+Nagar+Miyapur+Hyderabad+500049",
    email: "info@nexaagen.com",
    pressEmail: "info@nexaagen.com",
    careersEmail: "info@nexaagen.com"
  },
  // Official social media profiles — shown in the footer and on the Contact Us page.
  // TODO: replace each URL with NEXAAGEN's official profile link once confirmed.
  socialLinks: [
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
    { id: 'x', label: 'X (Twitter)', url: 'https://x.com/' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
    { id: 'threads', label: 'Threads', url: 'https://www.threads.net/' }
  ],
  values: [
    {
      title: "Zero-Harm Safety First",
      desc: "Our unwavering commitment to employee and stakeholder safety, governed by applicable Indian workplace safety requirements.",
      icon: "ShieldCheck"
    },
    {
      title: "Precision Engineering",
      desc: "Deep technical expertise and relentless execution standards ensuring continuous operational resilience.",
      icon: "Cpu"
    },
    {
      title: "Sustainable Stewardship",
      desc: "Embedding environmental sustainability, energy reduction, and social value into every contract and daily routine.",
      icon: "Leaf"
    },
    {
      title: "Human-Centric Service",
      desc: "Empowering frontline teams with empathy, continuous training, and pride to deliver exceptional workplace experiences.",
      icon: "Users"
    },
    {
      title: "Data-Driven Transparency",
      desc: "Total client visibility through real-time telemetry, IoT sensors, transparent SLAs, and verified audit reporting.",
      icon: "BarChart3"
    }
  ],
  certifications: [
    "ISO 9001 (Quality Management)",
    "ISO 14001 (Environmental Management)",
    "ISO 45001 (Occupational Health & Safety)",
    "ISO 55001 (Asset Management)",
    "ISO 27001 (Information Security)",
    "Living Wage Accredited Employer"
  ]
};

