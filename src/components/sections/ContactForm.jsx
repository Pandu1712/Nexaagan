import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  CheckCircle2, 
  AlertCircle, 
  Send, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Building2,
  MessageCircle 
} from 'lucide-react';
import { sectorsData } from '../../data/sectorsData';
import { servicesData } from '../../data/servicesData';
import { companyData } from '../../data/companyData';

export default function ContactForm({
  title = "Connect With Our Sector Specialists",
  subtitle = "Discuss your facility management, critical engineering, or decarbonisation requirements with NEXAAGEN's advisory team.",
  defaultSector = "",
  defaultService = "",
}) {
  const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    postCode: '',
    sector: defaultSector || searchParams.get('sector') || '',
    serviceRequired: defaultService || searchParams.get('solution') || searchParams.get('service') || '',
    furtherDetails: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    const sParam = searchParams.get('sector');
    const solParam = searchParams.get('solution') || searchParams.get('service');
    if (sParam) {
      setFormData((prev) => ({ ...prev, sector: sParam }));
    }
    if (solParam) {
      setFormData((prev) => ({ ...prev, serviceRequired: solParam }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First Name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last Name is required';
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Corporate email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid corporate email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Contact telephone is required';
    if (!formData.postCode.trim()) newErrors.postCode = 'Post code / zip code is required';
    if (!formData.sector) newErrors.sector = 'Please select a primary sector';
    if (!formData.serviceRequired) newErrors.serviceRequired = 'Please specify the service required';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    // Build structured WhatsApp message
    const lines = [
      `*New Consultation Request - NEXAAGEN*`,
      ``,
      `*Name:* ${formData.firstName} ${formData.lastName}`.trim(),
      `*Company:* ${formData.company}`.trim(),
      `*Corporate Email:* ${formData.email}`.trim(),
      `*Phone:* ${formData.phone}`.trim(),
      `*Post Code:* ${formData.postCode}`.trim(),
      `*Sector:* ${formData.sector}`.trim(),
      `*Service Required:* ${formData.serviceRequired}`.trim(),
    ];

    if (formData.furtherDetails && formData.furtherDetails.trim()) {
      lines.push(`*Further Details:* ${formData.furtherDetails.trim()}`);
    }

    const messageText = lines.join('\n');
    const waNumber = (companyData.headquarters.whatsapp || '+91 99 88 33 1575').replace(/[^0-9]/g, '');
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(messageText)}`;
    setWhatsappUrl(waUrl);

    // Direct redirect to WhatsApp
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error('Failed to open WhatsApp window:', err);
    }

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 400);
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      company: '',
      email: '',
      phone: '',
      postCode: '',
      sector: '',
      serviceRequired: '',
      furtherDetails: '',
    });
    setErrors({});
    setWhatsappUrl('');
    setSubmitted(false);
  };

  const inputBaseClass = "w-full px-3.5 py-2 rounded-xl border text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none transition-colors";

  return (
    <section id="contact-form" className="w-full py-3 sm:py-5 bg-transparent overflow-hidden">
      <div className="container-custom">
        {/* Compact Section Heading */}
        <div className="w-full max-w-3xl mb-4 sm:mb-6">
          <span className="inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider mb-1.5 bg-brand-orange/10 text-brand-orange">
            Consultation Request
          </span>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
            {title}
          </h2>
          <p className="mt-1 text-slate-600 text-xs sm:text-sm leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Compact Equal-Height Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
          {/* Left Column: Compact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-card-subtle flex flex-col justify-center">
            {submitted ? (
              <div className="py-5 text-center space-y-3 animate-in fade-in duration-300">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-bold text-brand-navy">
                  Inquiry Received Successfully
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-brand-navy">{formData.firstName}</span>. Your consultation request for{' '}
                  <span className="font-semibold text-brand-navy">{formData.company}</span> has been forwarded to our WhatsApp desk (+91 99 88 33 1575).
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                  )}
                  <button
                    onClick={handleReset}
                    className="btn-navy text-xs py-2.5 px-5"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                {/* Row 1: First Name, Last Name, Company */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="e.g. Alexander"
                      className={`${inputBaseClass} ${
                        errors.firstName
                          ? 'border-red-500 bg-red-50/30 focus:border-red-500'
                          : 'border-slate-200 focus:border-brand-navy'
                      }`}
                    />
                    {errors.firstName && (
                      <p className="text-[11px] text-red-500 mt-0.5 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1 flex-shrink-0" />
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="e.g. Wright"
                      className={`${inputBaseClass} ${
                        errors.lastName
                          ? 'border-red-500 bg-red-50/30 focus:border-red-500'
                          : 'border-slate-200 focus:border-brand-navy'
                      }`}
                    />
                    {errors.lastName && (
                      <p className="text-[11px] text-red-500 mt-0.5 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1 flex-shrink-0" />
                        {errors.lastName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
                      Company <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Global Logistics"
                      className={`${inputBaseClass} ${
                        errors.company
                          ? 'border-red-500 bg-red-50/30 focus:border-red-500'
                          : 'border-slate-200 focus:border-brand-navy'
                      }`}
                    />
                    {errors.company && (
                      <p className="text-[11px] text-red-500 mt-0.5 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1 flex-shrink-0" />
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Email, Phone, Post Code */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
                      Corporate Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alexander@company.com"
                      className={`${inputBaseClass} ${
                        errors.email
                          ? 'border-red-500 bg-red-50/30 focus:border-red-500'
                          : 'border-slate-200 focus:border-brand-navy'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-500 mt-0.5 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1 flex-shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+44 20 7000 0000"
                      className={`${inputBaseClass} ${
                        errors.phone
                          ? 'border-red-500 bg-red-50/30 focus:border-red-500'
                          : 'border-slate-200 focus:border-brand-navy'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-500 mt-0.5 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1 flex-shrink-0" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
                      Post Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="postCode"
                      value={formData.postCode}
                      onChange={handleChange}
                      placeholder="EC2A 4NE"
                      className={`${inputBaseClass} ${
                        errors.postCode
                          ? 'border-red-500 bg-red-50/30 focus:border-red-500'
                          : 'border-slate-200 focus:border-brand-navy'
                      }`}
                    />
                    {errors.postCode && (
                      <p className="text-[11px] text-red-500 mt-0.5 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1 flex-shrink-0" />
                        {errors.postCode}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Sector & Service Dropdowns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
                      Sector <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="sector"
                      value={formData.sector}
                      onChange={handleChange}
                      className={`${inputBaseClass} bg-white ${
                        errors.sector
                          ? 'border-red-500 bg-red-50/30 focus:border-red-500'
                          : 'border-slate-200 focus:border-brand-navy'
                      }`}
                    >
                      <option value="">Select your sector</option>
                      {sectorsData.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Other Industry">Other Industry / Multi-Sector</option>
                    </select>
                    {errors.sector && (
                      <p className="text-[11px] text-red-500 mt-0.5 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1 flex-shrink-0" />
                        {errors.sector}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
                      Service Required <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="serviceRequired"
                      value={formData.serviceRequired}
                      onChange={handleChange}
                      className={`${inputBaseClass} bg-white ${
                        errors.serviceRequired
                          ? 'border-red-500 bg-red-50/30 focus:border-red-500'
                          : 'border-slate-200 focus:border-brand-navy'
                      }`}
                    >
                      <option value="">Select service required</option>
                      {servicesData.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="Total Integrated Facilities Management">
                        Total Integrated Facilities Management (Turnkey)
                      </option>
                      <option value="Advisory & ESG Auditing">
                        Advisory & ESG Auditing
                      </option>
                    </select>
                    {errors.serviceRequired && (
                      <p className="text-[11px] text-red-500 mt-0.5 flex items-center">
                        <AlertCircle className="w-3 h-3 mr-1 flex-shrink-0" />
                        {errors.serviceRequired}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 4: Compact Further Details Textarea */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-navy mb-1">
                    Further Details (Optional)
                  </label>
                  <textarea
                    rows={2}
                    name="furtherDetails"
                    value={formData.furtherDetails}
                    onChange={handleChange}
                    placeholder="Tell us about your estate footprint, square footage, current operational challenges, or tender timeline..."
                    className={`${inputBaseClass} resize-none border-slate-200 focus:border-brand-navy`}
                  />
                </div>

                {/* Row 5: Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gradient w-full py-2.5 sm:py-3 text-sm font-bold shadow-md hover:shadow-brand-orange/30 disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Processing Consultation Request...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        <span>Submit Consultation Request</span>
                        <Send className="w-4 h-4 ml-2" />
                      </span>
                    )}
                  </button>
                  <p className="text-[10px] xl:text-[11px] text-slate-400 text-center mt-2 lg:whitespace-nowrap tracking-[-0.01em]">
                    By submitting this form, you acknowledge that your inquiry details will be processed in accordance with NEXAAGEN's Privacy Policy.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Equal-Height Image & Compact Contact Info Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg flex-1 min-h-[170px] group">
              <img
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80"
                alt="NEXAAGEN Global Headquarters"
                className="absolute inset-0 w-full h-full object-cover card-img-zoom"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-brand-navy/40 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="text-[11px] uppercase tracking-widest font-bold text-brand-orange block mb-0.5">
                  Global Operations Desk
                </span>
                <h4 className="text-base sm:text-lg font-heading font-bold text-white leading-snug">
                  Direct Enterprise Advisory & Tenders
                </h4>
                <p className="text-xs text-slate-200 mt-0.5 line-clamp-2">
                  Our directors review tenders and invitations to tender (ITT) across all major regions.
                </p>
              </div>
            </div>

            {/* Compact Direct Contact Info Card */}
            <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white shadow-card-subtle space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy border-b border-slate-100 pb-2">
                Headquarters & Rapid Response
              </h4>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex items-start space-x-2.5">
                  <MapPin className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                  <span className="font-semibold text-brand-navy leading-snug">
                    #411, Flat No:201, Shree Nivasam, Mathrusri Nagar, Near Miyapur Metro Station, Miyapur, Hyderabad, 500 049
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-brand-orange flex-shrink-0" />
                    <a href={`tel:${companyData.headquarters.phone.replace(/\s+/g, '')}`} className="font-semibold text-brand-navy hover:text-brand-orange transition-colors truncate">
                      {companyData.headquarters.phone}
                    </a>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-brand-orange flex-shrink-0" />
                    <span className="font-semibold text-brand-navy truncate">
                      24 Hours / 7 Days / 365
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-brand-orange flex-shrink-0" />
                  <a href={`mailto:${companyData.headquarters.email}`} className="font-semibold text-brand-navy hover:text-brand-orange transition-colors">
                    {companyData.headquarters.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

