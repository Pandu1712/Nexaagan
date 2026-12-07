import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Wrench,
  ShieldCheck,
  Zap,
  Building2,
  Cpu,
  Layers,
  Award,
  Sparkles,
  CheckCircle2,
  Clock,
  Send,
  AlertCircle,
  MessageCircle,
  Wind,
  Activity
} from 'lucide-react';

export default function HardServicesContent({ service }) {
  // News Carousel state
  const [newsIndex, setNewsIndex] = useState(0);

  // Form State for Contact Section
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    postCode: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const [waLink, setWaLink] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name required';
    if (!formData.company.trim()) newErrors.company = 'Company name required';
    if (!formData.email.trim()) newErrors.email = 'Valid email required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const lines = [
      `*New Hard Services Consultation Request - NEXAAGEN*`,
      ``,
      `*Name:* ${formData.firstName} ${formData.lastName}`.trim(),
      `*Company:* ${formData.company}`.trim(),
      `*Email:* ${formData.email}`.trim(),
      `*Phone:* ${formData.phone}`.trim(),
      `*Postcode:* ${formData.postCode || formData.postcode || 'N/A'}`.trim(),
      `*Services:* ${Array.isArray(formData.services) ? formData.services.join(', ') : 'Hard Services & Engineering'}`.trim(),
      formData.sqft ? `*Square Footage:* ${formData.sqft}`.trim() : '',
      formData.timeline ? `*Timeline:* ${formData.timeline}`.trim() : '',
      formData.message ? `*Message:* ${formData.message}`.trim() : '',
    ];
    const message = lines.filter(Boolean).join('\n');
    const waUrl = `https://wa.me/919988331575?text=${encodeURIComponent(message)}`;
    setWaLink(waUrl);
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) { }

    setFormSubmitted(true);
  };

  // Section 2: Stat Cards Data (Screenshot 2)
  const statCards = [
    {
      value: '125 years',
      label: 'Experience in technical services and innovation'
    },
    {
      value: '850,000+',
      label: 'Technical inspections globally each year'
    },
    {
      value: '10,000+',
      label: 'Technical experts'
    },
    {
      value: '1,500+',
      label: 'Trained engineers'
    }
  ];

  // Section 4: Capabilities Cards Data (Screenshots 4 & 5)
  const capabilities = [
    {
      id: 'ppm',
      title: 'Planned & Preventative Maintenance',
      image: 'https://images.unsplash.com/photo-1743343852416-e5eec987a627?auto=format&fit=crop&w=800&q=80',
      description: 'Planned, preventative and corrective maintenance to keep assets safe, compliant, online.'
    },
    {
      id: 'upgrades',
      title: 'Engineering Projects & Upgrades',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
      description: 'Refurbishments, fit-outs and upgrades modernise assets without operational disruption.'
    },
    {
      id: 'critical-systems',
      title: 'Specialist & Critical Systems',
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=800&q=80',
      description: 'Certified expertise in HVAC, BMS, refrigeration, fire & life safety, critical power.'
    },
    {
      id: 'compliance',
      title: 'Asset Compliance & Assurance',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
      description: 'Statutory compliance management, facility condition assessments and lifecycle planning.'
    },
    {
      id: 'mobile-teams',
      title: 'On-Site & Mobile Engineering',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
      description: 'Dedicated on site engineers and mobile teams with 24/7 response and escalation.'
    },
    {
      id: 'tech-enabled',
      title: 'Technology-Enabled Performance',
      image: 'https://images.unsplash.com/photo-1744686959591-eaaec00c999c?auto=format&fit=crop&w=800&q=80',
      description: 'Integrated CAFM/BMS, real time monitoring and reporting for performance and compliance.'
    }
  ];

  // Core Engineering & HVAC Plant Disciplines
  const hvacDisciplines = [
    {
      step: '01',
      title: 'Central Chiller Plants & Heat Exchangers',
      tagline: 'Centrifugal & screw chillers, water-cooled condenser loops, cooling towers, and continuous COP efficiency optimization.',
      icon: Cpu,
      stats: '99.98% Plant Uptime',
      deliverables: ['Chilled water pumping cascades', 'Automated chemical scale & Legionella treatment', 'Compressor oil analysis & refrigerant leak testing']
    },
    {
      step: '02',
      title: 'Air Handling Units (AHUs) & Indoor Air Quality',
      tagline: 'Precision ventilation, dynamic CFM static pressure balancing, HEPA & MERV-13 filtration, UVGI coils, and real-time IAQ telemetry.',
      icon: Wind,
      stats: 'ISO 14644 Standard',
      deliverables: ['Motor belt & VFD alignment audits', 'Coil sanitisation & condensation tray treatments', 'Real-time VOC, CO2, and PM2.5 monitoring']
    },
    {
      step: '03',
      title: 'LT / HT Electrical Switchgear & Power Continuity',
      tagline: 'Substation maintenance, transformer oil testing, automatic transfer switches (ATS), diesel generator synchronisation, and power factor correction.',
      icon: Zap,
      stats: 'Sub-second Failover',
      deliverables: ['LT/HT vacuum circuit breaker servicing', 'Synchronised DG captive generation loads', 'CEIG statutory safety certification']
    },
    {
      step: '04',
      title: 'Predictive PPM & Ultrasound Thermography',
      tagline: 'Condition-based monitoring (CBM) avoiding unplanned downtime with high-resolution infrared thermal imaging and bearing vibration analysis.',
      icon: Activity,
      stats: 'Zero Unplanned Downtime',
      deliverables: ['FLIR calibrated thermal thermography logs', 'Ultrasound motor bearing lubrication analysis', 'Digital CMMS preventative work-order logging']
    },
    {
      step: '05',
      title: 'Statutory Safety & Energy Efficiency Audits',
      tagline: 'Rigorous regulatory governance, CEIG electrical clearances, BEE energy conservation compliance, and fire suppression system interlocks.',
      icon: ShieldCheck,
      stats: '100% Audit Readiness',
      deliverables: ['Statutory form filing & audit dossiers', 'BEE benchmarked energy conservation metrics', 'Fire damper & smoke evacuation interlock testing']
    }
  ];

  // Section 6: Accreditations List (Screenshot 7)
  const accreditations = [
    { title: 'ISO 9001', code: 'Quality Management' },
    { title: 'ISO 14001', code: 'Environmental' },
    { title: 'ISO 45001', code: 'Occupational H&S' },
    { title: 'ISO 50001', code: 'Energy Management' },
    { title: 'ISO 14644:2015', code: 'Cleanrooms Std' },
    { title: 'ISO 55001', code: 'Asset Life-Cycle' },
    { title: 'BEE 5-Star', code: 'Energy Conservation' },
    { title: 'NEBOSH', code: 'Safety Qualified' },
    { title: 'IOSH', code: 'Institution Certified' },
    { title: 'CEIG Certified', code: 'Electrical Inspection' },
    { title: 'BICSc', code: 'Standards Seal' }
  ];

  // Section 7: News & Case Studies (Screenshot 8)
  const newsItems = [
    {
      id: 'data-center-ai',
      tag: 'Data Center | Hard Services',
      title: 'Facility Management in AI-Empowered Data Centres',
      date: '22 May, 2025',
      author: 'NEXAAGEN Team',
      image: 'https://images.unsplash.com/photo-1742198865450-cf9ce4335a33?auto=format&fit=crop&w=800&q=80',
      summary: 'Exploring precision liquid cooling, high-density AI rack thermal engineering, and 100% continuous uptime governance.'
    },
    {
      id: 'engineering-award',
      tag: 'Awards | Hard Services',
      title: '2025 Engineering, Procurement and Asset Excellence Award',
      date: '15 April, 2025',
      author: 'NEXAAGEN Awards',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
      summary: 'Recognized by industry leaders for exceptional uptime SLAs, self-delivered MEP innovation, and predictive IoT telemetry.'
    }
  ];

  return (
    <div className="w-full flex flex-col bg-transparent">

      {/* ============================================================== */}
      {/* SECTION 7: HARD FM NEWS & INSIGHTS (Screenshot 8)               */}
      {/* ============================================================== */}
      <section className="section-padding bg-transparent border-t border-slate-200/60">
        <div className="container-custom">
          {/* Top Center Pill Button */}
          <div className="text-center mb-10">
            <Link
              to="/news"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#FF5722] to-[#D8232A] hover:from-[#F4511E] hover:to-[#B71C1C] shadow-md transition-all"
            >
              View all Hard FM News
            </Link>
          </div>

          {/* 2 Featured News Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            {newsItems.map((news) => (
              <Link
                key={news.id}
                to={`/news`}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover card-img-zoom"
                  />
                  <div className="absolute top-4 left-4 bg-brand-navy/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full">
                    {news.tag}
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold font-heading text-brand-navy group-hover:text-brand-orange transition-colors">
                      {news.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {news.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <span>{news.author} · {news.date}</span>
                    <span className="font-semibold text-brand-orange group-hover:underline">Read more →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Carousel Progress Bar & Arrows */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <div className="w-48 h-1 bg-slate-200 rounded-full overflow-hidden">
              <div className="w-1/2 h-full bg-brand-orange rounded-full" />
            </div>
            <div className="flex space-x-2">
              <button
                className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors shadow-sm"
                aria-label="Previous news"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors shadow-sm"
                aria-label="Next news"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECTION 8: 2-COLUMN SIGNATURE DARK BLUE CONTACT FORM (Screen 9) */}
      {/* ============================================================== */}
      <section id="contact-form" className="section-padding bg-slate-900 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Heading, Subtitle & Live Status */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available until 5:30pm</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-white tracking-tight leading-tight">
                Ready to Optimise Your Buildings with a Trusted Hard Services Partner?
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                From maintaining critical systems to improving efficiency and reliability, NEXAAGEN keeps your infrastructure performing at its best and your operations running without interruption.
              </p>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-center text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  <span>Guaranteed 60-minute emergency MEP dispatch SLA</span>
                </div>
                <div className="flex items-center text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  <span>ISO 55001 & CEIG certified engineering directors</span>
                </div>
                <div className="flex items-center text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0" />
                  <span>Real-time digital twin & CAFM ticket transparency</span>
                </div>
              </div>
            </div>

            {/* Right Column: 2-Step Form Card */}
            <div className="lg:col-span-7">
              <div className="bg-slate-800/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-2xl">
                {formSubmitted ? (
                  <div className="text-center py-6 sm:py-8 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
                      <Check className="w-8 h-8 stroke-[3]" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Thank You for Reaching Out</h3>
                    <p className="text-sm text-slate-300 max-w-md mx-auto">
                      Your inquiry has been forwarded to our WhatsApp operations desk (+91 99 88 33 1575).
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                      {waLink && (
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-sm"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Open WhatsApp Chat</span>
                        </a>
                      )}
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="px-6 py-2.5 rounded-full text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-white transition-colors"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    {/* Step 1 Pill Header */}
                    <div className="flex items-center space-x-3 pb-3 border-b border-slate-700">
                      <span className="w-7 h-7 rounded-full bg-brand-orange text-white text-xs font-bold flex items-center justify-center">
                        1
                      </span>
                      <h3 className="text-base font-bold text-white">Personal Details</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* First Name */}
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          placeholder="John"
                        />
                        {errors.firstName && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.firstName}</p>
                        )}
                      </div>

                      {/* Last Name */}
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          placeholder="Doe"
                        />
                        {errors.lastName && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.lastName}</p>
                        )}
                      </div>

                      {/* Company */}
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          Company *
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          placeholder="Acme Enterprise"
                        />
                        {errors.company && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.company}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          placeholder="+91 98765 43210"
                        />
                        {errors.phone && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>
                        )}
                      </div>

                      {/* Post Code */}
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">
                          Post Code
                        </label>
                        <input
                          type="text"
                          name="postCode"
                          value={formData.postCode}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          placeholder="560001"
                        />
                      </div>
                    </div>

                    {/* Step 2 Pill Header */}
                    <div className="pt-2">
                      <div className="flex items-center space-x-3 pb-3 border-b border-slate-700">
                        <span className="w-7 h-7 rounded-full bg-slate-700 text-white text-xs font-bold flex items-center justify-center">
                          2
                        </span>
                        <h3 className="text-base font-bold text-white">How Can We Help?</h3>
                      </div>

                      <div className="mt-3">
                        <textarea
                          name="message"
                          rows="3"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Tell us about your facility size, critical systems (HVAC, chiller, electrical), or SLA requirements..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange resize-none"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 rounded-full font-bold text-sm text-white bg-gradient-to-r from-[#FF5722] to-[#D8232A] hover:from-[#F4511E] hover:to-[#B71C1C] shadow-lg hover:shadow-orange-500/30 transition-all flex items-center justify-center space-x-2"
                      >
                        <span>Submit Hard Services Inquiry</span>
                        <Send className="w-4 h-4 ml-1" />
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-400 text-center">
                      Protected by enterprise-grade SSL. Your information is governed by our strict Privacy Policy.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

